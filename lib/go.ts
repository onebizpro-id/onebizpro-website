// OneBizPro Go: satu sumber untuk semua angka, tautan, dan teks yang bisa berubah.
// Harga, tautan Lynk.id, aplikasi, Instagram, dan jumlah kredit diisi lewat environment variable (lihat docs/onebizpro-go-landingpage.md).
// Jangan menulis tautan atau angka karangan di sini: kalau belum diisi, halaman menampilkan keadaan "segera hadir", bukan tautan rusak.

export const GO = {
  name: "OneBizPro Go",
  product: "Go Content",
  tagline: "Bisnis Sendiri, Nggak Harus Ribet Sendiri.",
  siteUrl: "https://onebizpro.id/go",
  // Harga dan nama paket HARUS sama dengan produk di Lynk.id (lynk.id/onebizprogo). Diisi langsung di sini supaya tidak tertimpa variabel lama.
  price: "Rp39.000",
  normalPrice: "",
  period: "/30 hari",
  plan: "Go Content",
  appUrl: process.env.NEXT_PUBLIC_GO_APP_URL ?? "",
  instagramUrl: process.env.NEXT_PUBLIC_GO_INSTAGRAM_URL ?? "https://www.instagram.com/onebizpro.go/",
  instagramHandle: "@onebizpro.go",
  // Jumlah kredit AI Go Content per bulan; harus sama dengan kuota bawaan di aplikasi.
  credits: "300",
  // Janji waktu kirim kode aktivasi, dikonfirmasi pemilik 14 Des 2026. Ubah di sini bila prosesnya berubah.
  aktivasi: "maksimal 1x24 jam",
  // Pesan pembuka tombol "Tanya lewat WA" (nomor dari lib/whatsapp.ts).
  waPesan: "Halo kak, aku mau tanya soal OneBizPro Go dulu",
} as const;

// Judul layar pertama. "umum" untuk pengunjung dari bio, grup WA, atau tautan tanpa penanda.
// Judul lain dipilih dari tautan iklan: ?judul=<kunci>, atau utm_content yang dipetakan di JUDUL_IKLAN.
// Iklan baru: tambah satu entri di JUDUL, lalu pakai ?judul=<kunci> di tautan iklannya. Jangan menulis janji yang tidak ada di aplikasi.
export const JUDUL = {
  umum: {
    atas: "Konten tiap hari,",
    sorot: "biar AI yang bantu.",
    sub: "Buat jualan produk digital, ngonten, affiliate, sampai jasa. Ketik topiknya, AI bikinin naskah, gambar, sampai video. Nggak perlu tampil di kamera, nggak harus jago desain.",
  },
  "tanpa-wajah": {
    atas: "Konten jualan tiap hari,",
    sorot: "nggak perlu tampil di kamera.",
    sub: "Ketik topiknya, AI bikinin naskah, gambar, sampai video. Kamu tinggal cek, terus posting.",
  },
  "produk-jadi": {
    atas: "Produknya udah jadi?",
    sorot: "Kontennya biar AI yang bantu.",
    sub: "Pilih produkmu, nama, harga, dan isinya langsung terisi. AI nyusun konten jualannya, kamu tinggal cek, terus posting.",
  },
  "mentok-ide": {
    atas: "Mentok mau posting apa?",
    sorot: "Ketik topiknya aja.",
    sub: "AI bikinin naskah, caption, gambar, sampai video. Kamu tinggal cek, terus posting.",
  },
} as const;
export type KunciJudul = keyof typeof JUDUL;

// utm_content yang sudah dipakai iklan Meta (uji 30 Nov 2026): G = tanpa wajah, H = produk jadi.
// Siapa yang paling cocok (tampil di hero). Sesuai pilihan bidang di pengaturan gaya akun aplikasi; affiliate memakai mode Jualan produkmu.
export const COCOK_BUAT = ["Jualan produk digital", "Kreator konten", "Affiliate", "Freelancer dan jasa"] as const;

export const JUDUL_IKLAN: Record<string, KunciJudul> = { G: "tanpa-wajah", H: "produk-jadi" };

/** Memilih judul dari parameter tautan; selain yang dikenal, kembali ke judul umum. */
export function pilihJudul(param: Record<string, string | string[] | undefined>): KunciJudul {
  const satu = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const judul = satu(param.judul).toLowerCase();
  if (judul in JUDUL) return judul as KunciJudul;
  return JUDUL_IKLAN[satu(param.utm_content).toUpperCase()] ?? "umum";
}

// Tiga paket di Lynk.id, saling bertingkat dan tidak dijual terpisah: Go Order butuh Go Content, Go Money butuh Go Order.
// Nama dan harga harus sama dengan produk di lynk.id/onebizprogo.
// Kredit AI per bulan = satu saldo gabungan sesuai paket (di aplikasi: jumlah kuota modul aktif, 300 + 100 + 100).
export const KREDIT = { content: 300, starter: 400, complete: 500 } as const;
// url = halaman produk masing-masing di Lynk.id (bukan beranda toko), tujuan tombol beli.
export const GO_PAKET = {
  content: { name: "Go Content", isi: "Go Content", price: "Rp39.000", url: "https://lynk.id/onebizprogo/590r3zggqq5e", kredit: `${KREDIT.content} kredit AI per bulan` },
  starter: { name: "Go Starter", isi: "Go Content + Go Order", price: "Rp49.000", url: "https://lynk.id/onebizprogo/xonw8wpnxxn8", kredit: `${KREDIT.starter} kredit AI per bulan, dipakai bersama Go Content dan Go Order` },
  complete: { name: "Go Complete", isi: "Go Content + Go Order + Go Money", price: "Rp59.000", url: "https://lynk.id/onebizprogo/28dxmxd3631k", kredit: `${KREDIT.complete} kredit AI per bulan, dipakai bersama Go Content, Go Order, dan Go Money` },
} as const;

export const ORDER_FEATURES = [
  "Catat calon pembeli sampai jadi pelanggan, plus penjualannya, di satu tempat",
  "Isi produk dan harga sekali, catat penjualan tinggal ketuk",
  "Lunas atau baru DP, tagihan yang belum beres nggak bakal kelewat",
  "Tempel chat atau foto bukti transfer, AI bantu isi datanya. Kamu cek dulu sebelum disimpan",
  "Kelihatan konten mana yang bikin orang beli",
  "Rekap per periode, bisa diekspor ke CSV",
] as const;

export const MONEY_FEATURES = [
  "Catat pengeluaran rutin, operasional, atau sekali bayar. Bisa juga foto struknya",
  "Catat pemasukan di luar jualan",
  "Lihat perkiraan cuan bulan ini, kapan balik modal, dan harga minimal biar nggak rugi",
  "Isi modal per produk sekali, laporan langsung ngitung HPP dan cuannya",
  "AI jelasin laporanmu pakai bahasa sehari-hari",
  "Bisa diekspor ke CSV buat akuntan",
] as const;

// Tujuan konten Go Content; harus sama dengan pilihan "Mau bikin apa?" di aplikasi. Unggahnya manual oleh pengguna.
export const PLATFORMS = ["Instagram", "TikTok", "Status WA", "Facebook", "YouTube Shorts"] as const;
export const FORMATS = [
  { nama: "Video 9:16", tujuan: "Instagram Reels, TikTok, Status WA, Facebook, YouTube Shorts", label: "Paling serbaguna" },
  { nama: "Carousel", tujuan: "Instagram, TikTok (mode foto), Facebook" },
  { nama: "Gambar", tujuan: "Instagram, Status WA, Facebook" },
  { nama: "Story", tujuan: "Instagram, Status WA, Facebook" },
  { nama: "Video 4:5", tujuan: "Instagram, Facebook" },
  { nama: "Sampul Highlight", tujuan: "Instagram" },
] as const;

// Jenis video di aplikasi (harus sama dengan JENIS_VIDEO di repo Social). Contohnya ada di public/go/galeri.
export const VIDEO_JENIS = [
  ["teks", "Teks bergantian"], ["etalase", "Etalase produk"], ["sebelum", "Sebelum dan sesudah"], ["hitung", "Hitung mundur"],
  ["catair", "Cat air"], ["tinta", "Tinta dan kuas"], ["obrolan", "Obrolan"], ["daftar", "Daftar bernomor"],
  ["langkah", "Langkah bernomor"], ["banding", "Perbandingan"], ["kutip", "Kutipan besar"], ["testimoni", "Testimoni"],
  ["grafik", "Grafik batang"], ["peta", "Peta jalan"], ["kapur", "Papan kapur"], ["cetak", "Poster cetak"],
  ["neon", "Lampu neon"], ["briefing", "Briefing data"],
] as const;

// Angka yang ditampilkan ke pengunjung, sengaja dibulatkan ke bawah dengan tanda + (aslinya 18 jenis video dan 20 template).
export const JUMLAH_VIDEO = "15+";
export const JUMLAH_TEMPLATE = "20+";

// 20 template Gambar dan Carousel, urutannya sama dengan berkas t-00.jpg sampai t-19.jpg.
export const TEMPLATE_NAMA = ["Scrapbook", "Catatan tempel", "Obrolan", "Tiket", "Papan tulis", "Tegas", "Retro", "Neon", "Angka samping", "Kartu bersih", "Majalah", "Kaca", "Kutipan", "Terminal", "Blueprint", "Struk", "Checklist", "Foto di atas", "Penuh foto", "Polaroid"] as const;

// Biaya kredit di aplikasi: 1 naskah AI = 1 kredit, suara narasi = 5 kredit per video. Harus sama dengan server Social.
export const BIAYA_KREDIT = { naskah: 1, suara: 5 } as const;
// Contoh pemakaian sebulan per paket, ditulis sebagai angka minimal ("100+"). Jumlah kreditnya SELALU di bawah saldo paket
// supaya masih ada sisa (40 kredit) untuk buat ulang dan minta ide:
// gambar/carousel/story 1 kredit, video tanpa suara 1, video bersuara 1 + 5 = 6, satu bacaan AI di Go Order atau Go Money 1.
// Content: 100 + 100 + 10x6 = 260 dari 300. Starter: 260 + 100 = 360 dari 400. Complete: 360 + 100 = 460 dari 500.
export const PAKAI = {
  content: { gambar: 100, video: 100, bersuara: 10, order: 0, money: 0 },
  starter: { gambar: 100, video: 100, bersuara: 10, order: 100, money: 0 },
  complete: { gambar: 100, video: 100, bersuara: 10, order: 100, money: 100 },
} as const;

// Jenis video dan template yang ditampilkan di landing (yang paling menarik); sisanya disebut namanya saja.
export const VIDEO_TAMPIL = ["neon", "kapur", "obrolan", "cetak", "etalase", "catair", "sebelum", "hitung", "tinta", "daftar"] as const;
// Urutan menurut daya tarik; baris pertama pita berisi 8 yang pertama. Gambarnya (t-XX.jpg) diberi isi berbeda per template.
export const TEMPLATE_TAMPIL = ["Penuh foto", "Neon", "Papan tulis", "Tiket", "Retro", "Polaroid", "Majalah", "Catatan tempel", "Foto di atas", "Kaca", "Obrolan", "Struk", "Tegas", "Terminal", "Scrapbook"] as const;

/** Harga per hari dibulatkan ke ratusan, untuk menunjukkan betapa ringannya (Rp39.000 / 30 hari = Rp1.300). */
export const perHari = (harga: string) => {
  const n = Number(harga.replace(/\D/g, "")) / 30;
  return "Rp" + (Math.round(n / 100) * 100).toLocaleString("id-ID");
};

// Alasan aman mencoba. Semua sesuai cara kerja aplikasi dan FAQ: jangan menambah janji yang tidak ada (misalnya garansi uang kembali).
// Gaya bahasa halaman: santai ala Gen Z dan milenial, kalimat pendek, tetap jelas dan tanpa klaim baru.
export const AMAN = [
  { ikon: "wallet", t: "Sekali bayar, nggak ada tagihan nyusul", d: "Bayar sekali buat 30 hari. Nggak ada perpanjangan otomatis. Cocok? Beli lagi. Nggak cocok? Ya udah, berhenti aja." },
  { ikon: "key", t: "Nggak minta password sosmed", d: "Go nggak masuk ke akun Instagram, TikTok, atau WA kamu, dan nggak pernah posting sendiri. Yang upload tetap kamu." },
  { ikon: "eye", t: "AI cuma baca yang kamu izinkan", d: "Chat, bukti transfer, atau struk baru dikirim ke AI kalau kamu setuju. Fotonya juga nggak disimpan di aplikasi." },
  { ikon: "shield", t: "Biayanya kelihatan dari awal", d: "1 kredit tiap minta AI nulis atau baca, 5 kredit buat suara narasi. Sisa kredit kelihatan di aplikasi, dan nulis sendiri selalu gratis." },
] as const;

export const BANDING = {
  tanpa: ["Bengong mau posting apa hari ini", "Bolak-balik buka aplikasi desain, catatan, sama perekam suara", "Warna feed beda-beda, nggak nyambung", "Orderan cuma ada di chat sama ingatan", "Akhir bulan nggak tahu untung atau rugi"],
  dengan: ["Ide dan rencana 7 hari udah siap", "Naskah, desain, video, dan suara di satu aplikasi", "Semua konten ikut gaya akunmu", "Calon pembeli, orderan, dan tagihan tercatat rapi", "Perkiraan cuan dan balik modal kelihatan jelas"],
} as const;

export const KELEBIHAN = [
  { t: "Nulis sendiri? Gratis", d: "Kredit cuma kepakai kalau kamu minta AI. Ganti template, warna, atau jenis video juga gratis." },
  { t: "Nggak harus jago desain", d: "Isimu langsung ditata rapi. Jenis videonya bahkan bisa dipilihin sesuai isi." },
  { t: "Ada suaranya, tanpa rekaman", d: "Narasi bahasa Indonesia, pilih suara cewek atau cowok. Nggak perlu mic." },
  { t: "Cukup pakai HP", d: "Buka di browser, unduh gambar atau videonya, terus share ke sosmed." },
] as const;

export const STEPS = [
  { n: 1, title: "Pilih mau bikin apa", desc: "Gambar, carousel, story, video, atau sampul highlight. Ambil ide dari bank idemu, atau ketik topik sendiri." },
  { n: 2, title: "AI nyusun, kamu yang mutusin", desc: "Naskah dan caption dibikin sesuai gaya akunmu. Mau ganti template, teks, foto, atau urutannya? Bebas." },
  { n: 3, title: "Unduh, terus posting sendiri", desc: "Simpan jadi PNG, ZIP, atau MP4, atau langsung share dari HP. Kamu yang pencet upload di Instagram, TikTok, WA, Facebook, atau YouTube." },
] as const;

export const PRICING_FEATURES = [
  "Gambar, carousel, story, video MP4 (9:16 dan 4:5), sampai sampul highlight",
  "15+ jenis video, bisa pakai suara narasi bahasa Indonesia",
  "Siap dipakai di Instagram, TikTok, Status WA, Facebook, dan YouTube Shorts",
  "AI bantu tulis naskah dan caption",
  "Bank ide dan rencana konten 7 hari",
  "20+ template gambar, warna dan fontnya bisa diganti",
  "Atur gaya akun sekali, hasil AI ngikutin gayamu",
  "Bisa dari HP atau komputer",
] as const;

const creditsText = `${GO_PAKET.content.name} dapat ${KREDIT.content} kredit per bulan, ${GO_PAKET.starter.name} ${KREDIT.starter}, dan ${GO_PAKET.complete.name} ${KREDIT.complete}. Di Go Starter dan Go Complete, satu saldo itu dipakai bareng semua modul di paketmu.`;

const priceText = `${GO_PAKET.content.name} ${GO_PAKET.content.price}, ${GO_PAKET.starter.name} (${GO_PAKET.starter.isi}) ${GO_PAKET.starter.price}, dan ${GO_PAKET.complete.name} (${GO_PAKET.complete.isi}) ${GO_PAKET.complete.price}. Masing-masing buat akses 30 hari.`;

export const FAQ = [
  { q: "OneBizPro Go itu apa?", a: "Asisten AI buat kamu yang jalanin bisnis sendirian. Isinya tiga: Go Content (bikin konten), Go Order (catat jualan), dan Go Money (catat pengeluaran dan lihat cuan). Semuanya udah bisa dipakai lewat tiga paket: Go Content, Go Starter, dan Go Complete." },
  { q: "Go Content itu buat apa?", a: "Buat bikin konten promosi: gambar, carousel, story, video, sampai sampul highlight. AI bantu nulis naskah dan caption-nya, kamu tinggal cek dan rapikan." },
  { q: "Bisa dipakai di sosmed apa aja?", a: `${FORMATS.map((f) => `${f.nama}: ${f.tujuan}`).join(". ")}. Hasilnya kamu unduh atau share, terus kamu sendiri yang upload.` },
  { q: "Go Order dan Go Money itu apa?", a: "Go Order bantu catat calon pembeli, pelanggan, penjualan, pembayaran, dan tagihan. Go Money bantu catat pengeluaran dan pemasukan, lalu ngitung perkiraan cuan, kapan balik modal, dan harga minimal. Keduanya nyambung ke Go Content, jadi kelihatan konten mana yang bikin orang beli." },
  { q: "Bedanya ketiga paket apa?", a: "Paketnya bertingkat. Go Content (Rp39.000) buat bikin konten. Go Starter (Rp49.000) = Go Content + Go Order buat catat jualan. Go Complete (Rp59.000) = Go Starter + Go Money buat catat pengeluaran dan lihat cuan. Paket di atas udah termasuk isi paket di bawahnya." },
  { q: "Bisa beli Go Order atau Go Money aja?", a: "Belum bisa. Go Order butuh Go Content, dan Go Money butuh Go Order, karena hitungan di Go Money diambil dari penjualan yang dicatat di Go Order." },
  { q: "Kalau mau tanya dulu sebelum beli, ke mana?", a: "Chat aja lewat WhatsApp, tombolnya ada di halaman ini." },
  { q: "Beli Go Order dan Go Money di mana?", a: "Lewat Lynk.id. Go Starter udah termasuk Go Order, dan Go Complete termasuk Go Order dan Go Money. Kabar terbaru ada di Instagram " + GO.instagramHandle + "." },
  { q: "Kredit AI-nya dipisah per modul?", a: `Nggak. Kreditnya satu saldo per bulan, dipakai bareng semua modul di paketmu: ${GO_PAKET.content.name} ${KREDIT.content}, ${GO_PAKET.starter.name} ${KREDIT.starter}, dan ${GO_PAKET.complete.name} ${KREDIT.complete}. Isi atau catat sendiri selalu gratis.` },
  { q: "Apa aja yang dikirim ke AI? Disimpan nggak?", a: "Cuma yang kamu minta dibaca: teks chat, foto bukti transfer atau struk, atau angka laporan buat Insight. Kamu setujui dulu sebelum dikirim. AI cuma baca dan jelasin, nggak nyimpen atau ngirim apa-apa, dan fotonya nggak disimpan aplikasi. Hasilnya tetap kamu cek dulu sebelum disimpan." },
  { q: "Go Money itu pembukuan resmi?", a: "Bukan. Go Money ngasih perkiraan dari catatanmu: cuan, balik modal, dan harga minimal. Belum buat laporan pajak, stok barang, resep, utang ke pemasok, atau banyak rekening. Hasilnya bisa diekspor ke CSV buat dikirim ke akuntan." },
  { q: "Go Content udah bisa jalan otomatis sendiri?", a: "Belum. Go Content bantu nyusun naskah dan tampilan konten kalau kamu minta. Yang mutusin, ngedit, dan upload tetap kamu. Nggak ada posting otomatis ke sosmed mana pun." },
  { q: "Cocok buat siapa?", a: "Buat kamu yang ngurus sosmed sendiri: penjual produk digital (e-book, template, kelas online), kreator konten, affiliate, serta freelancer dan penyedia jasa. Go Order dan Go Money pas buat yang jualan produk digital, kelas, atau jasa dengan biaya yang jelas. Tim kecil juga boleh pakai." },
  { q: "Aku kreator, affiliate, atau jualan produk digital. Bisa nyambung?", a: "Bisa. Kreator bisa bikin konten tips, cerita, dan edukasi buat naikin interaksi. Affiliate bisa bikin konten review dan rekomendasi, tinggal isi produk yang kamu promosikan, terus arahkan ke link di bio. Penjual produk digital juga pas: AI nyusun konten soal isi produk, cara beli, promo, sampai testimoni." },
  { q: "Harganya berapa?", a: priceText },
  { q: "Aksesnya berapa lama?", a: "30 hari sejak pembayaranmu dicek. Mau lanjut? Tinggal beli lagi. Nggak ada tagihan otomatis." },
  { q: "Kredit AI itu gimana hitungannya?", a: `Satu naskah AI atau satu kali "Buat ulang" pakai 1 kredit, suara narasi pakai 5 kredit per video. Kreditnya dihitung per bulan. ${creditsText} Kalau kredit habis, kamu tetap bisa nulis sendiri pakai kerangka yang ada, dan pakai ide yang udah tersimpan di bank idemu.` },
  { q: "Gimana dapat akun dan kode aktivasi?", a: `Beli lewat Lynk.id. Setelah pembayaran dicek, kode aktivasi dikirim ke WhatsApp atau email yang kamu pakai waktu beli, ${GO.aktivasi}. Di aplikasi, pilih Aktivasi akun, isi email dan kodenya, terus bikin kata sandimu sendiri. Kodenya cuma bisa dipakai sekali.` },
  { q: "Cara pakainya gimana?", a: "Buka aplikasinya di browser HP atau komputer. Isi gaya akunmu sekali (nama, warna, gaya bahasa), pilih jenis konten, tulis topik, pencet Buat dengan AI, pilih template, cek hasilnya, terus unduh atau share lewat HP." },
  { q: "Bisa bikin video buat Reels, TikTok, atau Shorts?", a: "Bisa, ukuran 9:16 atau 4:5, diunduh jadi MP4. Ada 15+ jenis, dari teks bergerak, obrolan, papan kapur, sampai etalase produk, dan kebanyakan bisa dikasih suara narasi bahasa Indonesia. Ini animasi dari teks dan fotomu ya, bukan edit klip rekamanmu. Videonya dibikin di browser, jadi biarin halamannya tetap kebuka. Kecepatan dan hasilnya bisa beda tiap HP." },
  { q: "Bisa dipakai dari HP?", a: "Bisa banget, aplikasinya memang dirancang buat HP, dan jalan juga di komputer. Fitur share langsung dari HP tergantung HP dan versi aplikasi tujuanmu." },
] as const;
