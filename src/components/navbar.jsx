import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../i18n/useLang";
import { company, waLink } from "../config";

function useActiveSection(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return active;
}

function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.ui.language}
      className="flex overflow-hidden rounded-sm border border-line text-sm font-semibold"
    >
      {["id", "en"].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1.5 uppercase transition-colors ${
            lang === l ? "bg-navy text-white" : "bg-white text-muted hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ids = t.nav.map((n) => n.id);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:px-3 focus:py-2"
      >
        {t.ui.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label={company.name}>
          <img
            src="/images/brand/logo-mark.png"
            alt=""
            width="36"
            height="32"
            className="h-8 w-auto"
          />
          <span className="heading text-[0.95rem] leading-tight text-navy sm:text-base">
            <span className="block text-[0.7rem] font-semibold tracking-normal text-muted">
              PT
            </span>
            Yohanko Inti Teknika
          </span>
        </a>

        <nav aria-label="Utama" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {t.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative py-2 text-[0.95rem] font-medium transition-colors ${
                    active === item.id ? "text-brand" : "text-ink hover:text-brand"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[3px] bg-weld transition-transform origin-left ${
                      active === item.id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <a
            href={waLink(t.contact.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-weld px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-weld-dark xl:inline-block"
          >
            {t.ui.contactUs}
          </a>
          <button
            type="button"
            className="p-2 text-navy lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.close : t.ui.menu}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Utama" className="border-t border-line bg-white lg:hidden">
          <ul className="mx-auto max-w-7xl px-5 py-2">
            {t.nav.map((item) => (
              <li key={item.id} className="border-b border-line last:border-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-base font-medium text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a
                href={waLink(t.contact.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-weld px-4 py-3 text-center font-semibold text-navy"
              >
                {t.ui.contactUs}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
