import { useEffect, useState } from "react";
import Icon from "./icons";
import { LogoChip } from "./JDLogo";
import { waLink, waQuote } from "../data";

const LINKS = [
  { id: "legado", label: "Legado" },
  { id: "cortes", label: "Los cortes" },
  { id: "catalogo", label: "Catálogo" },
  { id: "planta", label: "Planta TIF" },
  { id: "sucursales", label: "Sucursales" },
];

export function Logo() {
  return (
    <a href="#inicio" className="inline-flex items-center group" aria-label="JD Carnes — Desde 1952 · ir al inicio">
      <LogoChip className="w-[146px] sm:w-[170px] p-1 transition-transform group-hover:-rotate-1" />
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "inicio" ? "" : e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    ["inicio", ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
          scrolled
            ? "bg-carbon-950/88 backdrop-blur-xl border-b border-bone-100/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* barra superior editorial */}
        <div className={`hidden md:block border-b transition-colors duration-500 ${scrolled ? "border-bone-100/10 bg-carbon-950/80" : "border-bone-100/10 bg-carbon-950/35 backdrop-blur-sm"}`}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 h-8 flex items-center justify-between text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-bone-300/60">
            <span className="inline-flex items-center gap-2">
              <Icon name="badge" className="w-3.5 h-3.5 text-brass-400" />
              Establecimiento TIF 587
              <span className="text-bone-300/25">·</span>
              Desde 1952
            </span>
            <span className="inline-flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="pin" className="w-3.5 h-3.5 text-carmine-400" />
                Km 5 Tizimín–Kikil, Yucatán
              </span>
              <a href="tel:+529868632158" className="inline-flex items-center gap-1.5 hover:text-brass-300 transition-colors">
                <Icon name="phone" className="w-3.5 h-3.5 text-verdin-400" />
                986 863 2158
              </a>
            </span>
          </div>
        </div>

        <div className={`max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 transition-all duration-500 ${scrolled ? "h-[70px]" : "h-[80px]"}`}>
          <Logo />

          <nav className="hidden md:flex items-center gap-1" aria-label="Secciones">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`relative px-3 py-2 text-[13px] font-bold rounded-full transition-all duration-300 ${
                  active === l.id
                    ? "text-brass-300 bg-bone-100/8 shadow-[inset_0_0_0_1px_rgba(232,201,131,0.18)]"
                    : "text-bone-200/70 hover:text-bone-50 hover:bg-bone-100/5"
                }`}
              >
                {l.label}
                <span
                  className={`absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1.5 h-1.5 rounded-full bg-carmine-400 transition-opacity ${
                    active === l.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={waLink("Hola JD Carnes, quiero cotizar un pedido de mayoreo.")}
              target="_blank"
              rel="noreferrer"
              className="hidden xl:inline-flex items-center gap-2 text-sm font-bold text-bone-200/75 hover:text-verdin-300 transition-colors mr-1"
            >
              <Icon name="whatsapp" className="w-4.5 h-4.5" />
              986 863 2158
            </a>
            <a
              href={waQuote()}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-verdin-500 hover:bg-verdin-400 text-carbon-950 text-sm font-extrabold px-5 py-2.5 transition-all shadow-lg shadow-verdin-500/30 active:scale-95"
            >
              <Icon name="whatsapp" className="w-4 h-4" strokeWidth={2.2} />
              Cotizar
            </a>
            <a
              href={waQuote()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-verdin-400/40 text-verdin-300 hover:border-verdin-300 hover:text-verdin-300 transition-colors"
              aria-label="Cotizar por WhatsApp"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden grid place-items-center w-11 h-11 rounded-full border border-bone-100/20 text-bone-100"
              aria-label="Abrir menú"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* menú móvil */}
      <div
        className={`fixed inset-0 z-[80] md:hidden transition-all duration-300 ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="absolute inset-0 bg-carbon-950/97 backdrop-blur-md" onClick={() => setMenuOpen(false)} />
        <div className="relative h-full flex flex-col px-8 py-6">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setMenuOpen(false)}
              className="grid place-items-center w-11 h-11 rounded-full border border-bone-100/20 text-bone-100"
              aria-label="Cerrar menú"
            >
              <Icon name="close" className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-2" aria-label="Menú móvil">
            {LINKS.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setMenuOpen(false)}
                className={`font-display text-4xl uppercase py-2 text-bone-100 hover:text-brass-300 transition-all ${menuOpen ? "hero-in" : ""}`}
                style={{ animationDelay: `${80 + i * 70}ms` }}
              >
                <span className="text-carmine-500 text-lg align-super mr-3 font-sans font-bold">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-bone-300/60 text-sm font-semibold">Km 5 Tizimín–Kikil · Envío refrigerado en la península</p>
        </div>
      </div>
    </>
  );
}
