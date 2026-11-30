import {
  Award,
  CheckCircle2,
  Clock,
  Handshake,
  Lightbulb,
  LockKeyhole,
  Sparkles,
} from 'lucide-react';
import { FIRM_INFO, WHY_CHOOSE_PILLARS } from '../data/consultancyData';

const PILLAR_ICONS = [Award, Lightbulb, CheckCircle2, LockKeyhole, Clock, Handshake];

/**
 * Why Choose Us (6-card grid) + Managing Partner banner matching the reference "Edge" section.
 */
export default function AboutSection({ onBookConsultation }) {
  return (
    <section
      id="about"
      className="section section-white bg-financial-lines"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-heading-center">
          <div className="section-pill pill-emerald">
            <Sparkles size={14} aria-hidden="true" />
            <span>The {FIRM_INFO.displayName} Edge</span>
          </div>
          <h2 id="about-heading">Why Forward-Thinking Businesses Choose Us</h2>
          <p className="section-lead">
            We combine deep statutory command with rigorous commercial practicality to safeguard
            your assets and empower sustainable growth.
          </p>
        </div>

        <ul className="edge-grid">
          {WHY_CHOOSE_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            return (
              <li key={pillar.title} className="edge-card">
                <span className="card-icon-tile" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            );
          })}
        </ul>

        <article className="partner-banner" aria-label="Managing Partner Profile">
          <div className="partner-monogram" aria-hidden="true">
            DJ
          </div>
          <div>
            <h3>
              {FIRM_INFO.partnerName} — {FIRM_INFO.partnerTitle}
            </h3>
            <p className="section-lead" style={{ marginBlockStart: '0.35rem' }}>
              Leading our Pune practice since {FIRM_INFO.established} with direct partner oversight
              across corporate taxation, GST litigation, statutory audits, and Virtual CFO mandates.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary-navy"
            onClick={() => onBookConsultation('Virtual CFO & Strategic Advisory')}
          >
            <span>Consult With Partner</span>
          </button>
        </article>
      </div>
    </section>
  );
}
