import { JUDUL, pilihJudul } from "@/lib/go";
import { GoAman, GoBanding, GoTrustBar, GoDemo, GoFaq, GoFinalCta, GoFooter, GoHero, GoKelebihan, GoModul, GoNav, GoPricing, GoSteps, GoStickyCta, GoTemplate, GoVideo } from "@/components/go/go-sections";

// Landing page OneBizPro Go: hero dengan video, contoh video dan template pilihan, kelebihan, lalu paket (berisi hitungan kredit).
// Konten dan tautan yang berubah ada di lib/go.ts. Halaman website utama dan B2B tidak diubah.
// Judul layar pertama mengikuti tautan iklan (?judul= atau utm_content); tanpa penanda memakai judul umum.
export default async function GoPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const judul = JUDUL[pilihJudul(await searchParams)];
  return (
    <>
      <GoNav />
      <main>
        <GoHero judul={judul} />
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
