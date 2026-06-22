"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  ["Metodo", "#metodo"],
  ["Percorsi", "#percorsi"],
  ["Risultati", "#risultati"],
  ["Luca", "#luca"],
  ["FAQ", "#faq"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Luca Personal Trainer - Home">
        <Image src="/assets/logo.png" alt="Luca Personal Trainer Milano" width={122} height={70} priority />
      </a>
      <nav className="desktop-nav" aria-label="Navigazione principale">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="button button-small header-cta" href="#candidatura">Candidati <span>↗</span></a>
      <button
        className={`menu-button ${open ? "is-open" : ""}`}
        type="button"
        aria-label={open ? "Chiudi menu" : "Apri menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      ><i /><i /></button>
      <nav className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} aria-label="Navigazione mobile">
        {links.map(([label, href], index) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>{label}
          </a>
        ))}
        <a className="button" href="#candidatura" onClick={() => setOpen(false)}>Candidati ora ↗</a>
      </nav>
    </header>
  );
}
