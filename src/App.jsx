import React from "react";
import { motion } from "framer-motion";
import {
  MapPinned,
  QrCode,
  BookOpenCheck,
  ShieldCheck,
  Phone,
  Mail,
  FileText,
  HardDrive,
  ChevronRight,
  Mountain,
  Radio,
  Users,
  GraduationCap,
  Briefcase,
  FlaskConical,
  Camera,
  Microscope,
} from "lucide-react";

const palette = {
  navy: "#0A2D63",
  navy2: "#103E7A",
  teal: "#0FA8B5",
  cyan: "#39C5D5",
  dark: "#082147",
};

// Simpan semua file gambar di folder public/images/
const assets = {
  fajrulProfile: "/images/foto-profil-fajrul-hani.jpg",
  magnetik: "/images/foto-magnetik.jpg",
  logo: "/images/logo-lab-gens.png",
  qr: "/images/qr-template-surat.png",
  flyer: "/images/flyer-template-surat.png",
  akademik: "/images/foto-lapangan-kuliah-tamu-asing.jpeg",
  gpr: "/images/foto-lapangan-gpr.jpeg",
  paleotsunami: "/images/foto-lapangan-paleotsunami.jpeg",
  seismik: "/images/foto-lapangan-seismik-refraksi.jpeg",
  magnetotellurik: "/images/foto-lapangan-magnetotellurik.jpeg",
  geolistrik1: "/images/foto-lapangan-geolistrik-1.jpeg",
  geolistrik2: "/images/foto-lapangan-geolistrik-2.jpeg",
  singkapan: "/images/foto-lapangan-singkapan-patahan.jpeg",
  praktikumWorkshop: "/images/foto-praktikum-dan-workshop.jpeg",
  tanggungJawabAkademik: "/images/foto-tanggung-jawab-akademik.jpeg",
  instrumentasiAkuisisi: "/images/foto-instrumentasi-dan-akuisisi-data.jpeg",
};

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Profil", href: "#profil" },
  { label: "Struktur", href: "#struktur" },
  { label: "Akademik", href: "#akademik" },
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Peminjaman Alat", href: "#peminjaman" },
  { label: "Kontak", href: "#kontak" },
];

const structuralTeam = [
  { role: "Koordinator Program Studi", name: "Ir. Zul Fadhli, S.Si., M.Sc., IPM." },
  { role: "Kepala Laboratorium", name: "Ir. Zakia Masrurah, S.T., M.T." },
  { role: "Teknisi Laboratorium", name: "Fajrul Hani, S.T." },
];

const labAssistants = [
  "M. Fadil Ramadhan",
  "Nadya Salsabila",
  "Hanum Lestari Putri",
  "Muhammad Thifal Faris",
];

const seismicAssistants = [
  "Ardi Ardana Dwi Pramana",
  "Mustawan Iqbal AS",
  "Safatunnayla",
  "Revia Melliza",
  "Muhammad Maula Rafi",
  "Yuna Melisa",
];

const courseGroups = [
  { semester: "Semester IV · Genap", courses: ["Praktikum Metode Seismik"] },
  {
    semester: "Semester V · Ganjil",
    courses: [
      "Praktikum Metode Gaya Berat dan Magnetik",
      "Praktikum Metode Geolistrik dan Elektromagnetik",
    ],
  },
  { semester: "Semester VII · Ganjil", courses: ["Workshop Geofisika"] },
];

const serviceCards = [
  {
    title: "Praktikum dan Workshop",
    desc: "Dukungan akademik untuk praktikum metode geofisika, workshop, pelatihan, dan kegiatan pembelajaran berbasis laboratorium maupun lapangan.",
    icon: <GraduationCap className="h-6 w-6" />,
    image: assets.praktikumWorkshop,
  },
  {
    title: "Instrumentasi dan Akuisisi Data",
    desc: "Layanan instrumentasi mencakup pengoperasian alat, pendampingan akuisisi data, serta dukungan teknis untuk kegiatan lapangan, penelitian, dan pembelajaran geofisika.",
    icon: <Microscope className="h-6 w-6" />,
    image: assets.instrumentasiAkuisisi,
  },
  {
    title: "Penelitian, Pengabdian, dan Proyek",
    desc: "Layanan dukungan teknis dan penggunaan alat untuk dosen, mahasiswa, serta instansi luar dalam riset, pengabdian, dan proyek lapangan.",
    icon: <Briefcase className="h-6 w-6" />,
    image: assets.geolistrik2,
  },
];

const facilityCards = [
  {
    title: "Template Surat Peminjaman",
    text: "Unduh template surat berdasarkan kategori peminjam dan kebutuhan kegiatan laboratorium.",
    icon: <QrCode className="h-5 w-5" />,
  },
  {
    title: "Checklist Paket Alat",
    text: "Akses checklist peminjaman untuk paket seismik, geolistrik, dan alat pendukung lapangan.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Layanan Praktikum",
    text: "Mendukung praktikum metode geofisika, workshop, dan kegiatan akademik berbasis laboratorium dan lapangan.",
    icon: <BookOpenCheck className="h-5 w-5" />,
  },
  {
    title: "Dukungan Akuisisi Data",
    text: "Pendampingan teknis untuk tugas akhir mahasiswa, penelitian dosen, pengabdian, dan proyek instansi luar.",
    icon: <HardDrive className="h-5 w-5" />,
  },
];

const steps = [
  "Pilih template surat dan checklist alat sesuai kategori kegiatan.",
  "Lengkapi identitas peminjam, tujuan penggunaan, dan kebutuhan alat.",
  "Ajukan ke laboratorium untuk verifikasi administrasi dan teknis.",
  "Lakukan pengambilan dan pengembalian alat sesuai jadwal yang disetujui.",
];

const sopBorrowing = [
  "Peminjam melampirkan surat peminjaman alat.",
  "Peminjam melampirkan daftar alat yang akan dipinjam.",
  "Alat dikeluarkan oleh laboran atas izin Kepala Laboratorium.",
  "Peminjam mengisi buku peminjaman alat.",
  "Laboran harus dilibatkan dalam proses penggunaan alat.",
  "Peminjam wajib menjaga alat sesuai petunjuk pemakaian; kerusakan akibat kelalaian dan kehilangan menjadi tanggung jawab peminjam.",
  "Alat dikembalikan dalam kondisi baik dan bersih.",
  "Alat dicek kembali bersama saat pengembalian.",
  "Peminjam mengisi keterangan pengembalian alat di buku peminjaman.",
];

const researcherLinks = [
  { label: "Email", value: "fajrul.hani@usk.ac.id", href: "mailto:fajrul.hani@usk.ac.id" },
  { label: "SINTA", value: "6971462", href: "https://sinta.kemdikbud.go.id/authors/profile/6971462" },
  { label: "Scopus", value: "60418615300", href: "https://www.scopus.com/authid/detail.uri?authorId=60418615300" },
  { label: "Web of Science", value: "Author Record", href: "https://www.webofscience.com/wos/author/record/OGP-7760-2025" },
  { label: "ORCID", value: "0009-0000-1222-2864", href: "https://orcid.org/0009-0000-1222-2864" },
  { label: "ResearchGate", value: "Fajrul Hani", href: "https://www.researchgate.net/profile/Fajrul-Hani-3?ev=hdr_xprf" },
  { label: "Google Scholar", value: "hrnFT0gAAAAJ", href: "https://scholar.google.com/citations?user=hrnFT0gAAAAJ&hl=en" },
];

const galleryItems = [
  { title: "Praktikum dan Kuliah Tamu Lapangan", image: assets.akademik },
  { title: "Akuisisi GPR", image: assets.gpr },
  { title: "Kegiatan Paleotsunami", image: assets.paleotsunami },
  { title: "Seismik Refraksi", image: assets.seismik },
  { title: "Magnetotellurik", image: assets.magnetotellurik },
  { title: "Geolistrik Lapangan", image: assets.geolistrik1 },
  { title: "Geolistrik untuk Proyek", image: assets.geolistrik2 },
  { title: "Singkapan dan Observasi Struktur", image: assets.singkapan },
  { title: "Konferensi Internasional", image: "/images/foto-konferensi-internasional.jpeg" },
];

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-700">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{desc}</p>
    </div>
  );
}

function ImgCard({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`h-full w-full object-cover ${className}`}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

export default function WebsiteLabGENS() {
  return (
    <div className="min-h-screen scroll-smooth bg-white text-slate-800">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-2xl bg-white shadow-lg">
              <ImgCard src={assets.logo} alt="Logo Laboratorium GENS" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">GENS LAB</p>
              <p className="text-sm text-white/80">Laboratorium Geofisika Eksplorasi dan Near Surface</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/80 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <section id="beranda" className="relative overflow-hidden bg-slate-950 pt-28 text-white">
        <div
          className="absolute inset-0 opacity-95"
          style={{
            background: `radial-gradient(circle at top left, ${palette.navy2} 0%, ${palette.dark} 40%, #020617 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:42px_42px] opacity-10" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                <Mountain className="h-4 w-4" />
                Program Studi Teknik Geofisika · Universitas Syiah Kuala
              </div>
              <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">
                Website Resmi
                <span className="block bg-gradient-to-r from-cyan-300 via-white to-teal-300 bg-clip-text text-transparent">
                  Laboratorium Geofisika Eksplorasi dan Near Surface
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                Laboratorium GENS mendukung praktikum, workshop, peminjaman alat, dan kegiatan akuisisi data untuk tugas akhir mahasiswa, penelitian, pengabdian, proyek dosen, serta kebutuhan instansi luar.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#layanan" className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.02]" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                  Lihat Layanan <ChevronRight className="h-4 w-4" />
                </a>
                <a href="#peminjaman" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">
                  Akses Template Surat
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ["Akademik", "Praktikum metode seismik, geolistrik, elektromagnetik, gaya berat, magnetik, dan workshop geofisika"],
                  ["Teknis", "Dukungan alat dan pendampingan akuisisi data lapangan"],
                  ["Administrasi", "Template surat, checklist alat, dan alur peminjaman"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <p className="text-sm font-semibold text-cyan-300">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-5 text-slate-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-700">Quick Access</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">Peminjaman dan Dokumen</h3>
                  </div>
                  <div className="rounded-2xl px-3 py-2 text-xs font-bold text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                    Admin Lab
                  </div>
                </div>

                <div className="mt-5 rounded-[1.5rem] border-2 border-dashed border-cyan-200 bg-slate-50 p-5">
                  <div className="mb-4 rounded-2xl px-4 py-3 text-center text-base font-semibold text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.navy2})` }}>
                    Scan QR untuk akses folder template
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-white shadow-inner">
                    <ImgCard src={assets.qr} alt="QR template surat Laboratorium GENS" />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    "Template surat peminjam",
                    "Checklist paket seismik dan geolistrik",
                    "Checklist alat pendukung lapangan",
                  ].map((item, i) => (
                    <div key={item} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                        {i + 1}
                      </div>
                      <p className="text-sm font-medium text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="profil" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-cyan-50 p-8 shadow-sm">
            <SectionTitle
              eyebrow="Profil Singkat"
              title="Laboratorium untuk praktikum, riset, pengabdian, dan dukungan teknis lapangan"
              desc="Laboratorium GENS berfungsi sebagai infrastruktur akademik dan teknis yang menopang pembelajaran, workshop, peminjaman instrumen, dan kegiatan akuisisi data geofisika untuk kebutuhan internal maupun eksternal."
            />
            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <ImgCard src={assets.seismik} alt="Kegiatan lapangan seismik refraksi Laboratorium GENS" className="max-h-[360px]" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {facilityCards.map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="struktur" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionTitle
            eyebrow="Struktur Laboratorium"
            title="Struktur pengelola dan tim pendukung Laboratorium GENS"
            desc="Laboratorium tidak berjalan sebagai entitas anonim. Operasionalnya dijalankan oleh struktur yang jelas dan tim pendukung yang aktif di kegiatan akademik maupun lapangan."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {structuralTeam.map((person) => (
              <div key={person.role} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                  <Users className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">{person.role}</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{person.name}</h3>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                  <FlaskConical className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Asisten Laboratorium</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {labAssistants.map((name) => (
                  <div key={name} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                    {name}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                  <Radio className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Asisten Praktikum Seismik Refraksi</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {seismicAssistants.map((name) => (
                  <div key={name} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="profil-teknisi" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionTitle
            eyebrow="Profil Teknisi Laboratorium"
            title="Fajrul Hani, S.T."
            desc="Sebagai Teknisi Laboratorium GENS, Fajrul Hani mendukung operasional laboratorium, peminjaman alat, kegiatan praktikum, akuisisi data lapangan, serta kerja teknis pada penelitian, pengabdian, proyek dosen, dan layanan untuk instansi luar. Selain fungsi teknis, profil ini juga menampilkan jejak riset publik yang dapat diakses untuk melihat rekam akademik dan publikasi secara lebih terbuka."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className="bg-slate-50 p-4">
                <img
                  src={assets.fajrulProfile}
                  alt="Foto profil Fajrul Hani"
                  className="w-full rounded-[1.5rem] object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-cyan-50 p-7 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Peran Utama</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "Teknisi Laboratorium GENS",
                    "Dukungan praktikum dan workshop",
                    "Pendampingan akuisisi data lapangan",
                    "Pengelolaan alat dan layanan peminjaman",
                    "Dukungan riset, pengabdian, dan proyek",
                    "Koordinasi teknis untuk pengguna internal dan eksternal",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Jejak Riset dan Profil Akademik</h3>
                </div>
                <div className="grid gap-3">
                  {researcherLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-cyan-300 hover:bg-cyan-50"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">{item.label}</span>
                      <span className="mt-1 text-sm font-medium text-slate-800">{item.value}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="akademik" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionTitle
            eyebrow="Tanggung Jawab Akademik"
            title="Mata kuliah dan kegiatan akademik yang didukung laboratorium"
            desc="Laboratorium GENS mendukung pelaksanaan mata kuliah praktikum dan workshop geofisika melalui pembelajaran berbasis laboratorium, kelas, dan lapangan. Kegiatan akademik ini dirancang untuk memperkuat pemahaman metode, keterampilan teknis, dan pengalaman kerja lapangan mahasiswa."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-sm">
              <ImgCard src={assets.tanggungJawabAkademik} alt="Kegiatan tanggung jawab akademik Laboratorium GENS" className="max-h-[440px]" />
            </div>
            <div className="grid gap-6 lg:grid-cols-1">
              {courseGroups.map((group) => (
                <div key={group.semester} className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-cyan-50 p-7 shadow-sm">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-cyan-700">{group.semester}</p>
                  </div>
                  <div className="space-y-3">
                    {group.courses.map((course) => (
                      <div key={course} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium leading-6 text-slate-700">
                        {course}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Peran Operasional</p>
                <h3 className="mt-3 text-2xl font-bold text-slate-900">Dukungan lapangan untuk tugas akhir, penelitian, pengabdian, proyek, dan instansi luar</h3>
              </div>
              <p className="text-sm leading-8 text-slate-600">
                Selain mendukung praktikum, Laboratorium GENS juga bertugas dalam proses pengambilan data untuk tugas akhir mahasiswa, penelitian dosen, pengabdian kepada masyarakat, proyek dosen, serta kegiatan teknis yang melibatkan instansi luar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="layanan" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionTitle
            eyebrow="Layanan Utama"
            title="Layanan laboratorium yang langsung terlihat fungsi teknisnya"
            desc="Layanan Laboratorium GENS meliputi dukungan praktikum, pengoperasian instrumen, akuisisi data lapangan, serta pendampingan teknis untuk penelitian, pengabdian, dan proyek. Setiap layanan didukung oleh pengalaman lapangan dan penggunaan alat yang relevan dengan kebutuhan akademik maupun profesional."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {serviceCards.map((card) => (
              <div key={card.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="h-56 overflow-hidden">
                  <ImgCard src={card.image} alt={card.title} />
                </div>
                <div className="p-7">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Seismik Refraksi", image: assets.seismik },
              { title: "Geolistrik", image: assets.geolistrik1 },
              { title: "Magnetik", image: assets.magnetik },
            ].map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                <div className="h-64 overflow-hidden">
                  <ImgCard src={item.image} alt={item.title} />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeri" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionTitle
            eyebrow="Galeri Kegiatan"
            title="Dokumentasi lapangan dan aktivitas Laboratorium GENS"
            desc="Galeri ini menampilkan dokumentasi kegiatan akademik, operasional lapangan, penggunaan instrumen, serta keterlibatan Laboratorium GENS dalam penelitian dan proyek. Dokumentasi ini menggambarkan aktivitas laboratorium secara nyata di kelas maupun di lapangan."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {galleryItems.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="h-72 overflow-hidden bg-slate-100">
                  <ImgCard src={item.image} alt={item.title} />
                </div>
                <div className="flex items-center gap-3 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                    <Camera className="h-4 w-4" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="peminjaman" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <SectionTitle
              eyebrow="Akses Peminjaman"
              title="Alur peminjaman alat yang tegas dan mudah dipahami"
              desc="Bagian ini menghubungkan dokumen, QR akses template, dan SOP peminjaman agar pengguna tidak perlu mencari informasi secara terpisah."
            />
            <div className="mt-8 space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                    {index + 1}
                  </div>
                  <p className="pt-1 text-sm leading-7 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl">
            <div className="h-full bg-slate-50 p-4 flex items-center justify-center">
              <ImgCard src={assets.qr} alt="QR akses template surat peminjaman" className="rounded-[1.5rem] max-h-[720px] object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section id="sop" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <SectionTitle
                eyebrow="SOP & Tata Kelola"
                title="SOP peminjaman alat Laboratorium GENS sudah tersedia dan menjadi acuan layanan"
                desc="SOP ini menjelaskan alur administratif dan teknis peminjaman alat, mulai dari pengajuan surat, pelibatan laboran, penggunaan alat, hingga proses pemeriksaan dan pengembalian. Dengan adanya SOP yang jelas, peminjaman alat menjadi lebih tertib, akuntabel, dan mudah dipahami oleh mahasiswa, dosen, maupun pengguna dari instansi luar."
              />
              <div className="grid gap-4">
                {sopBorrowing.map((item, index) => (
                  <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: `linear-gradient(135deg, ${palette.navy}, ${palette.teal})` }}>
                      {index + 1}
                    </div>
                    <p className="pt-1 font-medium leading-7">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontak" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <SectionTitle
              eyebrow="Kontak"
              title="Kontak dan identitas layanan laboratorium"
              desc="Informasi kontak berikut dapat digunakan untuk komunikasi terkait peminjaman alat, layanan laboratorium, kegiatan akademik, serta koordinasi teknis yang berhubungan dengan operasional Laboratorium GENS."
            />
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-8 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-400/15 p-3 text-cyan-300">
                <MapPinned className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Info Administratif</p>
                <h3 className="mt-1 text-2xl font-bold">Kontak Laboratorium</h3>
              </div>
            </div>

            <div className="mt-8 space-y-5 text-sm leading-7 text-slate-200">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white">Alamat</p>
                <p className="mt-1">Program Studi Teknik Geofisika, Departemen Teknik Kebumian, Fakultas Teknik, Universitas Syiah Kuala</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 font-semibold text-white"><Phone className="h-4 w-4" /> Telepon</div>
                  <p className="mt-2 text-slate-300">+62876676028</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 font-semibold text-white"><Mail className="h-4 w-4" /> Email</div>
                  <p className="mt-2 text-slate-300">laboratorium.gens@gmail.com</p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                Hubungi Admin Laboratorium <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 overflow-hidden rounded-2xl bg-white">
                <ImgCard src={assets.logo} alt="Logo Laboratorium GENS" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">GENS Laboratory</p>
                <h3 className="mt-2 text-2xl font-bold">Laboratorium Geofisika Eksplorasi dan Near Surface</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                  Program Studi Teknik Geofisika • Departemen Teknik Kebumian • Fakultas Teknik • Universitas Syiah Kuala
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10">
                Template Surat
              </a>
              <a href="#" className="rounded-2xl px-4 py-3 text-sm font-semibold text-white transition" style={{ background: `linear-gradient(135deg, ${palette.teal}, ${palette.navy})` }}>
                Hubungi Admin
              </a>
            </div>
          </div>
          <div className="pt-6 text-sm text-slate-400">© 2026 Laboratorium Geofisika Eksplorasi dan Near Surface, Universitas Syiah Kuala.</div>
        </div>
      </footer>
    </div>
  );
}