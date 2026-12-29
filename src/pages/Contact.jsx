import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import Contacts, { contactItems } from '../components/Contacts.jsx';

export default function Contact() {
  const { t } = useLang();
  return (
    <section className="section top">
      <h1>{t('contactTitle')}</h1>
      {contactItems().length ? <Contacts /> : <div className="empty"><p>{t('noContact')}</p></div>}
      <p className="lead">{t('viaForm')}</p>
      <Link className="btn" to="/join">{t('joinBreakers')}</Link>
    </section>
  );
}
