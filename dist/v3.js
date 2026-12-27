'use strict';
// Photo studio: measured millimetres, real 300 dpi pages, drag and zoom, crop confined to each photo.
function photoGeometry(s){
 let pw=s.paper==='4x6'?101.6:s.paper==='5x7'?127:210,ph=s.paper==='4x6'?152.4:s.paper==='5x7'?177.8:297;
 if(s.paperOrientation==='landscape')[pw,ph]=[ph,pw];
 let w=Number(s.width),h=Number(s.height);if(s.photoOrientation==='landscape'&&h>w||s.photoOrientation==='portrait'&&w>h)[w,h]=[h,w];
 const g=Number(s.gap),m=Number(s.margin),b=Number(s.border),copies=Number(s.copies);
 if(![w,h,g,m,b,copies].every(Number.isFinite)||w<5||h<5||g<0||m<0||b<0||b>Math.min(w,h)/4||copies<1||copies>100||!Number.isInteger(copies))throw Error('Check size, margin, border and copy count.');
 let cols=Math.floor((pw-2*m+g)/(w+g)),rows=Math.floor((ph-2*m+g)/(h+g));if(cols<1||rows<1)throw Error('Photos do not fit. Reduce size or margins.');
 return {pw,ph,w,h,g,m,b,copies,cols,rows,per:cols*rows,px:300/25.4};
}
function adjustedPhoto(x,im,xx,yy,w,h,a){
 x.save();x.translate(xx+w/2,yy+h/2);x.beginPath();x.rect(-w/2,-h/2,w,h);x.clip();x.fillStyle=a.bg||'#fff';x.fillRect(-w/2,-h/2,w,h);
 const iw=im.width,ih=im.height,rad=(a.rotate||0)*Math.PI/180,sw=Math.abs(Math.cos(rad))*iw+Math.abs(Math.sin(rad))*ih,sh=Math.abs(Math.sin(rad))*iw+Math.abs(Math.cos(rad))*ih;
 let z=(a.fit==='contain'?Math.min(w/sw,h/sh):Math.max(w/sw,h/sh))*a.zoom/100;
 x.translate((a.x/100)*w/2,(a.y/100)*h/2);x.rotate(rad);x.drawImage(im,-iw*z/2,-ih*z/2,iw*z,ih*z);x.restore();
}
function createPhotoPages(ims,s,adjustments,variant){
 const q=photoGeometry(s),{pw,ph,w,h,g,m,b,copies,cols,per,px}=q,cs=[];
 for(let p=0;p<Math.ceil(copies/per);p++){
 let c=canvas(pw*px,ph*px,'#fff'),x=c.getContext('2d'),count=Math.min(per,copies-p*per),usedRows=Math.ceil(count/cols);
 let ox=variant===1?(pw-(Math.min(cols,count)*w+(Math.min(cols,count)-1)*g))/2:m,oy=variant===1?(ph-(usedRows*h+(usedRows-1)*g))/2:m;
 for(let j=0;j<count;j++){let i=(p*per+j)%ims.length,xx=(ox+(j%cols)*(w+g))*px,yy=(oy+Math.floor(j/cols)*(h+g))*px;adjustedPhoto(x,ims[i],xx,yy,w*px,h*px,{...adjustments[i],fit:s.fit,bg:s.bg});
 if(b>0){x.strokeStyle=s.borderColor;x.lineWidth=b*px;x.strokeRect(xx+b*px/2,yy+b*px/2,(w-b)*px,(h-b)*px)}
 if(variant===2){let d=Math.min(g/2,m,1)*px;if(d>0){x.strokeStyle='#888';x.lineWidth=.7;x.setLineDash([3,3]);x.strokeRect(xx-d,yy-d,w*px+2*d,h*px+2*d);x.setLineDash([])}}}
 cs.push(c)
 }
 return {cs,q};
}
const oldPhotoSheetV3=photoSheet;
photoSheet=function(t){if(t.kind!=='photo-sheet')return oldPhotoSheetV3(t);
 let ims=[],adj=[],selected=0,seq=0;
 fields(file('images','Select original photo(s)','image/*',true)+sel('paper','Print paper',[['a4','A4 · 210 × 297 mm'],['4x6','4 × 6 in'],['5x7','5 × 7 in']],'a4')+
 row(sel('paperOrientation','Paper orientation',[['portrait','Portrait'],['landscape','Landscape']],'portrait'),sel('photoOrientation','Photo orientation',[['portrait','Portrait'],['landscape','Landscape']],'portrait'))+
 row(field('width','Photo width (mm)',t.id==='passport'?35:60,'number','min=5 max=297 step=.1'),field('height','Photo height (mm)',t.id==='passport'?45:70,'number','min=5 max=297 step=.1'))+
 row(field('copies','Copies',t.id==='passport'?12:8,'number','min=1 max=100'),field('gap','Gap (mm)',3,'number','min=0 max=30 step=.1'),field('margin','Outer margin (mm)',5,'number','min=0 max=30 step=.1'))+
 row(field('border','Border thickness (mm)',.25,'number','min=0 max=5 step=.05'),field('borderColor','Border colour','#333333','color'),field('bg','Photo background','#ffffff','color'))+
 sel('fit','Image placement',[['cover','Fill frame / adjustable crop'],['contain','Fit entire original photo']],'cover')+
 '<section class="photo-adjust"><h3>Photo adjustment</h3><label class="field">Edit photo<select id="f-editPhoto"><option>Choose images first</option></select></label><div id="photo-frame" class="photo-frame"><p>Upload a photo to adjust it here</p></div><p class="note">Drag the image inside the frame or use the controls. Each photo has its own adjustment.</p>'+
 row(field('zoom','Zoom %',100,'range','min=50 max=300 step=1'),field('panx','Horizontal position',0,'range','min=-100 max=100'),field('pany','Vertical position',0,'range','min=-100 max=100'))+
 row(field('rotate','Rotation °',0,'range','min=-180 max=180'),'<button type="button" class="secondary" id="photo-reset">Reset adjustment</button>')+'</section>');
 const settings=()=>Object.fromEntries(['paper','paperOrientation','photoOrientation','width','height','copies','gap','margin','border','borderColor','bg','fit'].map(id=>[id,V(id)]));
 const reset=()=>({zoom:100,x:0,y:0,rotate:0});
 const controls=()=>{let a=adj[selected]||reset();for(let [id,k] of [['zoom','zoom'],['panx','x'],['pany','y'],['rotate','rotate']])E('#f-'+id).value=a[k]};
 function preview(){if(!ims.length)return;try{let q=photoGeometry(settings()),f=E('#photo-frame'),d=320/Math.max(q.w,q.h),c=canvas(q.w*d,q.h*d,'#fff'),x=c.getContext('2d');adjustedPhoto(x,ims[selected],0,0,c.width,c.height,{...adj[selected],fit:V('fit'),bg:V('bg')});if(q.b){x.strokeStyle=V('borderColor');x.lineWidth=q.b*d;x.strokeRect(q.b*d/2,q.b*d/2,c.width-q.b*d,c.height-q.b*d)}f.replaceChildren(c);let drag=null;c.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,ax:adj[selected].x,ay:adj[selected].y};c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!drag)return;let r=c.getBoundingClientRect();adj[selected].x=clamp(drag.ax+(e.clientX-drag.x)*200/r.width,-100,100);adj[selected].y=clamp(drag.ay+(e.clientY-drag.y)*200/r.height,-100,100);controls();adjustedPhoto(x,ims[selected],0,0,c.width,c.height,{...adj[selected],fit:V('fit'),bg:V('bg')});if(q.b){x.strokeStyle=V('borderColor');x.lineWidth=q.b*d;x.strokeRect(q.b*d/2,q.b*d/2,c.width-q.b*d,c.height-q.b*d)}};c.onpointerup=c.onpointercancel=()=>{drag=null};msg('')}catch(e){msg(e.message)}}
 E('#f-images').onchange=async()=>{const n=++seq;try{let a=await Promise.all(F('images').map(img));if(n!==seq||!E('#photo-frame'))return;ims=a;adj=ims.map(reset);selected=0;E('#f-editPhoto').innerHTML=ims.map((_,i)=>'<option value="'+i+'">Photo '+(i+1)+'</option>').join('');controls();preview()}catch(e){msg(e.message)}};
 E('#f-editPhoto').onchange=()=>{selected=+V('editPhoto');controls();preview()};
 for(let [id,k] of [['zoom','zoom'],['panx','x'],['pany','y'],['rotate','rotate']])E('#f-'+id).oninput=()=>{if(adj[selected]){adj[selected][k]=N(id);preview()}};
 for(let k of ['paper','paperOrientation','width','height','gap','margin','border','borderColor','bg','fit'])E('#f-'+k).oninput=preview;
 E('#f-photoOrientation').onchange=()=>{let w=N('width'),h=N('height'),v=V('photoOrientation');if((v==='landscape'&&h>w)||(v==='portrait'&&w>h)){E('#f-width').value=h;E('#f-height').value=w}preview()};
 E('#photo-reset').onclick=()=>{if(adj[selected]){adj[selected]=reset();controls();preview()}};
 note('300 DPI • Exact millimetres • Border 0 for borderless. Print PDF at Actual size / 100%. Verify destination passport/ID photo requirements; this is a generic photo layout tool.');
 button('Create print-ready sheet',async()=>{if(!ims.length)throw Error('Select your photos first.');let {cs,q}=createPhotoPages(ims,settings(),adj,studioVariant),b=await canvasPDF(cs,[q.pw*72/25.4,q.ph*72/25.4]);await showPDF(b,'photo-sheet.pdf');E('#result-note').textContent=q.w+' × '+q.h+' mm · '+q.pw+' × '+q.ph+' mm paper · 300 DPI · '+cs.length+' page(s)';action('First page JPG',async()=>download(await cblob(cs[0],'image/jpeg',.98),'photo-sheet.jpg'));action('First page PNG',async()=>download(await cblob(cs[0]),'photo-sheet.png'))});
};
// Three distinct production compositions for service posters, business cards, and rate tables.
const highDesignIds=new Set(['seva-poster','rate-list','visiting','bulk-visiting']);
const designNames={
'seva-poster':[['City Signage','Bold block headline, service tiles and CTA'],['Neighbourhood Studio','Light editorial sidebar with service icons'],['Night Market','Dark neon service grid and glowing brand panel']],
'rate-list':[['Clear Ledger','Classic numbered, striped price table'],['Menu Board','Colour-coded split list and price badges'],['Premium Price Book','Black, gold and ivory ruled list']],
'visiting':[['Executive Ink','Dark diagonal business card'],['Swiss Grid','Clean editorial card with redacted-free contact zone'],['Signature Mark','Colour-gradient brand block and centered monogram']],
'bulk-visiting':[['Executive Ink','Dark diagonal business card'],['Swiss Grid','Editorial identity card'],['Signature Mark','Colour-gradient brand block']]
};
const oldLabelV3=optionLabel;optionLabel=(t,i)=>designNames[t.id]?.[i]||oldLabelV3(t,i);
const oldDefaultsV3=templateDefaults;templateDefaults=id=>id==='seva-poster'?['PRO TECH','DIGITAL SERVICE CENTRE','Online application assistance\nPAN card assistance\nPassport & PCC forms\nPrint & scan\nGraphic design\nWebsite design','Contact your local shop']:id==='rate-list'?['PRO TECH','SERVICE RATE CARD','Printing — Price on request\nPhotocopy — Price on request\nPassport photo — Price on request\nOnline application — Price on request\nGraphic design — Price on request','Official fees and service fees shown separately']:id==='visiting'||id==='bulk-visiting'?['PRO TECH','Your Name','Digital services • Graphic design\nPrint • Web design','+91 XXXXX XXXXX | email@example.com']:oldDefaultsV3(id);
const oldRenderV3=renderStudioCard;
function ownDesign(id,o,im,logo){
 let [w,h]=o.size||cardSize(id),v=Number(o.variant??studioVariant)||0,c=canvas(w,h,'#fff'),x=c.getContext('2d'),s=Math.min(w,h),m=s*.065,a=o.accent||'#6753d5',title=o.title||'',name=o.name||'',foot=o.footer||'',body=o.body||'',ink=o.ink||'#232e43';
 function box(xx,yy,ww,hh,col,r=0){x.fillStyle=col;if(r){rounded(x,xx,yy,ww,hh,r);x.fill()}else x.fillRect(xx,yy,ww,hh)}
 function txt(str,xx,yy,ww,fs,col,weight='700',align='left'){fitLine(x,str,xx,yy,ww,fs,weight,align,col)}
 function grad(c1,c2){let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,c1);g.addColorStop(1,c2);return g}
 if(id==='visiting'||id==='bulk-visiting'){
  let dark='#101c34';if(v===0){box(0,0,w,h,grad(dark,'#34446a'));x.fillStyle=a;x.beginPath();x.moveTo(w*.83,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(w*.58,h);x.closePath();x.fill();box(m,h*.20,w*.14,s*.013,'#e7c280');txt(title,m,h*.19,w*.6,s*.064,'#e7c280');txt(name,m,h*.46,w*.67,s*.105,'#fff');studioText(x,body,m,h*.62,w*.59,s*.043,s*.061,'#d6e1fb','left','400',3);txt(foot,m,h*.91,w*.87,s*.035,'#fff','400');if(logo)drawFit(x,logo,w*.80,h*.17,w*.14,h*.32);else txt('PT',w*.84,h*.52,w*.18,s*.16,'#fff','700','center')}
  else if(v===1){box(0,0,w,h,o.bg||'#fff');box(0,0,w*.23,h,a);txt('PT',w*.115,h*.52,w*.19,s*.135,'#fff','700','center');if(logo)drawFit(x,logo,w*.04,h*.09,w*.15,h*.18);let L=w*.28;txt(title,L,h*.17,w*.61,s*.065,a);box(L,h*.22,w*.62,2,a);txt(name,L,h*.47,w*.65,s*.102,ink);studioText(x,body,L,h*.64,w*.64,s*.041,s*.058,ink,'left','400',3);txt(foot,L,h*.92,w*.64,s*.036,a,'400')}
  else{box(0,0,w,h,grad(a,'#18283d'));let cx=w*.5;box(w*.06,h*.11,w*.88,h*.78,'#ffffff',s*.035);if(logo)drawFit(x,logo,cx-s*.07,h*.14,s*.14,s*.12);else txt('PT',cx,h*.27,w*.6,s*.09,a,'700','center');txt(title,cx,h*.37,w*.77,s*.046,a,'700','center');txt(name,cx,h*.54,w*.78,s*.1,ink,'700','center');studioText(x,body,cx,h*.66,w*.76,s*.041,s*.055,ink,'center','400',2);txt(foot,cx,h*.835,w*.78,s*.033,a,'400','center')}
  return c;
 }
 let lines=body.split(/\n|\s*\|\s*/).filter(x=>x.trim());if(!lines.length)lines=['Add service information'];
 if(lines.length>30)throw Error('Use at most 30 service lines per poster; make a second page for more.');
 if(id==='rate-list'){
  let dark=v===2,bg=dark?'#162133':o.bg||'#fff',paper=dark?'#233045':'#fff',head=dark?'#eac77e':a,col=dark?'#f9f5ed':ink;box(0,0,w,h,bg);if(v===0){box(0,0,w,h*.22,a);txt(title,m,h*.075,w-2*m,s*.046,'#fff');txt(name,m,h*.17,w-2*m,s*.08,'#fff')}else if(v===1){box(m,m,w-2*m,h*.17,a,s*.02);txt(title,w/2,m+h*.045,w-4*m,s*.046,'#fff','700','center');txt(name,w/2,m+h*.11,w-4*m,s*.075,'#fff','700','center')}else{paperFrame(x,w,h,head,m*.42,2);txt(title,w/2,h*.09,w-3*m,s*.042,head,'700','center');txt(name,w/2,h*.17,w-3*m,s*.08,col,'700','center')}
  let y=h*.26,hh=(h*.58)/lines.length;for(let i=0;i<lines.length;i++){let [service,...pr]=lines[i].split(/\s+[—–-]\s+|\s*:\s*/);let price=pr.join(' — ')||'On request';if(v===0)box(m,y,w-2*m,hh*.91,i%2?'#eef2f8':paper,s*.009);else if(v===1){box(m,y,w-2*m,hh*.9,shade(a,i%2?'12':'20'),s*.016);box(w*.67,y+hh*.13,w*.25,hh*.64,a,s*.015)}else{box(m,y+hh*.88,w-2*m,1,'#bfa46b77')}
  txt(service,m+s*.02,y+hh*.58,w*.55,Math.min(s*.041,hh*.43),col,'600');txt(price,v===1?w*.795:w-m-s*.02,y+hh*.58,v===1?w*.22:w*.32,Math.min(s*.038,hh*.42),v===1?'#fff':head,'700',v===1?'center':'right');y+=hh}
  txt(foot,w/2,h*.94,w-3*m,s*.026,dark?'#eac77e':ink,'400','center');return c;
 }
 let dark=v===2,back=dark?'#101a33':o.bg||'#f8f9fd',fg=dark?'#fff':ink;box(0,0,w,h,back);
 let header=v===1?h*.24:h*.30;if(v===0){box(0,0,w,header,grad(a,'#273b78'));txt(title,m,h*.09,w-2*m,s*.05,'#fff');txt(name,m,h*.22,w-2*m,s*.08,'#fff');box(m,h*.265,w*.27,6,'#ffc36c')}
 else if(v===1){box(0,0,w*.13,h,a);txt(title,w*.2,h*.085,w*.73,s*.045,a);txt(name,w*.2,h*.17,w*.73,s*.075,ink);box(w*.2,h*.20,w*.73,3,a)}
 else{box(m,m,w-2*m,h*.20,grad(a,'#2f4773'),s*.02);txt(title,w/2,h*.12,w-4*m,s*.05,'#fff','700','center');txt(name,w/2,h*.19,w-4*m,s*.075,'#fff','700','center')}
 let cols=v===1?1:2,start=v===1?w*.2:m,aw=w-start-m,g=s*.025,wh=(aw-(cols-1)*g)/cols,rs=Math.ceil(lines.length/cols),yy=header+s*.015,hh=(h*.82-yy)/rs;
 for(let i=0;i<lines.length;i++){let xx=start+(i%cols)*(wh+g),y=yy+Math.floor(i/cols)*hh;box(xx,y,wh,hh*.86,dark?'#23304c':v===0?'#fff':shade(a,i%2?'16':'25'),s*.013);let rr=Math.min(hh*.25,s*.028);x.fillStyle=dark?'#4cdbca':a;x.beginPath();x.arc(xx+rr*1.6,y+hh*.43,rr,0,TAU);x.fill();txt(String(i+1),xx+rr*1.6,y+hh*.49,rr*1.7,rr,'#fff','700','center');txt(lines[i],xx+rr*3.1,y+hh*.50,wh-rr*3.5,Math.min(s*.035,hh*.35),fg,'600')}
 box(start,h*.87,aw,h*.085,dark?'#4cdbca':a,s*.012);txt(foot,start+aw/2,h*.925,aw-s*.05,s*.032,dark?'#101a33':'#fff','700','center');if(logo)drawFit(x,logo,w-m-s*.075,m*.4,s*.075,s*.075);return c;
}
renderStudioCard=function(id,o,im=null,logo=null){return highDesignIds.has(id)?ownDesign(id,o,im,logo):oldRenderV3(id,o,im,logo)};
renderCard=renderStudioCard;
// Biodata: three genuinely different styles and page-safe text flow. No mandatory religion or caste.
const oldBioDataV3=biodataData;
biodataData=()=>({...oldBioDataV3(),name:'Sample Name',role:'Marriage Biodata',personal:'Date of birth: 01 January 1998\nHeight: 5 ft 8 in\nResidence: Your city, Gujarat\nLanguages: Gujarati, Hindi, English',education:'Education: Bachelor of Commerce\nOccupation: Business professional',family:'Father: [Name]\nMother: [Name]\nSiblings: [Details]',about:'Interests and values: [Optional details]',contact:'Contact: +91 XXXXX XXXXX'});
TM.biodata=[['Royal Heritage','Fine gold ornament, emerald arch and centered portrait'],['Modern Profile','Sage editorial sidebar and personal detail cards'],['Rose Botanical','Blush folio, floral motif and two-column details']];
function bioOrnament(x,cx,cy,r,a){x.save();x.translate(cx,cy);x.strokeStyle=a;x.lineWidth=2;for(let j=0;j<8;j++){x.save();x.rotate(Math.PI*j/4);x.beginPath();x.ellipse(0,r*.42,r*.18,r*.41,0,0,TAU);x.stroke();x.restore()}x.restore()}
biodataPages=function(d,v,im=null){
 const W=1240,H=1754,a=d.accent||'#9c7550',m=76,ink=v===0?'#163f3a':v===1?'#253c46':'#55363f',bg=v===0?'#fffaf0':v===1?'#f8fcfa':'#fff8f7',pages=[];let c,x,y,mainX,mainW,pageNo=0;
 function init(){c=canvas(W,H,bg);x=c.getContext('2d');pageNo++;mainX=m;mainW=W-2*m;
 if(v===0){paperFrame(x,W,H,a,35,3);[ [88,88],[W-88,88],[88,H-88],[W-88,H-88] ].forEach(([cx,cy])=>bioOrnament(x,cx,cy,37,a));if(pageNo===1){x.fillStyle='#164a41';rounded(x,250,82,740,235,110);x.fill();fitLine(x,d.role||'Marriage Biodata',620,162,630,38,'700','center','#fff2d4');fitLine(x,d.name,620,245,630,58,'700','center','#fff');y=380;if(im){photoIn(x,im,490,345,260,275);y=690}else{bioOrnament(x,620,355,23,a);y=440}}else{fitLine(x,d.name+' · continued',620,130,950,36,'700','center',a);y=210}}
 else if(v===1){if(pageNo===1){rectCanvas(x,0,0,380,H,'#244b49');let yy=125;if(im){photoIn(x,im,60,65,260,345);yy=465}fitLine(x,'CONTACT',50,yy,280,27,'700','left','#e7f4e9');studioText(x,d.contact,50,yy+48,280,25,35,'#fff','left','400',18);mainX=438;mainW=730;fitLine(x,d.role||'Marriage Biodata',mainX,115,mainW,32,'400','left',a);fitLine(x,d.name,mainX,200,mainW,61,'700','left',ink);rectCanvas(x,mainX,245,mainW,4,a);y=325}else{fitLine(x,d.name+' · continued',m,125,1090,42,'700','left',ink);y=205}}
 else{rectCanvas(x,0,0,W,300,shade(a,'20'));bioOrnament(x,1150,80,80,a);bioOrnament(x,85,265,60,a);fitLine(x,d.role||'Marriage Biodata',W/2,105,1000,35,'400','center',a);fitLine(x,d.name,W/2,190,1000,65,'700','center',ink);if(pageNo===1&&im){photoIn(x,im,500,235,240,250,'round');y=550}else y=370}
 }
 function finish(){fitLine(x,'Page '+pageNo,W/2,H-45,300,18,'400','center',a);pages.push(c)}
 init();let blocks=[['PERSONAL DETAILS',d.personal],['EDUCATION & CAREER',d.education],['FAMILY DETAILS',d.family],['ABOUT',d.about],['CONTACT',d.contact]];
 for(let [title,body] of blocks){if(!body?.trim())continue;if(y+125>H-125){finish();init()}let headY=y; if(v===1){rectCanvas(x,mainX-16,y-34,mainW+18,48,shade(a,'20'));fitLine(x,title,mainX,y,mainW,25,'700','left',a)}else if(v===2){bioOrnament(x,mainX+13,y-12,14,a);fitLine(x,title,mainX+44,y,mainW-50,26,'700','left',a);rectCanvas(x,mainX,y+15,mainW,1,shade(a,'65'))}else{fitLine(x,title,mainX,y,mainW,27,'700','left',a);rectCanvas(x,mainX,y+10,mainW,2,shade(a,'65'))}y+=54;x.font='27px '+ST_FONT;let lines=wrap(x,body,mainW-12);for(let line of lines){if(y>H-125){finish();init();fitLine(x,title+' (continued)',mainX,y,mainW,25,'700','left',a);y+=47}x.font='27px '+ST_FONT;x.textAlign='left';x.fillStyle=ink;x.fillText(line,mainX,y,mainW-12);y+=40}y+=34}
 finish();return pages;
};
// Services: no guessed prices or false confirmation. Appointments can be requested from this private preview.
// Approved shop prices will be explicitly maintained, separate from official fees.
const SERVICE_PRICE_CATALOG={};
const flatServices=SERVICES.flatMap((group,gi)=>group.rows.map((r,ri)=>({...r,key:gi+'-'+ri,group:group.en,groupGu:group.gu})));
function servicePrice(key){const p=SERVICE_PRICE_CATALOG[key];return p&&Number.isSafeInteger(p.shopPaise)&&p.shopPaise>=0?p:null}
function todayIST(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function validateAppointment(d,now=new Date()){let name=d.name?.trim(),phone=d.phone?.replace(/\D/g,'');if(!name||name.length>80)throw Error('Enter customer name (maximum 80 characters).');if(!/^\d{10,13}$/.test(phone))throw Error('Enter a valid contact number.');if(!((typeof PT_PRICES!=='undefined'&&PT_PRICES.some(r=>r.id===d.service))||flatServices.some(r=>r.key===d.service)))throw Error('Select a service.');if(!/^\d{4}-\d\d-\d\d$/.test(d.date)||!/^\d\d:\d\d$/.test(d.time))throw Error('Select preferred date and time.');let start=new Date(d.date+'T'+d.time+':00+05:30');if(!Number.isFinite(+start)||new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(start)!==d.date||start<=now)throw Error('Choose a future appointment time.');if(d.notes?.length>300)throw Error('Keep notes to 300 characters.');return {...d,name,phone,start:start.toISOString()}}
