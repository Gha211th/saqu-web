import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/config";
import { gsap, useGSAP } from "../utils/gsap";
import FotoSlot from "./FotoSlot";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

const JUMLAH_AWAL_HP = 3;
const TAMBAHAN_PER_KLIK = 2;

export default function Galeri() {
  const containerRef = useRef(null);
  const tombolTutupRef = useRef(null);
  const [indeksAktif, setIndeksAktif] = useState(null);
  const [jumlahTampilHp, setJumlahTampilHp] = useState(JUMLAH_AWAL_HP);

  const daftarFoto = siteConfig.galeri;
  const fotoAktif = indeksAktif !== null ? daftarFoto[indeksAktif] : null;
  const masihAdaFoto = jumlahTampilHp < daftarFoto.length;

  const tutupLightbox = useCallback(() => {
    setIndeksAktif(null);
  }, []);

  const fotoSebelumnya = useCallback(() => {
    setIndeksAktif((prev) =>
      prev === null ? null : (prev - 1 + daftarFoto.length) % daftarFoto.length
    );
  }, [daftarFoto.length]);

  const fotoBerikutnya = useCallback(() => {
    setIndeksAktif((prev) =>
      prev === null ? null : (prev + 1) % daftarFoto.length
    );
  }, [daftarFoto.length]);

  const lihatLebihBanyak = () => {
    setJumlahTampilHp((prev) => Math.min(prev + TAMBAHAN_PER_KLIK, daftarFoto.length));
  };

  // Navigasi keyboard & kunci scroll latar saat lightbox terbuka
  useEffect(() => {
    if (indeksAktif === null) return undefined;
    const sebelumnyaOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    tombolTutupRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") tutupLightbox();
      if (event.key === "ArrowLeft") fotoSebelumnya();
      if (event.key === "ArrowRight") fotoBerikutnya();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = sebelumnyaOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [indeksAktif, tutupLightbox, fotoSebelumnya, fotoBerikutnya]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const kartuTerlihat = gsap.utils
          .toArray(".galeri-item")
          .filter((el) => el.offsetParent !== null);

        if (kartuTerlihat.length === 0) return;

        gsap.from(kartuTerlihat, {
          scale: 0.94,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".galeri-grid",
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
      id="galeri"
      ref={containerRef}
      className="scroll-mt-18 bg-krem py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
            Dokumentasi Kegiatan
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
            Galeri Sekolah Alam
          </h2>
          <span className="garis-kuning mt-4" aria-hidden="true" />
          <p className="mt-4 text-base text-teks-sekunder">
            Klik kotak dokumentasi untuk melihat tampilan lebih besar.
          </p>
        </div>

        {/* Grid Seragam Landscape (1 kolom di HP, 2 kolom tablet, 3 kolom desktop) */}
        <div className="galeri-grid mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {daftarFoto.map((foto, index) => {
            const tersembunyiDiHp = index >= jumlahTampilHp;
            return (
              <button
                key={foto.id}
                type="button"
                onClick={() => setIndeksAktif(index)}
                aria-label={`Buka pratinjau: ${foto.keterangan}`}
                className={`galeri-item group w-full overflow-hidden rounded-2xl border border-garis bg-putih p-1.5 text-left shadow-[var(--shadow-kartu)] transition-shadow hover:shadow-[var(--shadow-kartu-hover)] ${
                  tersembunyiDiHp ? "hidden md:block" : "block"
                }`}
              >
                <FotoSlot
                  src={foto.src}
                  alt={foto.alt}
                  width={600}
                  height={450}
                  className={`${foto.rasio} w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]`}
                />
                <span className="block px-2.5 pt-2.5 pb-1.5 font-heading text-sm font-bold text-teks">
                  {foto.keterangan}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tombol Muat Tambahan Khusus HP (tambah 2 konten tiap klik) */}
        {masihAdaFoto && (
          <div className="mt-8 flex flex-col items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={lihatLebihBanyak}
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-hijau bg-putih px-7 text-sm font-semibold text-hijau shadow-xs transition-colors hover:bg-hijau-muda"
            >
              Lihat kegiatan lebih banyak
            </button>
            <span className="text-xs font-medium text-teks-sekunder">
              Menampilkan {jumlahTampilHp} dari {daftarFoto.length} kegiatan
            </span>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {fotoAktif && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto: ${fotoAktif.keterangan}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-teks/80 p-4 backdrop-blur-xs"
          onClick={tutupLightbox}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-putih p-4 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-heading text-base font-extrabold text-hijau sm:text-lg">
                {fotoAktif.keterangan}
                <span className="ml-2 text-sm font-medium text-teks-sekunder">
                  ({indeksAktif + 1}/{daftarFoto.length})
                </span>
              </p>
              <button
                ref={tombolTutupRef}
                type="button"
                onClick={tutupLightbox}
                aria-label="Tutup tampilan besar"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-garis bg-krem text-teks transition-colors hover:bg-hijau-muda"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <FotoSlot
              src={fotoAktif.src}
              alt={fotoAktif.alt}
              width={960}
              height={720}
              loading="eager"
              className="aspect-[4/3] w-full rounded-xl"
            />

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={fotoSebelumnya}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-garis bg-krem px-4 text-sm font-semibold text-hijau transition-colors hover:bg-hijau-muda"
              >
                <ChevronLeftIcon className="h-5 w-5" />
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={fotoBerikutnya}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-garis bg-krem px-4 text-sm font-semibold text-hijau transition-colors hover:bg-hijau-muda"
              >
                Berikutnya
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
