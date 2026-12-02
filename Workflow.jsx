import React from 'react';
import {FiCheckCircle, FiClipboard, FiLayers, FiPenTool, FiTool} from 'react-icons/fi';

const steps = [
  {label: ['الموجز', 'Brief'], icon: FiClipboard, tag: ['زيارة ونطاق العمل', 'Site visit & scope']},
  {label: ['الفكرة', 'Concept'], icon: FiPenTool, tag: ['توزيع وخامات', 'Layouts & materials']},
  {label: ['التنسيق', 'Coordination'], icon: FiLayers, tag: ['BIM وتفاصيل تنفيذية', 'BIM & shop drawings']},
  {label: ['التنفيذ', 'Construction'], icon: FiTool, tag: ['عينات وإشراف', 'Samples & supervision']},
  {label: ['التسليم', 'Handover'], icon: FiCheckCircle, tag: ['ملاحظات وتسليم', 'Snag list & handover']}
];

export default function Workflow({ar}) {
  const i = ar ? 0 : 1;
  return (
    <section className="wrap section-pad process-map" aria-labelledby="process-title">
      <div className="process-head">
        <span className="kicker">{ar ? 'طريقة العمل' : 'How we work'}</span>
        <h2 id="process-title">{ar ? 'من الفكرة إلى التسليم' : 'From concept to handover'}</h2>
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
              <span className="flow-tag">{step.tag[i]}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
