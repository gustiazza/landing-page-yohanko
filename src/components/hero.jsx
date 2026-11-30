import { useLang } from "../i18n/useLang";
import { waLink } from "../config";

function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="grid-paper absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-12 lg:gap-6 lg:px-8">
        <div className="lg:col-span-6 lg:pr-6">
          <h1
            className="display hero-in text-navy"
            style={{ fontSize: "clamp(2.2rem, 4.9vw, 4.2rem)" }}
          >
            {h.title}
          </h1>
          <p
            className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "0.1s" }}
          >
            {h.lead}
          </p>

          <div
            className="hero-in mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "0.2s" }}
          >
            <a
              href={waLink(h.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-weld px-6 py-3.5 font-semibold text-navy transition-colors hover:bg-weld-dark"
            >
              {h.cta1}
            </a>
            <a
              href="#services"
              className="border-2 border-navy px-6 py-3 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {h.cta2}
            </a>
          </div>

          <ul
            className="hero-in mt-12 grid gap-4 sm:grid-cols-3"
            style={{ animationDelay: "0.3s" }}
          >
            {h.facts.map((f) => (
              <li key={f} className="border-t-[3px] border-brand pt-3 text-[0.95rem] font-medium leading-snug text-ink">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative lg:col-span-6">
          <div className="hero-photo cut-left aspect-[5/4] w-full overflow-hidden bg-mist lg:aspect-[4/4.1]">
            <img
              src="/images/services/platform-besi.webp"
              alt={h.imageAlt}
              width="1000"
              height="636"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="parallelogram absolute -bottom-3 left-0 h-14 w-44 bg-weld lg:-left-6"
          />
          <figcaption className="absolute bottom-0 right-0 bg-navy px-5 py-2.5 text-sm font-medium text-white">
            {h.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Hero;
