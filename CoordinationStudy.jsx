import React, {useId, useState} from 'react';
import {FiChevronsLeft, FiChevronsRight} from 'react-icons/fi';
import render from './assets/studio-work-7.jpg';
import drawing from './assets/bakery-lines.jpg';
export function CoordinationStudy({ar}) {
  const [split, setSplit] = useState(50);
  const id = useId();
  const before = ar ? 'الرسم الخطّي' : 'Line study';
  const after = ar ? 'الرندر النهائي' : 'Final render';
  return (
    <section className="coord-study wrap" aria-labelledby={id + '-title'}>
      <div className="study-intro">
        <h2 id={id + '-title'}>{ar ? 'تصميم مخبز قوت' : 'Inside Quot Bakery'}</h2>
        <p>{ar ? 'حرّك الفاصل لرؤية الجدران والأثاث في رسم خطّي مشتق من الرندر، ثم اكتشف الخامات والإضاءة من الزاوية نفسها.' : 'Slide across the same view to compare a line study derived from the render with the finished materials and lighting.'}</p>
      </div>
      <figure className="study-figure">
        <div className="study-stage" dir="ltr" style={{'--split': split + '%'}}>
          <div className="study-layer"><img src={render} alt={after} loading="lazy" /></div>
          <div className="study-layer study-before"><img src={drawing} alt={before} loading="lazy" /></div>
          <div className="study-tags" aria-hidden="true"><span dir={ar ? 'rtl' : 'ltr'}>{before}</span><span dir={ar ? 'rtl' : 'ltr'}>{after}</span></div>
          <div className="study-divider" aria-hidden="true"><span><FiChevronsLeft /><FiChevronsRight /></span></div>
          <input type="range" min="0" max="100" value={split} step="1"
            aria-label={ar ? 'قارن الرسم والرندر' : 'Compare the drawing and the render'}
            aria-describedby={id + '-instructions'}
            aria-valuetext={ar ? `عرض ${split}٪ من الرسم الخطّي` : `${split}% of the line study visible`}
            onChange={event => setSplit(Number(event.target.value))} />
        </div>
        <figcaption id={id + '-instructions'}>{ar ? 'اسحب الفاصل أو استخدم مفاتيح الأسهم لمقارنة المقطعين.' : 'Drag the divider or use the arrow keys to compare the two sections.'}</figcaption>
      </figure>
    </section>
  );
}
