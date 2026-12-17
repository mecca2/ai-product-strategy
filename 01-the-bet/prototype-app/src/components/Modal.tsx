import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./ui";

/** Centered dialog. Escape or a click outside closes it; focus starts on Done and returns when it closes. */
export function Modal({ eyebrow, title, children, actions, onClose }: { eyebrow: string; title: string; children: ReactNode; actions?: ReactNode; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); before?.focus(); };
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-8 backdrop-blur-[3px]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()} className="animate-pop flex max-h-full w-[720px] flex-col overflow-hidden rounded-[22px] bg-canvas shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)]">
        <div className="flex items-start justify-between gap-6 border-b border-hairline bg-white px-7 py-5">
          <div>
            <p className="text-gradient text-[13px] font-semibold">{eyebrow}</p>
            <h3 id="modal-title" className="mt-1 text-[24px] font-semibold tracking-[-0.025em] text-ink">{title}</h3>
          </div>
          <div className="flex shrink-0 gap-2">{actions}<Button ref={closeRef} variant="secondary" onClick={onClose}>Done</Button></div>
        </div>
        <div className="overflow-y-auto px-7 py-6">{children}</div>
      </div>
    </div>
  );
}
