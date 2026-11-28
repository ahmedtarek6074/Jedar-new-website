import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import company from './company.json';
import {Header, CtaBanner, Footer} from './Frame';
import {
  FiChevronRight, FiArrowUpRight, FiMapPin, FiSliders, FiPenTool,
  FiLayers, FiTool, FiMail, FiCheck, FiX, FiPhone, FiSend,
  FiHome, FiCompass, FiZap, FiBox, FiCpu, FiBriefcase, FiUploadCloud, FiFileText
} from 'react-icons/fi';
import {FaWhatsapp} from 'react-icons/fa';
import './style.css';

const PAGES = ['home', 'about', 'services', 'projects', 'careers', 'contact'];

const words = {
  ar: {
    services: 'خدماتنا',
    careers: 'الوظائف',
    partners: 'شركاؤنا وعملاؤنا',
    brand: company.name.ar,
    projects: 'المشاريع',
    about: 'عن جدار',
    contact: 'تواصل معنا',
    nav: 'التنقل الرئيسي',
    all: 'الكل',
    filter: 'تصفية حسب البلد',
    categoryFilter: 'تصفية حسب القطاع',
    description: 'تقدّم جدار خدمات تصميم وهندسة متكاملة تشمل العمارة، التصميم الداخلي، اللاندسكيب، الهندسة الإنشائية والميكانيكية والكهربائية، وخدمات BIM.',
    whatsapp: 'واتساب',
    egypt: 'مصر',
    saudi: 'السعودية',
    open: 'شاهد المشروع على إنستجرام'
  },
  en: {
    services: 'Services',
    careers: 'Careers',
    partners: 'Partners & Clients',
    brand: company.name.en,
    projects: 'Projects',
    about: 'About',
    contact: 'Get in Touch',
    nav: 'Main navigation',
    all: 'All',
    filter: 'Filter by country',
    categoryFilter: 'Filter by sector',
    description: 'Jedar provides integrated design and engineering services across architecture, interior design, landscape, structural, MEP, and BIM coordination.',
    whatsapp: 'WhatsApp',
    egypt: 'Egypt',
    saudi: 'Saudi Arabia',
    open: 'View project on Instagram'
  }
};

const regions = {
  EG: ['مصر', 'Egypt'],
  SA: ['السعودية', 'Saudi Arabia'],
  AE: ['الإمارات', 'UAE'],
  BH: ['البحرين', 'Bahrain'],
  JO: ['الأردن', 'Jordan']
};

const categories = {
  bim: ['BIM ورسومات تنفيذية', 'BIM & Shop Drawings'],
  mep: ['MEP و HVAC', 'MEP & HVAC'],
  fitout: ['تشطيبات Fit-Out', 'Fit-Out'],
  architecture: ['تصميم معماري وإنشاءات', 'Architecture & Build'],
  landscape: ['لاندسكيب ومواقع', 'Landscape'],
  residential: ['سكني ومجالس', 'Residential'],
  commercial: ['مكاتب وتجاري', 'Commercial'],
  medical: ['طبي وعيادات', 'Healthcare'],
  hospitality: ['أندية وضيافة', 'Hospitality']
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
  briefcase: FiBriefcase
};

const photos = import.meta.glob('./assets/*.{jpeg,jpg}', {eager: true, import: 'default'});

function readHashPage() {
  const raw = window.location.hash.replace('#', '').trim().toLowerCase();
  return PAGES.includes(raw) ? raw : 'home';
}

function PageHero({kicker, title, lead, photo}) {
  return (
    <section className="page-hero">
      <img src={photos[`./assets/${photo}`]} alt="" className="page-hero-img" />
      <div className="wrap page-hero-inner">
        <span className="kicker kicker-light">{kicker}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

function ProjectCard({p, ar, onSelect}) {
  const i = ar ? 0 : 1;
  const place = [p.city?.[i], regions[p.region][i]].filter(Boolean).join(ar ? '، ' : ', ');
  return (
    <button
      type="button"
      className="card"
      onClick={() => onSelect(p)}
      aria-label={`${p.name[i]} · ${place}`}
    >
      <img src={photos[`./assets/${p.photo}`]} alt="" loading="lazy" />
      <div className="detail">
        <small><FiMapPin aria-hidden="true" />{place}</small>
        <h3>{p.name[i]}</h3>
        <span>{p.scope[i]}</span>
      </div>
      <span className="arrow" aria-hidden="true"><FiArrowUpRight className="flip-rtl" /></span>
    </button>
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

  const place = [project.city?.[i], regions[project.region][i]].filter(Boolean).join(ar ? '، ' : ', ');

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
        <div className="modal-media">
          <img src={photos[`./assets/${project.photo}`]} alt={project.name[i]} />
        </div>
        <div className="modal-body">
          <span className="kicker">{categories[project.category][i]}</span>
          <h2 id="project-modal-title">{project.name[i]}</h2>
          <div className="modal-meta">
            <span><FiMapPin aria-hidden="true" />{place}</span>
            <span><FiLayers aria-hidden="true" />{project.scope[i]}</span>
          </div>
          <p>{project.summary[i]}</p>
          <div className="modal-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {onClose(); onInquire();}}
            >
              {ar ? 'اطلب مشروعاً مشابهاً' : 'Inquire About Similar Project'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </button>
            <a
              className="btn-outline"
              href={project.post ? `https://www.instagram.com/p/${project.post}/` : company.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.open}
              <FiArrowUpRight className="flip-rtl" aria-hidden="true" />
            </a>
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

function ServiceModal({service, ar, onClose}) {
  const dialog = useRef(null);
  const i = ar ? 0 : 1;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [officeId, setOfficeId] = useState('new-cairo');
  const [projectType, setProjectType] = useState('');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (service && dialog.current && !dialog.current.open) {
      setFiles([]);
      dialog.current.showModal();
    } else if (!service && dialog.current?.open) {
      dialog.current.close();
    }
  }, [service]);

  if (!service) return <dialog ref={dialog} className="project-dialog" />;

  const isEngineering = ['structural', 'mechanical', 'electrical', 'bim', 'consulting'].includes(service.id);

  const buildMessage = () => {
    const selectedOffice = company.offices.find((o) => o.id === officeId) || company.offices[0];
    const fileText = files.length
      ? files.map((f) => `${f.name} (${f.size})`).join('، ')
      : (ar ? 'لا يوجد' : 'None');
    return {
      office: selectedOffice,
      text: ar
        ? `طلب خدمة: ${service.title[0]}\nالفرع: ${selectedOffice.name[0]}\nالاسم: ${name}\nالهاتف: ${phone}\n${isEngineering ? 'نطاق التخصص / الكود أو LOD' : 'نوع المشروع'}: ${projectType || '-'}\nالمساحة / الحجم التقريبي: ${area || '-'}\nالملفات المرفقة: ${fileText}\nملاحظات: ${notes || '-'}`
        : `Service Request: ${service.title[1]}\nOffice: ${selectedOffice.name[1]}\nName: ${name}\nPhone: ${phone}\n${isEngineering ? 'Scope / Deliverables' : 'Project Type'}: ${projectType || '-'}\nApprox. Area / Scale: ${area || '-'}\nSelected Files: ${fileText}\nNotes: ${notes || '-'}`
    };
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const {office, text} = buildMessage();
    window.open(`https://wa.me/${office.waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmail = () => {
    const {text} = buildMessage();
    const subject = ar ? `طلب خدمة: ${service.title[0]}` : `Service Request: ${service.title[1]}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  };

  const Icon = serviceIcons[service.icon] || FiLayers;

  return (
    <dialog
      ref={dialog}
      className="project-dialog form-dialog"
      aria-labelledby="service-modal-title"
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
          <Icon className="service-icon" aria-hidden="true" />
          <span className="kicker">{ar ? 'طلب خدمة هندسية' : 'Service Request'}</span>
          <h2 id="service-modal-title">{service.title[i]}</h2>
          <p>{service.summary[i]}</p>
        </div>

        <form className="modal-form" onSubmit={handleWhatsApp}>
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
              <span>{ar ? 'الفرع المختص' : 'Target Office'}</span>
              <select value={officeId} onChange={(e) => setOfficeId(e.target.value)}>
                {company.offices.map((o) => (
                  <option key={o.id} value={o.id}>{o.name[i]}</option>
                ))}
              </select>
            </label>
            <label>
              <span>{isEngineering ? (ar ? 'نطاق التخصص / المخرجات' : 'Scope / Deliverables') : (ar ? 'نوع المشروع' : 'Project Type')}</span>
              <input
                type="text"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                placeholder={isEngineering ? (ar ? 'مثال: BIM LOD 350 / Shop Drawings / HVAC' : 'e.g. BIM LOD 350 / Shop Drawings / HVAC') : (ar ? 'مثال: فيلا، مكتب، عيادة' : 'e.g. Villa, Office, Clinic')}
              />
            </label>
          </div>
          {service.deliverables?.length > 0 && (
            <ul className="modal-deliverables">
              {service.deliverables.map((d) => (
                <li key={d[1]}><FiCheck aria-hidden="true" /> {d[i]}</li>
              ))}
            </ul>
          )}

          <div className="form-row">
            <label>
              <span>{ar ? 'المساحة أو الموقع' : 'Area / Location'}</span>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder={ar ? 'مثال: 350 م² - القاهرة الجديدة' : 'e.g. 350 sqm - New Cairo'}
              />
            </label>
            <label>
              <span>{ar ? 'رفع المخططات أو الملفات (PDF, DWG, صور)' : 'Upload Drawings / Files (PDF, DWG, Images)'}</span>
              <div className="file-drop">
                <input
                  type="file"
                  multiple
                  accept=".pdf,.dwg,.dxf,.rvt,.ifc,.jpg,.jpeg,.png,.zip,.doc,.docx"
                  onChange={(e) => setFiles(formatFileList(e.target.files))}
                />
                <FiUploadCloud aria-hidden="true" />
                <span>{files.length ? (ar ? `تم اختيار ${files.length} ملف` : `${files.length} file(s) selected`) : (ar ? 'اختر ملفات المشروع' : 'Choose project files')}</span>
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
            <span>{ar ? 'تفاصيل إضافية' : 'Project Brief & Notes'}</span>
            <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={ar ? 'اكتب تفاصيل المشروع أو المتطلبات الهندسية...' : 'Share project details or engineering requirements...'} />
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              <FaWhatsapp aria-hidden="true" />
              {ar ? 'إرسال الطلب عبر واتساب' : 'Send Request via WhatsApp'}
            </button>
            <button type="button" className="btn-outline" onClick={handleEmail}>
              <FiMail aria-hidden="true" />
              {ar ? 'إرسال عبر الإيميل' : 'Send via Email'}
            </button>
          </div>
          {files.length > 0 && (
            <p className="upload-hint">
              {ar
                ? 'ملاحظة: يتم إرفاق أسماء الملفات تلقائياً في الرسالة، ويمكنك سحب الملفات مباشرة داخل محادثة الواتساب أو الإيميل.'
                : 'Note: File names are included in your brief; please attach the selected files directly in WhatsApp or your email client.'}
            </p>
          )}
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
    const {text} = buildApplication();
    const subject = ar ? `التقديم لوظيفة ${role[0]} - ${name}` : `Application: ${role[1]} - ${name}`;
    window.location.href = `mailto:${company.careersEmail || company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  };

  const handleWhatsApp = () => {
    const {office, text} = buildApplication();
    window.open(`https://wa.me/${office.waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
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
            <button type="button" className="btn-outline" onClick={handleWhatsApp}>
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

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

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
                : 'An engineering practice across Egypt and the Gulf uniting architectural creativity, structural rigor, and site execution.'}
            </p>
            <div className="hero-actions">
              <a href="#projects" onClick={(e) => {e.preventDefault(); onNavigate('projects');}}>
                {ar ? 'استعرض مشاريعنا' : 'Explore Projects'}
                <FiChevronRight className="flip-rtl" aria-hidden="true" />
              </a>
              <a href="#contact" onClick={(e) => {e.preventDefault(); onNavigate('contact');}}>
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
          <div className="hero-credit" aria-live="polite">
            <FiMapPin aria-hidden="true" />
            {active.label[i]}
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="wrap stats-grid">
          {company.stats.map((s) => (
            <div className="stat-item" key={s.value + s.label[1]}>
              <strong><bdi dir="ltr">{s.value}</bdi></strong>
              <span>{s.label[i]}</span>
            </div>
          ))}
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
              href="#about"
              onClick={(e) => {e.preventDefault(); onNavigate('about');}}
            >
              {ar ? 'تعرّف على منهجية جدار' : 'Read our story'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="kicker">{ar ? 'مجالات التخصص' : 'Areas of Specialization'}</span>
            <h2>{ar ? 'القطاعات التي نخدمها' : 'Sectors We Design For'}</h2>
          </div>
          <a
            className="text-link"
            href="#projects"
            onClick={(e) => {e.preventDefault(); onNavigate('projects');}}
          >
            {ar ? 'عرض كل المشاريع' : 'View all projects'}
            <FiChevronRight className="flip-rtl" aria-hidden="true" />
          </a>
        </div>
        <div className="sectors-grid">
          {company.sectors.map((sec) => (
            <button
              type="button"
              key={sec.id}
              className="sector-tile"
              onClick={() => onNavigate('projects')}
            >
              <img src={photos[`./assets/${sec.photo}`]} alt="" loading="lazy" />
              <div className="sector-label">
                <h3>{sec.title[i]}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="services-band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="kicker">{ar ? 'ماذا نقدم' : 'What We Do'}</span>
              <h2>{t.services}</h2>
            </div>
            <a
              className="text-link"
              href="#services"
              onClick={(e) => {e.preventDefault(); onNavigate('services');}}
            >
              {ar ? 'تفاصيل الخدمات' : 'Explore services'}
              <FiChevronRight className="flip-rtl" aria-hidden="true" />
            </a>
          </div>
          <div className="service-cards">
            {company.services.map((srv) => {
              const Icon = serviceIcons[srv.icon] || FiLayers;
              return (
                <button
                  type="button"
                  className="service-card service-interactive"
                  key={srv.id}
                  onClick={() => onSelectService(srv)}
                >
                  <Icon className="service-icon" aria-hidden="true" />
                  <h3>{srv.title[i]}</h3>
                  <p>{srv.summary[i]}</p>
                  {srv.deliverables?.length > 0 && (
                    <ul className="deliverables">
                      {srv.deliverables.map((item) => (
                        <li key={item[1]}>
                          <FiCheck aria-hidden="true" />
                          <span>{item[i]}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="service-action">
                    {ar ? 'اطلب الخدمة وارفع البيانات' : 'Request & Upload Brief'}
                    <FiChevronRight className="flip-rtl" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="kicker">{ar ? 'أعمال مختارة' : 'Portfolio'}</span>
            <h2>{ar ? 'أحدث المشاريع' : 'Featured Projects'}</h2>
          </div>
          <a
            className="text-link"
            href="#projects"
            onClick={(e) => {e.preventDefault(); onNavigate('projects');}}
          >
            {ar ? 'تصفّح المعرض الكامل' : 'View full portfolio'}
            <FiChevronRight className="flip-rtl" aria-hidden="true" />
          </a>
        </div>
        <div className="grid">
          {company.projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.name[1]} p={p} ar={ar} onSelect={onSelectProject} />
          ))}
        </div>
      </section>

      <section className="wrap partners-band">
        <div className="partners-head">
          <div>
            <span className="kicker">{ar ? 'تعاون وشراكات إقليمية' : 'Regional Partners & Clients'}</span>
            <h2>{t.partners}</h2>
            <p>
              {ar
                ? 'شراكات وتعاون هندسي مع كبرى شركات التطوير العقاري والمقاولات في مصر، السعودية، الإمارات، قطر، وعُمان.'
                : 'Collaborating with leading real estate developers and construction enterprises across Egypt, Saudi Arabia, UAE, Qatar, and Oman.'}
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
        <div className="partners-grid">
          {company.partners.map((partner) => (
            <div className="partner-card" key={partner.name[1]}>
              <span className="partner-country">{partner.country[i]}</span>
              <strong>{partner.name[i]}</strong>
              <small>{partner.sector[i]}</small>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner ar={ar} onNavigate={onNavigate} />
    </>
  );
}

function AboutPage({ar, onNavigate}) {
  const i = ar ? 0 : 1;
  return (
    <>
      <PageHero
        kicker={company.about.kicker[i]}
        title={company.about.title[i]}
        lead={company.about.body[i]}
        photo="office.jpg"
      />
      <section className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="kicker">{ar ? 'منهجيتنا' : 'Our Approach'}</span>
            <h2>{ar ? 'لماذا يختار العملاء جدار؟' : 'Why Clients Choose Jedar'}</h2>
          </div>
          <p className="slogan-tag" lang="en" dir="ltr">{company.slogan}</p>
        </div>
        <div className="service-cards">
          {company.about.pillars.map((pillar) => (
            <article className="service-card" key={pillar.title[1]}>
              <h3>{pillar.title[i]}</h3>
              <p>{pillar.desc[i]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="stats-bar">
        <div className="wrap stats-grid">
          {company.stats.map((s) => (
            <div className="stat-item" key={s.value + s.label[1]}>
              <strong><bdi dir="ltr">{s.value}</bdi></strong>
              <span>{s.label[i]}</span>
            </div>
          ))}
        </div>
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
        kicker={ar ? 'ماذا نقدم' : 'What We Do'}
        title={t.services}
        lead={company.about.body[i]}
        photo="kitchen.jpg"
      />
      <section className="wrap section-pad">
        <div className="service-details-grid">
          {company.services.map((srv) => {
            const Icon = serviceIcons[srv.icon] || FiLayers;
            return (
              <button
                type="button"
                className="service-detail-card service-interactive"
                key={srv.id}
                onClick={() => onSelectService(srv)}
              >
                <Icon className="service-icon" aria-hidden="true" />
                <h2>{srv.title[i]}</h2>
                <p>{srv.summary[i]}</p>
                {srv.deliverables?.length > 0 && (
                  <ul className="deliverables">
                    {srv.deliverables.map((item) => (
                      <li key={item[1]}>
                        <FiCheck aria-hidden="true" />
                        <span>{item[i]}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <span className="service-action">
                  {ar ? 'اطلب الخدمة وارفع البيانات' : 'Request & Upload Brief'}
                  <FiChevronRight className="flip-rtl" aria-hidden="true" />
                </span>
              </button>
            );
          })}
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

  const filtered = company.projects.filter(
    (p) => (region === 'all' || p.region === region) && (category === 'all' || p.category === category)
  );

  return (
    <>
      <PageHero
        kicker={ar ? 'معرض الأعمال' : 'Portfolio'}
        title={t.projects}
        lead={
          ar
            ? 'مجموعة من أعمال التصميم المعماري والداخلي في السعودية، الإمارات، البحرين، والأردن.'
            : 'Design, interiors, and engineering supervision across Saudi Arabia, UAE, Bahrain, and Jordan.'
        }
        photo="majlis.jpg"
      />
      <section className="wrap section-pad" aria-label={t.projects}>
        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label"><FiSliders aria-hidden="true" />{t.filter}</span>
            <div className="filters" role="group" aria-label={t.filter}>
              {['all', ...Object.keys(regions)].map((key) => {
                const count = key === 'all'
                  ? company.projects.length
                  : company.projects.filter((p) => p.region === key).length;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={region === key}
                    onClick={() => setRegion(key)}
                  >
                    {key === 'all' ? t.all : regions[key][i]} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">{t.categoryFilter}</span>
            <div className="filters" role="group" aria-label={t.categoryFilter}>
              {['all', ...Object.keys(categories)].map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={category === key}
                  onClick={() => setCategory(key)}
                >
                  {key === 'all' ? t.all : categories[key][i]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid">
            {filtered.map((p) => (
              <ProjectCard key={p.name[1]} p={p} ar={ar} onSelect={onSelectProject} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{ar ? 'لا توجد مشاريع مطابقة للتصفية الحالية.' : 'No projects match the selected filters.'}</p>
            <button
              type="button"
              className="btn-outline-dark"
              onClick={() => {setRegion('all'); setCategory('all');}}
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
      <PageHero
        kicker={ar ? 'انضم إلينا' : 'Join Our Team'}
        title={t.careers}
        lead={
          ar
            ? 'نبحث دائماً عن الكفاءات الهندسية والمعمارية الشغوفة بالتفاصيل وجودة التنفيذ.'
            : 'We are always looking for talented architects, interior designers, and engineers who care deeply about detail.'
        }
        photo="gym.jpg"
      />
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
  const [officeId, setOfficeId] = useState('new-cairo');
  const [service, setService] = useState('construction');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedOffice = company.offices.find((o) => o.id === officeId) || company.offices[0];
    const srv = company.services.find((s) => s.id === service)?.title[i] || '';
    const text = ar
      ? `مرحباً جدار (${selectedOffice.name[0]})،\nالاسم: ${name}\nالهاتف: ${phone}\nالخدمة: ${srv}\nتفاصيل المشروع: ${notes}`
      : `Hello Jedar (${selectedOffice.name[1]}),\nName: ${name}\nPhone: ${phone}\nService: ${srv}\nProject details: ${notes}`;
    window.open(`https://wa.me/${selectedOffice.waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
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
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>{ar ? 'طلب استشارة سريعة عبر واتساب' : 'Quick WhatsApp Consultation'}</h3>
            <label>
              <span>{ar ? 'الاسم الكامل' : 'Full Name'}</span>
              <input
                type="text"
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
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 10..."
              />
            </label>
            <div className="form-row">
              <label>
                <span>{ar ? 'الفرع المطلوب' : 'Select Office'}</span>
                <select value={officeId} onChange={(e) => setOfficeId(e.target.value)}>
                  {company.offices.map((o) => (
                    <option key={o.id} value={o.id}>{o.name[i]}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>{ar ? 'الخدمة المطلوبة' : 'Service'}</span>
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  {company.services.map((s) => (
                    <option key={s.id} value={s.id}>{s.title[i]}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              <span>{ar ? 'نبذة عن المشروع' : 'Project Brief'}</span>
              <textarea
                rows="4"
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={ar ? 'المساحة التقريبية، الموقع، ونوع المشروع...' : 'Approximate area, location, and project type...'}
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
    try {return localStorage.getItem('jedar-lang') === 'en' ? 'en' : 'ar';}
    catch {return 'ar';}
  });
  const [page, setPage] = useState(readHashPage);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  const ar = lang === 'ar';
  const t = words[lang];

  useEffect(() => {
    const onHashChange = () => {
      setPage(readHashPage());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage) => {
    const target = PAGES.includes(nextPage) ? nextPage : 'home';
    setPage(target);
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.title = t.brand;
    document.querySelector('meta[name="description"]').content = t.description;
    try {localStorage.setItem('jedar-lang', lang);} catch {}
  }, [lang, ar, t]);

  return (
    <>
      <Header
        ar={ar}
        t={t}
        page={page}
        onNavigate={navigate}
        onLanguage={() => setLang(ar ? 'en' : 'ar')}
      />
      <main>
        {page === 'home' && (
          <HomePage
            ar={ar}
            t={t}
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
            onSelectService={setSelectedService}
          />
        )}
        {page === 'about' && <AboutPage ar={ar} onNavigate={navigate} />}
        {page === 'services' && (
          <ServicesPage ar={ar} t={t} onNavigate={navigate} onSelectService={setSelectedService} />
        )}
        {page === 'projects' && (
          <ProjectsPage ar={ar} t={t} onNavigate={navigate} onSelectProject={setSelectedProject} />
        )}
        {page === 'careers' && <CareersPage ar={ar} t={t} onNavigate={navigate} onSelectRole={setSelectedRole} />}
        {page === 'contact' && <ContactPage ar={ar} t={t} />}
      </main>
      <Footer ar={ar} t={t} onNavigate={navigate} />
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

createRoot(document.getElementById('root')).render(<App />);
