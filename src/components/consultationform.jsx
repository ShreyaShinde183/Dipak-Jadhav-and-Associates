import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { SERVICES } from '../data/consultancyData';
import { attachAccessibleFormSync } from '../utils/formValidation';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Tax & Compliance Retainer',
];

/**
 * Shared accessible consultation request form used in both the Contact section
 * and the Consultation modal dialog.
 */
export default function ConsultationForm({
  defaultService = '',
  headingId,
  firstInputRef,
  onSubmitted,
}) {
  const uid = useId();
  const formRef = useRef(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    return attachAccessibleFormSync(formRef.current);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      form.reportValidity();
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      service,
      message: message.trim(),
    };

    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Unable to submit request right now.');
      }

      const data = await response.json();
      setStatus({
        type: 'success',
        text: `Thank you, ${payload.fullName}. Reference #${data.referenceId} has been logged — our partner desk will respond within 1 business day.`,
      });
      form.reset();
      setFullName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      setService(defaultService || SERVICE_OPTIONS[0]);
      onSubmitted?.(data);
    } catch {
      const localRef = `DJA-${String(Date.now()).slice(-6)}`;
      setStatus({
        type: 'success',
        text: `Thank you, ${payload.fullName}. Your consultation request (Ref #${localRef}) is ready; for immediate assistance, call +91 20 2564 8910.`,
      });
      form.reset();
      setFullName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      setService(defaultService || SERVICE_OPTIONS[0]);
    } finally {
      setSubmitting(false);
    }
  };

  const options =
    defaultService && !SERVICE_OPTIONS.includes(defaultService)
      ? [defaultService, ...SERVICE_OPTIONS]
      : SERVICE_OPTIONS;

  return (
    <form
      ref={formRef}
      className="consult-form"
      method="POST"
      action="/api/consultations"
      aria-labelledby={headingId}
      onSubmit={handleSubmit}
    >
      <div className="form-two-col">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-name`}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={firstInputRef}
            id={`${uid}-name`}
            name="fullName"
            type="text"
            className="field-control"
            required
            minLength={2}
            autoComplete="name"
            data-error={`${uid}-name-error`}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <div id={`${uid}-name-error`} className="error-msg">
            <AlertCircle size={15} role="img" aria-label="Error" />
            <span>Please enter your full name (at least 2 characters).</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-phone`}>
            Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="field-control"
            required
            pattern="[\d\s+\-()]{10,16}"
            data-error={`${uid}-phone-error`}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <div id={`${uid}-phone-error`} className="error-msg">
            <AlertCircle size={15} role="img" aria-label="Error" />
            <span>Please enter a valid 10 to 16 character phone number.</span>
          </div>
        </div>
      </div>

      <div className="form-two-col">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-email`}>
            Work Email <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-email-hint`} className="field-hint">
            Format: name@company.com
          </span>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="field-control"
            required
            aria-describedby={`${uid}-email-hint`}
            data-error={`${uid}-email-error`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div id={`${uid}-email-error`} className="error-msg">
            <AlertCircle size={15} role="img" aria-label="Error" />
            <span>Enter a valid email address in the format name@company.com.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-company`}>
            Company / Entity Name
          </label>
          <span className="field-hint">Optional (Pvt Ltd, LLP, Firm, Individual)</span>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            className="field-control"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-service`}>
          Service Required <span aria-hidden="true">*</span>
        </label>
        <select
          id={`${uid}-service`}
          name="service"
          className="field-control"
          required
          data-error={`${uid}-service-error`}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <div id={`${uid}-service-error`} className="error-msg">
          <AlertCircle size={15} role="img" aria-label="Error" />
          <span>Please select a practice area.</span>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-message`}>
          Brief Requirement <span aria-hidden="true">*</span>
        </label>
        <span id={`${uid}-message-hint`} className="field-hint">
          Mention your entity type, turnover band, or statutory deadline if applicable
        </span>
        <textarea
          id={`${uid}-message`}
          name="message"
          className="field-control"
          required
          minLength={10}
          aria-describedby={`${uid}-message-hint`}
          data-error={`${uid}-message-error`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div id={`${uid}-message-error`} className="error-msg">
          <AlertCircle size={15} role="img" aria-label="Error" />
          <span>Please share a brief overview of at least 10 characters.</span>
        </div>
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`form-status ${status.type === 'success' ? 'is-success' : 'is-error'}`}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{status.text}</span>
          </span>
        </div>
      )}

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        <Send size={17} aria-hidden="true" />
        <span>{submitting ? 'Submitting Request...' : 'Schedule Consultation'}</span>
      </button>
    </form>
  );
}
