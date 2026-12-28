const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
let createCanvas;try{({createCanvas}=require('@napi-rs/canvas'))}catch{({createCanvas}=require('/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/@napi-rs/canvas'))}
const ROOT=path.resolve(__dirname,'..');
require(ROOT+'/dist/vendor/toolkit-libs.js');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function canvas(w,h,bg){const c=createCanvas(Math.round(w),Math.round(h));if(bg){const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height)}return c}
(async()=>{
for(const edition of [path.basename(ROOT)]){
 let ctx=vm.createContext({canvas,clamp,Math,Number,Object,Set,Array,Error,console});vm.runInContext(fs.readFileSync(ROOT+'/dist/photo-pro.js','utf8'),ctx);
 const run=(str)=>vm.runInContext(str,ctx);
 const red=canvas(100,160,'#dd0000'),blue=canvas(100,160,'#0022ee');
 ctx.src=[red,blue];
 const out=[];
 for(const id of ['photo-print-8','photo-print-4x6','photo-4x6-a4','notary-photo','joint-photo','photo-print-a4','pvc-card-print']){
 ctx.id=id;
 const r=run('photoProRender(id,photoProDefaults(id),src,[photoProReset(),photoProReset()])');
 const q=r.q;
 assert.equal(r.c.width,Math.round(q.pw*300/25.4));assert.equal(r.c.height,Math.round(q.ph*300/25.4));
 if(id==='photo-print-8'){assert.equal(q.copies,8);assert.equal(q.cols,4);assert.equal(q.rows,2);assert.equal(q.pw,152.4);assert.equal(q.ph,101.6);assert.equal(q.w,35);assert.equal(q.h,45)}
 if(id==='photo-print-4x6'){assert.equal(r.c.width,1200);assert.equal(r.c.height,1800);assert.equal(q.copies,1)}
 if(id==='photo-4x6-a4'){assert.equal(q.w,101.6);assert.equal(q.h,152.4);assert.equal(q.copies,2);assert.equal(q.pageCount,1)}
 if(id==='photo-print-a4'){assert.equal(r.c.width,2480);assert.equal(r.c.height,3508);assert.equal(q.w,210);assert.equal(q.h,297)}
 const cells=run('photoProRects(photoProGeometry(id,photoProDefaults(id)),0)');
 assert(cells.every(v=>v.x>=-1e-8&&v.y>=-1e-8&&v.x+v.w<=q.pw+1e-8&&v.y+v.h<=q.ph+1e-8));
 let doc=await PDFLib.PDFDocument.create(),im=await doc.embedJpg(r.c.toBuffer('image/jpeg')),p=doc.addPage([q.pw*72/25.4,q.ph*72/25.4]);p.drawImage(im,{x:0,y:0,width:p.getWidth(),height:p.getHeight()});
 let loaded=await PDFLib.PDFDocument.load(await doc.save());
 assert(Math.abs(loaded.getPage(0).getWidth()*25.4/72-q.pw)<1e-8);
 const pr=run('photoProRender(id,photoProDefaults(id),src,[photoProReset(),photoProReset()],0,680)');assert(Math.max(pr.c.width,pr.c.height)<=680);
 out.push(id+' '+r.c.width+'×'+r.c.height+', '+q.copies+' copies');
 }
 const joint=run("photoProRender('joint-photo',{...photoProDefaults('joint-photo'),mode:'separate',copies:1},src,[photoProReset(),photoProReset()])");
 const r=run("photoProRects(photoProGeometry('joint-photo',{...photoProDefaults('joint-photo'),copies:1}),0)[0]");
 const x=joint.c.getContext('2d'),px=joint.q.px;
 let left=x.getImageData(Math.round((r.x+r.w*.25)*px),Math.round((r.y+r.h*.5)*px),1,1).data,right=x.getImageData(Math.round((r.x+r.w*.75)*px),Math.round((r.y+r.h*.5)*px),1,1).data;
 assert(left[0]>200&&left[2]<30);assert(right[2]>200&&right[0]<30);
 assert.throws(()=>run("photoProGeometry('photo-print-8',{...photoProDefaults('photo-print-8'),orientation:'portrait',width:35,height:45})"));
 assert.equal(run("photoProGeometry('photo-print-8',{...photoProDefaults('photo-print-8'),orientation:'portrait',width:30,height:35}).cols"),2);
 assert.equal(run("photoProGeometry('photo-4x6-a4',{...photoProDefaults('photo-4x6-a4'),copies:5}).pageCount"),3);
 console.log(edition,out.join(' | '),'PASS: two distinct joint photo regions, bounds, exact PDF dimensions, invalid geometry rejected and 5-up A4 pagination');
}
})().catch(e=>{console.error(e);process.exit(1)});
