import React, { useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    if (!modal) return;

    // Focus close button when modal opens
    closeButtonRef.current?.focus();

    // Get all focusable elements
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    // Handle tab key to trap focus
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    modal.addEventListener('keydown', handleTab);
    return () => modal.removeEventListener('keydown', handleTab);
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-modal-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" aria-hidden="true" />

      {/* Modal Content */}
      <div
        ref={modalRef}
        className="relative bg-game-bg rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-modal-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-game-bg border-b border-grid-bg/20 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2
            id="modal-title"
            className="text-2xl font-bold text-text-dark uppercase tracking-wide"
          >
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-btn text-text-light hover:bg-primary-btn-hover transition-all duration-200 hover:shadow-lg transform hover:scale-110 active:scale-95"
            aria-label="Close modal"
          >
            <span className="text-xl font-bold" aria-hidden="true">
              ✕
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">{children}</div>

        {/* Footer - Close button for mobile */}
        <div className="sticky bottom-0 bg-game-bg border-t border-grid-bg/20 px-6 py-4 sm:hidden rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-primary-btn text-text-light rounded-full font-bold text-sm uppercase tracking-wide hover:bg-primary-btn-hover transition-all duration-200 shadow-button hover:shadow-lg"
            aria-label="Close help modal"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
