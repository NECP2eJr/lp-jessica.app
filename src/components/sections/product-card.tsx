"use client";

import Image from "next/image";
import { useState } from 'react';

type ProdutoCardProps = {
  imageSrc: string;
  title: string;
  description?: string;
};

export default function ProdutoCard({ imageSrc, title, description }: ProdutoCardProps) {
  // Estado para controlar se o card está virado (true) ou na frente (false)
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-[320px] mx-auto h-[450px] bg-transparent [perspective:1000px]">
      
      <div
        className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        
        <div className="absolute inset-0 w-full h-full bg-white rounded-[2.5rem] shadow-lg p-5 flex flex-col items-center justify-between gap-4 [backface-visibility:hidden]">
          <Image
            src={imageSrc}
            alt={title}
            width={280}
            height={280}
            className="w-full aspect-square object-cover rounded-[2rem] shadow-sm"
          />
          
          <h3 className="text-lg font-extrabold text-blue-950 text-center px-2">
            {title}
          </h3>
          
          <button 
            onClick={() => setIsFlipped(true)}
            className="bg-[#fce172] text-yellow-950 font-bold py-3 px-8 rounded-full flex items-center justify-center gap-2 hover:bg-[#facc15] transition-colors w-full max-w-[200px]"
          >
            Ver Detalhes
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        <div className="absolute inset-0 w-full h-full bg-white rounded-[2.5rem] shadow-lg p-6 flex flex-col items-center justify-between gap-4 [backface-visibility:hidden] [transform:rotateY(180deg)] border-2 border-[#fce172]">
          
          <div className="flex-1 w-full text-center flex flex-col justify-center items-center">
            <h3 className="text-xl font-extrabold text-blue-950 mb-4">
              Detalhes do Produto
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed overflow-y-auto max-h-[220px]">
              {description || "Descrição detalhada do produto não disponível."}
            </p>
          </div>

          <button 
            onClick={() => setIsFlipped(false)}
            className="bg-gray-100 text-gray-700 font-bold py-3 px-8 rounded-full flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors w-full max-w-[200px]"
          >
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            Voltar
          </button>

        </div>

      </div>
    </div>
  );
}
