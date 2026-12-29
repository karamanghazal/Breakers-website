import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

export default function NotFound() {
  const { t } = useLang();
  return <section className="section top"><h1>{t('notFound')}</h1><Link className="btn" to="/">{t('backHome')}</Link></section>;
}
