import React,{useState} from 'react';
import {choice,decide} from './analytics';
export default function MeasurementChoice({ar}) {
  const [open,setOpen]=useState(()=>!choice());
  if(navigator.globalPrivacyControl) return null;
  function select(v){ setOpen(false); decide(v); }
  const button={border:'1px solid #aaa',background:'#fff',color:'#172328',padding:'8px 15px',cursor:'pointer',font:'inherit',borderRadius:5};
  return <>
    <div style={{textAlign:'center',padding:'8px 0 72px'}}><button type="button" style={button} onClick={()=>setOpen(true)}>{ar?'إعدادات الخصوصية':'Privacy settings'}</button></div>
    {open && <aside dir={ar?'rtl':'ltr'} style={{position:'fixed',bottom:12,left:'50%',transform:'translateX(-50%)',zIndex:9999,width:'min(94vw,560px)',boxSizing:'border-box',background:'#172328',color:'white',borderRadius:12,padding:16,fontSize:14,lineHeight:1.65}}>
      {ar?'هل تسمح باستخدام ملفات الارتباط ومشاركة بيانات الزيارة والتفاعل مع Google وMeta وTikTok وSnapchat لقياس الإعلانات وتخصيصها؟ يمكنك تغيير اختيارك من أسفل الصفحة.':'Allow cookies and sharing visit and interaction data with Google, Meta, TikTok and Snapchat for measurement and personalised ads? Change your choice in the footer.'}
      <div style={{display:'flex',gap:10,marginTop:10}}>
        <button type="button" style={button} onClick={()=>select('yes')}>{ar?'سماح':'Allow'}</button>
        <button type="button" style={button} onClick={()=>select('no')}>{ar?'رفض':'Decline'}</button>
      </div>
    </aside>}
  </>;
}

