import { useState } from "react";
import { ImagePlaceholderIcon } from "./Icons";

/**
 * Komponen serbaguna untuk foto & placeholder.
 * - Jika `src` kosong: menampilkan kotak dengan ikon gambar dan label "Foto ilustrasi".
 * - Jika `src` gagal dimuat: menampilkan kotak hijau muda bertuliskan "Foto menyusul".
 * - Gunakan `className` (mis. `aspect-square rounded-full`) serta `objectFit="contain"`
 *   untuk gambar berbentuk bulat atau logo agar tidak terpotong.
 */
export default function FotoSlot({
  src,
  alt,
  width = 800,
  height = 600,
  loading = "lazy",
  className = "",
  labelDummy = "Foto ilustrasi",
  tampilkanLabel = true,
  objectFit = "cover",
  bgClass = "bg-hijau-muda",
}) {
  const [gagalMuat, setGagalMuat] = useState(false);
  const kelasFit = objectFit === "contain" ? "object-contain" : "object-cover";

  if (src && !gagalMuat) {
    return (
      <div className={`relative overflow-hidden ${bgClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={loading === "eager" ? "sync" : "async"}
          onError={() => setGagalMuat(true)}
          className={`h-full w-full ${kelasFit}`}
        />
      </div>
    );
  }

  if (gagalMuat) {
    return (
      <div
        role="img"
        aria-label={`${alt} (foto menyusul)`}
        className={`relative flex flex-col items-center justify-center gap-2 bg-hijau-muda p-6 text-center text-hijau ${className}`}
      >
        <ImagePlaceholderIcon className="h-10 w-10 opacity-70" />
        <span className="font-heading text-sm font-bold">Foto menyusul</span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center gap-2 border border-garis bg-hijau-muda/85 p-6 text-center text-hijau ${className}`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-putih/85 text-hijau shadow-sm">
        <ImagePlaceholderIcon className="h-8 w-8" />
      </div>
      {tampilkanLabel && (
        <span className="rounded-full bg-putih/90 px-3 py-1 text-xs font-medium text-teks-sekunder shadow-xs">
          {labelDummy}
        </span>
      )}
    </div>
  );
}
