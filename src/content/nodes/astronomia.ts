import type { BrainNode } from '../types'

export const astronomia: BrainNode[] = [
  {
    id: 'expansion-universo',
    title: 'La expansión del universo',
    theme: 'astronomia',
    subtheme: 'cosmologia',
    minutes: 22,
    tier: 'leccion',
    thesis: 'El universo no se expande hacia nada: la distancia entre todo se estira, y con ella la luz envejece.',
    claim: 'No vemos el universo como es: vemos una grabación que llega con retraso de trece mil millones de años.',
    question: '¿Qué parte de lo que llamas «ahora» es en realidad un archivo?',
    units: [
      {
        id: 'corrimiento-al-rojo',
        title: 'El corrimiento al rojo',
        paragraphs: [
          'Cuando una fuente de luz se aleja, sus ondas se estiran y la luz se ve más roja. Ese efecto Doppler explica el sonido de una ambulancia que pasa, pero la expansión cosmológica no es exactamente eso: las galaxias no se mueven a través del espacio, es el espacio entre ellas el que se estira. Esa distinción parece técnica y no lo es: si la expansión fuera movimiento, el universo tendría un centro y un borde hacia el que las cosas se alejan. No lo tiene.',
          'En 1929, Edwin Hubble observó que las galaxias se alejan a una velocidad proporcional a su distancia. La constante de proporcionalidad, H₀, se estima hoy entre 67 y 73 km/s por megapársec, según el método. Justamente esa discrepancia, la «tensión de Hubble», es uno de los problemas abiertos de la cosmología: dos mediciones rigurosas que no coinciden suelen anunciar física nueva o un error sistemático todavía no identificado.',
        ],
        idea: 'El universo no se expande dentro de un espacio: el espacio es lo que se expande.',
        aside: 'Un megapársec son 3,26 millones de años luz. A esa escala, una velocidad de 70 km/s es una expansión lentísima: el espacio tarda miles de millones de años en duplicar una distancia.',
        source: { label: 'Edwin Hubble, «A relation between distance and radial velocity among extra-galactic nebulae» (1929); Planck Collaboration (2018)' },
      },
      {
        id: 'universo-con-historia',
        title: 'Un universo con historia',
        paragraphs: [
          'Si el universo se expande, hace más tiempo estaba más comprimido y más caliente. Eso no es una metáfora: la radiación de fondo de microondas, descubierta por Penzias y Wilson en 1965, es la luz de un universo joven que se enfrió lo suficiente para volverse transparente. Las pequeñas anisotropías de esa radiación son el mapa de densidad del que nacieron las galaxias.',
          'El modelo estándar combina expansión, materia, materia oscura y energía oscura. Su edad es de unos 13.800 millones de años. Ese número no se deduce de una sola observación: emerge de ajustar varios conjuntos de datos independientes (fondo de microondas, supernovas, estructura a gran escala). La cosmología moderna es un ejemplo de cómo varias mediciones imperfectas pueden converger en una historia coherente, y de cómo esa coherencia no equivale a certeza final.',
        ],
        idea: 'La historia del universo se reconstruye como se reconstruye una casa: por las huellas que dejó en lo que quedó de ella.',
        aside: 'La radiación de fondo tiene una temperatura de 2,7 K: es el eco térmico de un universo que era una sopa de partículas.',
        source: { label: 'Arno Penzias & Robert Wilson (1965); Planck Collaboration, «Planck 2018 results»' },
      },
      {
        id: 'materia-energia-oscura',
        title: 'Lo que no vemos y lo que no entendemos',
        paragraphs: [
          'Las estrellas en las galaxias giran demasiado rápido para la masa que vemos. La materia oscura es el nombre de lo que falta: no emite luz, pero gravita. No es una hipótesis caprichosa: hay curvas de rotación, lentes gravitacionales y estructura a gran escala que no se explican sin ella. Aun así, después de décadas de búsqueda, no sabemos qué es. Eso debería incomodarnos más de lo que nos incomoda.',
          'La energía oscura es todavía más extraña: la expansión no se está frenando, se acelera. El descubrimiento de 1998, premio Nobel de 2011, obligó a introducir una componente que actúa como una presión negativa. Podría ser una constante cosmológica, un campo dinámico o un síntoma de que la relatividad general falla a escalas enormes. «Oscuro» no significa misterioso: significa que no vemos su naturaleza, solo su efecto.',
        ],
        idea: 'El 95% del universo recibe un nombre que describe nuestra ignorancia, no su contenido.',
        aside: 'La materia ordinaria representa cerca del 5% del contenido del universo. Todo lo que hemos visto con telescopios es una minoría.',
        source: { label: 'Riess et al. (1998); Perlmutter et al. (1999); Vera Rubin, «Rotation of the Andromeda Nebula» (1970)' },
      },
      {
        id: 'expansion-no-movimiento-local',
        title: 'La expansión no rompe lo que está atado',
        paragraphs: [
          'Si todo se expande, ¿por qué no se separan tus manos, la Tierra y la Vía Láctea? Porque la expansión es una solución de gran escala: en regiones ligadas por gravedad, el sistema ya colapsó y no participa. La Vía Láctea y Andrómeda se acercan, no se alejan. La expansión se nota entre cúmulos no ligados, donde la distancia es tan grande que la gravedad no puede imponerse.',
          'Los horizontes son la otra cara. Como la luz tiene velocidad finita y el espacio se estira, hay regiones que nunca podremos observar y regiones que vemos como eran, no como son. El universo observable no es el universo entero: es la parte cuya luz tuvo tiempo de alcanzarnos. Nuestro mapa es un cono de pasado, no una fotografía del presente. Toda cosmología es, en el fondo, arqueología de la luz.',
        ],
        idea: 'La expansión ocurre entre las cosas no ligadas; lo ligado se defiende con gravedad.',
        aside: 'Las galaxias lejanas que vemos con corrimiento al rojo alto están hoy mucho más lejos que la distancia que recorrió su luz. La distancia cosmológica no es una distancia física intuitiva.',
        source: { label: 'Steven Weinberg, The First Three Minutes (1977); Tamara Davis & Charles Lineweaver, «Expanding Confusion» (2004)' },
      },
    ],
    exercises: [
      {
        id: 'explica-sin-metafora-falsa',
        kind: 'escrito',
        title: 'Explícalo sin metáfora falsa',
        prompt:
          'Explica la expansión del universo a alguien de doce años sin usar la metáfora del globo, la explosión o el «espacio que se infla como un pastel». Después escribe qué parte de tu explicación sigue siendo una metáfora.',
        minWords: 200,
        scaffold: [
          '¿Qué significa que una distancia cambie sin que nada se mueva dentro?',
          '¿Cómo se nota la expansión en la luz?',
          '¿Qué no puede explicar tu explicación?',
        ],
        criteria: [
          'No hay centro ni borde en la explicación.',
          'Distingue movimiento local de expansión del espacio.',
          'Reconoce el límite de la analogía final.',
        ],
      },
      {
        id: 'ley-de-hubble',
        kind: 'practica',
        title: 'La ley de Hubble a mano',
        prompt:
          'Con una tabla de cinco galaxias (distancia en Mpc y velocidad en km/s), calcula la pendiente por tramos y estima H₀. Discute por qué distintos pares dan valores distintos y qué haría falta para reducir el error.',
        minWords: 150,
        scaffold: [
          '¿Qué unidades necesitas y cómo se cancelan?',
          '¿Qué galaxia distorsiona más el ajuste?',
          '¿Qué fuentes de error hay en la distancia y en la velocidad?',
        ],
        criteria: [
          'El cálculo es explícito y las unidades son coherentes.',
          'Se comparan al menos tres estimaciones.',
          'Se identifica una fuente de error sistemático.',
        ],
      },
      {
        id: 'escala-cosmica',
        kind: 'conexion',
        title: 'La escalera de distancias',
        prompt:
          'Construye una escalera de escalas: Tierra, Luna, Sistema Solar, estrella cercana, centro galáctico, galaxia vecina, cúmulo, borde observable. Para cada peldaño, indica qué método permite medir la distancia y qué supone ese método.',
        minWords: 150,
        scaffold: [
          '¿Qué cambia entre medir a un metro y medir a un millón de años luz?',
          '¿Qué calibración conecta un peldaño con el siguiente?',
          '¿Dónde es más frágil la cadena?',
        ],
        criteria: [
          'Al menos seis peldaños con método asociado.',
          'Cada método tiene una suposición explícita.',
          'Identifica el eslabón más débil de la cadena.',
        ],
      },
    ],
    links: [
      { node: 'espectros', why: 'El corrimiento al rojo se mide leyendo líneas espectrales.' },
      { node: 'zona-habitable', why: 'La historia cósmica define cuándo y dónde puede haber planetas habitables.' },
      { node: 'entropia', why: 'La flecha del tiempo cósmico es también una historia de entropía.' },
    ],
  },
  {
    id: 'espectros',
    title: 'Leer la luz',
    theme: 'astronomia',
    subtheme: 'astrofisica',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Casi todo lo que sabemos del cielo lo sabemos leyendo luz que no tocamos.',
    claim: 'Una línea oscura en un espectro es una huella química a millones de años de distancia.',
    question: '¿Qué más podrías deducir de algo si solo tuvieras su luz?',
    units: [
      {
        id: 'espectroscopia',
        title: 'La luz tiene huellas',
        paragraphs: [
          'Un prisma separa la luz en colores, pero un espectroscopio revela algo más: líneas brillantes y oscuras en posiciones muy específicas. Cada elemento absorbe y emite en longitudes de onda propias, como un código de barras. El helio se descubrió en el Sol antes de encontrarse en la Tierra, precisamente porque su espectro apareció en la luz solar. La astronomía es la única ciencia donde el objeto de estudio nunca se toca.',
          'La forma del espectro también informa. La radiación de un cuerpo negro depende de su temperatura: un objeto más caliente emite más y en longitudes más cortas. Las líneas de absorción sobre ese continuo revelan la composición de la atmósfera estelar y su movimiento. Un desplazamiento de las líneas hacia el rojo indica alejamiento; hacia el azul, acercamiento. Con un solo espectro se puede saber qué es, a qué temperatura y a qué velocidad va.',
        ],
        idea: 'La luz es un mensajero que trae su propio informe químico y su propia velocidad.',
        aside: 'Las líneas de Fraunhofer del Sol se conocieron antes de que se entendiera su origen. La técnica precedió a la teoría, como casi siempre.',
        source: { label: 'Cecilia Payne-Gaposchkin, Stellar Atmospheres (1925); Otto Struve, Elementary Astronomy (1959)' },
      },
      {
        id: 'distancias',
        title: 'La escalera de distancias',
        paragraphs: [
          'La paralaje es el método más directo: al observar una estrella desde dos posiciones opuestas de la órbita terrestre, se mide un pequeño desplazamiento angular. Ese ángulo da la distancia. Funciona hasta unos miles de pársecs; más allá, el desplazamiento es demasiado pequeño. Para ir más lejos se usan «candelas estándar»: objetos cuya luminosidad intrínseca se conoce, de modo que su brillo aparente revela la distancia.',
          'Cada peldaño de la escalera se calibra con el anterior, y eso hace que los errores se acumulen. Las Cefeidas permitieron a Hubble medir galaxias; las supernovas tipo Ia permitieron descubrir la aceleración de la expansión. Cuando una calibración cambia, cambia toda la escala. Por eso la cosmología depende tanto de la metrología: medir el universo es, sobre todo, medir con honestidad los errores de tus reglas.',
        ],
        idea: 'La distancia en astronomía no se mide: se deduce de una cadena de supuestos calibrados.',
        aside: 'El satélite Gaia midió la paralaje de casi dos mil millones de estrellas. Esa base de datos recalibró buena parte de la escalera de distancias.',
        source: { label: 'ESA Gaia Collaboration, «Gaia Data Release 3» (2022); Wendy Freedman et al., «The Hubble Constant» (2001)' },
      },
    ],
    exercises: [
      {
        id: 'espectro-casero',
        kind: 'practica',
        title: 'Tu espectro casero',
        prompt:
          'Con un CD o un prisma, descompón la luz de una lámpara, una vela y una pantalla. Registra qué colores ves y cómo se distribuyen. Intenta explicar la diferencia por temperatura y composición.',
        minWords: 150,
        scaffold: [
          '¿Qué colores dominan en cada fuente?',
          '¿La luz es continua o tiene líneas?',
          '¿Qué conclusión puedes sacar y cuál no?',
        ],
        criteria: [
          'Describe lo observado antes de interpretarlo.',
          'Relaciona el color con la temperatura de la fuente.',
          'Reconoce un límite de la observación casera.',
        ],
      },
      {
        id: 'deduccion-inversa',
        kind: 'escrito',
        title: 'Deducción inversa',
        prompt:
          'Elige un objeto celeste. Escribe qué puedes inferir teniendo solo su luz: composición, temperatura, movimiento, distancia. Para cada inferencia, indica el método y la suposición que lo sostiene.',
        minWords: 180,
        scaffold: [
          '¿Qué parte del espectro necesitas?',
          '¿Qué información no puede darte la luz?',
          '¿Qué supuesto podría ser falso?',
        ],
        criteria: [
          'Al menos tres propiedades deducidas.',
          'Cada una tiene método y supuesto explícitos.',
          'Identifica algo que la luz no puede revelar.',
        ],
      },
    ],
    links: [
      { node: 'expansion-universo', why: 'El corrimiento al rojo se mide con líneas espectrales.' },
      { node: 'orbita', why: 'La dinámica orbital permite pesar objetos que no emiten luz.' },
    ],
  },
  {
    id: 'zona-habitable',
    title: 'La zona habitable',
    theme: 'astronomia',
    subtheme: 'astrobiologia',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'La zona habitable es una condición necesaria para la vida como la conocemos, no una promesa de vida.',
    claim: 'Encontrar un planeta en la zona habitable no es encontrar vida: es encontrar un lugar donde podríamos preguntarnos si la hay.',
    question: '¿Qué tendría que pasar para que creyeras que hay vida en otro planeta?',
    units: [
      {
        id: 'agua-liquida-condiciones',
        title: 'Agua líquida y sus condiciones',
        paragraphs: [
          'La zona habitable es el rango de distancias a una estrella donde el agua puede ser líquida en la superficie de un planeta rocoso, dada una atmósfera. Es un concepto útil y burdo: depende del tipo de estrella, de la atmósfera, de la reflectividad, de la actividad estelar. Una estrella enana roja tiene una zona habitable muy cercana, pero sus planetas suelen estar acoplados por marea: un hemisferio siempre de día y otro siempre de noche.',
          'Hay más condiciones: un campo magnético que desvíe partículas, una atmósfera que regule la temperatura, tectónica que recicle carbono, estabilidad orbital. La Tierra no es habitable solo por estar a la distancia correcta; es habitable por una combinación de procesos que llevan miles de millones de años funcionando. La zona habitable es el primer filtro, no el certificado final.',
        ],
        idea: 'La habitabilidad no es una ubicación: es un proceso que se mantiene.',
        aside: 'El «efecto invernadero desbocado» de Venus y la pérdida de atmósfera de Marte muestran que un planeta puede estar en la zona y no ser habitable.',
        source: { label: 'James Kasting et al., «Habitable Zones around Main Sequence Stars» (1993)' },
      },
      {
        id: 'biosignaturas',
        title: 'Biosignaturas y falsos positivos',
        paragraphs: [
          'Una biosignatura es una observación que sugiere vida, no una prueba de vida. El oxígeno es el ejemplo clásico: en la Tierra es producido por fotosíntesis, pero puede generarse abióticamente por fotólisis del agua. El metano también puede tener origen geológico. La estrategia seria no es buscar una señal aislada, sino un desequilibrio químico que no se explique sin un metabolismo.',
          'La detección de una biosignatura exigirá estadística y escepticismo. Con un solo planeta y un solo instrumento, una anomalía es una hipótesis, no un descubrimiento. Los anuncios de «vida en Venus» por fosfina en 2020 son un buen recordatorio: la señal se debilitó y la explicación abiótica ganó terreno. En astrobiología, el entusiasmo es un riesgo metodológico: la comunidad que quiere encontrar vida debe diseñar primero el experimento que podría demostrar que no hay.',
        ],
        idea: 'Una biosignatura no es un hallazgo: es una hipótesis que sobrevivió a sus explicaciones aburridas.',
        aside: 'El «gran filtro» es una especulación: si la vida es común, ¿por qué no vemos civilizaciones? No hay datos suficientes para responder, solo para formular mejor la pregunta.',
        source: { label: 'NASA Astrobiology Strategy (2015); Greaves et al., «Phosphine gas in the cloud decks of Venus» (2020) y sus réplicas' },
      },
    ],
    exercises: [
      {
        id: 'disena-un-planeta',
        kind: 'escrito',
        title: 'Diseña un planeta',
        prompt:
          'Elige una estrella (tipo, tamaño, actividad) y un planeta (órbita, masa, atmósfera). Predice si podría tener agua líquida y qué condiciones lo impedirían. Escribe dos observaciones que falsificarían tu predicción.',
        minWords: 200,
        scaffold: [
          '¿Cuánta energía recibe y cómo la redistribuye?',
          '¿Qué pasa con la atmósfera a lo largo del tiempo?',
          '¿Qué observación distinguiría tu escenario de otro?',
        ],
        criteria: [
          'Las condiciones son coherentes entre sí.',
          'Identifica al menos dos factores limitantes.',
          'Propone observaciones falsables.',
        ],
      },
      {
        id: 'biosignatura-falsa',
        kind: 'hipotesis',
        title: 'La biosignatura que se cae',
        prompt:
          'Elige una posible biosignatura y escribe el mejor caso para la vida. Después escribe el mejor caso abiótico. ¿Qué medición adicional te haría decidir?',
        minWords: 150,
        scaffold: [
          '¿Qué proceso biológico la produce?',
          '¿Qué proceso geológico o fotoquímico podría imitarla?',
          '¿Qué resolución o instrumento falta?',
        ],
        criteria: [
          'Ambas explicaciones son técnicamente plausibles.',
          'La medición decisiva es concreta.',
          'No confunde ausencia de explicación con presencia de vida.',
        ],
      },
    ],
    links: [
      { node: 'espectros', why: 'Las biosignaturas se buscan leyendo espectros de atmósferas lejanas.' },
      { node: 'expansion-universo', why: 'La historia del universo determina cuándo aparecen los elementos de la vida.' },
      { node: 'seleccion-natural', why: 'La vida, donde sea, estaría sujeta a evolución.' },
    ],
  },
  {
    id: 'orbita',
    title: 'Caer con estilo',
    theme: 'astronomia',
    subtheme: 'exploracion',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Poner algo en órbita no es escapar de la gravedad: es caer con la suficiente velocidad lateral para no llegar nunca.',
    claim: 'La distancia a Marte no se mide en kilómetros: se mide en energía.',
    question: '¿Qué estás intentando escapar en vez de orbitar?',
    units: [
      {
        id: 'caida-lateral',
        title: 'Caída lateral',
        paragraphs: [
          'Newton lo explicó con un cañón en una montaña: si disparas lo bastante fuerte, la bala cae pero la Tierra se curva debajo de ella, y nunca toca el suelo. Eso es una órbita: una caída libre permanente con velocidad tangencial. La velocidad orbital baja depende de la altura y la masa del cuerpo; la velocidad de escape es √2 veces mayor. Escapar no es «ir más alto»: es tener energía suficiente para que la curva nunca cierre.',
          'El problema real de los viajes espaciales es el presupuesto de delta-v: cada cambio de velocidad cuesta combustible, y el combustible pesa. Por eso los cohetes son casi todo tanque y se separan por etapas: tirar la estructura que ya no necesitas es más eficiente que cargarla. Para ir a Marte no basta con apuntar: hay que esperar la ventana de transferencia, una alineación orbital que ocurre cada veintiséis meses, y calcular una trayectoria de mínima energía.',
        ],
        idea: 'El espacio no es lejos: es caro. La moneda es la velocidad que hay que cambiar.',
        aside: 'La maniobra de Hohmann es la transferencia de mínima energía entre dos órbitas circulares. Tarda más, pero gasta menos. La exploración espacial es una negociación entre tiempo y combustible.',
        source: { label: 'Isaac Newton, Principia (1687); NASA, «Basics of Space Flight»' },
      },
      {
        id: 'costo-humano',
        title: 'El costo humano',
        paragraphs: [
          'Un viaje a Marte no es un problema de distancia, es un problema de sistemas. Radiación cósmica y solar sin magnetosfera protectora, pérdida de masa ósea y muscular por microgravedad, aislamiento durante años, ciclos de sueño alterados, y la imposibilidad de una evacuación médica. Cada uno de esos factores tiene soluciones parciales y costos que se acumulan. La pregunta no es «¿podemos ir?», sino «¿qué tenemos que aceptar que le pase a la tripulación?».',
          'El retorno es el problema más difícil. Enviar suministros a Marte es caro; producir combustible en el lugar (ISRU) requiere infraestructura que hay que enviar antes. Por eso los planes serios incluyen misiones de preposición, hábitats previos y una ventana de retorno que no se puede perder. La exploración espacial es un ejercicio de logística y de ética: quién decide el riesgo y quién lo asume. La épica del lanzamiento oculta la parte interesante, que es la arquitectura de la supervivencia.',
        ],
        idea: 'La misión no termina al llegar: termina cuando todos vuelven, o cuando alguien decide que no vuelven.',
        aside: 'El delta-v desde la superficie terrestre a la órbita baja es de unos 9,4 km/s. Desde órbita baja a la superficie de Marte, unos 4,5 km/s adicionales, sin contar el aterrizaje.',
        source: { label: 'NASA Human Research Program, «Mars Mission Risks»; SpaceX, «Starship Users Guide» (2020)' },
      },
    ],
    exercises: [
      {
        id: 'presupuesto-delta-v',
        kind: 'practica',
        title: 'Presupuesto de delta-v',
        prompt:
          'Con datos aproximados, construye un presupuesto de delta-v para llegar a la Luna y para llegar a Marte. Identifica los tres tramos que más combustible consumen y explica por qué. No necesitas precisión: necesitas orden de magnitud y supuestos explícitos.',
        minWords: 150,
        scaffold: [
          '¿Qué incluye cada tramo además de la velocidad final?',
          '¿Por qué las etapas mejoran el presupuesto?',
          '¿Dónde se pierde más energía y por qué?',
        ],
        criteria: [
          'El presupuesto distingue tramos.',
          'Los supuestos están escritos.',
          'Se explica el costo de cargar combustible.',
        ],
      },
      {
        id: 'mision-imposible',
        kind: 'escrito',
        title: 'La misión imposible',
        prompt:
          'Diseña una misión tripulada de ida y vuelta a Marte en diez líneas de arquitectura. Luego elige el punto de fallo que consideras más probable y explica cómo lo mitigarías. ¿Qué riesgo no mitigarías y por qué?',
        minWords: 180,
        scaffold: [
          '¿Cuánto tarda y qué necesita la tripulación?',
          '¿Qué se envía antes y qué se produce allá?',
          '¿Quién decide si se aborta la misión?',
        ],
        criteria: [
          'La arquitectura incluye ida, estancia y retorno.',
          'El punto de fallo tiene mitigación concreta.',
          'Reconoce un riesgo residual y quién lo asume.',
        ],
      },
    ],
    links: [
      { node: 'expansion-universo', why: 'Las distancias cósmicas son un problema de escala; las orbitales, de energía.' },
      { node: 'zona-habitable', why: 'La exploración busca condiciones de habitabilidad a un costo humano enorme.' },
      { node: 'fractura', why: 'Los sistemas de una nave fallan por fatiga y por el punto que no se inspeccionó.' },
    ],
  },
]
