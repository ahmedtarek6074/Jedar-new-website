import {trackEvent} from './analytics';
const attempts=new WeakMap();
export async function recordThenOpen(form,type,text,destination,ar,onWhatsAppSaved) {
  const previous=attempts.get(form);
  if(previous?.pending)return;
  const id=previous?.text===text ? previous.id : crypto.randomUUID();
  attempts.set(form,{text,id,pending:true});
  const buttons=[...form.querySelectorAll('button[type=submit]')];
  buttons.forEach(b=>b.disabled=true);
  try{
    const response=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,type,text}),signal:AbortSignal.timeout(12000)});
    if(!response.ok || (await response.json()).id!==id)throw Error();
    // Conversion: the request was recorded. No PII is sent to analytics.
    trackEvent('generate_lead',{event_category:'form', event_label:type, form_type:type, page_path:window.location.pathname+window.location.hash});
    if (onWhatsAppSaved && destination.startsWith('https://wa.me/')) {
      onWhatsAppSaved(destination);
    } else {
      window.location.assign(destination);
    }
  }catch{
    window.alert(ar?'لم تؤكد Google Sheets تسجيل الطلب. بياناتك ما زالت في النموذج. يمكنك إعادة المحاولة.':'Google Sheets did not confirm your request. Your details are still here. Please retry.');
  }finally{
    buttons.forEach(b=>b.disabled=false);
    attempts.set(form,{id,text,pending:false});
  }
}
