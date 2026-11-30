import { useState } from 'react';
import {
  ArrowRight,
  BadgeIndianRupee,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Check,
  FileSpreadsheet,
  Globe,
  HeartHandshake,
  ReceiptText,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/consultancyData';

const SERVICE_ICONS = {
  'income-tax': BadgeIndianRupee,
  'gst-compliance': ReceiptText,
  'auditing-assurance': ShieldCheck,
  'company-incorporation': Building2,
  'digital-accounting': FileSpreadsheet,
  'virtual-cfo': Calculator,
  'nri-taxation': Globe,
  'tax-litigation': Scale,
  'ngo-trust': HeartHandshake,
};

/**
 * Filterable 9-card practice directory modeled on the reference site's Core Services section.
 */
export default function ServiceSection({ onBookConsultation }) {
  const [activeTab, setActiveTab] = useState('All Practice Areas');

  const filteredServices =
    activeTab === 'All Practice Areas'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeTab);

  return (
    <section
      id="services"
      className="section section-slate bg-financial-lines"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="services-top-row">
          <div>
            <div className="section-pill pill-blue">
              <BriefcaseBusiness size={14} aria-hidden="true" />
              <span>Our Professional Core</span>
            </div>
            <h2 id="services-heading">Comprehensive Chartered Accountancy &amp; Advisory</h2>
            <p className="section-lead" style={{ marginBlockStart: '0.5rem' }}>
              Technically sound, proactive solutions spanning the complete spectrum of direct
              taxation, GST, audits, and strategic corporate governance.
            </p>
          </div>

          <button
            type="button"
            className="service-inquire-btn"
            onClick={() => onBookConsultation()}
          >
            <span>Request Custom Scope</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="service-tabs" role="group" aria-label="Filter practice areas">
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="service-tab-btn"
              aria-pressed={activeTab === category}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="services-grid">
          {filteredServices.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || BriefcaseBusiness;
            return (
              <li key={service.id} className="service-card">
                <div className="service-card-head">
                  <span className="card-icon-tile" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="service-cat-badge">{service.category}</span>
                </div>

                <div>
                  <h3>{service.title}</h3>
                  <p className="service-desc">{service.summary}</p>
                </div>

                <ul className="service-points">
                  {service.highlights.map((point) => (
                    <li key={point}>
                      <Check size={15} aria-hidden="true" color="#1d4ed8" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-inquire-btn"
                  onClick={() => onBookConsultation(service.title)}
                >
                  <span>Inquire Now</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
