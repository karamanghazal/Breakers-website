import { useLang } from '../i18n.jsx';
import { asset } from '../asset.js';

export default function Person({ member, sub, onSelect, className = '', ...rest }) {
  const { l } = useLang();
  return (
    <button type="button" className={`person ${className}`} onClick={() => onSelect(member)} aria-haspopup="dialog" {...rest}>
      <img src={asset(member.image)} alt="" />
      <span className="person-name">{l(member.name)}</span>
      {sub && <span className="person-sub">{sub}</span>}
    </button>
  );
}
