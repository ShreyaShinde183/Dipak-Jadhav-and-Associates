import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { FIRM_INFO } from '../data/consultancyData';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#industries', label: 'Industries' },
  { href: '#tax-tools', label: 'Tax Tools' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Primary navigation bar with framed CA emblem, blue-to-emerald CTA button, and
 * accessible native <dialog> scroll-snap drawer for mobile viewports.
 */
export default function Navbar({ onBookConsultation }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    let onScrollFallback;
    if (typeof CSS === 'undefined' || !CSS.supports('animation-timeline: scroll()')) {
      onScrollFallback = () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      };
      scroller.addEventListener('scroll', onScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (onScrollFallback) {
        scroller.removeEventListener('scroll', onScrollFallback);
      }
    };
  }, []);

  const openDrawer = async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();
    setDrawerOpen(true);

    if (typeof CSS === 'undefined' || !CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawer.close();
      setDrawerOpen(false);
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  };

  const handleDrawerClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      closeDrawer();
    }
  };

  const handleDrawerCancel = (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    } else {
      setDrawerOpen(false);
    }
  };

  const handleMobileConsult = () => {
    const drawer = drawerRef.current;
    if (drawer?.open) {
      drawer.close();
      setDrawerOpen(false);
    }
    onBookConsultation();
  };

  return (
    <div className="container navbar-inner">
      <a href="#home" className="brand-link">
        <span className="brand-emblem" aria-hidden="true">
          <span>
            <span className="brand-emblem-mark">CA</span>
            <span className="brand-emblem-sub">INDIA</span>
          </span>
        </span>
        <span className="brand-divider" aria-hidden="true" />
        <span className="brand-text">
          <span className="brand-title">{FIRM_INFO.name}</span>
          <span className="brand-subtitle">{FIRM_INFO.tagline}</span>
        </span>
      </a>

      <div className="nav-desktop">
        <nav aria-label="Primary">
          <ul className="nav-links">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.href}>
                <a
                  className={`nav-link${idx === 0 ? ' is-active' : ''}`}
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="btn btn-accent-nav"
          onClick={() => onBookConsultation()}
        >
          <CalendarCheck size={15} aria-hidden="true" />
          <span>Book Consultation</span>
        </button>
      </div>

      <button
        type="button"
        className="nav-menu-btn"
        aria-label="Toggle navigation menu"
        aria-expanded={drawerOpen}
        aria-controls="mobile-nav-drawer"
        onClick={openDrawer}
      >
        <Menu size={20} aria-hidden="true" />
        <span>Menu</span>
      </button>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="Drawer"
        aria-label="Navigation drawer"
        onClick={handleDrawerClick}
        onCancel={handleDrawerCancel}
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav ref={sheetRef} className="Drawer-sheet" aria-label="Mobile">
            <div className="drawer-header">
              <span className="brand-title">{FIRM_INFO.name}</span>
              <button
                type="button"
                className="drawer-close-btn"
                aria-label="Close menu"
                autoFocus
                onClick={closeDrawer}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <ul className="drawer-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    className="drawer-nav-link"
                    href={item.href}
                    onClick={() => {
                      drawerRef.current?.close();
                      setDrawerOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn btn-accent-cta"
              onClick={handleMobileConsult}
            >
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Book Consultation</span>
            </button>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
