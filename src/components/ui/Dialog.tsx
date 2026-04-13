import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

export function Dialog({ open, onClose, children, className }: { open: boolean; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div ref={ref} className={cn("relative z-10 w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl animate-scale-in", className)}>
        <button type="button" onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors" aria-label="Close">
          <XIcon className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
export function DialogTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("text-xl font-semibold text-white mb-2", className)}>{children}</h2>;
}
export function DialogDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm text-slate-400 mb-6", className)}>{children}</p>;
}
