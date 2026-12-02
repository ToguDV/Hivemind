# BrainHive

**Go deeper, not wider.**

BrainHive es un atlas de conocimiento con forma de cerebro. En vez de un feed infinito, propone un **panal de hexágonos**: cada celda es un área de conocimiento, cada lóbulo una temática, y la miel que sube por la celda es lo que ya has trabajado.

La idea es simple: aprender no es consumir más, es **volver más profundo sobre menos**. Cada nodo tiene teoría, una práctica escrita y conexiones con otros nodos. Nada se mide por minutos vistos, sino por lo que puedes explicar con tus propias palabras.

---

## Arrancar

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # typecheck + build de producción
npm run preview    # sirve dist/
npm run typecheck
```

No hay variables de entorno, backend ni servicios externos. Las fuentes también son locales (`public/fonts`): todo lo que la app necesita viaja en el propio build.

---

## Las tres láminas

| Ruta | Lámina | Qué hace |
| --- | --- | --- |
| `#/` | **Atlas** | El panal-cerebro. Pan, zoom, filtro por lóbulo, ficha de nodo y acceso a sus subtemáticas. |
| `#/ritmo` | **Ritmo** | Feed vertical de tarjetas. Ración diaria de 12; se repone leyendo, escribiendo o tejiendo. |
| `#/tu` | **Tu cerebro** | Progreso, profundidad vs. consumo, constelación, actividad y export/import. |
| `#/nodo/:id` | **Nodo** | Lección por capas, prácticas abiertas, sinapsis, matices y notas al margen. |

Atajos: `/` abre la búsqueda, `Esc` la cierra. En el mapa, arrastra para mover, rueda o pellizco para zoom, doble clic para entrar.

---

## Cómo está hecho

- **Vite + React 18 + TypeScript**, sin router de terceros: un hash-router propio (`src/lib/router.ts`).
- **Cero servidor.** Todo el estado vive en `localStorage` bajo la clave `brainhive.v1`. No hay cuentas, tracking ni peticiones de red en runtime.
- **SVG a mano** para el panal y los iconos; CSS con variables para el sistema visual.
- **Tipografías locales**: Cormorant Garamond (títulos), Inter (interfaz), JetBrains Mono (etiquetas y datos).

```
src/
  content/
    types.ts          modelo de nodo, unidad, ejercicio y enlace
    taxonomy.ts       8 temáticas, colores, subtemáticas y anclas
    nodes/            un archivo por temática (4 nodos cada uno)
    mapLabels.ts      nombres cortos para el panal
  features/
    map/              silueta, retícula hexagonal, panal, ficha y rail
    node/             lección, prácticas, sinapsis, aportes y notas
    feed/             tarjetas, ración diaria y cierre de jornada
    you/              progreso, constelación y datos
  lib/
    brain.ts          silueta del cerebro y geometría
    layout.ts         retícula hex recortada + asignación de temas
    store.ts          estado, persistencia y acciones
    derive.ts         maestría, estadísticas y construcción del feed
    router.ts         rutas por hash
  styles/             base, shell, map, node, feed, you
```

---

## El panal

La silueta es una polilínea cerrada suavizada con Catmull-Rom (`src/lib/brain.ts`). Sobre ella se genera una retícula hexagonal y se descartan las celdas cuyo centro cae fuera del polígono. Los surcos se dibujan como decoración, no como cortes: así la retícula no tiene huecos.

Cada celda se asigna a la temática cuya **ancla** está más cerca (distancia ponderada), y dentro de cada temática los nodos se colocan por sector de subtemática. La retícula tiene **792 celdas** (≈10× la primera versión) y los 32 nodos actuales ocupan solo 32 de ellas: el resto queda como **territorio sin cartografiar**, visible pero no abrible. Es espacio real para los próximos nodos.

La navegación tiene tres escalas:

1. **Encuadre**: se ve el cerebro entero y los nombres de los lóbulos.
2. **Lóbulo**: al elegir una temática en el rail (o un chip en móvil), el mapa viaja hasta esa región y aparecen los nombres de sus nodos.
3. **Nodo**: al acercarte más o entrar a una ficha, lees la lección.

El nivel de maestría (0–5) determina la altura de la miel dentro del hexágono. La miel no es un adorno: es la única “gamificación”, y se gana escribiendo, no mirando.

---

## Contenido: añadir un nodo

Cada nodo es un objeto `BrainNode`. Para añadir uno:

1. Elige tema y subtema en `src/content/taxonomy.ts` (los subtemas ya existen).
2. Añade el nodo al archivo de su temática en `src/content/nodes/`.
3. Comprueba que los `links` apunten a ids existentes (en dev se avisa por consola).
4. Añade una etiqueta corta en `src/content/mapLabels.ts` si el título es largo.

```ts
{
  id: 'mi-nodo',
  title: 'Mi nodo: una tesis',
  theme: 'ciencia',
  subtheme: 'fisica',
  minutes: 16,
  tier: 'leccion',
  thesis: 'Una frase que justifica por qué este nodo existe.',
  claim: 'Una afirmación discutible para el feed.',
  question: 'Una pregunta abierta que no se responde con sí o no.',
  units: [
    {
      id: 'capa-1',
      title: 'La primera capa',
      paragraphs: ['Un párrafo largo, con una idea por párrafo.'],
      idea: 'La idea que quieres que quede.',
      source: { label: 'Autor, Obra (año)' },
    },
  ],
  exercises: [
    {
      id: 'practica-1',
      kind: 'escrito',
      title: 'Tu caso',
      prompt: 'Escribe un caso propio y explica qué cambiaría.',
      minWords: 150,
      scaffold: ['¿Qué sabías antes?', '¿Qué evidencia te haría cambiar?'],
      criteria: ['Nombra un mecanismo', 'Usa un ejemplo propio'],
    },
  ],
  links: [{ node: 'otro-nodo', why: 'Comparten el mismo mecanismo.' }],
}
```

Reglas de contenido que usa la app:

- **Una idea por párrafo.** Las unidades se leen como capas, no como artículos.
- **La práctica no es un quiz.** Cada ejercicio pide escribir, comparar o conectar; el mínimo de palabras y los criterios son un contrato, no una nota.
- **Las conexiones explican el mecanismo.** Una sinapsis exige ≥12 palabras: “se parecen” no cuenta.
- **Las fuentes se citan.** Cada unidad puede llevar su referencia; el nodo reúne la bibliografía al margen.

Los 32 nodos actuales suman ~11.000 palabras de teoría y ~4.000 de consignas de práctica. Hay 8 nodos con recorrido completo (`tier: 'leccion'`) y 24 de una sola capa (`profundidad`), pensados para que la comunidad los complete.

---

## Mecánica de profundidad

| Nivel | Nombre | Cómo se alcanza |
| --- | --- | --- |
| 1 | Abierto | Visitar el nodo. |
| 2 | Teoría | Leer todas las unidades. |
| 3 | Primera práctica | Registrar el primer ejercicio. |
| 4 | Práctica completa | Registrar todos los ejercicios. |
| 5 | Sintetizado | Tener una sinapsis o un matiz. |

La **ración diaria** es de 12 tarjetas. Leer una unidad, registrar una práctica o tejer una sinapsis repone una tarjeta (máximo 6 al día). Al agotarse, el feed se cierra con una tarjeta de jornada: no hay scroll infinito que valga. La ración se reinicia a medianoche local.

---

## Datos y privacidad

Todo se guarda en tu navegador:

- `brainhive.v1` → progreso, escritos, notas, sinapsis, aportes, ración y constelación.
- No se envía nada a ningún servidor.
- `Tu cerebro → Exportar` descarga un JSON; `Importar` lo restaura; `Borrar todo` reinicia la app.
- Si borras los datos del sitio, pierdes el progreso. Exporta de vez en cuando.

---

## Sistema visual

**Tinta biológica / atlas anatómico**: papel hueso, tinta sepia y carmín de grabado. Sin neón, sin glassmorphism, sin sombras difusas. Las reglas son finas, los números tabulares, las etiquetas en mono versalitas y los textos largos en serif.

Variables principales en `src/styles/base.css`:

```
--paper: #ede3cf   --ink: #2b241d   --carmine: #8c2f39
--ink-2: #4a3f33   --ink-3: #7c6d59  --ink-4: #877761
```

Cada temática tiene su color en `src/content/taxonomy.ts`; el panal lo usa con `tint()` para mantener la paleta sobria.

---

## Estado y siguientes pasos

Hecho en esta v1:

- Panal de 792 celdas (≈10×) con vista general, viaje al lóbulo, pan/zoom, filtros, subtemáticas y ficha de nodo.
- 32 nodos, 79 unidades y 72 prácticas abiertas en 8 temáticas.
- Lección con progreso, criterios verificables, sinapsis y matices.
- Feed racionado con tarjetas de claim, pregunta, drill y conexión.
- Estadísticas, constelación, export/import y persistencia local.

Ideas para después:

- **Modo creador**: convertir una celda vacía en un nodo propio (con revisión local y plantilla de contenido).
- **Sincronización opcional** cifrada de extremo a extremo (seguiría sin backend propio).
- **Más capas** en los 24 nodos de profundidad y una segunda lección por temática.
- **Repaso espaciado** de las prácticas, no de los datos.
- **Mapa de calor de conexiones** para ver qué sinapsis faltan.

---

## Fuentes

Las referencias concretas viven en cada nodo (`units[].source`). La bibliografía de fondo es la de siempre: filosofía antigua y moderna, historia social, ciencia y matemática, psicología cognitiva y teoría del arte. Las citas están abreviadas para el formato de atlas; si algo te interesa, ve a la fuente original.
