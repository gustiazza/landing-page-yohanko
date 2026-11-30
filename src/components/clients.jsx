import { useLang } from "../i18n/useLang";

// width/height = ukuran asli berkas, mencegah halaman bergeser saat gambar dimuat
const clients = [
  { name: "Langit Inti Persada", src: "/images/clients/langit.webp", w: 80, h: 96, cls: "h-16" },
  { name: "Vila Kebun Raya Cibinong Estate", src: "/images/clients/vila-kebun-raya.webp", w: 815, h: 156, cls: "h-9" },
  { name: "Capsugel", src: "/images/clients/capsugel.webp", w: 428, h: 105, cls: "h-9" },
  { name: "Wika Beton", src: "/images/clients/wika-beton.webp", w: 303, h: 91, cls: "h-10" },
  { name: "PT Nindya Karya", src: "/images/clients/nindya-karya.webp", w: 659, h: 316, cls: "h-14" },
];

function Clients() {
  const { t } = useLang();
  const c = t.clients;

  return (
    <section id="clients" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="heading text-3xl text-navy sm:text-4xl">{c.title}</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">{c.intro}</p>

        <ul className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((cl) => (
            <li key={cl.name} className="flex h-28 items-center justify-center bg-white px-6">
              <img
                src={cl.src}
                alt={cl.name}
                width={cl.w}
                height={cl.h}
                loading="lazy"
                decoding="async"
                className={`${cl.cls} w-auto max-w-full object-contain`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Clients;
