import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import { teams, teamById } from '../data/teams.js';
import { config } from '../data/config.js';
import { safeUrl } from '../asset.js';

const blank = { name: '', email: '', background: '', team: '', skills: '', motivation: '', link: '' };
const fields = [['name', 'fName', { autoComplete: 'name' }], ['email', 'fEmail', { type: 'email', autoComplete: 'email', dir: 'ltr' }], ['background', 'fUni'], ['team', 'fTeam'],
  ['skills', 'fSkills', { area: true, rows: 2 }], ['motivation', 'fWhy', { area: true, rows: 5 }], ['link', 'fLink', { type: 'url', dir: 'ltr' }]];

export default function Join() {
  const { t, l } = useLang();
  const [params] = useSearchParams();
  const [data, setData] = useState(() => ({ ...blank, team: teamById(params.get('team')) ? params.get('team') : '' }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(''); // '', sending, sent, failed, notSent
  const [copy, setCopy] = useState('');
  const connected = !!safeUrl(config.formEndpoint);
  const summary = () => fields.map(([k, label]) => `${t(label)}: ${k === 'team' ? l(teamById(data.team)?.name) : data[k]}`).join('\n');

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    Object.keys(blank).forEach((k) => { if (k !== 'link' && !data[k].trim()) err[k] = 'errRequired'; });
    if (!err.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) err.email = 'errEmail';
    if (data.link.trim() && !safeUrl(data.link)) err.link = 'errUrl';
    setErrors(err); setCopy('');
    const first = fields.find(([k]) => err[k]);
    if (first) { setStatus(''); document.getElementById(`f-${first[0]}`).focus(); return; }
    if (!connected) { setStatus('notSent'); return; }
    setStatus('sending');
    try {
      const res = await fetch(config.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
      setStatus('sent'); setData(blank);
    } catch { setStatus('failed'); }
  };

  const doCopy = async () => {
    try { await navigator.clipboard.writeText(summary()); setCopy('copied'); } catch { setCopy('copyFail'); }
  };

  return (
    <section className="section top join">
      <div>
        <h1>{t('joinTitle')}</h1>
        <p className="lead">{t('joinText')}</p>
        {!connected && <p className="warning">{t('notOpen')}</p>}
      </div>
      <form onSubmit={submit} noValidate>
        {fields.map(([k, label, opts = {}]) => {
          const { area, ...attrs } = opts;
          const props = { id: `f-${k}`, name: k, value: data[k], onChange: (e) => setData({ ...data, [k]: e.target.value }), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined, ...attrs };
          return (
            <div className="field" key={k}>
              <label htmlFor={`f-${k}`}>{t(label)}{k === 'link' && <small> ({t('optional')})</small>}</label>
              {k === 'team' ? (
                <select {...props}><option value="">{t('choose')}</option>{teams.map((x) => <option key={x.id} value={x.id}>{l(x.name)}</option>)}</select>
              ) : area ? <textarea {...props} /> : <input {...props} />}
              {errors[k] && <p className="error" id={`e-${k}`}>{t(errors[k])}</p>}
            </div>
          );
        })}
        <button className="btn" disabled={status === 'sending'}>{t(status === 'sending' ? 'sending' : 'send')}</button>
        <div role="status">
          {status && status !== 'sending' && <p className={status === 'sent' ? 'success' : 'warning'}>{t(status)}</p>}
          {status === 'notSent' && <button type="button" className="btn ghost" onClick={doCopy}>{t(copy === 'copied' ? 'copied' : 'copy')}</button>}
          {copy === 'copyFail' && <><p>{t('copyFail')}</p><pre>{summary()}</pre></>}
        </div>
      </form>
    </section>
  );
}
