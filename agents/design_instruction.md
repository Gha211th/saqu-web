# PRD & Design Instruction

## Landing Page Sekolah Alam Quwwatul Ummah (KBIT, TKIT, SDIT)

> Instruksi untuk AI builder: bangun **satu landing page statis** berbahasa Indonesia sesuai dokumen ini. Jangan menambah backend, database, login, atau CMS. Jangan mengarang data (prestasi, jumlah siswa, testimoni, akreditasi, biaya, alamat).

---

## 1. Ringkasan produk

**Visi website**
Menjadi sarana informasi Sekolah Alam Quwwatul Ummah yang informatif, mudah diakses, dan membantu masyarakat mengenal sekolah.

**Misi website**

1. Menyajikan profil, kegiatan, dan kontak sekolah secara jelas di satu tempat.
2. Menampilkan suasana belajar khas sekolah alam lewat dokumentasi kegiatan.
3. Mempermudah calon wali murid mendaftar melalui tautan formulir SPMB.

_Visi dan misi di atas adalah milik website, bukan visi-misi sekolah. Jangan ditampilkan di halaman._

**Pengguna utama:** orang tua calon murid KB, TK, dan SD, sebagian besar membuka lewat HP.

**Tujuan terukur:** pengunjung menemukan info SPMB dan kontak dalam waktu kurang dari 1 menit di HP.

**Kenapa statis:** informasi jarang berubah, biaya murah, mudah dirawat, ringan, dan sesuai skala sekolah.

## 2. Teknis

- React + Tailwind CSS, animasi dengan GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`).
- Satu halaman dengan navigasi gulir ke tiap bagian.
- Semua data yang bisa berubah disimpan di satu file `src/data/config.js`: tahun ajaran, tanggal pendaftaran, nomor WhatsApp, link Google Form, link medsos, alamat, daftar foto.
- Teks website: Bahasa Indonesia.

## 3. Warna (aturan 60-30-10)

Diturunkan dari logo (hijau, jingga, kuning, biru keunguan), dengan tingkat kecerahan diturunkan agar tidak menyilaukan.

| Porsi   | Peran | Warna             | Hex       | Dipakai untuk                            |
| ------- | ----- | ----------------- | --------- | ---------------------------------------- |
| **60%** | Dasar | Krem lembut       | `#FAF8F1` | Latar halaman                            |
|         |       | Putih             | `#FFFFFF` | Kartu                                    |
| **30%** | Utama | Hijau daun tua    | `#2F6B45` | Judul, navbar aktif, blok bagian, footer |
|         |       | Hijau sangat muda | `#E8F0E4` | Latar selang-seling antarbagian          |
|         |       | Hijau gelap       | `#234F34` | Footer, hover                            |
| **10%** | Aksen | Jingga bata       | `#B4551A` | Tombol utama (Daftar SPMB)               |
|         |       | Jingga gelap      | `#974514` | Hover tombol utama                       |

**Warna dekoratif** (bagian dari porsi 10%, sangat sedikit): kuning `#F2C94C` untuk garis bawah judul dan badge; biru lembayung `#A9A8D8` untuk ornamen. Keduanya tidak boleh dipakai sebagai warna teks di latar terang.

**Teks:** utama `#243127`, sekunder `#53625A`.

**Aturan**

- Teks putih hanya di atas hijau tua, hijau gelap, atau jingga.
- Di atas kuning, gunakan teks `#243127`.
- Jingga hanya untuk ajakan bertindak, supaya mata langsung tertuju ke sana.
- Tanpa gradasi mencolok, tanpa warna neon.

## 4. Tipografi dan gaya

- Judul: **Nunito** (700-800). Isi: **Poppins** atau Nunito (400-500).
- Ukuran isi minimal 16px. Judul utama sekitar 34px di HP dan 56px di desktop.
- Nuansa: alami, hangat, ramah anak, rapi.
- Sudut membulat (kartu 16px, tombol pill), bayangan tipis.
- Ornamen sederhana: daun, garis ombak seperti pada logo, bentuk organik. Jangan berlebihan.
- Jarak antarbagian lega: 64px di HP, 112px di desktop.
- Lebar konten maksimal sekitar 1152px.

## 5. Susunan halaman

Layout tiap bagian dibuat bervariasi agar tidak monoton.

### 5.1 Navbar (menempel di atas)

Logo SITAQUMMA + "Sekolah Alam Quwwatul Ummah". Menu: Tentang, Program, Galeri, SPMB, Kontak. Tombol "Daftar SPMB". Di HP memakai menu hamburger.

### 5.2 Hero

_Layout: dua kolom (teks kiri, foto kanan berbentuk organik). Di HP ditumpuk._

- Label: `KBIT · TKIT · SDIT`
- Judul: **Belajar, Bertumbuh, dan Berkarya Bersama Alam!**
- Teks: Mari menjadi bagian dari keluarga besar Sekolah Alam Quwwatul Ummah.
- Tombol utama: **Daftar SPMB**. Tombol kedua: **Lihat Program**.
- Badge: SPMB 2027/2028 telah dibuka.

### 5.3 Tentang sekolah

_Layout: foto dan teks bersebelahan._
Teks sementara (perlu disetujui sekolah): "Sekolah Alam Quwwatul Ummah adalah sekolah Islam terpadu berbasis alam. Anak diajak belajar langsung dari lingkungan sekitar, sambil dibimbing dalam akhlak dan Al-Qur'an."

### 5.4 Empat pilar

_Layout: 4 kartu berikon (4 kolom desktop, 2 kolom HP)._
Akhlakul Karimah, Leadership, Berpikir Ilmiah, Entrepreneur.

### 5.5 Jenjang

_Layout: 3 kartu besar dengan foto._
| Kartu | Nama | Tombol |
|---|---|---|
| KB | KBIT | Tanya via WhatsApp |
| TK | TKIT | Tanya via WhatsApp |
| SD | SDIT | Tanya via WhatsApp |

Jangan menulis rentang usia atau biaya.

### 5.6 Program dan kegiatan

_Layout: 4 kelompok dalam grid tidak seragam (bento). Di HP satu kolom._
| Kelompok | Program |
|---|---|
| Al-Qur'an | Tahfidz & Tartil (Metode Ummi) |
| Belajar dari Alam | Belajar Berbasis Alam (BBA), Outing Class, Outbound, Berkebun, Berternak |
| Sains dan Bakat | Science Fair, Bereksperimen, Talent Mapping, Cooking Class, Market Day, Renang, Sekolah Alam Students Scout |
| Bersama Orang Tua | Parenting Class, Home Visit |

### 5.7 Galeri dokumentasi

_Layout: grid masonry 6-9 foto (3 kolom desktop, 2 kolom HP)._ Klik foto membuka tampilan besar (lightbox) dengan tombol tutup dan geser.

### 5.8 SPMB

_Layout: blok latar hijau tua, alur sebagai timeline (horizontal di desktop, vertikal di HP)._

- Judul: Sistem Penerimaan Murid Baru 2027/2028
- Gelombang 1: **1 Desember 2026 - 21 Januari 2027**
- Alur: 1. Pendaftaran, 2. Wawancara & Observasi, 3. Pengumuman, 4. Daftar Ulang, 5. Orientasi Wali Murid Baru
- Tombol: **Isi Formulir Pendaftaran** (link Google Form, dibuka di tab baru)

### 5.9 Kontak dan media sosial

_Layout: daftar kontak di kiri, peta di kanan._
| Jenjang | Nomor | Link |
|---|---|---|
| KB | 0822-6572-9637 | https://wa.me/6282265729637 |
| TK | 0889-5294-359 | https://wa.me/628895294359 |
| SD | 0853-2711-0410 | https://wa.me/6285327110410 |

- YouTube dan Instagram: Sekolah Alam Quwwatul Ummah
- Facebook: Sekolah Alam Quwwatul Ummah Kedungtuban
- Alamat dan peta: tampilkan kotak "Alamat menyusul".

### 5.10 Footer

Logo, nama sekolah, menu singkat, ikon media sosial, dan hak cipta 2026.

### Tombol melayang di HP

Bar bawah berisi **Daftar SPMB** dan **WhatsApp** (memunculkan pilihan KB, TK, SD). Beri jarak agar tidak menutupi konten.

## 6. Foto dummy

- Pakai kotak yang dikasih icon picture ditengahnya
- Beri label kecil **"Foto ilustrasi"** pada setiap foto dummy.
- Jika gambar gagal dimuat, tampilkan kotak hijau muda bertuliskan "Foto menyusul".
- Path foto diatur di `config.js` agar mudah diganti.
- Logo: gunakan file logo yang diunggah. Jangan digambar ulang atau diubah warnanya.

## 7. Animasi (GSAP)

| Bagian                  | Gerak                                | Durasi    |
| ----------------------- | ------------------------------------ | --------- |
| Hero                    | Judul, teks, tombol muncul berurutan | 0,6 detik |
| Pilar, jenjang, program | Fade naik bergantian saat digulir    | 0,5 detik |
| Galeri                  | Fade dan sedikit membesar            | 0,5 detik |
| Timeline SPMB           | Langkah 1-5 muncul satu per satu     | 0,4 detik |

- Animasi hanya berjalan sekali.
- Tanpa layar loading dan tanpa pembajakan gulir.
- Ikuti `prefers-reduced-motion`: matikan animasi.
- Konten tetap terlihat bila animasi gagal.

## 8. Responsif dan aksesibilitas

- Mobile-first. Uji di lebar 360px, 768px, 1024px, dan 1440px.
- Tidak boleh ada gulir ke samping.
- Area sentuh tombol minimal 44px.
- Kontras teks memenuhi WCAG AA.
- Semua foto punya teks alternatif.
- Menu dan lightbox bisa dipakai dengan keyboard.
- Foto dikompres dan dimuat bertahap (lazy load), kecuali foto hero.

## 9. Data yang belum ada

Tulis sebagai isian kosong di `config.js`. Jika link kosong, tombol tetap terlihat dengan keterangan "Segera tersedia" dan tidak bisa diklik.

- [ ] Link Google Form
- [ ] Link YouTube, Instagram, Facebook
- [ ] Alamat lengkap dan Google Maps
- [ ] Foto kegiatan asli (dengan izin orang tua)
- [ ] Profil sekolah yang disetujui
- [ ] Konfirmasi nomor aktif di WhatsApp
- [ ] Konfirmasi BBA, Renang, dan Students Scout masih berjalan, serta berlaku untuk jenjang mana

## 10. Kriteria selesai

- [ ] Semua bagian pada poin 5 tampil
- [ ] Komposisi warna mengikuti 60-30-10
- [ ] Tombol WhatsApp membuka nomor yang benar
- [ ] Info SPMB dan kontak ditemukan kurang dari 1 menit di HP
- [ ] Data penting bisa diubah hanya lewat `config.js`
- [ ] Rapi di HP, tablet, dan desktop
