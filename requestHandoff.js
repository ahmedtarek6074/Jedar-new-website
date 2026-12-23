import {measure,paidEntry} from './analytics.js';
const attempts=new WeakMap();

function openDestination(destination){
  if(destination.startsWith('mailto:')){
    window.location.assign(destination);
    return;
  }
  window.open(destination,'_blank','noopener,noreferrer');
}

export async function recordThenOpen(form,type,text,destination,ar){
  const previous=attempts.get(form);
  if(previous?.pending)return;
  const id=previous?.text===text ? previous.id : crypto.randomUUID();
  attempts.set(form,{text,id,pending:true});
  const buttons=[...form.querySelectorAll('button[type=submit]')];
  buttons.forEach(b=>b.disabled=true);
  try{
    const response=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,type,text,attribution:type==='client'?paidEntry():undefined}),signal:AbortSignal.timeout(12000)});
    if(!response.ok || (await response.json()).id!==id)throw Error();
    if(type==='client'){
      measure('generate_lead',id);
      if(destination.startsWith('https://wa.me/')) measure('whatsapp_click');
    }
    openDestination(destination);
  }catch{
    window.alert(ar?'لم تؤكد Google Sheets تسجيل الطلب. يمكنك المحاولة مرة أخرى أو التواصل مباشرة.':'Google Sheets did not confirm your request. You can retry or contact us directly.');
  }finally{
    buttons.forEach(b=>b.disabled=false);
    attempts.set(form,{id,text,pending:false});
  }
}
