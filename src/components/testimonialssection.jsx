import { MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '../data/consultancyData';

/**
 * Dark-slate testimonials section matching the reference "Client Voices" band.
 */
export default function TestimonialsSection() {
  return (
    <section
      className="testimonials-band bg-financial-lines-dark"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="section-heading-center">
          <div className="section-pill pill-dark-emerald">
            <MessageSquareQuote size={14} aria-hidden="true" />
            <span>Client Voices</span>
          </div>
          <h2 id="testimonials-heading">Trusted by Prominent Enterprises &amp; MSMEs</h2>
        </div>

        <ul className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <li key={item.author} className="testimonial-card">
              <blockquote className="testimonial-quote" style={{ margin: 0 }}>
                “{item.quote}”
              </blockquote>
              <div>
                <div className="testimonial-author">{item.author}</div>
                <div className="testimonial-role">{item.role}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
