import { useId, useMemo, useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';

function parseRupees(val) {
  const cleaned = String(val).replace(/[^\d]/g, '');
  return cleaned ? Number(cleaned) : 0;
}

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

function computeOldRegimeTax(taxable) {
  if (taxable <= 500000) return 0; // Section 87A rebate
  let tax = 0;
  if (taxable > 1000000) {
    tax += (taxable - 1000000) * 0.3 + 112500;
  } else if (taxable > 500000) {
    tax += (taxable - 500000) * 0.2 + 12500;
  } else if (taxable > 250000) {
    tax += (taxable - 250000) * 0.05;
  }
  return tax * 1.04; // 4% Health & Education Cess
}

function computeNewRegimeTax(taxable) {
  // FY 2025-26 Sec 115BAC slabs (up to ₹12L covered by Sec 87A rebate for resident individuals)
  if (taxable <= 1200000) return 0;
  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable <= prev) break;
    const chunk = Math.min(taxable, limit) - prev;
    tax += chunk * rate;
    prev = limit;
  }
  return tax * 1.04; // 4% Health & Education Cess
}

/**
 * Interactive Direct Tax Old vs New Regime (Section 115BAC) comparator tool.
 */
export default function TaxCalculator({ onBookConsultation }) {
  const uid = useId();
  const [salary, setSalary] = useState('1450000');
  const [otherIncome, setOtherIncome] = useState('50000');
  const [deduction80C, setDeduction80C] = useState('150000');
  const [deduction80D, setDeduction80D] = useState('25000');
  const [hraOrHomeLoan, setHraOrHomeLoan] = useState('120000');

  const result = useMemo(() => {
    const grossSalary = parseRupees(salary);
    const other = parseRupees(otherIncome);
    const grossTotal = grossSalary + other;

    const stdOld = grossSalary > 0 ? Math.min(50000, grossSalary) : 0;
    const stdNew = grossSalary > 0 ? Math.min(75000, grossSalary) : 0;

    const cap80C = Math.min(150000, parseRupees(deduction80C));
    const cap80D = Math.min(100000, parseRupees(deduction80D));
    const hra = parseRupees(hraOrHomeLoan);

    const oldTaxable = Math.max(0, grossTotal - stdOld - cap80C - cap80D - hra);
    const newTaxable = Math.max(0, grossTotal - stdNew);

    const oldTax = computeOldRegimeTax(oldTaxable);
    const newTax = computeNewRegimeTax(newTaxable);
    const diff = Math.abs(oldTax - newTax);
    const recommended = newTax <= oldTax ? 'New Tax Regime' : 'Old Tax Regime';

    return {
      grossTotal,
      oldTaxable,
      newTaxable,
      oldTax,
      newTax,
      diff,
      recommended,
    };
  }, [salary, otherIncome, deduction80C, deduction80D, hraOrHomeLoan]);

  return (
    <section
      id="tax-tools"
      className="section section-slate"
      aria-labelledby="tax-calc-heading"
    >
      <div className="container">
        <div className="section-heading-center">
          <div className="section-pill pill-blue">
            <Calculator size={14} aria-hidden="true" />
            <span>Interactive Decision Tools</span>
          </div>
          <h2 id="tax-calc-heading">Direct Tax Regimes Calculator (FY 2025-26)</h2>
          <p className="section-lead">
            Instantly compute and compare your estimated income tax liability under the Old Tax
            Regime vs. New Tax Regime (Section 115BAC).
          </p>
        </div>

        <div className="calc-card">
          <div className="calc-top">
            <div>
              <span className="service-cat-badge">AY 2026-27 / FY 2025-26</span>
              <h3 style={{ fontSize: '1.3rem', marginBlockStart: '0.5rem' }}>
                Income Tax Old vs New Regime Comparator
              </h3>
              <p className="field-hint" style={{ marginBlockStart: '0.25rem' }}>
                Includes standard deductions (₹75,000 New / ₹50,000 Old), Section 87A rebates, and
                4% Cess.
              </p>
            </div>

            <div className="calc-recommendation" aria-live="polite">
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569' }}>
                Recommended for You:
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#047857' }}>
                {result.recommended}
              </div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#047857' }}>
                {result.diff === 0
                  ? 'Equal tax liability'
                  : `Saves ${formatINR(result.diff)} in Tax`}
              </div>
            </div>
          </div>

          <div className="calc-body">
            <div style={{ display: 'grid', gap: '1rem' }}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#1d4ed8' }}>
                1. Income &amp; Deduction Inputs (₹)
              </h4>

              <div className="calc-inputs-grid">
                <div className="field">
                  <label className="field-label" htmlFor={`${uid}-sal`}>
                    Annual Gross Salary / Income
                  </label>
                  <input
                    id={`${uid}-sal`}
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`${uid}-other`}>
                    Other Income (Interest / Rental)
                  </label>
                  <input
                    id={`${uid}-other`}
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={otherIncome}
                    onChange={(e) => setOtherIncome(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`${uid}-80c`}>
                    Section 80C (Max ₹1.5L)
                  </label>
                  <input
                    id={`${uid}-80c`}
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={deduction80C}
                    onChange={(e) => setDeduction80C(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`${uid}-80d`}>
                    Section 80D Health Insurance
                  </label>
                  <input
                    id={`${uid}-80d`}
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={deduction80D}
                    onChange={(e) => setDeduction80D(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`${uid}-hra`}>
                    HRA / Home Loan Interest
                  </label>
                  <input
                    id={`${uid}-hra`}
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={hraOrHomeLoan}
                    onChange={(e) => setHraOrHomeLoan(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="calc-results">
              <div
                className={`regime-box${
                  result.recommended === 'New Tax Regime' ? ' is-best' : ''
                }`}
              >
                <div className="regime-row">
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    New Tax Regime (115BAC)
                  </span>
                  {result.recommended === 'New Tax Regime' && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 700, color: '#047857' }}>
                      <CheckCircle2 size={14} aria-hidden="true" /> Optimal
                    </span>
                  )}
                </div>
                <div className="regime-amount">{formatINR(result.newTax)}</div>
                <div className="field-hint">
                  Taxable Income: {formatINR(result.newTaxable)}
                </div>
              </div>

              <div
                className={`regime-box${
                  result.recommended === 'Old Tax Regime' ? ' is-best' : ''
                }`}
              >
                <div className="regime-row">
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Old Tax Regime</span>
                  {result.recommended === 'Old Tax Regime' && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 700, color: '#047857' }}>
                      <CheckCircle2 size={14} aria-hidden="true" /> Optimal
                    </span>
                  )}
                </div>
                <div className="regime-amount">{formatINR(result.oldTax)}</div>
                <div className="field-hint">
                  Taxable Income: {formatINR(result.oldTaxable)}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary-navy"
                onClick={() => onBookConsultation('Income Tax & Direct Taxation Advisory')}
              >
                Plan Tax Optimization With Our CA
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
