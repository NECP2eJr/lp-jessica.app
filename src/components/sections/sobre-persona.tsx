"use client";

import NextImage from "next/image";
import { ReactNode, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";


const sandrinhaImages = [
  {
    image: "/boneca-sandrinha-avental.jpg"
  },
  {
    image: "/jessica-fantasia-sandrinha-boneca.jpg"
  },
  {
    image: "/sandrinha-boneca-segurando-boneca.jpg"
  },
  {
    image: "/sandrinha-e-jessica.jpg"
  },
  {
    image: "/boneca-sandrinha-bandeja.jpg"
  },
  {
    image: "/jessica-boneca-sandrinha.jpg"
  },
];

type Sandrinha = {
  title: string;
  description: string;
  bgColor: string;
  icon: ReactNode;
}

const sandrinhaDesc: Sandrinha[] = [
  {
    title: "Nossa Origem",
    description: "Nasci do coração e da imaginação para ser companheira de aventuras de crianças e adultos que convivem com o diabetes.",
    bgColor: "bg-[#FFE479]",
    icon: (<svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21 5.8125C21 12.375 11.2697 17.6869 10.8553 17.9062C10.7461 17.965 10.624 17.9958 10.5 17.9958C10.376 17.9958 10.2539 17.965 10.1447 17.9062C9.73031 17.6869 0 12.375 0 5.8125C0.00173694 4.27146 0.614681 2.79404 1.70436 1.70436C2.79404 0.614681 4.27146 0.00173694 5.8125 0C7.74844 0 9.44344 0.8325 10.5 2.23969C11.5566 0.8325 13.2516 0 15.1875 0C16.7285 0.00173694 18.206 0.614681 19.2956 1.70436C20.3853 2.79404 20.9983 4.27146 21 5.8125Z" fill="#A60000"/>
</svg>
),
  },
  {
    title: "Minha Missão",
    description: "Transformar o tratamento em algo leve, oferecendo informação, ferramentas divertidas e acolhimento para a família.",
    bgColor: "bg-[#E0F6FF]",
    icon: (<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.25 9.75H19.4681C19.2882 7.63073 18.3645 5.64338 16.8606 4.13943C15.3566 2.63549 13.3693 1.71185 11.25 1.53188V0.75C11.25 0.551088 11.171 0.360322 11.0303 0.21967C10.8897 0.0790176 10.6989 0 10.5 0C10.3011 0 10.1103 0.0790176 9.96967 0.21967C9.82902 0.360322 9.75 0.551088 9.75 0.75V1.53188C7.63073 1.71185 5.64338 2.63549 4.13943 4.13943C2.63549 5.64338 1.71185 7.63073 1.53188 9.75H0.75C0.551088 9.75 0.360322 9.82902 0.21967 9.96967C0.0790176 10.1103 0 10.3011 0 10.5C0 10.6989 0.0790176 10.8897 0.21967 11.0303C0.360322 11.171 0.551088 11.25 0.75 11.25H1.53188C1.71185 13.3693 2.63549 15.3566 4.13943 16.8606C5.64338 18.3645 7.63073 19.2882 9.75 19.4681V20.25C9.75 20.4489 9.82902 20.6397 9.96967 20.7803C10.1103 20.921 10.3011 21 10.5 21C10.6989 21 10.8897 20.921 11.0303 20.7803C11.171 20.6397 11.25 20.4489 11.25 20.25V19.4681C13.3693 19.2882 15.3566 18.3645 16.8606 16.8606C18.3645 15.3566 19.2882 13.3693 19.4681 11.25H20.25C20.4489 11.25 20.6397 11.171 20.7803 11.0303C20.921 10.8897 21 10.6989 21 10.5C21 10.3011 20.921 10.1103 20.7803 9.96967C20.6397 9.82902 20.4489 9.75 20.25 9.75ZM11.25 17.9625V17.25C11.25 17.0511 11.171 16.8603 11.0303 16.7197C10.8897 16.579 10.6989 16.5 10.5 16.5C10.3011 16.5 10.1103 16.579 9.96967 16.7197C9.82902 16.8603 9.75 17.0511 9.75 17.25V17.9625C8.02957 17.787 6.42235 17.0233 5.1995 15.8005C3.97666 14.5777 3.21305 12.9704 3.0375 11.25H3.75C3.94891 11.25 4.13968 11.171 4.28033 11.0303C4.42098 10.8897 4.5 10.6989 4.5 10.5C4.5 10.3011 4.42098 10.1103 4.28033 9.96967C4.13968 9.82902 3.94891 9.75 3.75 9.75H3.0375C3.21305 8.02957 3.97666 6.42235 5.1995 5.1995C6.42235 3.97666 8.02957 3.21305 9.75 3.0375V3.75C9.75 3.94891 9.82902 4.13968 9.96967 4.28033C10.1103 4.42098 10.3011 4.5 10.5 4.5C10.6989 4.5 10.8897 4.42098 11.0303 4.28033C11.171 4.13968 11.25 3.94891 11.25 3.75V3.0375C12.9704 3.21305 14.5777 3.97666 15.8005 5.1995C17.0233 6.42235 17.787 8.02957 17.9625 9.75H17.25C17.0511 9.75 16.8603 9.82902 16.7197 9.96967C16.579 10.1103 16.5 10.3011 16.5 10.5C16.5 10.6989 16.579 10.8897 16.7197 11.0303C16.8603 11.171 17.0511 11.25 17.25 11.25H17.9625C17.787 12.9704 17.0233 14.5777 15.8005 15.8005C14.5777 17.0233 12.9704 17.787 11.25 17.9625ZM10.5 6.75C9.75832 6.75 9.0333 6.96993 8.41661 7.38199C7.79993 7.79404 7.31928 8.37971 7.03545 9.06494C6.75162 9.75016 6.67736 10.5042 6.82205 11.2316C6.96675 11.959 7.3239 12.6272 7.84835 13.1517C8.3728 13.6761 9.04098 14.0333 9.76841 14.1779C10.4958 14.3226 11.2498 14.2484 11.9351 13.9645C12.6203 13.6807 13.206 13.2001 13.618 12.5834C14.0301 11.9667 14.25 11.2417 14.25 10.5C14.25 9.50544 13.8549 8.55161 13.1517 7.84835C12.4484 7.14509 11.4946 6.75 10.5 6.75ZM10.5 12.75C10.055 12.75 9.61998 12.618 9.24997 12.3708C8.87996 12.1236 8.59157 11.7722 8.42127 11.361C8.25097 10.9499 8.20642 10.4975 8.29323 10.061C8.38005 9.62459 8.59434 9.22368 8.90901 8.90901C9.22368 8.59434 9.62459 8.38005 10.061 8.29323C10.4975 8.20642 10.9499 8.25097 11.361 8.42127C11.7722 8.59157 12.1236 8.87996 12.3708 9.24997C12.618 9.61998 12.75 10.055 12.75 10.5C12.75 11.0967 12.5129 11.669 12.091 12.091C11.669 12.5129 11.0967 12.75 10.5 12.75Z" fill="#00033D"/>
</svg>
)
  },
  {
    title: "Meus Valores",
    description: "Empatia, alegria, educação lúdica e a certeza de que juntos somos mais fortes e mais felizes!",
    bgColor: "bg-[#0596697D]",
    icon: (<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.9225 7.618C20.8287 7.32974 20.6517 7.07568 20.4138 6.88783C20.1759 6.69998 19.8877 6.58673 19.5856 6.56237L14.0543 6.11612L11.9187 0.951432C11.8032 0.670011 11.6066 0.42929 11.354 0.259874C11.1013 0.0904583 10.804 0 10.4998 0C10.1956 0 9.89827 0.0904583 9.64562 0.259874C9.39296 0.42929 9.19639 0.670011 9.08089 0.951432L6.94714 6.11518L1.41308 6.56237C1.11043 6.58797 0.82207 6.70231 0.584119 6.89106C0.346168 7.07982 0.16921 7.3346 0.0754186 7.62348C-0.0183732 7.91237 -0.0248287 8.22251 0.056861 8.51504C0.138551 8.80758 0.304752 9.0695 0.534643 9.268L4.75339 12.9083L3.46808 18.3514C3.3962 18.6471 3.4138 18.9576 3.51865 19.2432C3.6235 19.5289 3.81087 19.777 4.05698 19.956C4.30309 20.135 4.59684 20.2369 4.90093 20.2486C5.20503 20.2604 5.50576 20.1815 5.76496 20.0221L10.4993 17.1083L15.2365 20.0221C15.4958 20.1796 15.7959 20.257 16.0991 20.2444C16.4022 20.2317 16.6949 20.1297 16.9401 19.951C17.1854 19.7724 17.3724 19.5252 17.4774 19.2406C17.5825 18.9559 17.601 18.6466 17.5306 18.3514L16.2406 12.9074L20.4593 9.26706C20.6911 9.06889 20.8588 8.8064 20.9412 8.51284C21.0237 8.21927 21.0172 7.90784 20.9225 7.618ZM19.4843 8.13081L14.9187 12.0683C14.8146 12.1581 14.7371 12.2747 14.6948 12.4055C14.6525 12.5362 14.6469 12.6761 14.6787 12.8099L16.0737 18.6974C16.0773 18.7055 16.0777 18.7147 16.0747 18.723C16.0717 18.7314 16.0657 18.7383 16.0578 18.7424C16.0409 18.7555 16.0362 18.7527 16.0221 18.7424L10.8921 15.5877C10.774 15.515 10.638 15.4766 10.4993 15.4766C10.3606 15.4766 10.2247 15.515 10.1065 15.5877L4.97652 18.7442C4.96246 18.7527 4.95871 18.7555 4.94089 18.7442C4.93298 18.7402 4.92692 18.7333 4.92395 18.7249C4.92099 18.7166 4.92135 18.7074 4.92496 18.6992L6.31996 12.8117C6.35175 12.678 6.34618 12.5381 6.30385 12.4073C6.26153 12.2766 6.18407 12.1599 6.07996 12.0702L1.51433 8.13268C1.50308 8.12331 1.49277 8.11487 1.50214 8.08581C1.51152 8.05675 1.51902 8.0605 1.53308 8.05862L7.52558 7.57487C7.66303 7.56308 7.79456 7.51361 7.90571 7.4319C8.01686 7.35019 8.10332 7.23941 8.15558 7.11175L10.4637 1.52331C10.4712 1.50737 10.474 1.49987 10.4965 1.49987C10.519 1.49987 10.5218 1.50737 10.5293 1.52331L12.8431 7.11175C12.8958 7.23946 12.9828 7.35012 13.0945 7.43152C13.2062 7.51291 13.3382 7.56187 13.4759 7.573L19.4684 8.05675C19.4825 8.05675 19.4909 8.05675 19.4993 8.08393C19.5078 8.11112 19.4993 8.12143 19.4843 8.13081Z" fill="white"/>
</svg>
)
  },
];

export default function SobrePersona() {
  const [activeImage, setActiveImage] = useState(0);

  const getImageOffset = (index: number) => {
    const rawOffset = index - activeImage;

    if (rawOffset > sandrinhaImages.length / 2) return rawOffset - sandrinhaImages.length;
    if (rawOffset < -sandrinhaImages.length / 2) return rawOffset + sandrinhaImages.length;

    return rawOffset;
  };

  const getImageClassName = (index: number) => {
    const offset = getImageOffset(index);
    const baseClassName =
      "absolute inset-0 overflow-hidden rounded-[36px] bg-white shadow-xl transition-all duration-500 ease-out";

    if (offset === 0) {
      return `${baseClassName} z-30 opacity-100 [transform:translate3d(0,0,0)_rotate(0deg)_scale(1)]`;
    }

    if (offset === 1) {
      return `${baseClassName} z-20 opacity-[0.78] [transform:translate3d(26px,20px,0)_rotate(4deg)_scale(0.94)]`;
    }

    if (offset === -1) {
      return `${baseClassName} z-10 opacity-[0.48] [transform:translate3d(-22px,28px,0)_rotate(-4deg)_scale(0.9)]`;
    }

    if (offset === 2 || offset === -2) {
      return `${baseClassName} z-0 opacity-25 [transform:translate3d(36px,42px,0)_rotate(6deg)_scale(0.84)]`;
    }

    return `${baseClassName} pointer-events-none opacity-0 [transform:translate3d(0,54px,0)_scale(0.8)]`;
  };

  const previousImage = () => {
    setActiveImage((current) => (current === 0 ? sandrinhaImages.length - 1 : current - 1));
  };

  const nextImage = () => {
    setActiveImage((current) => (current === sandrinhaImages.length - 1 ? 0 : current + 1));
  };

  return (
  <div>
    <section id="sandrinha" className="px-6 md:px-8 max-w-7xl mx-auto pt-16 pb-11.5">
      <div className="mx-auto flex flex-col md:flex-row items-center justify-between gap-12 pb-7.5 pt-2">
        <h1 className="text-3xl lg:text-6xl font-nunito font-black text-text-main mb-6 leading-tight">
          Muito Prazer, Eu Sou A Sandrinha!</h1>
      </div>
      <div className="pb-7.5">
        <p className="text-lg ">
        Uma amiga super animada que chegou para mostrar que a vida com diabetes pode ser cheia de cores, brincadeiras e muito aprendizado!
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
        <ul className="flex flex-col gap-8 w-full">
          {sandrinhaDesc.map((Sandrinha, index) => (
            <li key={index} className=" flex items-start gap-6">
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl shadow-lg ${Sandrinha.bgColor}`}>
              {Sandrinha.icon}
              </div>
              <div className="max-w-md">
                <h3 className="text-xl font-bold text-[#00033D]">
                  {Sandrinha.title}
                </h3>
                <p className="mt-1 text-base text-[#00033D] leading-snug">
                {Sandrinha.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="w-full max-w-[540px]">
          <div className="grid w-full grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-5 overflow-visible py-8 sm:grid-cols-[48px_minmax(0,1fr)_48px] sm:gap-7">
            <button
              type="button"
              aria-label="Imagem anterior"
              onClick={previousImage}
              className="z-40 col-start-1 row-start-1 flex h-10 w-10 items-center justify-center justify-self-center rounded-full border border-[#00033D] bg-white text-[#00033D] shadow-sm transition-colors hover:bg-[#E0F6FF]"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <div className="relative col-start-2 row-start-1 aspect-[2/3] min-w-0 [perspective:1200px]">
              {sandrinhaImages.map((member, index) => (
                <div
                  key={member.image}
                  aria-hidden={index !== activeImage}
                  className={getImageClassName(index)}
                >
                  <NextImage
                    src={member.image}
                    alt="Sandrinha"
                    width={300}
                    height={450}
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-cover object-top [-webkit-user-drag:none] [user-drag:none]"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Próxima imagem"
              onClick={nextImage}
              className="z-40 col-start-3 row-start-1 flex h-10 w-10 items-center justify-center justify-self-center rounded-full border border-[#00033D] bg-white text-[#00033D] shadow-sm transition-colors hover:bg-[#E0F6FF]"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-3 flex justify-center gap-2">
            {sandrinhaImages.map((member, index) => (
              <button
                key={member.image}
                type="button"
                aria-label={`Ver imagem ${index + 1}`}
                onClick={() => setActiveImage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeImage
                    ? "w-8 bg-[#00033D]"
                    : "w-2.5 bg-[#00033D]/25 hover:bg-[#00033D]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
  );
}
