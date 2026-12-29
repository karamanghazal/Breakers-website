import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import { teamById } from '../data/teams.js';
import { asset, safeUrl } from '../asset.js';
import { Icon, iconName } from './Icons.jsx';
import Draft from './Draft.jsx';

export const roleKey = (m) => (m.admin ? 'admin' : m.role === 'leader' ? 'leader' : 'member');

export default function MemberProfile({ member, onClose }) {
  const { t, l } = useLang();
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  const team = member.team ? teamById(member.team) : null;
  const linkList = ['linkedin', 'github', 'portfolio'].map((k) => [k, safeUrl(member[k])]).filter(([, u]) => u)
    .concat((member.links ?? []).filter((x) => safeUrl(x.url)).map((x) => [x.label, x.url]));
  const role = member.position ? l(member.position) : t(roleKey(member));
  return (
    <dialog ref={ref} className="profile" aria-labelledby="profile-name" style={{ '--team': team?.color ?? '#c2000b' }}
      onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <motion.div className="profile-body" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <button className="profile-x" onClick={() => ref.current.close()} aria-label={t('close')}><X /></button>
        <img className="profile-photo" src={asset(member.image)} alt={l(member.name)} />
        <h2 id="profile-name">{l(member.name)}</h2>
        <dl>
          <dt>{t('roleLabel')}</dt><dd>{role}</dd>
          {team && <><dt>{t('teamLabel')}</dt><dd><Link to={`/teams/${team.id}`} onClick={onClose}>{l(team.name)}</Link></dd></>}
        </dl>
        <p>{l(member.bio) || t('noBio')}</p>
        {member.skills?.length > 0 && <><h3>{t('skills')}</h3><ul className="tags">{member.skills.map((s) => <li key={l(s)}>{l(s)}</li>)}</ul></>}
        {linkList.length > 0 && (
          <div className="profile-links">
            {linkList.map(([k, u]) => <a key={k} href={u} target="_blank" rel="noopener noreferrer"><Icon type={k} /> {k === 'portfolio' ? t('portfolio') : iconName(k)}</a>)}
          </div>
        )}
        {member.placeholder && <Draft k="phNote" />}
      </motion.div>
    </dialog>
  );
}
