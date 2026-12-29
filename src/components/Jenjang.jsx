import { useRef } from "react";
import { buatLinkWa, siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import FotoSlot from "./FotoSlot";
import { WhatsAppIcon } from "./Icons";

export default function Jenjang() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".jenjang-kartu", {
          y: 26,
          opacity: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".jenjang-grid",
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
      id="jenjang"
      ref={containerRef}
      className="scroll-mt-18 bg-krem py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
            Jenjang Pendidikan
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
            Pilihan Jenjang Sekolah
          </h2>
          <span className="garis-kuning mt-4" aria-hidden="true" />
        </div>

        <div className="jenjang-grid mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
          {siteConfig.jenjang.map((item) => {
            const urlWa = buatLinkWa(item.linkWa, item.pesanWa);
            return (
              <article
                key={item.id}
                className="jenjang-kartu flex flex-col overflow-hidden rounded-2xl border border-garis bg-putih shadow-[var(--shadow-kartu)] transition-shadow hover:shadow-[var(--shadow-kartu-hover)]"
              >
                <FotoSlot
                  src={item.foto.src}
                  alt={item.foto.alt}
                  width={600}
                  height={420}
                  className="aspect-[4/3] w-full rounded-none border-x-0 border-t-0"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-full bg-hijau-muda px-3 py-1 text-xs font-bold tracking-wide text-hijau">
                    {item.kode}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold text-hijau">
                    {item.nama}
                  </h3>
                  <p className="text-sm font-medium text-teks-sekunder">
                    {item.labelLengkap}
                  </p>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-teks">
                    {item.deskripsi}
                  </p>

                  {urlWa ? (
                    <a
                      href={urlWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-hijau px-5 text-sm font-semibold text-putih transition-colors hover:bg-hijau-gelap sm:text-base"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Tanya via WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-garis bg-hijau-muda px-5 text-sm font-semibold text-teks-sekunder"
                    >
                      Segera tersedia
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
