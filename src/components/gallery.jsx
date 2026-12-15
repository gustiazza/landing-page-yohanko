import { useState } from "react";
import { useLang } from "../i18n/useLang";
import Lightbox from "./lightbox";

function Gallery() {
  const { t } = useLang();
  const g = t.gallery;
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);

  const catLabel = (id) =>
    t.services.items.find((s) => s.id === id)?.title ?? g.categories?.[id] ?? id;
  const cats = [...new Set(g.items.map((i) => i.cat))];
  const shown = filter === "all" ? g.items : g.items.filter((i) => i.cat === filter);

  const choose = (c) => {
    setFilter(c);
    setOpen(null);
  };
  const nav = (d) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length));

  const chip = (on) =>
    `px-4 py-2 text-sm font-semibold transition-colors ${
      on ? "bg-navy text-white" : "bg-mist text-ink hover:bg-line"
    }`;

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="heading text-3xl text-navy sm:text-4xl">{g.title}</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">{g.intro}</p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={g.title}>
          <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")} className={chip(filter === "all")}>
            {g.all} ({g.items.length})
          </button>
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => choose(c)}
              className={chip(filter === c)}
            >
              {catLabel(c)} ({g.items.filter((i) => i.cat === c).length})
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((it, i) => (
            <li key={it.src}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${g.open}: ${it.alt}`}
                className="block aspect-4/3 w-full overflow-hidden border-b-4 border-transparent bg-mist transition-colors hover:border-weld focus-visible:border-weld"
              >
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: it.pos }}
                  className={`h-full w-full ${it.fit === "contain" ? "bg-white object-contain" : "object-cover"}`}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        items={shown}
        index={open}
        onClose={() => setOpen(null)}
        onNav={nav}
        labels={g}
      />
    </section>
  );
}

export default Gallery;
