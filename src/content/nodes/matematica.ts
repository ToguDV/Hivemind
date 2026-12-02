import type { BrainNode } from '../types'

export const matematica: BrainNode[] = [
  {
    id: 'demostracion',
    title: 'Demostrar',
    theme: 'matematica',
    subtheme: 'prueba',
    minutes: 22,
    tier: 'leccion',
    thesis: 'Demostrar no es convencer: es hacer que la conclusión no pueda ser de otra manera.',
    claim: 'Un ejemplo no demuestra nada; un contraejemplo lo demuestra todo.',
    question: '¿Qué crees que es verdad solo porque nunca viste lo contrario?',
    units: [
      {
        id: 'que-es-una-prueba',
        title: 'Qué es una prueba',
        paragraphs: [
          'Una prueba parte de axiomas y definiciones, y avanza con pasos que se siguen unos de otros. No es una acumulación de ejemplos, ni una intuición compartida, ni una autoridad que lo dijo. Es una cadena en la que cada eslabón puede ser verificado por cualquiera que acepte el punto de partida. La matemática no es la ciencia de los números: es la ciencia de las consecuencias necesarias de supuestos explícitos.',
          'Eso la vuelve inusual. En otras disciplinas, la evidencia acumulada puede volver una hipótesis prácticamente segura; en matemática, una conjetura sigue siendo una conjetura hasta que hay prueba, aunque se haya verificado para los primeros diez billones de casos. La razón es simple: lo que no se ha probado puede fallar en el caso siguiente. La generalidad es el objeto de estudio, y un caso particular no la demuestra.',
        ],
        idea: 'Una prueba convierte una observación en una necesidad.',
        aside: 'Los axiomas no son verdades evidentes: son reglas del juego. Cambiarlos produce otras matemáticas, igual de válidas y a veces más útiles.',
        source: { label: 'Euclides, Elementos; Timothy Gowers, Mathematics: A Very Short Introduction (2002)' },
      },
      {
        id: 'tecnicas',
        title: 'Cinco formas de probar',
        paragraphs: [
          'La prueba directa construye la conclusión paso a paso. La contrapositiva prueba «si no Q, entonces no P» para concluir «si P, entonces Q». La reducción al absurdo supone lo contrario y muestra que lleva a una contradicción. La inducción prueba un caso base y muestra que si vale para n, vale para n+1. La prueba por casos divide el problema en situaciones exhaustivas y resuelve cada una. Elegir la técnica es parte del problema, no un trámite.',
          'Cada técnica tiene un costo. La inducción requiere una hipótesis bien formulada y un paso correcto; es fácil cometer el error de suponer lo que se quiere probar. La contradicción puede producir pruebas poco intuitivas: se sabe que algo es verdad sin entender por qué. La prueba por casos puede volverse inmanejable. Un matemático experimentado elige la técnica que hace visible la estructura, no la que parece más elegante a primera vista.',
        ],
        idea: 'La técnica no es un disfraz: es una forma de ver el problema.',
        aside: 'En la inducción, el caso base y el paso inductivo son igual de importantes. Una escalera sin primer peldaño no lleva a ningún lado.',
        source: { label: 'Daniel Velleman, How to Prove It (3.ª ed., 2019)' },
      },
      {
        id: 'contraejemplos',
        title: 'Contraejemplos y generalidad',
        paragraphs: [
          'Una afirmación universal se derrumba con un solo caso contrario. Por eso buscar contraejemplos es una forma de investigación, no un escepticismo de salón. La conjetura de Euler sobre los poliedros (V − A + C = 2) parecía universal hasta que aparecieron los sólidos con agujeros. El contraejemplo no destruyó la matemática: reveló que faltaba una condición (ser simplemente conexo) y amplió el campo.',
          'La misma lógica vale fuera de la matemática. «Todos los cisnes son blancos» resistió siglos y cayó con un cisne negro en Australia. La pregunta útil no es «¿tengo evidencia a favor?», sino «¿qué caso, si existiera, me obligaría a cambiar la afirmación?». Si no puedes describir ese caso, no tienes una afirmación: tienes una disposición. Y las disposiciones no se prueban ni se refutan: se examinan.',
        ],
        idea: 'Buscar el contraejemplo es la forma más honesta de sostener una idea.',
        aside: 'La conjetura de Collatz sigue abierta después de verificarse para números enormes. El consenso la considera probable, no demostrada.',
        source: { label: 'Imre Lakatos, Proofs and Refutations (1976); Karl Popper, La lógica de la investigación científica (1934)' },
      },
      {
        id: 'pruebas-que-enganan',
        title: 'Pruebas que engañan',
        paragraphs: [
          'Los errores en las pruebas suelen ser de tres tipos: un caso no cubierto, una definición vaga o un paso que parece obvio pero no lo es. Los diagramas son especialmente peligrosos: muestran una situación y el razonamiento asume que todos los casos se parecen. Por eso las pruebas geométricas clásicas se reescriben con álgebra: lo que el dibujo oculta, la ecuación lo expone.',
          'También hay pruebas asistidas por ordenador, como la del teorema de los cuatro colores. Verifican millones de casos, pero no ofrecen una explicación que un humano pueda abarcar. Eso plantea una pregunta filosófica: ¿basta con que una afirmación sea verificada para considerarla demostrada? La comunidad matemática aceptó la prueba, aunque muchos la consideran insatisfactoria. La demostración no es solo certeza: es comprensión, y a veces la certeza llega sin la comprensión.',
        ],
        idea: 'Una prueba que no puedes explicar te da certeza sin entendimiento.',
        aside: 'En 1998, Thomas Hales probó la conjetura de Kepler con un cálculo enorme. La verificación formal del resultado tomó más de una década.',
        source: { label: 'Appel & Haken, «Every planar map is four colorable» (1977); Thomas Hales, «A proof of the Kepler conjecture» (2005)' },
      },
    ],
    exercises: [
      {
        id: 'raiz-de-dos',
        kind: 'escrito',
        title: 'La raíz de dos',
        prompt:
          'Prueba que √2 es irracional por contradicción. Después escribe, paso por paso, qué supone cada línea y por qué es válida. El objetivo no es llegar a la conclusión: es entender por qué la cadena no se puede romper.',
        minWords: 200,
        scaffold: [
          '¿Qué supone la negación de la tesis?',
          '¿Qué propiedad de los enteros usas en el paso clave?',
          '¿Dónde aparece exactamente la contradicción?',
        ],
        criteria: [
          'La suposición inicial es la negación correcta.',
          'Cada paso tiene justificación.',
          'La contradicción se identifica sin saltos.',
        ],
      },
      {
        id: 'busca-el-contraejemplo',
        kind: 'escrito',
        title: 'Busca el contraejemplo',
        prompt:
          'Elige tres afirmaciones que creas verdaderas sobre el mundo o sobre los números. Para cada una, escribe el caso que la refutaría. Si no encuentras ninguno, intenta explicar por qué no puede existir.',
        minWords: 180,
        scaffold: [
          '¿La afirmación es universal o estadística?',
          '¿Qué condición oculta está asumiendo?',
          '¿Qué caso límite no has considerado?',
        ],
        criteria: [
          'Cada afirmación tiene un contraejemplo posible descrito.',
          'Se distingue refutación de excepción.',
          'Se reconoce al menos una afirmación que era estadística disfrazada de universal.',
        ],
      },
      {
        id: 'tu-conjetura',
        kind: 'hipotesis',
        title: 'Tu conjetura',
        prompt:
          'Encuentra un patrón en algo que observes (números, formas, comportamiento). Formula una conjetura, pruébala en casos pequeños y escribe qué haría falta para demostrarla o refutarla.',
        minWords: 150,
        scaffold: [
          '¿Qué patrón has visto y en cuántos casos?',
          '¿Qué caso pequeño rompe el patrón?',
          '¿Qué condición adicional haría verdadera la conjetura?',
        ],
        criteria: [
          'La conjetura es general, no una lista de casos.',
          'Se prueban al menos cuatro casos.',
          'Se propone una vía de prueba o de refutación.',
        ],
      },
    ],
    links: [
      { node: 'argumentar', why: 'Un argumento válido y una prueba comparten la misma exigencia de necesidad.' },
      { node: 'simetria', why: 'Las pruebas de simetría son el ejemplo más limpio de razonamiento estructural.' },
      { node: 'caos', why: 'Hay sistemas deterministas cuyas trayectorias no se pueden predecir: otra forma de límite.' },
    ],
  },
  {
    id: 'simetria',
    title: 'Simetría',
    theme: 'matematica',
    subtheme: 'geometria',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'Una simetría no es una figura bonita: es una transformación que deja algo intacto.',
    claim: 'La simetría no se ve: se mide por lo que no cambia cuando todo lo demás cambia.',
    question: '¿Qué se conserva en ti cuando cambia todo lo demás?',
    units: [
      {
        id: 'transformaciones-grupos',
        title: 'Transformaciones y grupos',
        paragraphs: [
          'Un cuadrado tiene ocho simetrías: cuatro rotaciones (incluida la de cero grados) y cuatro reflexiones. Un triángulo equilátero tiene seis. Un círculo tiene infinitas. Lo que define una simetría no es el dibujo, sino la transformación que deja la figura igual a sí misma. Al conjunto de esas transformaciones se le llama grupo, y tiene una estructura: puedes componer dos simetrías y obtener otra, hay una identidad, y cada una tiene inversa.',
          'La teoría de grupos nació de resolver ecuaciones, no de mirar figuras. Galois mostró que la solubilidad de una ecuación polinómica depende de la estructura de su grupo de simetrías. Esa idea —estudiar un objeto a través de las transformaciones que lo preservan— resultó ser una de las más potentes de la matemática. La simetría dejó de ser una propiedad estética para convertirse en una herramienta de clasificación.',
        ],
        idea: 'Estudiar un objeto es estudiar qué transformaciones lo dejan siendo el mismo.',
        aside: 'La notación de grupos (D₄, Zₙ, Sₙ) clasifica estructuras, no dibujos. Dos figuras muy distintas pueden tener el mismo grupo de simetría.',
        source: { label: 'Ian Stewart, Galois Theory (4.ª ed., 2015); Hermann Weyl, Symmetry (1952)' },
      },
      {
        id: 'simetria-y-leyes',
        title: 'Simetría y leyes de conservación',
        paragraphs: [
          'En física, una simetría del sistema produce una cantidad conservada: el teorema de Noether lo dice con precisión. Si las leyes no cambian al desplazar el sistema en el espacio, se conserva el momento; si no cambian al rotarlo, se conserva el momento angular; si no cambian con el tiempo, se conserva la energía. No es una analogía: es un teorema. Las leyes de conservación no son reglas añadidas, son consecuencias de invariancias.',
          'Eso cambia la forma de pensar la física. En lugar de preguntar «¿qué se conserva?», se pregunta «¿qué simetría tiene el sistema?». El modelo estándar de partículas se organiza con grupos de simetría (SU(3)×SU(2)×U(1)), y las partículas son representaciones de esos grupos. La simetría también puede romperse: cuando un sistema elige un estado entre varios equivalentes, la simetría subyacente deja de ser visible. Ese fenómeno explica desde el magnetismo hasta la masa de las partículas.',
        ],
        idea: 'Cada invariante es una simetría que el mundo respeta.',
        aside: 'La «ruptura espontánea de simetría»: la ley es simétrica, pero el estado del sistema no. Una mesa redonda con un plato frente a cada comensal es simétrica; cuando alguien toma primero un plato, deja de serlo.',
        source: { label: 'Emmy Noether, «Invariante Variationsprobleme» (1918); Steven Weinberg, The Quantum Theory of Fields (1995)' },
      },
    ],
    exercises: [
      {
        id: 'clasifica-simetrias',
        kind: 'practica',
        title: 'Clasifica simetrías',
        prompt:
          'Elige cinco objetos (una silla, una flor, una ventana, un logotipo, un mosaico). Para cada uno, escribe todas las transformaciones que lo dejan igual. Identifica el grupo y compáralo con otro objeto de tu lista.',
        minWords: 150,
        scaffold: [
          '¿Cuántas rotaciones y reflexiones tiene?',
          '¿Hay simetrías que el objeto real no respeta por detalles?',
          '¿Qué grupo comparten dos objetos distintos?',
        ],
        criteria: [
          'Se listan todas las transformaciones, incluida la identidad.',
          'Se distinguen simetrías exactas de aproximadas.',
          'Se comparan al menos dos objetos.',
        ],
      },
      {
        id: 'invariancia',
        kind: 'escrito',
        title: 'Qué se conserva',
        prompt:
          'Piensa en un sistema que cambie con el tiempo (tu trabajo, una ciudad, una relación). Identifica una transformación que lo deje «igual» en algún sentido y una cantidad que se conserve bajo ese cambio. Explica el límite de la analogía.',
        minWords: 150,
        scaffold: [
          '¿Qué cambia y qué permanece?',
          '¿Qué transformación define la permanencia?',
          '¿Dónde se rompe la analogía con la física?',
        ],
        criteria: [
          'La transformación está definida.',
          'La cantidad conservada es observable.',
          'Se reconoce el límite de la analogía.',
        ],
      },
    ],
    links: [
      { node: 'demostracion', why: 'La simetría es una de las estructuras que hacen posibles las pruebas generales.' },
      { node: 'ritmo-expectativa', why: 'La música juega con repeticiones y rupturas: simetría en el tiempo.' },
      { node: 'escultura-masa-vacio', why: 'La escultura clásica busca simetrías y las rompe para producir tensión.' },
    ],
  },
  {
    id: 'riesgo-azar',
    title: 'Riesgo y azar',
    theme: 'matematica',
    subtheme: 'probabilidad',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'El riesgo no es el azar: es lo que no sabes de ti mismo cuando el azar llega.',
    claim: 'Un 1% de probabilidad no es «casi nunca»: es una vez en cien vidas.',
    question: '¿Qué riesgo estás tomando sin haberlo nombrado?',
    units: [
      {
        id: 'probabilidad-como-modelo',
        title: 'Probabilidad como modelo',
        paragraphs: [
          'Hay dos formas de entender la probabilidad. La frecuentista la define como el límite de una frecuencia relativa en repeticiones; la bayesiana, como un grado de creencia racional que se actualiza con evidencia. Las dos son útiles y responden a preguntas distintas. «¿Cuál es la probabilidad de que salga cara?» es una pregunta frecuentista; «¿cuál es la probabilidad de que esta moneda esté sesgada?» es bayesiana, porque la moneda no se repite: se infiere.',
          'El error más común es confundir la probabilidad de un dato con la probabilidad de una hipótesis. Un test que detecta el 99% de una enfermedad no significa que, si da positivo, tengas 99% de probabilidad de tenerla. Depende de la prevalencia. Si la enfermedad afecta a 1 de cada 10.000 personas, un test con 1% de falsos positivos produce más falsos positivos que verdaderos positivos en una población grande. Es el teorema de Bayes, y es contraintuitivo incluso para médicos.',
        ],
        idea: 'La probabilidad de un resultado no es la probabilidad de su causa.',
        aside: 'En un grupo de 10.000 personas con prevalencia 0,01% y test con 99% de sensibilidad y 1% de falsos positivos: 1 verdadero positivo y unos 100 falsos positivos. El positivo implica ~1% de probabilidad real.',
        source: { label: 'Gerd Gigerenzer, Calculated Risks (2002); Daniel Kahneman & Amos Tversky, «Base rates» (1973)' },
      },
      {
        id: 'decisiones-bajo-incertidumbre',
        title: 'Riesgo, ruina y asimetría',
        paragraphs: [
          'El valor esperado es una herramienta, no una respuesta. Una apuesta con valor esperado positivo puede ser mala si la varianza es alta y una racha adversa te saca del juego. Eso es el riesgo de ruina: cuando la pérdida es absorbente, la esperanza matemática deja de importar. Los jugadores profesionales arriesgan fracciones pequeñas de su capital no por cobardía, sino porque necesitan seguir jugando mañana.',
          'La asimetría también importa. Ganar 10 con probabilidad del 50% y perder 10 con la misma probabilidad es simétrico; ganar 10 con 90% y perder 100 con 10% no lo es, aunque la esperanza sea negativa o positiva. La aversión a la pérdida hace que valoremos distinto una pérdida y una ganancia del mismo tamaño. Reconocerlo no elimina el sesgo, pero permite diseñar decisiones que no dependan de tu estado de ánimo: límites predefinidos, diversificación, seguros.',
        ],
        idea: 'La esperanza matemática no te salva de la ruina: la secuencia importa.',
        aside: 'El criterio de Kelly maximiza el crecimiento a largo plazo, no el valor esperado de una sola apuesta. Es una lección sobre el tamaño de la posición, no sobre la dirección.',
        source: { label: 'Nassim Taleb, Fooled by Randomness (2001); Ole Peters, «The ergodicity problem in economics» (2019)' },
      },
    ],
    exercises: [
      {
        id: 'base-rates',
        kind: 'practica',
        title: 'El test y la prevalencia',
        prompt:
          'Con una prevalencia del 1%, una sensibilidad del 95% y una especificidad del 90%, calcula la probabilidad de tener la condición dado un positivo. Haz una tabla de 10.000 personas. Explica el resultado a alguien sin formación estadística.',
        minWords: 180,
        scaffold: [
          '¿Cuántos enfermos y sanos hay en la población?',
          '¿Cuántos positivos verdaderos y falsos hay?',
          '¿Por qué la respuesta no es 95%?',
        ],
        criteria: [
          'La tabla de contingencia está completa.',
          'El cálculo es correcto o el error está identificado.',
          'La explicación usa frecuencias naturales, no solo fórmulas.',
        ],
      },
      {
        id: 'tu-ruina',
        kind: 'escrito',
        title: 'Tu punto de ruina',
        prompt:
          'Analiza una decisión con riesgo asimétrico en tu vida (inversión, cambio de trabajo, apuesta, proyecto). Define cuál sería tu peor escenario absorbente y qué límite te protegería. ¿Qué estarías dispuesto a perder para tener la oportunidad?',
        minWords: 180,
        scaffold: [
          '¿Qué pérdida te dejaría fuera del juego?',
          '¿La probabilidad es independiente o los eventos se encadenan?',
          '¿Qué regla previa te protege de decidir en caliente?',
        ],
        criteria: [
          'Distingue riesgo de ruina de riesgo de pérdida.',
          'Define un límite cuantificado.',
          'Reconoce un sesgo propio en la estimación.',
        ],
      },
    ],
    links: [
      { node: 'demostracion', why: 'La probabilidad se apoya en la lógica, pero no produce certezas.' },
      { node: 'caos', why: 'La incertidumbre puede venir del azar o de la sensibilidad a las condiciones iniciales.' },
      { node: 'diseno-experimento', why: 'La estadística decide cuándo un resultado es señal y cuándo es ruido.' },
    ],
  },
  {
    id: 'caos',
    title: 'Caos determinista',
    theme: 'matematica',
    subtheme: 'caos',
    minutes: 12,
    tier: 'profundidad',
    thesis: 'El caos no es desorden: es determinismo con una sensibilidad que vuelve inútil la predicción.',
    claim: 'Una diferencia de un milímetro hoy puede ser un huracán dentro de dos semanas: no por magia, por amplificación.',
    question: '¿Qué pequeño cambio en tu rutina estás subestimando?',
    units: [
      {
        id: 'sensibilidad-inicial',
        title: 'Sensibilidad a las condiciones iniciales',
        paragraphs: [
          'Un sistema determinista no necesariamente es predecible. El sistema climático, una población de insectos o el péndulo doble pueden tener ecuaciones exactas y, aun así, trayectorias que divergen ante diferencias mínimas en el estado inicial. El exponente de Lyapunov mide la velocidad de esa divergencia: positivo significa caos. En el sistema solar, la impredecibilidad aparece a escalas de millones de años; en el clima, en semanas.',
          'Edward Lorenz descubrió el fenómeno por accidente, al reiniciar una simulación con datos redondeados a tres decimales en lugar de seis. La trayectoria cambió por completo. De ahí surgió la metáfora del aleteo de una mariposa, que se malinterpreta a menudo: no dice que una mariposa cause un huracán, dice que no podemos saberlo. La sensibilidad corta el vínculo entre determinismo y predictibilidad.',
        ],
        idea: 'Determinista y predecible no son sinónimos.',
        aside: 'El horizonte de predictibilidad es el tiempo en que el error se duplica tantas veces que la predicción deja de ser informativa. En el clima, unos diez a quince días.',
        source: { label: 'Edward Lorenz, «Deterministic Nonperiodic Flow» (1963); James Gleick, Chaos (1987)' },
      },
      {
        id: 'atractores-fractales',
        title: 'Atractores y forma del desorden',
        paragraphs: [
          'Aunque las trayectorias no se repitan, pueden quedar confinadas en una región con forma reconocible: un atractor extraño. El atractor de Lorenz dibuja la silueta de dos alas alrededor de dos puntos inestables; el sistema salta de una a otra sin un patrón predecible. La forma es estable, el recorrido no. Eso explica por qué un sistema caótico puede tener una «personalidad» reconocible sin ser repetible.',
          'Los atractores extraños suelen tener estructura fractal: al acercarse, se ven detalles que se repiten a distintas escalas. El clima, los mercados y las dinámicas poblacionales exhiben patrones de este tipo, aunque nunca son tan limpios como en un modelo. La lección práctica no es «todo es caos», sino preguntar por el horizonte: ¿cuánto tiempo hacia adelante tiene sentido predecir y qué decisión es robusta ante cualquier trayectoria posible?',
        ],
        idea: 'Cuando no puedes predecir la trayectoria, diseña para la región, no para el punto.',
        aside: 'La dimensión fractal mide cómo crece el detalle al aumentar la resolución. Un atractor extraño tiene dimensión no entera; no es solo una curiosidad estética.',
        source: { label: 'Benoît Mandelbrot, The Fractal Geometry of Nature (1982); Strogatz, Nonlinear Dynamics and Chaos (3.ª ed., 2024)' },
      },
    ],
    exercises: [
      {
        id: 'perturba-el-sistema',
        kind: 'practica',
        title: 'Perturba y mide',
        prompt:
          'Simula un sistema caótico simple (x → 2x mod 1, el péndulo doble, una hoja de cálculo con una recurrencia). Introduce una perturbación del 0,1% y mide cuánto tarda en divergir. Registra los datos y explica el resultado.',
        minWords: 150,
        scaffold: [
          '¿Qué mide la divergencia y en qué unidades?',
          '¿Cómo cambia el tiempo de divergencia al variar la perturbación?',
          '¿Qué significaría esto para una predicción práctica?',
        ],
        criteria: [
          'La perturbación es explícita y pequeña.',
          'La divergencia se mide en al menos cinco pasos.',
          'Se relaciona el resultado con el horizonte de predictibilidad.',
        ],
      },
      {
        id: 'horizonte',
        kind: 'escrito',
        title: 'Tu horizonte de predictibilidad',
        prompt:
          'Elige un sistema que te importe (una relación, un negocio, tu salud, una ciudad). Estima su horizonte de predictibilidad y propone una decisión que sea robusta sin importar qué trayectoria tome. Distingue lo que puedes controlar de lo que solo puedes observar.',
        minWords: 180,
        scaffold: [
          '¿Qué error de medición se amplifica con el tiempo?',
          '¿Qué decisiones funcionan bajo varios escenarios?',
          '¿Qué señal te avisaría de que la trayectoria cambió?',
        ],
        criteria: [
          'El horizonte se justifica con un mecanismo de amplificación.',
          'La decisión es robusta, no óptima para un solo escenario.',
          'Se distingue control de observación.',
        ],
      },
    ],
    links: [
      { node: 'entropia', why: 'Ambos explican la irreversibilidad y la dirección del tiempo desde ángulos distintos.' },
      { node: 'riesgo-azar', why: 'El caos no es azar: es una fuente de incertidumbre que no se reduce midiendo más.' },
      { node: 'complejidad-algoritmica', why: 'La predicción también tiene un costo computacional, no solo físico.' },
    ],
  },
]
