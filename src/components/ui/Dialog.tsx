"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
};

/**
 * Modal acessível baseado no <dialog> nativo: prende o foco,
 * fecha com Esc, clique fora e devolve o foco ao elemento de origem.
 */
export function Dialog({ open, onClose, labelledBy, children, className = "" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm open:animate-rise ${className}`}
    >
      <div className="relative max-h-[92dvh] overflow-y-auto border border-line bg-ink-800">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center bg-ink/80 text-white transition-colors hover:text-brand"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
        {children}
      </div>
    </dialog>
  );
}
