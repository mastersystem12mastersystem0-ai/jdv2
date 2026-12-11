import { BRANCHES, waLink } from "../data";
import Icon from "./icons";
import Reveal from "./Reveal";

export default function Branches({ onNotify }: { onNotify: (msg: string) => void }) {
  return (
    <section id="sucursales" className="relative bg-bone-100 text-carbon-900 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-70" style={{ background: "radial-gradient(50% 40% at 5% 8%, rgba(212,169,78,0.18), transparent 70%), radial-gradient(45% 40% at 95% 90%, rgba(196,43,43,0.1), transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-10 items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-carmine-500/10 border border-carmine-500/35 px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] uppercase text-carmine-600">
              <Icon name="pin" className="w-4 h-4" />
              Sucursales
            </span>
            <h2 className="mt-6 font-display uppercase text-5xl sm:text-7xl leading-[0.95]">
              La península
              <span className="block font-serif italic normal-case font-semibold text-3xl sm:text-4xl text-carmine-600 mt-2">
                sabe a JD.
              </span>
            </h2>
              <p className="mt-5 text-lg text-carbon-900/65 leading-relaxed max-w-lg">
              De la matriz en Tizimín a tres vitrinas en la Riviera. Coordina tu visita o tu
              entrega con la sucursal que te quede más cerca; empacamos al vacío el mismo día.
            </p>
          </Reveal>
          <Reveal variant="right" delay={120} className="relative rounded-[28px] overflow-hidden group">
            <img src="/images/counter.jpg" alt="Vitrina de cortes finos JD Carnes" className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full bg-bone-50/95 px-4 py-2 text-sm font-extrabold text-carbon-900">
              <Icon name="cow" className="w-4 h-4 text-carmine-500" />
              4 ubicaciones · 1 solo estándar
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {BRANCHES.map((b, i) => {
            const isMatriz = b.id === "matriz";
            return (
              <Reveal key={b.id} delay={i * 90} className="h-full">
                <article className={`card-tilt flex flex-col h-full rounded-[24px] bg-bone-50 border p-6 shadow-[0_20px_50px_-24px_rgba(19,16,16,0.4)] ${
                  isMatriz ? "border-carmine-500/40" : "border-carbon-900/10"
                }`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                      isMatriz ? "bg-carmine-500 text-bone-50" : "bg-carbon-900/8 text-carbon-900/60"
                    }`}>
                      {b.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display uppercase text-[32px] leading-none tracking-wide">{b.city}</h3>
                  <p className="mt-1 font-serif italic text-sm text-carbon-900/55">{b.name}</p>

                  <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-carbon-900/75 leading-snug">
                    <Icon name="pin" className="w-4 h-4 mt-0.5 text-carmine-500 shrink-0" />
                    {b.address}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-[13px]">
                    {b.hours.map((h) => (
                      <li key={h.d} className="flex justify-between gap-2">
                        <span className="text-carbon-900/55 font-semibold">{h.d}</span>
                        <span className="font-extrabold tabular-nums">{h.h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 text-[12px] font-semibold text-carbon-900/55 leading-relaxed flex-1">{b.note}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(b.maps)}`} target="_blank" rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-carbon-900/15 py-2.5 text-[12px] font-extrabold text-carbon-900/70 hover:border-carbon-900/40 transition-colors">
                      <Icon name="pin" className="w-3.5 h-3.5" />
                      Cómo llegar
                    </a>
                    <a href={`tel:${b.telHref}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-carbon-900/15 py-2.5 text-[12px] font-extrabold text-carbon-900/70 hover:border-carbon-900/40 transition-colors">
                      <Icon name="phone" className="w-3.5 h-3.5" />
                      {b.tel}
                    </a>
                  </div>
                  <a href={waLink(`Hola JD Carnes, quiero cotizar y coordinar mi pedido en la sucursal ${b.city} (${b.name}).`)}
                    target="_blank" rel="noreferrer"
                    onClick={() => onNotify(`Abriendo WhatsApp de ${b.city}. Te confirmamos disponibilidad al instante.`)}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-verdin-500 py-3 text-[13px] font-extrabold text-carbon-950 hover:bg-verdin-400 transition-all active:scale-95">
                    <Icon name="whatsapp" className="w-4 h-4" strokeWidth={2.2} />
                    Cotizar en esta sucursal
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80} className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] font-semibold text-carbon-900/45">
          <Icon name="pin" className="w-3.5 h-3.5 shrink-0" />
          Direcciones y teléfonos de referencia · confirma la ubicación exacta al cotizar
        </Reveal>

        <Reveal className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-[28px] bg-carbon-900 px-8 py-7 text-bone-50">
          <div className="flex items-center gap-4">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-verdin-500 text-carbon-950 shrink-0">
              <Icon name="whatsapp" className="w-6 h-6" />
            </span>
            <div>
              <p className="font-display uppercase text-xl tracking-wide">¿Restaurantes, hoteles o eventos?</p>
              <p className="text-sm text-bone-200/65 font-semibold">Precio de mayoreo por volumen y entregas programadas en la Riviera Maya.</p>
            </div>
          </div>
          <a href={waLink("Hola JD Carnes, quiero información de mayoreo para mi negocio.")} target="_blank" rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-verdin-500 hover:bg-verdin-400 px-6 py-3.5 font-extrabold text-carbon-950 transition-all active:scale-95 shadow-lg shadow-verdin-500/25">
            Cotizar por WhatsApp
            <Icon name="arrowRight" className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
