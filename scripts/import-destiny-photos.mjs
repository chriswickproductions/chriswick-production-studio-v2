import { readdir } from 'node:fs/promises';

const entries = await readdir(new URL('../photo-uploads/destiny-xvi/', import.meta.url));
if (entries.some(name => name.toLowerCase().endsWith('.zip'))) {
  throw new Error('Keep original Destiny ZIP archives outside the public repository. Import guest photographs into private storage.');
}
