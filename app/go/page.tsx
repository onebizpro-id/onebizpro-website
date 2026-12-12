import { GoDemo, GoFaq, GoFinalCta, GoFooter, GoHero, GoHitung, GoKelebihan, GoModul, GoNav, GoPricing, GoSteps, GoStickyCta, GoTemplate, GoVideo } from "@/components/go/go-sections";

// Landing page OneBizPro Go: manfaat di layar pertama, lalu contoh hasil (video, template) dan jumlah konten, baru harga.
// Konten dan tautan yang berubah ada di lib/go.ts. Halaman website utama dan B2B tidak diubah.
export default function GoPage() {
  return (
    <>
      <GoNav />
      <main>
        <GoHero />
        <GoDemo />
        <GoVideo />
        <GoTemplate />
        <GoHitung />
        <GoPricing />
        <GoKelebihan />
        <GoModul />
        <GoSteps />
        <GoFaq />
        <GoFinalCta />
      </main>
      <GoFooter />
      <GoStickyCta />
    </>
  );
}
