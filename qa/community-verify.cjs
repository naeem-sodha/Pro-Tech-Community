const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const store=new Map(),ctx=vm.createContext({console,Intl,Math,Date,URL,TextEncoder,Uint8Array,Uint32Array,DataView,ArrayBuffer,Blob,crypto:crypto.webcrypto,document:{addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},tr:(a,b)=>a,language:'en'});
for(const file of ['tools-data.js','engines.js','templates.js','services.js','v3.js','pricing.js','service-rates.js','community.js','portal-hub.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('PT_PRICES.length'),181);assert.equal(run('Object.keys(priceDraftRead()).length'),0);assert.equal(run('PT_PRICES.filter(r=>approvedQuote(r)).length'),0);
assert.equal(run('shopConfig().whatsapp'), '');assert.equal(run('shopConfig().name'),'');assert.throws(()=>run('normalizeShopConfig({whatsapp:"12"})'));
run('localStorage.setItem(COMMUNITY_CONFIG_KEY,JSON.stringify({name:"Example shop",whatsapp:""}))');assert.equal(run('shopConfig().name'),'Example shop');
run('localStorage.setItem(PRICE_KEY,JSON.stringify({"0-1.1":{mode:"fixed",amount:"25",unit:"per request"}}))');assert.equal(run('approvedQuote(PT_PRICES.find(p=>p.id==="0-1.1")).amountPaise'),2500);
assert.equal(run('PORTALS.length'),71);assert.equal(run('PORTALS.flatMap(p=>p.links).length'),91);
assert.equal(run('PORTALS.find(p=>p.id==="aadhaar").links.some(x=>x.url.includes("/du"))'),true);
for(const path of fs.readdirSync('dist').filter(n=>/\.(js|html|css)$/.test(n))){const s=fs.readFileSync('dist/'+path,'utf8');assert.ok(!/naeem|sodha|pasand|koonpro|okbizaxis|9974240386|7990929117|9898987970|bhavnagar|ભાવનગર/i.test(s),path+' private marker');}
assert.ok(!fs.existsSync('dist/gpay.js')&&!fs.existsSync('dist/imported-rates.js'));
console.log('PASS: 181 unseeded rate lines, anonymous shop defaults, optional local settings, local rate edit, 71 portal cards / 91 links, no embedded owner identifiers or gateway.');
