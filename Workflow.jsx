import React from 'react';
import {FiCheckCircle, FiClipboard, FiLayers, FiPenTool, FiTool} from 'react-icons/fi';

const steps = [
  {
    label: ['الموجز', 'Brief'],
    icon: FiClipboard,
    body: ['نزور الموقع ونفهم استخدامات المساحة والميزانية قبل أي رسم.', 'We visit the site and agree on how the space will be used, the priorities and the budget before drawing.'],
    deliverables: [['زيارة موقع وقياسات', 'Site visit & survey'], ['نطاق عمل مكتوب', 'Written scope'], ['أولويات الميزانية', 'Budget priorities']]
  },
  {
    label: ['الفكرة', 'Concept'],
    icon: FiPenTool,
    body: ['نختبر توزيع الفراغات ولوحة الخامات والإضاءة ونختار اتجاهًا واحدًا.', 'We test layouts, the material palette and lighting, then agree one clear direction.'],
    deliverables: [['مخططات توزيع', 'Layout options'], ['لوحة خامات', 'Material palette'], ['رندر مبدئي', 'Concept render']]
  },
  {
    label: ['التنسيق', 'Coordination'],
    icon: FiLayers,
    body: ['نراجع الإنشاءات والخدمات والأسقف معًا ونثبّت الحلول في رسومات تنفيذية.', 'Structure, services and ceilings are reviewed together and fixed in coordinated shop drawings.'],
    deliverables: [['نموذج BIM منسّق', 'Coordinated BIM'], ['رسومات تنفيذية', 'Shop drawings'], ['حصر كميات', 'Quantity take-off']]
  },
  {
    label: ['التنفيذ', 'Construction'],
    icon: FiTool,
    body: ['نعتمد العينات ونتابع تسلسل الأعمال والجودة بزيارات موقع منتظمة.', 'Samples are approved and site visits track sequencing, workmanship and quality.'],
    deliverables: [['اعتماد عينات', 'Sample approvals'], ['زيارات إشراف', 'Site supervision'], ['تقرير تقدم', 'Progress reports']]
  },
  {
    label: ['التسليم', 'Handover'],
    icon: FiCheckCircle,
    body: ['نعاين كل غرفة ونغلق قائمة الملاحظات ونسلّم المستندات والضمانات.', 'We inspect every room, close the snag list and hand over documents and warranties.'],
    deliverables: [['قائمة ملاحظات', 'Snag list'], ['معاينة نهائية', 'Final inspection'], ['ملف التسليم', 'Handover file']]
  }
];

export default function Workflow({ar}) {
  const i = ar ? 0 : 1;
  return (
    <section className="wrap section-pad process-map" aria-labelledby="process-title">
      <div className="process-head">
        <span className="kicker">{ar ? 'طريقة العمل' : 'How we work'}</span>
        <h2 id="process-title">{ar ? 'من الفكرة إلى التسليم' : 'From concept to handover'}</h2>
        <p>{ar ? 'خمس مراحل واضحة، ولكل مرحلة مخرجات تعتمدها قبل الانتقال للتي بعدها. هكذا تعرف أين يقف مشروعك وماذا ستستلم في كل خطوة.' : 'Five clear stages, each with deliverables you approve before we move on. You always know where the project stands and what you receive next.'}</p>
      </div>
      <ol className="flow-chart">
        {steps.map((step, n) => {
          const Icon = step.icon;
          return (
            <li className="flow-step" key={step.label[1]}>
              <div className="flow-node" aria-hidden="true">
                <span>{String(n + 1).padStart(2, '0')}</span>
                <Icon />
              </div>
              <h3>{step.label[i]}</h3>
              <p>{step.body[i]}</p>
              <ul>
                {step.deliverables.map((item) => <li key={item[1]}>{item[i]}</li>)}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
