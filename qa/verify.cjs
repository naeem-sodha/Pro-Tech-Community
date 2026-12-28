const vm=require('vm'),fs=require('fs'),assert=require('assert'),crypto=require('crypto');
const code=fs.readFileSync('dist/engines.js','utf8'), data=fs.readFileSync('dist/tools-data.js','utf8');
const c={console,TextEncoder,Uint8Array,Uint32Array,DataView,ArrayBuffer,Date,Math,Intl,Blob,crypto:crypto.webcrypto};
vm.createContext(c);
const report=vm.runInContext(data+'\n'+code+String.raw`
;({
 catalogue:TOOLS.length,enabled:TOOLS.filter(t=>t.kind!=='pending').length,unique:new Set(TOOLS.map(t=>t.id)).size,
 checks:{
 md5:md5(new TextEncoder().encode('hello'))==='5d41402abc4b2a76b9719d911017c592',
 calculation:expr('(20+5)*3')===75,
 exponent:expr('2^3^2')===512,
 scientific:Math.abs(expr('sin(pi/2)')-1)<1e-9,
 range:pagesList('3,1-2',4).join(',')==='2,0,1',
 rangeReject:(()=>{try{pagesList('10',3);return false}catch{return true}})(),
 age:ageExact(dateOnly('2000-01-01'),dateOnly('2026-12-26')).join(',')==='26,11,25',
 words:numberWords(1234.5).includes('fifty paise'),
 csv:parseCSV('Name,Line\n"A,B",Yes')[1][0]==='A,B',
 crc:crc32(new TextEncoder().encode('123456789'))===0xcbf43926
 },
})`,c);
delete report.missing;
assert(report.catalogue===175&&report.unique===175&&report.enabled===175);assert(Object.values(report.checks).every(Boolean));
require('../dist/vendor/toolkit-libs.js');
(async()=>{let d=await PDFLib.PDFDocument.create();for(let i of [1,2]){let fixture=await PDFLib.PDFDocument.create();fixture.addPage([210,297]);let source=await PDFLib.PDFDocument.load(await fixture.save());for(let page of await d.copyPages(source,source.getPageIndices()))d.addPage(page)}let out=await PDFLib.PDFDocument.load(await d.save());report.checks.pdfMerge=out.getPageCount()===2;let q=new QRCode(-1,1);q.addData('https://example.com');q.make();report.checks.qr=q.getModuleCount()>=21;
assert(Object.values(report.checks).every(Boolean));report.browserVerified=[];report.limitations=['175 workflows included; some are deliberately basic or browser-dependent.','Advanced features simplified or browser-dependent; not all individually end-to-end tested.','AI segmentation, multilingual OCR, native Excel upload, full transliteration, complete astrology and all advanced templates not equivalent to reference.','No accounts, payments or online government issuance.'];fs.writeFileSync('qa/QA_RESULTS.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2))})()
