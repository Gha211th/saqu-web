import Footer from "./components/Footer";
import Galeri from "./components/Galeri";
import Hero from "./components/Hero";
import Jenjang from "./components/Jenjang";
import Kontak from "./components/Kontak";
import Navbar from "./components/Navbar";
import Pilar from "./components/Pilar";
import Program from "./components/Program";
import Spmb from "./components/Spmb";
import Tentang from "./components/Tentang";
import TombolMelayang from "./components/TombolMelayang";

export default function App() {
  return (
    <div className="min-h-screen bg-krem pb-20 text-teks md:pb-0">
      {/* Tautan aksesibilitas keyboard untuk langsung menuju konten */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-kuning focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-teks"
      >
        Langsung ke konten utama
      </a>

      <Navbar />

      <main id="konten-utama">
        <Hero />
        <Tentang />
        <Pilar />
        <Jenjang />
        <Program />
        <Galeri />
        <Spmb />
        <Kontak />
      </main>

      <Footer />
      <TombolMelayang />
    </div>
  );
}
