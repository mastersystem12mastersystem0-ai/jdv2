import { useEffect, useRef } from "react";
import Icon from "./icons";
import { CountUp } from "./Reveal";

const MARQUEE = ["TIF 587 · Inspección federal", "Maduración controlada", "Cadena de frío 0–4 °C", "Corte del día", "Mayoreo y menudeo", "Empaque al vacío"];

const EMBERS = [
  { left: "12%", delay: "0s", dur: "5.2s", size: 5, sway: "26px", c: "#f2913d" },
  { left: "22%", delay: "1.6s", dur: "6s", size: 4, sway: "-20px", c: "#e4574c" },
  { left: "38%", delay: "3s", dur: "5.6s", size: 6, sway: "18px", c: "#f7b56a" },
  { left: "55%", delay: "0.8s", dur: "6.4s", size: 4, sway: "-30px", c: "#f2913d" },
  { left: "68%", delay: "2.2s", dur: "5s", size: 5, sway: "24px", c: "#e4574c" },
  { left: "80%", delay: "4s", dur: "6.2s", size: 4, sway: "-16px", c: "#f7b56a" },
  { left: "90%", delay: "1.2s", dur: "5.8s", size: 5, sway: "20px", c: "#f2913d" },
];

function Smoke() {
  return (
    <svg viewBox="0 0 60 60" className="w-16 h-16 text-bone-100/80" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${14 + i * 16} 52 C ${8 + i * 16} 42, ${20 + i * 16} 34, ${14 + i * 16} 22 C ${10 + i * 16} 14, ${18 + i * 16} 10, ${15 + i * 16} 4`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="animate-sizzle"
          style={{ animationDelay: `${i * 0.9}s`, transformOrigin: "center bottom" }}
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (imgRef.current && y < window.innerHeight * 1.2) {
          imgRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.12)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="inicio" className="relative min-h-svh flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src="/images/hero.jpg"
          alt="Ribeye premium con marmoleo sobre piedra oscura"
          className="w-full h-full object-cover object-[70%_center] scale-[1.12] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/80 to-carbon-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-carbon-950/60" />
      </div>

      {/* auras de brasa */}
      <div className="absolute -left-40 top-1/4 w-[560px] h-[560px] rounded-full bg-carmine-600/25 blur-[130px] animate-drift pointer-events-none" />
      <div className="absolute right-[-120px] top-[-80px] w-[460px] h-[460px] rounded-full bg-ember-500/15 blur-[120px] animate-drift pointer-events-none" style={{ animationDelay: "-10s" }} />

      {/* chispas que suben */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none" aria-hidden="true">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full animate-ember blur-[1px]"
            style={{
              left: e.left,
              width: e.size,
              height: e.size,
              background: e.c,
              boxShadow: `0 0 ${e.size * 2.5}px ${e.c}`,
              animationDelay: e.delay,
              animationDuration: e.dur,
              ["--sway" as string]: e.sway,
            }}
          />
        ))}
      </div>

      <div className="absolute right-[26%] top-[28%] hidden lg:block pointer-events-none">
        <Smoke />
      </div>

      {/* riel editorial vertical */}
      <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 text-bone-200/35" aria-hidden="true">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-brass-400/60" />
        <span className="[writing-mode:vertical-rl] text-[10px] font-extrabold uppercase tracking-[0.4em]">
          Est. 1952 · Yucatán · México
        </span>
        <span className="h-16 w-px bg-gradient-to-t from-transparent to-brass-400/60" />
      </div>

      <div className="relative flex-1 flex items-center max-w-7xl mx-auto w-full px-5 sm:px-8 pt-40 max-md:pt-28 pb-24">
        <div className="max-w-2xl">
          <div className="hero-in inline-flex items-center gap-2.5 rounded-full border border-brass-400/40 bg-carbon-900/60 backdrop-blur px-4 py-2 text-[13px] font-bold text-brass-300" style={{ animationDelay: "80ms" }}>
            <Icon name="badge" className="w-4 h-4" />
            Establecimiento TIF 587 · Inspección federal continua
          </div>

          <h1 className="hero-in mt-6 text-bone-50" style={{ animationDelay: "200ms" }}>
            <span className="block font-display uppercase text-[17vw] leading-[0.95] sm:text-8xl lg:text-[108px] tracking-[0.01em]">
              Cortes finos
            </span>
            <span className="block font-serif italic font-semibold text-[9.5vw] sm:text-5xl lg:text-[58px] leading-tight mt-1 text-transparent bg-clip-text bg-gradient-to-r from-carmine-400 via-ember-400 to-brass-300 pr-3">
              orgullo yucateco.
            </span>
          </h1>

          <p className="hero-in mt-6 text-lg text-bone-200/85 max-w-xl leading-relaxed" style={{ animationDelay: "340ms" }}>
            Planta procesadora en el <strong className="text-bone-50">km 5 de la carretera Tizimín–Kikil</strong>.
            Desde 1952: res seleccionada, maduración en cámara propia y cadena de frío hasta
            nuestras sucursales en Mérida, Playa del Carmen y Tulum.
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "470ms" }}>
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-carmine-500 to-carmine-600 px-7 py-4 font-extrabold text-bone-50 shadow-xl shadow-carmine-600/35 hover:shadow-carmine-500/50 hover:brightness-110 transition-all active:scale-95"
            >
              <Icon name="cleaver" className="w-5 h-5" />
              Ver los cortes
            </a>
            <a
              href="#planta"
              className="inline-flex items-center gap-2.5 rounded-full border border-bone-100/25 px-7 py-4 font-bold text-bone-100 hover:border-brass-400 hover:text-brass-300 transition-colors"
            >
              Conoce la planta
            </a>
          </div>

          <div className="hero-in mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-bone-200/55" style={{ animationDelay: "540ms" }}>
            <span className="inline-flex items-center gap-1.5"><Icon name="badge" className="w-3.5 h-3.5 text-brass-400" /> TIF 587</span>
            <span className="inline-flex items-center gap-1.5"><Icon name="snowflake" className="w-3.5 h-3.5 text-steel-300" /> Cadena de frío</span>
            <span className="inline-flex items-center gap-1.5"><Icon name="cow" className="w-3.5 h-3.5 text-carmine-400" /> Res seleccionada</span>
          </div>

          <dl className="hero-in mt-10 grid grid-cols-3 gap-6 max-w-lg" style={{ animationDelay: "600ms" }}>
            {[
              { v: 4, suffix: "", label: "Ubicaciones en la península" },
              { v: 21, suffix: " días", label: "Maduración estándar" },
              { v: 100, suffix: " %", label: "Inspección federal" },
            ].map((s) => (
              <div key={s.label} className="border-l-2 border-carmine-500/60 pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl text-bone-50 whitespace-nowrap">
                  <CountUp to={s.v} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-[11px] font-bold uppercase tracking-wider text-bone-300/70 leading-snug">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* sello TIF giratorio */}
      <div className="absolute right-10 bottom-28 hidden lg:grid place-items-center w-[140px] h-[140px] hero-in" style={{ animationDelay: "800ms" }}>
        <svg viewBox="0 0 140 140" className="absolute inset-0 animate-spin-slower" aria-hidden="true">
          <defs>
            <path id="sealTif" d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
          </defs>
          <text className="fill-brass-300/90" fontSize="10.5" fontWeight="700" letterSpacing="2">
            <textPath href="#sealTif">ESTABLECIMIENTO TIF 587 · SENASICA · SADER ·</textPath>
          </text>
        </svg>
        <span className="grid place-items-center w-[74px] h-[74px] rounded-full bg-carmine-600/25 border-2 border-brass-400/50 backdrop-blur text-center">
          <span>
            <span className="block text-[9px] font-extrabold tracking-[0.3em] text-brass-300">TIF</span>
            <span className="block font-display text-2xl text-bone-50 leading-none">587</span>
          </span>
        </span>
      </div>

      <a
        href="#cortes"
        className="hero-in absolute bottom-20 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-bone-200/60 hover:text-brass-300 transition-colors"
        style={{ animationDelay: "950ms" }}
        aria-label="Bajar al atlas de cortes"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Desliza</span>
        <Icon name="arrowDown" className="w-4 h-4 animate-floaty" />
      </a>

      {/* marquesina */}
      <div className="relative border-y border-carbon-950/40 bg-gradient-to-r from-carmine-700 via-carmine-500 to-carmine-700 overflow-hidden">
        <div className="flex w-max animate-marquee py-3.5" aria-hidden="true">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 text-bone-50 font-extrabold uppercase tracking-[0.18em] text-sm whitespace-nowrap">
              {t}
              <Icon name="cleaver" className="w-4 h-4 text-carbon-950/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
