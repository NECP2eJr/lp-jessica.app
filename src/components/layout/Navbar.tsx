"use client";

import { useState } from "react";
import Container from "../ui/container";
import { handleWhatsAppClick } from "@/utils/Whatsapp"

export default function navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sandrinha", href: "#sandrinha" },
    { name: "Autora", href: "#autora" },
    { name: "Nossos Produtos", href: "#produtos" },
    { name: "Diversão", href: "#diversao" },
    { name: "Contato", onclick : handleWhatsAppClick },
  ];

  return (
    <header className="w-full bg-primary py-4 sticky top-0 z-50">
      
      <Container className="flex justify-between items-center">
        
        {/* Logo */}
        <div className="font-bold flex items-center">
          Logo
          {/*<Link href="/" className="relative block h-16 w-16 overflow-hidden rounded-full">
            <Image 
              src="/jessica-martins.png" 
              alt="Logo"
              fill
              className="object-cover"
              priority 
            />
          </Link>*/}
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex space-x-6 lg:space-x-8">
          {navLinks.map((link) => ( <button
          key={link.name}
          onClick={link.onclick ? link.onclick : undefined}
          className="font-nunito font-black hover:opacity-70 transition-opacity text-sm lg:text-base text-text-main"
          >
            {link.href ? (
              <a href={link.href}>{link.name}</a>
            ): (
              link.name
            )}
          </button>
          ))}
        </nav>

        {/* Botão Menu Mobile */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-text-main focus:outline-none p-2"
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </Container>
      
      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary px-4 pt-2 pb-6 space-y-2 border-t border-text-main/10 shadow-lg">
          {navLinks.map((link) => (
              <button
              key={link.name}
              className="w-full text-left block font-nunito font-black text-text-main hover:bg-black/5 px-3 py-3 rounded-md"
              onClick={() => {
                if (link.onclick) link.onclick();
                setIsOpen(false);
              }}
            >
              {link.href ? (
                <a href={link.href} className="w-full block">{link.name}</a>
              ) : (
                link.name
              )}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
