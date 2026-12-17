import { createHash, timingSafeEqual } from 'node:crypto'
import { mkdir, open, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { join, resolve } from 'node:path'

const { UPLOAD_DIR, UPLOAD_TOKEN, HOST = '127.0.0.1', PORT = '3000' } = process.env
const chunkSize = 4 * 1024 * 1024
if (!UPLOAD_DIR || !UPLOAD_TOKEN || !/^[a-f0-9]{64}$/i.test(UPLOAD_TOKEN)) {
  throw new Error('Set UPLOAD_DIR and a random 64-character hexadecimal UPLOAD_TOKEN.')
}

const root = resolve(UPLOAD_DIR)
await mkdir(root, { recursive: true, mode: 0o700 })
const pages = new Map()
for (const [url, file, type] of [
  ['/', 'index.html', 'text/html'],
  ['/upload.js', 'upload.js', 'text/javascript'],
  ['/style.css', 'style.css', 'text/css'],
]) {
  pages.set(url, { bytes: await readFile(new URL(file, import.meta.url)), type })
}

const digest = (value) => createHash('sha256').update(value).digest()
const secret = digest('Bearer ' + UPLOAD_TOKEN)
const busy = new Set()
const respond = (response, status, data) => {
  response.writeHead(status, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify(data))
}
const fail = (status, message) => Object.assign(new Error(message), { status })

async function readBody(request, maximum) {
  const parts = []
  let length = 0
  for await (const part of request.iterator({ destroyOnReturn: false })) {
    length += part.length
    if (length > maximum) {
      request.resume()
      throw fail(413, 'Request exceeds the chunk size.')
    }
    parts.push(part)
  }
  return Buffer.concat(parts, length)
}

async function fileSize(path) {
  try {
    return (await stat(path)).size
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

async function upload(request, response, url, id) {
  const directory = join(root, id)
  const metadata = join(directory, 'upload.json')
  const partial = join(directory, 'upload.part')

  if (request.method === 'PUT') {
    const raw = await readBody(request, 4096)
    let info
    try {
      info = JSON.parse(raw)
    } catch {
      throw fail(400, 'Invalid upload details.')
    }
    if (typeof info?.name !== 'string' || !info.name || info.name.length > 255 ||
        !Number.isSafeInteger(info.size) || info.size < 0) {
      throw fail(400, 'Invalid filename or file size.')
    }
    // A fixed prefix and restricted characters keep paths valid on Windows and Unix.
    const safeName = info.name.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 200)
      .replace(/[. ]+$/, '') || 'upload'
    await mkdir(directory, { recursive: true, mode: 0o700 })
    if (await fileSize(metadata) === null) {
      const pending = join(directory, 'metadata.tmp')
      await writeFile(pending, JSON.stringify({ name: info.name, size: info.size, safeName }), { mode: 0o600, flush: true })
      await rename(pending, metadata)
    }
    const saved = JSON.parse(await readFile(metadata, 'utf8'))
    if (saved.name !== info.name || saved.size !== info.size) {
      throw fail(409, 'This upload ID belongs to a different file.')
    }
  }

  if (await fileSize(metadata) === null) throw fail(404, 'Upload session not found.')
  const { size, safeName } = JSON.parse(await readFile(metadata, 'utf8'))
  const complete = join(directory, 'file-' + safeName)
  if (await fileSize(complete) === size) {
    request.resume()
    return respond(response, 200, { offset: size, complete: true })
  }

  const length = await fileSize(partial) ?? 0
  // A process stopped mid-write may leave an incomplete chunk on disk.
  const offset = length === size ? size : Math.floor(length / chunkSize) * chunkSize
  if (request.method === 'PATCH') {
    if (url.searchParams.get('offset') !== String(offset)) {
      request.resume()
      throw fail(409, 'Upload offset changed. Try resuming the file.')
    }
    const expected = Math.min(chunkSize, size - offset)
    const bytes = await readBody(request, expected)
    if (bytes.length !== expected) throw fail(400, 'Chunk ended before all bytes arrived.')

    const file = await open(partial, length === 0 ? 'w' : 'r+', 0o600)
    try {
      await file.truncate(offset)
      let written = 0
      while (written < bytes.length) {
        const result = await file.write(bytes, written, bytes.length - written, offset + written)
        if (!result.bytesWritten) throw new Error('Disk write made no progress.')
        written += result.bytesWritten
      }
      await file.sync()
    } catch (error) {
      await file.truncate(offset)
      throw error
    } finally {
      await file.close()
    }
    if (offset + expected < size) return respond(response, 200, { offset: offset + expected, complete: false })
  } else if (offset < size) {
    return respond(response, 200, { offset, complete: false })
  } else if (size === 0 && length === 0 && await fileSize(partial) === null) {
    await writeFile(partial, '', { mode: 0o600, flush: true })
  }

  await rename(partial, complete)
  respond(response, 200, { offset: size, complete: true })
}

createServer({ requestTimeout: 0 }, async (request, response) => {
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
  try {
    const url = new URL(request.url, 'http://localhost')
    const page = pages.get(url.pathname)
    if (request.method === 'GET' && page) {
      response.writeHead(200, { 'Content-Type': page.type + '; charset=utf-8' })
      return response.end(page.bytes)
    }

    const id = /^\/api\/uploads\/([0-9a-f-]{36})$/.exec(url.pathname)?.[1]
    if (!id || !['PUT', 'PATCH'].includes(request.method)) throw fail(404, 'Page not found.')
    if (!timingSafeEqual(secret, digest(request.headers.authorization ?? ''))) {
      throw fail(401, 'Check your upload key.')
    }
    if (busy.has(id)) throw fail(409, 'This upload is busy. Try resuming in a moment.')
    busy.add(id)
    try {
      await upload(request, response, url, id)
    } finally {
      busy.delete(id)
    }
  } catch (error) {
    request.resume()
    if (response.destroyed) return
    if (error.code === 'ENOSPC' || error.code === 'EDQUOT') {
      return respond(response, 507, { error: 'The storage drive is full. Free space and resume.' })
    }
    if (!error.status) console.error(error)
    respond(response, error.status ?? 500, { error: error.status ? error.message : 'Storage error. Check the server and try again.' })
  }
}).listen(Number(PORT), HOST, () => console.log(`Chriswick upload server listening on ${HOST}:${PORT}`))
