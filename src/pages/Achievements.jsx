import { useState } from 'react';
import { useLang } from '../i18n.jsx';
import { teams } from '../data/teams.js';
import { achievements } from '../data/achievements.js';
import AchievementList from '../components/AchievementList.jsx';

export default function Achievements() {
  const { t, l } = useLang();
  const [team, setTeam] = useState('all');
  const options = [['all', t('all')], ['organization', t('organization')], ...teams.map((x) => [x.id, l(x.name)])];
  return (
    <section className="section top">
      <h1>{t('achievements')}</h1>
      <p className="lead">{t('achIntro')}</p>
      <div className="filters">
        {options.map(([id, label]) => <button key={id} type="button" aria-pressed={team === id} onClick={() => setTeam(id)}>{label}</button>)}
      </div>
      <AchievementList items={achievements.filter((a) => team === 'all' || a.team === team)} empty={t('achEmpty')} />
    </section>
  );
}
