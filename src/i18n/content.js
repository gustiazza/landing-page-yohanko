// Seluruh teks halaman, dua bahasa. Edit di sini untuk mengubah copy.

const img = (name) => `/images/services/${name}.webp`;

export const content = {
  id: {
    ui: {
      menu: "Menu",
      close: "Tutup",
      language: "Bahasa",
      skip: "Lewati ke konten",
      contactUs: "Hubungi kami",
      whatsappFloat: "Chat WhatsApp",
    },
    nav: [
      { id: "about", label: "Tentang" },
      { id: "services", label: "Layanan" },
      { id: "process", label: "Cara kerja" },
      { id: "clients", label: "Klien" },
      { id: "legality", label: "Legalitas" },
      { id: "contact", label: "Kontak" },
    ],
    hero: {
      title: "Fabrikasi, piping, dan konstruksi industri dalam satu mitra",
      lead: "Tangki stainless, platform besi, conveyor, piping, konstruksi baja dan beton. Dikerjakan sesuai order oleh tim di Cibinong, Bogor.",
      cta1: "Minta penawaran",
      cta2: "Lihat layanan",
      ctaMessage:
        "Halo PT Yohanko Inti Teknika, saya ingin meminta penawaran. Kebutuhan saya: ",
      facts: [
        "Sesuai order, tepat sasaran",
        "Kualitas dan keamanan lebih dulu",
        "Metode kerja yang terus diperbarui",
      ],
      caption: "Platform dan lantai besi",
      imageAlt: "Platform dan lantai besi di area produksi",
    },
    about: {
      title: "Perusahaan teknik yang mengerjakan banyak jenis pekerjaan",
      body: [
        "PT Yohanko Inti Teknika berbasis di Cibinong, Kabupaten Bogor. Kami membuat dan memasang konstruksi untuk developer, kontraktor, dan pabrik.",
        "Selain mengerjakan pesanan, kami memberi masukan teknis supaya hasilnya cocok dengan kebutuhan di lapangan.",
      ],
      visionTitle: "Visi",
      vision:
        "Menjadi perusahaan multifungsi terbaik yang memberikan pelayanan maksimal terhadap seluruh pekerjaan.",
      missionTitle: "Misi",
      mission: [
        "Mengerjakan sesuai order dan tepat sasaran.",
        "Memberi masukan dan insight sebagai bahan pertimbangan untuk mencapai produk maksimal.",
        "Mendahulukan kualitas agar setiap produk aman dan nyaman digunakan.",
        "Berinovasi dalam metode pekerjaan.",
      ],
    },
    services: {
      title: "Layanan",
      intro: "Enam jenis pekerjaan. Pilih salah satu untuk melihat contohnya.",
      ask: "Tanyakan layanan ini",
      askMessage: (name) =>
        `Halo PT Yohanko Inti Teknika, saya ingin bertanya tentang layanan ${name}.`,
      items: [
        {
          id: "tank",
          title: "Tangki stainless",
          desc: "Tangki stainless steel, termasuk model dengan pengaduk, dibuat sesuai kapasitas dan ukuran pesanan.",
          img: img("tangki-stainless-collage"),
          alt: "Tangki stainless dengan pengaduk, tampak luar dan dalam",
        },
        {
          id: "platform",
          title: "Platform dan lantai besi",
          desc: "Platform, lantai, dan pijakan besi untuk area produksi dan gudang, dibuat sesuai denah dan beban kerja.",
          img: img("platform-besi"),
          alt: "Platform dan lantai besi di dalam pabrik",
        },
        {
          id: "conveyor",
          title: "Conveyor belt",
          desc: "Jalur conveyor untuk memindahkan barang antar titik produksi atau pengemasan, disesuaikan dengan layout lokasi.",
          img: img("conveyor-belt"),
          alt: "Jalur conveyor belt yang membawa kardus",
        },
        {
          id: "piping",
          title: "Perancangan piping",
          desc: "Perancangan jalur pipa untuk proses industri, termasuk penataan pompa dan sambungannya.",
          img: img("piping"),
          alt: "Jalur pipa biru dengan pompa di area industri",
        },
        {
          id: "steel",
          title: "Konstruksi baja",
          desc: "Struktur baja untuk bangunan pabrik, gudang, dan fasilitas pendukung.",
          img: img("konstruksi-baja"),
          alt: "Rangka baja bangunan yang sedang dikerjakan",
        },
        {
          id: "concrete",
          title: "Konstruksi beton",
          desc: "Pekerjaan beton bertulang untuk pondasi, lantai, dan struktur bangunan.",
          img: img("konstruksi-beton"),
          alt: "Pekerja memasang tulangan beton di lokasi proyek",
        },
      ],
    },
    process: {
      title: "Cara kerja",
      intro: "Lima langkah dari kebutuhan sampai pekerjaan selesai.",
      steps: [
        { title: "Konsultasi", desc: "Anda menyampaikan kebutuhan, kami memberi masukan teknis." },
        { title: "Survei dan desain", desc: "Ukuran, gambar kerja, dan material disepakati bersama." },
        { title: "Fabrikasi", desc: "Pekerjaan dibuat sesuai order dengan pemeriksaan kualitas." },
        { title: "Pemasangan", desc: "Hasil dipasang di lokasi Anda." },
        { title: "Serah terima", desc: "Pekerjaan diperiksa bersama sebelum diserahkan." },
      ],
    },
    clients: {
      title: "Klien kami",
      intro: "Perusahaan dan proyek yang pernah memakai jasa kami.",
    },
    legality: {
      title: "Usaha terdaftar resmi",
      body: "PT Yohanko Inti Teknika memiliki Nomor Induk Berusaha (NIB) yang diterbitkan melalui sistem OSS. Anda dapat memeriksanya di oss.go.id.",
      plate: {
        company: "Pelaku usaha",
        nib: "NIB",
        status: "Status penanaman modal",
        statusValue: "PMDN",
        issued: "Diterbitkan",
        address: "Alamat",
      },
    },
    contact: {
      title: "Ceritakan kebutuhan Anda",
      body: "Kirim ukuran, gambar kerja, atau foto lokasi lewat WhatsApp atau email. Kami akan menghubungi balik dengan masukan dan penawaran.",
      whatsapp: "Chat WhatsApp",
      whatsappMessage:
        "Halo PT Yohanko Inti Teknika, saya ingin berdiskusi tentang pekerjaan: ",
      email: "Kirim email",
      emailSubject: "Permintaan penawaran",
      address: "Alamat",
      map: "Buka di Google Maps",
    },
    footer: {
      tagline: "Fabrikasi, piping, dan konstruksi industri.",
      rights: "Hak cipta dilindungi.",
    },
  },

  en: {
    ui: {
      menu: "Menu",
      close: "Close",
      language: "Language",
      skip: "Skip to content",
      contactUs: "Contact us",
      whatsappFloat: "Chat on WhatsApp",
    },
    nav: [
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "process", label: "How we work" },
      { id: "clients", label: "Clients" },
      { id: "legality", label: "Legal" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      title: "Fabrication, piping, and industrial construction with one partner",
      lead: "Stainless steel tanks, steel platforms, conveyors, piping, steel and concrete construction. Built to order by our team in Cibinong, Bogor.",
      cta1: "Request a quote",
      cta2: "See services",
      ctaMessage:
        "Hello PT Yohanko Inti Teknika, I would like to request a quote. My requirement: ",
      facts: [
        "Built to order, on target",
        "Quality and safety come first",
        "Work methods that keep improving",
      ],
      caption: "Steel platform and flooring",
      imageAlt: "Steel platform and flooring inside a production area",
    },
    about: {
      title: "An engineering company that handles many kinds of work",
      body: [
        "PT Yohanko Inti Teknika is based in Cibinong, Bogor Regency. We build and install structures for developers, contractors, and factories.",
        "Besides building to order, we give technical input so the result fits what is needed on site.",
      ],
      visionTitle: "Vision",
      vision:
        "To be the best multifunction company, giving maximum service on every job.",
      missionTitle: "Mission",
      mission: [
        "Deliver work that matches the order and hits the target.",
        "Offer input and insight so clients can reach the best possible product.",
        "Put quality first so every product is safe and comfortable to use.",
        "Innovate in how we work.",
      ],
    },
    services: {
      title: "Services",
      intro: "Six kinds of work. Pick one to see an example.",
      ask: "Ask about this service",
      askMessage: (name) =>
        `Hello PT Yohanko Inti Teknika, I would like to ask about your ${name} service.`,
      items: [
        {
          id: "tank",
          title: "Stainless steel tanks",
          desc: "Stainless steel tanks, including agitator models, made to the capacity and size you order.",
          img: img("tangki-stainless-collage"),
          alt: "Stainless steel tank with agitator, outside and inside views",
        },
        {
          id: "platform",
          title: "Steel platforms and flooring",
          desc: "Steel platforms, flooring, and walkways for production areas and warehouses, built to your layout and load.",
          img: img("platform-besi"),
          alt: "Steel platform and flooring inside a factory",
        },
        {
          id: "conveyor",
          title: "Conveyor belts",
          desc: "Conveyor lines that move goods between production or packing points, fitted to the site layout.",
          img: img("conveyor-belt"),
          alt: "Conveyor line carrying cardboard boxes",
        },
        {
          id: "piping",
          title: "Piping design",
          desc: "Piping layouts for industrial processes, including the arrangement of pumps and connections.",
          img: img("piping"),
          alt: "Blue pipework with a pump in an industrial area",
        },
        {
          id: "steel",
          title: "Steel construction",
          desc: "Steel structures for factory buildings, warehouses, and supporting facilities.",
          img: img("konstruksi-baja"),
          alt: "Steel building frame under construction",
        },
        {
          id: "concrete",
          title: "Concrete construction",
          desc: "Reinforced concrete work for foundations, floors, and building structures.",
          img: img("konstruksi-beton"),
          alt: "Workers placing reinforcement bars at a project site",
        },
      ],
    },
    process: {
      title: "How we work",
      intro: "Five steps from your requirement to finished work.",
      steps: [
        { title: "Consultation", desc: "You share the requirement, we give technical input." },
        { title: "Survey and design", desc: "Dimensions, drawings, and materials are agreed together." },
        { title: "Fabrication", desc: "The work is built to order with quality checks." },
        { title: "Installation", desc: "The result is installed at your site." },
        { title: "Handover", desc: "We inspect the work with you before handing it over." },
      ],
    },
    clients: {
      title: "Our clients",
      intro: "Companies and projects that have used our services.",
    },
    legality: {
      title: "A registered business",
      body: "PT Yohanko Inti Teknika holds a Business Identification Number (NIB) issued through the OSS system. You can verify it at oss.go.id.",
      plate: {
        company: "Business entity",
        nib: "NIB",
        status: "Investment status",
        statusValue: "PMDN (domestic investment)",
        issued: "Issued",
        address: "Address",
      },
    },
    contact: {
      title: "Tell us what you need",
      body: "Send dimensions, drawings, or site photos by WhatsApp or email. We will get back to you with input and a quote.",
      whatsapp: "Chat on WhatsApp",
      whatsappMessage:
        "Hello PT Yohanko Inti Teknika, I would like to discuss a job: ",
      email: "Send an email",
      emailSubject: "Quote request",
      address: "Address",
      map: "Open in Google Maps",
    },
    footer: {
      tagline: "Fabrication, piping, and industrial construction.",
      rights: "All rights reserved.",
    },
  },
};
