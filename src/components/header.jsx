import { useEffect, useState } from 'react';
import TopBar from './topbar';
import Navbar from './navbar';

/**
 * Sticky site header combining skip link, dark top utility bar, and crisp white navbar.
 */
export default function Header({ onBookConsultation, onOpenCalendar }) {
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
      <TopBar onOpenCalendar={onOpenCalendar} />
      <Navbar onBookConsultation={onBookConsultation} />
    </header>
  );
}
