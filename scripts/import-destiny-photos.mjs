import { readdir, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
const root='public/destiny-xvi', inbox='photo-uploads/destiny-xvi', out=join(root,'assets','imports');
const hash=b=>createHash('sha256').update(b).digest('hex');
const archives=(await readdir(inbox).catch(e=>{if(e.code==='ENOENT')return [];throw e})).filter(n=>n.toLowerCase().endsWith('.zip')).sort();
if(archives.length){
 throw new Error('Destiny XVI privacy safeguard: ZIP archives must be imported into private storage before deployment. Public static extraction is disabled.');
}
if(false){
 await mkdir(out,{recursive:true});
 const photos=[], seen=new Set();
 for(const archive of archives){
 const path=join(inbox,archive);
 const entries=execFileSync('unzip',['-Z1',path],{encoding:'utf8',maxBuffer:8*1024*1024}).split(/\r?\n/);
 for(const entry of entries){
 const ext=extname(entry).toLowerCase();
 if(!['.jpg','.jpeg','.png','.webp'].includes(ext)||entry.startsWith('__MACOSX/')||entry.split('/').some(s=>s.startsWith('.')))continue;
 if(/[?*\[\]\\]/.test(entry))throw new Error('Unsupported archive entry: '+entry);
 const bytes=execFileSync('unzip',['-p',path,entry],{maxBuffer:25*1024*1024});
 if(!bytes.length)continue;
 const id=hash(bytes);if(seen.has(id))continue;seen.add(id);
 const name=id+ext;
 await writeFile(join(out,name),bytes);
 photos.push({src:'assets/imports/'+name,alt:'Destiny XVI '+String(photos.length+1).padStart(2,'0'),category:'Collection',featured:photos.length<12});
 }
 }
 if(!photos.length)throw new Error('No supported photographs in ZIP collections');
 const file=join(root,'index.html'), html=await readFile(file,'utf8');
 const pattern=/window\.DESTINY_PHOTOS\s*=\s*(\[[\s\S]*?\]);\s*window\.DESTINY_FILM/;
 const match=html.match(pattern);if(!match)throw new Error('Gallery manifest not found');
 const existing=JSON.parse(match[1]).filter(p=>!p.src.startsWith('data:image/svg+xml')&&!p.src.startsWith('assets/imports/'));
 for(const p of existing){try{const id=hash(await readFile(join(root,p.src)));if(seen.has(id))continue;seen.add(id)}catch{} photos.push(p)}
 await writeFile(file,html.replace(pattern,()=> 'window.DESTINY_PHOTOS = '+JSON.stringify(photos)+'; window.DESTINY_FILM'));
 console.log('Gallery ready:',photos.length,'photographs');
}
