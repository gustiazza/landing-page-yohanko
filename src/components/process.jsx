import { useLang } from "../i18n/useLang";
import { useInView } from "../hooks/useInView";

function Process() {
  const { t } = useLang();
  const p = t.process;
  const [ref, seen] = useInView(0.25);

  return (
    <section id="process" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="heading text-3xl text-navy sm:text-4xl">{p.title}</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">{p.intro}</p>

        {/* Langkah muncul berurutan satu kali saat bagian ini terlihat */}
        <ol ref={ref} className="mt-12 grid gap-8 lg:grid-cols-5">
          {p.steps.map((s, i) => (
            <li
              key={s.title}
              style={{ "--i": i }}
              className={`step ${seen ? "is-in" : ""} relative pl-16 before:absolute before:-bottom-8 before:left-5 before:top-11 before:w-0.5 before:bg-line last:before:hidden lg:pl-0 lg:pt-16 lg:before:hidden lg:after:absolute lg:after:-right-8 lg:after:left-12 lg:after:top-5 lg:after:h-0.5 lg:after:bg-line last:lg:after:hidden`}
            >
              <span className="heading absolute left-0 top-0 flex h-11 w-11 items-center justify-center border-b-4 border-weld bg-navy text-lg text-white">
                {i + 1}
              </span>
              <h3 className="heading text-xl text-navy">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
        <figure className="mt-14 border border-line bg-white">
          <img
            src={p.design.src}
            alt={p.design.alt}
            width="1600"
            height="628"
            loading="lazy"
            decoding="async"
            className="mx-auto w-full max-w-4xl"
          />
          <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">
            {p.design.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Process;
