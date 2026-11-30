import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import ConsultationForm from './consultationform';

/**
 * Native modal <dialog> for booking a consultation from anywhere on the page.
 */
export default function ConsultationDialog({ isOpen, selectedService, onClose }) {
  const dialogRef = useRef(null);
  const firstInputRef = useRef(null);
  const titleId = useId();
  const formHeadingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      firstInputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Pointer-position light-dismiss fallback for browsers without native closedby="any"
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
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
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
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <div>
            <h1 id={titleId} className="dialog-title">
              Book a Partner Consultation
            </h1>
            <p id={formHeadingId} className="field-hint">
              Confidential advisory call with Dipak Jadhav &amp; Associates.
            </p>
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close consultation dialog"
            onClick={() => dialogRef.current?.close('cancel')}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <ConsultationForm
          defaultService={selectedService}
          headingId={formHeadingId}
          firstInputRef={firstInputRef}
        />
      </div>
    </dialog>
  );
}
