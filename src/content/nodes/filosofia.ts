import type { BrainNode } from '../types'

export const filosofia: BrainNode[] = [
  {
    id: 'etica-aplicada',
    title: 'Ética aplicada',
    theme: 'filosofia',
    subtheme: 'etica',
    minutes: 22,
    tier: 'leccion',
    thesis:
      'Los dilemas reales no se resuelven con una regla: se resuelven construyendo razones que puedes defender en voz alta.',
    claim: 'Si tu principio ético funciona en el caso fácil y se rompe en el difícil, el problema era el principio.',
    question: '¿Qué regla tuya se rompería hoy si te obligaran a aplicarla sin excepciones?',
    units: [
      {
        id: 'el-problema-no-es-el-tranvia',
        title: 'El problema no es el tranvía',
        paragraphs: [
          'El tranvía descontrolado es el experimento mental más citado de la ética y casi nunca se usa bien. Se lo trata como una encuesta: ¿qué harías? Pero su función no es producir una respuesta, sino separar dos preguntas que solemos mezclar. La primera es de criterio: ¿qué hace que una acción sea correcta? La segunda es de procedimiento: ¿quién decide, con qué información y cargando qué costo? Un dilema puede estar bien resuelto en el criterio y pésimo en el procedimiento.',
          'En la vida real casi nunca elegimos entre cinco personas y una. Elegimos entre alternativas cuyos efectos no conocemos, bajo instituciones que ya repartieron responsabilidades, con tiempo insuficiente y con alguien que va a pagar el costo. Antes de buscar el principio correcto, describe el caso: quién decide, a quién afecta, qué información falta, quién puede negarse. La mitad de los dilemas se disuelven cuando se describen con precisión.',
        ],
        idea: 'Un dilema mal descrito no tiene solución: tiene opiniones.',
        aside: 'La palabra «dilema» se usa para dos cosas distintas: un problema sin buena salida y un problema que no terminamos de describir.',
        source: { label: 'Philippa Foot, «The Problem of Abortion and the Doctrine of Double Effect» (1967)' },
      },
      {
        id: 'tres-escuelas-tres-preguntas',
        title: 'Tres escuelas, tres preguntas',
        paragraphs: [
          'El consecuencialismo pregunta por los resultados: una acción es correcta si produce el mejor estado de cosas disponible. La deontología pregunta por los deberes: hay actos que no se cometen aunque el resultado mejore. La ética de la virtud pregunta por el carácter: ¿qué haría una persona prudente, justa, valiente, en esta situación? No son tres respuestas a la misma pregunta; son tres preguntas distintas que iluminan zonas distintas del caso.',
          'Usarlas como triangulación evita el dogmatismo. Si las tres lentes coinciden, tienes una decisión robusta. Si divergen, ahí está lo interesante: la deontología señalará un límite que no quieres cruzar, el consecuencialismo mostrará el costo que estás ocultando, la virtud preguntará si estás actuando por miedo, conveniencia o pereza. La divergencia no es un defecto del método: es el método.',
        ],
        idea: 'No busques la escuela correcta. Busca qué te está ocultando cada una.',
        source: { label: 'Aristóteles, Ética a Nicómaco; Kant, Fundamentación de la metafísica de las costumbres; Mill, El utilitarismo' },
      },
      {
        id: 'universaliza-y-revierte',
        title: 'Universaliza y revierte',
        paragraphs: [
          'Dos pruebas rápidas desarman muchas justificaciones. La primera es la universalización: formula tu regla y pregúntate si podrías querer que cualquiera la aplicara en tu misma situación. Si la regla depende de que los demás no la usen, no es una regla moral: es una ventaja. La segunda es la reversibilidad: cambia de lugar con quien paga el costo. Si tu argumento solo funciona desde tu silla, todavía no es un argumento.',
          'Ninguna prueba decide por ti. Sirven para encontrar las premisas ocultas: «esto es mi responsabilidad», «este costo es aceptable», «esta persona puede esperar». Casi todos los desacuerdos éticos serios son desacuerdos sobre esas premisas, no sobre los hechos. Hacerlas explícitas convierte una discusión de identidades en una discusión de razones.',
        ],
        idea: 'Si tu regla necesita que los demás no la usen, no es una regla: es un privilegio.',
        aside: 'Rawls llamó «velo de ignorancia» a decidir sin saber qué lugar ocuparás. No es una fantasía: es una técnica para detectar privilegios en tu razonamiento.',
        source: { label: 'John Rawls, Teoría de la justicia (1971), §24' },
      },
      {
        id: 'etica-como-ingenieria',
        title: 'La ética como ingeniería de instituciones',
        paragraphs: [
          'La ética aplicada no termina en la decisión individual: termina en el diseño. Si un sistema premia la cantidad y castiga la calidad, no hace falta suponer mala fe para explicar por qué la gente produce basura. Si un hospital no tiene un procedimiento para reportar errores sin castigo, los errores se ocultarán y se repetirán. La pregunta ética más productiva no es «¿quién es malo?», sino «¿qué incentivo hace que esta conducta sea la racional?».',
          'Eso no elimina la responsabilidad personal; la reubica. Somos responsables de las decisiones que tomamos y también de los sistemas que ayudamos a sostener. La ética madura cuando deja de ser un tribunal de intenciones y se vuelve una práctica de diseño: reglas claras, costos visibles, posibilidad de disentir, y mecanismos para corregir sin destruir a quien se equivoca.',
        ],
        idea: 'Diseña el incentivo antes de juzgar a la persona.',
        aside: 'La «suerte moral»: buena parte de lo que llamamos mérito depende de circunstancias que no elegimos. Reconocerlo vuelve la ética más exigente, no más indulgente.',
        source: { label: 'Bernard Williams, «Moral Luck» (1981); Goodhart, «Problems of Monetary Management» (1975)' },
      },
    ],
    exercises: [
      {
        id: 'tu-tranvia',
        kind: 'escrito',
        title: 'Tu propio tranvía',
        prompt:
          'Describe un dilema real que hayas vivido o presenciado (trabajo, familia, escuela, comunidad). No lo resuelvas todavía: descríbelo con la precisión con la que describirías el caso del tranvía.',
        minWords: 150,
        scaffold: [
          '¿Quién decide y con qué autoridad?',
          '¿Quién paga el costo si te equivocas?',
          '¿Qué información falta y quién la tiene?',
          '¿Qué opción no estás nombrando porque te incomoda?',
        ],
        criteria: [
          'Separa hechos de valoraciones.',
          'Nombra explícitamente a quien carga el costo.',
          'Identifica al menos una incertidumbre relevante.',
          'No concluye antes de describir.',
        ],
      },
      {
        id: 'tres-lentes',
        kind: 'comparacion',
        title: 'Tres lentes, un caso',
        prompt:
          'Aplica las tres escuelas (consecuencialismo, deontología, virtud) al caso que describiste en el ejercicio anterior. No busques que coincidan: busca dónde se separan y por qué.',
        minWords: 200,
        scaffold: [
          '¿Qué maximiza el consecuencialista y qué sacrifica?',
          '¿Qué límite absoluto pondría el deontólogo?',
          '¿Qué haría una persona que admiras, y por qué?',
          '¿Qué premisa oculta explica la divergencia?',
        ],
        criteria: [
          'Cada lente produce una recomendación distinta o una razón distinta.',
          'Identifica al menos una premisa oculta.',
          'Explica cuál lente te convence más y cuál te incomoda.',
        ],
      },
      {
        id: 'tu-regla-y-su-excepcion',
        kind: 'practica',
        title: 'Tu regla y su excepción',
        prompt:
          'Formula una regla moral que uses de verdad (no una que te gustaría usar). Luego encuentra el caso concreto que la rompería y decide: ¿enmiendas la regla o aceptas el costo de aplicarla? Escribe la versión enmendada, si la hay.',
        minWords: 150,
        scaffold: [
          '¿A quién beneficia que esta regla exista?',
          '¿Qué caso la vuelve cruel o absurda?',
          '¿Tu excepción es un principio o solo una conveniencia?',
        ],
        criteria: [
          'La regla está formulada como regla, no como deseo.',
          'El caso límite es concreto y verificable.',
          'La enmienda conserva un criterio y no es solo «depende».',
        ],
      },
    ],
    links: [
      { node: 'identidad-personal', why: 'Solo puedes responder por tus actos si hay un «tú» que persiste entre ellos.' },
      { node: 'argumentar', why: 'Casi todos los desacuerdos morales son premisas ocultas disfrazadas de hechos.' },
      { node: 'conocimiento-testimonio', why: 'Juzgar un caso ético exige saber en quién confiar para conocer los hechos.' },
    ],
  },
  {
    id: 'identidad-personal',
    title: 'Identidad personal',
    theme: 'filosofia',
    subtheme: 'metafisica',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'No eres una sustancia estable: eres un patrón que se sostiene mientras cambia el material.',
    claim: 'Si cada célula de tu cuerpo se reemplaza, ¿qué es exactamente lo que sigue siendo tú?',
    question: '¿Qué tendría que cambiar para que ya no fueras tú?',
    units: [
      {
        id: 'barco-de-teseo',
        title: 'El barco de Teseo',
        paragraphs: [
          'Plutarco cuenta que los atenienses conservaban el barco de Teseo reemplazando cada tabla podrida por una nueva, hasta que no quedaba ninguna original. La pregunta es simple y no tiene una respuesta obvia: ¿sigue siendo el mismo barco? Si dices que sí, entonces la identidad no está en el material. Si dices que no, tienes que explicar en qué momento dejó de serlo: ¿en la tabla número diez?',
          'Con las personas pasa algo parecido, pero más rápido: las células se renuevan, los recuerdos se reescriben, los valores cambian. Podemos distinguir tres criterios: continuidad física (el mismo cuerpo), continuidad psicológica (memoria, carácter, intenciones) y continuidad narrativa (la historia que cuentas sobre ti). Cada criterio responde a una pregunta distinta y falla en casos distintos.',
        ],
        idea: 'La identidad no es un hecho que se descubre: es un criterio que se elige y se defiende.',
        aside: 'No confundas identidad numérica (ser el mismo) con identidad cualitativa (parecerse). Un árbol puede parecerse a otro sin ser el mismo.',
        source: { label: 'Plutarco, Vidas paralelas, «Teseo»; Locke, Ensayo sobre el entendimiento humano, lib. II, cap. 27' },
      },
      {
        id: 'parfit-supervivencia',
        title: 'Parfit: sobrevivir sin identidad',
        paragraphs: [
          'Derek Parfit propuso un experimento incómodo: si tu cerebro se divide en dos y cada mitad se trasplanta a un cuerpo, hay dos personas que recuerdan tu vida, se comportan como tú y te reclaman. No puedes ser las dos. Si aceptas que ambas son «suficientemente tú», la identidad estricta deja de ser lo importante. Lo que importa es la continuidad psicológica, y esa puede ramificarse.',
          'La conclusión práctica es más interesante que el experimento: si lo que te importa es la continuidad y no la sustancia, entonces la muerte deja de ser un interruptor y se vuelve una cuestión de grado. También cambia la responsabilidad: ¿eres responsable de lo que hará tu yo de dentro de veinte años? Parfit diría que es una pregunta sobre conexión, no sobre identidad. Y las conexiones se pueden cuidar.',
        ],
        idea: 'Quizá no necesitas ser el mismo: necesitas estar conectado con quien serás.',
        source: { label: 'Derek Parfit, Reasons and Persons (1984), parte III' },
      },
    ],
    exercises: [
      {
        id: 'tu-criterio',
        kind: 'escrito',
        title: 'Tu criterio',
        prompt:
          'Escribe tu propio criterio de identidad personal. Luego aplícalo a tres casos: amnesia total, reemplazo gradual de recuerdos por otros y teletransporte con destrucción del original. ¿En cuáles sigue habiendo «tú»?',
        minWords: 180,
        scaffold: [
          '¿Qué es lo que conserva la identidad: el cuerpo, la memoria, el carácter, la narración?',
          '¿Qué caso te resulta más difícil y por qué?',
          '¿Tu criterio dice algo sobre la responsabilidad moral?',
        ],
        criteria: [
          'El criterio está formulado en una frase clara.',
          'Se aplica a los tres casos sin cambiar de regla a mitad de camino.',
          'Reconoce al menos un caso donde el criterio produce un resultado incómodo.',
        ],
      },
      {
        id: 'experimento-que-te-rompe',
        kind: 'hipotesis',
        title: 'El experimento que te rompería',
        prompt:
          'Diseña un escenario hipotético que obligaría a alguien que sostiene tu criterio de identidad a abandonarlo o a aceptar una consecuencia absurda. Descríbelo con precisión y explica qué premisa falla.',
        minWords: 150,
        scaffold: [
          '¿Qué intuición estás protegiendo?',
          '¿Qué pasaría si duplicamos el caso o lo hacemos gradual?',
          '¿Qué estarías dispuesto a aceptar antes que abandonar el criterio?',
        ],
        criteria: [
          'El escenario es coherente y gradual o duplicado.',
          'Señala exactamente qué premisa entra en crisis.',
          'No usa la ciencia ficción como atajo: usa la lógica del criterio.',
        ],
      },
    ],
    links: [
      { node: 'memoria-reconsolidacion', why: 'Si la memoria te constituye, editar el recuerdo edita a la persona.' },
      { node: 'etica-aplicada', why: 'La responsabilidad moral necesita un sujeto que persista en el tiempo.' },
    ],
  },
  {
    id: 'conocimiento-testimonio',
    title: 'Conocimiento prestado',
    theme: 'filosofia',
    subtheme: 'epistemologia',
    minutes: 12,
    tier: 'profundidad',
    thesis:
      'Casi todo lo que sabes lo sabes porque alguien te lo dijo: la confianza no es el opuesto del conocimiento, es su infraestructura.',
    claim: 'No puedes verificar el 99% de lo que crees. Y aun así, crees con razón.',
    question: '¿Cómo decides en quién confiar cuando no puedes comprobar?',
    units: [
      {
        id: 'problema-del-testimonio',
        title: 'El problema del testimonio',
        paragraphs: [
          'Puedes verificar que llueve mirando por la ventana. No puedes verificar que el tungsteno funde a 3422 °C, ni que tu abuela nació en un pueblo que nunca visitaste, ni que existió un matemático llamado Emmy Noether. Dependes de lo que otros te dicen. La pregunta epistemológica es si eso cuenta como conocimiento o solo como creencia bien acompañada.',
          'Los reduccionistas piden evidencia indirecta: confiar solo si la fuente tiene historial, si hay consenso, si hay incentivos para no mentir. Los anti-reduccionistas responden que ese estándar es imposible y que la confianza es el punto de partida razonable, con derrotadores cuando algo huele mal. La discusión importa porque define cuándo es racional desconfiar: no siempre, pero tampoco nunca.',
        ],
        idea: 'La confianza razonable no es fe: es una apuesta con condiciones de salida.',
        aside: 'Un «derrotador» es cualquier información que debilita una creencia: una fuente con conflicto de interés, un dato que no cuadra, una corrección pública.',
        source: { label: 'David Hume, Investigación sobre el entendimiento humano, §X; C. A. J. Coady, Testimony (1992)' },
      },
      {
        id: 'senales-de-fiabilidad',
        title: 'Señales de fiabilidad',
        paragraphs: [
          'No hay una fórmula, pero hay señales. Un experto legítimo puede explicar su razonamiento, admite lo que no sabe, distingue consenso de hipótesis y cambia de opinión cuando aparecen datos. Una fuente ruidosa suele dar certeza excesiva, atacar a personas en lugar de argumentos y no tener nada que perder si se equivoca. La señal más barata de todas es la disposición a decir «no sé».',
          'El problema es que el ecosistema premia lo contrario. El que grita con seguridad obtiene atención; el que matiza, no. Eso no hace falsa la matización: hace que el mercado de la información esté sesgado hacia la confianza. Saber esto es el primer derrotador. Si una afirmación te resulta demasiado satisfactoria, probablemente esté diseñada para no ser examinada.',
        ],
        idea: 'La certeza excesiva es una señal de alarma, no un certificado.',
        aside: 'La confianza epistémica es asimétrica: es más fácil destruirla que construirla, y más fácil construirla con repetición que con evidencia.',
        source: { label: 'Miranda Fricker, Epistemic Injustice (2007); Hugo Mercier & Dan Sperber, The Enigma of Reason (2017)' },
      },
    ],
    exercises: [
      {
        id: 'tu-regla-de-confianza',
        kind: 'escrito',
        title: 'Tu regla de confianza',
        prompt:
          'Escribe cómo decides, en la práctica, si confiar en una afirmación que no puedes verificar. No escribas lo que deberías hacer: escribe lo que haces, y luego compara.',
        minWords: 150,
        scaffold: [
          '¿Qué señales usas de verdad?',
          '¿Cuándo te has equivocado por confiar y cuándo por desconfiar?',
          '¿Qué cambiarías si tuvieras que escribir la regla para otra persona?',
        ],
        criteria: [
          'Distingue señales de contenido (datos, lógica) de señales sociales (prestigio, grupo).',
          'Nombra un caso real de error propio.',
          'La regla final es aplicable, no una lista de virtudes.',
        ],
      },
      {
        id: 'audita-creencia',
        kind: 'conexion',
        title: 'Audita una creencia prestada',
        prompt:
          'Elige una creencia que tengas sobre el mundo y que nunca hayas verificado por ti mismo. Traza la cadena: ¿quién se lo dijo a quién hasta llegar a ti? ¿En qué eslabón podría haberse deformado?',
        minWords: 200,
        scaffold: [
          '¿Cuál es la fuente original y existe?',
          '¿Qué intermediarios repitieron el dato?',
          '¿Qué evidencia te haría cambiarla?',
        ],
        criteria: [
          'La cadena tiene al menos tres eslabones identificables.',
          'Señala un punto concreto de posible deformación.',
          'Define una condición de refutación.',
        ],
      },
    ],
    links: [
      { node: 'diseno-experimento', why: 'La ciencia es el único sistema que convierte la confianza en procedimiento verificable.' },
      { node: 'imprenta', why: 'Antes de la imprenta, copiar un dato también era confiar; después, comparar versiones se volvió posible.' },
      { node: 'atencion-economia', why: 'Tu dieta informativa determina qué testimonios llegan a tu mesa.' },
    ],
  },
  {
    id: 'argumentar',
    title: 'El arte de argumentar',
    theme: 'filosofia',
    subtheme: 'logica',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Argumentar no es tener razón: es hacer visible el paso que sostiene tu conclusión.',
    claim: 'Una opinión sin premisas explícitas no es un argumento: es una postura con buena presencia.',
    question: '¿Cuál es la premisa que tu argumento favorito nunca dice en voz alta?',
    units: [
      {
        id: 'validez-y-verdad',
        title: 'Validez y verdad no son lo mismo',
        paragraphs: [
          'Un argumento es un conjunto de premisas que pretenden sostener una conclusión. Es válido si la conclusión se sigue necesariamente de las premisas, aunque las premisas sean falsas. Es sólido si además las premisas son verdaderas. Esta distinción es la herramienta más útil del pensamiento crítico: te permite separar «tu razonamiento está mal» de «tus datos están mal», que son problemas distintos y se arreglan de forma distinta.',
          'La forma más común de razonamiento inválido es afirmar el consecuente: «si llueve, la calle se moja; la calle está mojada; entonces llovió». La calle puede estar mojada por un camión cisterna. También se confunde la condición necesaria con la suficiente. Escribir el argumento en forma explícita —premisa 1, premisa 2, luego conclusión— hace visible ese salto antes de que lo use alguien en tu contra.',
        ],
        idea: 'Primero la forma, después los hechos: un argumento válido con premisas falsas es un mapa exacto de un lugar equivocado.',
        aside: 'Modus ponens: si P entonces Q; P; luego Q. Modus tollens: si P entonces Q; no Q; luego no P. Casi todo lo demás es contrabando.',
        source: { label: 'Aristóteles, Primeros analíticos; Stephen Toulmin, The Uses of Argument (1958)' },
      },
      {
        id: 'falacia-como-atajo',
        title: 'La falacia como atajo con costo',
        paragraphs: [
          'Las falacias no son errores de gente tonta: son atajos que funcionan en la conversación y fallan en la verdad. El hombre de paja evita el argumento real porque es más fácil vencer al que inventaste. El ad hominem ahorra evaluar la evidencia porque descalificar a la persona es más rápido. El falso dilema reduce la complejidad a dos opciones y así hace posible una decisión que, con más opciones, exigiría más trabajo.',
          'El antídoto no es memorizar la lista: es practicar el steelman. Antes de responder, reconstruye la posición contraria en su versión más fuerte, con las premisas que la harían convincente. Si no puedes hacerlo, no entendiste la posición. Y si después de hacerlo sigues en desacuerdo, ahora el desacuerdo es real: sabes exactamente qué premisa rechazas y por qué.',
        ],
        idea: 'Refutar la mejor versión del argumento ajeno no es debilidad: es la única victoria que cuenta.',
        aside: 'Una falacia formal es un error de forma; una falacia informal, un error de pertinencia. Solo la primera se detecta mirando la estructura.',
        source: { label: 'Douglas Walton, Informal Logic (1989); Daniel Kahneman, Pensar rápido, pensar despacio (2011)' },
      },
    ],
    exercises: [
      {
        id: 'reconstruye',
        kind: 'escrito',
        title: 'Reconstruye un argumento ajeno',
        prompt:
          'Elige una opinión con la que estés en desacuerdo. Reconstruye su mejor versión como un argumento explícito: premisas numeradas y conclusión. No incluyas ninguna premisa que el defensor rechazaría.',
        minWords: 150,
        scaffold: [
          '¿Qué conclusión se está defendiendo exactamente?',
          '¿Qué premisas harían falta para que se siga?',
          '¿Qué evidencia sostiene cada premisa?',
        ],
        criteria: [
          'La reconstrucción es caritativa: un defensor podría firmarla.',
          'Distingue premisas empíricas de premisas valorativas.',
          'La conclusión se sigue de las premisas sin saltos.',
        ],
      },
      {
        id: 'steelman',
        kind: 'comparacion',
        title: 'Steelman y punto débil',
        prompt:
          'Toma la reconstrucción anterior y escribe el mejor ataque posible contra ella: no contra sus defensores, contra su premisa más débil. Luego escribe qué evidencia te haría cambiar de opinión.',
        minWords: 200,
        scaffold: [
          '¿Cuál es la premisa que, si cae, derrumba todo?',
          '¿Qué dato la sostiene y qué dato la debilita?',
          '¿Qué estarías dispuesto a aceptar si esa premisa es verdadera?',
        ],
        criteria: [
          'El ataque apunta a una premisa, no a una persona.',
          'No usa falsos dilemas ni generalizaciones.',
          'Formula una condición de refutación propia.',
        ],
      },
    ],
    links: [
      { node: 'conocimiento-testimonio', why: 'Un argumento depende de datos, y los datos casi siempre llegan por testimonio.' },
      { node: 'etica-aplicada', why: 'En ética, el desacuerdo suele estar en premisas valorativas que nadie explicita.' },
      { node: 'demostracion', why: 'La matemática es el caso límite donde la forma del argumento lo es todo.' },
    ],
  },
]
