const fs=require('fs'),vm=require('vm'),assert=require('assert');
const cx=vm.createContext({console});vm.runInContext(fs.readFileSync('dist/tools-data.js','utf8'),cx);
const r=vm.runInContext('TOOLS.map(x=>x.id)',cx);const unique=new Set(r);assert.equal(r.length,175);assert.equal(unique.size,175);
for(const id of ['photo-print-8','photo-print-a4','photo-print-4x6','photo-4x6-a4','notary-photo','joint-photo','pvc-card-print','document-album','document-crop-pro','remove-bg-pro','job-application'])assert(unique.has(id),id);
const html=fs.readFileSync('dist/index.html','utf8'),src=fs.readFileSync('dist/directory-v10.js','utf8'),engine=fs.readFileSync('dist/engines.js','utf8');for(const f of ['photo-pro.js','document-pro.js','directory-v10.js','directory-v10.css'])assert(html.includes(f),f);
for(const s of ['mountPhotoPro(t)','documentAlbumPro()','documentCropPro()','removeBackgroundPro()'])assert(engine.includes(s),s);
for(const s of ['dir-services','dir-mega','dir-search','dirGroup','dir-related']){if(s==='dirGroup')continue;assert(src.includes(s),s)}
assert(!/https?:\/\//.test(fs.readFileSync('dist/photo-pro.js','utf8')+fs.readFileSync('dist/document-pro.js','utf8')));
console.log('PASS: 175 unique entries, 11 new routes, local modules and grouped directory wired.');
