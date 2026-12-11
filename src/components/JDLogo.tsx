/**
 * Recreación vectorial del logotipo oficial de JD CARNES:
 * círculo rojo con monograma JD, "JD CARNES" y las reglas con "DESDE 1952".
 * Se renderiza en línea para aprovechar las tipografías del documento.
 */
const RED = "#B81C1C";
const INK = "#111111";
const WHITE = "#FFFFFF";

export default function JDLogo({
  className = "",
  framed = true,
  title = "JD Carnes — Desde 1952",
}: {
  className?: string;
  framed?: boolean;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 1000 220"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* fondo blanco del logotipo original */}
      {framed && <rect x="0" y="0" width="1000" height="220" rx="14" fill={WHITE} />}

      {/* anillo rojo */}
      <circle cx="196" cy="120" r="85" fill="none" stroke={RED} strokeWidth="18" />

      {/* monograma JD entrelazado, con filete blanco de separación */}
      <g fontFamily="Georgia, 'Times New Roman', serif" fontWeight="900" fontStyle="italic" fill={RED}>
        <text x="150" y="137" fontSize="112" transform="rotate(-8 182 118)">J</text>
        <text
          x="186"
          y="177"
          fontSize="112"
          transform="rotate(-8 222 140)"
          stroke={WHITE}
          strokeWidth="8"
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          D
        </text>
      </g>

      {/* nombre */}
      <text
        x="310"
        y="133"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="900"
        fontSize="104"
        fill={INK}
        textLength="670"
        lengthAdjust="spacingAndGlyphs"
      >
        JD CARNES
      </text>

      {/* reglas rojas y leyenda */}
      <path d="M315 173 H505 M785 173 H980" stroke={RED} strokeWidth="6" strokeLinecap="square" />
      <text
        x="645"
        y="184"
        textAnchor="middle"
        fontFamily="Archivo, Arial, sans-serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="1.5"
        fill={INK}
        textLength="232"
        lengthAdjust="spacingAndGlyphs"
      >
        DESDE 1952
      </text>
    </svg>
  );
}

/** Chip blanco que porta el logotipo original sobre los fondos oscuros del sitio. */
export function LogoChip({ className = "" }: { className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-xl bg-white border border-bone-200/50 shadow-[0_8px_26px_rgba(0,0,0,0.45)] ${className}`}>
      <JDLogo className="block w-full h-auto" />
    </span>
  );
}
