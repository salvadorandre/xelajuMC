export const CLUB = {
  nombre: 'Club Social y Deportivo Xelajú Mario Camposeco',
  fundacion: '1942-02-24',
  ciudad: 'Quetzaltenango',
} as const;

export interface Luna {
  torneo: string;
  rival: string;
  dato: string;
}

export const LUNAS: readonly Luna[] = [
  { torneo: '1961–62', rival: 'Comunicaciones', dato: '3–2 en el desempate: primer campeón departamental.' },
  { torneo: '1980', rival: 'Juventud Retalteca y Comunicaciones, entre otros', dato: 'Campeón por diferencia de goles en la fase final.' },
  { torneo: '1995–96', rival: 'Comunicaciones', dato: 'Gol de oro en la vuelta: 2–1 global.' },
  { torneo: 'Clausura 2007', rival: 'Deportivo Marquense', dato: '4–1 en la vuelta; 4–2 en el global.' },
  { torneo: 'Clausura 2012', rival: 'Municipal', dato: '3–1 en penales, en el Mario Camposeco.' },
  { torneo: 'Clausura 2023', rival: 'Antigua GFC', dato: '3–0 en la vuelta; 3–2 en el global.' },
  { torneo: 'Apertura 2024', rival: 'Cobán Imperial', dato: '3–2 global, definido en tiempo extra.' },
  { torneo: 'Apertura 2026', rival: 'CSD Municipal', dato: '3–2 global; Yair Jaén marcó el empate decisivo en El Trébol.' },
];

export const COPAS = [
  { nombre: 'Torneo de Copa', años: '1963 · 1972–73 · 2010–11' },
  { nombre: 'Campeón de Campeones', años: '1963' },
] as const;

export const INTERNACIONALES = [
  { torneo: 'Copa de Campeones de Concacaf', año: 1963, logro: 'Segunda ronda · ante Racing Club Haïtien' },
  { torneo: 'Torneo Fraternidad Centroamericana (UNCAF)', año: 1982, logro: 'Subcampeón ante Real España (1–2 global)' },
] as const;

export const NOTAS_DE_ARCHIVO = [
  '1980: RSSSF registra una fase final de ocho equipos. Xelajú, Juventud Retalteca y Comunicaciones empataron con 18 puntos.',
  'Copas: la Centenario 2010–11 se definió en abril de 2011. RSSSF también incluye una copa en 1961–62 y advierte que su registro de Campeón de Campeones está incompleto.',
  'Concacaf 1963: algunos recuentos citan un tercer lugar; RSSSF documenta una eliminación en segunda ronda.',
  'Israel Silva: la reseña consultada cita 158 y 149 goles en apartados distintos; se omite el total.',
] as const;

export const FUENTES = [
  { nombre: 'RSSSF · Liga y finales', url: 'https://www.rsssf.org/tablesg/guatchamp.html' },
  { nombre: 'RSSSF · Liga 1980', url: 'https://www.rsssf.org/tablesg/guat80.html' },
  { nombre: 'RSSSF · Clausura 2007', url: 'https://www.rsssf.org/tablesg/guat07.html' },
  { nombre: 'RSSSF · Copas nacionales', url: 'https://www.rsssf.org/tablesg/guatcuphist.html' },
  { nombre: 'RSSSF · Copa Centenario 2010–11', url: 'https://www.rsssf.org/tablesg/guat2011.html#centenario' },
  { nombre: 'RSSSF · Concacaf 1963', url: 'https://www.rsssf.org/tablesc/cacups63.html' },
  { nombre: 'Copa Fraternidad 1982', url: 'https://es.wikipedia.org/wiki/Copa_Fraternidad_1982' },
  { nombre: 'Historia y estadísticas del club', url: 'https://es.wikipedia.org/wiki/Club_Social_y_Deportivo_Xelaj%C3%BA_Mario_Camposeco' },
  { nombre: 'Estadio Mario Camposeco', url: 'https://es.wikipedia.org/wiki/Estadio_Mario_Camposeco' },
  { nombre: 'Mario Salvador Camposeco López', url: 'https://es.wikipedia.org/wiki/Mario_Camposeco' },
] as const;

export interface Hito { fecha: string; titulo: string; texto: string }
export const HITOS: readonly Hito[] = [
  { fecha: '1928', titulo: 'Germania FC', texto: 'Antecedente documentado del club. Algunos relatos también mencionan al Titanic.' },
  { fecha: '1938', titulo: 'ADIX', texto: 'Germania adopta el nombre Asociación Deportiva Independiente de Xelajú.' },
  { fecha: '24.02.1942', titulo: 'Fundación de Xelajú', texto: `El Club Social y Deportivo Xelajú se funda en ${CLUB.ciudad}.` },
  { fecha: '17.06.1951', titulo: 'Homenaje a Mario Camposeco', texto: 'Mario Salvador Camposeco López fallece en un accidente aéreo. El estadio adopta su nombre en 1951 y el club, en 1957.' },
  { fecha: '1961–62', titulo: 'Primer campeón departamental', texto: 'Xelajú vence 3–2 a Comunicaciones en el desempate.' },
  { fecha: '1995–96', titulo: 'Gol de oro', texto: 'El tiempo extra decide la tercera luna.' },
  { fecha: '2023–2024', titulo: 'Dos nuevas lunas', texto: 'Clausura 2023 y Apertura 2024.' },
  { fecha: '20.12.2026', titulo: 'La Octava Luna', texto: 'Xelajú iguala los ocho títulos de Aurora FC en el tercer lugar del palmarés liguero.' },
];

export interface Goleador { nombre: string; goles?: number }
export const GOLEADORES: readonly Goleador[] = [
  { nombre: 'Israel Silva' }, { nombre: 'Ramón Aparicio', goles: 104 },
  { nombre: 'Haroldo Juárez', goles: 100 },
];

export const ESTADIO = {
  nombre: 'Mario Camposeco',
  inaugurado: '1950-09-08',
  fechaInauguracion: '8 de septiembre de 1950',
  aforo: '11,226',
  nombreOriginal: 'Estadio Escolar',
} as const;

export const FINAL_APERTURA_2026 = {
  torneo: 'Apertura 2026',
  titulo: 'Campeones Apertura 2026 · La Octava Luna',
  rival: 'CSD Municipal',
  global: '3–2',
  tecnico: 'Roberto Hernández',
  clasificacion: 'Copa Centroamericana 2027',
  ida: {
    fecha: '2026-12-17',
    etiquetaFecha: '17 de diciembre',
    marcador: '2–1',
    goles: ['Yair Jaén', 'Diego Casas'],
    fuente: 'https://gfs.guatefutbol.com/narracion/11688',
  },
  vuelta: {
    fecha: '2026-12-20',
    etiquetaFecha: '20 de diciembre',
    marcador: '1–1',
    gol: 'Yair Jaén',
    sede: 'Estadio Manuel Felipe Carrera (El Trébol)',
    fuente: 'https://gfs.guatefutbol.com/narracion/11689',
  },
} as const;

// DEDICATORIA_ESPECIAL: personaliza el saludo, los párrafos y la firma antes de compartir.
export const DEDICATORIA_ESPECIAL = {
  para: 'Con especial cariño para ti',
  parrafos: [
    'Admiro el cariño con el que acompañas a Xelajú. Hay algo muy bonito en la forma en que vives cada Luna: no solo como un título, sino como una alegría que merece recordarse y compartirse.',
    'Hice este espacio especialmente para ti. Espero que disfrutes recorrerlo. Hoy la Octava Luna ya es una realidad, y me alegra poder celebrar contigo lo que significa para ti.',
  ],
  firma: 'Con aprecio, André Salvador',
};
