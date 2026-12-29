import { useRef } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import { CalendarIcon, ExternalLinkIcon } from "./Icons";
import { OmbakPemisah } from "./Ornamen";

export default function Spmb() {
  const containerRef = useRef(null);
  const { spmb } = siteConfig;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".spmb-step", {
          y: 22,
          opacity: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".spmb-timeline",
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
      id="spmb"
      ref={containerRef}
      className="scroll-mt-18 bg-hijau text-putih"
    >
      <OmbakPemisah className="text-krem" flip />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Judul & Info Gelombang */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-kuning px-4 py-1.5 text-xs font-bold tracking-wide text-teks sm:text-sm">
            <CalendarIcon className="h-4 w-4" />
            {spmb.gelombang}: {spmb.tanggalGelombang}
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold text-putih md:text-4xl lg:text-[42px]">
            {spmb.judul}
          </h2>
          <p className="mt-3 text-base text-putih/90">
            Ikuti tahapan pendaftaran berikut untuk bergabung bersama{" "}
            {siteConfig.namaSekolah}.
          </p>
        </div>

        {/* Timeline (vertikal di HP, horizontal di desktop) */}
        <ol className="spmb-timeline relative mt-12 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-5 lg:gap-4">
          {/* Garis penghubung horizontal (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-10 left-10 hidden h-0.5 bg-putih/30 lg:block"
          />

          {spmb.alur.map((langkah) => (
            <li
              key={langkah.nomor}
              className="spmb-step relative flex items-start gap-4 rounded-2xl bg-hijau-gelap/65 p-5 lg:flex-col lg:items-center lg:bg-transparent lg:p-2 lg:text-center"
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kuning font-heading text-lg font-extrabold text-teks shadow-sm">
                {langkah.nomor}
              </span>
              <span className="pt-2.5 font-heading text-base font-bold text-putih lg:pt-2 lg:text-lg">
                {langkah.judul}
              </span>
            </li>
          ))}
        </ol>

        {/* Tombol Formulir Pendaftaran */}
        <div className="mt-12 flex flex-col items-center gap-2.5 text-center">
          {spmb.linkFormulir ? (
            <a
              href={spmb.linkFormulir}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-jingga px-8 text-base font-semibold text-putih shadow-md transition-colors hover:bg-jingga-gelap"
            >
              {spmb.teksTombol}
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-jingga/70 px-8 text-base font-semibold text-putih"
              >
                {spmb.teksTombol}
              </button>
              <span className="text-sm font-medium text-putih/85">
                Segera tersedia
              </span>
            </>
          )}
        </div>
      </div>

      <OmbakPemisah className="text-krem" />
    </section>
  );
}
