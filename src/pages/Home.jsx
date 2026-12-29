import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../i18n.jsx';
import { teams } from '../data/teams.js';
import { achievements } from '../data/achievements.js';
import { asset } from '../asset.js';
import Rings from '../components/Rings.jsx';
import Draft from '../components/Draft.jsx';
import AchievementList from '../components/AchievementList.jsx';
import { AboutPoints } from './About.jsx';

export default function Home() {
  const { t, l } = useLang();
  const [i, setI] = useState(0);
  const team = teams[i];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{t('heroTitle').split('. ').map((s, n) => <span key={s}>{n ? s : `${s}.`} </span>)}</h1>
          <p className="lead">{t('heroText')}</p>
          <div className="actions">
            <Link className="btn" to="/teams">{t('exploreTeams')}</Link>
            <Link className="btn ghost" to="/join">{t('joinBreakers')}</Link>
          </div>
        </div>
        <div className="hero-mark">
          <Rings />
          <img src={asset('images/brand/logo-vertical.png')} alt="BREAKERS, Beyond Limits" />
        </div>
      </section>

      <section className="section">
        <h2>{t('aboutTitle')}</h2>
        <AboutPoints />
        <Link className="text-link" to="/about">{t('more')}</Link>
      </section>

      <section className="section" aria-labelledby="home-teams">
        <h2 id="home-teams">{t('teamsTitle')}</h2>
        <p className="lead">{t('teamsText')}</p>
        <div className="explorer" style={{ '--team': team.color }}>
          <div className="explorer-list">
            {teams.map((x, n) => (
              <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} style={{ '--team': x.color }}>
                <img src={asset(x.logo)} alt="" /> <span>{l(x.name)}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={team.id} className="explorer-view" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <img src={asset(team.logo)} alt="" />
              <div>
                <h3>{l(team.name)}</h3>
                <p>{l(team.summary)}</p>
                <p className="meta">{t('mainResp')}: {l(team.responsibilities)[0]}</p>
                <Link className="btn" to={`/teams/${team.id}`}>{t('explore')}</Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <Draft />
      </section>

      <section className="section photo">
        <h2>{t('photoTitle')}</h2>
        <img src={asset('images/teams/breakers-group.jpg')} alt={t('photoAlt')} width="1280" height="960" />
      </section>

      <section className="section">
        <h2>{t('achTitle')}</h2>
        <AchievementList items={achievements.filter((a) => a.featured).slice(0, 3)} empty={t('achEmpty')} />
        <Link className="text-link" to="/achievements">{t('achAll')}</Link>
      </section>

      <section className="cta">
        <Rings className="cta-rings" />
        <h2>{t('joinTitle')}</h2>
        <p>{t('joinText')}</p>
        <Link className="btn" to="/join">{t('joinOurTeam')}</Link>
      </section>
    </>
  );
}
