import { useRef } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import FotoSlot from "./FotoSlot";
import { ArrowRightIcon, LeafIcon } from "./Icons";
import { OmbakPemisah } from "./Ornamen";

export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".hero-visual", {
          scale: 0.94,
          opacity: 0,
          duration: 0.6,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id="beranda"
      ref={containerRef}
      className="relative overflow-hidden bg-krem pt-10 md:pt-16 lg:pt-20"
    >
      {/* Ornamen lembut di latar (porsi sangat kecil) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-lembayung/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-16 h-52 w-52 rounded-full bg-hijau-muda/90"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Teks */}
          <div className="lg:col-span-7">
            <div className="hero-stagger mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-garis bg-putih px-3.5 py-1.5 text-xs font-semibold tracking-wide text-hijau">
                <LeafIcon className="h-3.5 w-3.5" />
                {siteConfig.labelJenjang}
              </span>
              <span className="inline-flex items-center rounded-full bg-kuning px-3.5 py-1.5 text-xs font-bold text-teks">
                {siteConfig.hero.badge}
              </span>
            </div>

            <h1 className="hero-stagger font-heading text-[34px] font-extrabold leading-[1.15] tracking-tight text-hijau sm:text-[42px] lg:text-[54px]">
              <span className="mb-2 block text-base font-bold tracking-normal text-teks-sekunder sm:text-lg">
                {siteConfig.namaSekolah}
              </span>
              {siteConfig.hero.judul}
            </h1>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-teks-sekunder sm:text-lg">
              {siteConfig.hero.deskripsi}
            </p>

            <div className="hero-stagger mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#spmb"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-jingga px-7 text-base font-semibold text-putih shadow-sm transition-colors hover:bg-jingga-gelap"
              >
                {siteConfig.hero.tombolUtama}
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="#program"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-hijau bg-putih px-7 text-base font-semibold text-hijau transition-colors hover:bg-hijau-muda"
              >
                {siteConfig.hero.tombolKedua}
              </a>
            </div>
          </div>

          {/* Kolom Visual Bulat (pas untuk logo bulat) */}
          <div className="hero-visual relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-hijau-muda"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-24 w-24 rounded-full bg-lembayung/35"
            />
            <FotoSlot
              src={siteConfig.hero.foto.src}
              alt={siteConfig.hero.foto.alt}
              width={560}
              height={560}
              loading="eager"
              objectFit="contain"
              bgClass="bg-putih"
              className="relative aspect-square w-full rounded-full shadow-[var(--shadow-kartu)]"
            />
          </div>
        </div>
      </div>

      <OmbakPemisah className="text-hijau-muda" />
    </section>
  );
}
