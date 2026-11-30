import { Workflow } from 'lucide-react';
import { ENGAGEMENT_STEPS } from '../data/consultancyData';

/**
 * 4-Step Professional Engagement Workflow section matching the reference layout.
 */
export default function WorkflowSection() {
  return (
    <section
      className="section section-white bg-financial-lines"
      aria-labelledby="workflow-heading"
    >
      <div className="container">
        <div className="section-heading-center">
          <div className="section-pill pill-emerald">
            <Workflow size={14} aria-hidden="true" />
            <span>Seamless Onboarding</span>
          </div>
          <h2 id="workflow-heading">Our 4-Step Professional Engagement Workflow</h2>
          <p className="section-lead">
            Transparent, accountable, and structured from the initial diagnostic review to ongoing
            compliance filings.
          </p>
        </div>

        <ol className="workflow-grid">
          {ENGAGEMENT_STEPS.map((step) => (
            <li key={step.step} className="workflow-card">
              <span className="workflow-num" aria-hidden="true">
                {step.step}
              </span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
