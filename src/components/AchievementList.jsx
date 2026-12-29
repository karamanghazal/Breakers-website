import { useLang } from '../i18n.jsx';
import { teamById } from '../data/teams.js';
import { safeUrl } from '../asset.js';

export default function AchievementList({ items, empty }) {
  const { t, l, lang } = useLang();
  if (!items.length) return <div className="empty"><p>{empty}</p></div>;
  const date = (d) => (d ? new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { year: 'numeric', month: 'long' }).format(new Date(d)) : '');
  return (
    <ol className="timeline">
      {[...items].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((a) => (
        <li key={a.id} style={{ '--team': teamById(a.team)?.color ?? '#c2000b' }}>
          <time dateTime={a.date}>{date(a.date)}</time>
          <h3>{l(a.title)}</h3>
          <p>{l(a.description)}</p>
          <p className="meta">{t(a.category)}, {a.team === 'organization' ? t('organization') : l(teamById(a.team)?.name)}
            {safeUrl(a.url) && <a href={a.url} target="_blank" rel="noreferrer">{t('view')}</a>}</p>
        </li>
      ))}
    </ol>
  );
}
