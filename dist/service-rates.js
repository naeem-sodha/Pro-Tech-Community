'use strict';
// Optional browser-local drafts. Never included in the distributed application.
// Never use editable browser rates for collecting money.
function approvedQuote(r){const raw=priceDraftRead()[r.id];if(!raw||r.status==='L'||r.status==='P')return null;const d=normalizePriceRow(raw,r);if(d.mode!=='fixed'&&d.mode!=='free')return null;return {amountPaise:d.amountPaise,feeTreatment:'unconfirmed',unit:d.unit,notes:d.notes,official:d.officialFee}}
function serviceQuoteText(r,lang='en'){
 const q=approvedQuote(r),gu=lang==='gu',t=(a,b)=>gu?b:a;
 if(!q)return t('Appointment · price on request','મુલાકાત · ભાવ પૂછો');
 if(q.amountPaise===0)return t('Free assistance (₹0)','મફત સહાય (₹0)');
 const amt=money(q.amountPaise/100),unit=t(q.unit,PR_UNIT_GU[q.unit]||q.unit);
 return amt+' / '+unit+(q.feeTreatment==='inclusive'?t(' · includes applicable official fee',' · લાગુ સરકારી ફી સહિત'):q.feeTreatment==='unconfirmed'?t(' · local draft, confirm fees',' · સ્થાનિક ડ્રાફ્ટ, ફી ચકાસો'):'');
}
function serviceRateRows(parent){return '<div class="service-rate-list">'+PT_PRICES.filter(r=>r.parent===parent).map(r=>{let q=approvedQuote(r),restricted=r.status==='L'||r.status==='P';return '<div class="service-rate-line"><div><h3>'+H(tr(r.en,r.gu))+'</h3><div class="service-rate-price '+(!q?'quote-only':'')+'">'+H(serviceQuoteText(r,language))+'</div>'+(q?.notes?'<small>'+H(q.notes)+'</small>':'')+(restricted?'<small class="price-restricted">'+tr(r.status==='L'?'Authorisation required; referral only':'Partner confirmation required',r.status==='L'?'મંજૂરી જરૂરી; ફક્ત રેફરલ':'પાર્ટનરની ખાતરી જરૂરી')+'</small>':'')+'</div><button class="secondary" data-view="booking?service='+H(r.id)+'">'+tr(!q?'Appointment / quote':'Appointment',!q?'મુલાકાત / ભાવ પૂછો':'મુલાકાત')+'</button></div>'}).join('')+'</div>'}
function quoteNote(r){
 const q=approvedQuote(r);
 let notes=[];
 if(q?.feeTreatment==='inclusive')notes.push(tr('Owner-entered total includes applicable government fee. Final eligibility and government fee will be checked before service.','માલિકે આપેલી કુલ રકમમાં લાગુ સરકારી ફી સામેલ છે. સેવા પહેલાં પાત્રતા અને સરકારી ફી ચકાસવામાં આવશે.'));
 if(q?.feeTreatment==='unconfirmed')notes.push(tr('Fee breakdown is not yet confirmed. This is an owner-entered quote, not an official government charge.','ફીની વિગત હજી નક્કી નથી. આ માલિકનો ભાવ છે, સરકારી ફી નથી.'));
 if(r.id==='0-7.1')notes.push(tr('Official e-Shram registration is free. Any separately permitted optional support must be disclosed; no registration charge is collected here.','અધિકૃત ઈ-શ્રમ નોંધણી મફત છે. માન્ય વૈકલ્પિક સહાય હોય તો અલગ દર્શાવવી. અહીં નોંધણીની ફી લેવાતી નથી.'));
 if(r.parent==='0-1'||r.parent==='11-1')notes.push(tr('Aadhaar services through official UIDAI channels only. Centre-only services require authorisation.','આધાર સેવા ફક્ત અધિકૃત UIDAI માધ્યમથી. કેન્દ્રમાં થતી સેવા માટે મંજૂરી જરૂરી છે.'));
 if(r.status==='L')notes.push(tr('Authorisation required. Appointment is referral/enquiry only; no regulated service or payment is enabled.','મંજૂરી જરૂરી છે. મુલાકાત માત્ર રેફરલ/પૂછપરછ છે; અધિકૃત સેવા કે ચુકવણી ચાલુ નથી.'));
 else if(r.status==='P')notes.push(tr('Requires partner confirmation before proceeding.','આગળ વધતાં પહેલાં પાર્ટનરની ખાતરી જરૂરી છે.'));
 if(q?.notes)notes.push(q.notes);
 return notes.join(' ');
}
