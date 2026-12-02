import type { BrainNode } from '../types'

export const tecnologia: BrainNode[] = [
  {
    id: 'complejidad-algoritmica',
    title: 'Complejidad algorítmica',
    theme: 'tecnologia',
    subtheme: 'algoritmos',
    minutes: 22,
    tier: 'leccion',
    thesis: 'Un algoritmo no se juzga por funcionar: se juzga por cómo se degrada cuando el mundo crece.',
    claim: 'El código que funciona con diez datos es una opinión. Con un millón, es una teoría.',
    question: '¿Qué parte de tu trabajo se rompería si se multiplicara por cien?',
    units: [
      {
        id: 'contar-operaciones',
        title: 'Contar operaciones, no segundos',
        paragraphs: [
          'La notación O grande no mide tiempo: mide cómo crece el número de operaciones cuando crece la entrada. Un algoritmo lineal hace unas n operaciones; uno cuadrático, unas n²; uno logarítmico, unas log n. La diferencia no se nota con n = 10. Se nota con n = 10⁶, donde n² son un billón de operaciones y n log n son veinte millones. Esa es la razón por la que una decisión de estructura de datos tomada un martes puede definir la arquitectura de un sistema durante años.',
          'La notación esconde constantes que importan en la práctica. Un algoritmo O(n) con un factor gigante puede perder contra uno O(n²) para entradas pequeñas. Por eso la ingeniería seria mide con datos reales y no se limita a recitar la tabla. La teoría te dice hacia dónde crece el costo; la medición te dice dónde estás parado hoy. Confundir una con la otra produce optimizaciones inútiles y arquitecturas frágiles.',
        ],
        idea: 'La complejidad no predice el presente: predice el futuro cuando el presente se multiplica.',
        aside: 'Un bucle dentro de otro bucle no siempre es cuadrático: si el interno recorre un rango constante, el total sigue siendo lineal. Contar es más importante que memorizar.',
        source: { label: 'Thomas Cormen et al., Introduction to Algorithms (4.ª ed., 2022)' },
      },
      {
        id: 'estructuras-compromisos',
        title: 'Estructuras de datos como compromisos',
        paragraphs: [
          'Cada estructura de datos es un contrato con ventajas y deudas. Un array permite acceso instantáneo por índice y es contiguo en memoria, pero insertar al principio cuesta mover todo. Una lista enlazada inserta en O(1), pero recorrerla salta por la memoria y castiga la caché. Una tabla hash responde casi instantáneamente si la función de hash se porta bien, y colapsa si no. Un árbol balanceado ofrece orden y búsqueda logarítmica, a cambio de complejidad de implementación.',
          'Elegir bien exige saber qué operación domina el uso real, no cuál es más elegante. Si lees mucho y escribes poco, un array ordenado con búsqueda binaria puede ser perfecto. Si necesitas orden y actualizaciones frecuentes, el árbol gana. La pregunta «¿cuál es la mejor?» no tiene respuesta sin un perfil de uso. Y el perfil de uso cambia: la estructura que elegiste para el prototipo puede ser la deuda técnica del sistema maduro.',
        ],
        idea: 'No hay estructura de datos mejor: hay estructuras que cobran en el lugar donde tú no miras.',
        aside: 'La localidad de caché explica por qué un array de un millón de enteros suele vencer a una lista enlazada aunque la teoría diga que ambas son O(n).',
        source: { label: 'Jon Bentley, Programming Pearls (1986); Ulrich Drepper, «What Every Programmer Should Know About Memory» (2007)' },
      },
      {
        id: 'lo-que-la-notacion-esconde',
        title: 'Lo que la notación esconde',
        paragraphs: [
          'La O grande describe el peor caso asintótico, en un modelo de máquina ideal. La realidad tiene casos promedio, entradas adversarias, memoria limitada, latencia de red y máquinas en paralelo. Un algoritmo con peor caso horrible puede ser excelente en promedio; uno con buen promedio puede ser atacable con entradas diseñadas. Si un servicio público usa una tabla hash sin protección, un atacante puede generar colisiones y tumbar el sistema sin necesidad de un gran ancho de banda.',
          'También hay un techo físico. La ley de Amdahl recuerda que acelerar una parte del sistema no acelera el todo si el resto sigue secuencial: si el 90% del tiempo es paralelizable, el máximo de mejora es 10×. La latencia de la luz y el costo de mover datos entre países ponen límites que ningún algoritmo elimina. Pensar en complejidad incluye pensar en dónde están los datos, no solo en cómo se procesan.',
        ],
        idea: 'El algoritmo más rápido del mundo sigue esperando a la red.',
        aside: 'Un ataque de denegación por colisiones puede convertir una búsqueda O(1) en O(n) sin tocar el código: solo eligiendo las entradas.',
        source: { label: 'Gene Amdahl, «Validity of the single processor approach» (1967); Scott Crosby & Dan Wallach, «Denial of Service via Algorithmic Complexity Attacks» (2003)' },
      },
    ],
    exercises: [
      {
        id: 'mide-crecimiento',
        kind: 'escrito',
        title: 'Mide el crecimiento',
        prompt:
          'Elige una tarea real (buscar en una lista, encontrar duplicados, ordenar, emparejar personas). Escribe dos enfoques en pseudocódigo y cuenta operaciones para n = 10, 1.000 y 1.000.000. Explica cuál elegirías y con qué condición cambiarías de opinión.',
        minWords: 200,
        scaffold: [
          '¿Cuál es la operación dominante?',
          '¿Qué términos de la cuenta crecen más rápido?',
          '¿Hay constantes que cambian la decisión para n pequeño?',
        ],
        criteria: [
          'Los dos enfoques están descritos sin ambigüedad.',
          'El conteo distingue crecimiento de tiempo de ejecución.',
          'La decisión depende de un perfil de uso, no de una preferencia.',
        ],
      },
      {
        id: 'encuentra-cuello',
        kind: 'practica',
        title: 'Encuentra el cuello de botella',
        prompt:
          'Observa un flujo de trabajo real (una hoja de cálculo, una búsqueda, un proceso manual). Identifica el paso que peor escala y propone una alternativa. Estima el costo actual y el costo nuevo, sin exagerar.',
        minWords: 150,
        scaffold: [
          '¿Qué paso consume más tiempo cuando hay más datos?',
          '¿Está limitado por cómputo, por memoria o por personas?',
          '¿Qué se sacrifica al cambiarlo?',
        ],
        criteria: [
          'Identifica un cuello de botella verificable.',
          'Distingue mejora asintótica de mejora constante.',
          'Nombra un efecto secundario del cambio.',
        ],
      },
      {
        id: 'complejidad-de-tu-dia',
        kind: 'conexion',
        title: 'La complejidad de tu día',
        prompt:
          'Toma tres procesos de tu vida (estudiar, cocinar, organizar un equipo). Describe cómo crece el costo de cada uno cuando se duplica la cantidad de personas o de tareas. ¿Cuál es lineal, cuál cuadrático, cuál se rompe?',
        minWords: 150,
        scaffold: [
          '¿Qué se duplica exactamente?',
          '¿Qué tarea crece más rápido que la escala?',
          '¿Dónde aparece la coordinación como costo oculto?',
        ],
        criteria: [
          'Cada proceso tiene un modelo de crecimiento explícito.',
          'Distingue producción de coordinación.',
          'Señala un punto de quiebre concreto.',
        ],
      },
    ],
    links: [
      { node: 'redes', why: 'La topología de una red es una decisión de complejidad sobre quién alcanza a quién.' },
      { node: 'caos', why: 'La sensibilidad a las condiciones iniciales es otro límite de la predicción.' },
      { node: 'fractura', why: 'Los sistemas fallan por el punto que no se midió, igual que los materiales.' },
    ],
  },
  {
    id: 'redes',
    title: 'La red como sistema',
    theme: 'tecnologia',
    subtheme: 'redes',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Una red no es la suma de sus nodos: es el patrón de quién puede alcanzar a quién.',
    claim: 'En una red, lo que no está conectado no existe, aunque funcione perfectamente.',
    question: '¿Qué se vuelve invisible por cómo está conectado tu entorno?',
    units: [
      {
        id: 'grados-caminos',
        title: 'Grados, caminos y concentradores',
        paragraphs: [
          'Una red se describe por sus nodos y sus conexiones. La cantidad de conexiones de un nodo es su grado; la distancia media entre dos nodos cualesquiera es su diámetro. Muchas redes reales —amistades, citas científicas, rutas aéreas— tienen diámetros sorprendentemente pequeños: seis grados de separación, tres grados entre aeropuertos. La razón es la presencia de concentradores: pocos nodos con muchísimas conexiones y muchos nodos con pocas.',
          'Barabási y Albert mostraron que cuando los nodos nuevos se conectan preferentemente a los que ya tienen muchas conexiones, aparecen distribuciones de grado en ley de potencias: no hay un nodo «típico». Eso tiene una consecuencia política importante: la red no es democrática por ser distribuida. La mayoría de los nodos tiene dos o tres conexiones y unos pocos concentran el tráfico, la información o el poder de intermediación.',
        ],
        idea: 'En una red, la posición vale más que el tamaño.',
        aside: 'La «fortaleza de los lazos débiles» (Granovetter): los conocidos lejanos traen información nueva; los amigos cercanos suelen repetir la que ya tienes.',
        source: { label: 'Albert-László Barabási & Réka Albert, «Emergence of Scaling in Random Networks» (1999); Mark Granovetter (1973)' },
      },
      {
        id: 'robustez-fragilidad',
        title: 'Robustez y fragilidad',
        paragraphs: [
          'Las redes con concentradores son robustas ante fallos aleatorios: si caen nodos al azar, casi seguro son de los muchos con pocas conexiones, y la red sigue conectada. Pero son frágiles ante ataques dirigidos: basta desactivar unos pocos concentradores para fragmentar el sistema. Esa es la firma de internet, de las cadenas de suministro y de las redes financieras. La misma propiedad que las hace resistentes al azar las vuelve vulnerables a la estrategia.',
          'Los sistemas reales también fallan en cascada. Cuando un nodo se cae, su carga se redistribuye entre los vecinos, que pueden sobrecargarse y caer a su vez. Los apagones eléctricos y las corridas bancarias son cascadas. Diseñar para la robustez significa identificar cuellos únicos, añadir redundancia y aceptar que la redundancia tiene costo. No existe un sistema sin punto de fallo; existe un sistema que sabe cuál es y lo vigila.',
        ],
        idea: 'La misma concentración que te protege del ruido te desprotege del adversario.',
        aside: 'Un «punto único de fallo» no siempre es un nodo: puede ser un protocolo, una persona con el conocimiento, un certificado o un proveedor.',
        source: { label: 'Albert-László Barabási, Linked (2002); Duncan Watts, Six Degrees (2003)' },
      },
    ],
    exercises: [
      {
        id: 'dibuja-tu-red',
        kind: 'escrito',
        title: 'Dibuja tu red',
        prompt:
          'Dibuja tu red de personas y recursos: quién te da información, trabajo, apoyo o acceso. Identifica concentradores y puentes. Escribe qué se rompe si desaparece el nodo más conectado y qué se rompe si desaparece un puente.',
        minWords: 150,
        scaffold: [
          '¿Qué nodos tienen más conexiones?',
          '¿Qué nodos conectan grupos que de otro modo no se tocarían?',
          '¿De quién dependes sin tener una alternativa real?',
        ],
        criteria: [
          'Distingue concentrador de puente.',
          'Identifica una dependencia sin redundancia.',
          'Propone una conexión nueva y su costo.',
        ],
      },
      {
        id: 'punto-unico',
        kind: 'practica',
        title: 'Punto único de fallo',
        prompt:
          'Identifica un punto único de fallo en un sistema que usas (tu casa, tu trabajo, tu comunidad digital). Describe el fallo, el impacto en cascada y una redundancia posible. Escribe cuánto costaría la redundancia y quién la pagaría.',
        minWords: 150,
        scaffold: [
          '¿Qué deja de funcionar si eso falla?',
          '¿Qué alternativas existen hoy y por qué no se usan?',
          '¿El costo de la redundancia es menor que el de la falla?',
        ],
        criteria: [
          'El punto de fallo está localizado con precisión.',
          'Describe al menos dos pasos de la cascada.',
          'La redundancia propuesta es concreta y tiene costo.',
        ],
      },
    ],
    links: [
      { node: 'complejidad-algoritmica', why: 'La topología determina cuánto cuesta encontrar algo.' },
      { node: 'roma-sistema', why: 'Los imperios son redes con un centro que concentra la decisión.' },
      { node: 'atencion-economia', why: 'Las redes de información compiten por tu atención como recurso escaso.' },
    ],
  },
  {
    id: 'fractura',
    title: 'Por qué se rompe',
    theme: 'tecnologia',
    subtheme: 'materiales',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Todo material está lleno de grietas; la ingeniería consiste en decidir cuáles no crecerán.',
    claim: 'El vidrio no es frágil porque sea débil: es frágil porque no tiene dónde gastar la energía.',
    question: '¿Dónde está la grieta que estás ignorando en tu proyecto?',
    units: [
      {
        id: 'rigidez-resistencia-tenacidad',
        title: 'Rigidez, resistencia y tenacidad',
        paragraphs: [
          'Tres propiedades que se confunden todo el tiempo. La rigidez (módulo elástico) mide cuánto se deforma un material bajo carga. La resistencia mide cuánto esfuerzo soporta antes de romperse o deformarse de forma permanente. La tenacidad mide cuánta energía absorbe antes de fracturarse. El vidrio es rígido y resistente, pero poco tenaz: se rompe sin deformarse casi nada. El acero es menos rígido y mucho más tenaz: se estira, se dobla y aguanta.',
          'La diferencia está en cómo se propaga una grieta. En un material frágil, la energía del esfuerzo se concentra en la punta de la grieta y la hace avanzar. En un material dúctil, parte de esa energía se disipa deformando el material alrededor, lo que frena la propagación. Por eso un vaso de vidrio se rompe de golpe y una lata de aluminio se abolla: no es que una sea «más fuerte», es que una tiene menos formas de gastar la energía.',
        ],
        idea: 'La fragilidad no es debilidad: es falta de mecanismos para disipar energía.',
        aside: 'La concentración de esfuerzos: un agujero pequeño en una placa puede multiplicar por tres el esfuerzo local. Por eso las ventanas de los aviones son ovaladas.',
        source: { label: 'Michael Ashby & David Jones, Engineering Materials 1 (5.ª ed., 2018)' },
      },
      {
        id: 'fatiga-y-fallo',
        title: 'Fatiga: el fallo que no se ve',
        paragraphs: [
          'Un material puede soportar una carga una vez y romperse después de mil cargas mucho menores. Es la fatiga: la grieta crece lentamente con cada ciclo, hasta que el área resistente ya no alcanza. Los puentes, los aviones y las prótesis se diseñan contando ciclos, no solo cargas máximas. La inspección periódica existe porque el fallo por fatiga es progresivo y silencioso; cuando se nota, ya es tarde.',
          'La ingeniería no elimina el fallo: lo localiza y lo hace predecible. Los factores de seguridad, los fusibles, las uniones diseñadas para romperse antes que la estructura, los planes de mantenimiento, todo eso es «diseño para el fallo». La pregunta madura no es «¿va a fallar?», sino «¿cómo va a fallar, cuándo lo sabremos y qué se lleva por delante?». Un sistema que no puede fallar de forma controlada falla de forma catastrófica.',
        ],
        idea: 'Diseñar para el fallo es más honesto que prometer que no ocurrirá.',
        aside: 'La mayoría de los accidentes estructurales famosos no fueron por un material defectuoso, sino por una carga que el modelo no previó o por una inspección que no se hizo.',
        source: { label: 'John D. Anderson, Fracture Mechanics (3.ª ed., 2005); Henry Petroski, To Engineer Is Human (1985)' },
      },
    ],
    exercises: [
      {
        id: 'prueba-de-papel',
        kind: 'practica',
        title: 'Prueba de papel',
        prompt:
          'Toma una hoja de papel y haz una predicción: dónde empezará a rasgarse si tiras de dos esquinas opuestas. Prueba, documenta el resultado y explica el mecanismo. Repite con un pequeño corte en el borde y compara.',
        minWords: 150,
        scaffold: [
          '¿Dónde se concentra el esfuerzo?',
          '¿Qué diferencia hace un corte previo?',
          '¿Qué propiedad del material explica el resultado?',
        ],
        criteria: [
          'La predicción se escribe antes de la prueba.',
          'El mecanismo se explica en términos de esfuerzo y propagación.',
          'Se compara el caso con y sin defecto inicial.',
        ],
      },
      {
        id: 'disena-con-fallo',
        kind: 'escrito',
        title: 'Diseñar con fallo',
        prompt:
          'Elige un objeto o sistema que uses (una silla, una app, una rutina de trabajo). Describe sus tres modos de fallo más probables, cuál sería catastrófico y qué redundancia o señal temprana añadirías.',
        minWords: 180,
        scaffold: [
          '¿Qué carga soporta y qué lo sobrecarga?',
          '¿Qué falla primero y qué se lleva consigo?',
          '¿Qué señal te avisaría antes del fallo?',
        ],
        criteria: [
          'Distingue fallo gradual de fallo súbito.',
          'Identifica el modo de fallo catastrófico.',
          'Propone una redundancia o inspección concreta.',
        ],
      },
    ],
    links: [
      { node: 'complejidad-algoritmica', why: 'Los sistemas de software también fallan por el punto que no se midió.' },
      { node: 'escultura-masa-vacio', why: 'La escultura trabaja con la resistencia y el peso reales de la materia.' },
      { node: 'entropia', why: 'La fractura es un proceso irreversible: la energía se disipa y no vuelve.' },
    ],
  },
  {
    id: 'affordances',
    title: 'La forma sugiere el gesto',
    theme: 'tecnologia',
    subtheme: 'interfaces',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Una interfaz es buena cuando desaparece: el usuario piensa en su intención, no en tu diseño.',
    claim: 'Si tienes que explicar tu botón, el botón está mal.',
    question: '¿Qué te obliga a pensar una herramienta que usas a diario?',
    units: [
      {
        id: 'affordance-signifier',
        title: 'Affordance, significante y feedback',
        paragraphs: [
          'James Gibson llamó affordance a lo que un entorno ofrece a un organismo: una superficie plana y rígida ofrece la posibilidad de caminar. Donald Norman trasladó la idea al diseño: una silla ofrece sentarse, una perilla ofrece girar, una pantalla táctil ofrece tocar. El problema es que la posibilidad de actuar no siempre es visible. Un pomo que hay que empujar, una puerta que hay que tirar: el objeto permite la acción, pero no la anuncia.',
          'Norman distinguió la affordance del significante: la señal que indica dónde y cómo actuar. La barra de una puerta es un significante; el color de un botón, otro. Y el feedback cierra el circuito: después de actuar, algo debe confirmar que la acción ocurrió. Sin significante, el usuario adivina. Sin feedback, no sabe si acertó. La mayoría de los diseños confusos fallan en uno de esos dos puntos, no en la estética.',
        ],
        idea: 'El usuario no falla: el diseño no le dijo qué hacer.',
        aside: 'Una «puerta normanda» es la puerta con placa para empujar que solo se abre tirando. Es un chiste recurrente porque es un error de significante, no de fabricación.',
        source: { label: 'Donald Norman, The Design of Everyday Things (1988; ed. rev. 2013); James J. Gibson, The Ecological Approach to Visual Perception (1979)' },
      },
      {
        id: 'costo-del-error',
        title: 'El costo del error',
        paragraphs: [
          'Prevenir el error es más barato que corregirlo. Un formulario que no deja enviar datos inválidos es mejor que uno que los acepta y luego devuelve un mensaje genérico. Pero la prevención mal hecha produce fatiga: confirmaciones innecesarias, botones deshabilitados sin explicación, pasos obligatorios que no aportan. La regla práctica es que cada barrera debe justificar el costo de atención que impone. Si el error es reversible, basta con un «deshacer».',
          'El «deshacer» es una de las mejores invenciones de las interfaces porque cambia la relación con el riesgo: puedes explorar sin miedo. Cuando no existe, el usuario se vuelve conservador y el sistema pierde capacidades. La complejidad no desaparece cuando se simplifica la pantalla: se transfiere al usuario o al sistema. Un botón menos puede significar un idioma nuevo que hay que aprender. Esconder no es simplificar; es mover el costo a otro lado.',
        ],
        idea: 'Cada confirmación que añades es una decisión que le quitas al usuario.',
        aside: 'La «deuda de complejidad»: cada opción que añades a una interfaz se paga en todas las pantallas futuras y en todas las preguntas de soporte.',
        source: { label: 'Alan Cooper, About Face (4.ª ed., 2014); Edward Tufte, The Visual Display of Quantitative Information (1983)' },
      },
    ],
    exercises: [
      {
        id: 'audita-una-puerta',
        kind: 'practica',
        title: 'Audita una puerta',
        prompt:
          'Encuentra tres objetos cotidianos que te hayan hecho dudar. Para cada uno, diagnostica: ¿falla la affordance, el significante, el feedback o el mapeo? Propón una corrección mínima y explica qué costo tiene.',
        minWords: 150,
        scaffold: [
          '¿Qué acción permite realmente el objeto?',
          '¿Qué señal te dice cómo usarlo?',
          '¿Qué pasaría si cambias solo esa señal?',
        ],
        criteria: [
          'Usa al menos dos conceptos del marco (affordance, significante, feedback, mapeo).',
          'La corrección es mínima, no un rediseño total.',
          'Reconoce el costo de la corrección.',
        ],
      },
      {
        id: 'tu-friccion',
        kind: 'escrito',
        title: 'Tu fricción recurrente',
        prompt:
          'Describe una fricción que se repite en una herramienta que uses a diario. Cuantifícala: cuántas veces al día, cuántos segundos, cuántos errores. Propón un cambio de diseño y predice qué efecto secundario tendría.',
        minWords: 180,
        scaffold: [
          '¿Qué intención tienes cuando ocurre la fricción?',
          '¿Es un problema de descubrimiento, de memoria o de confirmación?',
          '¿Qué usuarios se beneficiarían y cuáles se perjudicarían?',
        ],
        criteria: [
          'Cuantifica la fricción con una estimación razonada.',
          'El diagnóstico es de diseño, no de actitud del usuario.',
          'Predice un efecto secundario no deseado.',
        ],
      },
    ],
    links: [
      { node: 'fractura', why: 'Un diseño también falla por el punto donde se concentra el esfuerzo del usuario.' },
      { node: 'redes', why: 'La interfaz es la puerta de entrada a una red de servicios y datos.' },
      { node: 'atencion-economia', why: 'Cada decisión de diseño compite por una fracción de atención.' },
    ],
  },
]
