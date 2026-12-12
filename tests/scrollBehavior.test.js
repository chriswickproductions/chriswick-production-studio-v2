import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scrollBehavior } from '../src/utils/scrollBehavior.js'

test('navigation scrolling follows the reduced-motion preference', () => {
  const originalWindow = globalThis.window
  try {
    for (const [matches, expected] of [[true, 'auto'], [false, 'smooth']]) {
      globalThis.window = {
        matchMedia(query) {
          assert.equal(query, '(prefers-reduced-motion: reduce)')
          return { matches }
        },
      }
      assert.equal(scrollBehavior(), expected)
    }
  } finally {
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})
