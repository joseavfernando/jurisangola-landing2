import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatWeDo from "@/components/WhatWeDo";
import Values from "@/components/Values";
import Library from "@/components/Library";
import Activities from "@/components/Activities";
import Donate from "@/components/Donate";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <WhatWeDo />
      <Values />
      <Library />
      <Activities />
      <Donate />
      <Contact />
      <Footer />
    </main>
  );
}