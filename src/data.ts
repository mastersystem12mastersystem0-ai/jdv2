export type Category = "premium" | "parrilla" | "lenta" | "diario";

export interface Product {
  id: string;
  name: string;
  en: string;
  category: Category;
  zone: string;
  art: string;
  priceKg: number;
  marbling: 1 | 2 | 3 | 4 | 5;
  desc: string;
  tip: string;
  badge?: { label: string; tone: "carmine" | "brass" | "verdin" | "ember" };
}

export const PRODUCTS: Product[] = [
  { id: "ribeye", name: "Ribeye madurado", en: "Ribeye · 21 días", category: "premium", zone: "rib", art: "ribeye", priceKg: 489, marbling: 5, badge: { label: "Más vendido", tone: "ember" }, desc: "Ojo de bife con marmoleo abundante, madurado 21 días en cámara propia.", tip: "Sartén de hierro, 3 min por lado. Término medio rojo." },
  { id: "tomahawk", name: "Tomahawk", en: "Bone-in ribeye", category: "premium", zone: "rib", art: "tomahawk", priceKg: 529, marbling: 5, badge: { label: "Para compartir", tone: "brass" }, desc: "Ribeye con hueso largo de 900 g a 1.2 kg por pieza. Espectáculo garantizado.", tip: "Sellado directo y terminar en zona indirecta hasta 54 °C." },
  { id: "ny", name: "New York", en: "Striploin", category: "premium", zone: "loin", art: "strip", priceKg: 429, marbling: 4, desc: "Lomo bajo con capa de grasa lateral: sabor profundo y mordida firme.", tip: "Fuego fuerte, comienza parándolo sobre su grasa." },
  { id: "tbone", name: "T-bone", en: "T-bone steak", category: "premium", zone: "loin", art: "tbone", priceKg: 399, marbling: 4, desc: "Dos cortes en uno: filete y New York separados por el hueso en T.", tip: "El filete cocina más rápido: oriéntalo lejos de la brasa." },
  { id: "filete", name: "Filete mignon", en: "Tenderloin", category: "premium", zone: "loin", art: "filet", priceKg: 549, marbling: 2, badge: { label: "El más suave", tone: "verdin" }, desc: "El corte más tierno de la res, magro y de sabor elegante.", tip: "No pases de medio: sin grasa, se seca rápido." },
  { id: "picanha", name: "Picaña", en: "Picanha · Sirloin cap", category: "parrilla", zone: "picanha", art: "picanha", priceKg: 329, marbling: 4, badge: { label: "Reina del asado", tone: "carmine" }, desc: "Tapa de cuadril con su capa de grasa intacta, corte estrella de la brasa.", tip: "En espada o en steaks gruesos, grasa hacia el fuego primero." },
  { id: "arrachera", name: "Arrachera marinada", en: "Skirt steak", category: "parrilla", zone: "flank", art: "arrachera", priceKg: 289, marbling: 3, badge: { label: "Lista al fuego", tone: "ember" }, desc: "Marinada de la casa con cítricos y especias. Directo del vacío a la parrilla.", tip: "Fuego máximo 4 min por lado y corta contra la fibra." },
  { id: "vacio", name: "Vacío entero", en: "Flank steak", category: "parrilla", zone: "flank", art: "vacio", priceKg: 299, marbling: 3, desc: "Pieza completa de fibra larga y jugo concentrado, favorita del asador.", tip: "Entera a fuego medio 25 min, reposa 10 y filetea." },
  { id: "shortrib", name: "Short rib flanken", en: "Flanken short rib", category: "parrilla", zone: "plate", art: "shortrib", priceKg: 319, marbling: 4, desc: "Costilla cargada cortada transversal estilo coreano, con tres huesos.", tip: "Brasa fuerte 2 min por lado: carameliza y queda jugosa." },
  { id: "aguja", name: "Aguja norteña", en: "Chuck roll", category: "parrilla", zone: "chuck", art: "chuck", priceKg: 229, marbling: 3, desc: "Diezmillo con vetas generosas: el sabor de la carne asada del norte.", tip: "En steaks delgados, sal gruesa y carbón. Sin complicaciones." },
  { id: "brisket", name: "Brisket entero", en: "Whole packer brisket", category: "lenta", zone: "brisket", art: "brisket", priceKg: 259, marbling: 3, badge: { label: "Low & slow", tone: "brass" }, desc: "Pecho completo con point y flat para ahumar 10–12 horas.", tip: "225 °F hasta 96 °C internos. La paciencia es el condimento." },
  { id: "chambarete", name: "Chambarete", en: "Beef shank · Osobuco", category: "lenta", zone: "round", art: "shank", priceKg: 179, marbling: 2, desc: "Rodaja de pierna con tuétano: collagen puro para guisos largos.", tip: "Dora y hierve a fuego bajo 3 horas. El tuétano es el premio." },
  { id: "molida", name: "Molida de sirloin", en: "Ground sirloin 90/10", category: "diario", zone: "loin", art: "grind", priceKg: 189, marbling: 3, desc: "Molida fresca del día, 90/10, sin conservadores ni rellenos.", tip: "Hamburguesa: bollo de 180 g, aplasta una sola vez." },
  { id: "pulpa", name: "Pulpa para milanesa", en: "Top round", category: "diario", zone: "round", art: "pulpa", priceKg: 219, marbling: 2, desc: "Pulpa negra limpia, fileteada delgada y lista para empanizar.", tip: "Golpea suave, empaniza doble y fríe a 180 °C." },
  { id: "chorizo", name: "Chorizo parrillero JD", en: "House sausage", category: "diario", zone: "chuck", art: "chorizo", priceKg: 195, marbling: 3, desc: "Receta propia de la planta: res, chile guajillo y especias.", tip: "Fuego indirecto 20 min. No lo piques: pierde su jugo." },
];

export const CATEGORIES: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "premium", label: "Cortes premium" },
  { id: "parrilla", label: "Parrilla" },
  { id: "lenta", label: "Cocción lenta" },
  { id: "diario", label: "Del diario" },
];

export const CAT_LABEL: Record<Category, string> = {
  premium: "Premium",
  parrilla: "Parrilla",
  lenta: "Cocción lenta",
  diario: "Del diario",
};

export const WEIGHTS = [0.5, 1, 2];
export const SHIPPING = 149;
export const FREE_FROM = 1500;

export interface Zone {
  id: string;
  num: string;
  name: string;
  en: string;
  desc: string;
  marbling: number;
  term: string;
  methods: string[];
  path: string;
  label: [number, number];
}

export const ZONES: Zone[] = [
  {
    id: "chuck", num: "01", name: "Aguja / Diezmillo", en: "Chuck",
    desc: "El hombro trabaja más: fibras sabrosas con vetas de grasa que brillan en asados rápidos y guisos.",
    marbling: 3, term: "Medio a tres cuartos", methods: ["Carne asada", "Guiso", "Embutido"],
    path: "M162 120 Q200 92 258 92 L258 194 L166 198 Q156 158 162 120 Z", label: [210, 148],
  },
  {
    id: "brisket", num: "02", name: "Pecho / Brisket", en: "Brisket",
    desc: "Pecho de fibras largas y colágeno. Rey del ahumado: bajo y lento hasta volverse mantequilla.",
    marbling: 3, term: "Ahumado 96 °C internos", methods: ["Ahumador", "Horno bajo"],
    path: "M167 206 L258 202 L258 288 L236 289 Q178 286 167 246 Z", label: [212, 246],
  },
  {
    id: "rib", num: "03", name: "Lomo alto / Rib", en: "Rib primal",
    desc: "La zona noble: de aquí nacen el ribeye y el tomahawk, con el marmoleo más generoso de la res.",
    marbling: 5, term: "Medio rojo (54 °C)", methods: ["Parrilla fuerte", "Hierro fundido"],
    path: "M266 92 L366 94 L366 190 L266 194 Z", label: [316, 142],
  },
  {
    id: "plate", num: "04", name: "Costillar", en: "Short plate",
    desc: "Costilla cargada de grasa entreverada. En corte flanken es la estrella del BBQ coreano y norteño.",
    marbling: 4, term: "Dorado y jugoso", methods: ["Brasa directa", "BBQ"],
    path: "M266 202 L366 198 L366 288 L266 288 Z", label: [316, 244],
  },
  {
    id: "loin", num: "05", name: "Lomo bajo / Filete", en: "Loin",
    desc: "New York, T-bone y el suavísimo filete mignon. Cortes de textura fina para fuego alto y vuelta y vuelta.",
    marbling: 4, term: "Medio rojo a medio", methods: ["Parrilla", "Plancha"],
    path: "M374 94 L458 96 L458 186 L374 190 Z", label: [416, 140],
  },
  {
    id: "flank", num: "06", name: "Vacío / Arrachera", en: "Flank & skirt",
    desc: "Fibra larga, jugo concentrado y sabor franco. Marina, sella fuerte y corta siempre contra la fibra.",
    marbling: 3, term: "Medio, fileteada", methods: ["Carbón directo", "Marinada"],
    path: "M374 198 L458 194 L466 284 L374 288 Z", label: [418, 240],
  },
  {
    id: "picanha", num: "07", name: "Picaña / Sirloin", en: "Sirloin cap",
    desc: "La tapa del cuadril con su capa de grasa blanca. En espada o en steaks: la reina de la brasa brasileña.",
    marbling: 4, term: "Medio rojo", methods: ["Espada", "Parrilla"],
    path: "M466 96 L532 98 Q574 102 580 142 L578 166 L466 182 Z", label: [520, 138],
  },
  {
    id: "round", num: "08", name: "Pierna", en: "Round",
    desc: "Cortes magros y rendidores: pulpa para milanesa y chambarete con tuétano para la olla de la abuela.",
    marbling: 2, term: "Guisos y fritura", methods: ["Milanesa", "Guiso", "Horno"],
    path: "M466 190 L578 174 L580 224 Q578 270 538 282 L474 284 Z", label: [524, 228],
  },
];

/** Guía completa de cortes por zona (más amplia que el catálogo de venta). */
export interface ZoneCut {
  name: string;
  en: string;
  note: string;
  art: string;
  /** Si el corte está en el catálogo, se enlaza su ficha y precio. */
  catalogId?: string;
}

export const ZONE_CUTS: Record<string, ZoneCut[]> = {
  chuck: [
    { name: "Aguja norteña", en: "Chuck roll", note: "Vetas generosas; carne asada en tiras delgadas.", art: "chuck", catalogId: "aguja" },
    { name: "Diezmillo", en: "Chuck steak", note: "Jugoso y económico; ideal para guisos y plancha.", art: "chuck" },
    { name: "Ojo de aguja", en: "Chuck eye", note: "El 'ribeye del asador barato': suave y con buen marmoleo.", art: "ribeye" },
    { name: "Paleta de res", en: "Shoulder clod", note: "Deshebrada, birria y estofados de cocción larga.", art: "brisket" },
    { name: "Molida de aguja", en: "Chuck grind", note: "85/15, la mezcla favorita para hamburguesa.", art: "grind" },
    { name: "Estofado en cubos", en: "Stew meat", note: "Cubos parejos para olla exprés o cocción lenta.", art: "pulpa" },
  ],
  brisket: [
    { name: "Brisket entero", en: "Whole packer", note: "Pecho completo: point + flat para ahumar 10–12 h.", art: "brisket", catalogId: "brisket" },
    { name: "Brisket punto", en: "Point", note: "La parte más grasa y sabrosa; para desmechar.", art: "brisket" },
    { name: "Brisket plano", en: "Flat", note: "Más magro y parejo; rebanadas perfectas.", art: "brisket" },
    { name: "Pecho para desmechar", en: "Pulled beef", note: "Cocido lento y deshebrado para tacos o tortas.", art: "brisket" },
    { name: "Pecho en tiras", en: "Brisket strips", note: "Para barbacoa rápida o sartén con especias.", art: "arrachera" },
  ],
  rib: [
    { name: "Ribeye madurado", en: "Ribeye", note: "Marmoleo abundante; el rey de la parrilla.", art: "ribeye", catalogId: "ribeye" },
    { name: "Tomahawk", en: "Bone-in ribeye", note: "Hueso largo, 900 g–1.2 kg; para compartir.", art: "tomahawk", catalogId: "tomahawk" },
    { name: "Capa de ribeye", en: "Ribeye cap", note: "La pieza más marmoleada de la res, textura mantequilla.", art: "ribeye" },
    { name: "Ribeye sin hueso", en: "Boneless ribeye", note: "Porción individual de 350–450 g, corte grueso.", art: "strip" },
    { name: "Costilla de res", en: "Beef ribs", note: "Para low & slow: 5–6 h hasta despegar del hueso.", art: "shortrib" },
    { name: "Ojo de ribeye", en: "Ribeye eye", note: "Centro magro y suave; ideal para brochetas.", art: "filet" },
  ],
  plate: [
    { name: "Short rib flanken", en: "Flanken short rib", note: "Corte transversal con tres huesos; brasa fuerte.", art: "shortrib", catalogId: "shortrib" },
    { name: "Costilla cargada", en: "Bone-in short rib", note: "Para guiso, barbacoa o ahumado largo.", art: "shortrib" },
    { name: "Costilla de tira", en: "Short plate strip", note: "Fina y grasosa; para coreano o tacos.", art: "arrachera" },
    { name: "Entraña", en: "Skirt steak", note: "Sabor intenso; marinada y fuego alto.", art: "arrachera" },
    { name: "Falda de res", en: "Plate skirt", note: "Fibra larga; cortar contra la fibra siempre.", art: "vacio" },
  ],
  loin: [
    { name: "New York", en: "Striploin", note: "Capa de grasa lateral y mordida firme.", art: "strip", catalogId: "ny" },
    { name: "T-bone", en: "T-bone", note: "Filete y New York separados por el hueso en T.", art: "tbone", catalogId: "tbone" },
    { name: "Porterhouse", en: "Porterhouse", note: "Como el T-bone, con filete más grande.", art: "tbone" },
    { name: "Filete mignon", en: "Tenderloin medallion", note: "El corte más tierno; no pasar de medio.", art: "filet", catalogId: "filete" },
    { name: "Filete entero", en: "Whole tenderloin", note: "Pieza limpia para porcionar o Chateaubriand.", art: "filet" },
    { name: "Chateaubriand", en: "Chateaubriand", note: "Centro del filete, 300–400 g; cocción al punto.", art: "filet" },
    { name: "Lomo para brochetas", en: "Kebab cubes", note: "Cubos parejos de lomo bajo, listos para ensartar.", art: "grind" },
  ],
  flank: [
    { name: "Arrachera marinada", en: "Marinated skirt", note: "Receta de la casa con cítricos y especias.", art: "arrachera", catalogId: "arrachera" },
    { name: "Vacío entero", en: "Flank steak", note: "Pieza completa de fibra larga y jugo concentrado.", art: "vacio", catalogId: "vacio" },
    { name: "Falda de res", en: "Flank", note: "Para fajitas; corta contra la fibra.", art: "vacio" },
    { name: "Ijar", en: "Hanger steak", note: "Pequeño, tierno y con sabor a hierro: el favorito del asador.", art: "arrachera" },
    { name: "Arrachera para tacos", en: "Taquera", note: "Fileteada delgada, lista para la plancha.", art: "arrachera" },
  ],
  picanha: [
    { name: "Picaña entera", en: "Picanha", note: "Con su capa de grasa; en espada o steaks.", art: "picanha", catalogId: "picanha" },
    { name: "Picaña en steaks", en: "Picanha steaks", note: "Porciones de 300 g con grasa intacta.", art: "picanha" },
    { name: "Sirloin", en: "Sirloin steak", note: "Magro y tierno, precio accesible.", art: "strip" },
    { name: "Sirloin para brochetas", en: "Sirloin cubes", note: "Cubos parejos para parrilla o salteado.", art: "grind" },
  ],
  round: [
    { name: "Chambarete", en: "Beef shank", note: "Con tuétano; guisos de 3 h y caldos.", art: "shank", catalogId: "chambarete" },
    { name: "Pulpa para milanesa", en: "Top round", note: "Fileteada delgada, lista para empanizar.", art: "pulpa", catalogId: "pulpa" },
    { name: "Pulpa negra", en: "Eye of round", note: "Magra; roast beef, carpaccio o milanesa.", art: "pulpa" },
    { name: "Pulpa blanca", en: "Bottom round", note: "Para deshebrar, guisar o hacer jerky.", art: "pulpa" },
    { name: "Cuete", en: "Round tip", note: "Al horno lento o en olla de presión.", art: "pulpa" },
    { name: "Bola de pierna", en: "Sirloin tip", note: "Para asado de olla y sándwiches.", art: "chuck" },
  ],
};

export const TOTAL_CUTS = ZONES.reduce((n, z) => n + (ZONE_CUTS[z.id]?.length ?? 0), 0);

export interface Branch {
  id: string;
  city: string;
  name: string;
  tag: string;
  address: string;
  hours: { d: string; h: string }[];
  tel: string;
  telHref: string;
  maps: string;
  note: string;
}

export const BRANCHES: Branch[] = [
  {
    id: "matriz", city: "Tizimín", name: "Matriz & Planta TIF 587", tag: "Planta procesadora",
    address: "Km 5 Carretera Tizimín–Kikil, Tizimín, Yucatán",
    hours: [{ d: "Lun — Sáb", h: "7:00 – 18:00" }, { d: "Domingo", h: "7:00 – 14:00" }],
    tel: "986 863 2158", telHref: "+529868632158",
    maps: "Carretera Tizimín Kikil Km 5, Tizimín, Yucatán",
    note: "Aquí nace todo: deshuese, maduración y corte del día. Ventas de mayoreo.",
  },
  {
    id: "merida", city: "Mérida", name: "Sucursal García Ginerés", tag: "Sucursal",
    address: "Av. Colón 508, García Ginerés, Mérida, Yucatán",
    hours: [{ d: "Lun — Sáb", h: "8:00 – 19:00" }, { d: "Domingo", h: "8:00 – 15:00" }],
    tel: "999 925 4471", telHref: "+529999254471",
    maps: "Avenida Colón 508, García Ginerés, Mérida",
    note: "Vitrina de madurados y barra de degustación los sábados.",
  },
  {
    id: "playa", city: "Playa del Carmen", name: "Sucursal 30 Sur", tag: "Sucursal",
    address: "Av. 30 Sur 1120, Centro, Playa del Carmen, Q. Roo",
    hours: [{ d: "Lun — Dom", h: "8:00 – 20:00" }],
    tel: "984 803 2210", telHref: "+529848032210",
    maps: "Avenida 30 Sur 1120, Centro, Playa del Carmen",
    note: "Cortes al vacío listos para tu asado en la playa. Hielo de cortesía.",
  },
  {
    id: "tulum", city: "Tulum", name: "Sucursal Av. Cobá", tag: "Sucursal",
    address: "Av. Cobá 25, Tulum Centro, Quintana Roo",
    hours: [{ d: "Lun — Dom", h: "8:00 – 20:00" }],
    tel: "984 871 2033", telHref: "+529848712033",
    maps: "Avenida Cobá 25, Tulum Centro, Quintana Roo",
    note: "Entrega a hoteles y restaurantes de la zona hotelera antes de las 11:00.",
  },
];

export const WA_NUMBER = "529868632158";
export const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

/** Mensaje de cotización listo para WhatsApp. No hay pagos ni checkout en línea. */
export const waQuote = (corte?: string) =>
  waLink(
    corte
      ? `Hola JD Carnes, quiero cotizar ${corte}. ¿Me confirman disponibilidad, precio por kilo y punto de entrega?`
      : "Hola JD Carnes, quiero cotizar cortes finos. ¿Me comparten precios, disponibilidad y cobertura de entrega?",
  );

export const PRICE_NOTE = "Precios de referencia por kilo · IVA incluido · sujetos a cambio sin previo aviso";

export interface Doneness {
  id: string;
  name: string;
  temp: string;
  time: string;
  desc: string;
  center: string;
  band: string;
  scale: number;
}

export const DONENESS: Doneness[] = [
  { id: "azul", name: "Azul", temp: "46–49 °C", time: "1–2 min por lado", desc: "Sellado por fuera, rojo intenso y fresco al centro. Solo para cortes muy limpios.", center: "#7e1d28", band: "#a8323c", scale: 0.8 },
  { id: "rojo", name: "Medio rojo", temp: "50–54 °C", time: "3 min por lado", desc: "Rojo cálido y jugoso en todo el corazón. El punto recomendado para ribeye y picaña.", center: "#a12733", band: "#c04a52", scale: 0.62 },
  { id: "medio", name: "Medio", temp: "55–60 °C", time: "4 min por lado", desc: "Rosa uniforme y jugos equilibrados. El punto que le gusta a casi toda la mesa.", center: "#c05560", band: "#cf7a72", scale: 0.46 },
  { id: "trescuartos", name: "Tres cuartos", temp: "60–65 °C", time: "5 min por lado", desc: "Rosa ligero al centro y mordida más firme. Ideal para cortes con mucha grasa.", center: "#b97a6d", band: "#c2968a", scale: 0.3 },
  { id: "bien", name: "Bien cocido", temp: "68+ °C", time: "6–7 min por lado", desc: "Uniforme, sin rosa. Reservado para guisos y cocciones largas, nunca para un ribeye.", center: "#a98467", band: "#b39a82", scale: 0.12 },
];

export const agingStage = (days: number) => {
  if (days < 14) return { name: "Fresco", desc: "Sabor lácteo y limpio, textura firme. El punto de partida de toda res JD.", notes: ["Res joven", "Notas lácteas", "Textura firme"] };
  if (days < 25) return { name: "Clásico · 21 días", desc: "Nuestro estándar de casa: las enzimas relajan la fibra y aparece el dulzor a nuez.", notes: ["Nuez", "Mantequilla", "Máxima terneza"] };
  if (days < 35) return { name: "Intenso · 28 días", desc: "La costra concentra el sabor; notas a mantequilla tostada y umami profundo.", notes: ["Umami", "Mantequilla tostada", "Aroma profundo"] };
  return { name: "Extremo · 45 días", desc: "Para paladares aventureros: funky, con notas de queso azul y frutos secos.", notes: ["Queso azul", "Frutos secos", "Funky"] };
};

export const mxn = (n: number, dec = 0) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);

export const kgLabel = (k: number) => (k < 1 ? `${k * 1000} g` : `${k} kg`);
