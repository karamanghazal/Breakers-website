import { useLang } from '../i18n.jsx';
import { asset } from '../asset.js';
import Draft from '../components/Draft.jsx';

export function AboutPoints() {
  const { t } = useLang();
  return (
    <>
      <div className="points">
        {['who', 'what', 'vision', 'approach'].map((k) => <div key={k}><h3>{t(k)}</h3><p>{t(`${k}Text`)}</p></div>)}
      </div>
      <Draft />
    </>
  );
}

export default function About() {
  const { t } = useLang();
  return (
    <>
      <section className="section top">
        <h1>{t('aboutTitle')}</h1>
        <AboutPoints />
      </section>
      <section className="section mark">
        <img src={asset('images/brand/symbol-white.png')} alt="" />
        <div>
          <h2>{t('markTitle')}</h2>
          <dl>
            {['markFace', 'markB', 'markLock', 'markSpace'].map((k) => <div key={k}><dt>{t(k)}</dt><dd>{t(`${k}Text`)}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
