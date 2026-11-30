import { ArrowRight, Award, CalendarCheck, FileCheck2, LockKeyhole, ShieldCheck } from 'lucide-react';
import { FIRM_INFO, HERO_TRUST_ITEMS } from '../data/consultancyData';

const TRUST_META = {
  icai: { Icon: ShieldCheck, cls: 'trust-icon-blue' },
  confidential: { Icon: LockKeyhole, cls: 'trust-icon-emerald' },
  udin: { Icon: FileCheck2, cls: 'trust-icon-emerald' },
  'ca-led': { Icon: Award, cls: 'trust-icon-navy' },
};

/**
 * Full-bleed daylight architectural hero section with left white gradient scrim
 * and bottom 4-column ICAI/UDIN trust strip matching the reference design.
 */
export default function HeroSection({ onBookConsultation }) {
  return (
    <section id="home" className="hero" aria-labelledby="main-heading">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/images/hero-light-bg.jpg"
          alt=""
          className="hero-bg-img"
          width="1600"
          height="900"
          fetchPriority="high"
        />
        <div className="hero-scrim-left" />
        <div className="hero-scrim-bottom" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-copy">
          <div className="hero-pill">
            <span className="status-dot" aria-hidden="true" />
            <span className="hero-pill-navy">CHARTERED ACCOUNTANTS</span>
            <span aria-hidden="true">|</span>
            <span className="hero-pill-emerald">TAX</span>
            <span aria-hidden="true">•</span>
            <span className="hero-pill-emerald">AUDIT</span>
            <span aria-hidden="true">•</span>
            <span className="hero-pill-emerald">ADVISORY</span>
          </div>

          <h1 id="main-heading" tabIndex={-1}>
            Professional Expertise.
            <br />
            Practical Solutions.
            <br />
            <span className="accent-gradient-text">Reliable Advisory.</span>
          </h1>

          <p className="hero-lead-strong">
            <strong>{FIRM_INFO.displayName}</strong> is a Chartered Accountancy firm providing
            taxation, audit, accounting, GST, compliance, and financial advisory services to
            businesses, professionals, and individuals.
          </p>

          <p className="hero-lead-sub">
            We combine technical statutory expertise with practical business understanding to help
            our clients remain compliant, financially informed, and ready for sustainable growth.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-accent-cta"
              onClick={() => onBookConsultation()}
            >
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Book a Consultation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <a href="#services" className="btn btn-navy-outline">
              <span>Explore Our Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-trust-bar">
        <div className="container">
          <ul className="hero-trust-grid" aria-label="Firm credentials">
            {HERO_TRUST_ITEMS.map((item) => {
              const { Icon, cls } = TRUST_META[item.id];
              return (
                <li key={item.id} className="hero-trust-item">
                  <span className={`trust-icon-box ${cls}`} aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <div>
                    <div className="trust-title">{item.title}</div>
                    <div className="trust-sub">{item.subtitle}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
