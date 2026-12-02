import type { BrainNode } from '../types'

export const ciencia: BrainNode[] = [
  {
    id: 'diseno-experimento',
    title: 'Diseñar un experimento',
    theme: 'ciencia',
    subtheme: 'metodo',
    minutes: 24,
    tier: 'leccion',
    thesis: 'Un experimento no demuestra tu idea: la obliga a competir contra su propia explicación alternativa.',
    claim: 'Si tu experimento no puede fallar, no estás midiendo: estás confirmando.',
    question: '¿Cuál es la explicación aburrida de tu resultado más bonito?',
    units: [
      {
        id: 'hipotesis-no-profecia',
        title: 'Hipótesis, no profecía',
        paragraphs: [
          'Una hipótesis no es una predicción grandiosa: es una afirmación que puede ser falsa y que especifica qué observación la haría falsa. «La musicoterapia ayuda» no es una hipótesis; «los pacientes que escuchan música treinta minutos antes de una cirugía reportan menos ansiedad en una escala validada que los que escuchan un audiolibro» sí lo es. La diferencia no es el entusiasmo: es la operacionalización.',
          'Operacionalizar significa convertir conceptos en variables medibles antes de mirar los datos. «Ansiedad» se vuelve una puntuación; «éxito» se vuelve un criterio; «mejor» se vuelve una comparación. Si eliges la medida después de ver los resultados, no estás midiendo: estás eligiendo la historia que más te gusta. Por eso los protocolos se escriben antes, incluso cuando nadie te los pide.',
        ],
        idea: 'Una hipótesis que no puede fallar es una opinión con vocabulario técnico.',
        aside: 'La falsabilidad no exige que una teoría sea descartada por una sola observación; exige que exista alguna observación que cuente en su contra.',
        source: { label: 'Karl Popper, La lógica de la investigación científica (1934); Paul Meehl, «Appraising and Amending Theories» (1990)' },
      },
      {
        id: 'control-quitar-explicaciones',
        title: 'Control: el arte de quitar explicaciones',
        paragraphs: [
          'La pregunta central de un experimento es: ¿qué más podría explicar este resultado? El grupo de control existe para eliminar una de esas explicaciones: la del paso del tiempo, la de la atención recibida, la de la expectativa. El placebo y el ciego existen porque los seres humanos mejoramos cuando alguien nos presta atención, y porque el investigador también puede inclinar la balanza sin querer.',
          'La aleatorización hace algo más profundo que repartir personas: reparte las variables que no mediste. Si asignas al azar, las diferencias no observadas deberían quedar, en promedio, igualadas entre grupos. Si dejas que los participantes elijan su grupo, estás comparando personas que ya eran distintas. Ningún análisis estadístico repara una asignación sesgada; solo la vuelve más difícil de detectar.',
        ],
        idea: 'Controlar no es eliminar variables: es repartirlas para que no expliquen tu resultado.',
        aside: '«Confusor» es una variable que influye tanto en la exposición como en el resultado. Fumar y beber café, por ejemplo, se confunden con muchas otras conductas.',
        source: { label: 'R. A. Fisher, The Design of Experiments (1935); Miguel Hernán & James Robins, Causal Inference (2020)' },
      },
      {
        id: 'poder-de-la-muestra',
        title: 'El poder de la muestra',
        paragraphs: [
          'Un resultado puede ser real y no ser detectable. Si el efecto es pequeño y la muestra también, el estudio no tiene poder: probablemente no encontrará nada aunque haya algo. Y si haces muchas comparaciones, alguna saldrá «significativa» por azar. El famoso umbral p < 0,05 significa que, si no hay efecto, una de cada veinte pruebas se verá como si lo hubiera. Con veinte pruebas, es casi seguro.',
          'La crisis de replicación de la psicología y la biomedicina no se debió a fraude masivo, sino a prácticas que parecían razonables: elegir la variable después, detener la recolección cuando el resultado aparecía, reportar solo lo que funcionó. La solución no es tener más fe en los científicos: es exigir preregistro, datos abiertos, replicación y reporte de resultados nulos. La ciencia no es una persona honesta: es un sistema que hace difícil mentirse a sí mismo.',
        ],
        idea: 'Un resultado sin protocolo previo es una anécdota con tabla.',
        aside: 'El tamaño del efecto importa más que el valor p. «Significativo» no significa importante: significa que el azar es una explicación poco probable, no que el efecto sea grande.',
        source: { label: 'Open Science Collaboration, «Estimating the reproducibility of psychological science» (2015)' },
      },
      {
        id: 'causalidad-limites',
        title: 'Causalidad y sus límites',
        paragraphs: [
          'Que dos cosas estén correlacionadas no dice cuál causa a cuál ni si hay una tercera. Para responder causalmente hay tres herramientas: experimentos aleatorizados, cuasi-experimentos que aprovechan una regla externa (una lotería, un corte de edad, una política escalonada) y modelos explícitos de qué causa qué. Los gráficos causales (DAG) sirven para escribir esas suposiciones y ver qué variables hay que ajustar; ajustar por todo es, muchas veces, empeorar la estimación.',
          'Todo experimento tiene un límite de validez externa: funciona en ese grupo, en ese contexto, con esa dosis. Eso no lo vuelve inútil; obliga a especificar el alcance. Un ensayo con estudiantes universitarios no describe a la humanidad. La pregunta correcta no es «¿esto es verdad?», sino «¿para quién, en qué condiciones y durante cuánto tiempo?». La ciencia avanza acumulando condiciones, no acumulando titulares.',
        ],
        idea: 'Un experimento responde una pregunta estrecha; la interpretación amplia es siempre un acto de fe.',
        aside: 'La «paradoja de Simpson» muestra que una asociación puede invertirse al dividir por una tercera variable. Agregar o desagregar no es neutral.',
        source: { label: 'Judea Pearl, Causality (2009); Angus Deaton & Nancy Cartwright, «Understanding and misunderstanding randomized controlled trials» (2018)' },
      },
    ],
    exercises: [
      {
        id: 'disena-tu-experimento',
        kind: 'escrito',
        title: 'Diseña el experimento',
        prompt:
          'Elige una pregunta que te importe de verdad (tu trabajo, tu salud, tu vida cotidiana). Diseña un experimento: hipótesis operacionalizada, grupos, control, medición y qué resultado te haría abandonar la hipótesis. No busques uno perfecto: busca uno que pueda fallar.',
        minWords: 250,
        scaffold: [
          '¿Cómo conviertes el concepto en una variable medible?',
          '¿Qué explicación rival no estás controlando?',
          '¿Qué resultado te obligaría a cambiar de opinión?',
          '¿A quién no podrías generalizar el resultado?',
        ],
        criteria: [
          'La hipótesis especifica una comparación y una medida.',
          'Hay un grupo de control o una comparación explícita.',
          'Define un resultado de falsación antes de imaginar el resultado esperado.',
          'Reconoce un límite de validez externa.',
        ],
      },
      {
        id: 'explicacion-rival',
        kind: 'hipotesis',
        title: 'La explicación rival',
        prompt:
          'Piensa en un resultado que crees conocer y que te conviene creer. Escribe tres explicaciones alternativas que no requieran tu hipótesis favorita. Para cada una, propone una observación que la descartaría.',
        minWords: 200,
        scaffold: [
          '¿Podría ser selección? ¿Casualidad? ¿Medición?',
          '¿Qué pasaría si el efecto fuera al revés?',
          '¿Qué observación no has buscado porque no te conviene?',
        ],
        criteria: [
          'Las tres alternativas son plausibles, no caricaturas.',
          'Cada una tiene una prueba de descarte concreta.',
          'Identifica cuál te costaría más aceptar.',
        ],
      },
      {
        id: 'preregistra',
        kind: 'practica',
        title: 'Preregistra una creencia',
        prompt:
          'Escribe una predicción concreta sobre algo que ocurrirá en las próximas cuatro semanas. Define el umbral de éxito, la fecha y la evidencia que contarías. Guárdala con fecha; al vencer, vuelve a leerla antes de reinterpretarla.',
        minWords: 100,
        scaffold: [
          '¿Qué medirás exactamente y cuándo?',
          '¿Qué resultado contaría como fracaso?',
          '¿Qué harías si el resultado es ambiguo?',
        ],
        criteria: [
          'La predicción tiene fecha y umbral.',
          'El fracaso está definido antes de ocurrir.',
          'No permite reinterpretación posterior sin dejarla registrada.',
        ],
      },
    ],
    links: [
      { node: 'riesgo-azar', why: 'La estadística es el lenguaje con el que se decide si un resultado es señal o ruido.' },
      { node: 'conocimiento-testimonio', why: 'La reproducibilidad es un sistema de confianza delegada.' },
      { node: 'neurona', why: 'El método se aplicó al cerebro tarde y con resistencia: el observador estaba dentro del experimento.' },
    ],
  },
  {
    id: 'entropia',
    title: 'Entropía',
    theme: 'ciencia',
    subtheme: 'fisica',
    minutes: 14,
    tier: 'profundidad',
    thesis: 'La entropía no es desorden: es la cuenta de las formas posibles, y por eso el tiempo tiene una dirección.',
    claim: 'El tiempo no pasa porque sí: pasa porque hay muchísimas más formas de estar revuelto que de estar ordenado.',
    question: '¿Por qué recuerdas el pasado y no el futuro?',
    units: [
      {
        id: 'micro-y-macro',
        title: 'Microestados y macroestados',
        paragraphs: [
          'Piensa en dos dados. Hay 36 resultados posibles. La suma 7 aparece de seis maneras; la suma 2, de una sola. Si no ves los dados y solo sabes la suma, el macroestado «7» contiene muchas más configuraciones que el macroestado «2». La entropía es, esencialmente, contar cuántos microestados corresponden a un macroestado. No es una medida de desorden estético: es una medida de multiplicidad.',
          'El segundo principio dice que un sistema aislado evoluciona hacia macroestados más probables, es decir, hacia los que tienen más configuraciones. No es una prohibición metafísica del orden: es una cuestión de probabilidad abrumadora. Un vaso de agua puede congelarse espontáneamente en una esquina de la cocina, pero el número de configuraciones en las que eso ocurre es minúsculo comparado con las de agua líquida tibia. Lo improbable no es imposible; es improbable.',
        ],
        idea: 'La flecha del tiempo no es una ley de movimiento: es una ley de conteo.',
        aside: 'Boltzmann escribió S = k log W. W no es «desorden»: es el número de formas en que se puede organizar el sistema sin que cambie lo que observas.',
        source: { label: 'Ludwig Boltzmann, Lecciones sobre teoría de gases (1896); Sean Carroll, From Eternity to Here (2010)' },
      },
      {
        id: 'informacion-y-costo',
        title: 'Información, demonios y costo',
        paragraphs: [
          'El demonio de Maxwell imaginó una criatura que abre una compuerta entre dos gases y deja pasar solo moléculas rápidas hacia un lado, creando una diferencia de temperatura sin gastar energía. La paradoja se resuelve al notar que el demonio necesita información y memoria. Borrar esa memoria tiene un costo energético mínimo: el principio de Landauer. La información no es abstracta; está inscrita en un sustrato físico.',
          'Por eso la entropía aparece en computación y en biología. Un ordenador gasta energía en borrar bits, no solo en calcular. Una célula mantiene su orden interno exportando desorden al entorno: come materia organizada y devuelve calor y residuos. Estar vivo no viola el segundo principio; lo usa a escala local, a cambio de aumentar la entropía total. La vida es una fluctuación costosa en un universo que tiende a dispersarse.',
        ],
        idea: 'Mantener orden siempre cuesta: la factura se paga en algún lugar que no ves.',
        aside: 'El segundo principio no dice que la entropía no pueda bajar localmente. Dice que no puede bajar en un sistema aislado. Tu nevera no lo viola: calienta la cocina.',
        source: { label: 'Rolf Landauer, «Irreversibility and Heat Generation in the Computing Process» (1961)' },
      },
    ],
    exercises: [
      {
        id: 'cuenta-las-formas',
        kind: 'escrito',
        title: 'Cuenta las formas',
        prompt:
          'Elige un sistema simple (dados, cartas, monedas, una baraja desordenada). Define dos macroestados y cuenta cuántos microestados tiene cada uno. Explica con tus números por qué la evolución hacia uno de ellos es abrumadoramente más probable.',
        minWords: 180,
        scaffold: [
          '¿Qué distingue un macroestado de otro?',
          '¿Cuántas configuraciones tiene cada uno?',
          '¿Qué significa eso para la irreversibilidad en la práctica?',
        ],
        criteria: [
          'Los dos macroestados están definidos con precisión.',
          'El conteo es explícito o razonablemente estimado.',
          'Distingue probabilidad abrumadora de imposibilidad.',
        ],
      },
      {
        id: 'entropia-en-tu-vida',
        kind: 'conexion',
        title: 'Entropía en tu vida',
        prompt:
          'Encuentra dos situaciones cotidianas donde mantengas orden a costa de desorden en otro lado (cocina, archivos, rutina, relaciones). Describe el flujo de energía y el costo oculto.',
        minWords: 150,
        scaffold: [
          '¿Dónde entra la energía y dónde sale el desorden?',
          '¿Quién paga el costo de mantenimiento?',
          '¿Qué pasa si dejas de pagarlo?',
        ],
        criteria: [
          'Identifica un sistema y su entorno.',
          'Muestra el costo en energía, tiempo o atención.',
          'Explica el proceso de degradación si se interrumpe el mantenimiento.',
        ],
      },
    ],
    links: [
      { node: 'caos', why: 'Ambos explican por qué el futuro es difícil de predecir, por razones distintas.' },
      { node: 'complejidad-algoritmica', why: 'El costo de borrar información es el mismo tipo de cuenta que el costo de procesar.' },
    ],
  },
  {
    id: 'seleccion-natural',
    title: 'Selección natural',
    theme: 'ciencia',
    subtheme: 'biologia',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La evolución no busca lo mejor: elimina lo que deja menos copias.',
    claim: 'Ninguna especie está «más evolucionada». Solo está más ajustada a un entorno que no deja de cambiar.',
    question: '¿Qué rasgo tuyo existe porque fue útil, y ya no lo es?',
    units: [
      {
        id: 'tres-condiciones',
        title: 'Tres condiciones y ningún propósito',
        paragraphs: [
          'Para que la selección natural ocurra hacen falta tres cosas: variación en un rasgo, herencia de esa variación y diferencias de éxito reproductivo asociadas al rasgo. No hace falta intención, ni progreso, ni que el resultado sea bueno en un sentido amplio. Hace falta que, en promedio, los individuos con cierta variante dejen más descendientes que sobrevivan y se reproduzcan.',
          'La aptitud (fitness) es relativa al entorno y a la población, no absoluta. Unas alas grandes son una ventaja en un ambiente con depredadores aéreos y una desventaja en una isla con vientos fuertes. «Más apto» no significa «mejor»: significa «deja más copias en este contexto». Cuando el contexto cambia, la ventaja se invierte. Por eso no hay especies superiores, solo linajes que siguen existiendo.',
        ],
        idea: 'La evolución no optimiza: filtra. Y el filtro cambia cuando cambia el ambiente.',
        aside: 'La deriva genética también cambia frecuencias sin selección. En poblaciones pequeñas, el azar puede fijar rasgos neutros o incluso levemente desventajosos.',
        source: { label: 'Charles Darwin, El origen de las especies (1859); Richard Lewontin, «The Units of Selection» (1970)' },
      },
      {
        id: 'adaptacion-no-diseno',
        title: 'Adaptación no es diseño',
        paragraphs: [
          'No todo rasgo es una adaptación. Algunos son subproductos de la arquitectura del organismo (spandrels, como los llamaron Gould y Lewontin), otros son consecuencias de la historia y otros pueden ser ruido. Confundir «existe» con «fue seleccionado para eso» es el error más común al contar historias evolutivas. La pregunta correcta no es «¿para qué sirve?», sino «¿qué evidencia muestra que fue moldeado por selección?».',
          'La evidencia viene de comparar linajes, de medir herencia, de experimentos de selección y de registros fósiles. Sin esas pruebas, cualquier historia plausible es solo un relato. El ojo es una adaptación con evidencia abrumadora; el color de una uña probablemente no lo sea. La evolución es real y poderosa, pero no todo lo que existe es un mensaje de la selección.',
        ],
        idea: 'La plausibilidad de una historia evolutiva no es evidencia de que haya ocurrido.',
        aside: 'La exaptación es un rasgo que evolucionó para una función y luego fue cooptado para otra. Las plumas aparecieron antes que el vuelo.',
        source: { label: 'Stephen Jay Gould & Richard Lewontin, «The Spandrels of San Marco» (1979)' },
      },
    ],
    exercises: [
      {
        id: 'tres-condiciones-tuyas',
        kind: 'escrito',
        title: 'Tres condiciones',
        prompt:
          'Elige un rasgo de una especie (puede ser humana) y muestra que cumple las tres condiciones de la selección natural: variación, herencia y diferencia de éxito reproductivo. Señala qué evidencia falta.',
        minWords: 180,
        scaffold: [
          '¿Cómo varía el rasgo y cuánto se hereda?',
          '¿Qué mide el éxito reproductivo en ese caso?',
          '¿Qué evidencia mostraría que la selección está actuando hoy?',
        ],
        criteria: [
          'Aplica las tres condiciones por separado.',
          'Distingue aptitud relativa de valor absoluto.',
          'Reconoce una incertidumbre empírica.',
        ],
      },
      {
        id: 'historia-natural',
        kind: 'hipotesis',
        title: 'La historia natural que no puedes probar',
        prompt:
          'Escribe una explicación adaptativa para un rasgo humano o animal. Después escribe tres pruebas que podrían refutarla y una explicación alternativa no adaptativa.',
        minWords: 180,
        scaffold: [
          '¿Qué problema resolvía el rasgo en ese entorno?',
          '¿Qué comparación entre especies ayudaría?',
          '¿Cómo podría ser un subproducto?',
        ],
        criteria: [
          'La explicación es falsable, no una just-so story.',
          'Propone una comparación entre linajes.',
          'Formula una alternativa no adaptativa plausible.',
        ],
      },
    ],
    links: [
      { node: 'neurona', why: 'El cerebro también es un producto de selección, con sus parches y sus atajos.' },
      { node: 'zona-habitable', why: 'La vida requiere condiciones; la evolución explica cómo se adapta a ellas.' },
      { node: 'entropia', why: 'La vida mantiene orden local a costa de energía: la selección la hace posible.' },
    ],
  },
  {
    id: 'neurona',
    title: 'La neurona',
    theme: 'ciencia',
    subtheme: 'neurociencia',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Una neurona no transmite una idea: acumula señales y decide si vale la pena disparar.',
    claim: 'Tu cerebro no recibe el mundo: lo predice, y usa los sentidos para corregirse.',
    question: '¿Qué parte de lo que ves ahora mismo es una predicción?',
    units: [
      {
        id: 'potencial-de-accion',
        title: 'El potencial de acción es todo o nada',
        paragraphs: [
          'Una neurona en reposo mantiene una diferencia de carga entre el interior y el exterior de su membrana. Cuando la suma de señales excitatorias supera un umbral, se abren canales de sodio, entra carga positiva y el potencial se invierte en milisegundos: eso es el potencial de acción. Luego los canales de potasio lo restauran y hay un breve período refractario en el que la neurona no puede volver a disparar.',
          'El disparo es «todo o nada», pero eso no significa que la información sea binaria. Lo que varía es la frecuencia, el patrón temporal y la sincronía con otras neuronas. Un código de tasa dice «cuántas veces»; un código temporal dice «cuándo» y «con quién». La mayor parte de lo interesante ocurre en las sinapsis, donde la fuerza de la conexión cambia con el uso.',
        ],
        idea: 'La neurona no es un cable: es un integrador con umbral y memoria.',
        aside: 'El potencial de reposo ronda los −70 mV; el umbral, alrededor de −55 mV. La diferencia es pequeña: por eso la neurona es sensible al contexto.',
        source: { label: 'Eric Kandel, Principles of Neural Science (6.ª ed., 2021)' },
      },
      {
        id: 'sinapsis-plasticidad',
        title: 'Sinapsis, predicción y plasticidad',
        paragraphs: [
          'Las conexiones sinápticas pueden ser excitatorias o inhibitorias, y su fuerza cambia con la actividad: «las neuronas que disparan juntas, se conectan». Ese principio hebbiano tiene consecuencias ambivalentes: permite aprender y también consolidar errores. La inhibición, tantas veces ignorada, es lo que permite que el sistema discrimine: sin frenos, todo se activaría y nada significaría nada.',
          'La neurociencia contemporánea describe el cerebro como una máquina predictiva: genera expectativas, las compara con la entrada sensorial y actualiza solo cuando hay error. Por eso vemos lo que esperamos ver, y por eso las ilusiones funcionan. No percibes el mundo: percibes un modelo del mundo corregido por los sentidos, con un retraso de varios milisegundos. La pregunta «¿qué parte de lo que ves es predicción?» no es retórica: es técnica.',
        ],
        idea: 'Aprender es ajustar una predicción, no almacenar una fotografía.',
        aside: 'El cerebro consume alrededor del 20% de la energía del cuerpo y pesa cerca del 2%. Es caro predecir: por eso usa atajos.',
        source: { label: 'Karl Friston, «The free-energy principle» (2010); Lisa Feldman Barrett, How Emotions Are Made (2017)' },
      },
    ],
    exercises: [
      {
        id: 'percepcion-predictiva',
        kind: 'practica',
        title: 'Percepción como predicción',
        prompt:
          'Elige una ilusión perceptiva simple (punto ciego, figuras ambiguas, contraste de color) y experiméntala. Documenta qué viste, qué esperabas ver y qué mecanismo lo explica. No busques solo la explicación: registra tu experiencia antes de leerla.',
        minWords: 150,
        scaffold: [
          '¿Qué predijo tu cerebro antes de la corrección?',
          '¿Qué información sensorial faltaba?',
          '¿Qué cambia si sabes la explicación?',
        ],
        criteria: [
          'Describe la experiencia antes de la teoría.',
          'Explica el mecanismo con precisión.',
          'Distingue percepción, inferencia y creencia.',
        ],
      },
      {
        id: 'umbral',
        kind: 'escrito',
        title: 'Tu umbral',
        prompt:
          'Describe una decisión que postergaste hasta que algo «se acumuló». Reconstruye las señales que se sumaron y el momento en que cruzaste el umbral. ¿Qué fue el disparador y qué fue el contexto acumulado?',
        minWords: 150,
        scaffold: [
          '¿Qué señales excitaban la decisión?',
          '¿Qué la inhibía?',
          '¿Qué cambió cuando cruzaste el umbral?',
        ],
        criteria: [
          'Distingue señales puntuales de contexto acumulado.',
          'Nombra al menos un factor inhibitorio.',
          'Reconoce un sesgo en tu reconstrucción.',
        ],
      },
    ],
    links: [
      { node: 'atencion-economia', why: 'La atención es el filtro que decide qué señales llegan al umbral.' },
      { node: 'practica-recuperacion', why: 'La plasticidad sináptica es la base material del aprendizaje.' },
      { node: 'seleccion-natural', why: 'El cerebro es un órgano evolucionado: sus atajos tienen historia.' },
    ],
  },
]
