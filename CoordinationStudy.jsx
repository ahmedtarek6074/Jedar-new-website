import React, {useId, useState} from 'react';
import {FiChevronsLeft, FiChevronsRight} from 'react-icons/fi';
import design from './assets/janna3-design-living.jpg';
import execution from './assets/janna3-after-living.jpg';

export function CoordinationStudy({ar}) {
  const [split, setSplit] = useState(50);
  const id = useId();
  const before = ar ? 'التصميم' : 'Design';
  const after = ar ? 'التنفيذ' : 'As built';
  return (
    <section className="coord-study wrap" aria-labelledby={id + '-title'}>
      <div className="study-intro">
        <span className="kicker">{ar ? 'من الرندر إلى الموقع' : 'Design versus execution'}</span>
        <h2 id={id + '-title'}>{ar ? 'جنة 3: نفس المساحة، كما صُممت وكما نُفّذت' : 'Janna 3: the same room, designed and delivered'}</h2>
        <p>{ar ? 'حرّك الفاصل لمقارنة رندر التصميم بصورة الموقع بعد التشطيب — نفس الجلسات والألوان والإضاءة، لكن بخامات حقيقية وتفاصيل منفذة.' : 'Slide across the same view to compare the design render with the completed site photograph — the same seating, colours and lighting, now built in real materials.'}</p>
        <ul className="study-key">
          <li><i className="key-design" />{ar ? 'لوحة التصميم' : 'Design package'}</li>
          <li><i className="key-built" />{ar ? 'تنفيذ وتسليم' : 'Built & handed over'}</li>
        </ul>
      </div>
      <figure className="study-figure">
        <div className="study-stage" dir="ltr" style={{'--split': split + '%'}}>
          <div className="study-layer"><img src={execution} alt={after} loading="lazy" /></div>
          <div className="study-layer study-before"><img src={design} alt={before} loading="lazy" /></div>
          <div className="study-tags" aria-hidden="true"><span dir={ar ? 'rtl' : 'ltr'}>{before}</span><span dir={ar ? 'rtl' : 'ltr'}>{after}</span></div>
          <div className="study-divider" aria-hidden="true"><span><FiChevronsLeft /><FiChevronsRight /></span></div>
          <input type="range" min="0" max="100" value={split} step="1"
            aria-label={ar ? 'قارن التصميم بالتنفيذ' : 'Compare the design and the completed room'}
            aria-describedby={id + '-instructions'}
            aria-valuetext={ar ? `عرض ${split}٪ من التصميم` : `${split}% of the design visible`}
            onChange={event => setSplit(Number(event.target.value))} />
        </div>
        <figcaption id={id + '-instructions'}>{ar ? 'اسحب الفاصل أو استخدم مفاتيح الأسهم. الصورة اليمنى للتصميم واليسرى للموقع بعد التسليم.' : 'Drag the divider or use the arrow keys. The design is on the left; the completed room is on the right.'}</figcaption>
      </figure>
    </section>
  );
}
