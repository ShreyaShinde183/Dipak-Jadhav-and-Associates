import { useEffect, useState } from 'react';
import Navbar from './navbar';

/**
 * Sticky site header combining skip link and crisp white navigation bar.
 */
export default function Header({ onBookConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <a href="#main-heading" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <Navbar onBookConsultation={onBookConsultation} />
    </header>
  );
}
