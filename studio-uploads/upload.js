const form = document.querySelector('#upload')
const key = document.querySelector('#key')
const files = document.querySelector('#files')
const status = document.querySelector('#status')
const queue = document.querySelector('#queue')
const button = form.querySelector('button')
const chunkSize = 4 * 1024 * 1024
const sessionIds = new Map()

async function sessionFor(file) {
  const sampleSize = 64 * 1024
  const signature = new Blob([
    JSON.stringify([file.name, file.size, file.lastModified]),
    file.slice(0, sampleSize),
    file.slice(Math.max(0, file.size - sampleSize)),
  ])
  const hash = await crypto.subtle.digest('SHA-256', await signature.arrayBuffer())
  const storageKey = 'chriswick.upload.' + Array.from(new Uint8Array(hash), (byte) =>
    byte.toString(16).padStart(2, '0')).join('')
  let id = sessionIds.get(storageKey) ?? crypto.randomUUID()
  try {
    id = localStorage.getItem(storageKey) ?? id
    localStorage.setItem(storageKey, id)
  } catch {
    // Private browsing settings may restrict storage. Resume within this page.
  }
  sessionIds.set(storageKey, id)
  return { id, storageKey }
}

async function send(url, method, body, token) {
  const response = await fetch(url, {
    method,
    body,
    headers: { Authorization: 'Bearer ' + token },
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error ?? `Upload request failed (${response.status}).`)
  return result
}

async function transfer(file, token, update) {
  const { id, storageKey } = await sessionFor(file)
  const url = '/api/uploads/' + id
  const info = JSON.stringify({ name: file.name, size: file.size })
  let state
  let retries = 0
  while (!state?.complete) {
    let next
    try {
      if (!state) {
        next = await send(url, 'PUT', info, token)
      } else {
        const { offset } = state
        next = await send(url + '?offset=' + offset, 'PATCH', file.slice(offset, offset + chunkSize), token)
      }
    } catch (error) {
      if (!(error instanceof TypeError) || retries >= 3) throw error
      retries += 1
      update('Connection interrupted. Reconnecting…')
      await new Promise((resolve) => setTimeout(resolve, retries * 1000))
      state = undefined
      continue
    }
    if (!Number.isSafeInteger(next.offset) || next.offset < 0 || next.offset > file.size ||
        (next.complete ? next.offset !== file.size : next.offset >= file.size) ||
        (state && next.offset <= state.offset)) {
      throw new Error('The server returned an invalid upload position.')
    }
    retries = 0
    state = next
    const percentage = state.complete ? 100 : Math.floor(100 * (state.offset / file.size))
    update(state.complete ? 'Saved to the studio drive.' : `${percentage}% uploaded`, percentage)
  }
  sessionIds.delete(storageKey)
  try {
    if (localStorage.getItem(storageKey) === id) localStorage.removeItem(storageKey)
  } catch {
    // The server has already saved the file.
  }
}

const completed = new WeakSet()
form.addEventListener('submit', async (event) => {
  event.preventDefault()
  if (button.disabled) return
  if (!globalThis.crypto?.subtle) {
    status.textContent = 'Open this uploader over HTTPS, or use localhost on the storage computer.'
    return
  }
  button.disabled = key.disabled = files.disabled = true
  status.textContent = 'Uploading…'
  queue.replaceChildren()
  let allSaved = true
  const token = key.value.trim()
  try {
    for (const file of files.files) {
      const row = document.createElement('li')
      const name = document.createElement('strong')
      const progress = document.createElement('progress')
      const message = document.createElement('span')
      name.textContent = file.name
      progress.setAttribute('aria-label', 'Upload progress for ' + file.name)
      progress.max = 100
      progress.value = 0
      row.append(name, progress, message)
      queue.append(row)
      try {
        if (!completed.has(file)) {
          await transfer(file, token, (label, percent) => {
            message.textContent = label
            if (percent !== undefined) progress.value = percent
          })
          completed.add(file)
        }
        progress.value = 100
        message.textContent = 'Saved to the studio drive.'
      } catch (error) {
        allSaved = false
        message.textContent = error.message || 'The upload stopped. Try uploading again to resume.'
        break
      }
    }
    status.textContent = allSaved ? 'All selected files saved.' : 'Transfer stopped. Use Upload files to resume.'
    if (allSaved) files.value = ''
  } finally {
    button.disabled = key.disabled = files.disabled = false
  }
})
