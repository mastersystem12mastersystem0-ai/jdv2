import Icon from "./icons";
import { waQuote } from "../data";

/** Botón fijo de cotización: visible en todo el sitio, prioridad en móvil. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={waQuote()}
      target="_blank"
      rel="noreferrer"
      className="fixed z-[75] bottom-4 right-4 sm:bottom-6 sm:right-6 inline-flex items-center justify-center gap-0 sm:gap-2.5 rounded-full bg-verdin-500 p-0 w-[52px] h-[52px] sm:w-auto sm:h-auto sm:pl-4 sm:pr-5 sm:py-3.5 font-extrabold text-carbon-950 shadow-[0_12px_40px_rgba(95,138,64,0.45)] hover:bg-verdin-400 hover:-translate-y-0.5 transition-all active:scale-95"
      aria-label="Cotizar por WhatsApp"
    >
      <span className="relative grid place-items-center w-7 h-7">
        <span className="absolute inset-0 rounded-full bg-carbon-950/15 animate-ping" aria-hidden="true" />
        <Icon name="whatsapp" className="w-6 h-6 relative" strokeWidth={2} />
      </span>
      <span className="hidden sm:block text-sm leading-none">
        Cotizar
        <span className="block text-[10px] font-bold opacity-70 mt-1">por WhatsApp</span>
      </span>
    </a>
  );
}
