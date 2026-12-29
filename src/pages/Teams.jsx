import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { teams } from '../data/teams.js';
import { asset } from '../asset.js';
import Draft from '../components/Draft.jsx';

export default function Teams() {
  const { t, l } = useLang();
  return (
    <section className="section top">
      <h1>{t('teamsPageTitle')}</h1>
      <p className="lead">{t('teamsText')}</p>
      <ul className="directory">
        {teams.map((x) => (
          <li key={x.id} style={{ '--team': x.color }}>
            <Link to={`/teams/${x.id}`}>
              <img src={asset(x.logo)} alt="" />
              <h2>{l(x.name)}</h2>
              <p>{l(x.summary)}</p>
              <span className="text-link">{t('explore')}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Draft />
    </section>
  );
}
