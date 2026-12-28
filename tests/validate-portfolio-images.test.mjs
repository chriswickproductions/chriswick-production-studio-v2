import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/validate-portfolio-images.mjs', import.meta.url));

async function withFixture(run) {
  const cwd = await mkdtemp(join(tmpdir(), 'portfolio-images-'));
  try {
    await run(cwd);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

function webp(width, height) {
  const image = Buffer.alloc(30);
  image.write('RIFF', 0);
  image.write('WEBPVP8X', 8);
  image.writeUIntLE(width - 1, 24, 3);
  image.writeUIntLE(height - 1, 27, 3);
  return image;
}

async function put(cwd, name, contents) {
  const dir = join(cwd, 'public/assets/photography');
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, name), contents);
}

test('validator accepts a missing directory and an image within the limits', async () => {
  await withFixture(async cwd => {
    assert.match(execFileSync(process.execPath, [script], { cwd, encoding: 'utf8' }), /validation passed/);
    await put(cwd, 'image.webp', webp(2400, 1200));
    assert.match(execFileSync(process.execPath, [script], { cwd, encoding: 'utf8' }), /validation passed/);
  });
});

test('validator reports invalid filenames, dimensions and unreadable images', async () => {
  await withFixture(async cwd => {
    await put(cwd, 'Bad Name.webp', webp(2401, 100));
    await put(cwd, 'broken.jpg', Buffer.from('not an image'));
    const result = spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /use lowercase WebP or JPEG filenames/);
    assert.match(result.stderr, /exceeds 2400 pixels/);
    assert.match(result.stderr, /unsupported or unreadable image/);
  });
});
