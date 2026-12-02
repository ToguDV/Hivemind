import type { BrainNode } from '../types'

export const arte: BrainNode[] = [
  {
    id: 'escultura-masa-vacio',
    title: 'Escultura: masa y vacío',
    theme: 'arte',
    subtheme: 'escultura',
    minutes: 22,
    tier: 'leccion',
    thesis: 'Esculpir es quitar: el vacío no rodea la obra, la compone.',
    claim: 'Una escultura no ocupa el espacio: lo organiza.',
    question: '¿Qué estás quitando para que tu obra tenga forma?',
    units: [
      {
        id: 'masa-peso-gravedad',
        title: 'Masa, peso y gravedad',
        paragraphs: [
          'Una escultura es el único arte que comparte tu espacio y tu gravedad. No la miras desde un punto fijo: la rodeas, la esquivas, la ves cambiar de silueta. Esa presencia física es su material principal. El peso de una piedra no es un dato técnico: es el argumento de la obra. Una escultura que flota dice algo distinto de una que aplasta, incluso si la forma es la misma.',
          'Brancusi pulió la piedra hasta quitarle la textura del oficio y dejarla como una idea de forma. Giacometti, en cambio, hizo figuras tan delgadas que parecen a punto de desaparecer: el peso no está en la masa sino en la tensión de lo que se sostiene. Ninguno de los dos ilustra una teoría; cada uno construye una relación distinta entre cuerpo, materia y gravedad. La escultura no representa el peso: lo hace ocurrir.',
        ],
        idea: 'La forma dice qué es; el peso dice qué le pasa a tu cuerpo cuando está cerca.',
        aside: 'El pedestal no es un mueble: es un marco que separa la obra del mundo y le dice al espectador desde dónde debe mirar. Quitarlo también es una decisión escultórica.',
        source: { label: 'Rosalind Krauss, Passages in Modern Sculpture (1977)' },
      },
      {
        id: 'vacio-negativo',
        title: 'El vacío como material',
        paragraphs: [
          'Henry Moore perforó sus esculturas para que el hueco fuera parte de la forma. En una escultura tradicional, el aire alrededor es fondo; en una con agujeros, el aire atraviesa la obra y se vuelve figura. El negativo no es ausencia: es una forma que el ojo completa y que la luz recorre. Un buen agujero no distrae; organiza la lectura de la masa que lo rodea.',
          'La luz también es material. Un pliegue profundo no existe visualmente hasta que una sombra lo revela. Por eso la ubicación de una escultura al aire libre no es un detalle de instalación: es parte del diseño. La misma pieza bajo el sol del mediodía y bajo una lámpara lateral son dos obras distintas. El escultor no solo modela materia; modela las condiciones en las que la materia se vuelve visible.',
        ],
        idea: 'El vacío no es lo que falta: es lo que deja entrar la luz.',
        aside: 'En arquitectura se habla de «espacio negativo» para el volumen que queda entre edificios. La escultura moderna lo convirtió en objeto: el hueco es la obra.',
        source: { label: 'Henry Moore, «Notes on Sculpture» (1937); Georges Didi-Huberman, Lo que vemos, lo que nos mira (1992)' },
      },
      {
        id: 'escala-y-cuerpo',
        title: 'Escala y cuerpo',
        paragraphs: [
          'La escala no es un número: es una relación con el cuerpo del espectador. Una figura de diez centímetros se sostiene en la mano; una de tres metros te obliga a levantar la vista. La misma forma, en dos escalas, produce dos experiencias políticas distintas: la intimidad y la autoridad. Los monumentos lo saben. Por eso las estatuas ecuestres de los dictadores son gigantes: no representan poder, lo administran espacialmente.',
          'La escultura site-specific da un paso más: la obra no se instala en un lugar, se define por él. Richard Serra colocó chapas de acero curvas que obligan a caminar por un pasillo estrecho y a perder la orientación. La experiencia no está en la pieza: está en el cuerpo que la atraviesa. Ahí la escultura deja de ser un objeto para mirar y se convierte en una coreografía impuesta al espectador.',
        ],
        idea: 'La escala es la primera decisión política de una obra: decide quién domina el espacio.',
        aside: 'Una maqueta y un monumento pueden ser idénticos en proporción y opuestos en significado. Lo que cambia es la relación con el cuerpo.',
        source: { label: 'Richard Serra, «Tilted Arc» (1981); Gaston Bachelard, La poética del espacio (1957)' },
      },
      {
        id: 'modelado-ensamblaje',
        title: 'Del modelado al ensamblaje',
        paragraphs: [
          'Hay dos gestos fundamentales: añadir y quitar. El modelado en arcilla añade materia y permite corregir; la talla en piedra o madera quita y no perdona. Esa diferencia técnica produce estéticas distintas: la arcilla tiende al detalle y a la curva, la talla al bloque y a la contención. Miguel Ángel decía que la figura ya estaba dentro del mármol y que su trabajo era liberarla; es una metáfora, pero describe bien la disciplina de la sustracción.',
          'El siglo XX añadió un tercer gesto: elegir. El readymade de Duchamp traslada la decisión del taller al criterio: un urinario firmado se convierte en obra porque cambia el marco de lectura. El ensamblaje y la instalación continúan esa lógica: la obra es una relación entre objetos, no una forma esculpida. La pregunta ya no es «¿cómo lo hago?», sino «¿qué hace que esto cuente como obra?». Y esa pregunta es, otra vez, sobre el vacío entre las cosas.',
        ],
        idea: 'Tallar es obedecer al material; ensamblar es obedecer a la relación.',
        aside: 'La «verdad de los materiales»: no pintar madera para que parezca mármol. El modernismo la convirtió en programa, aunque buena parte del arte anterior hizo justo lo contrario.',
        source: { label: 'Marcel Duchamp, «The Creative Act» (1957); Clement Greenberg, Art and Culture (1961)' },
      },
    ],
    exercises: [
      {
        id: 'resta',
        kind: 'practica',
        title: 'Resta',
        prompt:
          'Toma un material que se pueda quitar (jabón, arcilla, espuma, madera blanda, una barra de mantequilla). Define una forma antes de empezar y quita solo, sin añadir. Fotografía tres estados. Escribe qué decidiste no quitar y por qué.',
        minWords: 180,
        scaffold: [
          '¿Qué forma estabas buscando y en qué momento cambió?',
          '¿Qué parte del material te impuso una decisión?',
          '¿Cuándo supiste que estaba terminada?',
        ],
        criteria: [
          'La forma se define antes de empezar.',
          'Hay tres estados documentados.',
          'Se reconoce una decisión tomada por el material, no solo por la idea.',
        ],
      },
      {
        id: 'el-vacio-de-tu-espacio',
        kind: 'escrito',
        title: 'El vacío de tu espacio',
        prompt:
          'Elige un espacio que uses todos los días. Analízalo como una escultura: qué masas lo organizan, qué vacíos lo hacen habitable, cómo te obliga a moverte. Propón una intervención mínima que cambie la lectura del espacio.',
        minWords: 180,
        scaffold: [
          '¿Qué llena el espacio y qué lo deja respirar?',
          '¿Dónde te detienes y por qué?',
          '¿Qué pasaría si quitaras un objeto en lugar de añadir uno?',
        ],
        criteria: [
          'Usa conceptos de masa, vacío y recorrido.',
          'La intervención es mínima y concreta.',
          'Predice un efecto en el cuerpo, no solo en la estética.',
        ],
      },
      {
        id: 'dos-miradas',
        kind: 'comparacion',
        title: 'Dos esculturas',
        prompt:
          'Compara dos esculturas que puedas ver en persona o en buenas imágenes: una que te atraiga y una que te resista. Analiza masa, vacío, escala y recorrido. ¿Qué hace cada una con tu cuerpo?',
        minWords: 200,
        scaffold: [
          '¿Desde dónde se supone que debes mirarla?',
          '¿Qué hace con el pedestal y el suelo?',
          '¿Qué emoción produce el peso o la ligereza?',
        ],
        criteria: [
          'Se comparan las cuatro dimensiones en ambas obras.',
          'No se juzga solo el gusto personal.',
          'Se identifica una decisión formal con efecto en el espectador.',
        ],
      },
    ],
    links: [
      { node: 'luz-arquitectura', why: 'La escultura y la arquitectura comparten el trabajo con masa, vacío y luz.' },
      { node: 'fractura', why: 'La materia resiste: su límite es parte del lenguaje escultórico.' },
      { node: 'perspectiva', why: 'La mirada se construye: la escultura también decide desde dónde se ve.' },
    ],
  },
  {
    id: 'perspectiva',
    title: 'La perspectiva',
    theme: 'arte',
    subtheme: 'pintura',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La perspectiva no copia el mundo: construye un punto de vista, y con él, un espectador.',
    claim: 'Toda imagen en perspectiva te está diciendo dónde debes estar parado.',
    question: '¿Desde dónde te pide mirar la imagen que más te gusta?',
    units: [
      {
        id: 'punto-de-fuga',
        title: 'El punto de fuga como política',
        paragraphs: [
          'La perspectiva lineal se formalizó en el Renacimiento italiano: líneas paralelas en el espacio se encuentran en un punto de fuga, y ese punto define la posición del espectador. Alberti comparó el cuadro con una ventana abierta. La metáfora es poderosa y engañosa: una ventana no organiza la escena, pero un punto de fuga sí. Elige quién está en el centro, qué se agranda y qué se subordina.',
          'Por eso la perspectiva fue mucho más que una técnica: fue una forma de construir autoridad visual. Una escena religiosa con el punto de fuga en el altar coloca al espectador en el lugar correcto para recibir el mensaje. Cuando la pintura moderna abandonó la perspectiva, no abandonó la ilusión por ignorancia: la abandonó porque quería otro tipo de espectador, uno que mirara la superficie y no a través de ella.',
        ],
        idea: 'El punto de fuga es una instrucción de montaje: te dice dónde pararte.',
        aside: 'La perspectiva de dos y tres puntos no es más «real»: cada sistema resuelve un problema distinto de proyección sobre un plano.',
        source: { label: 'Leon Battista Alberti, De pictura (1435); Erwin Panofsky, La perspectiva como forma simbólica (1927)' },
      },
      {
        id: 'cuando-la-pintura-se-cansa',
        title: 'Cuando la pintura se cansó',
        paragraphs: [
          'Cézanne empezó a tratar el espacio como una construcción de planos de color, no como una ventana. El cubismo llevó la lógica al extremo: mostrar varias vistas a la vez, renunciar a un único punto de vista. Eso no fue un capricho: fue reconocer que el ojo real se mueve, que la memoria del objeto incluye sus lados ocultos, y que la ventana renacentista había convertido al espectador en un ojo inmóvil.',
          'La lección sigue vigente en el diseño y en la fotografía. Toda imagen elige un punto de vista, incluso cuando finge neutralidad. Una foto tomada desde arriba, una cámara a la altura de los ojos de un niño, un plano contrapicado: cada elección produce una relación de poder. Aprender a leer la perspectiva es aprender a preguntar desde dónde se habla, que es la misma pregunta que se hace a un texto.',
        ],
        idea: 'Renunciar a la perspectiva no es renunciar a la mirada: es elegir otra.',
        aside: 'El «punto de vista de nadie» no existe. La imagen más objetiva es la que hace explícitas sus condiciones de producción.',
        source: { label: 'Paul Cézanne, cartas a Émile Bernard (1904); Clement Greenberg, «Modernist Painting» (1960)' },
      },
    ],
    exercises: [
      {
        id: 'dibuja-una-habitacion',
        kind: 'practica',
        title: 'Dibuja una habitación',
        prompt:
          'Dibuja una habitación en perspectiva de un punto. Marca el horizonte, el punto de fuga y la altura de tus ojos. Después cambia la altura del horizonte y observa cómo cambia la sensación de la escena.',
        minWords: 150,
        scaffold: [
          '¿A qué altura están tus ojos en la escena?',
          '¿Qué se agranda y qué se subordina?',
          '¿Cómo cambia la sensación al bajar el horizonte?',
        ],
        criteria: [
          'El horizonte y el punto de fuga están explícitos.',
          'Las líneas de profundidad convergen de forma coherente.',
          'Se describe un efecto psicológico del cambio de altura.',
        ],
      },
      {
        id: 'cambia-el-punto-de-vista',
        kind: 'escrito',
        title: 'Cambia el punto de vista',
        prompt:
          'Elige una imagen que conozcas bien. Describe qué lugar le asigna al espectador. Reimagínala desde otro punto de vista (más alto, más bajo, desde dentro, desde atrás) y explica qué cambia en su significado.',
        minWords: 180,
        scaffold: [
          '¿Quién domina la escena y quién la habita?',
          '¿Qué queda fuera del encuadre?',
          '¿Qué emoción produce el nuevo punto de vista?',
        ],
        criteria: [
          'El análisis identifica el punto de vista original.',
          'La transformación es coherente con la escena.',
          'El cambio de significado es específico, no genérico.',
        ],
      },
    ],
    links: [
      { node: 'luz-arquitectura', why: 'La arquitectura también construye un punto de vista para el cuerpo.' },
      { node: 'escultura-masa-vacio', why: 'La escultura es el caso donde el punto de vista se recorre con el cuerpo.' },
    ],
  },
  {
    id: 'luz-arquitectura',
    title: 'La luz como material',
    theme: 'arte',
    subtheme: 'arquitectura',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La arquitectura no se construye solo con muros: se construye con la luz que esos muros dejan pasar.',
    claim: 'Puedes cambiar por completo un edificio sin mover un solo muro: cambia la luz.',
    question: '¿Qué espacio te cambia el ánimo, y cómo entra la luz en él?',
    units: [
      {
        id: 'luz-material',
        title: 'Un material que no se puede comprar',
        paragraphs: [
          'Louis Kahn preguntaba a los materiales qué querían ser. Con la luz hacía algo parecido: en lugar de iluminar un espacio ya decidido, diseñaba el espacio a partir de cómo la luz iba a entrar. Una ventana alta produce una luz que cae; una claraboya, una luz que desciende; un patio, una luz que cambia con las horas. La apertura no es un hueco en el muro: es el instrumento que da forma a la habitación.',
          'Luis Barragán usaba muros de color para que la luz se tiñera y para que el ojo descansara entre contrastes. Tadao Ando controla la entrada de luz con ranuras y patios mínimos, de modo que la sombra sea tan construida como el muro. En los tres casos, la luz no es un acabado: es estructura perceptiva. Antes de elegir una lámpara, un arquitecto elige qué parte del día entra y cómo.',
        ],
        idea: 'La luz no ilumina el espacio: lo produce.',
        aside: 'La luz natural cambia de color e inclinación a lo largo del día. Un espacio diseñado solo para el mediodía está incompleto la mitad del tiempo.',
        source: { label: 'Louis Kahn, «Silence and Light» (1968); Tadao Ando, «Towards a New Architecture» (1991)' },
      },
      {
        id: 'sombra-y-clima',
        title: 'Sombra, clima y energía',
        paragraphs: [
          'La luz también es calor. En climas cálidos, la arquitectura vernácula usa patios, celosías y muros gruesos para filtrar el sol sin renunciar al aire; en climas fríos, busca captar y retener. Esas soluciones no son decorativas: son física aplicada con siglos de prueba. La arquitectura moderna que ignoró el clima produjo edificios de vidrio que necesitan aire acondicionado para ser habitables, es decir, que gastan energía para corregir su propio diseño.',
          'La sombra tiene mala prensa y es un material de primera. Una sombra bien construida da profundidad, descanso y privacidad; un exceso de luz uniforme aplana el espacio y cansa. Los patios, los aleros, las persianas y los árboles son tecnologías de sombra. Pensar la luz sin pensar la sombra es como pensar el sonido sin el silencio: te queda solo el ruido.',
        ],
        idea: 'La sombra no es la ausencia de diseño: es su otra mitad.',
        aside: 'El «efecto patio»: un espacio abierto y sombreado con vegetación puede bajar varios grados la temperatura percibida sin consumo energético.',
        source: { label: 'Hassan Fathy, Architecture for the Poor (1973); Jan Gehl, Life Between Buildings (1971)' },
      },
    ],
    exercises: [
      {
        id: 'una-ventana',
        kind: 'practica',
        title: 'Una ventana, tres horas',
        prompt:
          'Fotografía la misma ventana a tres horas distintas del día. Anota qué cambia: color, sombras, temperatura, sensación. Luego escribe qué decisión de diseño produjo ese efecto.',
        minWords: 150,
        scaffold: [
          '¿Hacia dónde está orientada?',
          '¿Qué sombra produce y sobre qué superficies?',
          '¿Qué cambiaría con otra apertura?',
        ],
        criteria: [
          'Tres registros con hora y descripción.',
          'Se distingue efecto de orientación y de forma.',
          'Se propone una alteración concreta y su consecuencia.',
        ],
      },
      {
        id: 'rediseno-con-luz',
        kind: 'escrito',
        title: 'Rediseña con luz',
        prompt:
          'Elige una habitación que conozcas. Propón tres cambios que solo afecten la luz (apertura, filtro, color, orientación de los muebles). Para cada uno, predice el efecto en el ánimo y en el uso del espacio.',
        minWords: 180,
        scaffold: [
          '¿Qué actividad se ve favorecida por la luz actual?',
          '¿Dónde falta sombra y dónde sobra?',
          '¿Qué cambio es reversible y cuál no?',
        ],
        criteria: [
          'Los tres cambios son de luz, no de mobiliario decorativo.',
          'Cada uno tiene una predicción y un costo.',
          'Se distingue confort térmico de confort visual.',
        ],
      },
    ],
    links: [
      { node: 'escultura-masa-vacio', why: 'La luz revela la masa: sin sombra no hay volumen.' },
      { node: 'perspectiva', why: 'La arquitectura también construye el punto de vista del espectador.' },
      { node: 'atencion-economia', why: 'El entorno visual determina cuánto puedes concentrarte.' },
    ],
  },
  {
    id: 'ritmo-expectativa',
    title: 'Ritmo y expectativa',
    theme: 'arte',
    subtheme: 'musica',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La música no está en las notas: está en lo que tu oído espera y en el momento en que eso se cumple o se rompe.',
    claim: 'Una nota desafinada es solo una nota que llega cuando tu oído ya había decidido qué venía.',
    question: '¿Qué expectativa tuya está sosteniendo la tensión de esta canción?',
    units: [
      {
        id: 'pulso-y-sincopa',
        title: 'Pulso, compás y síncopa',
        paragraphs: [
          'El pulso es la regularidad que tu cuerpo puede seguir; el compás es la forma de agrupar esos pulsos. Sobre esa cuadrícula, la música coloca acentos y silencios. La síncopa es la acentuación de una parte débil, y su efecto depende de que el oído ya tenga la cuadrícula: sin expectativa de pulso, no hay síncopa, solo ruido. El ritmo no es una propiedad del sonido: es una relación entre el sonido y tu predicción.',
          'El groove aparece cuando la ejecución no coincide exactamente con la cuadrícula. Pequeños adelantos y atrasos producen la sensación de empuje o de arrastre. La música interpretada por humanos está llena de esas desviaciones; la música de máquina puede ser perfecta y sonar plana. La regularidad no basta: hace falta la promesa de una regularidad y su cumplimiento imperfecto.',
        ],
        idea: 'Sin expectativa no hay ritmo: hay solo pulsos.',
        aside: 'El «swing» es una desviación sistemática de las subdivisiones. No es desafinación rítmica: es una convención que el oído aprende.',
        source: { label: 'Leonard Meyer, Emotion and Meaning in Music (1956); David Huron, Sweet Anticipation (2006)' },
      },
      {
        id: 'armonia-probabilidad',
        title: 'La armonía como probabilidad',
        paragraphs: [
          'La armonía tonal funciona con expectativas estadísticas: ciertas progresiones son frecuentes, y el oído aprende a esperarlas. La cadencia dominante-tónica es tan previsible que su resolución se siente como un cierre. La sorpresa consiste en frustrar esa expectativa: una modulación inesperada, un acorde que no resuelve, una nota que se demora. La emoción musical no está en el acorde: está en la distancia entre lo que esperabas y lo que llegó.',
          'Por eso la misma progresión puede sonar cursi o conmovedora según el contexto. La expectativa se construye con lo que ya escuchaste, con tu cultura y con la pieza misma. No hay una respuesta universal: una cadencia que a ti te parece obvia puede ser inesperada para alguien educado en otra tradición. La música es un sistema de probabilidades local, y el placer consiste en verlo fallar en el lugar exacto.',
        ],
        idea: 'La tensión no es una nota: es una promesa pendiente.',
        aside: 'La «cadencia rota» (V–vi) frustra la resolución esperada y produce una sensación de melancolía o de suspensión. El efecto depende de la expectativa previa.',
        source: { label: 'David Huron, Sweet Anticipation (2006); Fred Lerdahl & Ray Jackendoff, A Generative Theory of Tonal Music (1983)' },
      },
    ],
    exercises: [
      {
        id: 'mapa-de-tension',
        kind: 'practica',
        title: 'Mapa de tensión',
        prompt:
          'Elige una canción que te guste. Marca en una línea de tiempo los momentos de tensión y de liberación. Identifica qué recurso produce cada uno (ritmo, armonía, dinámica, textura, letra) y qué expectativa estaba activa.',
        minWords: 150,
        scaffold: [
          '¿Qué te hizo esperar algo?',
          '¿El clímax fue una resolución o una sorpresa?',
          '¿Qué pasaría si quitaras el momento de tensión?',
        ],
        criteria: [
          'Al menos cinco puntos marcados con recurso identificado.',
          'Se distingue tensión armónica de tensión rítmica.',
          'Se explica por qué la resolución funciona.',
        ],
      },
      {
        id: 'rompe-la-expectativa',
        kind: 'escrito',
        title: 'Rompe la expectativa',
        prompt:
          'Toma una melodía muy conocida y cambia una sola nota o duración. Describe el efecto y explica qué expectativa se rompió. Luego prueba a cambiarla de otra manera y compara.',
        minWords: 150,
        scaffold: [
          '¿Qué nota esperabas y por qué?',
          '¿El cambio suena a error o a decisión?',
          '¿Qué necesitaría la pieza para justificar el cambio?',
        ],
        criteria: [
          'El cambio es único y explícito.',
          'La expectativa se explica en términos musicales.',
          'Se compara el efecto con una segunda variante.',
        ],
      },
    ],
    links: [
      { node: 'perspectiva', why: 'La imagen y la música construyen al espectador con expectativas.' },
      { node: 'simetria', why: 'La repetición y la variación son formas de simetría y ruptura.' },
      { node: 'practica-recuperacion', why: 'El oído experto también se entrena con recuperación y exposición repetida.' },
    ],
  },
]
