import type { BrainNode } from '../types'

export const psicologia: BrainNode[] = [
  {
    id: 'atencion-economia',
    title: 'La economía de la atención',
    theme: 'psicologia',
    subtheme: 'atencion',
    minutes: 22,
    tier: 'leccion',
    thesis: 'Tu atención no es un recurso personal que administras: es el territorio donde otros compiten.',
    claim: 'El feed no te roba el tiempo: te lo cambia por una sensación de progreso.',
    question: '¿Quién decide qué miras durante tus siguientes cinco minutos?',
    units: [
      {
        id: 'atencion-limitada',
        title: 'Un recurso limitado y no renovable',
        paragraphs: [
          'La atención selectiva funciona como un cuello de botella: el mundo produce muchísima información y tu sistema nervioso solo puede procesar una fracción. Esa fracción no es un canal pasivo: es una selección activa, con costo. El experimento del gorila invisible muestra que puedes estar mirando algo y no verlo. La ceguera por falta de atención no es un defecto raro: es el modo normal de operar del sistema.',
          'Cambiar de tarea también cuesta. Cada cambio deja un «residuo de atención»: parte de tu mente sigue en la tarea anterior. Por eso tres tareas interrumpidas pueden ocupar más que una tarea larga. Y por eso el tiempo fragmentado no se suma: se degrada. Cuando el día se llena de interrupciones pequeñas, no tienes doce bloques de diez minutos; tienes doce arranques que pagan el mismo costo de entrada.',
        ],
        idea: 'La atención fragmentada no es atención repartida: es atención pagada varias veces.',
        aside: 'El «efecto de cambio de tarea» se mide en segundos, pero se acumula. Un estudio clásico encontró que los trabajadores tardaban unos 23 minutos en volver a la tarea tras una interrupción.',
        source: { label: 'Daniel Simons & Christopher Chabris, «Gorillas in Our Midst» (1999); Gloria Mark et al. (2008)' },
      },
      {
        id: 'mercado-de-la-atencion',
        title: 'El mercado de la atención',
        paragraphs: [
          'Cuando un servicio es gratuito, el producto suele ser la atención. Los feeds se optimizan para métricas de permanencia y respuesta, no para tu aprendizaje ni tu bienestar. Eso no requiere un plan malévolo: basta con medir una cosa y no la otra. El resultado es un sistema que aprende qué te retiene y te lo sirve en cantidades crecientes. La novedad, la indignación y la comparación social son particularmente eficaces porque activan recompensas variables.',
          'La recompensa variable es el mecanismo de las máquinas tragamonedas: no saber si vendrá algo bueno es más adictivo que saberlo. El scroll infinito explota la misma lógica: siempre hay una tarjeta más, y nunca hay un punto natural para parar. El feed no necesita convencerte de quedarte: necesita que detenerte cueste una decisión. Y las decisiones cansan. La profundidad, en cambio, exige lo contrario: un límite, un cierre y una razón para volver.',
        ],
        idea: 'No compites contra tu fuerza de voluntad: compites contra un sistema que se optimiza mientras duermes.',
        aside: 'La «vara variable» de Skinner: reforzar de forma impredecible produce conducta más persistente que reforzar siempre.',
        source: { label: 'B. F. Skinner, Schedules of Reinforcement (1957); Nir Eyal, Hooked (2014); Tim Wu, The Attention Merchants (2016)' },
      },
      {
        id: 'defender-la-atencion',
        title: 'Defender la atención',
        paragraphs: [
          'Las estrategias individuales funcionan cuando son estructurales, no heroicas. No sirve proponerse «usar menos el teléfono»; sirve cambiar el entorno para que la decisión de usarlo cueste más y la de trabajar cueste menos. Dejar el teléfono en otra habitación, desactivar notificaciones no humanas, definir un único lugar de trabajo, cerrar pestañas: son fricciones pequeñas que reducen el número de decisiones. La fuerza de voluntad es un recurso escaso; el entorno es un recurso renovable.',
          'También funciona la precompromiso: decidir antes, cuando estás tranquilo, lo que harás después, cuando estés cansado. Y el cierre explícito: terminar una sesión con una nota de dónde quedaste, para que el próximo arranque no cueste reconstruir el contexto. La atención no se recupera con un fin de semana de silencio: se cultiva con repetición y con límites que no dependen de tener un buen día.',
        ],
        idea: 'No dependas de tu fuerza de voluntad: diseña un entorno donde lo correcto sea lo más fácil.',
        aside: 'La multitarea no es paralelismo: es alternancia rápida con costo. Salvo tareas muy automatizadas, el rendimiento cae.',
        source: { label: 'Cal Newport, Deep Work (2016); Angela Duckworth, Grit (2016); James Clear, Atomic Habits (2018)' },
      },
      {
        id: 'profundidad-como-practica',
        title: 'La profundidad como práctica',
        paragraphs: [
          'La concentración sostenida es una habilidad entrenable, y como toda habilidad mejora con práctica y empeora con la ausencia. Si pasas años saltando cada pocos segundos, el umbral para tolerar el aburrimiento baja. La buena noticia es que también sube. Empezar con bloques de veinte minutos sin interrupciones parece trivial hasta que se intenta; a las dos semanas, cuarenta minutos dejan de ser una hazaña.',
          'La profundidad tiene un enemigo silencioso: la sensación de productividad. Leer diez titulares se siente como informarse; escribir una frase propia se siente como no avanzar. Pero el conocimiento se construye en el esfuerzo de recuperar, conectar y producir, no en el reconocimiento de información. Por eso esta app mide lo que escribes, no lo que deslizas. La atención profunda no es un estado místico: es tiempo sin interrupción dedicado a una sola cosa difícil.',
        ],
        idea: 'La profundidad se nota en lo que puedes explicar mañana, no en lo que reconociste hoy.',
        aside: 'El aburrimiento tolerado es una señal de que el sistema predice poco: es el estado donde el aprendizaje ocurre, no una falla que haya que corregir con estímulo.',
        source: { label: 'Mihaly Csikszentmihalyi, Flow (1990); Anders Ericsson, Peak (2016)' },
      },
    ],
    exercises: [
      {
        id: 'auditoria-atencion',
        kind: 'practica',
        title: 'Auditoría de atención',
        prompt:
          'Durante tres días, registra en bloques de 30 minutos qué hiciste y si fue intencional o reactivo. Al final, clasifica: tiempo profundo, tiempo superficial intencional, tiempo reactivo. Escribe el número y lo que te sorprendió.',
        minWords: 250,
        scaffold: [
          '¿Qué interrumpió más veces y por qué?',
          '¿Qué bloques fueron realmente elegidos por ti?',
          '¿Qué cambiaría si movieras una sola cosa del entorno?',
        ],
        criteria: [
          'Hay datos de al menos tres días, no impresiones.',
          'Distingue intención de reacción.',
          'Propone un cambio estructural medible.',
        ],
      },
      {
        id: 'disena-friccion',
        kind: 'escrito',
        title: 'Diseña tu fricción',
        prompt:
          'Elige un bucle de atención que te capture (scroll, notificaciones, series, noticias). Diseña tres fricciones concretas: una física, una digital y una social. Predice qué va a pasar la primera semana y qué harás si falla.',
        minWords: 180,
        scaffold: [
          '¿Qué dispara el bucle y qué lo cierra?',
          '¿Dónde puedes insertar una pausa de diez segundos?',
          '¿Quién puede ayudarte a sostener el cambio?',
        ],
        criteria: [
          'Cada fricción actúa sobre un momento distinto del bucle.',
          'La predicción incluye una recaída probable.',
          'El plan no depende solo de la voluntad.',
        ],
      },
      {
        id: 'defensa-del-feed',
        kind: 'hipotesis',
        title: 'La defensa del feed',
        prompt:
          'Escribe la mejor defensa posible de la economía de la atención: por qué podría ser buena para el aprendizaje y la creatividad. Luego escribe tu contraargumento, señalando qué parte de la defensa no se sostiene.',
        minWords: 200,
        scaffold: [
          '¿Qué beneficios reales produce la abundancia de estímulo?',
          '¿Para quién funciona y para quién no?',
          '¿Qué se pierde que la defensa no menciona?',
        ],
        criteria: [
          'La defensa es fuerte, no una caricatura.',
          'El contraargumento identifica una premisa falsa o un costo omitido.',
          'No moraliza: argumenta.',
        ],
      },
    ],
    links: [
      { node: 'practica-recuperacion', why: 'Sin atención sostenida no hay codificación profunda ni recuperación.' },
      { node: 'redes', why: 'La atención viaja por una topología diseñada para maximizar alcance.' },
      { node: 'memoria-reconsolidacion', why: 'Lo que atiendes es lo que recuerdas, y lo que recuerdas es lo que vuelves a atender.' },
    ],
  },
  {
    id: 'memoria-reconsolidacion',
    title: 'Recordar es editar',
    theme: 'psicologia',
    subtheme: 'memoria',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Recordar no es reproducir un archivo: es reescribirlo cada vez que lo abres.',
    claim: 'Recuerdas la última vez que recordaste, no lo que pasó.',
    question: '¿Qué recuerdo tuyo está más gastado de tanto contarlo?',
    units: [
      {
        id: 'codificar-consolidar-recuperar',
        title: 'Codificar, consolidar, recuperar',
        paragraphs: [
          'La memoria tiene al menos tres momentos. Codificar es transformar una experiencia en una huella; consolidar es estabilizarla, y ocurre en buena parte mientras duermes; recuperar es traerla de vuelta. Cada momento puede fallar de forma distinta: no atender impide codificar, la falta de sueño impide consolidar, y una clave equivocada impide recuperar. Cuando alguien dice «tengo mala memoria», conviene preguntar en cuál de los tres momentos está el problema.',
          'La recuperación no es una lectura: es una reconstrucción activa. Elizabeth Loftus mostró que la forma de preguntar puede cambiar el recuerdo de un testigo. La información posterior se integra y modifica la huella original, sin que la persona note la edición. La confianza en el recuerdo no garantiza su precisión: los recuerdos vívidos pueden ser los más editados, porque se han contado muchas veces.',
        ],
        idea: 'La confianza en un recuerdo mide cuántas veces lo contaste, no cuánto se parece a lo que pasó.',
        aside: 'El «efecto de desinformación»: una palabra distinta en una pregunta puede alterar la velocidad estimada de un coche o la presencia de un vidrio roto.',
        source: { label: 'Elizabeth Loftus & John Palmer, «Reconstruction of Automobile Destruction» (1974)' },
      },
      {
        id: 'reconsolidacion',
        title: 'La huella que se reescribe',
        paragraphs: [
          'Durante años se creyó que un recuerdo consolidado quedaba fijo. Los experimentos de reconsolidación sugieren lo contrario: al evocarlo, el recuerdo se vuelve temporalmente inestable y necesita estabilizarse de nuevo, con posibilidad de modificarse. Esa plasticidad tiene un lado terapéutico —se puede actualizar el miedo asociado a un recuerdo— y un lado inquietante: no hay una copia original a la que volver.',
          'Hay consecuencias prácticas. Cada vez que cuentas una historia, la versionas y luego recuerdas la versión. Si quieres conservar un recuerdo con precisión, escríbelo pronto, antes de que la narración lo pula. Si quieres reducir el peso emocional de un recuerdo, evócalo en un contexto seguro y nuevo, sin reforzar la respuesta antigua. No borras el pasado: cambias la relación que tu cerebro tiene con él.',
        ],
        idea: 'La memoria no es un archivo: es una práctica que se actualiza cada vez que se usa.',
        aside: 'Los «recuerdos flash» (dónde estabas cuando ocurrió algo enorme) se sienten muy vívidos, pero su precisión decae con el tiempo como la de cualquier otro recuerdo.',
        source: { label: 'Karim Nader et al., «Fear memories require protein synthesis in the amygdala for reconsolidation» (2000)' },
      },
    ],
    exercises: [
      {
        id: 'recuerdo-editado',
        kind: 'escrito',
        title: 'El recuerdo editado',
        prompt:
          'Elige un recuerdo que compartas con otra persona. Escríbelo antes de hablarlo con ella. Después compara las versiones y anota las diferencias. ¿Cuál es más probable que sea una edición posterior?',
        minWords: 150,
        scaffold: [
          '¿Qué detalles recuerdas con seguridad y cuáles infieres?',
          '¿Qué parte de la escena viene de fotos o relatos?',
          '¿Qué cambiarías en tu versión al saber la otra?',
        ],
        criteria: [
          'Escribes tu versión antes de contrastarla.',
          'Distingue recuerdo directo de reconstrucción.',
          'Identifica al menos una fuente probable de edición.',
        ],
      },
      {
        id: 'diario-de-una-semana',
        kind: 'practica',
        title: 'Diario y recuperación',
        prompt:
          'Durante una semana, escribe tres líneas al final del día. Al séptimo día, intenta recordar los seis días anteriores sin leer. Escribe lo que recordaste, luego compara con el diario y analiza los patrones de tu memoria.',
        minWords: 150,
        scaffold: [
          '¿Qué días recordaste mejor y por qué?',
          '¿Qué tipo de detalle se perdió primero?',
          '¿Qué inventó tu memoria para rellenar huecos?',
        ],
        criteria: [
          'La recuperación se hace antes de releer.',
          'Se comparan al menos cuatro días.',
          'Se identifica un patrón, no solo un resultado.',
        ],
      },
    ],
    links: [
      { node: 'identidad-personal', why: 'Si la memoria se edita, la identidad narrativa también se edita.' },
      { node: 'atencion-economia', why: 'La atención determina qué llega a codificarse.' },
      { node: 'practica-recuperacion', why: 'Recuperar es a la vez medir y modificar la memoria.' },
    ],
  },
  {
    id: 'emocion-razon',
    title: 'La emoción es información',
    theme: 'psicologia',
    subtheme: 'emocion',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La emoción no es lo contrario de la razón: es el sistema que decide qué merece ser razonado.',
    claim: 'Las decisiones «sin emoción» no son más racionales: son incompletas.',
    question: '¿Qué decisión importante estás evitando por una emoción que no has nombrado?',
    units: [
      {
        id: 'emocion-como-informacion',
        title: 'Emoción como información y como acción',
        paragraphs: [
          'La emoción no llega después del pensamiento: lo orienta. Sentir miedo prepara el cuerpo para huir y también hace que percibas amenazas con más facilidad. Sentir asco reduce el contacto con lo contaminado. La teoría de la evaluación (appraisal) sostiene que una emoción depende de cómo interpretas una situación en relación con tus metas: no es solo un estímulo y una respuesta, es una evaluación rápida de lo que eso significa para ti.',
          'Antonio Damasio estudió pacientes con daño en regiones implicadas en la emoción y encontró algo incómodo: no tomaban decisiones irracionales por exceso de emoción, sino decisiones empobrecidas por falta de ella. Sin marcadores afectivos, cada alternativa se vuelve equivalente y la deliberación no termina. La emoción funciona como un resumen de experiencia: no siempre tiene razón, pero siempre tiene información. Ignorarla no te vuelve objetivo; te vuelve ciego a una parte del problema.',
        ],
        idea: 'La emoción no decide por ti: te dice qué está en juego.',
        aside: 'La alexitimia es la dificultad para identificar y describir emociones propias. No es frialdad: es falta de vocabulario y de señal.',
        source: { label: 'Antonio Damasio, Descartes’ Error (1994); Lisa Feldman Barrett, How Emotions Are Made (2017)' },
      },
      {
        id: 'regular-sin-reprimir',
        title: 'Regular sin reprimir',
        paragraphs: [
          'No todas las formas de manejar una emoción son equivalentes. La supresión —no mostrar lo que sientes— reduce la expresión, pero no la activación fisiológica y suele empeorar la memoria y el vínculo. La reevaluación —cambiar la interpretación de la situación— reduce la respuesta emocional y tiene mejores consecuencias a largo plazo. Poner nombre a la emoción también ayuda: el etiquetado afectivo reduce la intensidad y permite elegir una acción en lugar de reaccionar.',
          'La granularidad emocional importa. «Estoy mal» es un diagnóstico pobre; «estoy decepcionado y también aliviado» permite entender qué hacer. Cuanto más preciso es el vocabulario, más específica es la información y más posibles las respuestas. Regular no es apagar: es distinguir entre la emoción, su causa y la acción que pide. A veces la acción correcta es obedecerla; a veces es esperar; a veces es cambiar la interpretación que la produjo.',
        ],
        idea: 'Nombrar con precisión es la forma más barata de regular.',
        aside: 'El «etiquetado afectivo» reduce la actividad de la amígdala. No es magia: es darle al sistema una representación más fina de lo que ocurre.',
        source: { label: 'James Gross, Handbook of Emotion Regulation (3.ª ed., 2023); Matthew Lieberman et al. (2007)' },
      },
    ],
    exercises: [
      {
        id: 'nombra-la-senal',
        kind: 'practica',
        title: 'Nombra la señal',
        prompt:
          'Durante tres días, registra cinco momentos emocionales. Para cada uno escribe: qué pasó, qué evaluación hiciste, qué emoción (con dos o tres palabras precisas), qué acción te pedía y qué hiciste. Al final, busca el patrón.',
        minWords: 180,
        scaffold: [
          '¿Qué estaba en juego para ti en ese momento?',
          '¿La emoción era proporcional a los hechos o a la interpretación?',
          '¿Qué alternativa tenías además de la reacción inmediata?',
        ],
        criteria: [
          'Cinco registros con evaluación y acción separadas.',
          'Usa vocabulario emocional específico, no genérico.',
          'Identifica un patrón entre los registros.',
        ],
      },
      {
        id: 'decision-sin-emocion',
        kind: 'escrito',
        title: 'La decisión sin emoción',
        prompt:
          'Analiza una decisión importante que hayas tomado. Enumera las emociones que influyeron y evalúa cuáles aportaron información válida y cuáles distorsionaron. ¿Qué habrías decidido sin ellas?',
        minWords: 180,
        scaffold: [
          '¿Qué temías perder y qué esperabas ganar?',
          '¿Qué emoción te hizo decidir rápido?',
          '¿Qué emoción habrías necesitado escuchar más?',
        ],
        criteria: [
          'Distingue emoción informativa de emoción distorsionadora.',
          'No reduce la decisión a «fue racional» o «fue emocional».',
          'Extrae una regla para la próxima decisión similar.',
        ],
      },
    ],
    links: [
      { node: 'atencion-economia', why: 'Los sistemas que capturan atención explotan la emoción como atajo.' },
      { node: 'identidad-personal', why: 'Tus decisiones emocionales son parte de lo que te hace ser quien eres.' },
      { node: 'argumentar', why: 'La emoción también argumenta: conviene reconstruir su premisa oculta.' },
    ],
  },
  {
    id: 'practica-recuperacion',
    title: 'Practicar la recuperación',
    theme: 'psicologia',
    subtheme: 'aprendizaje',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Aprender no es leer más: es recuperar, fallar, y corregir el modelo.',
    claim: 'Si nunca fallas al recordar, no estás estudiando: estás reconociendo.',
    question: '¿Cuándo probaste por última vez que sabes lo que crees saber?',
    units: [
      {
        id: 'recuperacion-y-espaciado',
        title: 'Recuperación y espaciado',
        paragraphs: [
          'El «efecto de prueba» es uno de los hallazgos más sólidos de la psicología del aprendizaje: recuperar información de la memoria la vuelve más duradera que releerla. Roediger y Karpicke mostraron que los estudiantes que se autoevaluaban retenían más a largo plazo que los que releían, aunque los que releían se sentían más seguros. Esa diferencia entre sensación de dominio y dominio real es la trampa central del estudio.',
          'El espaciado agrega otra capa: distribuir la práctica en el tiempo produce mejor retención que concentrarla. Y cuanto más difícil es la recuperación, más aprende el sistema (dificultad deseable). Eso no significa estudiar en condiciones imposibles: significa que una sesión donde todo sale fácil probablemente no esté cambiando tu memoria. El esfuerzo de recordar es el mecanismo, no un efecto secundario indeseable.',
        ],
        idea: 'La fluidez no es aprendizaje: la dificultad de recuperar es la que consolida.',
        aside: 'La «ilusión de competencia»: releer produce familiaridad, y la familiaridad se confunde con saber. Solo la recuperación sin pistas distingue una cosa de la otra.',
        source: { label: 'Henry Roediger & Jeffrey Karpicke, «Test-Enhanced Learning» (2006); Robert Bjork, «Desirable Difficulties» (1994)' },
      },
      {
        id: 'interleaving-elaboracion',
        title: 'Intercalar, elaborar, transferir',
        paragraphs: [
          'Practicar un solo tipo de problema en bloque produce una mejora rápida y una transferencia pobre. Intercalar tipos obliga a decidir qué estrategia usar, que es justo lo que necesitarás cuando el problema no venga etiquetado. La elaboración —explicar por qué un concepto se conecta con otro— también mejora la retención, porque crea más rutas de recuperación. Preguntarte «¿por qué?» y «¿cómo se relaciona con lo que ya sé?» hace el trabajo que el subrayado simula hacer.',
          'El objetivo final no es recordar la definición: es transferir a un contexto nuevo. Eso se entrena con problemas variados, con ejemplos límite y con la práctica de explicar en voz alta. Enseñar es una prueba de recuperación especialmente dura porque exige organizar, no solo recordar. Si no puedes explicarlo sin el material delante, todavía no lo sabes; lo estás reconociendo.',
        ],
        idea: 'Saber es poder reconstruirlo sin el libro delante.',
        aside: 'El «efecto de generación»: producir una respuesta, aunque sea imperfecta, deja más huella que leerla. Equivocarse y corregir supera a copiar.',
        source: { label: 'Doug Rohrer & Kelli Taylor, «The shuffling of mathematics problems» (2007); Michelene Chi, «Self-Explaining» (1994)' },
      },
    ],
    exercises: [
      {
        id: 'plan-de-estudio',
        kind: 'practica',
        title: 'Plan de estudio real',
        prompt:
          'Elige una habilidad que estés aprendiendo. Diseña dos semanas de práctica con recuperación, espaciado e intercalado. Especifica qué harás cada día, cómo medirás si funciona y qué harás cuando el plan falle.',
        minWords: 200,
        scaffold: [
          '¿Qué vas a recuperar exactamente y sin mirar?',
          '¿Cómo distribuyes los repasos?',
          '¿Qué evidencia te dirá que estás mejorando de verdad?',
        ],
        criteria: [
          'Cada sesión incluye recuperación sin pistas.',
          'Hay al menos tres repasos espaciados.',
          'La medición distingue reconocimiento de recuperación.',
        ],
      },
      {
        id: 'reconocimiento-vs-dominio',
        kind: 'escrito',
        title: 'Reconocimiento disfrazado de dominio',
        prompt:
          'Describe una ocasión en que confundiste familiaridad con dominio: un examen, una presentación, una conversación. Reconstruye qué te dio la sensación de saber y qué la desmintió.',
        minWords: 150,
        scaffold: [
          '¿Qué hacías que se sentía como estudiar?',
          '¿Qué prueba habría revelado el hueco?',
          '¿Qué cambiaste después?',
        ],
        criteria: [
          'Identifica el mecanismo de la ilusión (fluidez, familiaridad, repetición).',
          'Distingue la sensación subjetiva de la evidencia objetiva.',
          'Extrae una práctica concreta de corrección.',
        ],
      },
    ],
    links: [
      { node: 'memoria-reconsolidacion', why: 'Cada recuperación modifica la huella: por eso importa cómo practicas.' },
      { node: 'atencion-economia', why: 'La práctica profunda exige bloques de atención sin interrupción.' },
      { node: 'neurona', why: 'La plasticidad sináptica es el sustrato de la práctica y el error.' },
    ],
  },
]
