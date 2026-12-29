import logoSaqu from "../assets/logo_saqu.jpeg";
import logoSaqu2 from "../assets/logo_saqu_2.png";
import schoolPic1 from "../assets/sekolah_1.webp";
import fotoBelajarQuran from "../assets/alquran.webp";
import fotoBelajarTerbuka from "../assets/belajar_terbuka.webp";
import fotoBerkebun from "../assets/berkebun.webp";
import fotoTernak from "../assets/berternak.webp";
import fotoCookingClass from "../assets/cooking_class.webp";
import fotoEksperimen from "../assets/eksperimen.webp";
import fotoMarketDay from "../assets/marketday.webp";
import fotoOutbound from "../assets/outbound.webp";
import fotoOuting from "../assets/outing.webp";
import fotoKB from "../assets/KBIT.webp";
import fotoTK from "../assets/TKIT.jpg.webp";
import fotoSD from "../assets/SDIT.jpg.webp";

/**
 * Konfigurasi terpusat website Sekolah Alam Quwwatul Ummah.
 * Semua data yang dapat berubah (tahun ajaran, link Google Form, nomor WA,
 * medsos, alamat, dan daftar foto) cukup diperbarui di file ini saja.
 *
 * Catatan: jika suatu link dibiarkan kosong (""), tombol tetap ditampilkan
 * dengan keterangan "Segera tersedia" dan tidak dapat diklik.
 * Untuk gambar di dalam src/assets/, wajib di-import di bagian atas file
 * (jangan ditulis sebagai teks string path biasa).
 */

export const siteConfig = {
  namaSekolah: "Sekolah Alam Quwwatul Ummah",
  singkatanLogo: "SITAQUMMA",
  labelJenjang: "KBIT · TKIT · SDIT",
  tahunHakCipta: 2026,

  logoSrc: logoSaqu,
  logoAlt: "Logo SITAQUMMA Sekolah Alam Quwwatul Ummah",

  // Bagian Hero
  hero: {
    badge: "SPMB 2027/2028 telah dibuka",
    judul: "Belajar, Bertumbuh, dan Berkarya Bersama Alam!",
    deskripsi:
      "Mari menjadi bagian dari keluarga besar Sekolah Alam Quwwatul Ummah.",
    tombolUtama: "Daftar SPMB",
    tombolKedua: "Lihat Program",
    foto: {
      src: logoSaqu2,
      alt: "Ilustrasi suasana belajar anak di lingkungan alam Sekolah Alam Quwwatul Ummah",
    },
  },

  // Bagian Tentang (teks sementara — perlu persetujuan akhir dari sekolah)
  tentang: {
    judul: "Tentang Sekolah",
    subjudul: "Mengenal Sekolah Alam Quwwatul Ummah",
    paragraf:
      "Sekolah Alam Quwwatul Ummah adalah sekolah Islam terpadu berbasis alam. Anak diajak belajar langsung dari lingkungan sekitar, sambil dibimbing dalam akhlak dan Al-Qur'an.",
    foto: {
      src: schoolPic1,
      alt: "Ilustrasi kegiatan belajar bersama di Sekolah Alam Quwwatul Ummah",
    },
  },

  // Bagian 4 Pilar (layout 4 kartu berikon)
  pilar: [
    {
      id: "akhlak",
      ikon: "heart",
      nama: "Akhlakul Karimah",
      deskripsi:
        "Membiasakan adab, rasa hormat, dan sikap peduli dalam keseharian.",
    },
    {
      id: "leadership",
      ikon: "compass",
      nama: "Leadership",
      deskripsi:
        "Melatih kemandirian, keberanian tampil, serta tanggung jawab bersama.",
    },
    {
      id: "ilmiah",
      ikon: "flask",
      nama: "Berpikir Ilmiah",
      deskripsi:
        "Menumbuhkan rasa ingin tahu lewat pengamatan dan eksplorasi langsung.",
    },
    {
      id: "entrepreneur",
      ikon: "sprout",
      nama: "Entrepreneur",
      deskripsi:
        "Mengenalkan kreativitas, kerja sama, dan semangat berkarya sejak dini.",
    },
  ],

  // Bagian Jenjang (tanpa rentang usia & biaya)
  jenjang: [
    {
      id: "kb",
      kode: "KB",
      nama: "KBIT",
      labelLengkap: "Kelompok Bermain Islam Terpadu",
      deskripsi:
        "Lingkungan bermain dan belajar yang hangat untuk menumbuhkan kecintaan pada alam dan kebiasaan baik.",
      nomorWa: "0822-6572-9637",
      linkWa: "https://wa.me/6282265729637",
      pesanWa:
        "Assalamu'alaikum, saya ingin bertanya informasi mengenai KBIT Sekolah Alam Quwwatul Ummah.",
      foto: {
        src: fotoKB,
        alt: "Ilustrasi kegiatan jenjang KBIT Sekolah Alam Quwwatul Ummah",
      },
    },
    {
      id: "tk",
      kode: "TK",
      nama: "TKIT",
      labelLengkap: "Taman Kanak-Kanak Islam Terpadu",
      deskripsi:
        "Pendampingan tumbuh kembang anak melalui aktivitas kreatif, eksplorasi alam, dan pembiasaan ibadah.",
      nomorWa: "0889-5294-359",
      linkWa: "https://wa.me/628895294359",
      pesanWa:
        "Assalamu'alaikum, saya ingin bertanya informasi mengenai TKIT Sekolah Alam Quwwatul Ummah.",
      foto: {
        src: fotoTK,
        alt: "Ilustrasi kegiatan jenjang TKIT Sekolah Alam Quwwatul Ummah",
      },
    },
    {
      id: "sd",
      kode: "SD",
      nama: "SDIT",
      labelLengkap: "Sekolah Dasar Islam Terpadu",
      deskripsi:
        "Pembelajaran terpadu yang mengaitkan Al-Qur'an, akhlak, sains, dan pengalaman langsung di lingkungan sekitar.",
      nomorWa: "0853-2711-0410",
      linkWa: "https://wa.me/6285327110410",
      pesanWa:
        "Assalamu'alaikum, saya ingin bertanya informasi mengenai SDIT Sekolah Alam Quwwatul Ummah.",
      foto: {
        src: fotoSD,
        alt: "Ilustrasi kegiatan jenjang SDIT Sekolah Alam Quwwatul Ummah",
      },
    },
  ],

  // Bagian Program & Kegiatan (layout bento 4 kelompok)
  program: [
    {
      id: "alquran",
      judul: "Al-Qur'an",
      ikon: "book",
      ukuran: "wide", // untuk variasi grid bento di desktop
      daftar: ["Tahfidz & Tartil (Metode Ummi)"],
    },
    {
      id: "alam",
      judul: "Belajar dari Alam",
      ikon: "leaf",
      ukuran: "tall",
      daftar: [
        "Belajar Berbasis Alam (BBA)",
        "Outing Class",
        "Outbound",
        "Berkebun",
        "Berternak",
      ],
    },
    {
      id: "sains",
      judul: "Sains dan Bakat",
      ikon: "sparkles",
      ukuran: "large",
      daftar: [
        "Science Fair",
        "Bereksperimen",
        "Talent Mapping",
        "Cooking Class",
        "Market Day",
        "Renang",
        "Sekolah Alam Students Scout",
      ],
    },
    {
      id: "ortu",
      judul: "Bersama Orang Tua",
      ikon: "users",
      ukuran: "normal",
      daftar: ["Parenting Class", "Home Visit"],
    },
  ],

  // Bagian Galeri Dokumentasi (rasio seragam landscape, placeholder sampai foto berizin tersedia)
  galeri: [
    {
      id: "galeri-1",
      src: fotoBelajarTerbuka,
      alt: "Ilustrasi dokumentasi kegiatan belajar di ruang terbuka",
      keterangan: "Belajar di ruang terbuka",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-2",
      src: fotoBerkebun,
      alt: "Ilustrasi dokumentasi kegiatan berkebun bersama",
      keterangan: "Kegiatan berkebun",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-3",
      src: fotoEksperimen,
      alt: "Ilustrasi dokumentasi kegiatan eksperimen sains sederhana",
      keterangan: "Eksperimen sains",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-4",
      src: fotoBelajarQuran,
      alt: "Ilustrasi dokumentasi kegiatan mengaji Al-Qur'an",
      keterangan: "Pembelajaran Al-Qur'an",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-5",
      src: fotoOutbound,
      alt: "Ilustrasi dokumentasi kegiatan outbound dan kerja sama tim",
      keterangan: "Outbound dan kekompakan",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-6",
      src: fotoMarketDay,
      alt: "Ilustrasi dokumentasi kegiatan Market Day",
      keterangan: "Market Day",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-7",
      src: fotoOuting,
      alt: "Ilustrasi dokumentasi kegiatan outing class",
      keterangan: "Outing Class",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-8",
      src: fotoCookingClass,
      alt: "Ilustrasi dokumentasi kegiatan memasak bersama di Cooking Class",
      keterangan: "Cooking Class",
      rasio: "aspect-[4/3]",
    },
    {
      id: "galeri-9",
      src: fotoTernak,
      alt: "Ilustrasi dokumentasi kegiatan berternak",
      keterangan: "Berternak",
      rasio: "aspect-[4/3]",
    },
  ],

  // Bagian SPMB
  spmb: {
    judul: "Sistem Penerimaan Murid Baru 2027/2028",
    tahunAjaran: "2027/2028",
    gelombang: "Gelombang 1",
    tanggalGelombang: "1 Desember 2026 - 21 Januari 2027",
    linkFormulir: "https://bit.ly/daftarsitaqummayuk", // Isi dengan URL Google Form resmi saat tersedia
    teksTombol: "Isi Formulir Pendaftaran",
    alur: [
      { nomor: 1, judul: "Pendaftaran" },
      { nomor: 2, judul: "Wawancara & Observasi" },
      { nomor: 3, judul: "Pengumuman" },
      { nomor: 4, judul: "Daftar Ulang" },
      { nomor: 5, judul: "Orientasi Wali Murid Baru" },
    ],
  },

  // Bagian Kontak & Media Sosial
  kontak: {
    judul: "Kontak & Media Sosial",
    deskripsi:
      "Silakan hubungi admin masing-masing jenjang melalui WhatsApp untuk informasi lebih lanjut.",
    alamat: "", // Isi alamat lengkap sekolah saat tersedia
    petaUrl:
      "https://www.google.com/maps/place/Sekolah+Alam+Quwwatul+Ummah+Kedungtuban+(Sitaquma)/data=!4m2!3m1!1s0x0:0xdb1253d49949b56d",
    petaEmbedUrl:
      "https://maps.google.com/maps?cid=15785771816456926573&hl=id&z=16&output=embed", // Bisa diganti URL resmi dari Google Maps (Bagikan -> Sematkan peta)
    medsos: [
      {
        id: "youtube",
        platform: "YouTube",
        namaAkun: "Sekolah Alam Quwwatul Ummah",
        url: "https://www.youtube.com/@SobatSAQU", // Isi link YouTube resmi
      },
      {
        id: "instagram",
        platform: "Instagram",
        namaAkun: "Sekolah Alam Quwwatul Ummah",
        url: "https://www.instagram.com/sekolahalamquwwatulummah/", // Isi link Instagram resmi
      },
      {
        id: "facebook",
        platform: "Facebook",
        namaAkun: "Sekolah Alam Quwwatul Ummah Kedungtuban",
        url: "https://www.facebook.com/share/1Ea5eq8e1x/", // Isi link Facebook resmi
      },
    ],
  },

  // Menu Navigasi
  menuNavigasi: [
    { label: "Tentang", href: "#tentang" },
    { label: "Program", href: "#program" },
    { label: "Galeri", href: "#galeri" },
    { label: "SPMB", href: "#spmb" },
    { label: "Kontak", href: "#kontak" },
  ],
};

/**
 * Helper untuk membuat tautan WhatsApp lengkap dengan pesan pembuka otomatis.
 */
export function buatLinkWa(linkDasar, pesan) {
  if (!linkDasar) return "";
  if (!pesan) return linkDasar;
  return `${linkDasar}?text=${encodeURIComponent(pesan)}`;
}
