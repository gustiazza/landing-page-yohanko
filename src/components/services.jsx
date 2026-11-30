import { useState } from "react";
import { useLang } from "../i18n/useLang";
import { waLink } from "../config";

function Panel({ item, ask, message }) {
  const isCollage = item.id === "tank";
  return (
    <div key={item.id} className="swap-in">
      <div className="aspect-[4/3] w-full overflow-hidden bg-white panel-photo lg:aspect-[16/10]">
        <img
          src={item.img}
          alt={item.alt}
          loading="lazy"
          className={`h-full w-full ${isCollage ? "object-contain" : "object-cover"}`}
        />
      </div>
      <div className="mt-5">
        <h3 className="heading text-2xl text-navy">{item.title}</h3>
        <p className="mt-2 max-w-prose leading-relaxed text-muted">{item.desc}</p>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block bg-weld px-5 py-3 font-semibold text-navy transition-colors hover:bg-weld-dark"
        >
          {ask}
        </a>
      </div>
    </div>
  );
}

function Services() {
  const { t } = useLang();
  const s = t.services;
  const [active, setActive] = useState(0);
  const item = s.items[active];

  return (
    <section id="services" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="heading text-3xl text-navy sm:text-4xl">{s.title}</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">{s.intro}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <ul className="lg:col-span-5">
            {s.items.map((it, i) => {
              const on = i === active;
              return (
                <li key={it.id} className="mb-2">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className={`flex w-full items-center justify-between border-l-4 px-5 py-4 text-left transition-colors ${
                      on
                        ? "border-weld bg-navy text-white"
                        : "border-transparent bg-white text-ink hover:border-brand"
                    }`}
                  >
                    <span className="heading text-lg">{it.title}</span>
                    <span
                      aria-hidden="true"
                      className={`ml-4 text-2xl leading-none ${on ? "text-weld" : "text-brand"}`}
                    >
                      {on ? "–" : "+"}
                    </span>
                  </button>
                  {on && (
                    <div className="mt-3 mb-6 lg:hidden">
                      <Panel item={it} ask={s.ask} message={s.askMessage(it.title)} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden self-start lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <Panel item={item} ask={s.ask} message={s.askMessage(item.title)} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
