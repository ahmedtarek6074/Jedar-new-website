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
    body: ['نبدأ بزيارة الموقع ومناقشة استخدامات المساحات مع العميل. نحدد أولويات المشروع وحدود الميزانية قبل اتخاذ قرارات التوزيع والخامات.', 'We start with the site and the people who will use it. The brief sets priorities for the layout, the material choices and the budget.']
  },
  {
    title: ['تنسيق التصميم', 'Coordinate the design'],
    body: ['نراجع العمارة والإنشاء ومسارات الخدمات معاً. تُترجم القرارات إلى نماذج منسّقة ورسومات تنفيذية يمكن لفريق الموقع العمل بها.', 'Architects and engineers review the structure, service routes and interiors together. Coordinated models and shop drawings give the site team a common set of instructions.']
  },
  {
    title: ['متابعة التنفيذ', 'Follow the work on site'],
    body: ['نراجع العينات وتفاصيل التشطيبات مع فريق التنفيذ، ونتابع تقدم الأعمال وجودتها حتى المعاينة النهائية والتسليم.', 'We review material samples and finish details with the contractors, track progress on site and walk through the completed spaces at handover.']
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
            <p>{ar ? 'جدار مكتب هندسي مقره دمياط الجديدة. يعمل المعماريون والمهندسون ومشرفو التنفيذ معاً على تصميم المساحات وبنائها وتجهيزها لعملائنا في مصر والخليج.' : 'Jedar is an architecture and engineering practice based in New Damietta. Our architects, engineers and site supervisors work together to design, build and fit out spaces across Egypt and the Gulf.'}</p>
            <span className="practice-signature" dir="ltr" lang="en">{company.slogan}</span>
          </div>
          <figure className="practice-photo"><img src={practicePhoto} alt={ar ? 'تفاصيل تشطيب ممر مكاتب بألواح خشبية وسقف مكشوف' : 'A finished office corridor with timber panels and an exposed ceiling'} /></figure>
        </div>
      </section>
      <section className="wrap section-pad leadership"><h2>{ar ? 'قيادة جدار' : 'Studio leadership'}</h2>
        <p>{ar ? 'تأسست جدار عام 2018. يجمع فريقنا اليوم أكثر من 45 موظفًا يعملون معًا من التصميم الأولي إلى تسليم الموقع.' : 'Founded in 2018, Jedar brings together a team of 45+ people, from early design through site handover.'}</p>
        <div className="leadership-grid">
          <article className="leader-card">
            <figure className="leader-photo"><img src={ahmedTarek} alt={ar ? 'أحمد طارق المشد، شريك مؤسس ورئيس تنفيذي' : 'Ahmed Tarek Elmashad, Co-founder & CEO'} loading="lazy" /></figure>
            <div className="leader-copy">
              <span className="leader-role">{ar ? 'شريك مؤسس ورئيس تنفيذي' : 'Co-founder & CEO'}</span>
              <h3>{ar ? 'مهندس مدني أحمد طارق المشد' : 'Eng. Ahmed Tarek Elmashad'}</h3>
              <p>{ar ? 'يقود التصميم والهندسة وعلاقات العملاء من الفكرة الأولى حتى قرار التنفيذ.' : 'Leads design, engineering and client relationships from the first concept to the build decision.'}</p>
            </div>
          </article>
          <article className="leader-card">
            <figure className="leader-photo"><img src={ahmedAdel} alt={ar ? 'أحمد عادل المرسي، شريك مؤسس ومدير تنفيذ المواقع والتشطيبات' : 'Ahmed Adel Elmorsy, Co-founder & Director of Site Execution and Fit-Out'} loading="lazy" /></figure>
            <div className="leader-copy">
              <span className="leader-role">{ar ? 'شريك مؤسس ومدير تنفيذ المواقع والتشطيبات' : 'Co-founder & Director of Site Execution and Fit-Out'}</span>
              <h3>{ar ? 'مهندس مدني أحمد عادل المرسي' : 'Eng. Ahmed Adel Elmorsy'}</h3>
              <p>{ar ? 'يشرف على فرق الموقع والتنفيذ والتشطيبات ويسلّم المشروع بمعايير جدار.' : 'Leads site teams, execution and fit-out, and hands over every project to Jedar’s standards.'}</p>
            </div>
          </article>
        </div>
        <div className="leadership-stats">
          <div><strong><AnimatedNumber value="+120" /></strong><span>{ar ? 'مهندس مدني' : 'Eng.'}</span></div>
          <div><strong><AnimatedNumber value="+230" /></strong><span>{ar ? 'المشاريع' : 'Projects'}</span></div>
          <div><strong><AnimatedNumber value="+25" /></strong><span>{ar ? 'المشاركين' : 'Participants'}</span></div>
          <div><strong><AnimatedNumber value="+65" /></strong><span>{ar ? 'العملاء' : 'Clients'}</span></div>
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
