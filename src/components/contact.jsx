import { Mail, MapPin, MessageCircle } from "lucide-react";
import { useLang } from "../i18n/useLang";
import { company, mailLink, waLink } from "../config";
import DownloadLink from "./downloadlink";

function Contact() {
  const { t } = useLang();
  const c = t.contact;

  return (
    <section id="contact" className="bg-navy py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{c.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">{c.body}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(c.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-weld px-6 py-3.5 font-semibold text-navy transition-colors hover:bg-weld-dark"
            >
              <MessageCircle size={20} aria-hidden="true" />
              {c.whatsapp}
            </a>
            <a
              href={mailLink(c.emailSubject)}
              className="inline-flex items-center gap-2 border-2 border-white/50 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              <Mail size={20} aria-hidden="true" />
              {c.email}
            </a>
          </div>

          <p className="mt-6">
            <DownloadLink className="text-white/90 hover:text-weld">{c.download}</DownloadLink>
          </p>
        </div>

        <dl className="space-y-7 lg:col-span-6 lg:pl-10">
          <div className="flex gap-4">
            <MessageCircle className="mt-1 shrink-0 text-weld" size={22} aria-hidden="true" />
            <div>
              <dt className="text-sm font-semibold text-white/60">WhatsApp</dt>
              <dd className="mt-1 text-lg tabular-nums">{company.whatsappDisplay}</dd>
            </div>
          </div>
          <div className="flex gap-4">
            <Mail className="mt-1 shrink-0 text-weld" size={22} aria-hidden="true" />
            <div>
              <dt className="text-sm font-semibold text-white/60">Email</dt>
              <dd className="mt-1 break-all text-lg">{company.email}</dd>
            </div>
          </div>
          <div className="flex gap-4">
            <MapPin className="mt-1 shrink-0 text-weld" size={22} aria-hidden="true" />
            <div>
              <dt className="text-sm font-semibold text-white/60">{c.address}</dt>
              <dd className="mt-1 text-lg leading-relaxed">{company.address}</dd>
              <dd className="mt-2">
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-weld underline underline-offset-4 hover:text-white"
                >
                  {c.map}
                </a>
              </dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 lg:px-8">
        <iframe
          title={c.mapTitle}
          src={company.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full border-0 bg-white/10 sm:h-96"
        />
      </div>
    </section>
  );
}

export default Contact;
