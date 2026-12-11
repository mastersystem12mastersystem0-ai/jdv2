interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

const PATHS: Record<string, React.ReactNode> = {
  cleaver: (
    <>
      <path d="M3.5 5h13v8.5a2 2 0 0 1-2 2H3.5Z" />
      <path d="M16.5 8.5 21 13l-2.2 2.2-4.4-4.4" />
      <circle cx="6.5" cy="8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  knife: <path d="M3 15.5 15.5 3c2 2.6 2 6-0.5 8.5L8 18.5l-5-3Zm5 3L6 21.5" />,
  bone: <path d="M8.5 10.5 13.5 15.5M6 13a2.4 2.4 0 1 1-2.3-3 2.4 2.4 0 1 1 3-2.3L11 12m7 2a2.4 2.4 0 1 1 2.3 3 2.4 2.4 0 1 1-3 2.3L13 15" />,
  cow: (
    <>
      <path d="M5.5 6C4 5.5 3 4.5 3 3c2 0 3.5.6 4.5 2h9C17.5 3.6 19 3 21 3c0 1.5-1 2.5-2.5 3" />
      <path d="M7.5 5h9l1.5 6a6 6 0 0 1-3 6.2V19a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.8A6 6 0 0 1 6 11Z" />
      <circle cx="9.5" cy="10" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="10" r="0.7" fill="currentColor" stroke="none" />
      <path d="M10.5 16.5h3" />
    </>
  ),
  flame: <path d="M12 3c1 3.4 5.5 5 5.5 9.5a5.5 5.5 0 0 1-11 0C6.5 9 9 8 9.5 5.5c1 .8 1.7 1.7 2.5 3C12.4 6.6 12.2 4.8 12 3Z" />,
  grill: (
    <>
      <path d="M4 8h16a8 8 0 0 1-16 0ZM12 16v3m-4.5 2L10 17.5m6.5 3.5L14 17.5" />
      <path d="M8 4.5c.7-.8.7-1.4 0-2.2M12 4.5c.7-.8.7-1.4 0-2.2M16 4.5c.7-.8.7-1.4 0-2.2" />
    </>
  ),
  snowflake: <path d="M12 3v18M5 6.5l14 11M19 6.5l-14 11M12 3l-2 2m2-2 2 2M12 21l-2-2m2 2 2-2M5 6.5 5.8 9M5 6.5 7.6 6M19 17.5 18.2 15m.8 2.5-2.6.5M19 6.5 16.4 6M19 6.5 18.2 9M5 17.5 7.6 18M5 17.5 5.8 15" />,
  vacuum: (
    <>
      <rect x="4" y="6" width="16" height="13" rx="2.5" />
      <path d="M4 10h16M9 6V4h6v2M8 14.5c1.5-1.4 6.5-1.4 8 0" />
    </>
  ),
  badge: <path d="M12 3 5 5.8v5.4c0 4.6 3 7.8 7 9.8 4-2 7-5.2 7-9.8V5.8Zm-3 9 2.2 2.2 4.3-4.5" />,
  truck: (
    <>
      <path d="M2.5 6h11v11h-11ZM13.5 10h4.2l3.3 3.4V17h-7.5" />
      <circle cx="6.5" cy="17.8" r="1.8" />
      <circle cx="17" cy="17.8" r="1.8" />
    </>
  ),
  thermo: <path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0Zm2 4v7" />,
  scale: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8.5 10a3.5 3.5 0 0 1 7 0M12 10l1.8-2.2M8 16.5h8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2.5" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.2l2.4 12.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.3L21 8H6" />
      <circle cx="10" cy="21" r="1.3" />
      <circle cx="17.5" cy="21" r="1.3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M4.5 12.5l5 5L19.5 7" />,
  arrowRight: <path d="M4 12h16m0 0-6-6m6 6-6 6" />,
  arrowDown: <path d="M12 4v16m0 0-6-6m6 6 6-6" />,
  arrowUp: <path d="M12 20V4m0 0-6 6m6-6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  trash: <path d="M4.5 6.5h15M9 6V4.5h6V6m-8.5.5 1 13h9l1-13M10 10.5v6m4-6v6" />,
  star: <path d="m12 3.5 2.5 5.4 5.9.7-4.4 4 1.2 5.9L12 16.6l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7Z" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  phone: <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a1.6 1.6 0 0 1-1.8 1.6C10 19.8 4.2 14 3.4 5.8A1.6 1.6 0 0 1 5 4Z" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m4 7 8 6.5L20 7" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5Z" />
      <path d="M9 8.5c-.4 2.5 3.5 6.6 6.2 6.4l.6-1.7-2.1-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.9-1-1-2.1Z" fill="currentColor" stroke="none" />
    </>
  ),
  sparkle: <path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7ZM19 15l.6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6Z" />,
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 2M9.5 3h5M12 3v3" />
    </>
  ),
  leaf: <path d="M5 19C5 9 11 5 20 4c-.5 9-4.5 15-13 15m-2 2c2-6 6-10 11-13" />,
  reset: <path d="M4 10a8 8 0 1 1 2 7M4 10V4m0 6h6" />,
  volume: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
    </>
  ),
  volumeX: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="m16 9 5 6m0-6-5 6" />
    </>
  ),
};

export default function Icon({ name, className = "w-5 h-5", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name] ?? PATHS.cleaver}
    </svg>
  );
}
