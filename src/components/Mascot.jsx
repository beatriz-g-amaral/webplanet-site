import { useEffect, useState } from 'react';
import { WHATSAPP_URL } from './Header.jsx';

const AUTO_OPEN_MS = 2 * 60 * 1000;
const SEEN_KEY = 'wp-mascot-seen';

export default function Mascot() {
  const [open, setOpen] = useState(false);
  const [dismissedForSession, setDismissedForSession] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) {
      setDismissedForSession(true);
      return;
    }
    const timer = setTimeout(() => {
      setOpen(true);
    }, AUTO_OPEN_MS);
    return () => clearTimeout(timer);
  }, []);

  function markSeen() {
    sessionStorage.setItem(SEEN_KEY, '1');
    setDismissedForSession(true);
  }

  function toggle() {
    setOpen((v) => !v);
    markSeen();
  }

  function close() {
    setOpen(false);
    markSeen();
  }

  return (
    <div className="mascot-wrap">
      {open && (
        <div className="mascot-bubble">
          <button className="mascot-close" onClick={close} aria-label="Fechar">×</button>
          <p className="mascot-bubble-text">Tem alguma dúvida? Quer conversar?</p>
          <a href={WHATSAPP_URL} onClick={markSeen}>
            <button className="btn-primary mascot-bubble-cta">Falar no WhatsApp</button>
          </a>
        </div>
      )}
      <button
        className={`mascot-avatar${!dismissedForSession && !open ? ' mascot-avatar-pulse' : ''}`}
        onClick={toggle}
        aria-label="Falar com a Webplanet"
      >
        <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="26" r="16" fill="#1A1A18" />
          <circle cx="18" cy="25" r="3" fill="#FAFAF8" />
          <circle cx="30" cy="25" r="3" fill="#FAFAF8" />
          <path d="M17 31q7 5 14 0" stroke="#FAFAF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <line x1="24" y1="10" x2="24" y2="4" stroke="#1A1A18" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="4" r="3" fill="var(--accent)" />
        </svg>
      </button>
    </div>
  );
}
