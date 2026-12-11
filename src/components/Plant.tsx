import { useEffect, useRef, useState } from "react";
import { agingStage } from "../data";
import Icon from "./icons";
import Reveal, { CountUp } from "./Reveal";

const YT_ID = "I_Pzs7PUFuc";

/** Banda de video de fondo (YouTube) con reproducción automática en silencio y botón de sonido. */
function PlantVideo() {
  const [muted, setMuted] = useState(true);
  const playerRef = useRef<{ mute: () => void; unMute: () => void; destroy?: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const w = window as unknown as Record<string, unknown>;
    const init = () => {
      const YT = w.YT as { Player: new (id: string, opts: object) => unknown } | undefined;
      if (cancelled || !YT) return;
      playerRef.current = new YT.Player("jd-plant-video", {
        events: { onReady: (e: { target: { mute: () => void } }) => e.target.mute() },
      }) as typeof playerRef.current;
    };
    if (w.YT) {
      init();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
      w.onYouTubeIframeAPIReady = init;
    }
    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch {
        /* el reproductor ya pudo haberse desmontado */
      }
    };
  }, []);

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  return (
    <div className="relative h-[64vh] min-h-[440px] overflow-hidden">
      {/* póster: miniatura del video mientras carga / si no puede reproducirse */}
      <img
        src={`https://i.ytimg.com/vi/${YT_ID}/hqdefault.jpg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <iframe
        id="jd-plant-video"
        title="Video de la planta JD Carnes en Tizimín, Yucatán"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: "100vw", height: "56.25vw", minWidth: "177.78vh", minHeight: "100vh" }}
        src={`https://www.youtube-nocookie.com/embed/${YT_ID}?autoplay=1&mute=1&loop=1&playlist=${YT_ID}&controls=0&playsinline=1&rel=0&modestbranding=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        frameBorder={0}
      />
      <div className="absolute inset-0 bg-carbon-950/55" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-carbon-950/70" aria-hidden="true" />

      <div className="absolute bottom-6 left-5 sm:left-8 flex items-center gap-3">
        <span className="grid place-items-center w-11 h-11 rounded-full border-2 border-brass-400/70 bg-carbon-950/60 backdrop-blur text-center shrink-0">
          <span>
            <span className="block text-[8px] font-extrabold tracking-[0.25em] text-brass-300">TIF</span>
            <span className="block font-display text-lg text-bone-50 leading-none">587</span>
          </span>
        </span>
        <div>
          <p className="font-display uppercase text-xl sm:text-2xl text-bone-50 tracking-wide leading-none">Dentro de la planta</p>
          <p className="text-xs sm:text-sm font-bold text-bone-200/75 mt-1">Km 5 Tizimín–Kikil · Yucatán</p>
        </div>
      </div>

      <button
        onClick={toggleMute}
        className="absolute bottom-6 right-5 sm:right-8 inline-flex items-center gap-2 rounded-full border border-bone-100/25 bg-carbon-950/60 backdrop-blur px-4 py-2.5 text-xs font-extrabold text-bone-100 hover:border-brass-400 hover:text-brass-300 transition-colors"
        aria-label={muted ? "Activar sonido del video" : "Silenciar video"}
      >
        <Icon name={muted ? "volumeX" : "volume"} className="w-4 h-4" />
        {muted ? "Con sonido" : "Silenciar"}
      </button>
    </div>
  );
}

const STEPS = [
  { icon: "badge", title: "Recepción e inspección", text: "Médico veterinario federal en sitio: revisión ante mortem y post mortem de cada canal, sin excepciones." },
  { icon: "cleaver", title: "Deshuese en sala fría", text: "Sala a 8 °C. Cada pieza se separa a mano respetando sus costuras naturales, como dicta el oficio." },
  { icon: "clock", title: "Maduración en cámara propia", text: "De 21 a 45 días a 0–2 °C con humedad controlada. Aquí es donde el corte fino gana su terneza." },
  { icon: "knife", title: "Corte fino al pedido", text: "Del churrasco de media pulgada al tomahawk de dos. El grosor lo decides tú, no la vitrina." },
  { icon: "vacuum", title: "Empaque al vacío", text: "Etiqueta con lote, fecha de corte y trazabilidad completa: de qué canal salió tu pieza." },
  { icon: "snowflake", title: "Cadena de frío a sucursal", text: "Rutas refrigeradas de 0 a 4 °C hacia Mérida, Playa del Carmen y Tulum. Nunca se rompe la cadena." },
];

const PRESETS = [
  { d: 7, label: "Fresco" },
  { d: 21, label: "21 días" },
  { d: 28, label: "28 días" },
  { d: 45, label: "45 días" },
];

function AgingLab() {
  const [days, setDays] = useState(21);
  const stage = agingStage(days);
  const tenderness = Math.min(96, Math.round(42 + days * 1.4));
  const intensity = Math.min(98, Math.round(18 + days * 1.8));
  const shrink = Math.round(8 + days * 0.5);
  const grade = days / 45;

  return (
    <Reveal className="mt-16 grid lg:grid-cols-2 rounded-[32px] overflow-hidden bg-carbon-800 border border-bone-100/10">
      <div className="relative min-h-[300px]">
        <img
          src="/images/dryage.jpg"
          alt="Cámara de maduración con lomos de res y muro de sal"
          className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-500"
          style={{ filter: `sepia(${grade * 0.35}) saturate(${1 - grade * 0.2}) brightness(${1 - grade * 0.12})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-transparent to-carbon-950/30" />
        <div className="absolute bottom-5 left-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-brass-300">Cámara de maduración · Planta Tizimín</p>
          <p className="mt-1 font-display text-6xl text-bone-50 leading-none">
            {days}<span className="text-2xl ml-1.5 text-bone-200/70">días</span>
          </p>
        </div>
        <span className="absolute top-5 left-6 inline-flex items-center gap-2 rounded-full bg-carbon-950/70 backdrop-blur border border-steel-400/40 px-3.5 py-1.5 text-xs font-extrabold text-steel-300">
          <Icon name="snowflake" className="w-4 h-4" />
          0–2 °C · HR 82 %
        </span>
      </div>

      <div className="p-7 sm:p-10">
        <h3 className="font-display uppercase text-3xl text-bone-50 tracking-wide">Maduración en vivo</h3>
        <p className="font-serif italic text-brass-300 mt-1">mueve los días y mira cómo cambia tu corte</p>

        <input
          type="range" min={0} max={45} step={1} value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="slider-jd mt-7"
          style={{ ["--fill" as string]: `${(days / 45) * 100}%` }}
          aria-label="Días de maduración"
        />
        <div className="mt-3 flex gap-2">
          {PRESETS.map((p) => (
            <button key={p.d} onClick={() => setDays(p.d)} aria-pressed={days === p.d}
              className={`flex-1 rounded-lg py-2 text-[12px] font-extrabold transition-all active:scale-95 ${
                days === p.d ? "bg-carmine-500 text-bone-50" : "bg-carbon-950/70 border border-bone-100/10 text-bone-200/65 hover:border-brass-400/50"
              }`}>
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-carbon-950/60 border border-bone-100/8 p-5">
          <p className="font-display uppercase text-xl text-brass-300 tracking-wide">{stage.name}</p>
          <p className="mt-1.5 text-sm text-bone-200/70 leading-relaxed">{stage.desc}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {stage.notes.map((n) => (
              <span key={n} className="rounded-full bg-brass-400/12 border border-brass-400/30 px-3 py-1 text-[11px] font-bold text-brass-300">{n}</span>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[
            { label: "Terneza", v: tenderness, from: "#e4574c", to: "#d4a94e" },
            { label: "Intensidad de sabor", v: intensity, from: "#9e1f22", to: "#f2913d" },
          ].map((m) => (
            <div key={m.label}>
              <div className="flex justify-between text-xs font-extrabold uppercase tracking-wider">
                <span className="text-bone-300/60">{m.label}</span>
                <span className="text-bone-100 tabular-nums">{m.v} %</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-carbon-950 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${m.v}%`, background: `linear-gradient(90deg, ${m.from}, ${m.to})` }} />
              </div>
            </div>
          ))}
          <p className="text-[12px] font-semibold text-bone-300/55">
            Merma estimada por evaporación y recorte de costra: <span className="text-ember-300 font-extrabold">{shrink} %</span>. Por eso un 45 días cuesta más: concentras sabor, no agua.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Plant() {
  return (
    <section id="planta" className="relative bg-carbon-950 overflow-hidden">
      <PlantVideo />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(241,233,218,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(241,233,218,0.6) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      <div className="absolute -left-40 top-24 w-[500px] h-[500px] rounded-full bg-steel-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute -right-40 bottom-40 w-[520px] h-[520px] rounded-full bg-carmine-700/15 blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-20">
          {/* columna fija */}
          <div className="lg:sticky lg:top-28 self-start">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-steel-500/12 border border-steel-400/40 px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] uppercase text-steel-300">
                <Icon name="badge" className="w-4 h-4" />
                Planta TIF 587
              </span>
              <h2 className="mt-6 font-display uppercase text-5xl sm:text-7xl leading-[0.95] text-bone-50">
                Aquí se hace
                <span className="block font-serif italic normal-case font-semibold text-3xl sm:text-4xl text-brass-300 mt-2">
                  con oficio y con ley.
                </span>
              </h2>
              <p className="mt-5 text-lg text-bone-200/70 leading-relaxed max-w-lg">
                Un establecimiento TIF opera bajo inspección federal permanente del SENASICA.
                Eso significa trazabilidad de cada canal, veterinario en línea y estándares
                que nos permiten llevar tu corte a cualquier mesa de la península.
              </p>
            </Reveal>

            <Reveal delay={140} className="mt-8 relative rounded-[28px] overflow-hidden group">
              <img src="/images/plant.jpg" alt="Maestro cortador trabajando un lomo en la planta JD" className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display uppercase text-2xl text-bone-50 tracking-wide">Km 5 Tizimín–Kikil</p>
                  <p className="text-sm font-bold text-bone-200/75">Tizimín, Yucatán · Visitas con cita</p>
                </div>
                <span className="grid place-items-center w-16 h-16 rounded-full border-2 border-brass-400/70 bg-carbon-950/60 backdrop-blur text-center shrink-0">
                  <span>
                    <span className="block text-[8px] font-extrabold tracking-[0.25em] text-brass-300">TIF</span>
                    <span className="block font-display text-xl text-bone-50 leading-none">587</span>
                  </span>
                </span>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { v: 2, suffix: " °C", label: "Cámaras de maduración" },
                { v: 100, suffix: " %", label: "Canales inspeccionados" },
                { v: 24, suffix: " h", label: "Del corte a sucursal" },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 80} className="rounded-2xl bg-carbon-800/70 border border-bone-100/10 px-4 py-4">
                  <p className="font-display text-2xl text-bone-50 whitespace-nowrap"><CountUp to={s.v} suffix={s.suffix} /></p>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-bone-300/60 leading-snug">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* proceso */}
          <div>
            <Reveal className="flex items-center gap-3">
              <h3 className="font-display uppercase text-2xl text-bone-50 tracking-wide">De la canal al vacío</h3>
              <span className="h-px flex-1 bg-gradient-to-r from-carmine-500/60 to-transparent" />
            </Reveal>
            <ol className="mt-8 space-y-5">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} as="li" delay={i * 70} className="relative flex gap-5 rounded-[24px] bg-carbon-800/60 border border-bone-100/8 p-5 sm:p-6 hover:border-carmine-500/40 transition-colors">
                  <div className="shrink-0 flex flex-col items-center">
                    <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-carmine-500 to-carmine-700 text-bone-50 shadow-lg shadow-carmine-700/40">
                      <Icon name={s.icon} className="w-5.5 h-5.5" />
                    </span>
                    {i < STEPS.length - 1 && <span className="mt-2 w-px flex-1 bg-gradient-to-b from-carmine-500/50 to-transparent" />}
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-brass-400">Paso 0{i + 1}</p>
                    <h4 className="mt-1 font-bold text-lg text-bone-50">{s.title}</h4>
                    <p className="mt-1.5 text-sm text-bone-200/65 leading-relaxed">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={120} className="mt-8 flex flex-wrap gap-2.5">
              {["TIF 587 · SENASICA", "MVZ en línea", "Sistema HACCP", "Trazabilidad por lote"].map((c) => (
                <span key={c} className="inline-flex items-center gap-2 rounded-full bg-verdin-500/10 border border-verdin-400/35 px-4 py-2 text-xs font-extrabold text-verdin-300">
                  <Icon name="check" className="w-3.5 h-3.5" strokeWidth={2.6} />
                  {c}
                </span>
              ))}
            </Reveal>
          </div>
        </div>

        <AgingLab />
      </div>
    </section>
  );
}
