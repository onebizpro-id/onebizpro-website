import Link from "next/link";
import Image from "next/image";
import { CircleCheck, CircleX, Eye, KeyRound, MessageCircle, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import type { JUDUL } from "@/lib/go";
import { AMAN, BANDING, BIAYA_KREDIT, FAQ, FORMATS, GO, GO_PAKET, KELEBIHAN, KREDIT, MONEY_FEATURES, ORDER_FEATURES, PAKAI, PLATFORMS, PRODUK_DIGITAL, PRICING_FEATURES, STEPS, TEMPLATE_NAMA, TEMPLATE_TAMPIL, VIDEO_JENIS, VIDEO_TAMPIL, perHari, JUMLAH_VIDEO, JUMLAH_TEMPLATE } from "@/lib/go";
import { Klip } from "./go-klip";
import { GoCta } from "./go-cta";
import { GhostButton, LogoGo, Phone, PrimaryButton, SectionHead } from "./go-ui";

/** Tujuan tombol "Coba / Mulai Go Content": langsung ke halaman produk Go Content di Lynk.id. */
const buyHref = GO_PAKET.content.url;
/** Tombol tanya dulu lewat WhatsApp, untuk pengunjung yang masih ragu sebelum membayar. */
const waHref = waLink(GO.waPesan);

function TanyaWa({ location, className = "" }: { location: string; className?: string }) {
  return (
    <GoCta href={waHref} location={location} className={`inline-flex items-center gap-2 font-bold text-[#0f8a6b] underline underline-offset-4 hover:text-[#0b6b53] ${className}`}>
      <MessageCircle aria-hidden className="h-5 w-5 shrink-0" />
      Masih ragu? Tanya dulu lewat WA
    </GoCta>
  );
}

export function GoNav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#172d48] bg-[#fbf6ea]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/go" aria-label="OneBizPro Go">
          <LogoGo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-[#4f607a] md:flex" aria-label="Menu Go">
          <a href="#video" className="hover:text-[#172d48]">Video</a>
          <a href="#template" className="hover:text-[#172d48]">Template</a>
          <a href="#akses" className="hover:text-[#172d48]">Paket</a>
          <a href="#faq" className="hover:text-[#172d48]">FAQ</a>
        </nav>
        <GoCta href="#akses" location="nav" className="go-btn go-btn-sm shrink-0 whitespace-nowrap">
          <span className="sm:hidden">Harga</span>
          <span className="hidden sm:inline">Lihat harga</span>
        </GoCta>
      </div>
    </header>
  );
}

export function GoHero({ judul }: { judul: (typeof JUDUL)[keyof typeof JUDUL] }) {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="go-hand text-2xl text-[#2563eb]">Kamu = CEO + admin + desainer + sales</p>
          <h1 className="mt-2 text-[2.5rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4rem]">
            {judul.atas} <span className="go-mark">{judul.sorot}</span>
          </h1>
          <p className="mt-5 text-xl font-bold">{judul.sub}</p>
          <p className="mt-3 max-w-lg text-lg text-[#4f607a]">
            Mulai <b className="text-[#172d48]">{GO_PAKET.content.price}</b> buat 30 hari. Sehari cuma <span className="go-mark font-bold text-[#172d48]">sekitar {perHari(GO_PAKET.content.price)}</span>, semua dari HP.
          </p>
          <p className="mt-5 text-[15px] font-semibold">Pas buat jualan:</p>
          <ul className="mt-2 flex max-w-lg flex-wrap gap-2">
            {PRODUK_DIGITAL.map((p) => <li key={p} className="rounded-full border-2 border-[#172d48] bg-[#fff1a8] px-3 py-1 text-sm font-semibold">{p}</li>)}
          </ul>
          <p className="mt-4 text-[15px] font-semibold">Hasilnya bisa langsung dipakai di:</p>
          <ul className="mt-2 flex max-w-lg flex-wrap gap-2">
            {PLATFORMS.map((p) => <li key={p} className="rounded-full border-2 border-[#172d48] bg-white px-3 py-1 text-sm font-semibold">{p}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-4">
            <PrimaryButton href="#akses" location="hero-primary" className="!h-14 !px-8 !text-lg">Lihat harga paket</PrimaryButton>
            <GhostButton href="#video" location="hero-secondary" className="!h-14 !text-lg">Intip hasilnya</GhostButton>
          </div>
          <ul className="mt-6 grid max-w-lg grid-cols-3 gap-3">
            {[[JUMLAH_VIDEO, "jenis video"], [JUMLAH_TEMPLATE, "template gambar"], [String(PLATFORMS.length), "sosmed"]].map(([n, l]) => (
              <li key={l} className="go-card bg-white px-3 py-2 text-center">
                <p className="go-display text-3xl font-extrabold text-[#2563eb]">{n}</p>
                <p className="text-sm font-semibold leading-tight">{l}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] text-[#4f607a]">Cukup buka di browser HP. Kode aktivasi dikirim ke WA atau emailmu {GO.aktivasi} setelah bayar.</p>
          <TanyaWa location="hero-wa" className="mt-3 text-[15px]" />
        </div>

        <div className="relative mx-auto h-[470px] w-full max-w-[440px] sm:h-[540px]">
          <div className="go-ngambang absolute left-0 top-28 w-[38%]" style={{ transform: "rotate(-7deg)" }}>
            <Image src="/go/galeri/tpd-18.jpg" alt="Contoh template Penuh foto" width={432} height={540} priority className="block h-auto w-full rounded-lg border-2 border-[#172d48] shadow-[5px_5px_0_#172d48]" />
          </div>
          <div className="go-ngambang-2 absolute bottom-24 right-0 w-[38%]" style={{ transform: "rotate(6deg)" }}>
            <Image src="/go/galeri/tpd-07.jpg" alt="Contoh template Neon" width={432} height={540} priority className="block h-auto w-full rounded-lg border-2 border-[#172d48] shadow-[5px_5px_0_#172d48]" />
          </div>
          <div className="go-phone absolute left-1/2 top-0 z-10 w-[56%] -translate-x-1/2">
            <div><Klip nama="etalase" label="Etalase produk" className="!rounded-none !border-0" /></div>
          </div>
          <div className="absolute bottom-0 left-0 z-20 w-[50%]">
            <div className="go-note bg-[#fff1a8]" style={{ transform: "rotate(-3deg)" }}>
              <p className="go-note-text">semua ini dibikin dari HP, sama satu orang.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const TOPI = [
  { t: "Bikin konten", c: "#fff1a8", r: -2, tag: "Go Content", ada: true },
  { t: "Catat penjualan dan tagihan", c: "#d6e4ff", r: 1.5, tag: "Go Order", ada: true },
  { t: "Catat pengeluaran, lihat cuan", c: "#cfeee0", r: -1, tag: "Go Money", ada: true },
  { t: "Follow-up calon pembeli", c: "#ffd9d2", r: 2, tag: "Go Order", ada: true },
] as const;

export function GoTopi() {
  return (
    <section id="topi" className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="mau punya bisnis sendiri?" title="Satu orang, banyak topi." sub="Pagi jadi admin, siang jadi desainer, malam jadi tukang posting. Go Content, Go Order, dan Go Money mengambil topi-topi itu satu per satu." />
      <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {TOPI.map((n) => (
          <li
            key={n.t}
            className={`go-note ${n.ada ? "ring-2 ring-[#172d48]" : "opacity-80"}`}
            style={{ background: n.c, transform: `rotate(${n.r}deg)` }}
          >
            <p className="go-note-text">{n.t}</p>
            <span className={`go-stamp ${n.ada ? "text-[#2563eb]" : "text-[#4f607a]"}`}>{n.tag}</span>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-xl text-center text-base text-[#4f607a]">
        <b className="text-[#172d48]">Go Content, Go Order, dan Go Money sudah bisa dipakai.</b> Pilih paket yang sesuai: Go Content, Go Starter (plus Go Order), atau Go Complete (plus Go Money). Kabar terbaru ada di Instagram {GO.instagramHandle}.
      </p>
      <div className="go-card mx-auto mt-8 max-w-2xl bg-[#fff1a8] p-6">
        <p className="go-hand text-2xl text-[#2563eb]">Langkah pertama menuju Personal AI Business Assistant</p>
        <p className="mt-2 text-base">
          Tujuan kami: asisten AI pribadi yang membantu satu orang menjalankan bisnisnya. Hari ini, OneBizPro Go membantu menyusun naskah, membuat konten, dan mencatat jualan serta pengeluaran saat kamu memintanya. Kamu yang menentukan dan memposting. Belum ada AI Agent atau otomatisasi yang jalan sendiri.
        </p>
      </div>
    </section>
  );
}

export function GoDemo() {
  return (
    <section id="demo" className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="satu aplikasi, banyak bentuk" title="Video, gambar, carousel. Buat semua sosmedmu." sub="Bikin di Go Content, pakai di Instagram, TikTok, Status WA, Facebook, sampai YouTube Shorts. Semua contoh di halaman ini beneran dibikin pakai aplikasinya." />
      <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FORMATS.map((f) => (
          <li key={f.nama} className="go-card bg-white p-4">
            <p className="font-bold">{f.nama}</p>
            {"label" in f && <p className="mt-1 inline-block rounded-full bg-[#fdf2dc] px-2.5 py-0.5 text-xs font-extrabold text-[#7a4a00]">{f.label}</p>}
            <p className="mt-1 text-[15px] text-[#4f607a]">{f.tujuan}</p>
          </li>
        ))}
      </ul>

      <h3 className="go-hand mt-16 text-center text-3xl text-[#2563eb]">Gini tampilannya di aplikasi</h3>
      <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-4 sm:gap-8">
        {[
          ["/go/ui-isi.jpg", "Isi topik", "Layar mengisi topik konten"],
          ["/go/ui-tampil.jpg", "Pilih tampilan", "Layar memilih template dan pratinjau"],
          ["/go/ui-selesai.jpg", "Unduh atau kirim", "Layar selesai dengan tombol unduh dan kirim"],
        ].map(([src, label, alt]) => (
          <div key={src}>
            <Phone src={src} w={720} h={1548} alt={alt} />
            <p className="go-hand mt-3 text-center text-xl leading-tight sm:text-2xl">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-base text-[#4f607a]">Plus AI yang bantu nulis naskah, {JUMLAH_TEMPLATE} template gambar, dan gaya akun biar semua kontenmu seragam.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <PrimaryButton href={buyHref} location="after-demo" className="!h-14 !px-8 !text-lg">Coba Go Content</PrimaryButton>
        <GhostButton href={waHref} location="after-demo-wa" className="!h-14 !text-lg">Tanya dulu lewat WA</GhostButton>
      </div>
    </section>
  );
}

export function GoVideo() {
  return (
    <section id="video" className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="tinggal pilih" title="15+ jenis video, pilih yang paling cocok." sub="Tulis isinya sekali, ganti jenis videonya sesukamu tanpa nambah kredit. Contohnya gerak sendiri, ketuk buat stop atau putar lagi." />
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-5">
        {VIDEO_TAMPIL.map((k) => [k, VIDEO_JENIS.find(([j]) => j === k)?.[1] ?? k] as const).map(([k, n]) => (
          <li key={k}>
            <Klip nama={k} label={n} />
            <p className="mt-1.5 text-center text-[15px] font-bold leading-tight">{n}</p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] text-[#4f607a]">
        <b className="text-[#172d48]">Masih ada {VIDEO_JENIS.length - VIDEO_TAMPIL.length} lagi:</b> {VIDEO_JENIS.filter(([k]) => !(VIDEO_TAMPIL as readonly string[]).includes(k)).map(([, n]) => n).join(", ")}.
      </p>
      <div className="go-card mx-auto mt-12 grid max-w-3xl items-center gap-6 bg-[#fff1a8] p-6 sm:grid-cols-[220px_1fr]">
        <video className="mx-auto block aspect-[9/16] w-full max-w-[220px] rounded-lg border-2 border-[#172d48] bg-white" src="/go/galeri/suara-neon.mp4" poster="/go/galeri/suara-neon.jpg" controls playsInline preload="none" aria-label="Contoh video dengan suara narasi" />
        <div>
          <p className="go-hand text-2xl text-[#2563eb]">nyalain suaranya</p>
          <h3 className="mt-1 text-xl font-bold">Video bersuara, tanpa harus rekam suaramu.</h3>
          <p className="mt-2 text-[#4f607a]">Ada narasi bahasa Indonesia yang bacain isi videomu. Pilih suara cewek atau cowok, panjangnya sampai sekitar 50 detik. Pakai {BIAYA_KREDIT.suara} kredit per video.</p>
        </div>
      </div>
    </section>
  );
}

export function GoTemplate() {
  return (
    <section id="template" className="go-section py-14">
      <div className="mx-auto max-w-6xl px-5">
      <SectionHead hand="gambar dan carousel" title="20+ template gambar yang beda-beda." sub="Satu isi, banyak gaya. Ini baru sebagian. Warna dan font bisa diganti, foto atau mockup produkmu juga bisa dipasang." />
      </div>
      <div className="mt-8 space-y-4">
        {[TEMPLATE_TAMPIL.slice(0, 8), TEMPLATE_TAMPIL.slice(8)].map((baris, r) => (
          <div key={r} className="go-marquee">
            <ul className={`go-track ${r ? "go-track-balik" : ""}`}>
              {[...baris, ...baris].map((n, i) => {
                const idx = (TEMPLATE_NAMA as readonly string[]).indexOf(n);
                return (
                  <li key={i} className="w-[150px] shrink-0 sm:w-[190px]" aria-hidden={i >= baris.length}>
                    <Image src={`/go/galeri/tpd-${String(idx).padStart(2, "0")}.jpg`} alt={i < baris.length ? `Contoh template ${n}` : ""} width={432} height={540} sizes="190px" className="block h-auto w-full rounded-lg border-2 border-[#172d48] bg-white" />
                    <p className="mt-1 text-center text-sm font-bold">{n}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-5">
      <h3 className="go-hand mt-12 text-center text-3xl text-[#2563eb]">Carousel: geser satu per satu</h3>
      <ul className="mt-5 flex snap-x gap-3 overflow-x-auto pb-3 lg:justify-center">
        {[0, 1, 2, 3, 4].map((i) => (
          <li key={i} className="w-[58%] shrink-0 snap-start sm:w-[200px]">
            <Image src={`/go/galeri/cd-${i}.jpg`} alt={`Contoh carousel, slide ${i + 1} dari 5`} width={432} height={540} sizes="(max-width: 640px) 60vw, 200px" className="block h-auto w-full rounded-md border border-[#172d48]/30" />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-center text-[15px] text-[#4f607a]">Satu naskah carousel, mau berapa slide pun, cuma 1 kredit.</p>
      </div>
    </section>
  );
}

const IKON = { wallet: Wallet, key: KeyRound, eye: Eye, shield: ShieldCheck } as const;

/** Pita kepercayaan tepat di bawah hero: fakta singkat, bukan klaim. */
export function GoTrustBar() {
  const isi = [
    [Wallet, "Sekali bayar, nggak ada tagihan nyusul"],
    [KeyRound, "Nggak minta password sosmedmu"],
    [ShieldCheck, "Bayarnya lewat Lynk.id"],
    [Smartphone, "Cukup browser HP, nggak usah instal"],
  ] as const;
  return (
    <section aria-label="Kenapa aman" className="border-y-2 border-[#172d48] bg-[#172d48] text-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-3 px-5 py-4 md:grid-cols-4">
        {isi.map(([Ik, t]) => (
          <li key={t} className="flex items-center gap-2.5 text-sm font-semibold sm:text-[15px]"><Ik aria-hidden className="h-5 w-5 shrink-0 text-[#ffe45e]" />{t}</li>
        ))}
      </ul>
    </section>
  );
}

export function GoBanding() {
  return (
    <section className="go-section mx-auto max-w-5xl px-5 py-14">
      <SectionHead hand="kerasa bedanya" title="Kerja sendiri, tapi nggak sendirian." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="go-card bg-white p-6">
          <p className="text-lg font-bold text-[#4f607a]">Tanpa Go</p>
          <ul className="mt-4 space-y-3">
            {BANDING.tanpa.map((x) => <li key={x} className="flex gap-2.5 text-[#4f607a]"><CircleX aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[#c2410c]" />{x}</li>)}
          </ul>
        </div>
        <div className="go-card bg-[#d6e4ff] p-6">
          <p className="text-lg font-bold text-[#2563eb]">Pakai OneBizPro Go</p>
          <ul className="mt-4 space-y-3">
            {BANDING.dengan.map((x) => <li key={x} className="flex gap-2.5 font-semibold"><CircleCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[#0f8a6b]" />{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function GoAman() {
  return (
    <section className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="santai aja nyobanya" title="Aman dicoba, kendali tetap di kamu." />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AMAN.map((a) => {
          const Ik = IKON[a.ikon];
          return (
            <li key={a.t} className="go-card bg-white p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#172d48] bg-[#ffe45e]"><Ik aria-hidden className="h-5 w-5" /></span>
              <p className="mt-3 text-lg font-bold">{a.t}</p>
              <p className="mt-1.5 text-[15px] text-[#4f607a]">{a.d}</p>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-8 max-w-2xl text-center text-base">
        <TanyaWa location="aman-wa" />
      </p>
    </section>
  );
}

export function GoKelebihan() {
  return (
    <section className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="yang bikin enteng" title="Banyak pilihan, tetap gampang." />
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {KELEBIHAN.map((k) => (
          <li key={k.t} className="go-card bg-white p-5">
            <p className="text-lg font-bold">{k.t}</p>
            <p className="mt-2 text-[15px] text-[#4f607a]">{k.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GoSteps() {
  return (
    <section className="go-section mx-auto max-w-5xl px-5 py-14">
      <SectionHead hand="gampang kok" title="Tiga langkah, semua dari HP." />
      <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_240px]">
        <ol className="space-y-6">
          {STEPS.map((s) => (
            <li key={s.n} className="flex gap-4">
              <span className="go-hand flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#172d48] bg-[#ffe45e] text-2xl">{s.n}</span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-[#4f607a]">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <Phone src="/go/ui-tampil.jpg" w={720} h={1548} alt="Layar Go Content: pratinjau Carousel dan pilihan template" className="max-w-[230px] rotate-2" />
      </div>
    </section>
  );
}

export function GoModul() {
  return (
    <section id="modul" className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="habis konten, lanjut jualan" title="Dari konten, ke orderan, ke cuan." sub="Go Order dan Go Money nyambung sama Go Content, dan udah ada di paket Go Starter dan Go Complete." />
      <ol className="mx-auto mt-10 grid max-w-3xl grid-cols-3 items-start gap-3 sm:gap-8">
        {[
          { n: "1", t: "Bikin konten", d: "Go Content", src: "/go/ui-tampil.jpg", w: 720, h: 1548, alt: "Layar Go Content: pratinjau Carousel dan pilihan template" },
          { n: "2", t: "Catat jualan", d: "Go Order", src: "/go/app-order-beranda.jpg", w: 780, h: 1688, alt: "Layar Go Order: penjualan bulan ini dan menu catat penjualan, prospek, pelanggan, dan tagihan" },
          { n: "3", t: "Lihat cuan", d: "Go Money", src: "/go/app-money-beranda.jpg", w: 780, h: 1688, alt: "Layar Go Money: cuan perkiraan bulan ini dan menu catat pengeluaran, foto struk, dan laporan" },
        ].map((x) => (
          <li key={x.n} className="text-center">
            <Phone src={x.src} w={x.w} h={x.h} alt={x.alt} className="max-w-[220px]" />
            <p className="go-hand mt-3 text-xl text-[#2563eb] sm:text-2xl">{x.n}. {x.t}</p>
            <p className="text-sm font-bold sm:text-base">{x.d}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm text-[#4f607a]">Tangkapan layar asli aplikasinya, pakai data contoh.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="go-card bg-[#d6e4ff] p-7">
          <p className="go-hand text-2xl text-[#2563eb]">Go Order</p>
          <p className="mt-1 text-lg font-bold">Catat jualan tanpa ribet.</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {ORDER_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><span className="font-extrabold text-[#2563eb]">&#10003;</span>{f}</li>)}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <Phone src="/go/app-order-penjualan.jpg" w={780} h={1688} alt="Daftar penjualan Go Order dengan status Lunas, Dibayar sebagian, dan Belum dibayar" />
            <Phone src="/go/app-order-chat.jpg" w={780} h={1688} alt="Form prospek di Go Order yang terisi otomatis dari chat dan siap dicek" />
          </div>
          <p className="mt-3 text-[13px] text-[#4f607a]">Kiri: daftar penjualan dan tagihan. Kanan: data calon pembeli diisi AI dari chat, kamu cek dulu sebelum simpan.</p>
          <span className="go-stamp mt-5 inline-block text-[#2563eb]">Ada di Go Starter dan Go Complete</span>
        </div>
        <div className="go-card bg-[#cfeee0] p-7">
          <p className="go-hand text-2xl text-[#0f8a6b]">Go Money</p>
          <p className="mt-1 text-lg font-bold">Tahu untung rugi, dan kapan balik modal.</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {MONEY_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><span className="font-extrabold text-[#0f8a6b]">&#10003;</span>{f}</li>)}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <Phone src="/go/app-money-laporan.jpg" w={780} h={1688} alt="Laporan Go Money: penjualan, HPP, biaya, dan cuan perkiraan bulan ini" />
            <Phone src="/go/app-money-insight.jpg" w={780} h={1688} alt="Insight Go Money: ringkasan dan temuan AI dari laporan bulan ini" />
          </div>
          <p className="mt-3 text-[13px] text-[#4f607a]">Kiri: laporan cuan dan balik modal. Kanan: Insight AI jelasin laporanmu pakai bahasa sehari-hari.</p>
          <p className="mt-4 text-[15px] text-[#4f607a]">Ini perkiraan dari catatanmu ya, bukan pembukuan resmi atau hitungan pajak. Belum bisa buat stok barang atau banyak rekening.</p>
          <span className="go-stamp mt-4 inline-block text-[#0f8a6b]">Ada di Go Complete</span>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-base text-[#4f607a]">
        AI di Go Order dan Go Money cuma <b className="text-[#172d48]">bantu baca dan jelasin</b>. Chat, foto, dan struk baru dibaca kalau kamu setuju, hasilnya kamu cek dulu, dan uang baru tercatat masuk setelah kamu pastikan.
      </p>
    </section>
  );
}

export function GoPaket() {
  const tingkat = [
    { p: GO_PAKET.content, d: "Bikin konten media sosial dengan AI", w: "#fff1a8" },
    { p: GO_PAKET.starter, d: "Plus catat prospek, penjualan, dan tagihan", w: "#d6e4ff" },
    { p: GO_PAKET.complete, d: "Plus catat pengeluaran dan lihat cuan", w: "#cfeee0" },
  ];
  return (
    <section id="paket" className="go-section mx-auto max-w-5xl px-5 py-14">
      <SectionHead hand="naik bertahap" title="Tiga paket, saling bertingkat." sub="Tiap tingkat sudah termasuk yang di bawahnya. Go Order dan Go Money tidak dijual terpisah." />
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {tingkat.map((t, i) => (
          <li key={t.p.name} className="go-card p-6" style={{ background: t.w }}>
            <span className="go-hand flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#172d48] bg-white text-xl">{i + 1}</span>
            <h3 className="mt-3 text-lg font-bold">{t.p.name}</h3>
            <p className="text-sm font-semibold text-[#4f607a]">{t.p.isi}</p>
            <p className="mt-1 text-[#4f607a]">{t.d}</p>
            <p className="mt-3 go-display text-2xl font-extrabold">{t.p.price}<span className="pl-1 text-sm font-normal text-[#4f607a]">{GO.period}</span></p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function KamuDapat({ pakai, total }: { pakai: { gambar: number; video: number; bersuara: number; order: number; money: number }; total: number }) {
  const baris = [
    [pakai.gambar, "gambar, carousel, atau story"],
    [pakai.video, "video tanpa suara"],
    [pakai.bersuara, "video bersuara narasi"],
    ...(pakai.order ? [[pakai.order, "kali AI membaca chat atau bukti transfer di Go Order"]] : []),
    ...(pakai.money ? [[pakai.money, "kali AI membaca struk atau membuat Insight di Go Money"]] : []),
  ] as [number, string][];
  return (
    <div className="mt-5 rounded-xl border-2 border-[#172d48] bg-[#fff1a8] p-4">
      <p className="text-sm font-extrabold uppercase tracking-wide">Sebulan bisa buat</p>
      <ul className="mt-2 space-y-1.5">
        {baris.map(([n, l]) => (
          <li key={l} className="flex items-baseline gap-2 leading-snug"><b className="go-display min-w-[3.4ch] text-2xl font-extrabold">{n}+</b><span>{l}</span></li>
        ))}
      </ul>
      <p className="mt-3 border-t-2 border-dashed border-[#172d48]/30 pt-2 text-sm text-[#4f607a]">Semuanya sekaligus, dan masih ada sisa kredit buat bikin ulang atau minta ide. Mau dipakai semua buat gambar dan video tanpa suara juga bisa, <b className="text-[#172d48]">sampai {total} konten</b>.</p>
    </div>
  );
}

export function GoPricing() {
  const kartu = [
    { p: GO_PAKET.content, w: "#ffffff", aksen: "#2563eb", fitur: [...PRICING_FEATURES], loc: "pricing-content", pakai: PAKAI.content, total: KREDIT.content, lencana: "Mulai di sini" },
    { p: GO_PAKET.starter, w: "#d6e4ff", aksen: "#2563eb", fitur: ["Semua isi Go Content", ...ORDER_FEATURES.slice(0, 4)], loc: "pricing-starter", pakai: PAKAI.starter, total: KREDIT.starter, lencana: "" },
    { p: GO_PAKET.complete, w: "#cfeee0", aksen: "#0f8a6b", fitur: ["Semua isi Go Starter", ...MONEY_FEATURES.slice(0, 4)], loc: "pricing-complete", pakai: PAKAI.complete, total: KREDIT.complete, lencana: "Paling lengkap" },
  ];
  return (
    <section id="akses" className="go-section mx-auto max-w-6xl px-5 py-14">
      <SectionHead hand="yuk mulai" title="Pilih paket yang pas buat kamu." sub="Akses 30 hari. Paket yang lebih tinggi udah termasuk isi paket di bawahnya." />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {kartu.map((k) => (
          <div key={k.p.name} className={`go-card flex flex-col p-7 ${k.lencana === "Mulai di sini" ? "ring-4 ring-[#2563eb] ring-offset-2 ring-offset-[#fbf6ea]" : ""}`} style={{ background: k.w }}>
            <div className="flex items-center justify-between gap-2">
              <p className="go-hand text-2xl" style={{ color: k.aksen }}>{k.p.name}</p>
              {k.lencana && <span className="rounded-full border-2 border-[#172d48] bg-[#ffe45e] px-3 py-0.5 text-xs font-extrabold">{k.lencana}</span>}
            </div>
            <p className="text-sm font-semibold text-[#4f607a]">{k.p.isi}</p>
            <p className="mt-2 flex items-end gap-1">
              <span className="go-display text-5xl font-extrabold">{k.p.price}</span>
              <span className="whitespace-nowrap pb-1.5 text-[#4f607a]">{GO.period}</span>
            </p>
            <p className="text-sm text-[#4f607a]">sekitar {perHari(k.p.price)} per hari</p>
            <p className="mt-1 font-bold">{k.total} kredit AI per bulan</p>
            <KamuDapat pakai={k.pakai} total={k.total} />
            <ul className="mt-5 space-y-3 text-base">
              {k.fitur.map((f) => (
                <li key={f} className="flex gap-2.5"><span className="font-extrabold" style={{ color: k.aksen }}>&#10003;</span>{f}</li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <PrimaryButton href={k.p.url} location={k.loc} className="w-full !h-14 !text-lg">Beli {k.p.name}</PrimaryButton>
            </div>
          </div>
        ))}
      </div>
      <div className="go-card mx-auto mt-8 max-w-3xl bg-white p-5 text-[15px]">
        <p className="font-bold">Hitungan kreditnya</p>
        <ul className="mt-2 grid gap-x-6 gap-y-1 text-[#4f607a] sm:grid-cols-2">
          <li>1 naskah AI (gambar, carousel, story, video) = {BIAYA_KREDIT.naskah} kredit</li>
          <li>Suara narasi = {BIAYA_KREDIT.suara} kredit per video</li>
          <li>1 kali AI membaca chat, bukti transfer, atau struk = 1 kredit</li>
          <li>1 Insight Go Money = 1 kredit</li>
          <li>Bikin ulang naskah atau minta ide = 1 kredit</li>
          <li><b className="text-[#172d48]">Nulis dan catat sendiri = gratis</b></li>
        </ul>
        <p className="mt-2 text-[#4f607a]">Satu saldo kredit dipakai bareng semua modul di paketmu, berlaku per bulan.</p>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] text-[#4f607a]">
        Akses aktif 30 hari sejak pembayaranmu dicek. Mau lanjut? Tinggal beli lagi. Kode aktivasi dikirim ke WA atau emailmu {GO.aktivasi} setelah bayar.
      </p>
      <p className="mt-4 text-center text-[15px]"><TanyaWa location="pricing-wa" /></p>
    </section>
  );
}

export function GoFaq() {
  return (
    <section id="faq" className="go-section mx-auto max-w-3xl px-5 py-14">
      <SectionHead title="Yang sering ditanya" />
      <div className="go-faq mt-8">
        {FAQ.slice(0, 6).map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <details>
          <summary>Pertanyaan lain ({FAQ.length - 6})</summary>
          <div className="mt-2 space-y-3">
            {FAQ.slice(6).map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

export function GoFinalCta() {
  return (
    <section className="bg-[#172d48]">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
        <p className="go-hand text-2xl text-[#ffe45e]">one person. one business. one AI team.</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">Mulai dari satu konten hari ini.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{JUMLAH_VIDEO} jenis video, {JUMLAH_TEMPLATE} template gambar, dan AI yang bantu nulis naskahnya. Mulai {GO_PAKET.content.price} buat 30 hari, sekitar {perHari(GO_PAKET.content.price)} sehari.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <GoCta href={buyHref} location="final" className="go-btn !border-[#ffe45e] !bg-[#ffe45e] !text-[#172d48] !shadow-[4px_4px_0_#2563eb]">Mulai pakai Go Content</GoCta>
          <GoCta href={waHref} location="final-wa" className="go-btn go-btn-ghost !border-white !bg-transparent !text-white !shadow-[4px_4px_0_#2563eb]">Tanya dulu lewat WA</GoCta>
        </div>
        <p className="mt-6 text-sm text-white/75">Nggak ada tagihan nyusul · Nggak minta password sosmed · Kode aktivasi {GO.aktivasi}</p>
      </div>
    </section>
  );
}

export function GoFooter() {
  return (
    <footer className="border-t-2 border-[#172d48] bg-[#fbf6ea] pb-20 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <LogoGo />
          <p className="mt-3 text-sm text-[#4f607a]">{GO.tagline}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4f607a]">
          <li><a className="hover:text-[#172d48]" href={GO.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram {GO.instagramHandle}</a></li>
          <li><Link className="hover:text-[#172d48]" href="/">OneBizPro Team: untuk bisnis dengan karyawan</Link></li>
          <li><Link className="hover:text-[#172d48]" href="/terms">Syarat</Link></li>
          <li><Link className="hover:text-[#172d48]" href="/privacy">Privasi</Link></li>
        </ul>
      </div>
    </footer>
  );
}

/** Bilah ajakan beli yang menempel di bawah layar HP. Hilang di layar lebar. */
export function GoStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#172d48] bg-[#fbf6ea]/95 p-3 backdrop-blur md:hidden">
      <GoCta href="#akses" location="sticky" className="go-btn flex h-12 w-full items-center justify-center !text-base">
        Mulai {GO_PAKET.content.price}{" · "}Lihat paket
      </GoCta>
    </div>
  );
}
