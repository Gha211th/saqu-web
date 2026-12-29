import { buatLinkWa, siteConfig } from "../data/config";
import {
  ExternalLinkIcon,
  MapPinIcon,
  SocialIcon,
  WhatsAppIcon,
} from "./Icons";

export default function Kontak() {
  const { kontak, jenjang } = siteConfig;

  return (
    <section
      id="kontak"
      className="scroll-mt-18 bg-krem py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-hijau uppercase">
            Hubungi Kami
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-hijau md:text-4xl">
            {kontak.judul}
          </h2>
          <span className="garis-kuning mt-4" aria-hidden="true" />
          <p className="mt-4 text-base text-teks-sekunder">
            {kontak.deskripsi}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Daftar WhatsApp & Medsos */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h3 className="font-heading text-xl font-extrabold text-hijau">
                WhatsApp Per Jenjang
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {jenjang.map((item) => {
                  const urlWa = buatLinkWa(item.linkWa, item.pesanWa);
                  return (
                    <li
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-garis bg-putih p-4 shadow-[var(--shadow-kartu)] lg:flex-row lg:items-center"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-hijau-muda px-2.5 py-0.5 text-xs font-bold text-hijau">
                          {item.kode} · {item.nama}
                        </span>
                        <p className="mt-1 font-heading text-lg font-extrabold text-teks">
                          {item.nomorWa}
                        </p>
                      </div>
                      {urlWa ? (
                        <a
                          href={urlWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-hijau px-5 text-sm font-semibold text-putih transition-colors hover:bg-hijau-gelap"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Chat WhatsApp
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          aria-disabled="true"
                          className="inline-flex min-h-11 items-center justify-center rounded-full bg-hijau-muda px-5 text-sm font-semibold text-teks-sekunder"
                        >
                          Segera tersedia
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xl font-extrabold text-hijau">
                Media Sosial
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {kontak.medsos.map((akun) => (
                  <li key={akun.id}>
                    {akun.url ? (
                      <a
                        href={akun.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full min-h-11 flex-col justify-between gap-3 rounded-2xl border border-garis bg-putih p-4 shadow-[var(--shadow-kartu)] transition-colors hover:border-hijau hover:bg-hijau-muda/40"
                      >
                        <div className="flex items-center justify-between text-hijau">
                          <SocialIcon id={akun.id} className="h-6 w-6" />
                          <ExternalLinkIcon className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="block font-heading text-sm font-extrabold text-teks">
                            {akun.platform}
                          </span>
                          <span className="block text-xs text-teks-sekunder">
                            {akun.namaAkun}
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div
                        aria-disabled="true"
                        className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-garis bg-putih p-4 opacity-90"
                      >
                        <div className="flex items-center justify-between text-hijau">
                          <SocialIcon id={akun.id} className="h-6 w-6" />
                          <span className="rounded-full bg-hijau-muda px-2.5 py-0.5 text-[11px] font-semibold text-teks-sekunder">
                            Segera tersedia
                          </span>
                        </div>
                        <div>
                          <span className="block font-heading text-sm font-extrabold text-teks">
                            {akun.platform}
                          </span>
                          <span className="block text-xs text-teks-sekunder">
                            {akun.namaAkun}
                          </span>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolom Kanan: Alamat & Peta */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-garis bg-putih shadow-[var(--shadow-kartu)]">
              <div className="flex items-center gap-2.5 border-b border-garis px-5 py-4">
                <MapPinIcon className="h-5 w-5 shrink-0 text-hijau" />
                <h3 className="font-heading text-lg font-extrabold text-hijau">
                  Lokasi Sekolah
                </h3>
              </div>

              {kontak.petaEmbedUrl ? (
                <div className="min-h-72 flex-1">
                  <iframe
                    src={kontak.petaEmbedUrl}
                    title={`Peta lokasi ${siteConfig.namaSekolah}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-72 w-full border-0"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="flex min-h-72 flex-1 flex-col items-center justify-center gap-3 bg-hijau-muda/70 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-putih text-hijau shadow-xs">
                    <MapPinIcon className="h-7 w-7" />
                  </div>
                  <p className="font-heading text-lg font-extrabold text-hijau">
                    Alamat menyusul
                  </p>
                  <p className="max-w-xs text-sm text-teks-sekunder">
                    Alamat lengkap dan tautan Google Maps akan ditambahkan
                    setelah dikonfirmasi oleh sekolah.
                  </p>
                </div>
              )}

              {(kontak.alamat || kontak.petaUrl) && (
                <div className="flex flex-col gap-3 border-t border-garis px-5 py-4">
                  {kontak.alamat && (
                    <p className="text-sm text-teks">{kontak.alamat}</p>
                  )}
                  {kontak.petaUrl && (
                    <a
                      href={kontak.petaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-hijau px-5 text-sm font-semibold text-putih transition-colors hover:bg-hijau-gelap"
                    >
                      Buka di Google Maps
                      <ExternalLinkIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
