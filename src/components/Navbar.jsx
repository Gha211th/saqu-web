import { useEffect, useState } from "react";
import { siteConfig } from "../data/config";
import { CloseIcon, ImagePlaceholderIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  // Tutup menu mobile saat tekan tombol Escape
  useEffect(() => {
    if (!menuTerbuka) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuTerbuka(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuTerbuka]);

  const tutupMenu = () => setMenuTerbuka(false);

  return (
    <header className="sticky top-0 z-40 border-b border-garis/80 bg-krem/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo & Nama Sekolah */}
        <a
          href="#beranda"
          className="flex min-h-11 items-center gap-3 rounded-xl focus-visible:outline-offset-4"
        >
          {siteConfig.logoSrc ? (
            <img
              src={siteConfig.logoSrc}
              alt={siteConfig.logoAlt}
              width="44"
              height="44"
              className="h-11 w-11 shrink-0 rounded-xl bg-putih object-contain p-0.5 ring-1 ring-garis/80"
            />
          ) : (
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-garis bg-hijau-muda text-hijau"
              title="Tempat logo SITAQUMMA (ganti lewat src/data/config.js)"
            >
              <ImagePlaceholderIcon className="h-5 w-5" />
            </span>
          )}
          <div className="leading-tight">
            <span className="block font-heading text-sm font-extrabold text-hijau sm:text-base">
              {siteConfig.namaSekolah}
            </span>
            <span className="block text-xs font-medium text-teks-sekunder">
              {siteConfig.singkatanLogo} · {siteConfig.labelJenjang}
            </span>
          </div>
        </a>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {siteConfig.menuNavigasi.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-teks transition-colors hover:bg-hijau-muda hover:text-hijau"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#spmb"
            className="ml-2 inline-flex min-h-11 items-center justify-center rounded-full bg-jingga px-5 text-sm font-semibold text-putih shadow-sm transition-colors hover:bg-jingga-gelap"
          >
            {siteConfig.hero.tombolUtama}
          </a>
        </nav>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMenuTerbuka((prev) => !prev)}
          aria-expanded={menuTerbuka}
          aria-controls="menu-mobile"
          aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-garis bg-putih text-hijau transition-colors hover:bg-hijau-muda lg:hidden"
        >
          {menuTerbuka ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Panel Navigasi Mobile */}
      {menuTerbuka && (
        <nav
          id="menu-mobile"
          aria-label="Navigasi mobile"
          className="border-t border-garis bg-krem px-4 pt-2 pb-5 shadow-md lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.menuNavigasi.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={tutupMenu}
                  className="flex min-h-11 items-center rounded-xl px-4 text-base font-medium text-teks transition-colors hover:bg-hijau-muda hover:text-hijau"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#spmb"
            onClick={tutupMenu}
            className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-jingga px-6 text-base font-semibold text-putih shadow-sm transition-colors hover:bg-jingga-gelap"
          >
            {siteConfig.hero.tombolUtama}
          </a>
        </nav>
      )}
    </header>
  );
}
