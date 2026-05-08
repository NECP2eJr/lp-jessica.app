"use-client"

import Image from "next/image";
import { handleWhatsAppClick } from "@/utils/Whatsapp";

export default function SobreJessica() {

  return (
    <div id="autora" className="bg-brand-green flex flex-col">
      <div className="px-6 md:px-8 pt-16 pb-11.5 max-w-7xl mx-auto">
        <div className="flex flex-col gap-3">
          <h2 className="font-poppins text-sm font-extrabold ">CONHEÇA A CRIADORA</h2>
          <h1 className="font-nunito font-black text-3xl lg:text-6xl">Jéssica Martins</h1>
          <span className="border-b-2 pb-1 w-20 border-[#00033D]"></span>
        </div>

        <div className="flex flex-col lg:flex-row-reverse lg:justify-between lg:items-center lg:gap-12 mt-8">
          <div className="flex flex-col space-y-6 text-[#00033D] text-base font-poppins lg:w-1/2 lg:border-l-2 lg:border-emerald-400 lg:pl-8 py-2">
            <p>Sou enfermeira e educadora em diabetes, idealizadora da Sandrinha.</p>
            <p>
              Criei esse projeto com o propósito de ajudar crianças, famílias e pessoas com
              diabetes em todas as fases da vida a compreenderem e lidarem com a condição de forma
              mais leve, sem medo e com mais autonomia — tendo a Sandrinha como representação dessa
              jornada
            </p>
            <p>
              Projeto reconhecido e premiado em Minas Gerais, com foco em educação em diabetes de
              forma lúdica.
            </p>
            <p>
              Acredito que a informação, quando é acessível e acolhedora, transforma vidas.
            </p>
          </div>

          <span className="flex justify-center">
            <Image
              src="/jessica-martins.png"
              alt="foto da jéssica"
              width={612}
              height={408}
              className="w-full h-[226px] md:w-[612px] md:h-[408px] object-cover object-top rounded-2xl"
            />
          </span>
        </div>

        <div className="font-semibold text-2xl font-poppins pt-8">
          <h2>Jogos Autorias</h2>
        </div>

        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-12 pt-8">
            <div className="flex flex-col gap-4">
              <div className="flex bg-[#0596697D] bg-opacity-70 rounded-full justify-center py-1 px-4">
                <h3 className="font-nunito font-extrabold text-base text-[#00033D] text-center">
                  “Quem sou eu?” – Mundo do Diabetes
                </h3>
              </div>
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
                <p className="flex-1 text-[#00033D] text-sm">
                  Um jogo interativo em que o participante precisa descobrir qual elemento do
                  universo do diabetes está representado, por meio de perguntas, pistas e interação
                  com o grupo.
                </p>
                <Image
                  src="/jogo-quem-sou-eu-cartas-diabetes.png"
                  alt="Quem sou eu"
                  width={198}
                  height={148}
                  className="w-[198px] h-[148px] object-cover object-center rounded-[30px] shrink-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex bg-[#0596697D] bg-opacity-70 rounded-full justify-center py-1 px-4">
                <h3 className="font-nunito font-extrabold text-base text-[#00033D] text-center">
                  Roleta de Mitos e Verdades sobre o Diabetes
                </h3>
              </div>
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
                <p className="flex-1 text-[#00033D] text-sm">
                  Um jogo educativo em que os participantes giram uma roleta e respondem perguntas,
                  classificando afirmações sobre o diabetes como mito ou verdade, promovendo
                  aprendizado de forma leve e participativa.
                </p>
                <Image
                  src="/roleta-mitos-verdades-sandrinha.jpg"
                  alt="Roleta"
                  width={198}
                  height={148}
                  className="w-[198px] h-[148px] object-cover rounded-[30px] shrink-0"
                  style={{ objectPosition: "50% 0%" }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex bg-[#0596697D] bg-opacity-70 rounded-full justify-center py-1 px-4">
                <h3 className="font-nunito font-extrabold text-base text-[#00033D] text-center">
                  Tabuleiro Gigante – Doce Caminho
                </h3>
              </div>
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
                <p className="flex-1 text-[#00033D] text-sm">
                  Um jogo de percurso em que o participante vivencia, de forma lúdica, situações do
                  dia a dia com diabetes. Você é a peça principal desse jogo. No final, todos são
                  vencedores — com troca de experiências e aprendizado compartilhado.
                </p>
                <Image
                  src="/tabuleiro-gigante-doce-caminho.png"
                  alt="Tabuleiro Gigante"
                  width={198}
                  height={148}
                  className="w-[198px] h-[148px] object-cover rounded-[30px] shrink-0"
                  style={{ objectPosition: "50% 0%" }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex bg-[#0596697D] bg-opacity-70 rounded-full justify-center py-1 px-4">
                <h3 className="font-nunito font-extrabold text-base text-[#00033D] text-center">
                  Torta na Cara
                </h3>
              </div>
              <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
                <p className="flex-1 text-[#00033D] text-sm">
                  Um jogo dinâmico de perguntas e respostas sobre diabetes, onde o erro vira
                  diversão — porque aqui, a desinformação leva torta na cara. Promove aprendizado de
                  forma leve, descontraída e memorável.
                </p>
                <Image
                  src="/torta-na-cara-sandrinha.png"
                  alt="Torta na Cara"
                  width={198}
                  height={148}
                  className="w-[198px] h-[148px] object-cover object-center rounded-[30px] shrink-0"
                />
              </div>
            </div>
          </div>
          <div className="pt-[38px] ">
            <div onClick={handleWhatsAppClick} className="justify-center flex flex-row gap-2 border-2 py-4 border-[#00033D] rounded-sm align-middle max-w hover:cursor-pointer transition-transform active:scale-95">
              <p className="font-bold font-nunito text-base">Entre em contato</p>
              <svg
                className="mt-0.5"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.16669 9.99996H15.8334M15.8334 9.99996L10 4.16663M15.8334 9.99996L10 15.8333"
                  stroke="#00033D"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}