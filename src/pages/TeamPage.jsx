import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { teams, teamById } from '../data/teams.js';
import { leaderOf, membersOf } from '../data/members.js';
import { projects } from '../data/projects.js';
import { achievements, categories } from '../data/achievements.js';
import { asset, safeUrl } from '../asset.js';
import Orbit from '../components/Orbit.jsx';
import MemberProfile from '../components/MemberProfile.jsx';
import AchievementList from '../components/AchievementList.jsx';
import Draft from '../components/Draft.jsx';
import NotFound from './NotFound.jsx';

export default function TeamPage() {
  const { teamId } = useParams();
  const { t, l, lang } = useLang();
  const [selected, setSelected] = useState(null);
  const team = teamById(teamId);
  if (!team) return <NotFound />;
  const leader = leaderOf(team.id);
  const members = membersOf(team.id);
  const work = projects.filter((p) => p.team === team.id);
  const wins = achievements.filter((a) => a.team === team.id);
  const name = l(team.name);
  return (
    <div style={{ '--team': team.color }}>
      <section className="team-stage">
        <header>
          <img src={asset(team.logo)} alt="" />
          <div>
            <h1>{lang === 'ar' ? `${t('teamWord')} ${name}` : `${name} ${t('teamWord')}`}</h1>
            <p>{t('selectHint')}</p>
          </div>
        </header>
        <Orbit leader={leader} members={members} onSelect={setSelected} paused={!!selected} />
        {[leader, ...members].some((m) => m?.placeholder) && <Draft k="phTeam" />}
      </section>

      <section className="section split">
        <h2>{t('aboutTeam')}</h2>
        <div>
          <p className="lead">{l(team.summary)} {t('roleIn')}</p>
          <h3>{t('responsibilities')}</h3>
          <ul className="bullets">{l(team.responsibilities).map((r) => <li key={r}>{r}</li>)}</ul>
          {team.draft !== false && <Draft />}
        </div>
      </section>

      <section className="section">
        <h2>{t('projects')}</h2>
        {!work.length ? <div className="empty"><p>{t('noProjects')}</p></div> : work.map((p) => (
          <article className="project" key={p.id}>
            <img src={asset(p.image || 'images/projects/placeholder.svg')} alt="" />
            <div>
              <h3>{l(p.name)}</h3>
              <p className="status">{t(p.status)}</p>
              <p>{l(p.description)}</p>
              {p.tech?.length > 0 && <ul className="tags" aria-label={t('tech')}>{p.tech.map((x) => <li key={x}>{x}</li>)}</ul>}
              {p.links?.filter((x) => safeUrl(x.url)).map((x) => <a className="text-link" key={x.url} href={x.url} target="_blank" rel="noreferrer">{x.label}</a>)}
            </div>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>{t('teamAch')}</h2>
        {wins.length > 0 && (
          <ul className="counts">
            {categories.map((c) => [c, wins.filter((a) => a.category === c).length]).filter(([, n]) => n).map(([c, n]) => <li key={c}><strong>{n}</strong> {t(c)}</li>)}
          </ul>
        )}
        <AchievementList items={wins} empty={t('noTeamAch')} />
      </section>

      <section className="cta">
        <h2>{t('interested')} {name}{lang === 'ar' ? '؟' : '?'} {t('buildWithUs')}</h2>
        <Link className="btn" to={`/join?team=${team.id}`}>{t('joinThis')}</Link>
      </section>

      <nav className="section switcher" aria-label={t('otherTeams')}>
        {teams.filter((x) => x.id !== team.id).map((x) => (
          <Link key={x.id} to={`/teams/${x.id}`} style={{ '--team': x.color }}><img src={asset(x.logo)} alt="" /><span>{l(x.name)}</span></Link>
        ))}
      </nav>
      {selected && <MemberProfile member={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
