'use strict';
// Measured print layouts. All images, adjustments and generated files stay in this tab.
const PHOTO_PRO_IDS=new Set(['photo-print-8','photo-print-4x6','photo-4x6-a4','notary-photo','joint-photo','photo-print-a4','pvc-card-print']);
const PHOTO_PRO_NAMES={'photo-print-8':'8 photos · 4×6','photo-print-4x6':'Single 4×6','photo-4x6-a4':'4×6 on A4','notary-photo':'Notary photo','joint-photo':'Joint photo','photo-print-a4':'Full A4 photo','pvc-card-print':'Existing card print'};
const PHOTO_PRO_PAPER={a4:[210,297],'4x6':[101.6,152.4],'5x7':[127,177.8]};
const photoProReset=()=>({zoom:100,x:0,y:0,rotate:0});
function photoProDefaults(id){return {paper:['photo-print-8','photo-print-4x6'].includes(id)?'4x6':'a4',orientation:id==='photo-print-8'?'landscape':'portrait',width:id==='photo-print-8'?35:id==='pvc-card-print'?85.6:id==='joint-photo'?50:id==='notary-photo'?35:101.6,height:id==='photo-print-8'?45:id==='pvc-card-print'?54:id==='joint-photo'?40:id==='notary-photo'?45:152.4,copies:id==='photo-print-8'?8:id==='photo-4x6-a4'||id==='pvc-card-print'?2:id==='notary-photo'||id==='joint-photo'?4:1,gap:id==='photo-print-8'||id==='photo-4x6-a4'?2:3,margin:id==='photo-print-8'||id==='photo-4x6-a4'?2:5,border:id==='notary-photo'?.5:0,borderColor:'#222222',background:'#ffffff',fit:'cover',mode:'shared',split:50,innerGap:0,cardLayout:'horizontal',cutGuides:'off'};}
function photoProGeometry(id,s){
 const base=PHOTO_PRO_PAPER[s.paper];if(!base)throw Error('Choose a paper size.');
 let [pw,ph]=base;if(s.orientation==='landscape')[pw,ph]=[ph,pw];
 let w=Number(s.width),h=Number(s.height),copies=Number(s.copies),gap=Number(s.gap),margin=Number(s.margin),border=Number(s.border);
 const full=id==='photo-print-a4'||id==='photo-print-4x6';
 if(full){w=pw;h=ph;copies=1;gap=margin=0;}
 if(id==='photo-4x6-a4'){w=101.6;h=152.4}
 if(id==='photo-print-8')copies=8;
 if(![w,h,pw,ph,copies,gap,margin,border].every(Number.isFinite)||w<5||h<5||copies<1||copies>24||!Number.isInteger(copies)||gap<0||margin<0||border<0||border>Math.min(w,h)/4)throw Error('Check the photo dimensions, copies, margins and border.');
 const paired=id==='pvc-card-print'&&s.mode==='separate',horizontal=s.cardLayout!=='vertical',cellW=paired&&horizontal?2*w+gap:w,cellH=paired&&!horizontal?2*h+gap:h;
 const cols=Math.floor((pw-2*margin+gap+1e-8)/(cellW+gap)),rows=Math.floor((ph-2*margin+gap+1e-8)/(cellH+gap));
 if(cols<1||rows<1)throw Error('The photo does not fit the selected paper. Reduce photo size or margin.');
 let per=cols*rows;if(id==='photo-print-8'){if(cols<(s.orientation==='landscape'?4:2)||rows<(s.orientation==='landscape'?2:4))throw Error('Eight photos need 4 × 2 landscape or 2 × 4 portrait. Reduce size, gap or margin.');per=8;}
 const pageCount=Math.ceil(copies/per);if(pageCount>12)throw Error('Use 12 sheets or fewer per export.');
 return {pw,ph,w,h,cellW,cellH,paired,horizontal,copies,gap,margin,border,cols:id==='photo-print-8'?(s.orientation==='landscape'?4:2):cols,rows:id==='photo-print-8'?(s.orientation==='landscape'?2:4):rows,per,pageCount,px:300/25.4};
}
function photoProRects(q,page){
 const count=Math.min(q.per,q.copies-page*q.per),cols=Math.min(q.cols,count),rows=Math.ceil(count/cols),
 ox=(q.pw-cols*q.cellW-(cols-1)*q.gap)/2,oy=(q.ph-rows*q.cellH-(rows-1)*q.gap)/2;
 return Array.from({length:count},(_,j)=>({x:ox+(j%cols)*(q.cellW+q.gap),y:oy+Math.floor(j/cols)*(q.cellH+q.gap),w:q.cellW,h:q.cellH}));
}
function photoProDrawCrop(ctx,im,x,y,w,h,a,s){
 if(!im){ctx.fillStyle='#e5e9ef';ctx.fillRect(x,y,w,h);return;}
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=s.background;ctx.fillRect(x,y,w,h);
 const rad=a.rotate*Math.PI/180,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,
 rw=Math.abs(Math.cos(rad))*iw+Math.abs(Math.sin(rad))*ih,rh=Math.abs(Math.sin(rad))*iw+Math.abs(Math.cos(rad))*ih,
 z=(s.fit==='contain'?Math.min(w/rw,h/rh):Math.max(w/rw,h/rh))*a.zoom/100;
 ctx.translate(x+w/2+a.x*w/200,y+h/2+a.y*h/200);ctx.rotate(rad);ctx.drawImage(im,-iw*z/2,-ih*z/2,iw*z,ih*z);ctx.restore();
}
function photoProGuide(ctx,x,y,w,h,scale,q){if(q.gap===0&&q.margin===0)return;const d=Math.max(0,Math.min(1.5,q.gap/2||q.margin/2))*scale;if(!d)return;ctx.save();ctx.strokeStyle='#64748b';ctx.lineWidth=Math.max(.6,.12*scale);ctx.beginPath();for(const [a,b,sx,sy] of [[x,y,-1,-1],[x+w,y,1,-1],[x,y+h,-1,1],[x+w,y+h,1,1]]){ctx.moveTo(a+sx*d,b);ctx.lineTo(a,b);ctx.moveTo(a,b+sy*d);ctx.lineTo(a,b)}ctx.stroke();ctx.restore()}
function photoProDpi(im,a,w,h,s){if(!im)return 0;let rad=a.rotate*Math.PI/180,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,rw=Math.abs(Math.cos(rad))*iw+Math.abs(Math.sin(rad))*ih,rh=Math.abs(Math.sin(rad))*iw+Math.abs(Math.cos(rad))*ih,z=(s.fit==='contain'?Math.min(w/rw,h/rh):Math.max(w/rw,h/rh))*a.zoom/100;return Math.floor(25.4/z)}
function photoProDrawCell(ctx,images,adjust,s,q,r,scale){
 let {x,y,w,h}=r;x*=scale;y*=scale;w*=scale;h*=scale;
 ctx.fillStyle=s.background;ctx.fillRect(x,y,w,h);
 if(q.paired){const a=q.w*scale,b=q.h*scale,g=q.gap*scale;for(let i=0;i<2;i++){let xx=x+(q.horizontal?i*(a+g):0),yy=y+(q.horizontal?0:i*(b+g));photoProDrawCrop(ctx,images[i],xx,yy,a,b,adjust[i],s);if(q.border){const z=q.border*scale;ctx.strokeStyle=s.borderColor;ctx.lineWidth=z;ctx.strokeRect(xx+z/2,yy+z/2,a-z,b-z)}if(s.cutGuides==='on')photoProGuide(ctx,xx,yy,a,b,scale,q)}return}
 if(s.mode==='separate'){
 const split=clamp(Number(s.split)||50,25,75)/100,g=clamp(Number(s.innerGap)||0,0,q.w/4)*scale,aw=(w-g)*split;
 photoProDrawCrop(ctx,images[0],x,y,aw,h,adjust[0],s);
 photoProDrawCrop(ctx,images[1],x+aw+g,y,w-aw-g,h,adjust[1],s);
 }else photoProDrawCrop(ctx,images[0],x,y,w,h,adjust[0],s);
 if(q.border){const b=q.border*scale;ctx.strokeStyle=s.borderColor;ctx.lineWidth=b;ctx.strokeRect(x+b/2,y+b/2,w-b,h-b)}
 if(s.cutGuides==='on')photoProGuide(ctx,x,y,w,h,scale,q);
}
function photoProRender(id,s,images,adjust,page=0,limit=0){
 const q=photoProGeometry(id,s);if(page<0||page>=q.pageCount)throw Error('Page does not exist.');
 const scale=limit?Math.min(q.px,limit/Math.max(q.pw,q.ph)):q.px,c=canvas(q.pw*scale,q.ph*scale,'#fff'),ctx=c.getContext('2d');
 photoProRects(q,page).forEach(r=>photoProDrawCell(ctx,images,adjust,s,q,r,scale));return {c,q};
}
function mountPhotoPro(t){
 if(!PHOTO_PRO_IDS.has(t.id))return false;
 const id=t.id,joint=id==='joint-photo',pvc=id==='pvc-card-print',two=joint||pvc,full=id==='photo-print-a4'||id==='photo-print-4x6',eight=id==='photo-print-8',onA4=id==='photo-4x6-a4',initial=photoProDefaults(id);
 let images=[null,null],adjust=[photoProReset(),photoProReset()],tokens=[0,0],viewPage=0,raf=0,disposed=false,exporting=false,viewZoom=100;
 const el=(suffix)=>E('#pp-'+suffix),options=(k,values)=>values.map(([a,b])=>'<option value="'+H(a)+'" '+(String(a)===String(initial[k])?'selected':'')+'>'+H(b)+'</option>').join(''),
 input=(k,label,unit='',min=0,max=297,step=.1)=>'<label class="pp-field">'+label+'<input type="number" id="pp-'+k+'" value="'+initial[k]+'" min="'+min+'" max="'+max+'" step="'+step+'">'+(unit?'<small>'+unit+'</small>':'')+'</label>',
 select=(k,label,values)=>'<label class="pp-field">'+label+'<select id="pp-'+k+'">'+options(k,values)+'</select></label>',
 htmlUpload=(i,label)=>'<label class="pp-upload" id="pp-drop-'+i+'"><span class="pp-upload-icon" aria-hidden="true">▧</span><strong>'+label+'</strong><span id="pp-name-'+i+'">Select JPG, PNG or WebP</span><input id="pp-file-'+i+'" type="file" accept="image/*"></label>',
 htmlAdjust=(i)=>'<section class="pp-adjust" id="pp-adjust-'+i+'" hidden><h4>'+(pvc?(i?'Back side':'Front side'):!joint?'Photo adjustment':i?'Right portrait':'Photo / left portrait')+'</h4><div class="pp-crop" id="pp-crop-'+i+'"></div><div class="pp-adjust-grid">'+[['zoom','Zoom',50,300,100,'%'],['rotate','Rotation',-180,180,0,'°'],['x','Horizontal',-100,100,0,'%'],['y','Vertical',-100,100,0,'%']].map(([k,l,min,max,v,u])=>'<label>'+l+' <output id="pp-out-'+i+'-'+k+'">'+v+u+'</output><input type="range" id="pp-a-'+i+'-'+k+'" min="'+min+'" max="'+max+'" value="'+v+'"></label>').join('')+'</div><div class="pp-quick"><button type="button" data-pp-act="left" data-pp-i="'+i+'">↺ 90°</button><button type="button" data-pp-act="right" data-pp-i="'+i+'">↻ 90°</button><button type="button" data-pp-act="center" data-pp-i="'+i+'">Center</button><button type="button" data-pp-act="reset" data-pp-i="'+i+'">Reset</button></div></section>';
 const papers=full||eight||onA4?[[initial.paper,initial.paper==='a4'?'A4 · 210 × 297 mm':'4×6 in · 101.6 × 152.4 mm']]:[['a4','A4 · 210 × 297 mm'],['4x6','4×6 in · 101.6 × 152.4 mm'],['5x7','5×7 in']];
 fields('<section class="pp-root" id="pp-root"><div class="pp-intro"><span>PRINT STUDIO · LOCAL ONLY</span><p>No sign-in. Your photos stay on this device.</p></div>'+
 (joint?select('mode','Photo source',[['shared','One existing joint photo'],['separate','Two separate portraits']]):pvc?select('mode','Card sides',[['shared','Single side'],['separate','Front & back']]):'')+
 '<div class="pp-uploads">'+htmlUpload(0,joint?'Choose joint / left photo':pvc?'Choose front side':'Upload photo')+(two?'<div id="pp-second" hidden>'+htmlUpload(1,pvc?'Choose back side':'Choose right portrait')+'</div>':'')+'</div>'+
 '<div class="pp-caption">Use your own photos. Backgrounds are not automatically removed.</div>'+
 '<details class="pp-details" open><summary>Print settings</summary><div class="pp-settings">'+select('paper','Paper size',papers)+select('orientation','Paper direction',eight?[['landscape','Landscape — 4 × 2 grid'],['portrait','Portrait — 2 × 4 smaller photos']]:[['portrait','Portrait'],['landscape','Landscape']])+
 (full||onA4?'':input('width','Photo width','mm',5,297)+input('height','Photo height','mm',5,297))+
 (full||eight?'':input('copies',pvc?'Copies / sets':'Copies','',1,24,1))+(full?'':input('gap','Gap','mm',0,30)+input('margin','Outer margin','mm',0,30))+
 input('border','Border thickness','mm',0,10,.1)+
 '<label class="pp-field">Border colour<input type="color" id="pp-borderColor" value="'+initial.borderColor+'"></label><label class="pp-field">Photo canvas colour<input type="color" id="pp-background" value="'+initial.background+'"></label>'+
 select('fit','Crop style',[['cover','Fill photo / adjustable crop'],['contain','Fit complete image']])+
 (joint?'<div id="pp-split-panel" hidden>'+input('split','Left portrait share','%',25,75,1)+input('innerGap','Portrait gap','mm',0,10)+'</div>':pvc?'<div id="pp-split-panel" hidden>'+select('cardLayout','Arrange sides',[['horizontal','Side by side'],['vertical','Stacked']])+'</div>':'')+(full?'':select('cutGuides','Cut guides',[['off','No cut marks'],['on','Print corner guides']]))+'</div>'+
 (eight?'<p class="pp-caption">Eight portrait prints: default 35 × 45 mm on landscape 4×6 paper, four columns and two rows; for portrait paper try 30 × 35 mm. Confirm required photo size.</p>':id==='notary-photo'?'<p class="pp-caption">Editable photo sizes and borders. This is a generic layout, not a notarization or legal compliance service.</p>':id==='pvc-card-print'?'<p class="pp-caption">Print an existing user-owned card image at generic 85.6 × 54 mm; crop the original first if needed. No card issuance or verification.</p>':'')+'</details>'+
 '<div class="pp-adjustments">'+htmlAdjust(0)+(two?htmlAdjust(1):'')+'</div><div class="pp-related"><b>Related photo tools</b><div>'+[...PHOTO_PRO_IDS].filter(k=>k!==id).map(k=>'<button type="button" class="secondary" data-view="tool/'+k+'">'+H(PHOTO_PRO_NAMES[k])+'</button>').join('')+'</div></div></section>');
 const root=el('root'),preview=E('#preview'),result=E('#result-note'),active=()=>!disposed&&el('root')===root;
 preview.innerHTML='<div class="pp-result"><div class="pp-view-toolbar"><button type="button" id="pp-prev" aria-label="Previous sheet">←</button><span id="pp-page">Sheet 1</span><button type="button" id="pp-next" aria-label="Next sheet">→</button><label>View zoom <input type="range" id="pp-viewzoom" min="50" max="150" value="100"><output id="pp-viewlabel">100%</output></label></div><div class="pp-paper-preview" id="pp-sheet"><div class="pp-empty"><strong>Ready to print?</strong><p>Choose a photo to preview your sheet.</p></div></div><div class="pp-stats" id="pp-stats" role="status"></div><p id="pp-quality" class="pp-quality" role="status"></p></div>';
 function settings(){const s={...initial};for(const k of Object.keys(initial)){const x=el(k);if(x)s[k]=typeof initial[k]==='number'?Number(x.value):x.value;}if(!two)s.mode='shared';return s}
 function displayControls(i){for(const k of ['zoom','rotate','x','y']){let a=adjust[i];el('a-'+i+'-'+k).value=a[k];el('out-'+i+'-'+k).textContent=Math.round(a[k])+(k==='rotate'?'°':'%')}}
 function schedule(){if(!active())return;if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{raf=0;render()})}
 function complete(s){return !!images[0]&&(s.mode!=='separate'||!!images[1])}
 function readyButtons(s,valid){for(const b of [btnPDF,btnJPG,btnPNG])b.disabled=exporting||!valid||!complete(s)}
 function release(c){if(c&&c.tagName==='CANVAS'){c.width=c.height=1}}
 function render(){
 if(!active())return;const s=settings();root.classList.toggle('pp-has-photo',complete(s));try{
 const q=photoProGeometry(id,s);viewPage=clamp(viewPage,0,q.pageCount-1);
 el('stats').textContent=q.w+' × '+q.h+' mm photo · '+q.pw+' × '+q.ph+' mm paper · '+q.copies+(q.paired?' front/back sets / ':' copies / ')+q.pageCount+' sheet(s) · 300 DPI export';
 el('page').textContent='Sheet '+(viewPage+1)+' / '+q.pageCount;el('prev').disabled=viewPage===0;el('next').disabled=viewPage===q.pageCount-1;
 let density=[];for(let i=0;i<(two?2:1);i++){
  let ad=el('adjust-'+i),crop=el('crop-'+i);ad.hidden=!images[i]||(i===1&&s.mode!=='separate');if(ad.hidden)continue;
  const w=joint&&s.mode==='separate'?(q.w-clamp(s.innerGap,0,q.w/4))*(i===0?clamp(s.split,25,75):100-clamp(s.split,25,75))/100:q.w,h=q.h,sc=220/Math.max(w,h);density.push(photoProDpi(images[i],adjust[i],w,h,s));
  let c=crop.querySelector('canvas');const cw=Math.round(w*sc),ch=Math.round(h*sc);
  if(!c||c.width!==cw||c.height!==ch){release(c);c=canvas(cw,ch,'#fff');c.tabIndex=0;c.setAttribute('aria-label','Photo crop: drag or use arrows to reposition');let drag=null;
   c.onpointerdown=e=>{e.preventDefault();drag={id:e.pointerId,x:e.clientX,y:e.clientY,ax:adjust[i].x,ay:adjust[i].y};c.focus();c.setPointerCapture(e.pointerId)};
   c.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let r=c.getBoundingClientRect();adjust[i].x=clamp(drag.ax+(e.clientX-drag.x)*200/r.width,-100,100);adjust[i].y=clamp(drag.ay+(e.clientY-drag.y)*200/r.height,-100,100);displayControls(i);schedule()};
   c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>{drag=null};
   c.onkeydown=e=>{const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(!delta)return;e.preventDefault();adjust[i].x=clamp(adjust[i].x+delta[0]*(e.shiftKey?5:1),-100,100);adjust[i].y=clamp(adjust[i].y+delta[1]*(e.shiftKey?5:1),-100,100);displayControls(i);schedule()};
   crop.replaceChildren(c)}
  photoProDrawCrop(c.getContext('2d'),images[i],0,0,c.width,c.height,adjust[i],s);
 }
 const quality=el('quality');const low=density.length?Math.min(...density):0;quality.textContent=density.length?'Source detail: about '+low+' PPI at this crop'+(low<250?' · Low resolution — consider a larger original.':' · Good print resolution.'):'';quality.classList.toggle('warn',low>0&&low<250);const paper=el('sheet'),old=paper.querySelector('canvas');if(complete(s)){let {c}=photoProRender(id,s,images,adjust,viewPage,680);c.style.width=(viewZoom/100*100)+'%';c.style.maxWidth='none';c.setAttribute('aria-label','Measured print layout preview');release(old);paper.replaceChildren(c)}else if(old){release(old);paper.innerHTML='<div class="pp-empty">Choose all required photos.</div>'}
 msg('');readyButtons(s,true);
 }catch(e){el('stats').textContent=e.message;let paper=el('sheet');release(paper.querySelector('canvas'));paper.innerHTML='<div class="pp-empty">Check print settings.</div>';msg(e.message);readyButtons(s,false)}
 }
 async function load(i,f){const n=++tokens[i];images[i]=null;adjust[i]=photoProReset();displayControls(i);schedule();if(!f)return;
 try{const im=await img(f);if(!active()||tokens[i]!==n)return;images[i]=im;el('name-'+i).textContent=f.name;schedule()}catch(e){if(active()&&tokens[i]===n){msg(e.message);el('name-'+i).textContent='Unable to open image';}}}
 for(let i=0;i<(two?2:1);i++){
 const f=el('file-'+i),d=el('drop-'+i);f.onchange=()=>load(i,f.files[0]);
 d.ondragover=e=>{e.preventDefault();d.classList.add('dragging')};d.ondragleave=()=>d.classList.remove('dragging');d.ondrop=e=>{e.preventDefault();d.classList.remove('dragging');load(i,e.dataTransfer.files[0])};
 for(const k of ['zoom','rotate','x','y'])el('a-'+i+'-'+k).oninput=()=>{adjust[i][k]=Number(el('a-'+i+'-'+k).value);displayControls(i);schedule()};
 }
 root.onclick=e=>{const b=e.target.closest('[data-pp-act]');if(!b)return;const i=Number(b.dataset.ppI),a=adjust[i];switch(b.dataset.ppAct){case'left':a.rotate=((a.rotate+450)%360)-180;break;case'right':a.rotate=((a.rotate+270)%360)-180;break;case'center':a.x=a.y=0;break;case'reset':adjust[i]=photoProReset();break;}displayControls(i);schedule()};
 for(const k of Object.keys(initial)){const x=el(k);if(x)x.oninput=()=>{if(k==='mode'){let sep=x.value==='separate';el('second').hidden=el('split-panel').hidden=!sep;if(!sep){tokens[1]++;images[1]=null;el('file-1').value='';el('name-1').textContent='Select JPG, PNG or WebP';adjust[1]=photoProReset();displayControls(1)}}viewPage=0;schedule()}}
 el('prev').onclick=()=>{viewPage--;schedule()};el('next').onclick=()=>{viewPage++;schedule()};el('viewzoom').oninput=e=>{viewZoom=Number(e.target.value);el('viewlabel').textContent=viewZoom+'%';const c=el('sheet').querySelector('canvas');if(c)c.style.width=viewZoom+'%'};
 async function make(format){
 const s=settings(),q=photoProGeometry(id,s);if(!complete(s))throw Error('Select all required photos.');
 const ticket=jobSeq,src=images.slice(),a=adjust.map(o=>({...o}));exporting=true;readyButtons(s,true);
 try{
  const entries=[],doc=format==='pdf'?await PDFLib.PDFDocument.create():null;
  for(let p=0;p<q.pageCount;p++){
   if(!active()||jobSeq!==ticket)return;
   const {c}=photoProRender(id,s,src,a,p);
   try{if(doc){const b=await cblob(c,'image/jpeg',.98),im=await doc.embedJpg(await b.arrayBuffer()),page=doc.addPage([q.pw*72/25.4,q.ph*72/25.4]);page.drawImage(im,{x:0,y:0,width:page.getWidth(),height:page.getHeight()})}
   else entries.push([id+'-'+(p+1)+'.'+format,await cblob(c,format==='png'?'image/png':'image/jpeg',.98)]);}finally{c.width=c.height=1}
   await new Promise(r=>setTimeout(r,0));
  }
  const payload=doc?new Blob([await doc.save()],{type:'application/pdf'}):entries.length===1?entries[0][1]:await zipFiles(entries);
  if(active()&&jobSeq===ticket){download(payload,id+(doc?'.pdf':entries.length===1?'.'+format:'-'+format+'.zip'));result.textContent='Exported '+q.pageCount+' sheet(s) · '+Math.round(q.pw*q.px)+' × '+Math.round(q.ph*q.px)+' px per sheet.';}
 }finally{exporting=false;if(active())schedule()}
 }
 const btnPDF=button('Download print PDF',()=>make('pdf')),btnJPG=button('Download JPG',()=>make('jpg'),true),btnPNG=button('Download PNG',()=>make('png'),true);
 note('Print PDFs at Actual size / 100%. Full-size images use 300 pixels per inch; PDF carries exact physical paper size. Multi-sheet image downloads are ZIP archives. Downloaded files remain yours; clear them manually when no longer needed.');
 activeCleanup=()=>{disposed=true;tokens=tokens.map(n=>n+1);if(raf)cancelAnimationFrame(raf);images.fill(null);for(let i=0;i<(two?2:1);i++){const f=el('file-'+i);if(f)f.value='';release(el('crop-'+i)?.querySelector('canvas'))}release(el('sheet')?.querySelector('canvas'));};
 schedule();return true;
}
