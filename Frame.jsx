import React, {useId, useRef, useState} from 'react';
import {FiMenu, FiX, FiMail, FiGlobe, FiGrid, FiCompass, FiArrowUpRight, FiPhone} from 'react-icons/fi';
import {FaWhatsapp, FaInstagram, FaLinkedinIn, FaBehance, FaTiktok, FaFacebookF, FaSnapchatGhost} from 'react-icons/fa';
import company from './company.json';
import {FiBriefcase, FiHome, FiLayers, FiChevronRight, FiUsers} from 'react-icons/fi';
import logo from './assets/jedar.png';

const networks = [
  ['instagram','Instagram',FaInstagram], ['linkedin','LinkedIn',FaLinkedinIn],
  ['behance','Behance',FaBehance], ['facebook','Facebook',FaFacebookF],
  ['tiktok','TikTok',FaTiktok], ['snapchat','Snapchat',FaSnapchatGhost]
];

function Brand({name}) {
  const filter = useId().replace(/:/g, '');
  return <a className="brand" href="#top" aria-label={name}>
    <svg viewBox="198 598 1070 375" aria-hidden="true">
      <defs><filter id={filter} colorInterpolationFilters="sRGB">
        {/* The supplied artwork has an opaque black matte behind its white and gold lettering. */}
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.5 0 0 0 0"/>
      </filter></defs>
      <image href={logo} width="1500" height="1500" filter={'url(#'+filter+')'}/>
    </svg>
  </a>;
}

function SocialLinks() {
  return <div className="socials">{networks.map(([key,name,Icon])=>
    <a key={key} aria-label={name} title={name} href={company.links[key]}><Icon aria-hidden="true"/></a>
  )}</div>;
}

export function Header({ar,t,onLanguage}) {
  const dialog = useRef(null);
  const [open,setOpen] = useState(false);
  const items = [['#top',ar?'الرئيسية':'Home',FiHome],['#about',t.about,FiCompass],
    ['#services',t.services,FiLayers],['#work',t.projects,FiGrid],['#partners',t.partners,FiUsers],['#careers',t.careers,FiBriefcase],
    ['#contact',ar?'التواصل':'Contact',FiMail]];
  return <header id="top"><div className="wrap bar">
    <Brand name={t.brand}/>
    <nav className="desktop-nav" aria-label={t.nav}>{items.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav>
    <div className="tools"><a className="header-cta" href="#contact">{t.contact}<FiChevronRight/></a><button className="lang" onClick={onLanguage} lang={ar?'en':'ar'}><FiGlobe/>{ar?'English':'العربية'}</button>
    <button className="menu-trigger" aria-label={ar?'فتح القائمة':'Open menu'} aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu" onClick={()=>{dialog.current.showModal();setOpen(true);}}><FiMenu/></button></div>
  </div>
  <dialog id="site-menu" ref={dialog} aria-labelledby="menu-heading" onClose={()=>setOpen(false)} onClick={e=>{if(e.target===dialog.current) dialog.current.close();}}>
    <div className="drawer"><div className="drawer-top"><strong id="menu-heading">{ar?'القائمة':'Menu'}</strong>
    <button autoFocus className="close" onClick={()=>dialog.current.close()} aria-label={ar?'إغلاق القائمة':'Close menu'}><FiX/></button></div>
    <nav aria-label={t.nav}>{items.map(([href,label,Icon])=><a href={href} key={href} onClick={()=>dialog.current.close()}><Icon/>{label}<FiArrowUpRight/></a>)}</nav>
    <div className="drawer-end"><a href={'mailto:'+company.email}>{company.email}</a><SocialLinks/></div></div>
  </dialog></header>;
}

export function Footer({ar,t}) {
  return <footer id="contact"><div className="wrap">
    <div className="foot-body"><div><Brand name={t.brand}/><p>{ar?'جدار مكتب هندسي للتصميم المعماري والإنشائي والتنفيذ والإشراف.':'Jedar is an architecture and engineering practice offering design, construction and site supervision.'}</p><SocialLinks/></div>
    <div className="directory"><h3>{ar?'المكتب':'Studio'}</h3><a href="#top">{ar?'الرئيسية':'Home'}</a><a href="#about">{t.about}</a><a href="#services">{t.services}</a><a href="#work">{t.projects}</a><a href="#partners">{t.partners}</a><a href="#careers">{t.careers}</a></div>
    <div><h3>{ar?'عنوان المكتب':'Office address'}</h3><address>{ar?'مدينة دمياط الجديدة':'New Damietta City'}<br/>{ar?'محافظة دمياط، مصر':'Damietta Governorate, Egypt'}</address></div>
    <div><h3>{t.contact}</h3><a className="foot-email" href={'mailto:'+company.email}>{company.email}</a>{company.contacts.map(c=><div className="contact-line" key={c.phone}>
      <span>{c.country==='SA'?t.saudi:t.egypt}</span><a href={'tel:'+c.phone}><FiPhone/><bdi>{c.phone}</bdi></a>
      <a href={c.whatsapp} aria-label={t.whatsapp+' '+c.phone}><FaWhatsapp/></a></div>)}</div></div>
    <div className="foot-base">© {new Date().getFullYear()} {t.brand}. {ar?'جميع الحقوق محفوظة.':'All rights reserved.'}</div>
  </div></footer>;
}
