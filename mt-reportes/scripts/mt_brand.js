/**
 * mt_brand.js — Kit de marca reutilizable para informes de Misión Tecnológica.
 *
 * Este módulo NO genera un deck por sí solo. Expone constantes de marca (colores,
 * tipografía, rutas de assets) y funciones "constructoras de slide" que ya aplican
 * la identidad visual (logo, franjas, tarjetas Material con elevación, paleta).
 * Un script de informe (ver scripts/example_deck.js) importa este módulo, arma un
 * arreglo de "secciones" con los datos del informe, y llama a estas funciones.
 *
 * Por qué existe: todos los informes de Misión Tecnológica deben verse como si
 * vinieran de la misma plantilla. En vez de que cada informe reinvente colores,
 * logo y layout de portada, ese trabajo vive acá una sola vez.
 */

const path = require("path");

// ---------------------------------------------------------------------------
// Paleta de marca — tomada del Brandbook oficial (160623_MANUAL_MISION
// TECNOLOGICA), NO cambiar estos valores en un informe individual.
// Principal #0066F6, acento turquesa #00CDC5, secundarios blanco y gris claro.
// El brandbook define además complementarios (morado, naranja, rosa, oliva)
// para otras piezas de marca — quedan fuera de los reportes: aquí el sistema
// es minimalista y solo usa principal + turquesa + blanco/gris claro.
// ---------------------------------------------------------------------------
const COLORS = {
  PRIMARY: "0066F6",
  PRIMARY_DARK: "0047B3",
  CYAN: "00CDC5", // turquesa oficial — SOLO en la portada/cierre (stripes_full.png sobre fondo azul, tal como define el brandbook). NO usar en el acento de slides de contenido: ahí el acento es un degradé de variaciones del azul principal (ver stripes_edge_blue.png / edgeAccent()).
  WHITE: "FFFFFF",
  LGRAY: "F2F4F7", // gris claro secundario — fondo de slides alternos y tarjetas planas
  MGRAY: "E4E8EE", // borde sutil de tarjetas
  TEXT: "16213A",
  MUTED: "6B7688",
  GREEN: "1AA260", // uso semántico (indicador positivo), no decorativo
  RED: "D6415A", // uso semántico (indicador negativo), no decorativo
};

// Familia tipográfica corporativa del brandbook: Biennale (todas sus variantes,
// uso en toda comunicación interna y externa). Biennale no está en la lista
// "safe" de fuentes de la skill de pptx (no viene con Office ni se previsualiza
// con ancho fiable en LibreOffice) — por eso los contenedores de texto en este
// kit llevan ~10% de margen extra y el SKILL.md pide no confiar a ciegas en el
// ajuste de texto que muestra la vista previa. Si "Biennale" no está instalada
// en la máquina que abre el .pptx, PowerPoint la sustituye automáticamente.
const FONT_HEAD = "Biennale";
const FONT_BODY = "Biennale";

const ASSETS = path.join(__dirname, "..", "assets");
const ICONS_DIR = path.join(ASSETS, "icons");
const LOGO_WHITE = path.join(ASSETS, "logo_white.png"); // fondos azules/oscuros (portada, cierre)
const LOGO_GRADIENT = path.join(ASSETS, "logo_gradient.png"); // versión principal (brandbook): fondos blancos/gris claro
const STRIPES_FULL = path.join(ASSETS, "stripes_full.png"); // franjas completas (portada/cierre) — turquesa oficial sobre fondo azul, según brandbook
const STRIPES_EDGE = path.join(ASSETS, "stripes_edge_blue.png"); // franja vertical alta para el acento de slides de contenido — degradé de variaciones del azul principal #0066F6 (no turquesa)
const LOGO_AR = 566 / 141; // relación de aspecto nativa del isotipo + wordmark
const STRIPES_EDGE_AR = 1110 / 1440;

const PGW = 13.333, PGH = 7.5; // LAYOUT_WIDE (16:9)

// Créditos por defecto de todo informe generado con esta skill. El usuario que
// mantiene la skill (Rodrigo Carbonel Vargas, Gerencia de Operaciones) pidió que
// esto salga "de fábrica" en la portada sin tener que acordarse de agregarlo a
// mano cada vez — si un informe puntual lo necesita distinto, coverSlide()
// acepta un override explícito (ver parámetro elaboradoPor).
const DEFAULT_ELABORADO_POR = "Rodrigo Carbonel Vargas";

// Pie de página de las slides de cuerpo (no aplica a portada/cierre, que tienen
// su propio layout fijo). Pedido explícito: identificar el área responsable.
const FOOTER_TEXT = "Gerencia de Operaciones - Misión Tecnológica";

// ---------------------------------------------------------------------------
// Íconos Material Design (assets/icons/*.png) — set curado y pre-rasterizado
// para insignias e indicadores (cumplimiento, riesgo, tendencia, impresoras,
// suministros, sedes, unidades de negocio, etc.). Son opcionales: úsalos solo
// cuando aporten claridad a un indicador puntual, no hace falta forzarlos en
// cada slide. Cada ícono existe en 3 variantes de color — "white" (para poner
// sobre una insignia circular de color, patrón ya usado en dominantStatSlide),
// "primary" (uso suelto sobre fondo blanco/gris claro) y "muted" (uso sutil/
// secundario). Para semántica de éxito/alerta no generamos variantes rojas o
// verdes del ícono: se compone la insignia con iconBadge() usando COLORS.GREEN
// o COLORS.RED como fondo y el ícono "white" encima — así se reutiliza la
// paleta semántica ya definida en vez de multiplicar archivos de assets.
// ---------------------------------------------------------------------------
const AVAILABLE_ICONS = [
  "check",        // cumplimiento / éxito (combinar con fondo GREEN)
  "close",        // incumplimiento / error (combinar con fondo RED)
  "warning",      // alerta / riesgo (combinar con fondo RED)
  "trending_up",  // aumento de volumen o consumo
  "trending_down",// reducción de volumen o consumo
  "print",        // impresoras / equipos
  "inventory",    // suministros / insumos
  "build",        // mantenimiento / desgaste operativo
  "location_on",  // sede
  "business",     // unidad de negocio
  "bar_chart",    // indicadores / métricas
  "groups",       // equipo / personas
];

function iconPath(name, color) {
  color = color || "primary"; // "white" | "primary" | "muted"
  if (AVAILABLE_ICONS.indexOf(name) === -1) {
    throw new Error(`Ícono "${name}" no existe en el set de mt-reportes. Disponibles: ${AVAILABLE_ICONS.join(", ")}`);
  }
  return path.join(ICONS_DIR, `${name}_${color}.png`);
}

/** Ícono suelto (sin insignia circular), para usar inline junto a un título o dato. */
function icon(slide, name, x, y, size, color) {
  slide.addImage({ path: iconPath(name, color), x, y, w: size, h: size });
}

/**
 * Insignia circular con ícono centrado en blanco — mismo patrón visual que ya
 * usan los badges de letra en dominantStatSlide/twoColumnStatSlide. Ideal para
 * indicadores de cumplimiento (check + verde), riesgo (warning/close + rojo),
 * tendencia (trending_up/down + primary), etc. Ejemplo:
 *   brand.iconBadge(slide, 6.85, y + rh/2 - 0.27, 0.54, "check", brand.COLORS.GREEN)
 */
function iconBadge(slide, x, y, size, iconName, bgColor) {
  slide.addShape("ellipse", { x, y, w: size, h: size, fill: { color: bgColor }, line: { type: "none" } });
  const iw = size * 0.52;
  const ix = x + (size - iw) / 2, iy = y + (size - iw) / 2;
  slide.addImage({ path: iconPath(iconName, "white"), x: ix, y: iy, w: iw, h: iw });
}

// ---------------------------------------------------------------------------
// Validación de texto: evitar desbordes
// ---------------------------------------------------------------------------
// Biennale (o su sustituto en la máquina que renderiza) no viene con una tabla
// de métricas exacta disponible en tiempo de generación, así que no hay forma
// de medir el ancho real del texto antes de escribir el .pptx. Esta heurística
// (ancho promedio de carácter ≈ 0.5 × tamaño de fuente, en pulgadas a 72pt/in)
// approxima cuántas líneas ocupará un texto dado un ancho de caja, y permite
// encoger la fuente automáticamente para que quepa en el alto disponible — el
// mismo tipo de ajuste manual que hubo que hacer a mano (contar caracteres,
// recortar frases) para arreglar desbordes reales en producción. No reemplaza
// una revisión visual del PDF renderizado, pero evita la mayoría de los casos.
function estimateLines(text, fontSizePt, boxWidthIn) {
  const avgCharWidthIn = fontSizePt * 0.0088; // heurística para Biennale/sans-serif
  const charsPerLine = Math.max(1, Math.floor(boxWidthIn / avgCharWidthIn));
  return String(text).split("\n").reduce((total, para) => {
    return total + Math.max(1, Math.ceil(para.length / charsPerLine));
  }, 0);
}

/**
 * Devuelve un fontSize (en pt) que hace que `text` quepa dentro de una caja de
 * boxWidthIn × boxHeightIn, partiendo de startFontSizePt y encogiendo de a
 * 0.5pt hasta que quepa o se llegue a minFontSizePt. Úsalo para cualquier
 * bloque de texto cuyo largo dependa de datos reales del informe (insights,
 * descripciones de KPI, ítems del cierre) — ese es justo el tipo de texto que
 * causó desbordes en el pasado porque su longitud varía según el contenido.
 */
function fitFontSize(text, boxWidthIn, boxHeightIn, startFontSizePt, lineSpacingMultiple, minFontSizePt) {
  lineSpacingMultiple = lineSpacingMultiple || 1.2;
  minFontSizePt = minFontSizePt || 9;
  let fontSizePt = startFontSizePt;
  while (fontSizePt > minFontSizePt) {
    const lines = estimateLines(text, fontSizePt, boxWidthIn);
    const lineHeightIn = (fontSizePt / 72) * lineSpacingMultiple;
    if (lines * lineHeightIn <= boxHeightIn) break;
    fontSizePt -= 0.5;
  }
  return fontSizePt;
}

// ---------------------------------------------------------------------------
// Validación de layout: espacio entre dos tablas en la misma slide
// ---------------------------------------------------------------------------
/**
 * Calcula x/w para dos tablas lado a lado dentro del área de contenido
 * estándar (márgenes de 0.6in), garantizando un espacio mínimo (gapIn) entre
 * ambas. Nace de un error real: dos tablas puestas "a ojo" en la misma slide
 * quedaron pegadas/superpuestas porque el ancho de cada una no descontaba el
 * espacio del medio. Usar esto en vez de calcular x/w a mano evita que se
 * repita. Ejemplo de uso — dos tablas "Aumento" / "Reducción" en una slide:
 *   const L = brand.twoTableLayout();
 *   slide.addTable(rowsA, { x: L.left.x, w: L.left.w, colW: [...] });
 *   slide.addTable(rowsB, { x: L.right.x, w: L.right.w, colW: [...] });
 * (colW debe sumar exactamente L.left.w / L.right.w — repartir esas columnas
 * proporcionalmente si vienen de un layout con otro ancho total.)
 */
function twoTableLayout(gapIn) {
  gapIn = gapIn == null ? 0.6 : gapIn;
  const marginX = 0.6;
  const totalW = PGW - marginX * 2;
  const tableW = (totalW - gapIn) / 2;
  return {
    gap: gapIn,
    left: { x: marginX, w: tableW },
    right: { x: marginX + tableW + gapIn, w: tableW },
  };
}

// ---------------------------------------------------------------------------
// Helpers de bajo nivel (Material Design: superficies planas + elevación sutil,
// esquinas redondeadas, sin líneas duras ni barras de acento decorativas)
// ---------------------------------------------------------------------------

function freshShadow(opts) {
  // pptxgenjs muta el objeto shadow in-place: crear uno nuevo en cada llamada.
  return Object.assign(
    { type: "outer", color: "0A1128", opacity: 0.16, blur: 8, offset: 3, angle: 90 },
    opts || {}
  );
}

/** Tarjeta "elevada" tipo Material: superficie blanca/gris, esquinas redondeadas, sombra suave. */
function card(slide, x, y, w, h, opts) {
  slide.addShape("roundRect", Object.assign({
    x, y, w, h, rectRadius: 0.09,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.MGRAY, width: 1 },
    shadow: freshShadow(),
  }, opts || {}));
}

/**
 * Logo obligatorio, esquina superior izquierda. Usar onLight=true en fondos
 * blancos/gris claro (usa la versión principal a color, en degradé turquesa→azul,
 * tal como pide el brandbook: "siempre que sea posible se aplicará la marca en
 * su versión principal"). En fondos azules/oscuros (portada, cierre) se usa la
 * versión monocromática blanca — nunca el degradé sobre un fondo de color.
 */
function logoTopLeft(slide, onLight) {
  const w = 1.85, h = w / LOGO_AR;
  slide.addImage({ path: onLight ? LOGO_GRADIENT : LOGO_WHITE, x: 0.55, y: 0.4, w, h });
}

/**
 * Acento de marca: una franja vertical alta con las mismas barras diagonales
 * del isotipo (el elemento "M"), pegada al borde derecho y que llega hasta
 * el borde inferior de la slide (incluso sangrando un poco más abajo), igual
 * que en la portada — nunca debe quedar flotando cortado a media altura.
 * A diferencia de la portada (que usa el turquesa oficial sobre fondo azul),
 * en slides de contenido el acento es un DEGRADÉ de variaciones del azul
 * principal (más claro arriba, aclarándose conforme sube, hasta llegar exacto
 * a #0066FF en la base) — nunca turquesa
 * plano, para no competir con el texto/datos sobre fondo blanco o gris claro.
 * Se dibuja ANTES que las tarjetas de contenido (dentro de contentHeader, que
 * se llama al inicio de cada slide-builder), así las tarjetas quedan por
 * encima y el acento solo asoma en el margen que ellas no cubren.
 */
function edgeAccent(slide) {
  const h = 6.3, w = h * STRIPES_EDGE_AR;
  slide.addImage({
    path: STRIPES_EDGE,
    x: PGW - 1.55, y: PGH - h + 0.35, w, h,
    transparency: 15,
  });
}

/**
 * Pie de página de slides de cuerpo. Texto fijo ("Gerencia de Operaciones -
 * Misión Tecnológica") — no lo reemplaces por otro texto institucional sin
 * confirmarlo, ya que identifica el área responsable del informe. `pageLabel`
 * sí varía por slide (número de página u otra etiqueta corta).
 */
function footer(slide, pageLabel, dark) {
  slide.addText(FOOTER_TEXT, {
    x: 0.5, y: 7.14, w: 8.5, h: 0.3, fontFace: FONT_BODY, fontSize: 9,
    color: dark ? "9FB4E8" : COLORS.MUTED,
  });
  slide.addText(pageLabel || "", {
    x: PGW - 3.5, y: 7.14, w: 3, h: 0.3, align: "right", fontFace: FONT_BODY, fontSize: 9,
    color: dark ? "9FB4E8" : COLORS.MUTED,
  });
}

/** Encabezado estándar de slide de contenido: logo + título + subtítulo + acento. */
function contentHeader(slide, title, subtitle) {
  edgeAccent(slide);
  logoTopLeft(slide, true);
  slide.addText(title, { x: 0.6, y: 1.35, w: 11.5, h: 0.6, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.TEXT });
  if (subtitle) {
    slide.addText(subtitle, { x: 0.6, y: 1.92, w: 11.5, h: 0.4, fontFace: FONT_BODY, fontSize: 14, color: COLORS.MUTED });
  }
}

/** Caja "Lectura del período" — el análisis en prosa que acompaña casi todas las slides de datos. */
function insightCard(slide, x, y, w, h, heading, bodyRuns, opts) {
  opts = opts || {};
  card(slide, x, y, w, h, { line: { type: "none" } });
  slide.addText(heading || "Lectura del período", {
    x: x + 0.4, y: y + 0.2, w: w - 0.8, h: 0.4, fontFace: FONT_BODY, fontSize: 13.5, bold: true, color: COLORS.PRIMARY,
  });
  const runs = (typeof bodyRuns === "string" ? [{ text: bodyRuns }] : bodyRuns).map(r =>
    Object.assign({}, r, { options: Object.assign({ color: COLORS.TEXT }, r.options || {}) })
  );
  const bodyW = w - 0.8, bodyH = h - 0.8;
  const baseFontSize = opts.fontSize || 12.5;
  // Encoge automáticamente si el texto (que viene de datos reales y varía en
  // longitud) no entra en el alto disponible — ver fitFontSize() más arriba.
  const fullText = runs.map(r => r.text).join("");
  const fittedSize = fitFontSize(fullText, bodyW, bodyH, baseFontSize, 1.22, 10);
  slide.addText(runs, {
    x: x + 0.4, y: y + 0.6, w: bodyW, h: bodyH, fontFace: FONT_BODY, fontSize: fittedSize,
    valign: "top", lineSpacingMultiple: 1.22,
  });
}

// ---------------------------------------------------------------------------
// Constructores de slide completos
// ---------------------------------------------------------------------------

/**
 * Portada obligatoria — layout fijo (no cambiar posiciones/tamaños, solo el texto).
 * pres: instancia de pptxgenjs con pres.layout = "LAYOUT_WIDE" ya seteado.
 *
 * `elaboradoPor` sale por defecto en "Elaborado por: Rodrigo Carbonel Vargas" —
 * así ningún informe se entrega sin crédito de autoría. Pasa un string distinto
 * si el informe lo elaboró otra persona, o `elaboradoPor: null` para omitir la
 * línea por completo (por ejemplo si el usuario pide explícitamente no incluirla).
 * `preparedFor` es un campo APARTE, NO se usa por defecto: solo pásalo si el
 * usuario pide explícitamente dedicar/dirigir el informe a alguien puntual
 * ("Preparado para: ..."). Nunca lo uses "de relleno" (por ejemplo con el
 * correo de quien pidió el informe) — eso duplica la línea de créditos con un
 * dato que no aporta nada, que fue exactamente el problema reportado en
 * producción.
 */
function coverSlide(pres, { title, subtitle, tag, preparedFor, elaboradoPor }) {
  let slide = pres.addSlide();
  slide.background = { color: COLORS.PRIMARY };
  slide.addImage({ path: STRIPES_FULL, x: 0, y: 0, w: PGW, h: PGH });
  slide.addImage({ path: LOGO_WHITE, x: 0.73, y: 0.51, w: 2.84, h: 2.84 / LOGO_AR });

  slide.addText(title, {
    x: 0.75, y: 2.5, w: 9.2, h: 1.9, fontFace: FONT_HEAD, fontSize: 54, bold: true, color: COLORS.WHITE,
    lineSpacingMultiple: 1.02,
  });
  slide.addShape("rect", { x: 0.78, y: 4.62, w: 3.9, h: 0.022, fill: { color: COLORS.WHITE }, line: { type: "none" } });
  if (subtitle) {
    slide.addText(subtitle, { x: 0.78, y: 4.78, w: 8.5, h: 0.4, fontFace: FONT_BODY, fontSize: 15, color: COLORS.WHITE, bold: true });
  }
  if (tag) {
    slide.addText(String(tag), { x: 0.78, y: 5.18, w: 3, h: 0.5, fontFace: FONT_HEAD, fontSize: 20, bold: true, color: COLORS.WHITE });
  }
  if (preparedFor) {
    slide.addText(`Preparado para: ${preparedFor}`, { x: 0.75, y: 6.72, w: 8, h: 0.3, fontFace: FONT_BODY, fontSize: 10, color: "CFE0FF" });
  }
  const credits = elaboradoPor === undefined ? DEFAULT_ELABORADO_POR : elaboradoPor;
  if (credits) {
    slide.addText(`Elaborado por: ${credits}`, {
      x: 0.75, y: 6.95, w: 8, h: 0.35, fontFace: FONT_BODY, fontSize: 11, color: "CFE0FF", bold: true,
    });
  }
  return slide;
}

/** Slide de KPIs (3 o 4 tarjetas) + tarjeta de lectura del período debajo. */
function kpiSlide(pres, { title, subtitle, bg, kpis, insightHeading, insightBody, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  const n = kpis.length; // soporta 3 o 4
  const gap = 0.4, x0 = 0.6, y0 = 2.55, ch = 2.05;
  const cw = (PGW - x0 * 2 - gap * (n - 1)) / n;
  const cardFill = bg === "gray" ? COLORS.WHITE : COLORS.LGRAY;
  kpis.forEach((k, i) => {
    const x = x0 + i * (cw + gap);
    card(slide, x, y0, cw, ch, { fill: { color: cardFill }, line: { type: "none" }, shadow: freshShadow({ opacity: 0.08 }) });
    if (k.icon) {
      slide.addShape("roundRect", { x: x + 0.25, y: y0 + 0.24, w: 0.5, h: 0.5, rectRadius: 0.5, fill: { color: COLORS.PRIMARY }, line: { type: "none" } });
      const iw = 0.28;
      slide.addImage({ path: iconPath(k.icon, "white"), x: x + 0.25 + (0.5 - iw) / 2, y: y0 + 0.24 + (0.5 - iw) / 2, w: iw, h: iw });
    } else {
      slide.addShape("roundRect", { x: x + 0.25, y: y0 + 0.24, w: 0.5, h: 0.5, rectRadius: 0.5, fill: { color: COLORS.PRIMARY }, line: { type: "none" } });
    }
    slide.addText(k.n, { x: x + 0.22, y: y0 + 0.82, w: cw - 0.44, h: 0.6, fontFace: FONT_HEAD, fontSize: 32, bold: true, color: COLORS.TEXT });
    slide.addText(k.l, { x: x + 0.22, y: y0 + 1.4, w: cw - 0.44, h: 0.32, fontFace: FONT_BODY, fontSize: 12.5, bold: true, color: COLORS.TEXT });
    if (k.d) {
      slide.addText(k.d, { x: x + 0.22, y: y0 + 1.72, w: cw - 0.44, h: 0.3, fontFace: FONT_BODY, fontSize: 10, color: k.good ? COLORS.GREEN : COLORS.RED });
    }
  });

  if (insightBody) {
    insightCard(slide, x0, 4.9, PGW - x0 * 2, 1.85, insightHeading, insightBody);
  }
  footer(slide, pageLabel);
  return slide;
}

/** Slide de estadísticas grandes (2 o 3 tarjetas con número enorme) + lectura del período. */
function statHighlightSlide(pres, { title, subtitle, bg, stats, insightHeading, insightBody, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  const n = stats.length;
  const gap = 0.35, x0 = 0.6, y0 = 2.6, ch = 2.05;
  const cw = (PGW - x0 * 2 - gap * (n - 1)) / n;
  stats.forEach((s, i) => {
    const x = x0 + i * (cw + gap);
    card(slide, x, y0, cw, ch, { fill: { color: COLORS.LGRAY }, line: { type: "none" }, shadow: freshShadow({ opacity: 0.08 }) });
    slide.addText(s.n, { x: x + 0.3, y: y0 + 0.3, w: cw - 0.6, h: 0.8, fontFace: FONT_HEAD, fontSize: 36, bold: true, color: COLORS.PRIMARY });
    slide.addText(s.l, { x: x + 0.3, y: y0 + 1.2, w: cw - 0.6, h: 0.75, fontFace: FONT_BODY, fontSize: 12.5, color: COLORS.TEXT, valign: "top" });
  });

  if (insightBody) {
    insightCard(slide, x0, 4.9, PGW - x0 * 2, 1.85, insightHeading, insightBody);
  }
  footer(slide, pageLabel);
  return slide;
}

/** Slide de dona (estado/composición) + lista de filas con valor y porcentaje a la derecha. */
function donutSlide(pres, { title, subtitle, bg, data, chartColors, rows, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  const cardBg = bg === "gray" ? COLORS.WHITE : COLORS.WHITE;
  card(slide, 0.6, 2.55, 6.0, 4.55, { fill: { color: cardBg } });
  slide.addChart(pres.ChartType.doughnut, [
    { name: "Datos", labels: data.map(d => d.label), values: data.map(d => d.value) },
  ], {
    x: 0.95, y: 2.8, w: 5.3, h: 4.0,
    chartColors: chartColors,
    holeSize: 60,
    showLegend: true, legendPos: "b", legendColor: COLORS.TEXT, legendFontSize: 12,
    showTitle: false,
    dataLabelColor: COLORS.WHITE, showValue: true, dataLabelFontSize: 11, dataLabelFormatCode: "#,##0",
  });

  let ry = 2.55;
  rows.forEach(r => {
    card(slide, 6.95, ry, 5.78, 1.28, { fill: { color: COLORS.WHITE } });
    slide.addShape("ellipse", { x: 7.25, y: ry + 0.47, w: 0.3, h: 0.3, fill: { color: r.color }, line: { type: "none" } });
    slide.addText(r.label, { x: 7.7, y: ry + 0.16, w: 3, h: 0.5, fontFace: FONT_BODY, fontSize: 15, bold: true, color: COLORS.TEXT, valign: "middle" });
    slide.addText(r.value, { x: 9.8, y: ry + 0.13, w: 1.5, h: 0.5, align: "right", fontFace: FONT_HEAD, fontSize: 19, bold: true, color: COLORS.TEXT });
    slide.addText(r.pct, { x: 9.8, y: ry + 0.62, w: 1.5, h: 0.4, align: "right", fontFace: FONT_BODY, fontSize: 12, color: COLORS.MUTED });
    ry += 1.5;
  });
  footer(slide, pageLabel);
  return slide;
}

/** Slide "estadística dominante": número gigante + descripción a la izquierda, filas de detalle a la derecha. */
function dominantStatSlide(pres, { title, subtitle, bg, bigNumber, bigLabel, bigDesc, rows, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  card(slide, 0.6, 2.55, 5.6, 4.55, { fill: { color: COLORS.LGRAY }, line: { type: "none" }, shadow: freshShadow({ opacity: 0.08 }) });
  slide.addText(bigNumber, { x: 1.0, y: 2.85, w: 4.8, h: 1.25, fontFace: FONT_HEAD, fontSize: 58, bold: true, color: COLORS.PRIMARY });
  slide.addText(bigLabel, { x: 1.0, y: 4.02, w: 4.8, h: 0.5, fontFace: FONT_BODY, fontSize: 15.5, bold: true, color: COLORS.TEXT });
  // bigDesc viene de datos reales y su longitud varía informe a informe — se
  // encoge automáticamente para no desbordar la tarjeta (ver fitFontSize()).
  const bigDescFontSize = fitFontSize(bigDesc, 4.8, 2.2, 12.5, 1.3, 10);
  slide.addText(bigDesc, {
    x: 1.0, y: 4.6, w: 4.8, h: 2.2, fontFace: FONT_BODY, fontSize: bigDescFontSize, color: COLORS.TEXT, valign: "top", lineSpacingMultiple: 1.3,
  });

  let ry = 2.55;
  const rh = 1.42;
  rows.forEach(r => {
    card(slide, 6.55, ry, 6.2, rh, { fill: { color: COLORS.LGRAY }, line: { type: "none" }, shadow: freshShadow({ opacity: 0.06 }) });
    if (r.icon) {
      iconBadge(slide, 6.85, ry + rh / 2 - 0.27, 0.54, r.icon, r.color);
    } else {
      slide.addShape("roundRect", { x: 6.85, y: ry + rh / 2 - 0.27, w: 0.54, h: 0.54, rectRadius: 0.5, fill: { color: r.color }, line: { type: "none" } });
      slide.addText(r.label.substring(0, 1), { x: 6.85, y: ry + rh / 2 - 0.27, w: 0.54, h: 0.54, align: "center", valign: "middle", fontFace: FONT_BODY, fontSize: 19, bold: true, color: COLORS.WHITE });
    }
    slide.addText(r.label, { x: 7.58, y: ry + 0.17, w: 3, h: 0.48, fontFace: FONT_BODY, fontSize: 16, bold: true, color: COLORS.TEXT, valign: "middle" });
    slide.addText(r.value, { x: 10.7, y: ry + 0.17, w: 1.6, h: 0.48, align: "right", fontFace: FONT_HEAD, fontSize: 19, bold: true, color: COLORS.TEXT });
    slide.addText(r.pct, { x: 10.7, y: ry + 0.82, w: 1.6, h: 0.4, align: "right", fontFace: FONT_BODY, fontSize: 12, color: COLORS.MUTED });
    ry += rh + 0.27;
  });
  footer(slide, pageLabel);
  return slide;
}

/** Slide de ranking (barras horizontales) — para tops de cliente, modelo, producto, etc. */
function rankingBarSlide(pres, { title, subtitle, bg, labels, values, barColor, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  const cardBg = bg === "gray" ? COLORS.WHITE : COLORS.LGRAY;
  card(slide, 0.6, 2.55, 12.13, 4.55, { fill: { color: cardBg }, line: bg === "gray" ? undefined : { type: "none" }, shadow: bg === "gray" ? undefined : freshShadow({ opacity: 0.08 }) });
  slide.addChart(pres.ChartType.bar, [
    { name: "Valores", labels, values },
  ], {
    x: 0.95, y: 2.8, w: 11.4, h: 4.05,
    barDir: "bar",
    chartColors: [barColor || COLORS.PRIMARY],
    showTitle: false, showLegend: false,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: COLORS.TEXT, dataLabelFontSize: 12, dataLabelFontBold: true,
    catAxisLabelColor: COLORS.TEXT, catAxisLabelFontSize: 12,
    valAxisHidden: true,
    catGridLine: { style: "none" },
    valGridLine: { style: "none" },
    barGapWidthPct: 45,
  });
  footer(slide, pageLabel);
  return slide;
}

/** Slide de dos columnas con una estadística grande cada una (antigüedad, promedios, comparativas). */
function twoColumnStatSlide(pres, { title, subtitle, bg, colA, colB, pageLabel }) {
  let slide = pres.addSlide();
  const light = bg === "gray" ? COLORS.LGRAY : COLORS.WHITE;
  slide.background = { color: light };
  contentHeader(slide, title, subtitle);

  const cw = 5.87, gap = 0.4, x0 = 0.6, y0 = 2.7, ch = 2.9;
  [colA, colB].forEach((col, i) => {
    const x = x0 + i * (cw + gap);
    card(slide, x, y0, cw, ch, { fill: { color: COLORS.WHITE } });
    slide.addText(col.n, { x: x + 0.4, y: y0 + 0.4, w: cw - 0.8, h: 1.05, fontFace: FONT_HEAD, fontSize: 46, bold: true, color: COLORS.PRIMARY });
    slide.addText(col.l, { x: x + 0.4, y: y0 + 1.45, w: cw - 0.8, h: 0.45, fontFace: FONT_BODY, fontSize: 15, bold: true, color: COLORS.TEXT });
    const dFontSize = fitFontSize(col.d, cw - 0.8, 0.85, 12, 1.25, 9.5);
    slide.addText(col.d, {
      x: x + 0.4, y: y0 + 1.95, w: cw - 0.8, h: 0.85, fontFace: FONT_BODY, fontSize: dFontSize, color: COLORS.MUTED, valign: "top", lineSpacingMultiple: 1.25,
    });
  });
  footer(slide, pageLabel);
  return slide;
}

/**
 * Slide de cierre obligatoria — layout fijo tipo portada (fondo azul + franjas + logo),
 * con hasta 4 tarjetas de "próximos pasos" numeradas y agradecimiento.
 */
function closingSlide(pres, { title, items, thanks, footerLabel }) {
  let slide = pres.addSlide();
  slide.background = { color: COLORS.PRIMARY };
  slide.addImage({ path: STRIPES_FULL, x: 0, y: 0, w: PGW, h: PGH });
  slide.addImage({ path: LOGO_WHITE, x: 0.6, y: 0.42, w: 1.7, h: 1.7 / LOGO_AR });

  slide.addText(title || "Conclusiones y Próximos Pasos", { x: 0.7, y: 1.35, w: 11.5, h: 0.7, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.WHITE });

  const cw = 5.87, gap = 0.4, x0 = 0.7, y0 = 2.35, ch = 1.15;
  items.slice(0, 4).forEach((it, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gap);
    const y = y0 + row * (ch + 0.32);
    slide.addShape("roundRect", { x, y, w: cw, h: ch, rectRadius: 0.08, fill: { color: "0057DD" }, line: { color: "3D85FF", width: 1 } });
    slide.addShape("ellipse", { x: x + 0.28, y: y + ch / 2 - 0.24, w: 0.48, h: 0.48, fill: { color: COLORS.WHITE }, line: { type: "none" } });
    slide.addText(String(i + 1), { x: x + 0.28, y: y + ch / 2 - 0.24, w: 0.48, h: 0.48, align: "center", valign: "middle", fontFace: FONT_BODY, fontSize: 16, bold: true, color: COLORS.PRIMARY });
    slide.addText(it.t, { x: x + 0.95, y: y + 0.15, w: cw - 1.2, h: 0.4, fontFace: FONT_BODY, fontSize: 14, bold: true, color: COLORS.WHITE });
    // it.d viene de datos/hallazgos reales y su longitud varía — se encoge
    // automáticamente en vez de desbordar la tarjeta (bug real visto en
    // producción cuando la descripción tenía 3+ líneas). Ver fitFontSize().
    const dFontSize = fitFontSize(it.d, cw - 1.2, 0.55, 11.5, 1.15, 9);
    slide.addText(it.d, { x: x + 0.95, y: y + 0.52, w: cw - 1.2, h: 0.55, fontFace: FONT_BODY, fontSize: dFontSize, color: "DCE8FF", valign: "top", lineSpacingMultiple: 1.15 });
  });

  slide.addText(thanks || "Gracias", { x: 0.7, y: 5.9, w: 6, h: 0.6, fontFace: FONT_HEAD, fontSize: 24, bold: true, color: COLORS.WHITE });
  if (footerLabel) {
    slide.addText(footerLabel, { x: 0.7, y: 6.5, w: 8, h: 0.4, fontFace: FONT_BODY, fontSize: 11, color: "CFE0FF" });
  }
  return slide;
}

module.exports = {
  COLORS, FONT_HEAD, FONT_BODY, PGW, PGH,
  LOGO_WHITE, LOGO_GRADIENT, STRIPES_FULL, STRIPES_EDGE,
  ICONS_DIR, AVAILABLE_ICONS, DEFAULT_ELABORADO_POR, FOOTER_TEXT,
  freshShadow, card, logoTopLeft, edgeAccent, footer, contentHeader, insightCard,
  iconPath, icon, iconBadge, estimateLines, fitFontSize, twoTableLayout,
  coverSlide, kpiSlide, statHighlightSlide, donutSlide, dominantStatSlide, rankingBarSlide, twoColumnStatSlide, closingSlide,
};
