# Instruksi Front-End

**Instruksi desain (warna, layout, isi, animasi, responsif) ada di `design_instruction.md`. Ikuti file itu, jangan membuat desain sendiri.** Cara kerja ada di `agent_role.md`.

## 1. Stack
- Vite, React, Tailwind CSS: **sudah terpasang**. Cek versinya di `package.json` dan ikuti cara konfigurasi versi tersebut. Jangan pasang ulang.
- Animasi: `gsap` dan `@gsap/react` (pasang jika belum ada).
- Library lain harus disetujui dulu.
- Jika sudah ada kode dari Lovable, lanjutkan dari kode itu, jangan mulai dari nol tanpa persetujuan.

## 2. Struktur
```
src/
├── components/   # Navbar, Hero, Tentang, Pilar, Jenjang, Program,
│                 # Galeri, Spmb, Kontak, Footer, TombolMelayang
├── data/config.js
├── assets/
├── App.jsx
├── main.jsx
└── index.css
public/           # favicon, gambar share, robots.txt, sitemap.xml
```

## 3. Aturan kode
- Satu komponen per file, functional component.
- Semua data yang bisa berubah diambil dari `config.js`.
- Warna didefinisikan sekali sebagai token tema, tidak menulis hex berulang.
- Mobile-first.
- HTML semantik: `header`, `nav`, `main`, `section`, `footer`.
- Link tab baru memakai `rel="noopener noreferrer"`.

## 4. GSAP
- Gunakan `useGSAP` dengan `scope` agar animasi dibersihkan otomatis.
- Daftarkan `ScrollTrigger` satu kali.
- Pakai `gsap.from` agar konten tetap terlihat bila JavaScript gagal.
- Animasikan `transform` dan `opacity` saja.
- Gunakan `gsap.matchMedia` untuk menghormati `prefers-reduced-motion`.

## 5. SEO
Tujuan: website **mudah ditemukan**, terutama saat orang mencari "Sekolah Alam Quwwatul Ummah" dan "sekolah alam Kedungtuban". Peringkat teratas tidak bisa dijamin.

### Wajib
- `<html lang="id">`
- Title: `Sekolah Alam Quwwatul Ummah Kedungtuban | KB, TK, SD Islam`
- Meta description sekitar 150 karakter, memuat nama sekolah, lokasi, dan SPMB.
- Satu `h1` berisi nama sekolah (slogan boleh di dalamnya atau di bawahnya), lalu `h2` per bagian.
- Open Graph (judul, deskripsi, gambar 1200x630) agar rapi saat dibagikan di WhatsApp.
- Canonical, `robots.txt`, `sitemap.xml` (isi domain setelah ditentukan).
- Data terstruktur JSON-LD tipe `School`, hanya berisi data yang benar.
- `alt` deskriptif pada foto, nama file foto yang jelas.

### Prerender
React bawaan Vite merender halaman di browser. Buat HTML halaman sudah berisi teks saat build (prerender). Ajukan 2 opsi cara ke pemilik proyek sebelum memasang.

### Performa
- Gambar WebP, sebaiknya di bawah 200 KB, punya `width` dan `height`.
- Lazy load kecuali foto hero.
- Target Lighthouse mobile: Performance, Accessibility, SEO minimal 90.

## 6. Deployment
Repo GitHub, hosting Netlify atau Vercel (pemilik proyek yang memilih). Build: `npm run build`, folder hasil: `dist`.

## 7. Cek sebelum online
- [ ] `npm run build` tanpa error
- [ ] Rapi di lebar 360, 768, 1024, 1440px
- [ ] Semua tombol WhatsApp dan link benar
- [ ] Tidak ada data karangan
- [ ] Lighthouse sudah dijalankan

## 8. Setelah online (dikerjakan pemilik proyek)
- [ ] Daftarkan di Google Search Console dan kirim sitemap
- [ ] Minta sekolah membuat atau mengklaim Profil Bisnis Google (Google Maps)
- [ ] Pasang link website di Instagram, Facebook, YouTube, dan grup WhatsApp
