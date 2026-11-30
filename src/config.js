// Satu tempat untuk data kontak dan identitas perusahaan.
// Ganti nilai di sini, seluruh halaman ikut berubah.

export const company = {
  name: "PT Yohanko Inti Teknika",
  shortName: "Yohanko Inti Teknika",
  // Format internasional tanpa tanda + (untuk tautan wa.me)
  whatsapp: "6289516794593",
  whatsappDisplay: "0895 1679 4593",
  // Email sementara. Ganti ke info@yohankointiteknika.com setelah domain aktif.
  email: "rizkygusti93@gmail.com",
  address:
    "Jl. Roda Pembangunan RT 07/RW 08 No. 196, Kel. Nanggewer, Kec. Cibinong, Kab. Bogor 16912",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "PT Yohanko Inti Teknika, Jl. Roda Pembangunan, Nanggewer, Cibinong, Bogor"
    ),
  nib: "1209240119897",
  profile: {
    file: "/files/Company-Profile-Yohanko.pdf",
    downloadName: "Company-Profile-PT-Yohanko-Inti-Teknika.pdf",
  },
  // Peta tanpa API key. Jika pin kurang tepat, ganti query dengan koordinat, mis. "-6.4xxxx,106.8xxxx".
  mapEmbedUrl:
    "https://www.google.com/maps?output=embed&q=" +
    encodeURIComponent("Jl. Roda Pembangunan, Nanggewer, Cibinong, Kab. Bogor 16912"),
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
