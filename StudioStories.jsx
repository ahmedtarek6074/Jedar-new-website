import React from 'react';
import {FiArrowUpRight, FiMapPin} from 'react-icons/fi';
import company from './company.json';
import {CtaBanner} from './Frame';
import {AnimatedNumber} from './AnimatedNumber';
import practicePhoto from './assets/fitout-hq.jpg';
import drawingDesk from './assets/shop-drawings.jpg';
import ahmedTarek from './assets/ahmed-tarek.jpg';
import ahmedAdel from './assets/ahmed-adel.jpg';
import './studio-stories.css';

const stages = [
  {
    title: ['فهم المكان', 'Read the site'],
    body: ['نزور الموقع ونفهم الاستخدام والأولويات والميزانية قبل أي رسم.', 'We visit the site and agree how the space will be used, the priorities and the budget before drawing.']
  },
  {
    title: ['تنسيق التصميم', 'Coordinate the design'],
    body: ['نراجع العمارة والإنشاء ومسارات الخدمات معًا، ونثبّت القرارات في رسومات تنفيذية.', 'Architecture, structure and service routes are reviewed together, then fixed in shop drawings.']
  },
  {
    title: ['متابعة التنفيذ', 'Follow the work on site'],
    body: ['نراجع العينات ونتابع الجودة على الموقع حتى التسليم.', 'We review samples, track quality on site and hand over.']
  }
];

export function AboutPage({ar, onNavigate}) {
  const i = ar ? 0 : 1;
  return (
    <>
      <section className="practice-lead">
        <div className="wrap practice-spread">
          <div className="practice-intro">
            <span className="kicker kicker-light">{ar ? 'عن جدار' : 'About Jedar'}</span>
            <h1>{ar ? 'مكتب للعمارة والهندسة والتنفيذ' : 'A design practice with a site team'}</h1>
            <p>{ar ? 'جدار مكتب هندسي في دمياط الجديدة، يعمل فيه المعماريون والمهندسون ومشرفو التنفيذ معًا على التصميم والبناء والتشطيب في مصر والخليج.' : 'Jedar is an architecture and engineering practice in New Damietta. Architects, engineers and site supervisors design, build and fit out spaces across Egypt and the Gulf.'}</p>
            <span className="practice-signature" dir="ltr" lang="en">{company.slogan}</span>
          </div>
          <figure className="practice-photo"><img src={practicePhoto} alt={ar ? 'تفاصيل تشطيب ممر مكاتب بألواح خشبية وسقف مكشوف' : 'A finished office corridor with timber panels and an exposed ceiling'} /></figure>
        </div>
      </section>
      <section className="wrap section-pad leadership"><h2>{ar ? 'قيادة جدار' : 'Studio leadership'}</h2>
        <p>{ar ? 'تأسست جدار عام 2018، ويعمل فريقها معًا من التصميم الأولي حتى تسليم الموقع.' : 'Founded in 2018, Jedar works together from early design through site handover.'}</p>
        <div className="leadership-grid">
          <article className="leader-card">
            <figure className="leader-photo"><img src={ahmedTarek} alt={ar ? 'أحمد طارق المشد، شريك مؤسس ورئيس تنفيذي' : 'Ahmed Tarek Elmashad, Co-founder & CEO'} loading="lazy" /></figure>
            <div className="leader-copy">
              <span className="leader-role">{ar ? 'شريك مؤسس ورئيس تنفيذي' : 'Co-founder & CEO'}</span>
              <h3>{ar ? 'م. أحمد طارق المشد' : 'Eng. Ahmed Tarek Elmashad'}</h3>
              <p>{ar ? 'يقود التصميم والهندسة وعلاقات العملاء من الفكرة حتى التنفيذ.' : 'Leads design, engineering and client relationships from concept to delivery.'}</p>
            </div>
          </article>
          <article className="leader-card">
            <figure className="leader-photo"><img src={ahmedAdel} alt={ar ? 'أحمد عادل المرسي، شريك مؤسس ومدير تنفيذ المواقع والتشطيبات' : 'Ahmed Adel Elmorsy, Co-founder & Director of Site Execution and Fit-Out'} loading="lazy" /></figure>
            <div className="leader-copy">
              <span className="leader-role">{ar ? 'شريك مؤسس ومدير تنفيذ المواقع والتشطيبات' : 'Co-founder & Director of Site Execution and Fit-Out'}</span>
              <h3>{ar ? 'م. أحمد عادل المرسي' : 'Eng. Ahmed Adel Elmorsy'}</h3>
              <p>{ar ? 'يشرف على فرق الموقع والتنفيذ والتشطيبات حتى التسليم.' : 'Leads site teams, execution and fit-out through handover.'}</p>
            </div>
          </article>
        </div>
        <div className="leadership-stats">
          <div><strong><AnimatedNumber value="+65" /></strong><span>{ar ? 'مهندسون' : 'Engineers'}</span></div>
          <div><strong><AnimatedNumber value="+230" /></strong><span>{ar ? 'المشاريع' : 'Projects'}</span></div>
          <div><strong><AnimatedNumber value="45+" /></strong><span>{ar ? 'الشراكات والتعاون' : 'Partnerships & collaboration'}</span></div>
          <div><strong><AnimatedNumber value="115" /></strong><span>{ar ? 'العملاء' : 'Clients'}</span></div>
        </div>
        <p className="team-size">{ar ? 'فريق متعدد التخصصات: معماريون، مهندسون إنشائيون، MEP، BIM، ومشرفو تنفيذ.' : 'A multidisciplinary team of architects, structural and MEP engineers, BIM specialists and site supervisors.'}</p>
      </section>
      <section className="studio-process wrap">
        <div>
          <span className="kicker">{ar ? 'طريقة العمل' : 'Our approach'}</span>
          <h2>{ar ? 'من قراءة الموقع إلى التسليم' : 'From the first visit to handover'}</h2>
          <a href="#services" className="text-link">{ar ? 'استكشف خدماتنا' : 'Explore our services'}<FiArrowUpRight className="flip-rtl" aria-hidden="true" /></a>
        </div>
        <ol className="process-stages">
          {stages.map(stage => <li key={stage.title[1]}><h3>{stage.title[i]}</h3><p>{stage.body[i]}</p></li>)}
        </ol>
      </section>
      <section className="practice-offices">
        <div className="wrap practice-offices-inner">
          <div><span className="kicker">{ar ? 'مصر والسعودية' : 'Egypt and Saudi Arabia'}</span><h2>{ar ? 'مكاتب جدار' : 'Our studios'}</h2></div>
          <div className="practice-addresses">
            {company.offices.map(office => <div key={office.id}>
              <h3><FiMapPin aria-hidden="true" />{office.name[i]}</h3>
              <address>{office.address[i]}</address>
              <a dir="ltr" href={'tel:' + office.phone}>{office.phone}</a>
            </div>)}
          </div>
        </div>
      </section>
      <CtaBanner ar={ar} onNavigate={onNavigate} />
    </>
  );
}

export function CareersHeader({ar}) {
  return (
    <section className="studio-careers-header">
      <div className="wrap careers-header-spread">
        <div>
          <span className="kicker kicker-light">{ar ? 'العمل في جدار' : 'Working at Jedar'}</span>
          <h1>{ar ? 'وظائف في جدار' : 'Careers at Jedar'}</h1>
          <p>{ar ? 'من طاولة الرسم إلى الموقع، نرحب بالمعماريين والمصممين والمهندسين الراغبين في العمل ضمن فريق متعدد التخصصات. اختر تخصصك أدناه وأرسل لنا نبذة عن خبرتك.' : 'From the drawing table to the site, we welcome architects, designers and engineers who enjoy working across disciplines. Choose your discipline below and tell us about your experience.'}</p>
        </div>
        <img src={drawingDesk} alt={ar ? 'طاولة عمل معمارية عليها مخططات وعيّنات خامات' : 'An architectural worktable with drawings and material samples'} />
      </div>
    </section>
  );
}
