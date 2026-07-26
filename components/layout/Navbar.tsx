"use client";

import { useState } from "react";

const LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-2xl font-extrabold tracking-tight text-paper">
          APEX<span className="text-racing">.</span>
        </a>

        <ul className="hidden items-center gap-8 font-body text-sm font-medium text-paper/80 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-racing">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden rounded-full bg-racing px-5 py-2.5 font-body text-sm font-semibold text-paper transition-transform hover:scale-105 md:inline-block"
        >
          Agendar horário
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-paper md:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink px-6 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 pt-4 font-body text-paper/90">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block py-1">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="mt-2 inline-block rounded-full bg-racing px-5 py-2.5 text-sm font-semibold text-paper"
              >
                Agendar horário
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
