const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
for(const [f,a] of [['NotoSans-Regular.ttf','Noto'],['NotoSans-Bold.ttf','Noto'],['NotoSansGujarati-Regular.ttf','Gu'],['NotoSansGujarati-Bold.ttf','Gu']])GlobalFonts.registerFromPath('dist/fonts/'+f,a);
require('../dist/vendor/toolkit-libs.js');
const ctx=vm.createContext({console,document:{createElement:s=>createCanvas(1,1)},localStorage:{getItem:()=>null,setItem:()=>{}},QRCode:global.QRCode,Math,Date,Uint8Array,Uint32Array,ArrayBuffer,DataView,TextEncoder,Intl,Blob,crypto:crypto.webcrypto});
for(const p of ['dist/tools-data.js','dist/engines.js','dist/templates.js','dist/services.js','dist/v3.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
(async()=>{
const run=s=>vm.runInContext(s,ctx),out=[];
const st={paper:'a4',paperOrientation:'landscape',photoOrientation:'landscape',width:35,height:45,copies:12,gap:3,margin:5,border:.4,fit:'cover',borderColor:'#111111',bg:'#ffffff'};
ctx.st=st;
let q=run('photoGeometry(st)');assert.equal(q.pw,297);assert.equal(q.ph,210);assert.equal(q.w,45);assert.equal(q.h,35);assert.equal(q.b,.4);out.push('Landscape A4 and 45 × 35 mm photo geometry');
let p=run('(()=>{let im=canvas(800,1200,"#a22"),x=im.getContext("2d");x.fillStyle="#3e7";x.fillRect(110,165,440,520);return createPhotoPages([im],st,[{zoom:120,x:15,y:-20,rotate:5}],0)})()'),c=p.cs[0];assert.equal(c.width,3508);assert.equal(c.height,2480);assert.equal(p.cs.length,1);let original=c.toBuffer('image/png');fs.writeFileSync('qa/v3-passport-landscape.png',original);out.push('300 dpi landscape sheet, adjusted synthetic photo and border');
let d=run('(()=>{let im=canvas(800,1200,"#a22"),x=im.getContext("2d");x.fillStyle="#3e7";x.fillRect(110,165,440,520);return createPhotoPages([im],st,[{zoom:100,x:0,y:0,rotate:0}],0)})()');assert.notDeepEqual(d.cs[0].toBuffer('image/png'),original);out.push('Pan/zoom/rotation change exported image');
let doc=await PDFLib.PDFDocument.create();let im=await doc.embedJpg(c.toBuffer('image/jpeg'));let page=doc.addPage([q.pw*72/25.4,q.ph*72/25.4]);page.drawImage(im,{x:0,y:0,width:page.getWidth(),height:page.getHeight()});let loaded=await PDFLib.PDFDocument.load(await doc.save());assert(Math.abs(loaded.getPage(0).getWidth()/72*25.4-297)<0.001);out.push('Exact physical PDF landscape page dimensions');
assert.throws(()=>run('photoGeometry({...st,width:400,height:400})'));out.push('Oversize photos rejected');
assert.equal(run('flatServices.length'),96);assert.equal(run('servicePrice("0-1")'),null);assert.throws(()=>run('validateAppointment({name:"",phone:"123",date:"2020-01-01",time:"10:00",service:"0-1"})'));let booking=run('validateAppointment({name:"Sample Customer",phone:"9999999999",date:"2030-01-01",time:"10:00",service:"0-1",notes:"Test request"},new Date("2026-12-26T00:00:00Z"))');assert.equal(booking.start,'2030-01-01T04:30:00.000Z');out.push('Appointment validation, 96 choices, IST conversion, unset prices locked');
assert.throws(()=>run('validateAppointment({name:"Sample",phone:"9999999999",date:"2020-01-01",time:"10:00",service:"0-1"})'));out.push('Past booking dates rejected');
for(let v=0;v<3;v++){let list=run('biodataPages({...biodataData(),family:("પરિવારની વિગતો અને અન્ય માહિતી.\\n").repeat(100)},'+v+')');assert(list.length>=3);assert(list.every(c=>c.width===1240&&c.height===1754))}out.push('Long Gujarati biodata paginates in all 3 layouts');
let result={checks:out,passed:out.length,livePayment:false,onlineBooking:false,notes:'Appointment is a local request draft; no merchant/account approved. No paid receipt in browser. No real customer data.'};fs.writeFileSync('qa/V3_QA.json',JSON.stringify(result,null,2));console.log(result);
})().catch(e=>{console.error(e);process.exit(1)})
