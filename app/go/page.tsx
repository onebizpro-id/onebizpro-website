import { GoAman, GoBanding, GoTrustBar, GoDemo, GoFaq, GoFinalCta, GoFooter, GoHero, GoKelebihan, GoModul, GoNav, GoPricing, GoSteps, GoStickyCta, GoTemplate, GoVideo } from "@/components/go/go-sections";

// Landing page OneBizPro Go: hero dengan video, contoh video dan template pilihan, kelebihan, lalu paket (berisi hitungan kredit).
// Konten dan tautan yang berubah ada di lib/go.ts. Halaman website utama dan B2B tidak diubah.
export default function GoPage() {
  return (
    <>
      <GoNav />
      <main>
        <GoHero />
        <GoTrustBar />
        <GoVideo />
        <GoTemplate />
        <GoBanding />
        <GoKelebihan />
        <GoPricing />
        <GoAman />
        <GoDemo />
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
