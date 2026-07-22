/**
 * example_deck.js — Referencia de uso de mt_brand.js.
 *
 * Reproduce el informe "Monitor SDS" (el primero construido con esta identidad)
 * usando únicamente los constructores del kit de marca. Cópialo como punto de
 * partida para un informe nuevo: cambia los datos de cada sección, agrega o
 * quita slides con los constructores disponibles, y no toques mt_brand.js salvo
 * que el usuario pida explícitamente una variante de marca nueva.
 *
 * Uso: node example_deck.js  (requiere pptxgenjs — ver SKILL.md para NODE_PATH)
 */

const pptxgen = require("pptxgenjs");
const brand = require("./mt_brand");

let pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // obligatorio: todas las funciones de mt_brand asumen 13.333x7.5in

// 1. Portada — layout fijo, solo texto cambia entre informes.
brand.coverSlide(pres, {
  title: "Monitor SDS",
  subtitle: "Reporte Ejecutivo de Monitoreo de Parque de Impresión",
  tag: "2026",
  // No pases "preparedFor" salvo que el usuario pida explícitamente dedicar el
  // informe a alguien puntual — por defecto solo debe verse el crédito de
  // autoría ("Elaborado por: Rodrigo Carbonel Vargas"), que coverSlide() ya
  // agrega solo. Ponerlo "de relleno" (por ejemplo con el correo de quien pidió
  // el informe) duplica la línea de crédito con un dato que no aporta nada.
});

// 2. KPIs principales + lectura del período.
brand.kpiSlide(pres, {
  title: "Resumen Ejecutivo",
  subtitle: "Panorama general de clientes y equipos monitoreados",
  bg: "white",
  kpis: [
    { n: "130", l: "Total Clientes", d: "↗ 0% vs snapshot anterior", good: true },
    { n: "91", l: "Clientes Activos", d: "↘ 10% vs snapshot anterior", good: false },
    { n: "39", l: "Clientes Expirados", d: "↗ 34% vs snapshot anterior", good: false },
    { n: "3,629", l: "Total Equipos", d: "↘ 6% vs snapshot anterior", good: false },
  ],
  insightHeading: "Lectura del período",
  insightBody: "La base de clientes se mantiene estable en 130 cuentas, pero la actividad se debilita: los clientes activos cayeron 10% y los expirados subieron 34% frente al snapshot anterior. El parque total de equipos (3,629) retrocedió 6%; conviene revisar renovaciones y cobertura antes de que la tendencia se acentúe.",
  pageLabel: "02",
});

// 3. Segundo grupo de KPIs sobre fondo gris (alterna blanco/gris entre slides).
brand.kpiSlide(pres, {
  title: "Sincronización y Cobertura",
  subtitle: "Salud de la conexión y descubrimiento de nuevos equipos",
  bg: "gray",
  kpis: [
    { n: "82%", l: "Sincronizado", d: "↗ 9% vs snapshot anterior", good: true },
    { n: "18%", l: "Offline", d: "↘ 28% vs snapshot anterior", good: true },
    { n: "91", l: "Coberturados", d: "↘ 4% vs snapshot anterior", good: false },
    { n: "+297", l: "Descubiertos (30d)", d: "↗ 191% vs snapshot anterior", good: true },
  ],
  insightBody: "La sincronización mejora (82%, +9%) y el offline baja 28%, señal de una red más saludable. El fuerte salto en equipos descubiertos (+297, +191%) sugiere una campaña reciente de escaneo de red.",
  pageLabel: "03",
});

// 4. Estadísticas grandes (3 tarjetas destacadas).
brand.statHighlightSlide(pres, {
  title: "Tendencia de Descubrimiento",
  subtitle: "Equipos descubiertos por semana · 2026 (W02–W30)",
  bg: "white",
  stats: [
    { n: "+297", l: "Equipos descubiertos\nen los últimos 30 días" },
    { n: "↑191%", l: "Variación vs.\nsnapshot anterior" },
    { n: "+1,050%", l: "Pico semanal máximo\nregistrado en el período" },
  ],
  insightBody: "El descubrimiento semanal muestra alta volatilidad, con picos de hasta +1,050% seguidos de caídas superiores al 60%. Se recomienda cruzar los picos con la fecha de altas de cliente.",
  pageLabel: "04",
});

// 5. Dona de estado + filas de detalle.
brand.donutSlide(pres, {
  title: "Estado de Monitoreo",
  subtitle: "Conectividad de los 3,629 equipos totales",
  bg: "gray",
  data: [
    { label: "Online", value: 2965 },
    { label: "Offline", value: 664 },
    { label: "Unknown", value: 0 },
  ],
  chartColors: [brand.COLORS.GREEN, brand.COLORS.RED, "C7CCD6"],
  rows: [
    { label: "Online", value: "2,965", pct: "81.7%", color: brand.COLORS.GREEN },
    { label: "Offline", value: "664", pct: "18.3%", color: brand.COLORS.RED },
    { label: "Unknown", value: "0", pct: "0.0%", color: "9AA2B1" },
  ],
  pageLabel: "05",
});

// 6. Estadística dominante + lista de detalle.
brand.dominantStatSlide(pres, {
  title: "Equipos por Fabricante",
  subtitle: "Distribución de marcas sobre 3,629 equipos totales",
  bg: "white",
  bigNumber: "99.9%",
  bigLabel: "del parque total es HP",
  bigDesc: "3,627 de 3,629 equipos monitoreados corresponden a la marca HP, lo que confirma una flota prácticamente homogénea.",
  rows: [
    { label: "HP", value: "3,627", pct: "99.9%", color: brand.COLORS.PRIMARY },
    { label: "Samsung", value: "1", pct: "0.0%", color: "9AA2B1" },
    { label: "Unknown", value: "1", pct: "0.0%", color: "C7CCD6" },
  ],
  pageLabel: "06",
});

// 7. Ranking de barras.
brand.rankingBarSlide(pres, {
  title: "Top Clientes por Equipos",
  subtitle: "Los 5 clientes con mayor cantidad de equipos monitoreados",
  bg: "gray",
  labels: ["AUNA - GSP Servicios Generales", "Ferreycorp S.A.A", "Corporación Primax S.A", "Conecta Retail S.A.", "Financiera Efectiva S.A"],
  values: [451, 320, 236, 209, 199],
  barColor: brand.COLORS.PRIMARY,
  pageLabel: "07",
});

// 8. Dos columnas de estadística.
brand.twoColumnStatSlide(pres, {
  title: "Indicadores del Parque",
  subtitle: "Antigüedad y frecuencia de contacto de los equipos",
  bg: "gray",
  colA: { n: "569 días", l: "Antigüedad Promedio del Parque", d: "Tiempo promedio desde la instalación de los equipos activos." },
  colB: { n: "349 h", l: "Último Contacto Promedio", d: "Equivale a más de 14 días desde el último reporte, en promedio." },
  pageLabel: "08",
});

// 9. Cierre — layout fijo, mismo tratamiento visual que la portada.
brand.closingSlide(pres, {
  items: [
    { t: "Revisar renovaciones", d: "39 clientes expirados (+34%) requieren seguimiento comercial prioritario." },
    { t: "Registrar equipos descubiertos", d: "+297 equipos nuevos (+191%) deben incorporarse al monitoreo formal." },
    { t: "Atender equipos offline", d: "664 equipos (18.3%) sin conexión; el contacto promedio es de 349 h." },
    { t: "Planificar renovación de flota", d: "569 días de antigüedad promedio; evaluar reemplazo escalonado." },
  ],
  footerLabel: "Misión Tecnológica · Monitor SDS · Julio 2026",
});

pres.writeFile({ fileName: "example_deck_output.pptx" }).then(() => console.log("done"));
