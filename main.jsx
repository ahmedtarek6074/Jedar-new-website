import React, {useLayoutEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import company from './company.json';
import {Header,Footer} from './Frame';
import {FiChevronRight, FiArrowUpRight, FiMapPin, FiSliders, FiPenTool, FiLayers, FiTool, FiMail} from 'react-icons/fi';
import './style.css';

const words = {
  ar: {
    services: 'خدماتنا', careers: 'الوظائف', partners: 'شركاؤنا وعملاؤنا',
    brand: 'جدار للإنشاءات والعمارة', projects: 'المشاريع', about: 'عن جدار',
    contact: 'تواصل معنا', nav: 'التنقل الرئيسي', all: 'كل المشاريع', filter: 'تصفّح حسب البلد',
    description: 'مجموعة من أعمال التصميم الداخلي لجدار، من المجالس السعودية إلى مساحات العمل في المنامة.',
    scope: 'تصميم داخلي', whatsapp: 'واتساب', egypt: 'مصر', saudi: 'السعودية',
    intro: company.intro, open: 'شاهد المشروع على إنستجرام'
  },
  en: {
    services: 'Services', careers: 'Careers', partners: 'Our Partners & Clients',
    brand: 'Jedar Construction & Architecture', projects: 'Projects', about: 'About Us',
    contact: 'Get in touch', nav: 'Main navigation', all: 'All projects', filter: 'Browse by country',
    description: 'A selection of Jedar interiors, from Saudi majlis rooms to workplaces in Manama.',
    scope: 'Interior design', whatsapp: 'WhatsApp', egypt: 'Egypt', saudi: 'Saudi Arabia',
    intro: 'Jedar is an engineering practice working across Egypt and the Gulf. We design buildings, structures, interiors, façades and landscapes, and provide construction, finishing and site supervision.', open: 'View project on Instagram'
  }
};
const regions = {
  SA: ['السعودية', 'Saudi Arabia'], AE: ['الإمارات', 'UAE'],
  BH: ['البحرين', 'Bahrain'], JO: ['الأردن', 'Jordan']
};
const portfolio = [
  {name: ['مجلس رجال', 'Men’s Majlis'], region: 'SA', photo: 'majlis.jpg', post: 'CnSFqLmodmB'},
  {name: ['مطبخ مفتوح', 'Open Kitchen'], region: 'AE', city: ['دبي', 'Dubai'], photo: 'kitchen.jpg', post: 'CnkIztIIQw4'},
  {name: ['تصميم مكتب', 'Office Interior'], region: 'BH', city: ['المنامة', 'Manama'], photo: 'office.jpg', post: 'Cnb8irpoO1-'},
  {name: ['نادٍ رياضي للسيدات', 'Ladies’ Gym'], region: 'SA', photo: 'gym.jpg', post: 'CnW4RUxI52l'},
  {name: ['عيادة أسنان', 'Dental Clinic'], region: 'JO', city: ['عمّان', 'Amman'], photo: 'clinic.jpeg', post: 'CnW4qKKIcDQ'},
  {name: ['غرفة نوم رئيسية', 'Primary Bedroom'], region: 'SA', photo: 'bedroom.jpg', post: 'CnSGt00IZuu'}
];
const photos = import.meta.glob('./assets/*.{jpeg,jpg}', {eager:true, import:'default'});

function App() {
  const [lang,setLang] = useState(() => {
    try {return localStorage.getItem('jedar-lang') === 'en' ? 'en' : 'ar';}
    catch {return 'ar';}
  });
  const [region,setRegion] = useState('all');
  const [slide,setSlide] = useState(0);
  const featured = portfolio.slice(0,3);
  const project = featured[slide];
  const ar = lang === 'ar';
  const t = words[lang];
  const i = ar ? 0 : 1;
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.title = t.brand;
    document.querySelector('meta[name="description"]').content = t.description;
    try {localStorage.setItem('jedar-lang',lang);} catch {}
  }, [lang,ar,t]);

  return <>
    <Header ar={ar} t={t} onLanguage={()=>setLang(ar?'en':'ar')}/>
    <main>
      <section className="feature">
        <img className="feature-image" fetchPriority="high" src={photos['./assets/'+project.photo]} alt={project.name[i]}/>
        <div className="wrap hero-inner"><div className="feature-copy">
          <h1>{ar?'تصميم معماري وتنفيذ بإشراف هندسي.':'Architectural design, construction and site supervision.'}</h1>
          <div className="hero-actions"><a href="#work">{ar?'مشاريعنا':'Our projects'}<FiChevronRight/></a><a href="#about">{t.about}<FiChevronRight/></a></div>
          <div className="slide-controls" role="group" aria-label={ar?'اختيار صورة المشروع':'Select featured project'}>
            {featured.map((p,n)=><button key={p.post} onClick={()=>setSlide(n)} aria-pressed={slide===n} aria-label={p.name[i]} />)}
          </div>
        </div><div className="hero-credit" aria-live="polite"><FiMapPin/>{project.name[i]} · {regions[project.region][i]}</div></div>
      </section>
      <section id="work" className="wrap gallery" aria-label={t.projects}>
        <div className="gallery-title"><h2>{t.projects}</h2><span><FiSliders/>{t.filter}</span></div>
        <div className="filters" role="group" aria-label={t.filter}>
          {['all',...Object.keys(regions)].map(key=><button key={key} aria-pressed={region===key} onClick={()=>setRegion(key)}>{key==='all'?t.all:regions[key][i]}</button>)}
        </div>
        <div className="grid">{portfolio.filter(p=>region==='all'||p.region===region).map(p=>{
          const place=[p.city?.[i],regions[p.region][i]].filter(Boolean).join(ar?'، ':', ');
          return <a className="card" key={p.post} href={'https://www.instagram.com/p/'+p.post+'/'} aria-label={[p.name[i],place,t.open].join(' · ')}>
            <img src={photos['./assets/'+p.photo]} alt="" loading={p===portfolio[0]?'eager':'lazy'}/>
            <div className="detail"><small><FiMapPin/>{place}</small><h2>{p.name[i]}</h2><span>{t.scope}</span></div>
            <span className="arrow" aria-hidden="true"><FiArrowUpRight/></span>
          </a>;
        })}</div>
      </section>
      <section className="about" id="about"><div className="wrap"><h2>{t.about}</h2><p>{t.intro}</p><p lang="en" dir="ltr" className="slogan">{company.slogan}</p></div></section>
      <section className="wrap practice-section" id="services"><h2>{t.services}</h2><div className="service-list">
        {[[FiPenTool,'التصميم المعماري والداخلي','Architecture & interiors'],[FiLayers,'التصميم الإنشائي','Structural design'],[FiTool,'التنفيذ والتشطيبات والإشراف','Construction, fit-out & supervision']].map(([Icon,arabic,english])=><div key={english}><Icon/><h3>{ar?arabic:english}</h3></div>)}
      </div></section>
      <section className="partners-section wrap" id="partners"><h2>{t.partners}</h2>
        <a className="mail" href={'mailto:'+company.email+'?subject='+encodeURIComponent(ar?'استفسار عن شراكة':'Partnership enquiry')}><FiMail/>{ar?'استفسارات الشراكة':'Partnership enquiries'}</a>
      </section>
      <section className="career-section" id="careers"><div className="wrap"><div><h2>{t.careers}</h2><p>{ar?'للاستفسار عن فرص العمل في جدار، ابعت لنا سيرتك الذاتية ونماذج من أعمالك.':'For career enquiries, email us your CV and a selection of your work.'}</p></div>
      <a href={'mailto:'+company.email+'?subject='+encodeURIComponent(ar?'استفسار عن فرص العمل':'Career enquiry')}><FiMail/>{ar?'راسل جدار':'Email Jedar'}</a></div></section>
    </main>
    <Footer ar={ar} t={t}/>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);

