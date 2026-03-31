"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop — glassmorphism overlay per design spec */}
      <div
        className="absolute inset-0 bg-on-surface/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel — surface-container-lowest card on the overlay */}
      <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl modal-shadow overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header — tonal shift (surface-container-low), no border */}
        <div className="flex items-center justify-between px-8 py-6 bg-surface-container-low">
          <h3
            className="text-headline-sm text-on-surface"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full hover:bg-surface-container text-on-surface/40 hover:text-on-surface transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
