import { useState } from "react";
import Icon from "./icons";
import Reveal from "./Reveal";
import { Logo } from "./Nav";
import { BRANCHES, waLink } from "../data";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("ok");
  };

  return (
    <footer id="contacto" className="relative bg-carbon-950 border-t border-bone-100/10 overflow-hidden">
      <div className="absolute -top-32 left-1/3 w-[500px] h-[300px] rounded-full bg-carmine-700/12 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10">
        <Reveal className="grid lg:grid-cols-2 gap-8 items-center pb-14 border-b border-bone-100/10">
          <div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl text-bone-50 leading-[0.98]">
              La lista del <span className="text-transparent bg-clip-text bg-gradient-to-r from-carmine-400 to-brass-300">carnicero</span>
            </h2>
            <p className="mt-3 text-bone-200/65 leading-relaxed max-w-md">
              Cada viernes: el corte de la semana, precios de mayoreo y una receta del maestro
              cortador. Directo a tu correo, sin rellenos — como nuestra molida.
            </p>
          </div>
          {state === "ok" ? (
            <div className="flex items-center gap-4 rounded-2xl bg-verdin-500/10 border border-verdin-400/35 px-6 py-5 animate-pop">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-verdin-500 text-carbon-950 shrink-0">
                <Icon name="check" className="w-5 h-5" strokeWidth={2.6} />
              </span>
              <div>
                <p className="font-extrabold text-verdin-300">¡Estás en la lista!</p>
                <p className="text-sm text-bone-200/65">El viernes llega la primera carta, con el corte de la semana.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Icon name="mail" className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-bone-300/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
                    placeholder="tu@correo.com"
                    aria-label="Tu correo electrónico"
                    className={`w-full rounded-full bg-carbon-800 border pl-12 pr-5 py-4 text-sm font-semibold text-bone-100 placeholder:text-bone-300/40 outline-none transition-colors focus:border-brass-400 ${
                      state === "error" ? "border-carmine-500" : "border-bone-100/15 hover:border-bone-100/30"
                    }`}
                  />
                </div>
                <button type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-carmine-500 hover:bg-carmine-400 px-7 py-4 font-extrabold text-bone-50 transition-all active:scale-95 shadow-lg shadow-carmine-600/30">
                  Apuntarme
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
              {state === "error" && (
                <p className="mt-2.5 ml-4 text-xs font-bold text-carmine-300">Ese correo no parece válido. Revísalo, por favor.</p>
              )}
            </form>
          )}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          <div>
            <Logo />
            <p className="mt-5 text-sm text-bone-200/60 leading-relaxed max-w-xs">
              Planta procesadora de cortes finos TIF 587. Desde 1952, del oriente de Yucatán
              para toda la península, con el mismo estándar en cada corte.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                { icon: "whatsapp", href: waLink("Hola JD Carnes, quiero hacer un pedido."), label: "WhatsApp de JD Carnes" },
                { icon: "phone", href: "tel:+529868632158", label: "Llamar a la planta" },
                { icon: "mail", href: "mailto:pedidos@jdcarnes.mx", label: "Escribir un correo" },
              ].map((s) => (
                <a key={s.icon} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label}
                  className="grid place-items-center w-10 h-10 rounded-full border border-bone-100/15 text-bone-200/80 hover:border-brass-400 hover:text-brass-300 hover:-translate-y-0.5 transition-all">
                  <Icon name={s.icon} className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explora">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.25em] text-brass-400">Explora</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {[
                ["#cortes", "Atlas del corte"],
                ["#catalogo", "Catálogo de cortes"],
                ["#planta", "Planta TIF 587"],
                ["#sucursales", "Sucursales"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-bone-200/65 hover:text-brass-300 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.25em] text-brass-400">Sucursales</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-bone-200/65">
              {BRANCHES.map((b) => (
                <li key={b.id} className="flex items-start justify-between gap-3">
                  <span>{b.city}</span>
                  <a href={`tel:${b.telHref}`} className="text-bone-200/80 hover:text-brass-300 transition-colors tabular-nums">{b.tel}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.25em] text-brass-400">La planta</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-bone-200/65">
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="w-4 h-4 mt-0.5 text-bone-300/50 shrink-0" />
                Km 5 Carr. Tizimín–Kikil, Yucatán
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="badge" className="w-4 h-4 mt-0.5 text-bone-300/50 shrink-0" />
                Establecimiento TIF 587 · SENASICA
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="w-4 h-4 mt-0.5 text-bone-300/50 shrink-0" />
                Pedidos antes de las 14:00, entrega el mismo día
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="truck" className="w-4 h-4 mt-0.5 text-bone-300/50 shrink-0" />
                Rutas refrigeradas L–S a la Riviera Maya
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-bone-100/10">
          <p className="text-xs font-semibold text-bone-300/50">
            © 2026 JD Carnes · Establecimiento TIF 587 autorizado por SENASICA / SADER · Tizimín, Yucatán, México.
            <span className="block mt-1 text-bone-300/35">Ventas por cotización: no se procesan pagos en línea.</span>
            {typeof window !== "undefined" && window.desktop?.isDesktop && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-brass-400/30 bg-brass-400/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brass-300">
                <span className="w-1.5 h-1.5 rounded-full bg-verdin-400" />
                App de escritorio · Electron {window.desktop.versions.electron}
              </span>
            )}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-bone-100/15 px-4 py-2.5 text-xs font-extrabold text-bone-200/80 hover:border-brass-400 hover:text-brass-300 transition-colors group"
            aria-label="Volver arriba"
          >
            Volver al inicio
            <Icon name="arrowUp" className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
