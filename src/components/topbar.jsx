import { Calendar, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/consultancyData';

/**
 * Top utility strip matching the reference dark-slate bar with Pune office info,
 * working hours, Tax Calendar trigger, and WhatsApp direct action.
 */
export default function TopBar({ onOpenCalendar }) {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <ul className="topbar-left">
          <li className="topbar-item topbar-location">
            <MapPin size={13} aria-hidden="true" />
            <span>{FIRM_INFO.locationShort}</span>
          </li>
          <li className="topbar-item">
            <Clock size={13} aria-hidden="true" />
            <span>{FIRM_INFO.hours}</span>
          </li>
          <li className="topbar-item">
            <Phone size={13} aria-hidden="true" />
            <a className="topbar-link" href={FIRM_INFO.phoneHref}>
              {FIRM_INFO.phone}
            </a>
          </li>
          <li className="topbar-item">
            <Mail size={13} aria-hidden="true" />
            <a className="topbar-link" href={`mailto:${FIRM_INFO.email}`}>
              {FIRM_INFO.email}
            </a>
          </li>
        </ul>

        <div className="topbar-right">
          <button
            type="button"
            className="topbar-pill-btn topbar-calendar-btn"
            onClick={onOpenCalendar}
          >
            <span className="status-dot" aria-hidden="true" />
            <Calendar size={13} aria-hidden="true" />
            <span>Tax Calendar 2026</span>
          </button>

          <a
            href={FIRM_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-pill-btn topbar-wa-btn"
          >
            <MessageCircle size={13} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
