import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, CATEGORIES, CAT_LABEL, mxn, waQuote, PRICE_NOTE, waLink, type Category, type Product } from "../data";
import Icon from "./icons";
import CutArt from "./CutArt";
import Reveal from "./Reveal";

const BADGE_TONE = {
  carmine: "bg-carmine-500 text-bone-50",
  brass: "bg-brass-400 text-carbon-950",
  verdin: "bg-verdin-500 text-bone-50",
  ember: "bg-ember-400 text-carbon-950",
};

type SortId = "destacados" | "precio-asc" | "precio-desc" | "marmoleo";

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card-tilt group relative flex flex-col h-full rounded-[24px] bg-bone-50 border border-carbon-900/10 overflow-hidden shadow-[0_20px_50px_-24px_rgba(19,16,16,0.45)] hover:border-verdin-500/50 hover:shadow-[0_30px_70px_-24px_rgba(19,16,16,0.35)]">
      <span className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-carmine-500 via-ember-400 to-brass-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" aria-hidden="true" />
      <div className="relative h-52 grid place-items-center overflow-hidden bg-gradient-to-b from-carbon-800 to-carbon-900">
        <div className="absolute inset-0" style={{ background: "radial-gradient(75% 85% at 50% 110%, rgba(196,43,43,0.28), transparent 70%)" }} />
        <span className="absolute w-40 h-40 rounded-full border border-brass-400/12" aria-hidden="true" />
        <span className="absolute w-52 h-52 rounded-full border border-brass-400/8" aria-hidden="true" />
        {p.badge && (
          <span className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider ${BADGE_TONE[p.badge.tone]}`}>
            {p.badge.label}
          </span>
        )}
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-carbon-950/70 border border-brass-400/30 px-2.5 py-1.5 text-[11px] font-extrabold text-brass-300" title={`Marmoleo ${p.marbling} de 5`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${i <= p.marbling ? "bg-brass-400" : "bg-bone-100/20"}`} />
          ))}
          M{p.marbling}
        </span>
        <CutArt kind={p.art} uid={`shop-${p.id}`} className="relative w-44 drop-shadow-[0_16px_20px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.08] group-hover:-rotate-2" />
      </div>

      <div className="flex flex-col flex-1 p-6 pt-5 text-carbon-900">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-carmine-600">{CAT_LABEL[p.category]}</p>
          <p className="text-[11px] font-bold text-carbon-900/45">desde {mxn(p.priceKg)}/kg</p>
        </div>
        <h3 className="mt-1 font-display uppercase text-[25px] leading-tight tracking-wide">{p.name}</h3>
        <p className="font-serif italic text-sm text-carbon-900/55">{p.en}</p>
        <p className="mt-2.5 text-sm text-carbon-900/70 leading-relaxed line-clamp-2">{p.desc}</p>
        <p className="mt-2.5 flex items-start gap-1.5 text-[12px] font-semibold text-carbon-900/60 leading-snug">
          <Icon name="flame" className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ember-500" />
          <span>{p.tip}</span>
        </p>

        <div className="mt-auto pt-4 border-t border-carbon-900/10 flex items-center justify-between gap-3">
          <a
            href={`tel:+529868632158`}
            className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-carbon-900/55 hover:text-carbon-900 transition-colors"
            aria-label="Llamar a la planta para consultar este corte"
          >
            <Icon name="phone" className="w-3.5 h-3.5" />
            Llamar
          </a>
          <a
            href={waQuote(p.name)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-verdin-500 hover:bg-verdin-400 px-4 py-3 text-sm font-extrabold text-carbon-950 shadow-lg shadow-verdin-500/25 transition-all active:scale-95"
          >
            <Icon name="whatsapp" className="w-4 h-4" strokeWidth={2.2} />
            Cotizar
          </a>
        </div>
      </div>
    </article>
  );
}

function AsadoBanner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const wrap = wrapRef.current;
        const img = imgRef.current;
        if (!wrap || !img) return;
        const r = wrap.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        img.style.transform = `translate3d(0, ${(p - 0.5) * 90}px, 0) scale(1.15)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative h-[440px] sm:h-[480px] overflow-hidden">
      <img ref={imgRef} src="/images/asado.jpg" alt="Tomahawks sellándose sobre brasas de carbón" className="absolute inset-0 w-full h-full object-cover scale-[1.15] will-change-transform" />
      <div className="absolute inset-0 bg-carbon-950/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-carbon-950/70 via-transparent to-carbon-900" />
      <figure className="relative h-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        <Reveal variant="zoom">
          <Icon name="grill" className="w-9 h-9 mx-auto text-ember-400 mb-6" />
          <blockquote className="font-serif italic font-medium text-3xl sm:text-[42px] leading-tight text-bone-50">
            «La carne asada no es comida: es
            <span className="text-brass-300"> la excusa perfecta</span> para reunirnos.»
          </blockquote>
          <figcaption className="mt-6 text-sm font-bold tracking-[0.25em] uppercase text-bone-200/80">
            Maestro cortador · Planta JD Tizimín
          </figcaption>
        </Reveal>
      </figure>
    </div>
  );
}

export default function Shop() {
  const [filter, setFilter] = useState<Category | "todos">("todos");
  const [sort, setSort] = useState<SortId>("destacados");

  const list = useMemo(() => {
    const filtered = filter === "todos" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === filter);
    switch (sort) {
      case "precio-asc": return filtered.sort((a, b) => a.priceKg - b.priceKg);
      case "precio-desc": return filtered.sort((a, b) => b.priceKg - a.priceKg);
      case "marmoleo": return filtered.sort((a, b) => b.marbling - a.marbling);
      default: return filtered;
    }
  }, [filter, sort]);

  return (
    <>
      <section id="catalogo" className="relative bg-bone-100 text-carbon-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-70" style={{ background: "radial-gradient(55% 40% at 90% 5%, rgba(196,43,43,0.1), transparent 70%), radial-gradient(45% 40% at 0% 95%, rgba(212,169,78,0.16), transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-carmine-500/10 border border-carmine-500/35 px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] uppercase text-carmine-600">
                <Icon name="cleaver" className="w-4 h-4" />
                El catálogo
              </span>
              <h2 className="mt-6 font-display uppercase text-5xl sm:text-7xl leading-[0.95]">
                El corte del día,
                <span className="block font-serif italic normal-case font-semibold text-3xl sm:text-4xl text-carmine-600 mt-2">
                  a precio de planta.
                </span>
              </h2>
              <p className="mt-5 text-lg text-carbon-900/65 leading-relaxed">
                Este es nuestro catálogo de referencia. Escríbenos por WhatsApp con los cortes
                que te interesan y te confirmamos disponibilidad, corte al gusto y punto de entrega.
              </p>
            </Reveal>

            <Reveal delay={120} className="flex items-center gap-4">
              <span className="text-sm font-bold text-carbon-900/50">{list.length} {list.length === 1 ? "corte" : "cortes"}</span>
              <div className="relative">
                <select value={sort} onChange={(e) => setSort(e.target.value as SortId)} aria-label="Ordenar cortes"
                  className="appearance-none rounded-full bg-bone-50 border border-carbon-900/15 pl-4 pr-10 py-2.5 text-sm font-bold text-carbon-900 hover:border-carbon-900/35 transition-colors cursor-pointer">
                  <option value="destacados">Destacados</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                  <option value="marmoleo">Más marmoleo</option>
                </select>
                <Icon name="chevronDown" className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-carbon-900/50" />
              </div>
            </Reveal>
          </div>

          {/* aviso: sin checkout en línea */}
          <Reveal delay={140} className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-carbon-900/10 bg-bone-50 px-5 py-4">
            <p className="flex items-start gap-3 text-sm font-semibold text-carbon-900/70 leading-snug">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-verdin-500/15 text-verdin-500 shrink-0">
                <Icon name="whatsapp" className="w-4.5 h-4.5" />
              </span>
              <span>
                <span className="font-extrabold text-carbon-900">Ventas por cotización.</span> No procesamos pagos en esta página:
                confirmamos tu pedido por WhatsApp o teléfono y lo preparas con tu sucursal.
              </span>
            </p>
            <a href={waLink("Hola JD Carnes, quiero mayoreo para mi negocio.")} target="_blank" rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-extrabold text-carmine-600 hover:text-ember-500 transition-colors">
              Mayoreo y restaurantes
              <Icon name="arrowRight" className="w-4 h-4" />
            </a>
          </Reveal>

          <Reveal delay={160} className="mt-7 flex flex-wrap gap-2.5">
            {CATEGORIES.map((f) => {
              const count = f.id === "todos" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === f.id).length;
              const active = filter === f.id;
              return (
                <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-sm font-bold transition-all active:scale-95 ${
                    active ? "bg-carbon-900 text-bone-50 shadow-lg shadow-carbon-900/25" : "border border-carbon-900/15 text-carbon-900/65 hover:border-carmine-500/60 hover:text-carmine-600"
                  }`}>
                  {f.label}
                  <span className={`text-[11px] font-extrabold rounded-full px-1.5 py-0.5 ${active ? "bg-bone-50/15" : "bg-carbon-900/8"}`}>{count}</span>
                </button>
              );
            })}
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <Reveal key={`${filter}-${sort}-${p.id}`} delay={(i % 3) * 90} className="h-full">
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 text-center text-[12px] font-semibold text-carbon-900/50">{PRICE_NOTE}</Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-3xl border border-carbon-900/10 bg-bone-50 px-8 py-6">
            {[
              { icon: "vacuum", text: "Empaque al vacío sin costo" },
              { icon: "snowflake", text: "Cadena de frío 0–4 °C" },
              { icon: "truck", text: "Entrega en la península" },
              { icon: "badge", text: "TIF 587 · SENASICA" },
            ].map((b) => (
              <span key={b.text} className="inline-flex items-center gap-2.5 text-sm font-bold text-carbon-900/70">
                <Icon name={b.icon} className="w-5 h-5 text-carmine-500" />
                {b.text}
              </span>
            ))}
          </Reveal>
        </div>
      </section>
      <AsadoBanner />
    </>
  );
}
