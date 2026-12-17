import Workflow from './Workflow';
import {recordThenOpen} from './requestHandoff';
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import company from './company.json';
import {AboutPage, CareersHeader} from './StudioStories';
import {CoordinationStudy} from './CoordinationStudy';
import {CalculatorPage} from './FinishingCalculator';
import {Header, CtaBanner, Footer, FloatingWhatsApp} from './Frame';
import {AnimatedNumber} from './AnimatedNumber';
import '@fontsource-variable/cairo';
import '@fontsource-variable/plus-jakarta-sans';
import {
  FiChevronRight, FiArrowDown, FiArrowUp, FiArrowUpRight, FiMapPin, FiSliders, FiPenTool,
  FiLayers, FiTool, FiMail, FiCheck, FiX, FiPhone, FiSend,
  FiHome, FiCompass, FiZap, FiBox, FiCpu, FiBriefcase, FiUploadCloud, FiFileText, FiDivideSquare,
  FiCalendar, FiChevronLeft, FiDownload
} from 'react-icons/fi';
import {FaWhatsapp} from 'react-icons/fa';
import {Analytics} from '@vercel/analytics/react';
import MeasurementChoice from './MeasurementChoice';
import {initAnalytics, trackPageView, measure} from './analytics';
import './style.css';
import './portfolio.css';
import './refinements.css';
import './services-nov.css';

const PAGES = ['home', 'about', 'services', 'calculator', 'projects', 'careers', 'contact'];

const words = {
  ar: {
    services: 'خدماتنا',
    calculator: 'احسب التشطيب',
    careers: 'الوظائف',
    partners: 'شركاؤنا وعملاؤنا',
    brand: company.name.ar,
    projects: 'المشاريع',
    about: 'عن جدار',
    contact: 'تواصل معنا',
    nav: 'التنقل الرئيسي',
    all: 'الكل',
    filter: 'تصفية حسب البلد',
    categoryFilter: 'نوع العمل',
    description: 'تقدّم جدار خدمات تصميم وهندسة متكاملة تشمل العمارة، التصميم الداخلي، اللاندسكيب، الهندسة الإنشائية والميكانيكية والكهربائية، وخدمات BIM.',
    pageDescriptions: {
      home: 'جدار مكتب هندسي للتصميم المعماري والإنشائي والتشطيب وتنسيق BIM في مصر والخليج. تصفح مشاريعنا واحسب تكلفة التشطيب.',
      about: 'تعرّف على جدار: فريق من المعماريين والمهندسين ومشرفي التنفيذ في دمياط الجديدة والقاهرة وجدة، من الفكرة حتى التسليم.',
      services: 'خدمات جدار: تصميم معماري وداخلي، هندسة إنشائية وMEP، تنسيق BIM، تنفيذ وإشراف، وتشطيبات Fit-Out في مصر والخليج.',
      calculator: 'احسب تكلفة تشطيب وحدتك تقريبًا حسب المساحة والباقة ومستوى BIM، مع مقايسة تفصيلية ومعاينة مجانية من جدار.',
      projects: 'معرض مشاريع جدار: واجهات، مكاتب، مطاعم وكافيهات، سكني، وBIM وMEP في مصر والسعودية والإمارات والخليج.',
      careers: 'انضم إلى فريق جدار: وظائف للمعماريين والمهندسين الإنشائيين وMEP وBIM ومشرفي التنفيذ في مصر والسعودية.',
      contact: 'تواصل مع جدار في القاهرة الجديدة أو دمياط الجديدة أو جدة، عبر واتساب أو الهاتف أو البريد الإلكتروني.'
    },
    whatsapp: 'واتساب',
    egypt: 'مصر',
    saudi: 'السعودية',
    open: 'شاهد المشروع على إنستجرام'
  },
  en: {
    services: 'Services',
    calculator: 'Estimate',
    careers: 'Careers',
    partners: 'Partners & Clients',
    brand: company.name.en,
    projects: 'Projects',
    about: 'About',
    contact: 'Get in Touch',
    nav: 'Main navigation',
    all: 'All',
    filter: 'Filter by country',
    categoryFilter: 'Type of work',
    description: 'Jedar provides integrated design and engineering services across architecture, interior design, landscape, structural, MEP, and BIM coordination.',
    pageDescriptions: {
      home: 'Jedar is an architecture and engineering practice for design, construction, fit-out and BIM coordination across Egypt and the Gulf. Explore projects and estimate finishing costs.',
      about: 'Meet Jedar: architects, engineers and site supervisors in New Damietta, New Cairo and Jeddah, working from concept to handover.',
      services: 'Jedar services: architecture and interior design, structural and MEP engineering, BIM coordination, construction supervision and turnkey fit-out.',
      calculator: 'Estimate your finishing cost by area, package and BIM level, with a detailed breakdown and a free site inspection from Jedar.',
      projects: 'Jedar portfolio: facades, workplaces, cafés and restaurants, residential work, BIM and MEP across Egypt, Saudi Arabia, the UAE and the Gulf.',
      careers: 'Join Jedar: roles for architects, structural and MEP engineers, BIM specialists and site supervisors in Egypt and Saudi Arabia.',
      contact: 'Contact Jedar in New Cairo, New Damietta or Jeddah by WhatsApp, phone or email.'
    },
    whatsapp: 'WhatsApp',
    egypt: 'Egypt',
    saudi: 'Saudi Arabia',
    open: 'View project on Instagram'
  }
};

const portfolio = company.projects.filter(p => p.photo);

// Order the portfolio so commercial, workplace, facade/architecture, BIM and
// MEP work appears first, then the rest. Cafés and restaurants lead the list.
const PROJECT_ORDER = {
  commercial: 0,
  workplace: 1,
  architecture: 2,
  bim: 3,
  mep: 4,
  fitout: 5,
  medical: 6,
  residential: 7,
  landscape: 8,
  hospitality: 9
};
function projectOrder(project) {
  const haystack = `${project.name?.[1] || ''} ${project.scope?.[1] || ''}`;
  if (project.category === 'commercial' && /caf[eé]|restaurant|bakery|مطعم|كافيه|مخبز/i.test(haystack)) return -1;
  return PROJECT_ORDER[project.category] ?? 10;
}
const sortedPortfolio = [...portfolio].sort((a, b) => (projectOrder(a) - projectOrder(b)) || (Number(b.featured) - Number(a.featured)));
const FEATURED_ORDER = {architecture: 0, commercial: 1, workplace: 2, residential: 3, fitout: 4, medical: 5};
const featuredPortfolio = portfolio
  .filter((project) => project.featured)
  .sort((a, b) => (FEATURED_ORDER[a.category] ?? 9) - (FEATURED_ORDER[b.category] ?? 9))
  .slice(0, 9);

const marketFor = project => project.region || 'unknown';

const regions = {
  EG: ['مصر', 'Egypt'],
  SA: ['السعودية', 'Saudi Arabia'],
  AE: ['الإمارات', 'UAE'],
  BH: ['البحرين', 'Bahrain'],
  JO: ['الأردن', 'Jordan'],
  QA: ['قطر', 'Qatar'],
  KW: ['الكويت', 'Kuwait'],
  OM: ['عُمان', 'Oman'],
  IQ: ['العراق', 'Iraq'],
  unknown: ['الموقع غير مذكور','Location unspecified']
};

const categories = {
  workplace: ['مكاتب وإداري','Workplaces'],
  bim: ['BIM', 'BIM'],
  mep: ['MEP و HVAC', 'MEP & HVAC'],
  fitout: ['تشطيبات Fit-Out', 'Fit-Out'],
  architecture: ['تصميم معماري وإنشاءات', 'Architecture & Build'],
  landscape: ['لاندسكيب ومواقع', 'Landscape & Siteworks'],
  residential: ['سكني ومجالس', 'Residential'],
  commercial: ['مكاتب وتجاري', 'Commercial'],
  medical: ['طبي وعيادات', 'Healthcare'],
  hospitality: ['أندية وضيافة', 'Clubs & Hospitality']
};

const serviceIcons = {
  tool: FiTool,
  layers: FiLayers,
  check: FiCheck,
  pen: FiPenTool,
  home: FiHome,
  compass: FiCompass,
  sliders: FiSliders,
  zap: FiZap,
  box: FiBox,
  cpu: FiCpu,
  briefcase: FiBriefcase,
  calculator: FiDivideSquare
};

const SERVICE_GROUPS = [
  {
    id: 'design',
    label: ['التصميم والنمذجة', 'Design & modelling'],
    note: ['من الفكرة إلى نموذج واحد ومخططات قابلة للتنفيذ.', 'From the first idea to one coordinated, buildable model.'],
    ids: ['architecture', 'interior', 'bim']
  },
  {
    id: 'engineering',
    label: ['الهندسة والبناء', 'Engineering & construction'],
    note: ['قرارات إنشائية وكهروميكانيكية واضحة قبل وأثناء التنفيذ.', 'Clear structural and MEP decisions before and during construction.'],
    ids: ['construction', 'mep', 'consulting']
  },
  {
    id: 'delivery',
    label: ['التنفيذ والتجهيز', 'Delivery & fit-out'],
    note: ['تشطيب وإشراف وتصنيع أثاث بجودة منضبطة.', 'Finishing, site supervision and furniture manufacturing under one standard.'],
    ids: ['finishing', 'supervision', 'furniture']
  }
];

const photos = import.meta.glob('./assets/*.{jpeg,jpg,webp}', {eager: true, import: 'default'});

function readPageFromLocation() {
  // Prefer clean paths (/about, /projects) and keep old #hash links working.
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (PAGES.includes(path)) return path;
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return PAGES.includes(hash) ? hash : 'home';
}

function pagePath(page) {
  return page === 'home' ? '/' : `/${page}`;
}

function PageHero({kicker, title, lead, photo}) {
  return (
    <section className="page-hero">
      <img src={photos[`./assets/${photo}`]} alt={title} className="page-hero-img" />
      <div className="wrap page-hero-inner">
        <span className="kicker kicker-light">{kicker}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

function projectPlace(project, languageIndex) {
  const seen = new Set();
  return [project.compound?.[languageIndex], project.district?.[languageIndex], project.city?.[languageIndex], regions[project.region]?.[languageIndex]]
    .filter(Boolean)
    .filter((part) => {
      const key = part.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .join(languageIndex === 0 ? '، ' : ', ');
}

function isFitOut(project) { return project.category === 'fitout' || /fit[- ]?out/i.test(project.scope[1]); }
function projectTitle(project, languageIndex) {
  const raw = String(project.name?.[languageIndex] || '');
  return raw.split(/\s+[|—]\s+/)[0].trim();
}
function projectDiscipline(project, languageIndex) {
  const raw = String(project.name?.[languageIndex] || '');
  const afterBar = raw.split('|')[1];
  if (!afterBar) return '';
  // Name format is "Title | Discipline, Location" — drop the trailing location
  // but keep commas that belong to the discipline itself (e.g. "Facade, Landscape & Pool").
  const parts = afterBar.split(/[،,]/).map((part) => part.trim()).filter(Boolean);
  if (parts.length > 1) parts.pop();
  return parts.join(languageIndex === 0 ? '، ' : ', ').trim();
}
function projectDate(project, ar) {
  const value = project?.date;
  if (!value) return '';
  const parts = String(value).split('-').map(Number);
  const [year, month, day] = parts;
  if (!year) return '';
  if (!month) return String(year);
  const date = new Date(Date.UTC(year, month - 1, day || 1));
  try {
    return new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  } catch {
    return String(year);
  }
}
function projectImages(project) {
  return [project?.photo, ...(project?.photos || [])]
    .filter(Boolean)
    .filter((file, index, list) => list.indexOf(file) === index)
    .map((file) => ({file, src: photos[`./assets/${file}`]}))
    .filter((item) => item.src);
}
function ProjectCard({p, ar, onSelect}) {
  const i = ar ? 0 : 1;
  const place = projectPlace(p, i);
  const img = photos[`./assets/${p.photo}`];
  const area = Number.isFinite(p.areaSqm) && p.areaSqm > 0 ? `≈ ${new Intl.NumberFormat(ar ? 'ar-EG' : 'en').format(p.areaSqm)} ${ar ? 'م²' : 'm²'}` : '';
  const title = projectTitle(p, i);
  const discipline = projectDiscipline(p, i);
  const date = projectDate(p, ar);
  const ariaLabel = [title, discipline, place, area, date].filter(Boolean).join(ar ? '، ' : ', ');
  return (
    <button
      type="button"
      className="card" data-fitout={isFitOut(p) || undefined}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() => onSelect(p)}
    >
      {img ? (
        <img src={img} alt={p.alt?.[i] || [p.name[i], place].filter(Boolean).join(' — ')} loading="lazy" decoding="async" />
      ) : (
        <div className="card-placeholder" aria-hidden="true">
          <span>{p.category === 'bim' ? 'BIM' : 'MEP'}</span>
        </div>
      )}
      <div className="detail">
        <div className="card-tags">
          {discipline && <small className="card-discipline"><FiLayers aria-hidden="true" />{discipline}</small>}
          {place && <small><FiMapPin aria-hidden="true" />{place}</small>}
          {area && <small className="card-area">{area}</small>}
          {date && <small className="card-date"><FiCalendar aria-hidden="true" />{date}</small>}
        </div>
        <h3>{title}</h3>
      </div>
      <span className="arrow" aria-hidden="true"><FiArrowUpRight className="flip-rtl" /></span>
    </button>
  );
}

function ProjectGallery({project, ar}) {
  const i = ar ? 0 : 1;
  const images = projectImages(project);
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const count = images.length;

  useEffect(() => { setIndex(0); }, [project]);

  if (!count) {
    return (
      <div className="card-placeholder modal-placeholder" aria-hidden="true">
        <span>{project.name[i].charAt(0)}</span>
        <small>{ar ? 'صورة قيد الإضافة' : 'Image coming soon'}</small>
      </div>
    );
  }

  const go = (step) => setIndex((current) => (current + step + count) % count);
  const current = images[index];
  const title = projectTitle(project, i);

  return (
    <div
      className="project-gallery"
      role="group"
      aria-roledescription={ar ? 'معرض صور المشروع' : 'Project image gallery'}
      aria-label={ar ? `صور ${title}` : `${title} images`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(ar ? -1 : 1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(ar ? 1 : -1); }
        if (event.key === 'Home') { event.preventDefault(); setIndex(0); }
        if (event.key === 'End') { event.preventDefault(); setIndex(count - 1); }
      }}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStart.current == null) return;
        const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
        touchStart.current = null;
        if (Math.abs(delta) > 42) go(delta < 0 ? 1 : -1);
      }}
    >
      <figure className="gallery-stage">
        <img
          key={current.file}
          src={current.src}
          alt={index === 0 && project.alt?.[i] ? project.alt[i] : `${title} — ${ar ? 'صورة' : 'image'} ${index + 1}`}
          loading="lazy"
          decoding="async"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              className="gallery-nav prev"
              onClick={() => go(-1)}
              aria-label={ar ? 'الصورة السابقة' : 'Previous image'}
            >
              <FiChevronLeft className="flip-rtl" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-nav next"
              onClick={() => go(1)}
              aria-label={ar ? 'الصورة التالية' : 'Next image'}
            >
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </button>
            <span className="gallery-counter" aria-live="polite">
              {new Intl.NumberFormat(ar ? 'ar-EG' : 'en').format(index + 1)} / {new Intl.NumberFormat(ar ? 'ar-EG' : 'en').format(count)}
            </span>
          </>
        )}
      </figure>
      {count > 1 && (
        <div className="gallery-thumbs" role="tablist" aria-label={ar ? 'صور المشروع' : 'Project images'}>
          {images.map((image, n) => (
            <button
              key={image.file}
              type="button"
              role="tab"
              aria-selected={n === index}
              aria-label={ar ? `عرض الصورة ${n + 1}` : `Show image ${n + 1}`}
              className={n === index ? 'is-active' : undefined}
              onClick={() => setIndex(n)}
            >
              <img src={image.src} alt={`${title} — ${ar ? 'صورة' : 'image'} ${n + 1}`} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectModal({project, ar, t, onClose, onInquire}) {
  const dialog = useRef(null);
  const i = ar ? 0 : 1;

  useEffect(() => {
    if (project && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    } else if (!project && dialog.current?.open) {
      dialog.current.close();
    }
  }, [project]);

  if (!project) return <dialog ref={dialog} className="project-dialog" />;

  const place = projectPlace(project, i);

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(e) => {if (e.target === dialog.current) onClose();}}
    >
      <div className="project-modal">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={ar ? 'إغلاق التفاصيل' : 'Close details'}
        >
          <FiX aria-hidden="true" />
        </button>
        <div className="modal-media" data-fitout={isFitOut(project) || undefined}>
          <ProjectGallery project={project} ar={ar} />
        </div>
        <div className="modal-body">
          <span className="kicker">{categories[project.category][i]}</span>
          <h2 id="project-modal-title">{projectTitle(project, i)}</h2>
          <div className="modal-meta">
            {place && <span><FiMapPin aria-hidden="true" />{place}</span>}
            {Number.isFinite(project.areaSqm) && project.areaSqm > 0 && (
              <span>≈ {new Intl.NumberFormat(ar ? 'ar-EG' : 'en').format(project.areaSqm)} {ar ? 'م²' : 'm²'}</span>
            )}
            {project.date && <span><FiCalendar aria-hidden="true" />{projectDate(project, ar)}</span>}
            <span><FiLayers aria-hidden="true" />{project.scope[i]}</span>
          </div>
          <p>{project.summary[i]}</p>
          {project.category === 'bim' && <section className="bim-refs"><h3>{ar ? 'نماذج مرجعية من Autodesk' : 'Autodesk reference models'}</h3>
            {[
              ['Revit','revit-example','https://help.autodesk.com/cloudhelp/2026/ENU/Revit-GetStarted/files/GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88.htm'],
              ['Navisworks · Clash Detective','navis-results','https://help.autodesk.com/cloudhelp/2026/ENU/Navisworks-Clash-Detective/files/GUID-FCC9E5E1-2717-48D2-8DBE-2055CF2DC61E.htm']
            ].map(([name,file,url])=><figure key={file}><a href={'/bim/'+file+'.png'} target="_blank" rel="noopener noreferrer"><img loading="lazy" src={'/bim/'+file+'.png'} alt={name}/></a><figcaption><a href={url} target="_blank" rel="noopener noreferrer">{name} · Autodesk</a></figcaption></figure>)}</section>}
          <div className="modal-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {onClose(); onInquire();}}
            >
              {ar ? 'اطلب مشروعاً مشابهاً' : 'Inquire About Similar Project'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </button>
            {(project.sourceUrl || project.post) && (
              <a
                className="btn-outline"
                href={project.sourceUrl || `https://www.instagram.com/p/${project.post}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.sourceUrl ? (ar ? 'شاهد العمل على Behance' : 'View on Behance') : t.open}
                <FiArrowUpRight className="flip-rtl" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

function formatFileList(fileList) {
  return Array.from(fileList || []).map((f) => ({
    name: f.name,
    size: f.size < 1024 * 1024
      ? `${Math.max(1, Math.round(f.size / 1024))} KB`
      : `${(f.size / (1024 * 1024)).toFixed(1)} MB`
  }));
}

function ServiceDirectory({ar, detailed = false, onSelect}) {
  const i = ar ? 0 : 1;
  return (
    <ul className={`service-directory${detailed ? ' service-directory-full' : ''}`}>
      {company.services.map((service) => {
        const Icon = serviceIcons[service.icon] || FiLayers;
        return (
          <li key={service.id}>
            <button type="button" className="service-entry" aria-haspopup="dialog" onClick={() => onSelect(service)}>
              <Icon className="entry-icon" aria-hidden="true" />
              <span className="entry-copy">
                <strong>{service.title[i]}{service.featured && <em className="entry-badge">{ar ? 'أداة تفاعلية' : 'Interactive'}</em>}</strong>
                {detailed && <span>{service.summary[i]}</span>}
              </span>
              <FiChevronRight className="entry-arrow flip-rtl" aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function ServiceCatalogue({ar, onSelect}) {
  const i = ar ? 0 : 1;
  const calculator = company.services.find((service) => service.id === 'calculator');
  const CalIcon = serviceIcons[calculator?.icon] || FiDivideSquare;
  return (
    <div className="service-catalogue">
      {calculator && (
        <button type="button" className="service-spotlight" aria-haspopup="dialog" onClick={() => onSelect(calculator)}>
          <span className="spotlight-icon"><CalIcon aria-hidden="true" /></span>
          <span className="spotlight-copy">
            <small>{ar ? 'أداة تفاعلية' : 'Interactive tool'}</small>
            <strong>{calculator.title[i]}</strong>
            <span>{calculator.summary[i]}</span>
          </span>
          <span className="spotlight-cta">
            {ar ? 'ابدأ الآن' : 'Start now'}
            <FiChevronRight className="flip-rtl" aria-hidden="true" />
          </span>
        </button>
      )}
      <div className="service-groups">
        {SERVICE_GROUPS.map((group, index) => {
          const services = group.ids.map((id) => company.services.find((service) => service.id === id)).filter(Boolean);
          return (
            <section className="service-group" key={group.id} aria-labelledby={`service-group-${group.id}`}>
              <header className="service-group-head">
                <span className="service-group-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2 id={`service-group-${group.id}`}>{group.label[i]}</h2>
                  <p>{group.note[i]}</p>
                </div>
              </header>
              <ul className="service-cards">
                {services.map((service) => {
                  const Icon = serviceIcons[service.icon] || FiLayers;
                  return (
                    <li key={service.id}>
                      <button type="button" className="service-card" aria-haspopup="dialog" onClick={() => onSelect(service)}>
                        <span className="service-card-icon"><Icon aria-hidden="true" /></span>
                        <span className="service-card-copy">
                          <strong>{service.title[i]}</strong>
                          <span>{service.summary[i]}</span>
                        </span>
                        <FiChevronRight className="service-card-arrow flip-rtl" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function ServiceModal({service, ar, onClose}) {
  const dialog = useRef(null);
  const [files, setFiles] = useState([]);
  const i = ar ? 0 : 1;

  useEffect(() => {
    if (service && dialog.current && !dialog.current.open) {
      setFiles([]);
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [service]);

  if (!service) return null;

  const engineering = ['construction', 'mep', 'bim', 'consulting'].includes(service.id);
  const scopeLabel = engineering
    ? (ar ? 'نطاق الأعمال المطلوب' : 'Requested scope')
    : (ar ? 'نوع المشروع' : 'Project type');

  function sendInquiry(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const office = company.offices.find((item) => item.id === data.get('office')) || company.offices[0];
    const subject = (ar ? 'طلب خدمة — ' : 'Service enquiry — ') + service.title[i];
    const text = [
      subject,
      office.name[i],
      `${ar ? 'الاسم' : 'Name'}: ${data.get('name')}`,
      `${ar ? 'الهاتف' : 'Phone'}: ${data.get('phone')}`,
      data.get('scope') && `${scopeLabel}: ${data.get('scope')}`,
      data.get('area') && `${ar ? 'المساحة أو الموقع' : 'Area or location'}: ${data.get('area')}`,
      data.get('notes') && `${ar ? 'تفاصيل المشروع' : 'Project brief'}: ${data.get('notes')}`,
      files.length > 0 && `${ar ? 'ملفات المشروع' : 'Project files'}: ${files.map((file) => file.name + ' (' + file.size + ')').join(', ')}`
    ].filter(Boolean).join('\n');

    const submitterValue = event.nativeEvent.submitter?.value;
    const url=submitterValue === 'email'
      ? `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
      : `https://wa.me/${office.waNumber}?text=${encodeURIComponent(text)}`;
    recordThenOpen(event.currentTarget,'client',text,url,ar);
  }

  return (
    <dialog ref={dialog} className="project-dialog service-enquiry" aria-labelledby="service-modal-title"
      onClose={onClose} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="enquiry-shell">
        <div className="enquiry-heading">
          <div>
            <span>{ar ? 'طلب خدمة' : 'Service enquiry'}</span>
            <h2 id="service-modal-title">{service.title[i]}</h2>
          </div>
          <button type="button" className="enquiry-close" onClick={() => dialog.current.close()} aria-label={ar ? 'إغلاق النافذة' : 'Close dialog'}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <form className="modal-form enquiry-form" onSubmit={sendInquiry}>
            <small>{ar ? 'الاسم ورقم الهاتف مطلوبان. يُحفظ طلبك لدى جدار ثم يفتح واتساب أو البريد مباشرة.' : 'Name and phone number are required. Your request is recorded by Jedar, then email or WhatsApp opens directly.'}</small>
          {service.deliverables?.length > 0 && (
            <details className="enquiry-disclosure">
              <summary>{ar ? 'ما الذي تتضمنه الخدمة؟' : 'What does this service include?'}</summary>
              <ul className="enquiry-scope">
                {service.deliverables.map((item) => <li key={item[1]}>{item[i]}</li>)}
              </ul>
            </details>
          )}
          <div className="form-row">
            <label>
              <span>{ar ? 'الاسم الكامل' : 'Full name'}</span>
              <input type="text" name="name" required autoComplete="name" />
            </label>
            <label>
              <span>{ar ? 'رقم الهاتف أو واتساب' : 'Phone or WhatsApp'}</span>
              <input type="tel" name="phone" required autoComplete="tel" dir="ltr" />
            </label>
          </div>
          <label>
            <span>{ar ? 'الفرع' : 'Office'}</span>
            <select name="office" defaultValue="new-cairo">
              {company.offices.map((office) => <option key={office.id} value={office.id}>{office.name[i]}</option>)}
            </select>
          </label>
          <details className="enquiry-disclosure">
            <summary>{ar ? 'أضف تفاصيل المشروع (اختياري)' : 'Add project details (optional)'}</summary>
            <div className="enquiry-extra">
              <div className="form-row">
                <label>
                  <span>{scopeLabel}</span>
                  <input type="text" name="scope" />
                </label>
                <label>
                  <span>{ar ? 'المساحة أو الموقع' : 'Area or location'}</span>
                  <input type="text" name="area" />
                </label>
              </div>
              <label>
                <span>{ar ? 'تفاصيل إضافية' : 'Project brief'}</span>
                <textarea name="notes" rows="3" />
              </label>
              <label>
                <span>{ar ? 'ملفات المشروع' : 'Project files'}</span>
                <input type="file" multiple aria-describedby="service-file-help"
                  accept=".pdf,.dwg,.dxf,.rvt,.ifc,.jpg,.jpeg,.png,.zip,.doc,.docx"
                  onChange={(event) => setFiles(formatFileList(event.target.files))} />
                <small id="service-file-help">{ar ? 'تظهر أسماء الملفات في الرسالة. أرفق نسخ الملفات في واتساب أو البريد.' : 'File names appear in your message. Attach the files in WhatsApp or email.'}</small>
              </label>
            </div>
          </details>
          <div className="modal-actions">
            <button type="submit" value="whatsapp" className="btn-primary"><FaWhatsapp aria-hidden="true" />{ar ? 'متابعة عبر واتساب' : 'Continue in WhatsApp'}</button>
            <button type="submit" value="email" className="btn-outline"><FiMail aria-hidden="true" />{ar ? 'متابعة عبر البريد' : 'Continue by email'}</button>
          </div>
          </form>
      </div>
    </dialog>
  );
}

function CareerModal({role, ar, onClose}) {
  const dialog = useRef(null);
  const i = ar ? 0 : 1;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [officeId, setOfficeId] = useState('new-cairo');
  const [experience, setExperience] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (role && dialog.current && !dialog.current.open) {
      setFiles([]);
      dialog.current.showModal();
    } else if (!role && dialog.current?.open) {
      dialog.current.close();
    }
  }, [role]);

  if (!role) return <dialog ref={dialog} className="project-dialog" />;

  const buildApplication = () => {
    const selectedOffice = company.offices.find((o) => o.id === officeId) || company.offices[0];
    const fileText = files.length
      ? files.map((f) => `${f.name} (${f.size})`).join('، ')
      : (ar ? 'لا يوجد' : 'None');
    return {
      office: selectedOffice,
      text: ar
        ? `تقديم على وظيفة: ${role[0]}\nالفرع المفضل: ${selectedOffice.name[0]}\nالاسم: ${name}\nالهاتف: ${phone}\nسنوات الخبرة: ${experience || '-'}\nرابط البورتفوليو: ${portfolioUrl || '-'}\nالسيرة الذاتية / الملفات: ${fileText}\nنبذة: ${notes || '-'}`
        : `Job Application: ${role[1]}\nPreferred Office: ${selectedOffice.name[1]}\nName: ${name}\nPhone: ${phone}\nYears of Experience: ${experience || '-'}\nPortfolio URL: ${portfolioUrl || '-'}\nCV / Files: ${fileText}\nCover Note: ${notes || '-'}`
    };
  };

  const handleEmail = (e) => {
    e.preventDefault();
    const {text,office} = buildApplication();
    const subject = role[i] + ' — ' + name;
    const url=e.nativeEvent.submitter?.value === 'whatsapp'
      ? `https://wa.me/${office.waNumber}?text=${encodeURIComponent(text)}`
      : `mailto:${company.careersEmail || company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    recordThenOpen(e.currentTarget,'career',text,url,ar);
  };

  return (
    <dialog
      ref={dialog}
      className="project-dialog form-dialog"
      aria-labelledby="career-modal-title"
      onClose={onClose}
      onClick={(e) => {if (e.target === dialog.current) onClose();}}
    >
      <div className="modal-form-wrap">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={ar ? 'إغلاق النافذة' : 'Close dialog'}
        >
          <FiX aria-hidden="true" />
        </button>
        <div className="modal-header-block">
          <FiBriefcase className="service-icon" aria-hidden="true" />
          <span className="kicker">{ar ? 'التقديم للوظائف' : 'Career Application'}</span>
          <h2 id="career-modal-title">{role[i]}</h2>
          <p>{ar ? 'ارفع سيرتك الذاتية ونماذج أعمالك للتقديم في هذا التخصص.' : 'Upload your CV and portfolio to apply for this discipline.'}</p>
        </div>

        <form className="modal-form" onSubmit={handleEmail}>
            <small>{ar ? 'يُحفظ طلبك لدى جدار قبل فتح تطبيق التواصل.' : 'Your request is recorded by Jedar before your email or WhatsApp opens.'}</small>
          <div className="form-row">
            <label>
              <span>{ar ? 'الاسم الكامل' : 'Full Name'}</span>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={ar ? 'الاسم' : 'Your name'} />
            </label>
            <label>
              <span>{ar ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}</span>
              <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 10..." />
            </label>
          </div>

          <div className="form-row">
            <label>
              <span>{ar ? 'الفرع المفضل للعمل' : 'Preferred Office'}</span>
              <select value={officeId} onChange={(e) => setOfficeId(e.target.value)}>
                {company.offices.map((o) => (
                  <option key={o.id} value={o.id}>{o.name[i]}</option>
                ))}
              </select>
            </label>
            <label>
              <span>{role[1] === 'Engineering Internship' ? (ar ? 'الجامعة / سنة التخرج' : 'University / Graduation Year') : (ar ? 'سنوات الخبرة' : 'Years of Experience')}</span>
              <input
                type="text"
                required
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder={role[1] === 'Engineering Internship' ? (ar ? 'مثال: الفرقة الرابعة / خريج 2026' : 'e.g. Senior Year / Class of 2026') : (ar ? 'مثال: 3 سنوات' : 'e.g. 3 years')}
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              <span>{ar ? 'رابط البورتفوليو / LinkedIn' : 'Portfolio / LinkedIn URL'}</span>
              <input type="url" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://..." />
            </label>
            <label>
              <span>{ar ? 'رفع السيرة الذاتية والبورتفوليو (PDF)' : 'Upload CV & Portfolio (PDF)'}</span>
              <div className="file-drop">
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.zip"
                  onChange={(e) => setFiles(formatFileList(e.target.files))}
                />
                <FiUploadCloud aria-hidden="true" />
                <span>{files.length ? (ar ? `تم اختيار ${files.length} ملف` : `${files.length} file(s) selected`) : (ar ? 'اختر ملفات الـ CV' : 'Choose CV files')}</span>
              </div>
            </label>
          </div>

          {files.length > 0 && (
            <ul className="file-chips">
              {files.map((f) => (
                <li key={f.name}><FiFileText aria-hidden="true" /> {f.name} ({f.size})</li>
              ))}
            </ul>
          )}

          <label>
            <span>{ar ? 'نبذة عن خبرتك وأهم البرامج' : 'Brief Note & Key Software'}</span>
            <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={ar ? 'مثال: Revit, Navisworks, AutoCAD, 3ds Max...' : 'e.g. Revit, Navisworks, AutoCAD, 3ds Max...'} />
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              <FiMail aria-hidden="true" />
              {ar ? 'إرسال الطلب عبر الإيميل' : 'Submit via Email'}
            </button>
            <button type="submit" className="btn-outline" value="whatsapp">
              <FaWhatsapp aria-hidden="true" />
              {ar ? 'إرسال عبر واتساب الفرع' : 'Send via WhatsApp'}
            </button>
          </div>
          {files.length > 0 && (
            <p className="upload-hint">
              {ar
                ? 'ملاحظة: يتم إدراج أسماء الملفات في الطلب، ويرجى إرفاق الملفات مباشرة عند فتح الإيميل أو محادثة الواتساب.'
                : 'Note: File names are listed in your application; please attach the files directly when your email client or WhatsApp opens.'}
            </p>
          )}
        </form>
      </div>
    </dialog>
  );
}

function HomePage({ar, t, onNavigate, onSelectProject, onSelectService}) {
  const i = ar ? 0 : 1;
  const [slide, setSlide] = useState(0);
  const slides = company.heroSlides || [];
  const active = slides[slide] || slides[0];

  return (
    <>
      <section className="feature">
        <img
          key={`${active.photo}-${slide}`}
          className="feature-image"
          fetchPriority="high"
          src={photos[`./assets/${active.photo}`] || photos['./assets/office.jpg']}
          alt={active.label[i]}
        />
        <div className="wrap hero-inner">
          <div className="feature-copy">
            <span className="kicker kicker-light" lang="en" dir="ltr">{company.slogan}</span>
            <h1>{active.title[i]}</h1>
            <p className="hero-lead">
              {ar
                ? 'مكتب هندسي في مصر والخليج يجمع بين الإبداع المعماري والانضباط الإنشائي وجودة التنفيذ.'
                : 'An engineering practice across Egypt and the Gulf uniting architectural creativity, structural rigor and build quality.'}
            </p>
            <div className="hero-actions">
              <a href="/projects" onClick={(e) => {e.preventDefault(); onNavigate('projects');}}>
                {ar ? 'استعرض مشاريعنا' : 'Explore Projects'}
                <FiChevronRight className="flip-rtl" aria-hidden="true" />
              </a>
              <a href="/contact" onClick={(e) => {e.preventDefault(); onNavigate('contact');}}>
                {ar ? 'اطلب استشارة' : 'Request Consultation'}
                <FiChevronRight className="flip-rtl" aria-hidden="true" />
              </a>
            </div>
            <div className="slide-controls" role="group" aria-label={ar ? 'اختيار صورة العرض' : 'Select hero slide'}>
              {slides.map((s, n) => (
                <button
                  key={s.photo}
                  type="button"
                  onClick={() => setSlide(n)}
                  aria-pressed={slide === n}
                  aria-label={s.label[i]}
                />
              ))}
            </div>
          </div>
          {active.showCredit !== false && <div className="hero-credit">
            <FiMapPin aria-hidden="true" />
            {active.label[i]}
          </div>}
        </div>
      </section>

      <section className="stats-bar">
        <div className="wrap stats-grid">
          {company.stats.map((s) => {
            const value = s.metric === 'countries'
              ? `${new Set(portfolio.map((project) => project.region).filter((region) => region && region !== 'unknown')).size}`
              : s.metric === 'projects'
                ? `${portfolio.length}`
                : s.metric === 'services'
                  ? `${company.services.filter((service) => !service.featured).length}`
                  : s.value;
            const homeValue = `+${String(value).replace(/^\+/, '').replace(/\+$/, '')}`;
            return (
              <div className="stat-item" key={s.value + s.label[1]}>
                <strong><AnimatedNumber value={homeValue} /></strong>
                <span>{s.label[i]}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="about-band">
        <div className="wrap split-head">
          <div>
            <span className="kicker">{company.about.kicker[i]}</span>
            <h2>{company.about.title[i]}</h2>
          </div>
          <div className="about-copy">
            <p>{company.about.body[i]}</p>
            <a
              className="text-link"
              href="/about"
              onClick={(e) => {e.preventDefault(); onNavigate('about');}}
            >
              {ar ? 'تعرّف على منهجية جدار' : 'Read our story'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CoordinationStudy ar={ar} />
      <Workflow ar={ar} />

      <section className="services-band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="kicker">{ar ? 'ماذا نقدم' : 'What We Do'}</span>
              <h2>{t.services}</h2>
            </div>
            <a
              className="text-link"
              href="/services"
              onClick={(e) => {e.preventDefault(); onNavigate('services');}}
            >
              {ar ? 'تفاصيل الخدمات' : 'Explore services'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </a>
          </div>
          <ServiceDirectory ar={ar} onSelect={onSelectService} />
        </div>
      </section>

      <section className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="kicker">{ar ? 'أعمال مختارة' : 'Portfolio'}</span>
            <h2>{ar ? 'مشاريع مختارة' : 'Featured Projects'}</h2>
          </div>
          <a
            className="text-link"
            href="/projects"
            onClick={(e) => {e.preventDefault(); onNavigate('projects');}}
          >
            {ar ? 'تصفّح المعرض الكامل' : 'View full portfolio'}
            <FiChevronRight className="flip-rtl" aria-hidden="true" />
          </a>
        </div>
        <div className="grid">
          {featuredPortfolio.map((p) => (
            <ProjectCard key={p.name[1]} p={p} ar={ar} onSelect={onSelectProject} />
          ))}
        </div>
      </section>

      <section className="wrap partners-band">
        <div className="partners-head">
          <div>
            <h2>{t.partners}</h2>
            <p>
              {ar
                ? 'من شركائنا وعملائنا في التطوير العقاري والمقاولات في المنطقة.'
                : 'Selected partners and clients in property development and construction across the region.'}
            </p>
          </div>
          <a
            className="mail-pill"
            href={`mailto:${company.email}?subject=${encodeURIComponent(ar ? 'استفسار عن شراكة' : 'Partnership enquiry')}`}
          >
            <FiMail aria-hidden="true" />
            {ar ? 'استفسارات الشراكة' : 'Partnership enquiries'}
          </a>
        </div>
        <ul className="partner-marks" aria-label={t.partners}>
          {company.partners.map((partner) => (
            <li key={partner.name[1]} title={`${partner.name[i]} — ${partner.country[i]}`}>
              {partner.logo && (
                <img
                  src={partner.logo}
                  alt={partner.name[i]}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => { event.currentTarget.style.display = 'none'; }}
                />
              )}
              <strong className={partner.logo ? undefined : 'partner-word'}>{partner.name[i]}</strong>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner ar={ar} onNavigate={onNavigate} />
    </>
  );
}

function ServicesPage({ar, t, onNavigate, onSelectService}) {
  const i = ar ? 0 : 1;
  return (
    <>
      <PageHero
        kicker={ar ? 'الخدمات' : 'Services'}
        title={t.services}
        lead={company.about.body[i]}
        photo="kitchen.jpg"
      />
      <section className="services-band services-page-band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="kicker">{ar ? 'ماذا نقدم' : 'What We Do'}</span>
              <h2>{t.services}</h2>
            </div>
            <p className="services-page-note">
              {ar
                ? 'اضغط على أي خدمة لعرض نطاق العمل وإرسال طلب مباشر.'
                : 'Open any service to see its scope and send a direct enquiry.'}
            </p>
          </div>
          <ServiceDirectory ar={ar} detailed onSelect={onSelectService} />
        </div>
      </section>
      <CtaBanner ar={ar} onNavigate={onNavigate} />
    </>
  );
}

function ProjectsPage({ar, t, onNavigate, onSelectProject}) {
  const i = ar ? 0 : 1;
  const [region, setRegion] = useState('all');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('');
  const market = marketFor;
  const matchesCategory = p => category === 'all' || p.category === category || (category === 'fitout' && /fit[- ]?out/i.test(p.scope[1]));
  const eligible = sortedPortfolio.filter(matchesCategory);
  const localProjects = eligible.filter(p => market(p) === region);
  const cities = [...new Map(localProjects.filter((p) => p.city).map((p) => [p.city[1], p.city])).values()];
  function resetFilters() {
    setRegion('all');
    setCategory('all');
    setCity('');
  }

  const filtered = eligible.filter(p => (region === 'all' || market(p) === region) && (!city || p.city?.[1] === city));

  return (
    <>
      <PageHero
        kicker={ar ? 'معرض الأعمال' : 'Portfolio'}
        title={t.projects}
        lead={
          ar
            ? 'أعمال مختارة من تصميم المساحات وتنفيذ التشطيبات وتنسيق نماذج BIM وأنظمة التكييف والكهرباء والسباكة.'
            : 'Explore interiors, fit-outs and the engineering behind them, from coordinated BIM models to mechanical, electrical and plumbing systems.'
        }
        photo="hero-1.jpg"
      />
      <section className="wrap section-pad portfolio-gallery" aria-label={t.projects}>
        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label"><FiSliders aria-hidden="true" />{t.filter}</span>
            <div className="filters" role="group" aria-label={t.filter}>
              {['all', ...Object.keys(regions).filter((country) => portfolio.some((p) => market(p) === country))].map((key) => {
                const count = key === 'all'
                  ? eligible.length
                  : eligible.filter((p) => market(p) === key).length;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={region === key}
                    onClick={() => {setRegion(key); setCity('');}}
                  >
                    {key === 'all' ? t.all : regions[key][i]} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {cities.length > 1 && (
            <label className="portfolio-city">
              <span>{ar ? 'المدينة' : 'City'}</span>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">{ar ? 'كل المدن' : 'All cities'}</option>
                {cities.map((option) => <option key={option[1]} value={option[1]}>{option[i]}</option>)}
              </select>
            </label>
          )}

          <div className="filter-group">
            <span className="filter-label">{t.categoryFilter}</span>
            <div className="filters" role="group" aria-label={t.categoryFilter}>
              {['all', ...Object.keys(categories)].map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={category === key}
                  onClick={() => {setCategory(key); setCity('');}}
                >
                  {key === 'all' ? t.all : categories[key][i]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p role="status" className="result-total">{ar ? 'المشاريع المعروضة' : 'Projects shown'} · {filtered.length}</p>
        {filtered.length > 0 ? (
          <div className="grid">
            {filtered.map((p) => (
              <ProjectCard key={p.name[1]} p={p} ar={ar} onSelect={onSelectProject} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p role="status">{ar ? 'لا توجد مشاريع مطابقة للتصفية الحالية.' : 'No projects match the selected filters.'}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={resetFilters}
            >
              {ar ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
            </button>
          </div>
        )}
      </section>
      <CtaBanner ar={ar} onNavigate={onNavigate} />
    </>
  );
}

function CareersPage({ar, t, onNavigate, onSelectRole}) {
  const i = ar ? 0 : 1;
  const roles = [
    ['مهندس معماري', 'Architect'],
    ['مصمم داخلي (Interior)', 'Interior Designer'],
    ['مهندس إنشائي و BIM', 'Structural & BIM Engineer'],
    ['مهندس MEP و HVAC', 'MEP & HVAC Engineer'],
    ['مهندس تنفيذ وإشراف موقع', 'Site Supervision Engineer'],
    ['تدريب هندسي (Internship)', 'Engineering Internship']
  ];

  return (
    <>
      <CareersHeader ar={ar} />
      <section className="wrap section-pad">
        <div className="careers-grid">
          <div>
            <span className="kicker">{ar ? 'التخصصات المتاحة' : 'Open Disciplines'}</span>
            <h2>{ar ? 'اختر التخصص للتقديم ورفع الـ CV' : 'Select a Discipline to Apply'}</h2>
            <p className="careers-lead">
              {ar
                ? 'اضغط على التخصص المناسب لفتح نموذج التقديم ورفع السيرة الذاتية ونماذج الأعمال.'
                : 'Click on any specialization below to open the application form and upload your CV and portfolio.'}
            </p>
            <div className="role-cards-grid">
              {roles.map((r) => (
                <button
                  type="button"
                  key={r[1]}
                  className="role-card-btn"
                  onClick={() => onSelectRole(r)}
                >
                  <div>
                    <FiBriefcase aria-hidden="true" />
                    <strong>{r[i]}</strong>
                  </div>
                  <span className="service-action">
                    {ar ? 'قدّم الآن' : 'Apply Now'}
                    <FiChevronRight className="flip-rtl" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="career-card">
            <h3>{ar ? 'فروع المكتب' : 'Studio Locations'}</h3>
            <ul className="office-mini-list">
              {company.offices.map((office) => (
                <li key={office.id}>
                  <strong>{office.name[i]}:</strong> {office.address[i]}
                </li>
              ))}
            </ul>
            <p className="muted-note">
              {ar ? 'نعمل على مشاريع في مصر ودول الخليج العربي.' : 'Delivering projects across Egypt and the Gulf.'}
            </p>
            <button type="button" className="text-link" onClick={() => onNavigate('contact')}>
              {ar ? 'بيانات التواصل' : 'Contact details'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage({ar, t}) {
  const i = ar ? 0 : 1;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedOffice = company.offices[0];
    const text = ar
      ? `مرحباً جدار،\nالاسم: ${name}\nالهاتف: ${phone}\nالرسالة: ${notes}`
      : `Hello Jedar,\nName: ${name}\nPhone: ${phone}\nMessage: ${notes}`;
    recordThenOpen(e.currentTarget,'client',text,`https://wa.me/${selectedOffice.waNumber}?text=${encodeURIComponent(text)}`,ar);
  };

  return (
    <>
      <PageHero
        kicker={ar ? 'تواصل معنا' : 'Get in Touch'}
        title={t.contact}
        lead={
          ar
            ? 'لديك مشروع جديد أو استشارة هندسية؟ تواصل مع أقرب فرع في القاهرة الجديدة أو دمياط الجديدة أو جدة.'
            : 'Have a new project or engineering inquiry? Connect directly with our teams in New Cairo, New Damietta, or Jeddah.'
        }
        photo="bedroom.jpg"
      />
      <section className="wrap section-pad">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="kicker">{ar ? 'فروعنا وقنوات التواصل' : 'Our Offices & Direct Channels'}</span>
            <h2>{ar ? 'يسعدنا سماع تفاصيل مشروعك' : 'Let’s Discuss Your Project'}</h2>
            <div className="contact-cards">
              {company.offices.map((office) => (
                <div className="info-box" key={office.id}>
                  <h3><FiMapPin aria-hidden="true" /> {office.name[i]}</h3>
                  <p className="office-address">{office.address[i]}</p>
                  <div className="info-links">
                    <a href={`tel:${office.phone}`}><FiPhone aria-hidden="true" /><bdi>{office.phone}</bdi></a>
                    <a href={office.whatsapp} target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp aria-hidden="true" />{t.whatsapp}
                    </a>
                  </div>
                </div>
              ))}
              <div className="info-box">
                <h3>{ar ? 'البريد الإلكتروني' : 'Email'}</h3>
                <a href={`mailto:${company.email}`}><FiMail aria-hidden="true" /> {company.email}</a>
              </div>
              <div className="info-box">
                <h3>{ar ? 'بروفايل الشركة' : 'Company profile'}</h3>
                <p className="office-address">{ar ? 'ملف تعريفي مختصر بالخدمات والمشاريع وبيانات التواصل.' : 'A short profile with services, selected projects and contact details.'}</p>
                <a className="profile-download" href="/jedar-company-profile.pdf" download>
                  <FiDownload aria-hidden="true" />
                  {ar ? 'تحميل البروفايل PDF' : 'Download profile PDF'}
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form contact-form-simple" onSubmit={handleSubmit}>
            <small>{ar ? 'الاسم ورقم الهاتف مطلوبان. يُسجَّل طلبك لدى جدار ثم يفتح واتساب أو البريد مباشرة.' : 'Name and phone number are required. Your request is recorded by Jedar, then WhatsApp or email opens directly.'}</small>
            <h3>{ar ? 'تواصل سريع' : 'Quick message'}</h3>
            <label>
              <span>{ar ? 'الاسم' : 'Name'}</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={ar ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohamed'}
              />
            </label>
            <label>
              <span>{ar ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 10..."
              />
            </label>
            <label>
              <span>{ar ? 'رسالتك' : 'Message'}</span>
              <textarea
                name="message"
                rows="4"
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={ar ? 'اكتب تفاصيل مشروعك أو استفسارك...' : 'Tell us about your project or question...'}
              />
            </label>
            <button type="submit" className="btn-primary">
              <FiSend aria-hidden="true" />
              {ar ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function App() {
  const [lang, setLang] = useState(() => {
    try {return localStorage.getItem('jedar-lang') === 'ar' ? 'ar' : 'en';}
    catch {return 'en';}
  });
  const [page, setPage] = useState(readPageFromLocation);
  const [selectedProject, setSelectedProject] = useState(null);
  useEffect(()=>{ if(selectedProject) measure('project_view'); },[selectedProject]);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  const ar = lang === 'ar';
  const t = words[lang];

  useEffect(() => {
    const onLocationChange = () => {
      const nextPage = readPageFromLocation();
      setPage(nextPage);
      window.scrollTo({top: 0, behavior: 'auto'});
      trackPageView(pagePath(nextPage));
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  useEffect(() => {
    initAnalytics();
    trackPageView(pagePath(readPageFromLocation()));
  }, []);

  // Normalise old #page links (e.g. /#about) to clean paths on first load.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').trim().toLowerCase();
    const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (PAGES.includes(hash) && !PAGES.includes(path)) {
      window.history.replaceState({page: hash}, '', pagePath(hash));
    }
  }, []);

  const navigate = (nextPage) => {
    const target = PAGES.includes(nextPage) ? nextPage : 'home';
    setPage(target);
    const path = pagePath(target);
    if (window.location.pathname !== path) {
      window.history.pushState({page: target}, '', path);
    }
    window.scrollTo({top: 0, behavior: 'auto'});
    trackPageView(path);
  };

  const selectService = (service) => {
    if (service?.id === 'calculator') {
      navigate('calculator');
      return;
    }
    setSelectedService(service);
  };

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    const pageTitle = page === 'home' ? t.brand : `${t[page]} | ${t.brand}`;
    const description = t.pageDescriptions?.[page] || t.description;
    document.title = pageTitle;
    document.querySelector('meta[name="description"]').content = description;
    // Keep canonical and Open Graph URLs in sync with the current clean path.
    const url = `https://www.jedar-arch.com${pagePath(page)}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = url;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = pageTitle;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = description;
  }, [lang, ar, t, page]);

  const switchLanguage = () => {
    const next = ar ? 'en' : 'ar';
    setLang(next);
    try {localStorage.setItem('jedar-lang', next);} catch {}
  };

  return (
    <>
      <a className="skip-content" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>{ar ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
      <Header
        ar={ar}
        t={t}
        page={page}
        onNavigate={navigate}
        onLanguage={switchLanguage}
      />
      <main id="main-content" tabIndex={-1}>
        {page === 'home' && (
          <HomePage
            ar={ar}
            t={t}
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
            onSelectService={selectService}
          />
        )}
        {page === 'about' && <AboutPage ar={ar} onNavigate={navigate} />}
        {page === 'services' && (
          <ServicesPage ar={ar} t={t} onNavigate={navigate} onSelectService={selectService} />
        )}
        {page === 'calculator' && <CalculatorPage ar={true} footerT={t} footerAr={ar} onNavigate={navigate} />}
        {page === 'projects' && (
          <ProjectsPage ar={ar} t={t} onNavigate={navigate} onSelectProject={setSelectedProject} />
        )}
        {page === 'careers' && <CareersPage ar={ar} t={t} onNavigate={navigate} onSelectRole={setSelectedRole} />}
        {page === 'contact' && <ContactPage ar={ar} t={t} />}
      </main>
      <nav className="quick-scroll" aria-label={ar ? 'التنقل في الصفحة' : 'Page shortcuts'}>
        {[[0,FiArrowUp,ar?'أعلى الصفحة':'Top of page'],[1,FiArrowDown,ar?'أسفل الصفحة':'Bottom of page']].map(([end,Icon,label])=><button key={end} type="button" aria-label={label} title={label} onClick={()=>window.scrollTo({top:end?document.documentElement.scrollHeight:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><Icon aria-hidden="true"/></button>)}
      </nav>
      <Footer ar={ar} t={t} onNavigate={navigate} />
      <MeasurementChoice ar={ar}/>
      {page !== 'calculator' && <FloatingWhatsApp ar={ar} />}
      <ProjectModal
        project={selectedProject}
        ar={ar}
        t={t}
        onClose={() => setSelectedProject(null)}
        onInquire={() => navigate('contact')}
      />
      <ServiceModal
        service={selectedService}
        ar={ar}
        onClose={() => setSelectedService(null)}
      />
      <CareerModal
        role={selectedRole}
        ar={ar}
        onClose={() => setSelectedRole(null)}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(<><App /><Analytics /></>);

