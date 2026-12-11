import Icon from "./icons";
import Reveal, { CountUp } from "./Reveal";
import SectionHeading from "./SectionHeading";

const TIMELINE = [
  {
    year: "1952",
    title: "Nace el oficio",
    text: "La familia abre su primera carnicería en el oriente de Yucatán. El mostrador, la báscula de brazo y la palabra dada como garantía.",
    icon: "cleaver",
  },
  {
    year: "1990",
    title: "Segunda generación",
    text: "Los hijos toman el relevo y amplían la selección de reses: compra directa a productores del oriente del estado.",
    icon: "cow",
  },
  {
    year: "2008",
    title: "Planta TIF 587",
    text: "Se inaugura la planta de inspección federal en el km 5 Tizimín–Kikil. Trazabilidad, veterinario en línea y deshuese especializado.",
    icon: "badge",
  },
  {
    year: "2020",
    title: "Riviera Maya",
    text: "Abrimos Mérida, Playa del Carmen y Tulum con rutas refrigeradas propias y cortes al vacío para restaurantes.",
    icon: "truck",
  },
  {
    year: "2026",
    title: "Casa digital",
    text: "Este sitio: catálogo abierto, guía de cortes y cotización directa, sin intermediarios ni letra pequeña.",
    icon: "sparkle",
  },
];

const VALUES = [
  { icon: "badge", title: "Inspección federal", text: "Cada canal pasa revisión ante y post mortem. Sin excepciones ni atajos." },
  { icon: "knife", title: "Corte a cuchillo", text: "Deshuese manual que respeta la costura natural de cada pieza." },
  { icon: "clock", title: "Maduración propia", text: "Cámaras a 0–2 °C durante 21 a 45 días, según el corte." },
  { icon: "truck", title: "Frío sin cortes", text: "Rutas de 0 a 4 °C a Mérida, Playa del Carmen y Tulum." },
];

export default function Heritage() {
  return (
    <section id="legado" className="relative bg-carbon-950 overflow-hidden">
      {/* fondo editorial */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(241,233,218,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(241,233,218,0.55) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="absolute -left-40 top-40 w-[520px] h-[520px] rounded-full bg-carmine-700/16 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-20 items-start">
          {/* retrato de archivo */}
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              number="1952"
              eyebrow="Nuestro legado"
              icon="cow"
              title={<>Setenta años</>}
              accent="en el mismo oficio."
              description="No somos una marca nueva con historia prestada. Somos una carnicería de Yucatán que aprendió a seleccionar, madurar y cortar con paciencia, generación tras generación."
            />

            <Reveal delay={120} className="mt-9 relative">
              <div className="relative rounded-[26px] overflow-hidden border border-brass-400/25 p-2 bg-carbon-900/60">
                <div className="relative rounded-[18px] overflow-hidden">
                  <img
                    src="/images/heritage.jpg"
                    alt="Recreación de una carnicería familiar de mediados del siglo XX"
                    className="w-full h-[330px] sm:h-[390px] object-cover [filter:sepia(0.35)_contrast(1.05)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-carbon-950/70 backdrop-blur border border-brass-400/30 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brass-300">
                    Imagen de archivo
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <p className="text-[12px] font-semibold text-bone-200/80 leading-snug">
                      La primera carnicería,<br />oriente de Yucatán
                    </p>
                    <span className="font-display text-5xl leading-none text-bone-50/90">1952</span>
                  </div>
                </div>
              </div>
              {/* esquinas de latón */}
              <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-8 h-8 border-t-2 border-l-2 border-brass-400/70 rounded-tl-md" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-8 h-8 border-b-2 border-r-2 border-brass-400/70 rounded-br-md" aria-hidden="true" />
            </Reveal>

            <div className="mt-7 grid grid-cols-3 divide-x divide-bone-100/10 rounded-2xl border border-bone-100/10 bg-carbon-900/60">
              {[
                { v: 74, suffix: "+", label: "Años de oficio" },
                { v: 4, suffix: "", label: "Sucursales" },
                { v: 44, suffix: "", label: "Cortes" },
              ].map((s) => (
                <div key={s.label} className="px-4 py-4 text-center">
                  <p className="font-display text-2xl text-bone-50">
                    <CountUp to={s.v} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-bone-300/55">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* línea de tiempo */}
          <div>
            <Reveal className="flex items-center gap-3 mb-7">
              <h3 className="font-display uppercase text-xl tracking-[0.08em] text-bone-50">Línea de tiempo</h3>
              <span className="h-px flex-1 bg-gradient-to-r from-carmine-500/50 to-transparent" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-bone-300/45">1952 — hoy</span>
            </Reveal>

            <ol className="relative">
              <span className="absolute left-[27px] top-3 bottom-10 w-px bg-gradient-to-b from-carmine-500/70 via-brass-400/40 to-transparent" aria-hidden="true" />
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} as="li" delay={i * 70} className="relative flex gap-5 pb-8 last:pb-0">
                  <span className="relative z-10 shrink-0 grid place-items-center w-14 h-14 rounded-full border border-bone-100/12 bg-carbon-900 text-carmine-300 shadow-[0_0_0_6px_rgba(11,9,8,1)]">
                    <Icon name={t.icon} className="w-5 h-5" />
                  </span>
                  <div className="flex-1 rounded-2xl border border-bone-100/8 bg-carbon-800/50 px-5 py-4 hover:border-brass-400/35 transition-colors">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-xl text-brass-300 tracking-wide">{t.year}</span>
                      <h4 className="font-extrabold text-[15px] text-bone-50">{t.title}</h4>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-bone-200/60">{t.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 60} className="rounded-2xl border border-bone-100/10 bg-carbon-900/70 p-4">
                  <span className="inline-grid place-items-center w-9 h-9 rounded-xl bg-carmine-500/12 border border-carmine-500/25 text-carmine-300">
                    <Icon name={v.icon} className="w-4 h-4" />
                  </span>
                  <h4 className="mt-2.5 text-sm font-extrabold text-bone-50">{v.title}</h4>
                  <p className="mt-1 text-[12px] leading-relaxed text-bone-300/55">{v.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
