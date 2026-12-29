import { useState } from 'react';
import { useLang } from '../i18n.jsx';
import { administrators } from '../data/leadership.js';
import { teams } from '../data/teams.js';
import { leaderOf } from '../data/members.js';
import Person from '../components/Person.jsx';
import MemberProfile from '../components/MemberProfile.jsx';
import Draft from '../components/Draft.jsx';

export default function Leadership() {
  const { t, l } = useLang();
  const [selected, setSelected] = useState(null);
  return (
    <>
      <section className="section top">
        <h1>{t('leadTitle')}</h1>
        <p className="lead">{t('leadText')}</p>
        <h2>{t('admin')}</h2>
        <div className="admins">{administrators.map((a) => <Person key={a.id} member={a} sub={l(a.position)} onSelect={setSelected} />)}</div>
        {administrators.some((a) => a.placeholder) && <Draft k="phTeam" />}
      </section>
      <section className="section">
        <h2>{t('teamLeaders')}</h2>
        <div className="leaders">
          {teams.map((x) => { const m = leaderOf(x.id); return m && (
            <div key={x.id} style={{ '--team': x.color }}><Person member={m} sub={l(x.name)} onSelect={setSelected} /></div>
          ); })}
        </div>
      </section>
      {selected && <MemberProfile member={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
