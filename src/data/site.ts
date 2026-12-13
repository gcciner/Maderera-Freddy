export const SITE = {
  name: "Maderera Freddy",
  shortName: "MADERERA FREDDY",
  tagline: "Madera procesada y lista para llevar",
  description:
    "Tienda maderera en Ate, Lima. Venta directa de madera ya procesada, aserrada y cepillada (Cachimbo, Huayruro, Tornillo, Copaiba y más) lista para carpinterías, maestros de obra y clientes finales.",
  phoneDisplay: "995 337 403",
  phoneRaw: "51995337403",
  locationShort: "Ate, Lima — Perú",
  locationFull: "Distrito de Ate, Lima, Perú",
  mapsUrl: "https://maps.app.goo.gl/T5bRMZYj4dZrSUVh6",
  hours: {
    weekdays: "Lunes a Viernes: 8:00 a.m. – 6:00 p.m.",
    saturday: "Sábados: 8:00 a.m. – 2:00 p.m.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export type WoodCategory =
  | "Todas"
  | "Carpintería y Muebles"
  | "Estructuras y Techos"
  | "Alta Resistencia";

export interface WoodSpecies {
  id: string;
  name: string;
  scientificName: string;
  featured?: boolean;
  category: Exclude<WoodCategory, "Todas">;
  hardness: "Media" | "Media-Alta" | "Alta" | "Muy Alta";
  finish: string;
  toneHex: string;
  grainHex: string;
  summary: string;
  idealFor: string[];
  availableFormats: string[];
  stockStatus: "Stock Permanente" | "Stock Disponible" | "A Pedido / Lote";
}

export const WOOD_SPECIES: WoodSpecies[] = [
  {
    id: "cachimbo",
    name: "Cachimbo",
    scientificName: "Cariniana domesticata",
    featured: true,
    category: "Carpintería y Muebles",
    hardness: "Media-Alta",
    finish: "Cepillado liso / listonería",
    toneHex: "#A66A43",
    grainHex: "#6E3F23",
    summary:
      "Madera muy trabajable, estable y de excelente relación calidad-precio. Favorita en carpinterías para marcos, puertas, mobiliario y acabados interiores.",
    idealFor: ["Carpintería general", "Puertas y marcos", "Muebles y closets", "Listonería"],
    availableFormats: ['1" × 4"', '1" × 6"', '1.5" × 8"', '2" × 4"', '2" × 6"'],
    stockStatus: "Stock Permanente",
  },
  {
    id: "huayruro",
    name: "Huayruro",
    scientificName: "Ormosia coccinea",
    featured: true,
    category: "Alta Resistencia",
    hardness: "Alta",
    finish: "Cepillado fino / veta marcada",
    toneHex: "#8B3A26",
    grainHex: "#4E1D12",
    summary:
      "Madera dura de tono rojizo intenso y veta distintiva. Sobresale por su resistencia mecánica y durabilidad en exteriores, escaleras y estructuras vistas.",
    idealFor: ["Pérgolas y techos", "Escaleras y pasos", "Carrocerías", "Muebles rústicos"],
    availableFormats: ['1" × 6"', '2" × 4"', '2" × 6"', '3" × 3"', '4" × 4"'],
    stockStatus: "Stock Permanente",
  },
  {
    id: "tornillo",
    name: "Tornillo",
    scientificName: "Cedrelinga cateniformis",
    featured: true,
    category: "Estructuras y Techos",
    hardness: "Media-Alta",
    finish: "Aserrado / cepillado estructural",
    toneHex: "#B57B45",
    grainHex: "#7A4C24",
    summary:
      "El estándar de confianza en construcción y carpintería en Lima. Gran estabilidad dimensional, ideal para vigas, techos, marcos y mobiliario durable.",
    idealFor: ["Vigas y tijerales", "Techos sol y sombra", "Puertas y ventanas", "Muebles"],
    availableFormats: ['1" × 8"', '2" × 4"', '2" × 6"', '2" × 8"', '3" × 6"'],
    stockStatus: "Stock Permanente",
  },
  {
    id: "copaiba",
    name: "Copaiba",
    scientificName: "Copaifera paupera",
    category: "Carpintería y Muebles",
    hardness: "Media",
    finish: "Cepillado suave / veta recta",
    toneHex: "#9C5B38",
    grainHex: "#62331C",
    summary:
      "De grano uniforme y tono cálido rojizo-dorado. Fácil de cepillar, lijar y barnizar; muy solicitada para carpintería de obra, machihembrados y muebles.",
    idealFor: ["Machihembrado", "Zócalos y molduras", "Muebles de interior", "Revestimientos"],
    availableFormats: ['1" × 4"', '1" × 6"', '1" × 8"', '2" × 4"'],
    stockStatus: "Stock Disponible",
  },
  {
    id: "shihuahuaco",
    name: "Shihuahuaco",
    scientificName: "Dipteryx micrantha",
    category: "Alta Resistencia",
    hardness: "Muy Alta",
    finish: "Cepillado de alta densidad",
    toneHex: "#6E4229",
    grainHex: "#3C2113",
    summary:
      "Una de las maderas más densas y resistentes del Perú. Soportan intemperie extrema, alto tránsito y grandes cargas estructurales.",
    idealFor: ["Columnas de pérgolas", "Decks y pisos exteriores", "Vigas madre", "Trabajo pesado"],
    availableFormats: ['2" × 6"', '3" × 3"', '4" × 4"', '4" × 6"'],
    stockStatus: "Stock Disponible",
  },
  {
    id: "capirona",
    name: "Capirona",
    scientificName: "Calycophyllum spruceanum",
    category: "Estructuras y Techos",
    hardness: "Alta",
    finish: "Cepillado pulido / tono crema-dorado",
    toneHex: "#C79A63",
    grainHex: "#8C6538",
    summary:
      "Madera clara, firme y de excelente acabado natural. Muy utilizada en listonería moderna, techos sol y sombra, pérgolas minimalistas y carpintería fina.",
    idealFor: ["Listones sol y sombra", "Pérgolas claras", "Carpintería moderna", "Pisos"],
    availableFormats: ['1" × 3"', '1" × 4"', '2" × 4"', '2" × 6"'],
    stockStatus: "Stock Disponible",
  },
  {
    id: "pashaco",
    name: "Pashaco",
    scientificName: "Schizolobium amazonicum",
    category: "Carpintería y Muebles",
    hardness: "Media",
    finish: "Aserrado / cepillado liviano",
    toneHex: "#C9A67A",
    grainHex: "#96744C",
    summary:
      "Madera liviana, clara y económica, ideal para embalajes, cajonería, estructuras temporales, bastidores y carpintería ligera.",
    idealFor: ["Embalajes y cajas", "Parihuelas", "Bastidores", "Carpintería ligera"],
    availableFormats: ['1" × 4"', '1" × 6"', '2" × 2"', '2" × 4"'],
    stockStatus: "Stock Permanente",
  },
  {
    id: "mohena",
    name: "Mohena",
    scientificName: "Aniba amazonica",
    category: "Carpintería y Muebles",
    hardness: "Media",
    finish: "Cepillado fino / fácil barnizado",
    toneHex: "#B88B4A",
    grainHex: "#7A5826",
    summary:
      "Apreciada por carpinteros por su docilidad al corte, aroma característico y acabado parejo en muebles, puertas y carpintería decorativa.",
    idealFor: ["Muebles a medida", "Puertas interiores", "Tallado y molduras", "Estanterías"],
    availableFormats: ['1" × 6"', '1" × 8"', '1.5" × 8"', '2" × 4"'],
    stockStatus: "A Pedido / Lote",
  },
];

export interface SolutionItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  recommendedWoods: string[];
  typicalPieces: string[];
  whatsappPrompt: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "carpinterias",
    tag: "VENTA DIRECTA A TALLERES",
    title: "Abastecimiento para Carpinterías",
    description:
      "Madera ya procesada, escuadrada y cepillada lista para entrar directo a tu taller. Ahorra horas de habilitado y compra exactamente los pies tablares que necesitas.",
    recommendedWoods: ["Cachimbo", "Tornillo", "Copaiba", "Mohena"],
    typicalPieces: [
      "Tablas cepilladas 1\" y 1.5\" listas para muebles y puertas",
      "Listones y cuartones escuadrados para bastidores y marcos",
      "Despacho rápido o recojo inmediato en Ate",
    ],
    whatsappPrompt:
      "Hola Maderera Freddy, soy carpintero y quisiera cotizar madera procesada para taller.",
  },
  {
    id: "techos-pergolas",
    tag: "ARQUITECTURA Y EXTERIORES",
    title: "Techos, Pérgolas y Sol y Sombra",
    description:
      "Te entregamos cada capa de tu techo o pérgola ya seleccionada y cepillada: columnas firmes, vigas madre, viguetas y listonería pareja para un acabado limpio.",
    recommendedWoods: ["Huayruro", "Shihuahuaco", "Tornillo", "Capirona"],
    typicalPieces: [
      "Columnas y parantes de 4\" × 4\" y 4\" × 6\"",
      "Vigas madre y viguetas cepilladas a las 4 caras",
      "Listonería sol y sombra (1\" × 2\", 1\" × 3\", 2\" × 2\")",
    ],
    whatsappPrompt:
      "Hola Maderera Freddy, quisiera cotizar madera procesada para un techo / pérgola.",
  },
  {
    id: "clientes-hogar",
    tag: "PROYECTOS PERSONALES Y REMODELACIÓN",
    title: "Clientes Finales y Proyectos en Casa",
    description:
      "¿Estás haciendo una repisa, escalera, barra o remodelación? Te asesoramos qué especie conviene según tu presupuesto y te entregamos las piezas listas para instalar.",
    recommendedWoods: ["Cachimbo", "Huayruro", "Capirona", "Tornillo"],
    typicalPieces: [
      "Pasos de escalera y tableros en Huayruro o Tornillo",
      "Repisas, marcos y listones decorativos cepillados",
      "Asesoría honesta sin compra mínima exigida",
    ],
    whatsappPrompt:
      "Hola Maderera Freddy, necesito asesoría y cotización de madera lista para un proyecto en casa.",
  },
  {
    id: "construccion-embalaje",
    tag: "OBRA Y LOGÍSTICA",
    title: "Construcción, Embalaje y Transporte",
    description:
      "Abastecimiento ágil de cuartones, tablones y listonería para obra, parihuelas, cajas de embalaje y pisos o barandas de carrocería.",
    recommendedWoods: ["Huayruro", "Pashaco", "Tornillo", "Shihuahuaco"],
    typicalPieces: [
      "Tablones y cuartones estructurales de obra",
      "Madera de alta densidad para pisos y parantes de carrocería",
      "Listones y bases de Pashaco para embalaje industrial",
    ],
    whatsappPrompt:
      "Hola Maderera Freddy, quisiera cotizar madera para obra / embalaje / carrocería.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Eliges especie y medidas",
    description:
      "Usa nuestra calculadora de pies tablares o envíanos tu lista de corte directo por WhatsApp.",
  },
  {
    step: "02",
    title: "Seleccionamos madera procesada",
    description:
      "Separamos piezas ya aserradas, secas y cepilladas de nuestro stock en Ate, verificando veta y escuadría.",
  },
  {
    step: "03",
    title: "Recoges al instante o coordinas envío",
    description:
      "Retira tu pedido listo en nuestro local de Ate o coordinamos transporte hasta tu taller u obra en Lima.",
  },
];

export const FAQS = [
  {
    q: "¿Venden madera ya cepillada y lista para usar?",
    a: "Sí. En Maderera Freddy nos especializamos en madera ya procesada (aserrada y cepillada), lista para que carpinteros y clientes particulares la trabajen o instalen de inmediato.",
  },
  {
    q: "¿Cuál es la diferencia entre Cachimbo y Huayruro?",
    a: "El Cachimbo es una madera versátil, estable y muy fácil de trabajar para muebles, puertas y carpintería interior. El Huayruro es más duro y pesado, de tono rojizo intenso, ideal para exteriores, pérgolas, escaleras y trabajos que exigen mayor resistencia.",
  },
  {
    q: "¿Venden por unidad o solo al por mayor?",
    a: "Atendemos ambos: desde clientes que necesitan pocas piezas para un proyecto en casa hasta carpinterías y obras que requieren pedidos por volumen.",
  },
  {
    q: "¿Cómo se calculan los pies tablares (PT)?",
    a: "La fórmula estándar en el Perú es: (Espesor en pulgadas × Ancho en pulgadas × Largo en pies) ÷ 12. Puedes calcularlo al instante en nuestra sección Cotizar y enviarnos la lista directa a WhatsApp.",
  },
];
