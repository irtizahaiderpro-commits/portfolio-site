/* RISAVO Portfolio — Main page assembling all sections
   Design: Dark Luxury Brutalism meets Editorial Precision
   Palette: Obsidian #0A0B0F | Indigo #8B7CF6 | Warm White #F5F0E8 | Gold #C9A96E
   Fonts: Syne (display) + DM Sans (body) + DM Mono (labels)
*/
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import ROICalculator from "@/components/sections/ROICalculator";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Navbar from "@/components/Navbar";
import MarqueeTicker from "@/components/MarqueeTicker";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0B0F]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <Services />
        <Work />
        <Industries />
        <ROICalculator />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
