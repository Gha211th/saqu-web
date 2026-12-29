import { useRef } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import { PillarIcon } from "./Icons";
import { OmbakPemisah } from "./Ornamen";

export default function Pilar() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pilar-kartu", {
          y: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".pilar-grid",
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="bg-hijau-muda">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
            Nilai Utama
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
            Empat Pilar Pendidikan
          </h2>
          <span className="garis-kuning mt-4" aria-hidden="true" />
        </div>

        <div className="pilar-grid mt-10 grid grid-cols-2 gap-4 md:mt-12 md:gap-6 lg:grid-cols-4">
          {siteConfig.pilar.map((item) => (
            <article
              key={item.id}
              className="pilar-kartu flex flex-col rounded-2xl border border-garis/80 bg-putih p-5 shadow-[var(--shadow-kartu)] transition-shadow hover:shadow-[var(--shadow-kartu-hover)] sm:p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-hijau-muda text-hijau">
                <PillarIcon name={item.ikon} className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-extrabold text-hijau sm:text-xl">
                {item.nama}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-teks-sekunder sm:text-base">
                {item.deskripsi}
              </p>
            </article>
          ))}
        </div>
      </div>
      <OmbakPemisah className="text-krem" />
    </section>
  );
}
