import { useEffect, useRef, useState } from "react";

// Mengembalikan [ref, seen]. `seen` menjadi true sekali saat elemen masuk layar.
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  // Tanpa IntersectionObserver, langsung tampilkan agar konten tidak tersembunyi
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, seen];
}
