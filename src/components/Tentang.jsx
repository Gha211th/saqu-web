import { useRef } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import FotoSlot from "./FotoSlot";
import { GarisOmbakKecil } from "./Ornamen";

export default function Tentang() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".tentang-item", {
          y: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="tentang"
      ref={containerRef}
      className="scroll-mt-18 bg-hijau-muda py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Foto di kiri (desktop) */}
          <div className="tentang-item md:col-span-6">
            <div className="rounded-2xl bg-putih p-2.5 shadow-[var(--shadow-kartu)]">
              <FotoSlot
                src={siteConfig.tentang.foto.src}
                alt={siteConfig.tentang.foto.alt}
                width={720}
                height={520}
                className="aspect-[4/3] w-full rounded-xl"
              />
            </div>
          </div>

          {/* Teks di kanan (desktop) */}
          <div className="tentang-item md:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
              {siteConfig.tentang.judul}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
              {siteConfig.tentang.subjudul}
            </h2>
            <span className="garis-kuning mt-4" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-teks sm:text-lg">
              {siteConfig.tentang.paragraf}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <GarisOmbakKecil className="text-hijau/50" />
              <span className="text-sm font-medium text-teks-sekunder">
                {siteConfig.labelJenjang}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
