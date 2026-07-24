"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

export function Modal({ open, onClose, children, title }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-auto z-[100] w-full max-w-2xl bg-paper-100 p-0 rounded-lg paper-shadow backdrop:bg-primary/40 backdrop:backdrop-blur-sm open:animate-fade-in-up"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="p-8 md:p-12">
        {title && (
          <h2 className="text-headline-sm text-primary mb-6 pb-2 border-b border-ink-300/30">
            {title}
          </h2>
        )}
        {children}
      </div>
    </dialog>
  );
}
