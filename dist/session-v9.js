'use strict';
/* Customer documents are transient. Preferences and rates remain local, never customer data. */
let ptActiveJobs=0,ptClearTimer=null,ptLastSessionView=null;
const ptRenderBase=render,ptNavigateBase=navigate,ptDownloadBase=download,ptPrintBase=printBlob,ptButtonBase=button,ptActionBase=action;
const ptNetworkKinds=new Set(['ip','yt-thumbnail']);
const ptExternalKinds=new Set(['whatsapp']);
function ptRelease(){
 clearTimeout(ptClearTimer);ptClearTimer=null;jobSeq++;
 if(typeof activeCleanup==='function'){try{activeCleanup()}catch{}activeCleanup=null}
 objectUrls.forEach(u=>{try{URL.revokeObjectURL(u)}catch{}});objectUrls=[];lastResult=null;
 document.querySelectorAll('#tool-fields input[type=file]').forEach(e=>{e.value=''});
 document.querySelectorAll('#tool-fields canvas,#preview canvas').forEach(c=>{c.width=1;c.height=1});
 document.querySelectorAll('#preview video,#tool-fields video').forEach(v=>{if(v.srcObject?.getTracks)v.srcObject.getTracks().forEach(t=>t.stop());v.srcObject=null;v.removeAttribute('src')});
}
function ptSessionClear(){
 if(ptActiveJobs){toast(tr('Wait for the current task to finish.','ચાલુ કામ પૂરું થવા દો.'));return}
 ptRelease();ptLastSessionView=null;
 render();toast(tr('Customer session cleared. Downloads remain on your device.','ગ્રાહકનું સેશન સાફ થયું. ડાઉનલોડ તમારી ડિવાઇસમાં છે.'));
}
function ptScheduleClear(){
 const v=ptLastSessionView,auto=E('#pt-auto-clear');
 if(!v||!auto?.checked)return;clearTimeout(ptClearTimer);
 ptClearTimer=setTimeout(()=>{if(v!==ptLastSessionView||view!==v||!E('#pt-auto-clear')?.checked)return;if(ptActiveJobs){ptScheduleClear();return}ptSessionClear()},3500)
}
download=function(...a){const r=ptDownloadBase(...a);ptScheduleClear();return r};
printBlob=function(...a){const r=ptPrintBase(...a);ptScheduleClear();return r};
function ptWrapJob(fn){return async function(...a){ptActiveJobs++;try{return await fn.apply(this,a)}finally{ptActiveJobs--}}}
button=function(label,fn,secondary=false){return ptButtonBase(label,ptWrapJob(fn),secondary)};
action=function(label,fn){return ptActionBase(label,ptWrapJob(fn))};
function ptBanner(t){
 const b=document.createElement('section');b.className='pt-session';b.setAttribute('aria-label',tr('Customer session privacy','ગ્રાહક સેશન ગોપનીયતા'));
 const online=ptNetworkKinds.has(t.kind),out=ptExternalKinds.has(t.kind);
 b.innerHTML='<div><strong>'+ (online?tr('Online tool · explicit request only','ઓનલાઇન ટૂલ · તમારી વિનંતી પર'):out?tr('External link · opens only when requested','બાહ્ય લિંક · તમારી વિનંતી પર ખૂલે'):tr('Private local workspace','ખાનગી સ્થાનિક કાર્યસ્થળ'))+'</strong><small>'+tr('Files and customer inputs are not saved by Pro Tech. Downloaded copies stay on your device.','ફાઇલ અને ગ્રાહકની માહિતી Pro Tech સેવ કરતું નથી. ડાઉનલોડ આ ડિવાઇસમાં રહે છે.')+'</small></div><div class="session-buttons"><label><input id="pt-auto-clear" type="checkbox" checked> '+tr('Clear after export','એક્સપોર્ટ પછી સાફ કરો')+'</label><button type=button class="pt-session-clear">'+tr('Finish & clear','પૂરું કરો અને સાફ કરો')+'</button></div>';
 E('.workspace')?.before(b);b.querySelector('.pt-session-clear').onclick=ptSessionClear;
 b.querySelector('#pt-auto-clear').onchange=()=>{if(!E('#pt-auto-clear').checked)clearTimeout(ptClearTimer)};
}
render=function(){
 if(ptActiveJobs&&ptLastSessionView){if(view!==ptLastSessionView||query){view=ptLastSessionView;query='';E('#query').value='';history.replaceState(null,'','#'+view)}toast(tr('Finish the current operation first.','ચાલુ કામ પહેલાં પૂરું કરો.'));return}
 if(ptLastSessionView){ptRelease();ptLastSessionView=null}
 ptRenderBase();if(current&&view.startsWith('tool/')){ptLastSessionView=view;ptBanner(current)}
};
navigate=function(v){if(ptActiveJobs&&ptLastSessionView){toast(tr('Finish the current operation first.','ચાલુ કામ પહેલાં પૂરું કરો.'));return}return ptNavigateBase(v)};
window.addEventListener('pagehide',ptRelease);
document.addEventListener('input',e=>{if(e.target.closest('#tool-fields')&&ptClearTimer){clearTimeout(ptClearTimer);ptClearTimer=null}});
const ptPrivacyBase=renderPrivacy;
renderPrivacy=function(){return ptPrivacyBase()+'<section class="panel" style="margin-top:16px"><h2>'+tr('Customer-by-customer privacy','દરેક ગ્રાહકની ગોપનીયતા')+'</h2><p>'+tr('File tools run in browser memory. Finish & clear releases selected files, previews and temporary output; automatic clearing is on by default after a tool download or opening print output. It does not delete saved downloads, or guarantee forensic erasure of browser/OS memory. Shop preferences and saved rates remain on this device.','ફાઇલ ટૂલ બ્રાઉઝરની મેમરીમાં ચાલે છે. Finish & clear ફાઇલો, પ્રિવ્યૂ અને તાત્કાલિક પરિણામ સાફ કરે છે. ડાઉનલોડ કે પ્રિન્ટ પછી આપમેળે સાફ થાય છે. ડાઉનલોડ થયેલી ફાઇલ રહે છે; બ્રાઉઝર મેમરી સંપૂર્ણ રીતે ભૂંસવાની ખાતરી નથી. શોપના ભાવ અને સેટિંગ આ ડિવાઇસમાં રહે છે.')+'</p><p>'+tr('Public IP and YouTube thumbnails are explicitly online when requested. Official portal, WhatsApp and UPI links open other services at your request. Local voice recognition is enabled only when supported; no online speech fallback.','Public IP અને YouTube thumbnail તમારી વિનંતી પર ઓનલાઇન છે. અધિકૃત પોર્ટલ, WhatsApp અને UPI લિંક તમારી વિનંતી પર ખૂલે છે. વોઇસ માત્ર લોકલ સપોર્ટ હોય ત્યારે ચાલે છે.')+'</p></section>'};
if(current&&view.startsWith('tool/')){ptLastSessionView=view;render()}
