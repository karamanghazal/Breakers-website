import { config } from '../data/config.js';
import { useLang } from '../i18n.jsx';

export default function Draft({ k = 'draft' }) {
  const { t } = useLang();
  const on = k === 'draft' ? config.showDraftNotes : config.showPlaceholderNotes;
  return on ? <p className="note">{t(k)}</p> : null;
}
