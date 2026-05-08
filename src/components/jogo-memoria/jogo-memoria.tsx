"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Carta = {
  id: number;
  imagem: string;
};

const imagens = [
  "/carta-seringa.jpg",
  "/carta-glicosimetro.jpg",
  "/carta-prato-saudavel.jpg",
  "/carta-diario-glicemia.jpg",
  "/carta-medico.jpg",
  "/carta-insulina.jpg",
];
const sementeInicial = 20260505;

function numeroDaSemente(semente: number, index: number): number {
  const valor = Math.sin(semente * (index + 1)) * 10000;

  return valor - Math.floor(valor);
}

function criarCartas(semente: number): Carta[] {
  return [...imagens, ...imagens]
    .map((imagem, id) => ({ id, imagem }))
    .sort((a, b) => numeroDaSemente(semente, a.id) - numeroDaSemente(semente, b.id));
}

export default function JogoMemoria() {
  const [cartas, setCartas] = useState<Carta[]>(() => criarCartas(sementeInicial));
  const [viradas, setViradas] = useState<number[]>([]);
  const [resolvidas, setResolvidas] = useState<number[]>([]);
  const [acertos, setAcertos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const jogoConcluido = resolvidas.length === cartas.length;

  const limparTempo = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const inicializarJogo = () => {
    limparTempo();
    setViradas([]);
    setResolvidas([]);
    setAcertos(0);
    setBloqueado(false);
    setCartas(criarCartas(Date.now()));
  };

  useEffect(() => {
    return limparTempo;
  }, []);

  const handleClique = (index: number) => {
    if (
      bloqueado ||
      !cartas[index] ||
      resolvidas.includes(index) ||
      viradas.includes(index) ||
      viradas.length === 2
    ) {
      return;
    }

    const novasViradas = [...viradas, index];
    setViradas(novasViradas);

    if (novasViradas.length !== 2) {
      return;
    }

    const [primeira, segunda] = novasViradas;

    if (cartas[primeira].imagem === cartas[segunda].imagem) {
      setResolvidas((prev) => [...prev, primeira, segunda]);
      setAcertos((prev) => prev + 1);
      setViradas([]);
      return;
    }

    setBloqueado(true);
    timeoutRef.current = window.setTimeout(() => {
      setViradas([]);
      setBloqueado(false);
      timeoutRef.current = null;
    }, 1000);
  };

  return (
    <section id="diversao" className="bg-brand-blue pt-15 pb-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-8">
        <h1 className="font-black font-nunito text-[40px] text-[#00033D]">Jogo Da Memória</h1>
        <span className="block border-b-2 pb-1 w-20 border-[#00033D]"></span>
      </div>

      <div className=" max-w-7xl mx-auto px-6 md:px-8 mb-10 flex flex-col lg:gap-5 lg:flex-row lg:items-start lg:justify-between">
          {jogoConcluido ? (
            <div className="hidden lg:block animate-memory-victory-pop delay-300">
              <p className="font-semibold text-2xl">Você encontrou todos os pares!</p>
              <p className="mt-1 font-medium text-[#00033D]/80">
                A Sandrinha está super orgulhosa de você!
              </p>
            </div>
          ) : (
            <div>
              <p className="hidden lg:block">
                Encontre todos os pares iguais e mostre que a sua memória está super afiada!
              </p>
            </div>
          )}

        <div className="flex flex-wrap gap-6 justify-between lg:justify-end">
            <p className="rounded-full bg-brand-yellow px-5 py-5 font-poppins text-sm font-bold text-[#00033D] shadow-md">Acertos: {acertos}</p>
          {jogoConcluido ? (
            <button
            type="button"
            onClick={inicializarJogo}
            className="rounded-full bg-brand-yellow px-5 py-2.5 font-poppins text-sm font-bold text-[#00033D] shadow-md transition-transform hover:bg-amber-300 hover:scale-105 active:scale-95 animate-bounce dealy-150"
              >Jogar Novamente
              </button>
            ) : (
            <button
            type="button"
            onClick={inicializarJogo}
            className="rounded-full bg-brand-yellow px-5 py-2.5 font-poppins text-sm font-bold text-[#00033D] shadow-md transition-transform hover:bg-amber-300 hover:scale-105 active:scale-95"
           >Reiniciar
           </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto px-4">
        {cartas.map((carta, index) => {
          const isFlipped = viradas.includes(index) || resolvidas.includes(index);
          const isSolved = resolvidas.includes(index);

          return (
            <button
              key={carta.id}
              type="button"
              className="relative h-32 sm:h-40 lg:h-48 w-full cursor-pointer touch-manipulation transition-transform hover:scale-105 rounded-2xl  disabled:cursor-default disabled:hover:scale-100"
              style={{ perspective: "1000px" }}
              onClick={() => handleClique(index)}
              disabled={bloqueado || isSolved || viradas.includes(index)}
              aria-label={isFlipped ? "Carta virada" : "Virar carta"}
            >
              <span
                className={`relative block w-full h-full transition-all duration-500 preserve-3d  ${isSolved ? "animate-pop" : ""}`}
                style={{
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                <span
                  className="absolute inset-0 bg-primary rounded-2xl flex items-center justify-center shadow-md border-4 border-transparent hover:border-blue-300/50"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    zIndex: isFlipped ? 1 : 2,
                  }}
                >
                  <Image
                  src="/sandrinha-ilustracao_2.png"
                  alt="sandinha"
                  fill
                  className="object cover"
                  />
                </span>

                <span
                  className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-md "
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    zIndex: isFlipped ? 2 : 1,
                  }}
                >
                  <Image
                    src={carta.imagem}
                    alt="Carta"
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className={`object-cover ${isSolved ? "opacity-50" : "opacity-100"}`}
                    draggable={false}
                  />
                  {isSolved ? (
                    <span className="absolute inset-0 rounded-2xl border-4 border-blue-400/60 z-10 pointer-events-none" />
                  ) : 
                  (<span className="absolute inset-0 rounded-2xl border-4 border-blue-400 z-10 pointer-events-none" />)}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
