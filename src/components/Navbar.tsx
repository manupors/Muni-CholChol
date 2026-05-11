import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

export function Navbar({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links: { label: string; href: string }[] = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Noticias", href: "#noticias" },
    { label: "Avisos", href: "#avisos" },
    { label: "Paisajes", href: "#paisajes" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur shadow-md py-2"
          : "bg-primary py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4">
        <a href="#inicio" className="flex items-center gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${scrolled ? "bg-primary/10" : "bg-white/15 backdrop-blur"}`}>
            <img src={logo} alt="Logo Municipalidad de Cholchol" className="h-8 w-8 object-contain" />
          </div>
          <div className={scrolled ? "text-foreground" : "text-primary-foreground"}>
            <p className="text-sm font-semibold leading-tight font-display">Municipalidad</p>
            <p className="text-xs opacity-80 leading-tight">de Cholchol</p>
          </div>
        </a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  scrolled ? "text-foreground" : "text-primary-foreground"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Cambiar tema"
            className={`rounded-full p-2 transition-colors ${scrolled ? "hover:bg-muted text-foreground" : "hover:bg-white/10 text-primary-foreground"}`}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden rounded p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
            aria-label="Menú"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="md:hidden bg-background border-t flex flex-col px-4 py-3 gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-foreground" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
