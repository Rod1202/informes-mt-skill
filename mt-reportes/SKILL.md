---
name: mt-reportes
description: Genera presentaciones e informes en PowerPoint (.pptx) y PDF para Misión Tecnológica, aplicando siempre la identidad de marca oficial de la empresa según el Brandbook 2023, con portada fija "Monitor SDS" (logo MT en degradé turquesa-azul, franjas diagonales turquesa #00CDC5, azul #0066F6 de fondo), paleta principal #0066F6 con blanco y gris claro, tipografía Biennale, tarjetas estilo Material Design, íconos de línea Material Design opcionales, créditos de autoría en la portada, pie de página "Gerencia de Operaciones - Misión Tecnológica" y logo de Misión Tecnológica en cada slide. Usa esta skill SIEMPRE que el usuario pida un informe, reporte, presentación, deck o dashboard ejecutivo para Misión Tecnológica o mencione "Monitor SDS", aunque no pida explícitamente una plantilla, un ".pptx" o un "PDF" — por ejemplo "arma un informe de ventas del trimestre", "necesito una presentación para el directorio con las métricas de soporte", "pasa esto a slides para mandarlo al cliente", o "actualiza el reporte mensual". No uses la skill genérica de pptx sola para pedidos de Misión Tecnológica: esta skill define la identidad visual obligatoria de la empresa y debe usarse en su lugar (o junto con ella) cada vez.
---

# Informes de Misión Tecnológica (mt-reportes)

Misión Tecnológica tiene un sistema de marca ya definido y validado — no es una propuesta
de diseño abierta. Todo lo de abajo sale del Brandbook oficial 2023 de la empresa
(`160623 - MANUAL_MISION TECNOLOGICA.pdf`), no de un criterio estético improvisado. Cada
informe (ventas, soporte, cobertura, lo que sea) debe verse como si viniera de la misma
plantilla que "Monitor SDS", el primer informe construido con esta identidad. La marca vive
en tres lugares: los **assets** (`assets/`, logo, franjas e íconos extraídos/generados en
alta resolución), el **kit de código** (`scripts/mt_brand.js`), que ya implementa portada,
cierre y los tipos de slide de contenido más comunes, y las **convenciones operativas** de
este documento (créditos por defecto, pie de página institucional, checklist anti-desborde).
Tu trabajo al usar esta skill es casi siempre *llenar datos*, no *rediseñar*. El manual
completo está en `references/brandbook.pdf` — consultalo si el usuario pregunta algo de marca
que este SKILL.md no cubre (papelería, merchandising, redes sociales, construcción geométrica
del isotipo, etc.); para armar reportes, las reglas de abajo ya son suficientes.

## Reglas de marca — no negociables

Estas reglas vienen directas del brand guideline de Misión Tecnológica. Si el usuario pide
algo que las rompe (otro color principal, quitar el logo, cambiar la portada), avísale que
eso se sale de la identidad oficial y confirma antes de hacerlo — probablemente sea un
malentendido, no una decisión real.

1. **Paleta fija**: principal `#0066F6`, acento turquesa `#00CDC5`, secundarios blanco
   `#FFFFFF` y gris claro `#F2F4F7`. El brandbook define también complementarios (morado
   `#5D20D1`, naranja `#FF8721`, rosa `#EA54D6`, oliva `#BFBF4B`) para otras piezas de marca —
   **no los uses en los reportes**: aquí el sistema es minimalista y se apoya solo en
   principal + turquesa + blanco/gris claro. El turquesa **solo aparece en la portada y el
   cierre** (franjas diagonales sobre fondo azul, e isotipo en degradé turquesa→azul); en las
   slides de contenido el acento de franjas es un **degradé de variaciones del propio azul
   principal** (claro arriba → exacto `#0066FF` abajo, ver regla 4) — nunca turquesa plano ahí,
   y nunca color de texto o de datos. Verde/rojo (`#1AA260` / `#D6415A`) se usan exclusivamente
   con significado semántico (bien/mal, sube/baja), no como decoración.
2. **Logo obligatorio en cada slide**, siempre en su versión correcta según el fondo (el
   brandbook es explícito: "siempre que sea posible se aplicará la marca en su versión
   principal"):
   - Fondos azules u oscuros (portada, cierre): versión monocromática **blanca**
     (`assets/logo_white.png`).
   - Fondos blancos o gris claro (todas las slides de contenido): versión **principal**, el
     degradé turquesa→azul (`assets/logo_gradient.png`). No uses un logo plano de un solo
     color ahí — el degradé es parte de la identidad, no un capricho estético.
   Todas las funciones de `mt_brand.js` ya colocan el logo correcto automáticamente — no lo
   omitas ni lo reemplaces si escribes una slide a mano.
3. **La portada es fija y siempre lleva créditos de autoría — nunca "Preparado para".** Mismo
   layout que "Monitor SDS": fondo azul, franjas turquesa diagonales a la derecha (llegan hasta
   el borde inferior, sangrando fuera del canvas), logo arriba a la izquierda, título grande,
   línea blanca fina, subtítulo y año/etiqueta debajo. Solo cambian el título, subtítulo y
   etiqueta — nunca la estructura, posiciones ni el motivo de franjas. Úsala con
   `brand.coverSlide(...)`. `coverSlide()` agrega **por defecto** la línea "Elaborado por:
   Rodrigo Carbonel Vargas" abajo a la izquierda — no hace falta pedirla ni agregarla a mano,
   sale de fábrica en cada informe. Si un informe puntual lo elaboró otra persona, pasa
   `elaboradoPor: "Nombre Apellido"`; si el usuario pide explícitamente que la portada no lleve
   crédito, pasa `elaboradoPor: null`.
   `coverSlide()` también acepta `preparedFor`, que agrega una línea "Preparado para: ..." —
   pero **no la uses por defecto ni la rellenes con el correo o nombre de quien pidió el
   informe**: eso duplica la línea de créditos con un dato que no suma. Solo pasa `preparedFor`
   si el usuario pide explícitamente dedicar o dirigir el informe a una persona/cliente puntual.
   El cierre (`brand.closingSlide(...)`) usa el mismo tratamiento visual por consistencia.
4. **El acento de franjas en las slides de contenido siempre debe llegar hasta abajo, y su
   color es un degradé de azules — no turquesa.** Es el mismo elemento de marca que en la
   portada (las barras diagonales del isotipo, la "M" de Misión Tecnológica) aplicado como
   acento sutil: pegado al borde derecho, arrancando debajo del título y bajando hasta sangrar
   por el borde inferior de la slide — nunca como una forma flotante cortada a media altura o
   encerrada en una esquina. En slides de contenido (fondo blanco/gris claro) el color de esta
   franja es un **degradé de variaciones del azul principal** (`assets/stripes_edge_blue.png`,
   más claro arriba, aclarándose conforme sube, hasta llegar exacto a `#0066FF` en la base) en
   vez del turquesa plano que usa la portada — así no compite
   con los datos y queda como una variación tonal de la propia paleta. `brand.contentHeader()`
   ya lo coloca así (función `edgeAccent`, detrás de las tarjetas de contenido); si armás una
   slide a mano, llamá a `brand.contentHeader()` en vez de reconstruir el acento vos mismo, y
   nunca reemplaces `stripes_edge_blue.png` por `stripes_full.png` (turquesa) fuera de la
   portada/cierre.
5. **Minimalismo Material Design**: superficies planas, tarjetas con esquinas redondeadas y
   sombra sutil (elevación, no bordes duros), mucho espacio en blanco, un solo acento de color
   por elemento. No agregues barras de acento decorativas nuevas ni líneas bajo los títulos —
   el único motivo de marca es la franja diagonal descrita arriba, no una franja adicional
   inventada por slide. Alterna fondo blanco y gris claro (`F2F4F7`) entre slides de contenido
   consecutivas para dar ritmo visual sin salirte de la paleta. Los íconos (ver sección propia
   más abajo) siguen el mismo espíritu: línea simple, un solo color, insignia circular — nunca
   ilustraciones detalladas o multicolor.
6. **Tipografía**: familia **Biennale** (todas sus variantes) para títulos, números grandes y
   cuerpo de texto — es la tipografía corporativa del brandbook, para toda comunicación interna
   y externa. Biennale no viene instalada por defecto en Office ni en la mayoría de máquinas:
   PowerPoint la sustituye automáticamente si falta, así que el texto se ve bien igual, pero
   **no confíes a ciegas en el ajuste de texto que muestra la vista previa (LibreOffice)** —
   el sustituto que usa la vista previa puede tener métricas distintas a las de Biennale. Si al
   revisar el render ves un texto muy ajustado a su caja, dale ~10% de aire extra (achica la
   fuente o agranda el contenedor) en vez de confiar en que "por poco entra". Ver la sección
   "Evitar desbordes de texto" más abajo para la herramienta que automatiza este ajuste.
7. **Pie de página institucional en las slides de cuerpo**: todas las slides de contenido
   (no la portada ni el cierre, que tienen su propio layout) llevan "Gerencia de Operaciones -
   Misión Tecnológica" a la izquierda del pie, puesto automáticamente por `brand.footer()`
   dentro de cada constructor. No lo reemplaces por otro texto ni lo omitas en una slide
   armada a mano — llamá siempre a `brand.footer(slide, pageLabel)` al final.

## Cómo generar un informe

1. **Reúne los datos.** Si el usuario adjunta un PDF/Excel/dashboard, extrae las cifras reales
   (no inventes números). Si solo describe el informe en palabras, pídele las cifras clave que
   falten antes de maquetar — un informe con placeholders no sirve.
2. **Decide la estructura** en términos de los constructores disponibles en `scripts/mt_brand.js`
   (ver tabla abajo). La mayoría de informes de Misión Tecnológica son: portada → 1-3 slides de
   KPIs/estadísticas → 1-2 slides de gráfico (dona o ranking de barras) → cierre. No fuerces
   contenido en un tipo de slide que no le queda — si necesitas una variación que ningún
   constructor cubre bien (por ejemplo una tabla larga, o dos tablas lado a lado), escribe la
   slide a mano con `pptxgenjs` reutilizando `brand.COLORS`, `brand.FONT_HEAD/FONT_BODY`,
   `brand.contentHeader()`, `brand.footer()`, `brand.twoTableLayout()` y `brand.fitFontSize()`
   (ver sus secciones abajo) para que la marca y la legibilidad se mantengan consistentes.
3. **Copia `scripts/example_deck.js`** a tu carpeta de trabajo, renómbralo según el informe, y
   reemplaza cada bloque de datos por el contenido real. Este archivo reproduce el informe
   "Monitor SDS" completo usando cada constructor — es la referencia más rápida de cómo se
   llama cada función y qué forma tienen sus datos.
4. **Genera el .pptx**:
   ```bash
   NODE_PATH=/usr/local/lib/node_modules_global/lib/node_modules node mi_informe.js
   ```
   (pptxgenjs viene preinstalado globalmente; si `require('pptxgenjs')` falla igual, recién
   ahí corre `npm install pptxgenjs`). Si el entorno no tiene el `NODE_PATH` de sandbox,
   corre `node mi_informe.js` a secas.
5. **Exporta a PDF** (el usuario espera ambos formatos salvo que pida solo uno):
   ```bash
   python3 scripts/office/soffice.py --headless --convert-to pdf mi_informe.pptx
   ```
   Usa siempre este wrapper, no `soffice` directo — `soffice` desnudo puede colgarse en
   entornos sandboxeados; el wrapper ya trae el workaround.
6. **Verifica antes de entregar** (no te lo saltees, es rápido y evita reprocesos):
   - `pdftoppm -jpeg -r 120 mi_informe.pdf slide` y mira **cada imagen** (no solo la primera):
     sin texto cortado o pegado al borde de su tarjeta, sin elementos superpuestos, logo
     presente en todas, franjas/portada intactas, créditos de autoría en la portada.
   - **Desbordes de texto**: cualquier texto cuya longitud dependa de datos reales (insights,
     descripciones de KPI, ítems del cierre, celdas de tabla) es sospechoso hasta que lo veas
     renderizado — son justo los que fallaron en producción antes de esta actualización. Los
     constructores del kit (`insightCard`, `dominantStatSlide`, `twoColumnStatSlide`,
     `closingSlide`) ya encogen la fuente automáticamente con `fitFontSize()` si el texto es
     largo, pero si escribís una slide a mano con texto de largo variable, llamá a
     `brand.fitFontSize(texto, anchoCajaIn, altoCajaIn, fontSizeInicial)` antes de fijar el
     `fontSize` — no asumas que el tamaño que se ve bien con tu texto de prueba corto va a
     entrar igual con el texto real, que puede ser mucho más largo.
   - **Espacio entre tablas**: si una slide tiene dos tablas lado a lado, confirma que haya un
     espacio en blanco visible entre ambas (no que se toquen ni se superpongan). Usa
     `brand.twoTableLayout()` para calcular las posiciones/anchos en vez de repartir el ancho a
     mano — es la causa más común de que dos tablas queden pegadas.
   - Si el archivo se generó dentro de una carpeta de salida que no permite sobrescritura,
     usa un nombre de archivo nuevo en cada intento (`_v2`, `_v3`, ...) en vez de reintentar
     sobre el mismo nombre.
   - Si tienes acceso a la skill `pptx` de este mismo entorno, correr su
     `scripts/office/validate.py` sobre el `.pptx` es una verificación extra barata.
7. **Entrega ambos archivos** (`.pptx` editable + `.pdf`) con la herramienta de compartir
   archivos disponible, salvo que el usuario haya pedido solo uno.

## Constructores disponibles en `scripts/mt_brand.js`

| Función | Para qué sirve | Parámetros clave |
|---|---|---|
| `coverSlide(pres, {title, subtitle, tag, preparedFor, elaboradoPor})` | Portada obligatoria | `title` grande, `tag` suele ser el año, `elaboradoPor` ya trae por defecto "Rodrigo Carbonel Vargas" (formato final: "Elaborado por: ..."); no pases `preparedFor` salvo pedido explícito de dedicar el informe a alguien |
| `kpiSlide(pres, {title, subtitle, bg, kpis, insightHeading, insightBody, pageLabel})` | 3-4 métricas en tarjetas + análisis en prosa debajo | `kpis: [{n, l, d, good, icon}]` — `n`=número grande, `l`=etiqueta, `d`=variación (opcional), `good`=colorea verde/rojo, `icon`=nombre de ícono opcional (ver lista abajo) en vez del punto azul genérico |
| `statHighlightSlide(pres, {..., stats, ...})` | 2-3 estadísticas grandes destacadas (sin comparación %) | `stats: [{n, l}]` |
| `donutSlide(pres, {..., data, chartColors, rows, ...})` | Composición/estado (ej. online vs offline) | `data: [{label, value}]`, `rows` es el detalle textual a la derecha |
| `dominantStatSlide(pres, {..., bigNumber, bigLabel, bigDesc, rows, ...})` | Un valor domina el panorama (ej. "99.9% es HP") + lista de detalle | `rows: [{label, value, pct, color, icon}]` — con `icon` se dibuja una insignia con ícono (`iconBadge`) en vez de la inicial de la letra |
| `rankingBarSlide(pres, {..., labels, values, barColor, ...})` | Top N (clientes, productos, modelos) | barras horizontales, ordena `labels`/`values` de menor a mayor para que el mayor quede arriba |
| `twoColumnStatSlide(pres, {..., colA, colB, ...})` | Dos cifras comparables lado a lado | `colA/colB: {n, l, d}` |
| `closingSlide(pres, {title, items, thanks, footerLabel})` | Cierre obligatorio | `items` hasta 4, `{t, d}` cada uno — `d` se encoge solo si es largo |

Todas (salvo portada/cierre) reciben `bg: "white" | "gray"` para alternar el fondo entre
slides consecutivas, y `pageLabel` para el número de página en el pie (que ya incluye
"Gerencia de Operaciones - Misión Tecnológica" automáticamente).

## Íconos Material Design (opcionales)

El kit trae un set curado de íconos de línea, pre-rasterizados en `assets/icons/` y
expuestos vía `brand.icon()` / `brand.iconBadge()`. **Son opcionales** — no hace falta forzar
un ícono en cada slide ni en cada tarjeta; úsalos cuando aporten claridad a un indicador
puntual (cumplimiento, riesgo, tendencia, tipo de dato) y omítelos cuando el número y la
etiqueta ya se explican solos.

Set disponible (`brand.AVAILABLE_ICONS`): `check` (cumplimiento/éxito), `close`
(incumplimiento/error), `warning` (alerta/riesgo), `trending_up` (aumento), `trending_down`
(reducción), `print` (impresoras/equipos), `inventory` (suministros/insumos), `build`
(mantenimiento/desgaste operativo), `location_on` (sede), `business` (unidad de negocio),
`bar_chart` (indicadores/métricas), `groups` (equipo/personas).

Dos formas de usarlos:

- **`brand.icon(slide, nombre, x, y, size, color)`** — ícono suelto, sin insignia. `color` es
  `"white"`, `"primary"` (default) o `"muted"`. Para usar directo sobre fondo blanco/gris claro,
  por ejemplo junto a un título o dato inline.
- **`brand.iconBadge(slide, x, y, size, nombre, colorDeFondo)`** — insignia circular con el
  ícono en blanco centrado, el mismo patrón visual que ya usan los badges de letra en
  `dominantStatSlide`/`twoColumnStatSlide`. Es la forma recomendada para indicadores
  semánticos: `iconBadge(slide, x, y, 0.54, "check", brand.COLORS.GREEN)` para "cumple",
  `iconBadge(slide, x, y, 0.54, "warning", brand.COLORS.RED)` para "riesgo", etc. — así no
  hace falta generar variantes de ícono en rojo/verde, se compone con la paleta semántica que
  ya existe.

`kpiSlide` y `dominantStatSlide` aceptan un campo `icon` directamente en sus tarjetas/filas
(ver tabla de constructores arriba) para no tener que armar la insignia a mano en los casos
más comunes. Si necesitas un ícono que no está en el set, avisa al usuario — agregar uno nuevo
implica generar el asset (ver `scripts/generate_icons.py` como referencia del proceso: SVG
simple en estilo de línea → rasterizado con ImageMagick en las 3 variantes de color) en vez de
inventar un glifo con formas sueltas de pptxgenjs.

## Evitar desbordes de texto

Cualquier texto cuyo largo depende de datos reales (un insight, la descripción de un
hallazgo, el contenido de una celda) no tiene un largo fijo que puedas diseñar a ojo una sola
vez — el mismo layout que se ve perfecto con tu texto de prueba puede desbordar con el texto
real de un informe distinto, con más hallazgos o nombres más largos. Esto ya pasó en
producción (una tarjeta de "próximos pasos" con una descripción de 3 líneas se salía de su
contenedor) y es la razón de que `mt_brand.js` traiga:

- **`brand.estimateLines(texto, fontSizePt, anchoCajaIn)`** — estima cuántas líneas ocupará un
  texto en una caja de cierto ancho, con una heurística de ancho de carácter (no es una medición
  exacta de Biennale, pero es suficiente para decidir si algo entra o no).
- **`brand.fitFontSize(texto, anchoCajaIn, altoCajaIn, fontSizeInicial, lineSpacingMultiple, fontSizeMinimo)`**
  — devuelve un fontSize que hace que el texto quepa en esa caja, encogiendo de a 0.5pt desde
  `fontSizeInicial` hasta `fontSizeMinimo` (9pt por defecto). `insightCard`, `dominantStatSlide`
  (campo `bigDesc`), `twoColumnStatSlide` (campo `d`) y `closingSlide` (campo `d` de cada ítem)
  ya lo usan internamente — no tenés que hacer nada especial para beneficiarte si usás esos
  constructores. Si escribís una slide a mano con un bloque de texto de largo variable, llamá a
  `fitFontSize` vos mismo antes de fijar el `fontSize` del `addText`.

Esto reduce el desborde pero no lo elimina al 100% (es una heurística, no una medición real de
la fuente) — seguí revisando el PDF renderizado como pide el paso 6 de "Cómo generar un
informe", especialmente si un texto viene casi al límite del tamaño mínimo.

## Espacio entre tablas en una misma slide

Cuando una slide necesita dos tablas lado a lado (por ejemplo "aumentó" / "disminuyó", o
"cumple" / "no cumple"), calcular el ancho y la posición de cada una a mano es la forma más
común de que terminen pegadas o superpuestas — el ancho total disponible menos el espacio del
medio hay que repartirlo bien, y es fácil olvidarse de restar el espacio. Usa
**`brand.twoTableLayout(gapIn)`** (gapIn por defecto 0.6in) en vez de hacer esa cuenta a mano:

```js
const L = brand.twoTableLayout(); // { left: {x, w}, right: {x, w}, gap }
slide.addTable(filasA, { x: L.left.x, y: 2.82, w: L.left.w, colW: [...] });
slide.addTable(filasB, { x: L.right.x, y: 2.82, w: L.right.w, colW: [...] });
```

Las columnas (`colW`) de cada tabla deben sumar exactamente `L.left.w` / `L.right.w` — repartí
esos anchos proporcionalmente entre las columnas que necesites. Confirma siempre en el PDF
renderizado que quede un espacio en blanco visible entre ambas tablas (parte del checklist del
paso 6 de "Cómo generar un informe").

## Cuándo escribir una slide a mano en vez de usar un constructor

Algunos informes van a necesitar algo que no encaja en ningún constructor (una tabla larga,
dos tablas lado a lado, un gráfico de líneas, una comparación antes/después). Está bien
escribir esa slide directo con `pptxgenjs`, pero mantené la identidad y la legibilidad:
importa `brand` igual, abre con `brand.contentHeader(slide, title, subtitle)` (pone logo +
acento + título ya alineados), cerrá con `brand.footer(slide, pageLabel)` (pone el pie
institucional), y usá `brand.COLORS.PRIMARY` / `brand.card(...)` para cualquier tarjeta o
resaltado en vez de inventar colores nuevos. Si la slide tiene texto de largo variable o dos
tablas lado a lado, usá `brand.fitFontSize()` / `brand.twoTableLayout()` respectivamente (ver
las dos secciones de arriba) — así una slide "custom" no desentona ni se desborda.

## Errores comunes a evitar

- **No inventes cifras.** Si falta un dato para completar una tarjeta, pregúntale al usuario
  o dejá el slide fuera — un placeholder tipo "TODO" o "XX%" nunca debe llegar al archivo final.
- **No omitas los créditos de la portada ni los reemplaces por "Preparado para".**
  `coverSlide()` agrega "Elaborado por: Rodrigo Carbonel Vargas" solo si no pasás
  `elaboradoPor: null` explícitamente — no hay que pedirlos, pero tampoco los borres a mano.
  No uses `preparedFor` "de relleno" (por ejemplo con el correo de quien pidió el informe): por
  defecto la portada debe mostrar únicamente la línea de créditos, nunca ambas.
- **No cambies el logo de posición ni lo quites** aunque el layout de una slide a mano se sienta
  apretado — reduce el contenido, no el logo.
- **No uses el logo blanco sobre fondo claro ni el degradé sobre fondo azul.** Cada versión del
  logo tiene su fondo correcto (regla 2 arriba); intercambiarlas es el error más visible que
  puede tener un informe de esta marca.
- **No dejes el acento de franjas flotando cortado en una esquina.** Si lo agregás a mano en vez
  de usar `brand.contentHeader()`, tiene que arrancar cerca del título y bajar hasta sangrar por
  el borde inferior — igual que en la portada.
- **No mezcles el turquesa con datos.** Es un elemento de marca exclusivo de portada y cierre, no
  un color disponible para gráficos, texto o íconos.
- **No uses el turquesa en el acento de las slides de contenido.** Ahí el acento es el degradé de
  azules (`stripes_edge_blue.png`, vía `edgeAccent()`) — usar el turquesa de la portada
  (`stripes_full.png`) fuera de portada/cierre es un error de marca.
- **No introduzcas los colores complementarios del brandbook** (morado, naranja, rosa, oliva) en
  un reporte — esos son para otras piezas de marca, no para este sistema minimalista.
- **No fuerces un ícono en cada tarjeta.** Los íconos son un recurso opcional para reforzar un
  indicador puntual, no un elemento decorativo obligatorio — una slide sin íconos es igual de
  válida que una que sí los usa.
- **No generes variantes de color de ícono nuevas para semántica roja/verde.** Componé la
  insignia con `iconBadge()` usando `COLORS.GREEN`/`COLORS.RED` de fondo y el ícono en blanco
  encima, en vez de pedir (o crear) un ícono ya pre-coloreado en rojo o verde.
- **No dejes un texto de largo variable con un `fontSize` fijo sin pasar por `fitFontSize()`**
  si lo estás escribiendo a mano — ver la sección "Evitar desbordes de texto".
- **No repartas el ancho de dos tablas lado a lado a mano.** Usa `brand.twoTableLayout()` — ver
  la sección "Espacio entre tablas en una misma slide".
- **No reemplaces el pie de página institucional.** `brand.footer()` ya escribe "Gerencia de
  Operaciones - Misión Tecnológica" — no lo omitas ni lo cambies por otro texto en una slide
  armada a mano.
- **No reintentes sobrescribir un archivo que ya generaste en la carpeta de salida** — en varios
  entornos esa carpeta no permite sobrescritura ni borrado; generar con un nombre nuevo es más
  rápido que depurar un error de "permiso denegado".
