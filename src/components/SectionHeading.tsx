import type { ReactNode } from "react";
import Icon from "./icons";
import Reveal from "./Reveal";

interface Props {
  eyebrow: string;
  number: string;
  title: ReactNode;
  accent: ReactNode;
  description?: string;
  icon?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

/** Encabezado editorial reutilizable: número de sección, filete y subtítulo en serif. */
export default function SectionHeading({
  eyebrow,
  number,
  title,
  accent,
  description,
  icon = "cleaver",
  tone = "dark",
  align = "left",
  className = "",
}: Props) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <Reveal className={`${centered ? "mx-auto text-center max-w-3xl" : "max-w-2xl"} ${className}`}>
      <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
        <span className={`font-display text-sm tracking-[0.3em] ${dark ? "text-carmine-400/80" : "text-carmine-600/80"}`}>
          {number}
        </span>
        <span className={`h-px w-10 ${dark ? "bg-brass-400/50" : "bg-carmine-600/30"}`} />
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] ${
            dark
              ? "border-brass-400/35 bg-brass-400/8 text-brass-300"
              : "border-carmine-600/25 bg-carmine-500/8 text-carmine-600"
          }`}
        >
          <Icon name={icon} className="w-3.5 h-3.5" strokeWidth={2} />
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-6 font-display uppercase leading-[0.92] tracking-[0.005em] text-[13vw] sm:text-6xl lg:text-[68px] text-balance ${
          dark ? "text-bone-50" : "text-carbon-900"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-2 font-serif italic font-semibold leading-tight text-[8vw] sm:text-3xl lg:text-[34px] text-balance ${
          dark ? "text-transparent bg-clip-text bg-gradient-to-r from-carmine-400 via-ember-400 to-brass-300 pr-2" : "text-carmine-600"
        }`}
      >
        {accent}
      </p>

      {description && (
        <p className={`mt-5 text-[16px] sm:text-lg leading-relaxed ${dark ? "text-bone-200/70" : "text-carbon-900/65"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
