import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Lightbox memakai elemen <dialog> bawaan browser:
// fokus terkunci di dalam dialog dan tombol Esc menutupnya.
function Lightbox({ items, index, onClose, onNav, labels }) {
  const ref = useRef(null);
  const isOpen = index !== null;
  const item = isOpen ? items[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") onNav(-1);
    if (e.key === "ArrowRight") onNav(1);
  };

  const iconBtn =
    "flex h-11 w-11 items-center justify-center bg-white text-navy transition-colors hover:bg-weld";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={item ? item.alt : labels.title}
      className="m-auto w-[min(94vw,1100px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy/90"
    >
      {item && (
        <figure className="relative flex flex-col items-center">
          <div className="relative flex w-full items-center justify-center">
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              decoding="async"
              style={{ minWidth: "min(100%, 560px)" }}
              className="swap-in max-h-[72svh] w-auto max-w-full bg-white object-contain"
            />
          </div>

          <figcaption className="mt-3 flex w-full items-center justify-between gap-4 text-white">
            <span className="text-base">{item.alt}</span>
            <span className="shrink-0 text-sm tabular-nums text-white/70">
              {labels.counter(index + 1, items.length)}
            </span>
          </figcaption>

          <div className="absolute right-0 top-0 -translate-y-14">
            <button type="button" onClick={onClose} className={iconBtn} aria-label={labels.close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNav(-1)}
                className={`${iconBtn} absolute left-2 top-[36%] sm:-left-6`}
                aria-label={labels.prev}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNav(1)}
                className={`${iconBtn} absolute right-2 top-[36%] sm:-right-6`}
                aria-label={labels.next}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          )}
        </figure>
      )}
    </dialog>
  );
}

export default Lightbox;
