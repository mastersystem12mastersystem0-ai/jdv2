import { useState } from "react";
import Icon from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { waQuote } from "../data";

const QUOTES = [
  {
    quote:
      "El ribeye llega con la maduración exacta y el porcionado que pedimos. En tres años nunca hemos tenido que devolver una pieza.",
    role: "Chef ejecutivo",
    place: "Restaurante de mariscos · Playa del Carmen",
  },
  {
    quote:
      "La picaña y el vacío tienen el punto que mis clientes esperan. La entrega refrigerada llega antes de abrir, sin excusas.",
    role: "Propietario",
    place: "Parrilla · Mérida",
  },
  {
    quote:
      "Compro para casa y para el hotel. El mostrador te explica el corte y cómo cocinarlo; eso casi no se encuentra.",
    role: "Compras",
    place: "Hotel boutique · Tulum",
  },
];

const FAQ = [
  {
    q: "¿La carne está madurada o fresca?",
    a: "Ambas. Trabajamos corte fresco del día y piezas maduradas en cámara propia entre 21 y 45 días. Te indicamos la fecha y el lote de cada pieza; si buscas un punto específico, lo pedimos a la planta.",
  },
  {
    q: "¿Cómo se conserva y se congela?",
    a: "Al vacío se mantiene de 0 a 4 °C según la fecha de empaque. Para congelar: sécala, porciónala y guarda al vacío o en bolsa hermética; descongela siempre en refrigeración, nunca en agua caliente, para no perder jugo.",
  },
  {
    q: "¿Manejan mayoreo para restaurantes y hoteles?",
    a: "Sí. Precio por volumen, cortes específicos y entregas programadas en Mérida, Playa del Carmen y Tulum. Escríbenos por WhatsApp con tu consumo semanal y te armamos una propuesta.",
  },
  {
    q: "¿Hacen entregas a domicilio?",
    a: "Contamos con ruta refrigerada en la península. La disponibilidad, el costo y el horario dependen de tu zona. Confírmalo con la sucursal más cercana o por WhatsApp y coordinamos el punto de entrega.",
  },
];

export default function Testimonials() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      {/* Testimonios */}
      <section id="voces" className="relative bg-bone-100 text-carbon-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-70" style={{ background: "radial-gradient(45% 45% at 95% 5%, rgba(196,43,43,0.1), transparent 70%), radial-gradient(40% 40% at 0% 95%, rgba(212,169,78,0.18), transparent 70%)" }} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-28">
          <SectionHeading
            number="5.0"
            eyebrow="Voces de la península"
            icon="star"
            align="center"
            tone="light"
            title={<>Nos eligen</>}
            accent="con el cuchillo en la mano."
            description="Restaurantes, parrillas y cocinas de hotel que compran semana a semana desde la planta."
          />

          <Reveal delay={80} className="mt-7 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brass-500/35 bg-brass-400/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-carbon-900/60">
              <Icon name="sparkle" className="w-3.5 h-3.5 text-brass-500" />
              Ejemplos de nuestro tipo de cliente · testimonios pendientes de validación
            </span>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {QUOTES.map((q, i) => (
              <Reveal key={q.role + q.place} delay={i * 90} className="h-full">
                <figure className="relative h-full flex flex-col rounded-[26px] bg-bone-50 border border-carbon-900/10 p-7 shadow-[0_24px_60px_-30px_rgba(19,16,16,0.45)]">
                  <span className="absolute top-5 right-6 font-display text-7xl leading-none text-carmine-500/12 select-none" aria-hidden="true">”</span>
                  <div className="flex gap-1 text-brass-500" aria-label="5 de 5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Icon key={n} name="star" className="w-4 h-4 fill-current" strokeWidth={1} />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 font-serif italic text-[17px] leading-relaxed text-carbon-900/80">
                    “{q.quote}”
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-carbon-900/10">
                    <p className="text-sm font-extrabold">{q.role}</p>
                    <p className="text-[12px] font-semibold text-carbon-900/50">{q.place}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-carbon-900/10 bg-bone-50 px-6 py-5">
            <p className="text-sm font-semibold text-carbon-900/65">
              <span className="font-extrabold text-carbon-900">¿Tienes una cocina que abastecer?</span>{" "}
              Cotizamos por consumo semanal y programamos la ruta.
            </p>
            <a href={waQuote()} target="_blank" rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-carbon-900 hover:bg-carmine-600 px-5 py-3 text-sm font-extrabold text-bone-50 transition-all active:scale-95">
              <Icon name="whatsapp" className="w-4 h-4" strokeWidth={2.2} />
              Hablar con la planta
            </a>
          </Reveal>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="relative bg-carbon-900 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-400/50 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.25em] text-brass-300">
                <Icon name="sparkle" className="w-4 h-4" />
                Antes de comprar
              </span>
              <h2 className="mt-3 font-display uppercase text-4xl sm:text-5xl text-bone-50 tracking-wide">
                Preguntas <span className="text-carmine-400">frecuentes</span>
              </h2>
            </div>
            <p className="text-sm font-semibold text-bone-300/55 max-w-xs">
              Lo que más nos preguntan en el mostrador y por WhatsApp.
            </p>
          </div>

          <div className="mt-8 divide-y divide-bone-100/10 border-y border-bone-100/10">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="w-full flex items-center justify-between gap-5 py-5 text-left group"
                  >
                    <span className={`font-bold text-[15px] sm:text-base transition-colors ${isOpen ? "text-brass-300" : "text-bone-100 group-hover:text-brass-300"}`}>
                      {f.q}
                    </span>
                    <span className={`shrink-0 grid place-items-center w-8 h-8 rounded-full border transition-all ${isOpen ? "border-brass-400 bg-brass-400 text-carbon-950 rotate-180" : "border-bone-100/20 text-bone-200/70"}`}>
                      <Icon name="chevronDown" className="w-4 h-4" strokeWidth={2.2} />
                    </span>
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <p className="overflow-hidden text-[14px] leading-relaxed text-bone-200/65 max-w-2xl">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
