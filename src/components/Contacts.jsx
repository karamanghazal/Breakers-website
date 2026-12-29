import { config } from '../data/config.js';
import { safeUrl } from '../asset.js';
import { Icon, iconName } from './Icons.jsx';

export const contactItems = () => [
  ...Object.entries(config.social).filter(([, u]) => safeUrl(u)).map(([k, u]) => ({ type: k, href: u, label: iconName(k) })),
  ...(config.email ? [{ type: 'email', href: `mailto:${config.email}`, label: config.email }] : []),
  ...(config.phone ? [{ type: 'phone', href: `tel:${config.phone}`, label: config.phone }] : []),
];

export default function Contacts() {
  const items = contactItems();
  if (!items.length) return null;
  return (
    <ul className="contacts">
      {items.map((c) => <li key={c.type}><a href={c.href} target="_blank" rel="noreferrer"><Icon type={c.type} /> <bdi>{c.label}</bdi></a></li>)}
    </ul>
  );
}
