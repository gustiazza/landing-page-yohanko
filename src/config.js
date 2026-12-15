// Satu tempat untuk data kontak dan identitas perusahaan.
// Ganti nilai di sini, seluruh halaman ikut berubah.

export const company = {
  name: "PT Yohanko Inti Teknika",
  shortName: "Yohanko Inti Teknika",
  // Format internasional tanpa tanda + (untuk tautan wa.me)
  whatsapp: "628973342421",
  whatsappDisplay: "0897 3342 421",
  email: "yohankointiteknika@gmail.com",
  address:
    "Jl. Roda Pembangunan RT 07/RW 08 No. 196, Kel. Nanggewer, Kec. Cibinong, Kab. Bogor 16912",
  mapsUrl: "https://maps.app.goo.gl/tTk1zr14APzzvNWo6",
  nib: "1209240119897",
  profile: {
    file: "/files/Company-Profile-Yohanko.pdf",
    downloadName: "Company-Profile-PT-Yohanko-Inti-Teknika.pdf",
  },
  // Peta tanpa API key, memakai koordinat kantor (6°30'45.8"S 106°49'34.9"E).
  mapEmbedUrl: "https://www.google.com/maps?output=embed&q=-6.512722,106.826361&z=17",
  nibIssued: { id: "12 September 2024", en: "12 September 2024" },
};

export function waLink(message) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${company.whatsapp}${text}`;
}

export function mailLink(subject, body) {
  const q = [];
  if (subject) q.push(`subject=${encodeURIComponent(subject)}`);
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${company.email}${q.length ? "?" + q.join("&") : ""}`;
}