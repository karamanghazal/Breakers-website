import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLang } from '../i18n.jsx';
import Person from './Person.jsx';

const useMedia = (q) => {
  const [on, set] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q); const f = () => set(m.matches);
    m.addEventListener('change', f); return () => m.removeEventListener('change', f);
  }, [q]);
  return on;
};

// Splits members over one or two rings. Radius is a percentage of the stage.
function layout(n) {
  if (n <= 9) return Array.from({ length: n }, (_, i) => ({ r: 39, a: (i / n) * 360 - 90, dir: 1 }));
  const inner = Math.floor(n * 0.4);
  return Array.from({ length: n }, (_, i) => i < inner
    ? { r: 26, a: (i / inner) * 360 - 90, dir: -1 }
    : { r: 43, a: ((i - inner) / (n - inner)) * 360 - 70, dir: 1 });
}

export default function Orbit({ leader, members, onSelect, paused }) {
  const { t } = useLang();
  const compact = useMedia('(max-width: 760px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(null);
  const nodes = useRef([]); const lines = useRef([]); const angle = useRef(0);
  const slots = layout(members.length);
  const moving = !compact && !reduced && !stopped && !hover && !paused;

  useEffect(() => {
    if (compact) return undefined;
    const place = () => slots.forEach((s, i) => {
      const rad = ((s.a + angle.current * s.dir) * Math.PI) / 180;
      const x = 50 + s.r * Math.cos(rad); const y = 50 + s.r * Math.sin(rad);
      const node = nodes.current[i]; const line = lines.current[i];
      if (node) { node.style.left = `${x}%`; node.style.top = `${y}%`; }
      if (line) { line.setAttribute('x2', x); line.setAttribute('y2', y); }
    });
    place();
    if (!moving) return undefined;
    let frame; let last = performance.now();
    const tick = (now) => {
      angle.current = (angle.current + Math.min(now - last, 100) * 0.0035) % 360; // one turn in about 100 s
      last = now; place(); frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });

  const hold = {
    onPointerEnter: (i) => () => { setHover(true); setActive(i); },
    onPointerLeave: () => { setHover(false); setActive(null); },
  };
  const bind = (i) => ({ onPointerEnter: hold.onPointerEnter(i), onPointerLeave: hold.onPointerLeave, onFocus: hold.onPointerEnter(i), onBlur: hold.onPointerLeave });

  if (compact) {
    return (
      <div className="constellation">
        {leader && <Person member={leader} sub={t('leader')} onSelect={onSelect} className="is-leader" />}
        <div className="constellation-grid">{members.map((m) => <Person key={m.id} member={m} onSelect={onSelect} />)}</div>
      </div>
    );
  }
  return (
    <div className="orbit-wrap">
      <div className="orbit" dir="ltr">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {[...new Set(slots.map((s) => s.r))].map((r) => <circle key={r} cx="50" cy="50" r={r} className="track" />)}
          <circle cx="50" cy="50" r="18" className="track thin" />
          <circle cx="50" cy="50" r="48" className="track thin" />
          {slots.map((_, i) => <line key={members[i].id} ref={(el) => { lines.current[i] = el; }} x1="50" y1="50" className={active === i ? 'link on' : 'link'} />)}
        </svg>
        {leader && <div className="orbit-center"><Person member={leader} sub={t('leader')} onSelect={onSelect} className="is-leader" dir="auto" /></div>}
        {members.map((m, i) => (
          <div key={m.id} className="orbit-node" ref={(el) => { nodes.current[i] = el; }}>
            <Person member={m} onSelect={onSelect} dir="auto" {...bind(i)} />
          </div>
        ))}
      </div>
      {!reduced && (
        <button type="button" className="orbit-toggle" onClick={() => setStopped(!stopped)}>
          {stopped ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />} {t(stopped ? 'play' : 'pause')}
        </button>
      )}
    </div>
  );
}
