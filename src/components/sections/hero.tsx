import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="inicio" className="bg-brand-blue py-16 md:py-24 scroll-mt-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="flex-1 max-w-2xl">
          
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-text-main"></span>
            <span className="font-bold text-sm tracking-widest uppercase text-text-main">
              Bem-vindos ao Mundo da Sandrinha
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-nunito font-black text-text-main mb-6 leading-tight">
            Aprender sobre Diabetes nunca foi tão divertido!
          </h1>
          
          <div className="border-l-2 border-text-main/50 pl-4 mb-10 space-y-2">
            <p className="text-text-main/80 text-lg font-medium">
              A Sandrinha nasceu para ajudar crianças e famílias a compreenderem o diabetes de forma simples, acolhedora e lúdica.
            </p>
            <p className="text-text-main/80 text-lg font-medium">
              Aqui, o cuidado vira aprendizado - e o aprendizado vira autonomia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            
            <Button variant="primary" href="#produtos">
              Explorar Produtos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Button>

            <Button variant="outline" href="#diversao">
              Jogar Agora
            </Button>

          </div>
          
        </div> 

        <div className="flex-1 w-full flex justify-center items-center mt-10 md:mt-0">
          
          <div className="relative w-full max-w-[415px] aspect-[415/623] overflow-hidden mx-auto">
            <Image
              src="/sandrinha-ilustracao.png"
              alt="Sandrinha segurando uma boneca"
              fill
              sizes="(max-width: 768px) 100vw, 415px"
              className="object-cover object-bottom" 
              priority
            />
          </div>

        </div>

      </div>
    </section>
  );
}
