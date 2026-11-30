import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  HeartHandshake,
  Layers,
  ShoppingBag,
  Sprout,
  Stethoscope,
  Warehouse,
} from 'lucide-react';
import { FIRM_INFO, INDUSTRIES } from '../data/consultancyData';

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  'it-startups': Cpu,
  'agro-processing': Sprout,
  'apmc-traders': Warehouse,
  'real-estate': Building2,
  healthcare: Stethoscope,
  'ngos-trusts': HeartHandshake,
  'retail-ecommerce': ShoppingBag,
};

/**
 * Interactive 8-sector showcase with live Challenges & Tailored Solutions detail panel.
 */
export default function IndustriesSection({ onBookConsultation }) {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((ind) => ind.id === selectedId) || INDUSTRIES[0];

  return (
    <section
      id="industries"
      className="section section-slate bg-financial-lines"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="section-heading-center">
          <div className="section-pill pill-blue">
            <Layers size={14} aria-hidden="true" />
            <span>Sector Specializations</span>
          </div>
          <h2 id="industries-heading">Industries We Serve</h2>
          <p className="section-lead">
            Different business verticals face unique accounting, tax litigation, and compliance
            challenges. Select an industry to explore our domain-specific framework.
          </p>
        </div>

        <div className="industries-grid" role="group" aria-label="Select industry vertical">
          {INDUSTRIES.map((industry) => {
            const Icon = INDUSTRY_ICONS[industry.id] || Building2;
            const isSelected = industry.id === activeIndustry.id;
            return (
              <button
                key={industry.id}
                type="button"
                className="industry-select-btn"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(industry.id)}
              >
                <div>
                  <div className="industry-card-top">
                    <span className="industry-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="industry-badge">{industry.badge}</span>
                  </div>
                  <h3>{industry.name}</h3>
                  <p className="industry-summary">{industry.summary}</p>
                </div>

                <div className="industry-card-foot">
                  <span>{isSelected ? 'Viewing Solutions' : 'View Solutions'}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </button>
            );
          })}
        </div>

        <article
          className="industry-detail-panel"
          aria-live="polite"
          aria-label={`${activeIndustry.name} compliance framework`}
        >
          <div className="industry-detail-head">
            <div>
              <span className="service-cat-badge">{activeIndustry.badge}</span>
              <h3 style={{ fontSize: '1.35rem', marginBlockStart: '0.4rem' }}>
                {activeIndustry.name}
              </h3>
            </div>

            <button
              type="button"
              className="btn btn-accent-nav"
              onClick={() =>
                onBookConsultation(`Industry Advisory: ${activeIndustry.name}`)
              }
            >
              <span>Consult on this Industry</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="industry-detail-cols">
            <div className="challenge-box">
              <h4 style={{ fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span
                  aria-hidden="true"
                  style={{
                    inlineSize: '0.55rem',
                    blockSize: '0.55rem',
                    borderRadius: '50%',
                    backgroundColor: '#f43f5e',
                  }}
                />
                <span>Key Industry Challenges We Address:</span>
              </h4>
              <ul className="detail-list">
                {activeIndustry.challenges.map((challenge) => (
                  <li key={challenge}>
                    <span style={{ color: '#e11d48', fontWeight: 700 }} aria-hidden="true">
                      •
                    </span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="solution-box">
              <h4 style={{ fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={16} aria-hidden="true" color="#1d4ed8" />
                <span>{FIRM_INFO.displayName} Tailored Solutions:</span>
              </h4>
              <ul className="detail-list">
                {activeIndustry.solutions.map((solution) => (
                  <li key={solution}>
                    <CheckCircle2 size={15} aria-hidden="true" color="#1d4ed8" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="statutory-tags">
            <span style={{ fontWeight: 700, color: '#475569' }}>Statutory Focus:</span>
            {activeIndustry.tags.map((tag) => (
              <span key={tag} className="statutory-tag">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
