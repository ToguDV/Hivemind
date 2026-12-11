# Rendimiento del panal (Atlas / `BrainMap`)

Prueba de rendimiento y optimización de la gráfica de panal de nodos
(`src/features/map/BrainMap.tsx`). Harness reproducible: `docs/perf/bench.cjs`.

## Método

- Build de producción (`npm run build`) servido en local, Chromium headless,
  viewport 1440×900, progreso sembrado en `localStorage` (18/40 nodos con
  niveles 1/3/5) para ejercitar llenados, etiquetas sólidas y selección.
- Headless reporta un vsync sintético de 60 Hz, así que el fps de rAF por sí
  solo no discrimina: se midió además, por fase,
  - **CPU del hilo principal** vía CDP (`Performance.getMetrics`: Task /
    Script / Layout), con **throttling 4×** (dispositivo medio) en las
    interacciones,
  - **tamaño del SVG/DOM** y tiempo de montaje,
  - **repintado forzado**: duración de una captura tras desplazar el
    `viewBox` (la captura fuerza rasterizar el frame completo),
  - latencia de selección, longtasks e idle.
- 3 corridas antes y 3 después; tablas con **medianas**.

## Causas raíz encontradas

1. **792 celdas = 792 `<g>` con 2–4 paths cada una** (3251 elementos SVG).
   Las ~752 vacías dominaban el layout/pintado y sólo aportan fondo.
2. **Reconstrucción total en cada cambio**: con `useMemo([state, selectedId,
   filter])`, seleccionar un nodo o tocar el filtro recreaba los elementos
   de las 792 celdas, con `tint()` (re-parsea el hex) y `masteryOf()` por
   celda.
3. **Etiquetas recalculadas en cada frame** de pan/zoom (map sobre las 792
   celdas, `wrapTitle`, `masteryOf` otra vez), aunque el pan no cambia la
   escala.
4. **Pan/zoom por `setState` + `viewBox` en cada evento**: re-render de
   React por `pointermove` y `getBoundingClientRect()` (layout síncrono) por
   evento; cada cambio de `viewBox` re-layouta todo el SVG.
5. **Clips por celda**: 18 grupos con `clipPath` para los rects de nivel.

## Cambios

- **Capas agrupadas por estilo** (`CellsLayer`): las celdas se pintan como
  ~120 `<path>` bucket por tema/tipo/nivel cuyo `d` concatena los hexágonos
  absolutos. Sólo los 40 nodos conservan capa interactiva (hit path
  transparente con click/doble-click/teclado/`title`/hover/foco). El atenuado
  por filtro se aplica por bucket (la transición de opacidad pasa de 792
  grupos a ~120 paths).
- **Llenado de nivel sin clips**: polígonos pre-clipeados por nivel
  (Sutherland–Hodgman sobre el hexágono), misma geometría que los rects
  clipeados. `hexclip` eliminado; queda 1 referencia a `brainclip`.
- **Datos estáticos precomputados**: rutas absolutas, slots de nivel,
  vecinos de cada nodo, etiquetas (líneas, tamaños, desplazamiento) y
  `tint()` cacheado por (hex, alfa). `masteryOf` se calcula una vez por
  cambio de estado (mapa de 40 niveles), no por celda ni por frame.
- **Capas memoizadas**: celdas (sólo cambia con nivel/selección/filtro/
  paleta), etiquetas de nodos y de temas (sólo con la escala cuantizada a
  pasos del ~2 %, el filtro o la paleta). Un pan puro ya no re-renderiza
  ninguna capa.
- **Viewport sin React por frame**: la vista vive en un ref; el pan de un
  puntero se hace con `transform` CSS sobre el `<svg>` (compositor, sin
  layout ni repintado) y se commitea al `viewBox` al soltar; zoom (rueda/
  pinch/doble-click/botones) y la animación de viaje escriben el `viewBox`
  por DOM y sincronizan el estado React coalescido por rAF (las etiquetas
  siguen la escala ≤1 vez por frame). El rect del SVG se cachea (250 ms)
  en vez de leerlo en cada `pointermove`.
- CSS: `.cellpath`/`.cellfill` con transición de opacidad y
  `will-change: transform` en el svg del mapa. `layout.ts` exporta
  `HEX_POINTS` (aditivo).

## Resultados (medianas de 3 corridas, 4× CPU donde aplica)

| Métrica | Antes | Después | Δ |
|---|---|---|---|
| Elementos SVG | 3251 | 281 | **−91 %** |
| `<path>` en el SVG | 1588 | 159 | −90 % |
| Nodos del documento | 3431 | 461 | −87 % |
| `<title>` | 792 | 40 | −95 % |
| Ref. a clipPath | 19 | 1 | −95 % |
| Tamaño del SVG serializado | 476 KB | 248 KB | −48 % |
| Montaje (goto → panal listo) | 643 ms | 602 ms | −6 % |
| Repintado forzado (captura) home | 99 ms | 99 ms | 0 %* |
| Repintado forzado con zoom | 116 ms | 107 ms | −8 % |
| Pan (home) — Task 4× | 623 ms | 149 ms | **−76 %** |
| Pan (home) — Layout 4× | 25 ms | 1 ms | −95 % |
| Pan (zoom+etiquetas) — Task 4× | 715 ms | 147 ms | **−79 %** |
| Pan (zoom+etiquetas) — Script 4× | 76 ms | 15 ms | −81 % |
| Pan (zoom+etiquetas) — Layout 4× | 74 ms | 4 ms | −95 % |
| Zoom con rueda — Task 4× | 201 ms | 148 ms | −26 % |
| Viaje a filtro — fps 4× | 36 | 50 | +39 % |
| Viaje a filtro — p95 frame 4× | 117 ms | 50 ms | −57 % |
| Viaje a filtro — longtasks 4× | 6 | 0 | −100 % |
| Viaje a filtro — Task 4× | 689 ms | 320 ms | −54 % |
| Selección (click → sheet) | 37 ms | 12 ms | −68 % |
| 6× toggle selección — Task | 323 ms | 98 ms | −70 % |
| Idle 2 s — Task | 9 ms | 15 ms | ruido (<1 % CPU) |

\* El tiempo de captura en headless está dominado por rasterizar los mismos
píxeles (SwiftShader) + codificar el PNG; al no cambiar la cobertura, esta
métrica no mejoraba ni debía hacerlo: el ahorro está en el trabajo del hilo
principal por interacción (Task/Script/Layout), que es lo que en un equipo
real se traduce en frames perdidos. El bundle crece ~1 % (455→459 KB sin
gzip) por el precomputo.

Nota: en el viaje a filtro el *Layout* sube (76→108 ms a 4×) porque ahora el
layout por frame es casi todo de texto (montaje de etiquetas al cruzar el
umbral de zoom y sus pasos de escala); el total (Task) baja −54 % y ya no
hay longtasks.

## Paridad visual y funcional

- Capturas antes/después (home, zoom, filtrado) comparadas por píxel:
  Δ>8 en el 0,9 % / 1,5 % / 0,6 % de los píxeles muestreados (Δ>40 en
  ≤0,13 %). Fuentes: orden de blend en bordes compartidos entre lobes al
  agrupar (qué tinción queda encima en la arista), antialiasing de los
  polígonos de llenado y la cuantización del tamaño de etiqueta (≤1 %).
  A simple vista son idénticas.
- Verificado a mano con navegador: selección (anillo + internos + vecinos
  punteados), hover, foco por teclado (Tab/Enter), doble-click navega al
  nodo, paleta nocturna sin colores residuales, y el pan commitea
  exactamente en la misma vista que calculaba el método anterior
  (Δ de centro = 0,0000 y captura durante el arrastre ≡ tras soltar).

## Reproducir

```bash
npm run build
python3 -m http.server 4173 -d dist   # en otra terminal
node docs/perf/bench.cjs antes antes.json
# (aplicar cambios) …
node docs/perf/bench.cjs despues despues.json
```

Requiere Chromium/Chrome y `playwright-core` (se resuelve desde el proyecto
o desde una instalación global de `@playwright/cli`); rutas configurables
por `BENCH_URL`, `BENCH_SHOTS` y `CHROME_PATH`.
