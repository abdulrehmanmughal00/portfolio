import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Manifesto from "@/components/sections/Manifesto";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <MotionProvider>
      <div className="site-shell">
        <div className="grain" />
        <Header />
        <main>
          <Hero />
          <Intro />
          <Marquee />
          <Services />
          <Work />
          <Manifesto />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionProvider>
  );
}
