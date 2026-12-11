import { useMemo, useState } from "react";
import { ZONES, PRODUCTS, ZONE_CUTS, TOTAL_CUTS, DONENESS, mxn, waQuote, PRICE_NOTE } from "../data";
import Icon from "./icons";
import CutArt from "./CutArt";
import Reveal from "./Reveal";

function CowDiagram({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <svg viewBox="0 0 660 420" className="w-full h-auto select-none" role="group" aria-label="Diagrama interactivo de cortes de res">
      {/* sombra y piso */}
      <ellipse cx="370" cy="402" rx="250" ry="10" fill="#000" opacity="0.35" />
      <line x1="40" y1="404" x2="620" y2="404" stroke="#f1e9da" strokeOpacity="0.1" strokeDasharray="6 8" />

      {/* patas */}
      <g fill="#292021" stroke="#cbb694" strokeOpacity="0.25" strokeWidth="2">
        <path d="M252 288 L280 288 L276 386 Q275 394 267 394 L263 394 Q256 394 256 386 Z" opacity="0.75" />
        <path d="M532 282 L562 280 L556 386 Q555 393 548 393 L544 393 Q537 393 537 386 Z" opacity="0.75" />
        <path d="M206 288 L238 288 L232 392 Q231 400 222 400 L218 400 Q210 400 210 392 Z" />
        <path d="M480 286 L514 286 L506 394 Q505 401 497 401 L493 401 Q486 401 486 394 Z" />
      </g>

      {/* cola */}
      <path d="M584 132 Q612 162 605 216 Q602 246 615 262" fill="none" stroke="#cbb694" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
      <path d="M615 258 Q626 268 618 282 Q606 276 610 262 Z" fill="#3a2e2e" />

      {/* cabeza */}
      <g>
        <path d="M166 126 Q138 108 114 118 Q96 106 82 120 Q60 134 52 158 Q46 174 58 184 L84 200 Q104 210 124 202 L166 224 Z" fill="#292021" stroke="#cbb694" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M108 112 Q96 96 82 98 Q90 112 102 118 Z" fill="#3a2e2e" stroke="#cbb694" strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M120 110 Q118 94 130 88 Q132 102 127 112 Z" fill="#cbb694" opacity="0.8" />
        <circle cx="94" cy="148" r="4" fill="#f1e9da" />
        <circle cx="63" cy="168" r="3" fill="#cbb694" opacity="0.7" />
        <path d="M56 180 Q66 187 78 184" fill="none" stroke="#cbb694" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* cuerpo base */}
      <path d="M158 118 Q200 86 268 88 L532 92 Q584 96 588 150 L586 226 Q582 280 538 288 L236 292 Q172 290 160 246 Q150 196 158 118 Z" fill="#1c1717" stroke="#cbb694" strokeOpacity="0.3" strokeWidth="2" />

      {/* zonas */}
      {ZONES.map((z) => {
        const isActive = active === z.id;
        return (
          <g key={z.id} onClick={() => onSelect(z.id)} className="cut-zone" role="button" tabIndex={0}
            aria-label={`Zona ${z.name}`} aria-pressed={isActive}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(z.id); } }}>
            <title>{z.name}</title>
            <path
              d={z.path}
              fill={isActive ? "#9e1f22" : "#3a2e2e"}
              fillOpacity={isActive ? 0.95 : 0.9}
              stroke={isActive ? "#d4a94e" : "#e3d5be"}
              strokeOpacity={isActive ? 0.95 : 0.3}
              strokeWidth={isActive ? 2.5 : 1.5}
              strokeDasharray={isActive ? "none" : "5 4"}
              style={{ transition: "fill 0.3s ease, stroke 0.3s ease" }}
            />
            <text x={z.label[0]} y={z.label[1] + 6} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="19"
              fill={isActive ? "#faf5ec" : "#e3d5be"} fillOpacity={isActive ? 1 : 0.65} pointerEvents="none">
              {z.num}
            </text>
          </g>
        );
      })}

      {/* sello en la pierna */}
      <g opacity="0.5" pointerEvents="none">
        <circle cx="560" cy="330" r="24" fill="none" stroke="#d4a94e" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="560" y="328" textAnchor="middle" fontFamily="Archivo, sans-serif" fontSize="7.5" fontWeight="800" letterSpacing="2" fill="#d4a94e">TIF</text>
        <text x="560" y="342" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="13" fill="#d4a94e">587</text>
      </g>
    </svg>
  );
}

function DonenessGuide() {
  const [idx, setIdx] = useState(1);
  const d = DONENESS[idx];
  return (
    <Reveal className="mt-8 rounded-[28px] bg-carbon-800/80 border border-bone-100/10 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display uppercase text-2xl text-bone-50 tracking-wide">El punto exacto</h3>
          <p className="font-serif italic text-brass-300">del azul al bien cocido — usa termómetro, no reloj</p>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Términos de cocción">
          {DONENESS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === idx} onClick={() => setIdx(i)}
              className={`rounded-full px-4 py-2 text-[13px] font-extrabold transition-all active:scale-95 ${
                i === idx ? "bg-carmine-500 text-bone-50 shadow-lg shadow-carmine-600/30" : "border border-bone-100/15 text-bone-200/70 hover:border-brass-400/60 hover:text-brass-300"
              }`}>
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-[240px_1fr] gap-6 items-center">
        <svg viewBox="0 0 200 120" className="w-full max-w-[260px] mx-auto" aria-hidden="true">
          <ellipse cx="100" cy="110" rx="70" ry="6" fill="#000" opacity="0.35" />
          <path d="M30 60 C30 30 65 18 100 18 C140 18 172 32 172 62 C172 92 138 104 98 104 C58 104 30 90 30 60 Z" fill={d.band} stroke="#241812" strokeWidth="7" style={{ transition: "fill 0.45s ease" }} />
          <ellipse cx="100" cy="61" rx={64 * d.scale} ry={36 * d.scale} fill={d.center} style={{ transition: "all 0.45s ease" }} />
          <path d="M48 38 Q72 26 104 26" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        <div>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display uppercase text-3xl text-bone-50">{d.name}</span>
            <span className="inline-flex items-center gap-1.5 font-display text-2xl text-brass-300">
              <Icon name="thermo" className="w-5 h-5" />
              {d.temp}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-carbon-950/70 border border-bone-100/10 px-3 py-1 text-xs font-bold text-bone-200/70">
              <Icon name="timer" className="w-3.5 h-3.5" />
              {d.time} · pieza de 1"
            </span>
          </div>
          <p className="mt-3 text-bone-200/70 leading-relaxed max-w-xl">{d.desc}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Atlas() {
  const [zoneId, setZoneId] = useState("rib");
  const zone = ZONES.find((z) => z.id === zoneId)!;
  const cuts = useMemo(() => ZONE_CUTS[zoneId] ?? [], [zoneId]);
  const priceOf = (catalogId?: string) => PRODUCTS.find((p) => p.id === catalogId)?.priceKg;

  return (
    <section id="cortes" className="relative bg-carbon-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-carmine-500/60 to-transparent" />
      <div className="absolute -left-52 top-32 w-[600px] h-[600px] rounded-full bg-carmine-700/18 blur-[140px] pointer-events-none" />
      <div className="absolute -right-40 bottom-20 w-[500px] h-[500px] rounded-full bg-ember-500/8 blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-carmine-500/12 border border-carmine-500/40 px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] uppercase text-carmine-300">
            <Icon name="cow" className="w-4 h-4" />
            Atlas del corte
          </span>
          <h2 className="mt-6 font-display uppercase text-5xl sm:text-7xl leading-[0.95] text-bone-50">
            Conoce tu res,
            <span className="block font-serif italic normal-case font-semibold text-3xl sm:text-4xl text-brass-300 mt-2">
              de la aguja a la pierna.
            </span>
          </h2>
          <p className="mt-5 text-lg text-bone-200/70 leading-relaxed">
            Toca cada zona del diagrama para descubrir qué cortes nacen de ahí, su marmoleo típico
            y cómo cocinarlos. <span className="text-bone-100 font-semibold">{TOTAL_CUTS} cortes en 8 zonas</span>:
            la misma guía que usamos en el mostrador para enseñar antes de vender.
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
          <Reveal variant="left" className="relative rounded-[28px] bg-carbon-800/70 border border-bone-100/10 p-5 sm:p-8 backdrop-blur overflow-hidden">
            <span className="pointer-events-none absolute -top-6 right-4 font-display text-[92px] leading-none text-carmine-600/10 select-none" aria-hidden="true">RES</span>
            <div className="relative flex items-center justify-between gap-3 mb-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-bone-300/45">
                Media canal · Vista lateral
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brass-400/25 bg-brass-400/8 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brass-300">
                <Icon name="cow" className="w-3 h-3" />
                {ZONES.length} zonas
              </span>
            </div>
            <CowDiagram active={zoneId} onSelect={setZoneId} />
            <p className="relative mt-1 mb-5 text-center text-[10.5px] font-semibold text-bone-300/40 tracking-wide">
              Toca una zona numerada para ver sus cortes
            </p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ZONES.map((z) => (
                <button key={z.id} onClick={() => setZoneId(z.id)} aria-pressed={zoneId === z.id}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[12px] font-bold leading-tight transition-all active:scale-95 ${
                    zoneId === z.id
                      ? "bg-carmine-600 text-bone-50 shadow-lg shadow-carmine-700/40"
                      : "bg-carbon-950/60 border border-bone-100/10 text-bone-200/70 hover:border-brass-400/50 hover:text-brass-300"
                  }`}>
                  <span className={`font-display text-sm ${zoneId === z.id ? "text-brass-300" : "text-carmine-400"}`}>{z.num}</span>
                  {z.name}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="relative rounded-[28px] bg-carbon-800 border border-bone-100/10 p-6 sm:p-8 overflow-hidden lg:sticky lg:top-24">
            <span className="absolute -top-4 right-3 font-display text-[110px] leading-none text-carmine-600/20 select-none" aria-hidden="true">
              {zone.num}
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-carmine-300">Zona {zone.num}</p>
            <h3 className="mt-2 font-display uppercase text-3xl text-bone-50 tracking-wide">{zone.name}</h3>
            <p className="font-serif italic text-brass-300">{zone.en}</p>
            <p className="mt-4 text-[15px] text-bone-200/70 leading-relaxed">{zone.desc}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-bone-300/60">Marmoleo típico</p>
                <div className="mt-1.5 flex gap-1.5" aria-label={`Marmoleo ${zone.marbling} de 5`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className={`w-3 h-3 rounded-full ${i <= zone.marbling ? "bg-brass-400" : "bg-bone-100/15"}`} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-bone-300/60">Punto sugerido</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-steel-300">
                  <Icon name="thermo" className="w-4 h-4" />
                  {zone.term}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {zone.methods.map((m) => (
                <span key={m} className="inline-flex items-center gap-1.5 rounded-full bg-ember-500/12 border border-ember-400/30 px-3 py-1 text-xs font-bold text-ember-300">
                  <Icon name="flame" className="w-3.5 h-3.5" />
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-bone-100/10">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-bone-300/60">
                  Cortes de esta zona
                </p>
                <span className="rounded-full bg-carmine-500/15 border border-carmine-500/30 px-2.5 py-0.5 text-[11px] font-extrabold text-carmine-300">
                  {cuts.length}
                </span>
              </div>

              {cuts.length > 4 && (
                <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold text-brass-300/80 lg:hidden">
                  <Icon name="arrowDown" className="w-3.5 h-3.5" />
                  Desliza para ver los {cuts.length} cortes
                </p>
              )}
              <ul className="atlas-scroll mt-3 space-y-2.5 lg:max-h-[420px] lg:overflow-y-auto lg:pr-2 lg:pb-1">
                {cuts.map((c) => {
                  const price = priceOf(c.catalogId);
                  return (
                    <li key={c.name} className="flex items-center gap-3 rounded-2xl bg-carbon-950/60 border border-bone-100/8 p-2.5 pr-3">
                      <span className="shrink-0 grid place-items-center w-[62px] h-14 rounded-xl bg-carbon-800 overflow-hidden">
                        <CutArt kind={c.art} uid={`atlas-${zoneId}-${c.name}`} className="w-14" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-bold text-bone-50 text-sm leading-tight">{c.name}</span>
                        <span className="block text-[11px] font-semibold italic text-bone-300/50">{c.en}</span>
                        <span className="mt-0.5 block text-[11px] text-bone-300/65 leading-snug">{c.note}</span>
                        <span className="mt-1 inline-block text-[11px] font-extrabold text-brass-300">
                          {price ? `desde ${mxn(price)}/kg` : "por cotización"}
                        </span>
                      </span>
                      <a href={waQuote(c.name)} target="_blank" rel="noreferrer"
                        className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-verdin-500 hover:bg-verdin-400 text-carbon-950 transition-all active:scale-95"
                        aria-label={`Cotizar ${c.name} por WhatsApp`} title={`Cotizar ${c.name}`}>
                        <Icon name="whatsapp" className="w-4.5 h-4.5" strokeWidth={2.2} />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-[11px] font-semibold text-bone-300/45 leading-relaxed">{PRICE_NOTE}</p>
            </div>
          </Reveal>
        </div>

        <DonenessGuide />
      </div>
    </section>
  );
}
