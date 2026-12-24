"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
  { name: "Início", href: "/#inicio" },
  { name: "Sobre", href: "/#sobre" },
  { name: "O que Fazemos", href: "/#o-que-fazemos" },
  { name: "Actividades", href: "/actividades" },
  { name: "Biblioteca", href: "/#biblioteca" },
  { name: "Doações", href: "/#doacoes" },
  { name: "Contacto", href: "/#contacto" },
];

  return (
    <header className="fixed top-0 left-0 w-full bg-[#0A2540]/95 backdrop-blur-md z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#inicio" className="text-white text-xl md:text-2xl font-bold tracking-tight">
              Júris<span className="text-[#C9A227]">Angola</span>
            </a>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/90 hover:text-[#C9A227] transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Botão CTA Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/admin/login"
              className="border border-white/40 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
            >
              Entrar
            </a>
            <a
              href="#doacoes"
              className="bg-[#C9A227] text-[#0A2540] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#b8911f] transition-colors"
            >
              Apoiar o Projeto
            </a>
          </div>

          {/* Botão Mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#0A2540] border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white/90 hover:text-[#C9A227] py-2 text-base"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/admin/login"
              onClick={() => setIsOpen(false)}
              className="block text-white/90 hover:text-[#C9A227] py-2 text-base"
            >
              Entrar
            </a>
            <a
              href="#doacoes"
              onClick={() => setIsOpen(false)}
              className="block mt-4 bg-[#C9A227] text-[#0A2540] text-center px-5 py-3 rounded-lg font-semibold"
            >
              Apoiar o Projeto
            </a>
          </div>
        </div>
      )}
    </header>
  );
}