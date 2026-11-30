import { ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { FIRM_INFO, SERVICES } from '../data/consultancyData';

/**
 * Multi-column dark-slate footer with ICAI UDIN compliance notice and disclaimer.
 */
export default function Footer({ onOpenCalendar }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
            <a href="#home" className="brand-link">
              <span className="brand-emblem" aria-hidden="true">
                <span>
                  <span className="brand-emblem-mark">CA</span>
                  <span className="brand-emblem-sub">INDIA</span>
                </span>
              </span>
              <span className="brand-divider" style={{ backgroundColor: '#334155' }} aria-hidden="true" />
              <span className="brand-text">
                <span className="brand-title" style={{ color: '#ffffff' }}>
                  {FIRM_INFO.name}
                </span>
                <span className="brand-subtitle" style={{ color: '#94a3b8' }}>
                  {FIRM_INFO.tagline}
                </span>
              </span>
            </a>

            <p style={{ fontSize: '0.825rem', color: '#94a3b8', maxInlineSize: '42ch' }}>
              <strong style={{ color: '#ffffff' }}>{FIRM_INFO.displayName}</strong> is a
              Chartered Accountancy firm headquartered in Pune, Maharashtra, delivering direct
              taxation, GST compliance, statutory auditing, corporate governance, and Virtual CFO
              advisory to enterprises, startups, and MSMEs.
            </p>

            <div
              style={{
                padding: '0.95rem 1.05rem',
                borderRadius: '1rem',
                backgroundColor: 'rgb(2 6 23 / 0.85)',
                border: '1px solid #1e293b',
                fontSize: '0.76rem',
                display: 'grid',
                gap: '0.35rem',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#facc15', fontWeight: 700 }}>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>{FIRM_INFO.icaiReg}</span>
              </div>
              <p style={{ color: '#94a3b8' }}>
                Strict adherence to the Institute of Chartered Accountants of India Code of Ethics
                &amp; mandatory UDIN generation on all statutory audit certifications.
              </p>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Practice Areas</h2>
            <ul className="footer-links">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-links">
              <li><a href="#about">About Our Firm &amp; Leadership</a></li>
              <li><a href="#industries">Industries We Serve</a></li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCalendar}
                  style={{
                    background: 'transparent',
                    border: 0,
                    padding: 0,
                    color: '#fde047',
                    font: 'inherit',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Statutory Tax Due Date Calendar
                </button>
              </li>
              <li><a href="#tax-tools">Old vs New Tax Regime Calculator</a></li>
              <li><a href="#workflow-heading">4-Step Engagement Workflow</a></li>
              <li><a href="#contact">Office Location &amp; Consultation</a></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Head Office (Pune)</h2>
            <div style={{ display: 'grid', gap: '0.7rem', fontSize: '0.82rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'start' }}>
                <MapPin size={16} aria-hidden="true" color="#facc15" style={{ flexShrink: 0, marginBlockStart: '0.15rem' }} />
                <span>{FIRM_INFO.headOfficeAddress}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Phone size={15} aria-hidden="true" color="#facc15" />
                <a href={FIRM_INFO.phoneHref} style={{ textDecoration: 'none' }}>{FIRM_INFO.phone}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Mail size={15} aria-hidden="true" color="#facc15" />
                <a href={`mailto:${FIRM_INFO.email}`} style={{ textDecoration: 'none' }}>{FIRM_INFO.email}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'center', color: '#fde047', fontWeight: 600 }}>
                <Clock size={15} aria-hidden="true" />
                <span>{FIRM_INFO.hours}</span>
              </div>
              <a
                href={FIRM_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  color: '#facc15',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-icai-box">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#e2e8f0', fontWeight: 700, marginBlockEnd: '0.35rem' }}>
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Important Regulatory &amp; ICAI Compliance Disclaimer</span>
          </div>
          <p>
            As per the guidelines issued by the Institute of Chartered Accountants of India (ICAI),
            this website is intended solely for general informational purposes and does not
            constitute solicitation, advertisement, or professional advice. Information provided
            herein is subject to changes in taxation, accounting, and corporate laws. Professional
            consultation should be obtained from a practicing Chartered Accountant prior to taking
            any financial, legal, or commercial action.
          </p>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {FIRM_INFO.displayName} (Chartered Accountants). All Rights Reserved.
          </span>
          <span>Chartered Accountants • Pune, Maharashtra</span>
        </div>
      </div>
    </footer>
  );
}
