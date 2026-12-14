"use client";

import { useEffect, useRef } from "react";

/** Contoh video pendek tanpa suara: diputar hanya saat terlihat di layar, supaya halaman tetap ringan. */
export function Klip({ nama, label, className = "" }: { nama: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // pengguna yang mematikan animasi: tampilkan sampulnya saja, diputar bila diketuk
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={`block aspect-[9/16] h-auto w-full cursor-pointer rounded-lg border-2 border-[#172d48] bg-white object-cover ${className}`}
      src={`/go/galeri/vk-${nama}.mp4`}
      poster={`/go/galeri/vk-${nama}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`Contoh video jenis ${label}`}
      onClick={(e) => { const v = e.currentTarget; if (v.paused) v.play().catch(() => {}); else v.pause(); }}
    />
  );
}
