import { useCallback, useState } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";
import Atlas from "./components/Atlas";
import Shop from "./components/Shop";
import Plant from "./components/Plant";
import Testimonials from "./components/Testimonials";
import Branches from "./components/Branches";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

/** No enviar métricas cuando se navega en local (dev / preview). */
const beforeSend = (event: BeforeSendEvent) => (location.hostname === "localhost" ? null : event);

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
    track("contacto_cotizacion");
  }, []);

  return (
    <div className="bg-carbon-950 text-bone-100 font-sans antialiased">
      <div className="grain-overlay" aria-hidden="true" />

      <Nav />

      <main>
        <Hero />
        <Heritage />
        <Atlas />
        <Shop />
        <Plant />
        <Testimonials />
        <Branches onNotify={notify} />
      </main>

      <Footer />

      <FloatingWhatsApp />

      {toast && (
        <div
          role="status"
          className="fixed z-[95] left-4 right-4 bottom-24 sm:left-auto sm:right-6 sm:bottom-24 animate-toast-in flex items-center gap-3 rounded-2xl border border-verdin-400/50 bg-carbon-800/95 backdrop-blur px-4 py-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] sm:max-w-xs"
        >
          <span className="shrink-0 grid place-items-center w-8 h-8 rounded-full bg-verdin-500 text-carbon-950">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 12.5l5 5L19.5 7" />
            </svg>
          </span>
          <p className="text-sm font-bold text-bone-100 leading-snug">{toast}</p>
        </div>
      )}

      <Analytics beforeSend={beforeSend} />
    </div>
  );
}
