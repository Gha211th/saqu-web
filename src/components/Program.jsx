import { useRef } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import { CheckCircleIcon, PillarIcon } from "./Icons";
import { OmbakPemisah } from "./Ornamen";

function kelasBento(ukuran) {
  switch (ukuran) {
    case "wide":
      return "md:col-span-2 lg:col-span-2";
    case "tall":
      return "md:col-span-1 lg:col-span-1 lg:row-span-2";
    case "large":
      return "md:col-span-1 lg:col-span-2";
    default:
      return "md:col-span-2 lg:col-span-3";
  }
}

function gayaKartu(id) {
  if (id === "alquran") {
    return "border-hijau bg-hijau text-putih";
  }
  return "border-garis bg-putih text-teks";
}

export default function Program() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".program-kartu", {
          y: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".program-grid",
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="program"
      ref={containerRef}
      className="scroll-mt-18 bg-hijau-muda"
    >
      <OmbakPemisah className="text-krem" flip />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
            Aktivitas Belajar
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
            Program dan Kegiatan
          </h2>
          <span className="garis-kuning mt-4" aria-hidden="true" />
        </div>

        {/* Grid Bento (1 kolom di HP, tidak seragam di tablet/desktop) */}
        <div className="program-grid mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.program.map((kelompok) => {
            const kartuGelap = kelompok.id === "alquran";
            return (
              <article
                key={kelompok.id}
                className={`program-kartu flex flex-col rounded-2xl border p-6 shadow-[var(--shadow-kartu)] transition-shadow hover:shadow-[var(--shadow-kartu-hover)] sm:p-7 ${kelasBento(
                  kelompok.ukuran
                )} ${gayaKartu(kelompok.id)}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      kartuGelap
                        ? "bg-putih/15 text-kuning"
                        : "bg-hijau-muda text-hijau"
                    }`}
                  >
                    <PillarIcon name={kelompok.ikon} className="h-6 w-6" />
                  </div>
                  <h3
                    className={`font-heading text-xl font-extrabold sm:text-2xl ${
                      kartuGelap ? "text-putih" : "text-hijau"
                    }`}
                  >
                    {kelompok.judul}
                  </h3>
                </div>

                <ul
                  className={`mt-5 grid gap-3 ${
                    kelompok.id === "sains"
                      ? "sm:grid-cols-2"
                      : kelompok.id === "ortu"
                      ? "sm:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {kelompok.daftar.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-base ${
                        kartuGelap ? "text-putih/95" : "text-teks"
                      }`}
                    >
                      <CheckCircleIcon
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          kartuGelap ? "text-kuning" : "text-hijau"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
      <OmbakPemisah className="text-krem" />
    </section>
  );
}
