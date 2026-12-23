import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

test('the entry-only reticle is dynamically loaded, not part of the initial bundle', async () => {
  const outDir = await mkdtemp(join(tmpdir(), 'chriswick-reticle-'))
  try {
    await build({
      root: fileURLToPath(new URL('..', import.meta.url)),
      publicDir: false,
      logLevel: 'silent',
      build: { outDir, manifest: true },
    })
    const manifest = JSON.parse(await readFile(join(outDir, '.vite/manifest.json'), 'utf8'))
    const scene = 'src/components/three/ReticleScene.jsx'
    const initial = new Set()
    const visit = key => {
      if (initial.has(key)) return
      assert.ok(manifest[key], `missing manifest entry: ${key}`)
      initial.add(key)
      for (const dependency of manifest[key].imports || []) visit(dependency)
    }
    visit('index.html')
    assert.ok(manifest[scene]?.isDynamicEntry)
    assert.ok(!initial.has(scene))
    assert.ok([...initial].some(key => (manifest[key].dynamicImports || []).includes(scene)))
  } finally {
    await rm(outDir, { recursive: true, force: true })
  }
})
