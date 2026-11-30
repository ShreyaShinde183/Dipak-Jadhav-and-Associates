import { useEffect, useId, useRef } from 'react';
import { Calendar, X } from 'lucide-react';
import { TAX_CALENDAR_ITEMS } from '../data/consultancyData';

/**
 * Native modal <dialog> displaying key Indian statutory compliance due dates.
 */
export default function TaxCalendarDialog({ isOpen, onClose, onBookConsultation }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="consult-dialog"
      closedby="any"
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <div>
            <h1 id={titleId} className="dialog-title">
              Statutory Tax Due Date Calendar
            </h1>
            <p className="field-hint">
              Key recurring GST, TDS, Income Tax &amp; MCA compliance milestones.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            aria-label="Close tax calendar"
            onClick={() => dialogRef.current?.close('close')}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <ul className="calendar-list">
          {TAX_CALENDAR_ITEMS.map((item) => (
            <li key={item.compliance} className="calendar-item">
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1d4ed8', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Calendar size={13} aria-hidden="true" />
                  <span>{item.due}</span>
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#0f172a' }}>
                  {item.compliance}
                </div>
              </div>
              <span className="service-cat-badge">{item.category}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="btn btn-accent-cta"
          onClick={() => {
            dialogRef.current?.close('consult');
            onBookConsultation('Comprehensive GST Compliance & Advisory');
          }}
        >
          Set Up Automated Monthly Compliance Reminders
        </button>
      </div>
    </dialog>
  );
}
