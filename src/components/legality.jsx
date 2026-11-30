import { useLang } from "../i18n/useLang";
import { company } from "../config";

function Legality() {
  const { t, lang } = useLang();
  const l = t.legality;

  const rows = [
    [l.plate.company, company.name],
    [l.plate.status, l.plate.statusValue],
    [l.plate.issued, company.nibIssued[lang]],
    [l.plate.address, company.address],
  ];

  return (
    <section id="legality" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="heading text-3xl text-navy sm:text-4xl">{l.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{l.body}</p>
        </div>

        {/* Pelat nama, meniru papan nama kantor pada company profile */}
        <div className="lg:col-span-7">
          <div className="border-2 border-navy bg-white p-6 sm:p-9">
            <div className="flex items-center gap-4">
              <img
                src="/images/brand/logo-mark.png"
                alt=""
                width="56"
                height="50"
                className="h-12 w-auto"
              />
              <p className="heading text-xl text-brand sm:text-2xl">{company.name}</p>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-muted">{l.plate.nib}</span>
              <span className="bg-navy px-4 py-2 text-xl font-bold tabular-nums tracking-wide text-white sm:text-2xl">
                {company.nib}
              </span>
            </p>

            <dl className="mt-6 divide-y divide-line border-t border-line">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Legality;
