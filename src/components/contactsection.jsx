import { useId } from 'react';
import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/consultancyData';
import ConsultationForm from './consultationform';

/**
 * Head Office Advisory & Consultation section matching the 12-column reference layout.
 */
export default function ContactSection() {
  const formHeadingId = useId();

  return (
    <section
      id="contact"
      className="section section-slate"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div>
          <div className="section-pill pill-blue">
            <Building2 size={14} aria-hidden="true" />
            <span>Head Office Advisory</span>
          </div>

          <h2 id="contact-heading">
            Schedule a Consultation with {FIRM_INFO.partnerName}
          </h2>

          <p className="section-lead" style={{ marginBlockStart: '0.75rem' }}>
            Whether you require advisory on complex income tax scrutiny, GST audit
            reconciliation, corporate incorporation, or Virtual CFO services, our team is ready to
            evaluate your requirements.
          </p>

          <div className="office-panel">
            <div className="office-row">
              <MapPin size={18} aria-hidden="true" color="#1d4ed8" style={{ flexShrink: 0, marginBlockStart: '0.15rem' }} />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a' }}>
                  Pune Head Office
                </div>
                <div style={{ fontSize: '0.82rem', color: '#475569', marginBlockStart: '0.2rem' }}>
                  {FIRM_INFO.headOfficeAddress}
                </div>
              </div>
            </div>

            <div className="office-row">
              <Clock size={18} aria-hidden="true" color="#1d4ed8" style={{ flexShrink: 0, marginBlockStart: '0.15rem' }} />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a' }}>
                  Working Hours
                </div>
                <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                  {FIRM_INFO.hours}
                </div>
              </div>
            </div>

            <div className="office-row">
              <Phone size={18} aria-hidden="true" color="#1d4ed8" style={{ flexShrink: 0, marginBlockStart: '0.15rem' }} />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a' }}>
                  Direct Phone &amp; Email
                </div>
                <div style={{ fontSize: '0.82rem', color: '#475569', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a href={FIRM_INFO.phoneHref}>{FIRM_INFO.phone}</a>
                  <span aria-hidden="true">•</span>
                  <a href={`mailto:${FIRM_INFO.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Mail size={13} aria-hidden="true" />
                    {FIRM_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <h3 id={formHeadingId} style={{ fontSize: '1.25rem', marginBlockEnd: '0.25rem' }}>
            Send an Advisory Inquiry
          </h3>
          <p className="field-hint" style={{ marginBlockEnd: '1.15rem' }}>
            Complete the form below and our Chartered Accountant desk will respond within 1
            business day.
          </p>
          <ConsultationForm headingId={formHeadingId} />
        </div>
      </div>
    </section>
  );
}
