"use client";

import JogoMemoria from "@/components/jogo-memoria/jogo-memoria";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/hero";
import SobreJessica from "@/components/sections/sobre-jessica";
import SobrePersona from "@/components/sections/sobre-persona";
import Products from "@/components/sections/products";
import WhatsappButton from "@/components/sections/WhatsappButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <SobrePersona />
        <SobreJessica />
        <Products />
        <JogoMemoria/>
      </main>
      <WhatsappButton />
      <Footer />
    </>
  );
}
