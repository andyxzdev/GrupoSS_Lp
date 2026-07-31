import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

import Logo from "../logo/GRUPO SS 1.svg";

const navItems = [
  { label: "Situações", href: "#situacoess" },
  { label: "Explicações", href: "#explicacoes" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre o escritorio", href: "#quem-somos" },
  { label: "Podemos te ajudar", href: "#ajudar" },
  // { label: "Areas de atuacao", href: "#areas-de-atuacao" },
  { label: "Depoimentos", href: "#depoimentos" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((open) => !open);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="relative border-b border-white/10 bg-[#1A1F42] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3"
          onClick={closeMobileMenu}
        >
          <img
            src={Logo}
            alt="Grupo SS Advocacia"
            className="h-12 w-auto sm:h-14"
          />
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Principal"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm md:text-xl font-medium text-white/85 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleMobileMenu}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/60 lg:hidden"
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-[#141936] transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMobileMenu}
              className="flex items-center justify-between border-b border-white/8 py-3 font-medium text-white/90 transition hover:text-white"
            >
              <span>{item.label}</span>
              <ChevronDown className="h-4 w-4 rotate-[-90deg] text-white/50" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
