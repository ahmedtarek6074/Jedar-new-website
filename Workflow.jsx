import React,{useState} from 'react';
const steps=[
  [['الموجز','Brief'],['نراجع الموقع والميزانية وأولوياتك معًا.','Walk the site together and agree on priorities and budget.']],
  [['الفكرة','Concept'],['نستعرض بدائل التوزيع والخامات وتختار الاتجاه المناسب.','Review layouts and finishes together and select a direction.']],
  [['التنسيق','Coordination'],['ننسّق الرسومات المعمارية والإنشائية والخدمات قبل التنفيذ.','Coordinate architectural, structural and building services drawings.']],
  [['التنفيذ','Construction'],['نتابع الأعمال والعينات في الموقع ونراجع التقدم معك.','Review samples, site progress and completed work with the team.']],
  [['التسليم','Handover'],['نعاين المساحة معك ونراجع الملاحظات حتى التسليم.','Inspect the space together and close out the handover list.']]
];
const outputs = [
  ['نحدد الاستخدامات وعدد المستخدمين، ونراجع القياسات وأولويات الصرف. تتسلم موجزًا يحدد نطاق العمل ومعايير اعتماد التصميم.','We map the users, check measurements and agree where the budget matters most. You receive a written brief defining the scope and design priorities.'],
  ['نقارن مسارات الحركة وتوزيع الأثاث والإضاءة. تراجع البدائل ولوحة الخامات معنا ثم تعتمد المخطط المبدئي.','Compare circulation, furniture layouts and lighting options. Review the material palette and sign off the preferred layout.'],
  ['نراجع تقاطعات الإنشاءات والتكييف والكهرباء مع الأسقف والتشطيبات. نثبت الحلول في رسومات تفصيلية يرجع إليها فريق الموقع.','We check structure and building services against ceilings and finishes. Agreed details are documented in the drawing set used on site.'],
  ['تُراجع عينات الخامات قبل التركيب. نتابع ترتيب الأعمال ونسجل الملاحظات والقرارات المطلوبة في كل زيارة.','Material samples are reviewed before installation. Site reviews track sequencing, workmanship and decisions needed to keep the work moving.'],
  ['نعدّ قائمة الملاحظات غرفة بغرفة، ثم نراجع الإصلاحات معك ونسلّم المستندات المتفق عليها.','Walk each room with the site team, record outstanding items, review corrections and receive the agreed handover documents.']
];
export default function Workflow({ar}){
  const [active,select]=useState(0),i=ar?0:1;
  return <section className="wrap section-pad process-map"><h2>{ar?'من الفكرة إلى التسليم':'From concept to handover'}</h2>
    <div className="process-track" style={{'--progress':active/4}}>{steps.map(([label],n)=><button key={n} type="button" aria-pressed={active===n} onClick={()=>select(n)}><b>{String(n+1).padStart(2,'0')}</b><span>{label[i]}</span></button>)}</div>
    <p aria-live="polite"><strong>{steps[active][1][i]}</strong><br/>{outputs[active][i]}</p></section>;
}
