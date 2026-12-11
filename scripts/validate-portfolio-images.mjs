import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const root = 'public/assets/photography';
const errors = [];
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(e => { if (e.code === 'ENOENT' && dir === root) return []; throw e; });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { await walk(path); continue; }
    if (!/\.(webp|jpe?g|png|gif|avif|tiff?|bmp|heic)$/i.test(entry.name)) continue;
    const b = await readFile(path);
    if (!/^[a-z0-9][a-z0-9._-]*\.(webp|jpg|jpeg)$/.test(entry.name)) errors.push(path + ': use lowercase WebP or JPEG filenames without spaces');
    const destinyOriginal = /^public[\\/]assets[\\/]photography[\\/]destiny-xvi[\\/](?:Destiny_Combined_0[12][\\/])?dsc[0-9]+(?:-[0-9]+)?\.webp$/.test(path);
    const destinyFullResolutionExport = dir === join(root, 'destiny-xvi', 'sweet-16') && /^dsc[0-9]+(?:-[0-9]+)?(?:-sm)?_4096\.jpg$/.test(entry.name);
    const destinyGalleryUpload = dir === join(root, 'destiny-xvi', 'as-supplied') && /\.jpe?g$/.test(entry.name);
    const enforceOptimizedLimits = !destinyFullResolutionExport && !destinyGalleryUpload;
    const maxBytes = destinyOriginal ? 1200000 : 1000000;
    if (enforceOptimizedLimits && b.length > maxBytes) errors.push(path + ': exceeds ' + (maxBytes / 1000000) + ' MB');
    let w = 0, h = 0;
    if (b.length >= 30 && b.toString('ascii',0,4) === 'RIFF' && b.toString('ascii',8,12) === 'WEBP') {
      const type = b.toString('ascii',12,16);
      if (type === 'VP8X') { w = 1+b.readUIntLE(24,3); h = 1+b.readUIntLE(27,3); }
      else if (type === 'VP8 ' && b[23]===157 && b[24]===1 && b[25]===42) { w=b.readUInt16LE(26)&16383; h=b.readUInt16LE(28)&16383; }
      else if (type === 'VP8L' && b[20]===47) { const bits=b.readUInt32LE(21); w=(bits&16383)+1; h=((bits>>>14)&16383)+1; }
      if (!entry.name.endsWith('.webp')) errors.push(path + ': extension does not match WebP');
      for(let i=12;i+8<=b.length;) { const t=b.toString('ascii',i,i+4), n=b.readUInt32LE(i+4); if(t==='EXIF'||t==='XMP ') errors.push(path+': remove EXIF/XMP metadata'); i+=8+n+(n%2); }
    } else if (b[0]===255 && b[1]===216) {
      if (!/\.jpe?g$/.test(entry.name)) errors.push(path+': extension does not match JPEG');
      for(let i=2;i+4<=b.length;) {
        if(b[i++]!==255) break;
        while(b[i]===255)i++;
        const m=b[i++]; if(m===218||m===217)break;
        if(i+2>b.length)break;
        const n=b.readUInt16BE(i); if(n<2||i+n>b.length)break;
        if(m===225 && !destinyGalleryUpload)errors.push(path+': remove EXIF/XMP metadata');
        if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m)&&n>=8){h=b.readUInt16BE(i+3);w=b.readUInt16BE(i+5);}
        i+=n;
      }
    }
    if (!w || !h) errors.push(path + ': unsupported or unreadable image');
    else if (enforceOptimizedLimits && Math.max(w,h)>2400) errors.push(path + ': exceeds 2400 pixels');
  }
}
await walk(root);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log('Public photography image validation passed (if assets are present).');
