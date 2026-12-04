import { useEffect } from "react";
import { ScrollTrigger, initSmoothScroll, destroySmoothScroll } from "@/lib/motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import CoffeeStory from "@/components/CoffeeStory";
import Menu from "@/components/Menu";
import Cafe from "@/components/Cafe";
import Story from "@/components/Story";
import Featured from "@/components/Featured";
import Gallery from "@/components/Gallery";
import Visit from "@/components/Visit";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function App() {
  useEffect(() => {
    initSmoothScroll();

    // Re-measure pinned sections once fonts and images settle
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      destroySmoothScroll();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Experience />
        <CoffeeStory />
        <Menu />
        <Cafe />
        <Story />
        <Featured />
        <Gallery />
        <Visit />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
