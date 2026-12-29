import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { asset } from '../asset.js';
import { links } from './Header.jsx';
import Contacts from './Contacts.jsx';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <img src={asset('images/brand/logo-horizontal.png')} alt="BREAKERS" />
      <nav aria-label="Footer">{links.map(([to, key]) => <Link key={to} to={to}>{t(key)}</Link>)}</nav>
      <Contacts />
      <p>© {new Date().getFullYear()} BREAKERS. {t('rights')}.</p>
    </footer>
  );
}
