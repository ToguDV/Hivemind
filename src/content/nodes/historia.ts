import type { BrainNode } from '../types'

export const historia: BrainNode[] = [
  {
    id: 'revolucion-industrial',
    title: 'La Revolución Industrial',
    theme: 'historia',
    subtheme: 'revoluciones',
    minutes: 20,
    tier: 'leccion',
    thesis: 'La máquina no cambió el trabajo: cambió quién podía organizarlo.',
    claim: 'La Revolución Industrial no fue un invento: fue un cambio en quién decide el ritmo del día.',
    question: '¿Qué parte de tu jornada la organiza una máquina que no es tuya?',
    units: [
      {
        id: 'tiempo-de-tarea',
        title: 'Antes de la fábrica: el tiempo como tarea',
        paragraphs: [
          'Durante siglos, el trabajo agrícola y artesanal se organizó por tareas y por luz: ordeñar, sembrar, terminar una pieza, volver antes de que oscurezca. El reloj existía, pero no gobernaba la jornada. Ese régimen tenía sus propias brutalidades —hambrunas, dependencia del clima, servidumbre—, pero no separaba de forma radical el tiempo de vivir del tiempo de producir.',
          'La fábrica introdujo otra cosa: un lugar único, un horario abstracto y una supervisión continua. No fue solo una innovación técnica; fue una tecnología social. Los primeros informes de fábricas están llenos de conflictos por minutos, campanas y multas. La disciplina no emergió de las máquinas: emergió de la necesidad de sincronizar a muchas personas con un capital caro que no podía estar ocioso.',
        ],
        idea: 'El reloj de la fábrica no mide el tiempo: mide la propiedad de tu atención.',
        aside: 'E. P. Thompson mostró que el «tiempo del reloj» tuvo que imponerse contra resistencia, no que fuera una consecuencia natural del progreso.',
        source: { label: 'E. P. Thompson, «Time, Work-Discipline and Industrial Capitalism» (1967)' },
      },
      {
        id: 'carbon-hierro-energia',
        title: 'Carbón, hierro y la trampa de la energía',
        paragraphs: [
          'La pregunta clásica es por qué la industrialización empezó en Inglaterra y no en China o en los Países Bajos, que tenían mercados y ciencia comparables. Una respuesta influyente es la de los salarios altos y la energía barata: en Inglaterra el trabajo era caro y el carbón estaba cerca y accesible. Sustituir manos por máquinas tenía sentido económico antes de tener sentido romántico.',
          'El carbón importa por una razón física: por primera vez la humanidad accedió a un flujo de energía que no venía del sol del año en curso ni de músculos. Eso permitió un crecimiento que ya no dependía solo de la tierra. La contabilidad de ese salto tiene dos columnas: una de productividad sin precedentes y otra de emisiones que tardarían dos siglos en llegar a la atmósfera.',
        ],
        idea: 'La industrialización fue, antes que una ideología, una ecuación de energía y salarios.',
        aside: 'Robert Allen llama a esto la «revolución de los salarios altos»: la técnica se adoptó porque la mano de obra era cara, no porque fuera inevitable.',
        source: { label: 'Robert C. Allen, The British Industrial Revolution in Global Perspective (2009)' },
      },
      {
        id: 'fabrica-como-tecnologia-social',
        title: 'La fábrica como tecnología social',
        paragraphs: [
          'La división del trabajo convirtió a un artesano que hacía un objeto completo en un operario que hacía una parte. Adam Smith lo celebró por la productividad; Marx lo criticó por la alienación. Ambos describían el mismo hecho: el conocimiento del proceso se mudó del trabajador a la organización. Cuando el conocimiento se va, el trabajador se vuelve reemplazable, y eso cambia el poder de negociación.',
          'Los luditas son el mejor ejemplo de cómo se malinterpreta esta historia. No eran enemigos de la tecnología en abstracto: eran trabajadores especializados defendiendo un modelo de oficio y un salario que las máquinas y la fábrica estaban destruyendo. Su movimiento no fracasó por irracional: fracasó porque el capital y el Estado tenían más fuerza. La lección no es «oponerse al progreso es inútil», sino que la adopción tecnológica siempre redistribuye poder, y esa redistribución es una decisión política.',
        ],
        idea: 'Toda tecnología de producción es también una tecnología de poder.',
        aside: 'La palabra «ludita» se usa hoy como insulto, pero el movimiento tenía demanda concreta: negociación colectiva y salarios mínimos.',
        source: { label: 'Eric Hobsbawm, «The Machine Breakers» (1952); David Noble, Forces of Production (1984)' },
      },
      {
        id: 'dos-siglos-despues',
        title: 'Dos siglos después',
        paragraphs: [
          'Durante milenios el ingreso por persona creció a un ritmo casi imperceptible. Después de 1800 se dispara. Esa es la gran discontinuidad que llamamos modernidad: más gente viviendo más años, con más cosas, y con una huella que hasta entonces era limitada por la energía disponible. La desigualdad también cambió de forma: se ensanchó dentro de los países industriales y luego, en algunas fases, se redujo por guerras, sindicatos y políticas redistributivas.',
          'Pensar la Revolución Industrial como un logro sin costos o como una catástrofe sin beneficios son dos formas de no pensarla. Lo que ocurrió fue una transformación de régimen: en qué se trabaja, quién decide, cuánto dura, quién se queda afuera. Esa gramática se repite cada vez que una tecnología cambia la unidad de producción. La pregunta útil no es si el cambio es bueno, sino quién captura el excedente y quién absorbe el costo de transición.',
        ],
        idea: 'El progreso no distribuye solo: alguien decide cómo se reparte, aunque no se siente a decidirlo.',
        aside: 'La curva del ingreso per cápita no fue una rampa: fue un codo. Los economistas siguen discutiendo qué variables lo produjeron y en qué orden.',
        source: { label: 'Angus Deaton, The Great Escape (2013); Thomas Piketty, El capital en el siglo XXI (2013)' },
      },
    ],
    exercises: [
      {
        id: 'tu-jornada',
        kind: 'escrito',
        title: 'Tu jornada bajo la campana',
        prompt:
          'Mapea un día laboral o de estudio tuyo. Marca cada bloque según quién lo impone: tu cuerpo, un horario ajeno, una herramienta, una reunión, un algoritmo. Luego identifica el momento en que tu día dejó de ser tuyo.',
        minWords: 180,
        scaffold: [
          '¿Qué bloques existen porque algo debe estar disponible a cierta hora?',
          '¿Qué herramientas dictan el ritmo (notificaciones, turnos, entregas)?',
          '¿Quién captura el beneficio de esa sincronización?',
        ],
        criteria: [
          'Distingue restricciones físicas, institucionales y técnicas.',
          'Nombra al menos un actor que se beneficia del ritmo actual.',
          'Identifica un cambio posible y su costo.',
        ],
      },
      {
        id: 'luditas-con-cuidado',
        kind: 'comparacion',
        title: 'Los luditas, con cuidado',
        prompt:
          'Reconstruye el argumento de los luditas como si fueras su abogado. Después compara ese argumento con la ansiedad actual por la automatización: ¿qué se repite y qué es distinto?',
        minWords: 200,
        scaffold: [
          '¿Qué defendían exactamente y qué pedían?',
          '¿Quién ganaba con el cambio y quién lo pagaba?',
          '¿Qué tenían a favor y en contra que hoy no exista?',
        ],
        criteria: [
          'No reduce el movimiento a «miedo a las máquinas».',
          'Compara condiciones materiales, no solo emociones.',
          'Señala una diferencia estructural con el presente.',
        ],
      },
      {
        id: 'disena-transicion',
        kind: 'practica',
        title: 'Diseña una transición',
        prompt:
          'Elige una tecnología actual que está desplazando trabajo (automatización, IA generativa, plataformas). Diseña un mecanismo de transición: quién paga, durante cuánto tiempo, con qué condición de salida. No propongas «capacitación» sin decir quién la financia ni qué pasa si no funciona.',
        minWords: 200,
        scaffold: [
          '¿Quién captura la ganancia de productividad?',
          '¿Qué costo se transfiere hoy al trabajador?',
          '¿Qué mecanismo lo haría explícito y negociable?',
        ],
        criteria: [
          'Identifica una fuente concreta de financiamiento.',
          'Define un criterio de éxito y un criterio de abandono.',
          'Reconoce al menos un efecto secundario no deseado.',
        ],
      },
    ],
    links: [
      { node: 'imprenta', why: 'La imprenta fue la primera tecnología que industrializó la circulación de ideas.' },
      { node: 'redes', why: 'La fábrica es una red con un nodo que concentra la información del proceso.' },
      { node: 'atencion-economia', why: 'La misma lógica de captura de excedente se aplica hoy a la atención.' },
    ],
  },
  {
    id: 'imprenta',
    title: 'La imprenta y el error',
    theme: 'historia',
    subtheme: 'ideas',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La imprenta no multiplicó libros: multiplicó errores a una velocidad nueva, y con ellos la necesidad de corregirlos.',
    claim: 'La imprenta hizo algo más difícil que publicar: hizo posible comparar dos versiones de la misma verdad.',
    question: '¿Qué cambió en el mundo cuando una idea pudo tener erratas?',
    units: [
      {
        id: 'copiar-era-interpretar',
        title: 'Antes: copiar era interpretar',
        paragraphs: [
          'En un scriptorium, cada copia era una interpretación: el copista podía saltarse una línea, corregir lo que le parecía un error o cambiar una palabra por otra. Los textos clásicos llegaron a la modernidad con capas de esas intervenciones. No había dos ejemplares idénticos, y eso no era solo un problema técnico: era una forma de autoridad. El texto vivía en la comunidad que lo copiaba y lo anotaba.',
          'La imprenta de tipos móviles invirtió la economía: el costo de la primera copia era altísimo y el de las siguientes, bajísimo. Eso hizo rentable producir muchos ejemplares idénticos, y esa identidad creó algo nuevo: la posibilidad de comparar. Si dos libros dicen cosas distintas, uno de los dos se equivocó, y el error se puede rastrear. La erratura se volvió un género literario.',
        ],
        idea: 'La reproducibilidad no es un detalle técnico: es la condición para que exista el error detectable.',
        aside: 'Los primeros impresores publicaban listas de erratas al final del libro. Corregir se volvió una práctica pública, casi una cortesía editorial.',
        source: { label: 'Elizabeth Eisenstein, The Printing Press as an Agent of Change (1979)' },
      },
      {
        id: 'republica-de-las-letras',
        title: 'La república de las letras',
        paragraphs: [
          'Con libros idénticos y baratos aparecieron dos instituciones que sostienen la ciencia moderna: la correspondencia sistemática y la revista. Las cartas permitían comparar resultados entre personas que nunca se veían; las revistas, fechar y archivar la prioridad de un hallazgo. No fue casualidad que las primeras revistas científicas nacieran en 1665, dos siglos después de Gutenberg: la imprenta había creado el sustrato, pero las instituciones tardaron en aprender a usarlo.',
          'La lección se repite en cada salto de infraestructura informativa. La imprenta no produjo la Ilustración automáticamente: produjo un exceso de textos que exigió nuevas prácticas de verificación, indexación y crítica. Internet hizo algo parecido. El problema nunca fue la escasez de información, sino la escasez de procedimientos para distinguir la versión corregida de la que todavía arrastra la errata.',
        ],
        idea: 'Las tecnologías de publicación no mejoran el conocimiento: crean el problema que luego hay que resolver.',
        source: { label: 'Philosophical Transactions of the Royal Society (1665); Adrian Johns, The Nature of the Book (1998)' },
      },
    ],
    exercises: [
      {
        id: 'errata-de-una-idea',
        kind: 'escrito',
        title: 'La errata de una idea',
        prompt:
          'Elige una idea que hayas aprendido de un libro, un video o un artículo. Busca una versión que la contradiga o que la matice. Escribe la «errata»: qué corregirías y con qué evidencia.',
        minWords: 180,
        scaffold: [
          '¿Cuál era la versión que tenías y de dónde venía?',
          '¿Qué fuente la contradice y por qué debería importarte?',
          '¿Cambia tu conducta o solo tu vocabulario?',
        ],
        criteria: [
          'Cita el origen de tu versión original.',
          'La corrección es específica, no un «depende».',
          'Indica qué práctica cambiaría si la corrección es cierta.',
        ],
      },
      {
        id: 'cadena-de-copia',
        kind: 'conexion',
        title: 'La cadena de copia',
        prompt:
          'Rastrea cómo llegó a ti un dato que repites con frecuencia. Identifica autor, medio, intermediarios y la versión que circula hoy. ¿En qué eslabón se pierde la incertidumbre original?',
        minWords: 150,
        scaffold: [
          '¿Quién lo midió o lo observó por primera vez?',
          '¿Qué se añadió o se quitó en cada repetición?',
          '¿La versión popular es más segura o más interesante que la original?',
        ],
        criteria: [
          'Identifica al menos tres eslabones distintos.',
          'Señala una pérdida concreta de matiz.',
          'Distingue dato, interpretación y titular.',
        ],
      },
    ],
    links: [
      { node: 'conocimiento-testimonio', why: 'La imprenta industrializó el testimonio y con ello la necesidad de evaluarlo.' },
      { node: 'revolucion-industrial', why: 'Comparar la difusión de ideas con la de mercancías revela la misma lógica de escala.' },
    ],
  },
  {
    id: 'roma-sistema',
    title: 'Roma como sistema',
    theme: 'historia',
    subtheme: 'imperios',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Roma no fue una escultura: fue una máquina de administrar la diferencia, y funcionó mientras pudo pagar sus costos.',
    claim: 'Un imperio no se sostiene por la fuerza: se sostiene porque logra que la fuerza sea la última opción.',
    question: '¿Qué estás sosteniendo con más fuerza de la que hace falta?',
    units: [
      {
        id: 'ciudadania-escalera',
        title: 'La ciudadanía como escalera',
        paragraphs: [
          'Roma no gobernaba provincias con funcionarios en cada aldea. Gobernaba con élites locales que obtenían algo a cambio: protección, derecho, acceso a mercados y, sobre todo, una escalera hacia la ciudadanía. Los aliados italianos aportaban tropas y recibían derechos parciales; las ciudades provinciales conservaban sus instituciones y pagaban impuestos. Era un sistema de incentivos, no solo de legiones.',
          'La escalera tenía un costo político: cuando la escalera dejó de subir, hubo guerra. La Guerra Social (91-88 a. C.) es el ejemplo: los aliados se rebelaron no contra Roma, sino por la ciudadanía que Roma no terminaba de conceder. Dos siglos más tarde, el Edicto de Caracalla (212 d. C.) universalizó la ciudadanía, en buena medida por razones fiscales. Una institución que nació como privilegio terminó siendo una categoría administrativa.',
        ],
        idea: 'Los imperios duraderos convierten la obediencia en interés propio.',
        aside: 'La palabra «provincia» designaba una tarea asignada a un magistrado, no un territorio. El lenguaje administrativo siempre revela la lógica del poder.',
        source: { label: 'Mary Beard, SPQR (2015); Adrian Goldsworthy, Pax Romana (2016)' },
      },
      {
        id: 'logistica-derecho',
        title: 'Logística, caminos y derecho',
        paragraphs: [
          'El Imperio romano fue, antes que nada, una empresa logística: caminos, puertos, graneros y una moneda que circulaba a gran distancia. Sostener un ejército en la frontera exigía mover grano desde Egipto hasta el Rin, y eso solo funciona si hay instituciones que reduzcan la fricción: contratos, pesos estándar, derecho predecible. La famosa «paz romana» fue también una infraestructura de previsibilidad para el comercio.',
          'Cuando esa infraestructura se encareció, el sistema se transformó. La crisis del siglo III trajo inflación, presión fiscal y fragmentación política; Diocleciano intentó congelar precios y reorganizar la administración; Constantino movió el centro de gravedad hacia el este. La «caída» de Occidente en 476 fue menos un colapso que una transferencia de soberanía hacia estructuras locales. Los sistemas grandes no se rompen de golpe: se vuelven caros y luego se descentralizan.',
        ],
        idea: 'La escala se paga con fricción: cuando la fricción supera el excedente, el sistema se divide.',
        aside: 'La inflación del siglo III no fue solo monetaria: fue el síntoma de un imperio que ya no podía financiar su propia defensa con la estructura fiscal que tenía.',
        source: { label: 'Peter Heather, The Fall of the Roman Empire (2005); Kyle Harper, The Fate of Rome (2017)' },
      },
    ],
    exercises: [
      {
        id: 'disena-un-imperio',
        kind: 'escrito',
        title: 'Diseña un imperio',
        prompt:
          'Elige una organización actual que opere a gran escala (una empresa, una plataforma, una universidad, un Estado). Describe qué ofrece, qué exige y qué mecanismo usa para que sus partes quieran seguir perteneciendo.',
        minWords: 180,
        scaffold: [
          '¿Qué recibe una parte que se integra?',
          '¿Qué puede hacer si quiere salir?',
          '¿Qué costo crece más rápido que el beneficio?',
        ],
        criteria: [
          'Identifica el mecanismo de lealtad, no solo el de coerción.',
          'Nombra un costo de escala concreto.',
          'Predice qué parte se separaría primero y por qué.',
        ],
      },
      {
        id: 'fronteras',
        kind: 'comparacion',
        title: 'Dos fronteras',
        prompt:
          'Compara dos estrategias de frontera en cualquier época: muro, integración, vasallaje, zona de comercio. ¿Qué defiende cada una, qué intercambia y qué tipo de conflicto produce?',
        minWords: 150,
        scaffold: [
          '¿Qué se quiere detener y qué se quiere dejar pasar?',
          '¿Quién vive en la frontera y qué gana?',
          '¿Qué problema se resuelve hoy y cuál se hereda?',
        ],
        criteria: [
          'Distingue defensa, intercambio y control.',
          'Señala un efecto de segunda ronda.',
          'No idealiza ninguna de las dos estrategias.',
        ],
      },
    ],
    links: [
      { node: 'redes', why: 'Un imperio es una topología: la forma en que los centros alcanzan la periferia.' },
      { node: 'estrato', why: 'La arqueología corrige la historia escrita por los vencedores.' },
      { node: 'argumentar', why: 'La justificación del poder es un argumento; analizarla es desmontarla.' },
    ],
  },
  {
    id: 'estrato',
    title: 'Leer un estrato',
    theme: 'historia',
    subtheme: 'arqueologia',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Un yacimiento no es un tesoro: es una secuencia de decisiones y accidentes, ordenada en el tiempo.',
    claim: 'Lo que una sociedad tira dice más de ella que lo que dedica a sus monumentos.',
    question: '¿Qué diría de ti la basura de tu cocina?',
    units: [
      {
        id: 'estratigrafia',
        title: 'La estratigrafía no es una escalera',
        paragraphs: [
          'El principio básico es simple: en una secuencia no alterada, lo más profundo es más antiguo. Pero «no alterada» es la excepción. Animales, raíces, obras y saqueos mezclan capas. Por eso la arqueología moderna no excava por niveles de profundidad arbitrarios, sino por unidades estratigráficas: reconoce superficies, rellenos, cortes y derrumbes, y registra la relación entre ellos. La pregunta no es «¿cuánto mide?», sino «¿qué vino antes de qué?».',
          'El contexto es lo que da sentido al objeto. Una vasija entera en el centro de una habitación puede ser un ritual de abandono; la misma vasija en un basurero, un desecho; partida junto a un muro, un derrumbe. Sin contexto, un objeto es solo una curiosidad de museo. Con contexto, es un argumento sobre cómo vivía alguien. Excavar sin registrar es destruir el argumento para quedarse con la curiosidad.',
        ],
        idea: 'En arqueología, el objeto sin contexto vale menos que el contexto sin objeto.',
        aside: 'La «ley de asociación»: los objetos que aparecen juntos en un mismo depósito cerrado probablemente se usaron juntos. Casi todo lo demás es interpretación.',
        source: { label: 'Edward Harris, Principles of Archaeological Stratigraphy (1979)' },
      },
      {
        id: 'basurero-fuente',
        title: 'El basurero como fuente',
        paragraphs: [
          'La mayoría de lo que sabemos de la vida cotidiana antigua viene de basureros: semillas, huesos, fragmentos de cerámica, monedas perdidas. Los monumentos dicen lo que una élite quería decir; los desechos dicen lo que la gente hacía. Esa asimetría tiene un sesgo propio: lo que se conserva es lo que resistió el tiempo. La madera, el textil y la cestería desaparecen casi siempre; el metal y la piedra sobreviven. La imagen que reconstruimos está inclinada hacia lo duradero.',
          'Michael Schiffer llamó «procesos de formación» a todo lo que ocurre entre el uso de un objeto y su hallazgo: descarte, reutilización, saqueo, erosión. Un yacimiento es el resultado de esos procesos, no una fotografía del pasado. La buena interpretación no consiste en eliminar el sesgo —es imposible—, sino en nombrarlo y preguntar qué parte de la historia que contamos podría ser un efecto de la preservación.',
        ],
        idea: 'No reconstruyes el pasado: reconstruyes lo que el pasado dejó de sí mismo.',
        aside: 'Los «middens» (basurales) son yacimientos de primera categoría. La arqueología moderna prefiere la basura cotidiana a las tumbas espectaculares.',
        source: { label: 'Michael B. Schiffer, Formation Processes of the Archaeological Record (1987)' },
      },
    ],
    exercises: [
      {
        id: 'excava-tu-casa',
        kind: 'practica',
        title: 'Excava tu casa',
        prompt:
          'Elige un cajón, una mochila o la basura de un día. Inventaría los objetos, agrúpalos por tipo y «fecha» cada grupo. Escribe qué inferiría alguien que no te conoce y qué se equivocaría.',
        minWords: 180,
        scaffold: [
          '¿Qué objetos aparecen juntos y por qué?',
          '¿Qué se conservaría de esto dentro de dos mil años?',
          '¿Qué historia falsa se podría construir con lo que sobrevive?',
        ],
        criteria: [
          'Produce una tipología (agrupa por función o material).',
          'Identifica al menos un objeto que llevaría a una conclusión errónea.',
          'Distingue lo que se usó de lo que se descartó.',
        ],
      },
      {
        id: 'sesgo-preservacion',
        kind: 'hipotesis',
        title: 'Sesgo de preservación',
        prompt:
          'Imagina que tu habitación se sella hoy y se excava en el año 4000. Escribe el informe arqueológico: qué se conserva, qué desaparece, qué conclusión se sacaría sobre tu vida y cuál sería el error.',
        minWords: 150,
        scaffold: [
          '¿Qué materiales son duraderos?',
          '¿Qué práctica cotidiana no deja rastro?',
          '¿Qué objeto sería sobreinterpretado?',
        ],
        criteria: [
          'Nombra al menos tres materiales con distinta preservación.',
          'Explica un mecanismo de formación del registro.',
          'Señala un error probable del futuro arqueólogo.',
        ],
      },
    ],
    links: [
      { node: 'imprenta', why: 'La arqueología y la imprenta comparten el problema de la copia deformada.' },
      { node: 'roma-sistema', why: 'Roma dejó más monumentos que basura registrada: la arqueología corrige ese desbalance.' },
    ],
  },
]
