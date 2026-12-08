import React, {useEffect, useId, useRef, useState} from 'react';
import {
  FiMenu, FiX, FiMail, FiGlobe, FiGrid, FiCompass, FiArrowUpRight,
  FiPhone, FiBriefcase, FiHome, FiLayers, FiChevronRight, FiDivideSquare, FiDownload
} from 'react-icons/fi';
import {
  FaWhatsapp, FaInstagram, FaLinkedinIn, FaBehance, FaTiktok, FaFacebookF, FaSnapchatGhost
} from 'react-icons/fa';
import company from './company.json';
import logo from './assets/jedar.png';

const networks = [
  ['instagram', 'Instagram', FaInstagram],
  ['linkedin', 'LinkedIn', FaLinkedinIn],
  ['behance', 'Behance', FaBehance],
  ['facebook', 'Facebook', FaFacebookF],
  ['tiktok', 'TikTok', FaTiktok],
  ['snapchat', 'Snapchat', FaSnapchatGhost]
];

export function Brand({name, onNavigate}) {
  const filter = useId().replace(/:/g, '');
  return (
    <a className="brand" href="/" aria-label={name} onClick={(e) => {e.preventDefault(); onNavigate('home');}}>
      <svg viewBox="198 598 1070 375" aria-hidden="true">
        <defs>
          <filter id={filter} colorInterpolationFilters="sRGB">
            {/* Remove the opaque black matte behind Jedar's white and gold lettering. */}
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.5 0 0 0 0" />
          </filter>
        </defs>
        <image href={logo} width="1500" height="1500" filter={`url(#${filter})`} />
      </svg>
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="socials">
      {networks.map(([key, name, Icon]) => (
        <a
          key={key}
          aria-label={name}
          title={name}
          href={company.links[key]}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function Header({ar, t, page, onNavigate, onLanguage}) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    ['home', ar ? 'الرئيسية' : 'Home', FiHome],
    ['about', t.about, FiCompass],
    ['services', t.services, FiLayers],
    ['calculator', t.calculator, FiDivideSquare],
    ['projects', t.projects, FiGrid],
    ['careers', t.careers, FiBriefcase]
  ];
  // The desktop header already shows a "Get in Touch" button, but the mobile
  // drawer needs an explicit Contact link so it is reachable there too.
  const drawerItems = [...items, ['contact', t.contact, FiMail]];
  const hrefFor = (id) => (id === 'home' ? '/' : `/${id}`);

  const solid = page !== 'home' || scrolled;

  const go = (target) => {
    onNavigate(target);
    if (dialog.current?.open) dialog.current.close();
  };

  return (
    <header className={solid ? 'site-header is-solid' : 'site-header'}>
      <div className="wrap bar">
        <Brand name={t.brand} onNavigate={go} />
        <nav className="desktop-nav" aria-label={t.nav}>
          {items.map(([id, label]) => (
            <a
              key={id}
              href={hrefFor(id)}
              aria-current={page === id ? 'page' : undefined}
              className={page === id ? 'is-active' : undefined}
              onClick={(e) => {e.preventDefault(); go(id);}}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a
            className="header-cta"
            href="/contact"
            onClick={(e) => {e.preventDefault(); go('contact');}}
          >
            {t.contact}
            <FiChevronRight className="flip-rtl" />
          </a>
          <button
            className="lang"
            type="button"
            onClick={onLanguage}
            lang={ar ? 'en' : 'ar'}
          >
            <FiGlobe aria-hidden="true" />
            {ar ? 'English' : 'العربية'}
          </button>
          <button
            className="menu-trigger"
            type="button"
            aria-label={ar ? 'فتح القائمة' : 'Open menu'}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {dialog.current?.showModal(); setOpen(true);}}
          >
            <FiMenu aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        id="site-menu"
        ref={dialog}
        aria-labelledby="menu-heading"
        onClose={() => setOpen(false)}
        onClick={(e) => {if (e.target === dialog.current) dialog.current.close();}}
      >
        <div className="drawer">
          <div className="drawer-top">
            <strong id="menu-heading">{ar ? 'القائمة' : 'Menu'}</strong>
            <button
              className="close"
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={ar ? 'إغلاق القائمة' : 'Close menu'}
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t.nav}>
            {drawerItems.map(([id, label, Icon]) => (
              <a
                href={hrefFor(id)}
                key={id}
                aria-current={page === id ? 'page' : undefined}
                onClick={(e) => {e.preventDefault(); go(id);}}
              >
                <Icon aria-hidden="true" />
                {label}
                <FiArrowUpRight className="flip-rtl" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="drawer-end">
            <div className="drawer-contact">
              <a
                className="drawer-wa"
                href={company.offices[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                {ar ? 'تواصل واتساب' : 'WhatsApp us'}
              </a>
              <a className="drawer-call" href={`tel:${company.offices[0].phone}`}>
                <FiPhone aria-hidden="true" />
                <bdi>{company.offices[0].phone}</bdi>
              </a>
            </div>
            <a className="profile-download" href="/jedar-company-profile.pdf" download>
              <FiDownload aria-hidden="true" />
              {ar ? 'تحميل بروفايل الشركة' : 'Download company profile'}
            </a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <SocialLinks />
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function FloatingWhatsApp({ar}) {
  const office = company.offices[0];
  const label = ar ? 'تواصل معنا على واتساب' : 'Chat with us on WhatsApp';
  return (
    <a
      className="floating-whatsapp"
      href={office.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      <FaWhatsapp aria-hidden="true" />
      <span className="floating-whatsapp-label">WhatsApp</span>
    </a>
  );
}

export function CtaBanner({ar, onNavigate}) {
  return (
    <section className="wrap cta-wrap">
      <div className="cta-banner">
        <div>
          <span className="kicker">{ar ? 'تواصل معنا' : 'Get in touch'}</span>
          <h2>{ar ? 'لنبدأ الحديث عن مشروعك القادم' : 'Let’s talk about your next project'}</h2>
          <p>
            {ar
              ? 'تصميم معماري وداخلي، تصميم إنشائي، وتنفيذ وإشراف هندسي متكامل في مصر والخليج.'
              : 'Architecture, interiors, structural engineering, integrated construction and site supervision across Egypt and the Gulf.'}
          </p>
        </div>
        <a
          className="cta-btn"
          href="/contact"
          onClick={(e) => {e.preventDefault(); onNavigate('contact');}}
        >
          {ar ? 'اطلب استشارة' : 'Get in Touch'}
          <FiChevronRight className="flip-rtl" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function Footer({ar, t, onNavigate}) {
  const i = ar ? 0 : 1;
  return (
    <footer id="footer">
      <div className="wrap">
        <div className="foot-body">
          <div>
            <Brand name={t.brand} onNavigate={onNavigate} />
            <p>
              {ar
                ? 'جدار مكتب هندسي للتصميم المعماري والإنشائي والتنفيذ والإشراف في مصر والخليج.'
                : 'Jedar is an architecture and engineering practice offering design, construction and site supervision.'}
            </p>
            <a className="profile-download" href="/jedar-company-profile.pdf" download>
              <FiDownload aria-hidden="true" />
              {ar ? 'تحميل بروفايل الشركة' : 'Download company profile'}
            </a>
            <SocialLinks />
          </div>
          <div className="directory">
            <h3>{ar ? 'المكتب' : 'Studio'}</h3>
            {[
              ['home', ar ? 'الرئيسية' : 'Home'],
              ['about', t.about],
              ['services', t.services],
              ['calculator', t.calculator],
              ['projects', t.projects],
              ['careers', t.careers],
              ['contact', ar ? 'تواصل معنا' : 'Contact']
            ].map(([id, label]) => (
              <a
                key={id}
                href={id === 'home' ? '/' : `/${id}`}
                onClick={(e) => {e.preventDefault(); onNavigate(id);}}
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>{ar ? 'فروع المكتب' : 'Offices'}</h3>
            <ul className="foot-offices">
              {company.offices.map((office) => (
                <li key={office.id}>
                  <strong>{office.name[i]}</strong>
                  <span>{office.address[i]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.contact}</h3>
            <a className="foot-email" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            {company.offices.map((office) => (
              <div className="contact-line" key={office.id}>
                <span>{office.name[i]}</span>
                <a href={`tel:${office.phone}`}>
                  <FiPhone aria-hidden="true" />
                  <bdi>{office.phone}</bdi>
                </a>
                <a
                  href={office.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.whatsapp} ${office.name[i]}`}
                  title={`${t.whatsapp} ${office.name[i]}`}
                >
                  <FaWhatsapp aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="foot-base">
          © {new Date().getFullYear()} {t.brand}. {ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
}
