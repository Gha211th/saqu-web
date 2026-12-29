import { useEffect, useState } from "react";
import { buatLinkWa, siteConfig } from "../data/config";
import { CloseIcon, WhatsAppIcon } from "./Icons";

/**
 * Bar bawah melayang khusus HP (mobile).
 * Berisi tombol "Daftar SPMB" dan "WhatsApp" (memunculkan pilihan KB, TK, SD).
 */
export default function TombolMelayang() {
  const [pilihanTerbuka, setPilihanTerbuka] = useState(false);

  useEffect(() => {
    if (!pilihanTerbuka) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPilihanTerbuka(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pilihanTerbuka]);

  return (
    <div className="md:hidden">
      {/* Lembar pilihan WhatsApp KB / TK / SD */}
      {pilihanTerbuka && (
        <div
          className="fixed inset-0 z-40 bg-teks/50 backdrop-blur-xs"
          onClick={() => setPilihanTerbuka(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pilih kontak WhatsApp jenjang"
            className="absolute right-3 bottom-22 left-3 rounded-2xl border border-garis bg-putih p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading text-base font-extrabold text-hijau">
                Pilih Admin WhatsApp
              </p>
              <button
                type="button"
                onClick={() => setPilihanTerbuka(false)}
                aria-label="Tutup pilihan WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-hijau-muda text-hijau"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <ul className="grid gap-2">
              {siteConfig.jenjang.map((item) => {
                const urlWa = buatLinkWa(item.linkWa, item.pesanWa);
                return (
                  <li key={item.id}>
                    {urlWa ? (
                      <a
                        href={urlWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setPilihanTerbuka(false)}
                        className="flex min-h-12 items-center justify-between rounded-xl border border-garis bg-krem px-4 py-2.5 text-sm font-semibold text-teks transition-colors hover:bg-hijau-muda"
                      >
                        <span>
                          {item.kode} ({item.nama})
                        </span>
                        <span className="flex items-center gap-1.5 text-hijau">
                          <WhatsAppIcon className="h-4 w-4" />
                          {item.nomorWa}
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="flex min-h-12 w-full items-center justify-between rounded-xl border border-garis bg-krem px-4 py-2.5 text-sm font-semibold text-teks-sekunder"
                      >
                        <span>
                          {item.kode} ({item.nama})
                        </span>
                        <span>Segera tersedia</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Bar Bawah Melayang */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-garis bg-putih/95 px-3 py-2.5 shadow-[0_-6px_20px_-8px_rgba(36,49,39,0.16)] backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#spmb"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-jingga px-4 text-sm font-semibold text-putih shadow-sm transition-colors hover:bg-jingga-gelap"
          >
            {siteConfig.hero.tombolUtama}
          </a>
          <button
            type="button"
            onClick={() => setPilihanTerbuka((prev) => !prev)}
            aria-expanded={pilihanTerbuka}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-hijau px-4 text-sm font-semibold text-putih shadow-sm transition-colors hover:bg-hijau-gelap"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
