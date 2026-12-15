import { useLang } from "../i18n/useLang";
import DownloadLink from "./downloadlink";

function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="heading text-3xl text-navy sm:text-4xl">{a.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {a.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6">
            <DownloadLink className="text-brand hover:text-brand-dark">{a.download}</DownloadLink>
          </p>
          <figure className="mt-8">
            <img
              src={a.image.src}
              alt={a.image.alt}
              width="1400"
              height="1038"
              loading="lazy"
              decoding="async"
              className="aspect-4/3 w-full border-b-4 border-weld object-cover"
            />
            <figcaption className="mt-2 text-sm text-muted">{a.image.caption}</figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <div className="relative bg-navy p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="parallelogram absolute -top-3 right-8 h-6 w-24 bg-weld"
            />
            <h3 className="text-lg font-semibold text-weld">{a.visionTitle}</h3>
            <p className="heading mt-3 text-2xl leading-snug sm:text-[1.7rem]">
              {a.vision}
            </p>
          </div>

          <h3 className="heading mt-10 text-2xl text-navy">{a.missionTitle}</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {a.mission.map((m) => (
              <li
                key={m}
                className="border-t border-line pt-4 leading-relaxed text-ink"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
