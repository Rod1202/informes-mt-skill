# skill-informes-mt

Skill de Claude ("mt-reportes") para generar presentaciones (.pptx) e informes en PDF con
la identidad de marca oficial de **Misión Tecnológica** (Brandbook 2023).

## Que hace

- Genera decks completos en PowerPoint con portada, slides de contenido (KPIs, donas,
  rankings, estadísticas destacadas) y cierre, todos con el logo, la paleta de colores
  (`#0066F6` / `#00CDC5`), la tipografía Biennale y el estilo Material Design de la marca.
- Portada con créditos de autoría automáticos ("Elaborado por: Rodrigo Carbonel Vargas").
- Pie de página institucional en cada slide de cuerpo: "Gerencia de Operaciones - Misión
  Tecnológica".
- Set de íconos Material Design (`mt-reportes/assets/icons/`) para insignias e indicadores
  (cumplimiento, riesgo, tendencia, impresoras, suministros, sedes, unidades de negocio, etc.).
- Ajuste automático de tamaño de fuente (`fitFontSize`) para evitar que texto de largo
  variable se desborde de sus tarjetas.
- Layout garantizado con espacio entre dos tablas puestas lado a lado en una misma slide
  (`twoTableLayout`).

## Estructura

```
mt-reportes/
├── SKILL.md              # Instrucciones y reglas de marca para Claude
├── assets/                # Logo, franjas e íconos (PNG)
├── references/
│   └── brandbook.pdf      # Manual de marca oficial 2023
└── scripts/
    ├── mt_brand.js         # Kit de marca reutilizable (pptxgenjs)
    ├── example_deck.js      # Ejemplo de referencia ("Monitor SDS")
    ├── generate_icons.py    # Regenera/amplía el set de íconos
    └── office/soffice.py    # Wrapper para exportar .pptx a PDF
```

## Instalación

En Claude (Claude.ai, Cowork o Claude Code), agrega la carpeta `mt-reportes/` como skill
(carga el archivo `.skill` empaquetado, o copia la carpeta a tu directorio de skills local).
Consulta `mt-reportes/SKILL.md` para el detalle de uso.
