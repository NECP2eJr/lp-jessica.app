"use client";
import Image from "next/image";
export default function footer() {
  return (
  <section id="contato" className="bg-[#00033D] text-primary p-5">
    <div className="p-5 ml-10 mr-10">
      <h1 className="text-2xl font-bold mb-5">
        Mundo da Sandrinha
      </h1>
      <p className="text-primary/90 text-sm border-b-1 pb-6">
        Transformando o aprendizado sobre o diabetes em uma grande e divertida aventura para toda a família!
      </p>
    </div>
    <div className="flex flex-col gap-4 items-center">
      <Image 
      src="/logo-cp2-branco.png"
      alt="Logo"
      width={80}
      height={80}/>
      <p className="text-primary/90 font-sans mb-6 text-sm">Designed and made by CP2eJr</p>
      <p className="text-primary/90 font-sans text-sm">© 2026 All rights reserved</p>
    </div>
  </section>
  );
}
