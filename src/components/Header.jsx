import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { asset } from '../asset.js';

export const links = [['/', 'home'], ['/about', 'about'], ['/teams', 'teams'], ['/leadership', 'leadership'], ['/achievements', 'achievements'], ['/join', 'join'], ['/contact', 'contact']];

export default function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="header">
      <Link to="/" className="brand"><img src={asset('images/brand/logo-horizontal.png')} alt="BREAKERS" /></Link>
      <nav id="nav" className={open ? 'nav open' : 'nav'}>
        {links.map(([to, key]) => <NavLink key={to} to={to} end={to === '/'}>{t(key)}</NavLink>)}
      </nav>
      <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
        <Globe size={16} aria-hidden /> {t('otherLang')}
      </button>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label={t('menu')}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
