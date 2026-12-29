import { siteConfig } from "../data/config";
import { ImagePlaceholderIcon, SocialIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-hijau-gelap text-putih">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          {/* Logo & Nama */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {siteConfig.logoSrc ? (
                <img
                  src={siteConfig.logoSrc}
                  alt={siteConfig.logoAlt}
                  width="44"
                  height="44"
                  className="h-11 w-11 shrink-0 rounded-xl bg-putih object-contain p-1"
                />
              ) : (
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-putih/15 text-putih">
                  <ImagePlaceholderIcon className="h-5 w-5" />
                </span>
              )}
              <div>
                <p className="font-heading text-lg font-extrabold text-putih">
                  {siteConfig.namaSekolah}
                </p>
                <p className="text-xs text-putih/80">
                  {siteConfig.singkatanLogo} · {siteConfig.labelJenjang}
                </p>
              </div>
            </div>
          </div>

          {/* Menu Singkat */}
          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-4 md:justify-center"
          >
            {siteConfig.menuNavigasi.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-putih/90 transition-colors hover:text-kuning"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Ikon Media Sosial */}
          <div className="flex flex-wrap items-center gap-2.5 md:col-span-3 md:justify-end">
            {siteConfig.kontak.medsos.map((akun) =>
              akun.url ? (
                <a
                  key={akun.id}
                  href={akun.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${akun.platform} ${akun.namaAkun}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-putih/15 text-putih transition-colors hover:bg-kuning hover:text-teks"
                >
                  <SocialIcon id={akun.id} className="h-5 w-5" />
                </a>
              ) : (
                <span
                  key={akun.id}
                  aria-label={`${akun.platform} segera tersedia`}
                  title={`${akun.platform}: Segera tersedia`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-putih/10 text-putih/60"
                >
                  <SocialIcon id={akun.id} className="h-5 w-5" />
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-putih/15 pt-6 text-center text-sm text-putih/80">
          © {siteConfig.tahunHakCipta} {siteConfig.namaSekolah}. Hak cipta
          dilindungi.
        </div>
      </div>
    </footer>
  );
}
