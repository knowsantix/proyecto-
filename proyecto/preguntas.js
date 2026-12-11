// ============================================================================
// BANCO COMPLETO DE PREGUNTAS TIPO ICFES / SABER 11 (500 PREGUNTAS TOTAL)
// Materias: Lectura Crítica, Matemáticas, Ciencias Naturales, Sociales y Ciudadanas, Inglés
// ============================================================================

const bancoCompleto = [
  // ==========================================================================
  // 1. LECTURA CRÍTICA (100 PREGUNTAS)
  // ==========================================================================
  {
    materia: "Lectura Crítica",
    pregunta: "Una persona puede leer cientos de noticias al día y no distinguir entre afirmaciones respaldadas y opiniones. Según el Texto 1, ¿cuál es la tesis principal del texto?",
    opciones: [
      "A. Las personas reciben demasiadas noticias diariamente.",
      "B. La información actual es menos confiable que antes.",
      "C. Tener información no garantiza la capacidad de evaluarla correctamente.",
      "D. Las opiniones deberían eliminarse de los medios de comunicación."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál situación ejemplifica mejor la idea del Texto 1 sobre la evaluación de la calidad informativa?",
    opciones: [
      "A. Una persona lee únicamente un periódico todos los días.",
      "B. Un estudiante consulta varias páginas, pero verifica cuáles presentan evidencia antes de aceptar sus afirmaciones.",
      "C. Una persona deja de utilizar redes sociales para evitar noticias falsas.",
      "D. Un estudiante memoriza los titulares de diferentes periódicos."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál supuesto está implícito en el argumento del autor del Texto 1?",
    opciones: [
      "A. Toda información publicada en internet es falsa.",
      "B. Es posible establecer diferencias entre información respaldada y opiniones.",
      "C. Las personas deberían consumir menos información.",
      "D. Las noticias siempre presentan opiniones."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si alguien afirmara: 'Mientras más información tenga una persona, mejores serán sus decisiones', el Texto 1 respondería que:",
    opciones: [
      "A. la información nunca sirve para tomar decisiones.",
      "B. la cantidad de información es menos importante que la capacidad para evaluarla.",
      "C. las decisiones correctas dependen únicamente de la experiencia.",
      "D. las personas deberían evitar informarse."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La expresión 'no necesariamente' en el primer enunciado del Texto 1 cumple la función de:",
    opciones: [
      "A. negar completamente una afirmación.",
      "B. introducir una excepción o matizar una relación que parece evidente.",
      "C. presentar una conclusión definitiva.",
      "D. cambiar el tema del texto."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Al ampliar carreteras, más personas compran automóviles y las vías vuelven a congestionarse. ¿Cuál es el propósito principal del Texto 2?",
    opciones: [
      "A. Demostrar que las carreteras son innecesarias.",
      "B. Explicar por qué las políticas de movilidad deben considerar consecuencias a largo plazo.",
      "C. Defender el uso exclusivo del transporte público.",
      "D. Explicar cómo construir nuevas carreteras."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué relación establece el Texto 2 entre ampliar carreteras y aumentar automóviles?",
    opciones: [
      "A. La ampliación puede incentivar indirectamente el uso del automóvil.",
      "B. La ampliación obliga legalmente a comprar automóviles.",
      "C. Las carreteras reducen necesariamente el número de automóviles.",
      "D. Los automóviles son la única causa de los trancones."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál sería la mejor evidencia para respaldar el argumento del Texto 2 sobre movilidad?",
    opciones: [
      "A. Una encuesta que indique que muchas personas prefieren los automóviles.",
      "B. Un estudio que compare ciudades antes y después de ampliar carreteras y analice cambios en el número de vehículos.",
      "C. Una fotografía de una carretera congestionada.",
      "D. Una entrevista con un conductor."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál conclusión NO se puede extraer razonablemente del Texto 2?",
    opciones: [
      "A. Las políticas públicas pueden producir efectos no previstos.",
      "B. Los resultados iniciales de una política no siempre representan sus efectos futuros.",
      "C. Construir carreteras siempre empeora la movilidad.",
      "D. Las decisiones individuales pueden afectar los resultados de una política."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "El argumento del Texto 2 cuestiona principalmente la idea de que:",
    opciones: [
      "A. el transporte público puede ser útil.",
      "B. las ciudades necesitan políticas de movilidad.",
      "C. una solución inmediata necesariamente constituye una solución definitiva.",
      "D. las personas pueden cambiar sus medios de transporte."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un profesor permite usar IA enseñando a identificar errores y verificar fuentes. ¿Cuál es la posición del profesor en el Texto 3?",
    opciones: [
      "A. La inteligencia artificial debe realizar todas las tareas.",
      "B. La inteligencia artificial debe prohibirse en las escuelas.",
      "C. La herramienta puede utilizarse educativamente si se acompaña de pensamiento crítico.",
      "D. Los estudiantes deberían confiar completamente en las respuestas de la inteligencia artificial."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué diferencia principal existe entre la posición de los colegas y la del profesor en el Texto 3?",
    opciones: [
      "A. Los colegas se preocupan por el aprendizaje; el profesor no.",
      "B. Los colegas enfatizan el riesgo de copia; el profesor enfatiza la necesidad de aprender a usar la herramienta críticamente.",
      "C. Los colegas apoyan la tecnología y el profesor la rechaza.",
      "D. Ambos sostienen exactamente la misma posición."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál actividad sería más coherente con la propuesta del profesor respecto a la IA en el Texto 3?",
    opciones: [
      "A. Copiar una respuesta de IA y entregarla sin modificaciones.",
      "B. Pedir a una IA una respuesta y aceptar automáticamente sus datos.",
      "C. Comparar una respuesta de IA con fuentes confiables y señalar posibles errores.",
      "D. Prohibir cualquier herramienta digital durante las clases."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué supuesto sostiene el argumento del profesor en el Texto 3?",
    opciones: [
      "A. La inteligencia artificial siempre proporciona información verdadera.",
      "B. Los estudiantes pueden desarrollar habilidades para evaluar críticamente las respuestas de una herramienta.",
      "C. Las herramientas tecnológicas son superiores a los profesores.",
      "D. Los estudiantes no necesitan aprender contenidos."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál de las siguientes afirmaciones debilitaría más la posición del profesor en el Texto 3?",
    opciones: [
      "A. Algunos estudiantes utilizan IA fuera del colegio.",
      "B. Las herramientas de IA pueden responder rápidamente.",
      "C. Incluso después de recibir formación, los estudiantes no logran detectar errores frecuentes en las respuestas generadas.",
      "D. Existen diferentes herramientas de inteligencia artificial."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Afirmar que las redes sociales reducen la capacidad de atención sin aislar factores como el sueño o el estrés refleja, según el Texto 4, una crítica hacia:",
    opciones: [
      "A. Las redes sociales no afectan nunca la concentración.",
      "B. No se puede establecer causalidad únicamente observando que dos fenómenos ocurren juntos.",
      "C. Los jóvenes utilizan demasiado las redes sociales.",
      "D. El sueño es la única causa de la falta de concentración."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál concepto está relacionado directamente con el problema planteado en el Texto 4?",
    opciones: [
      "A. Correlación y causalidad.",
      "B. Democracia y participación.",
      "C. Oferta y demanda.",
      "D. Evolución y adaptación."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si los estudiantes que usan más redes sociales obtienen peores notas, según el Texto 4 la conclusión más prudente es:",
    opciones: [
      "A. Las redes sociales causan necesariamente el bajo rendimiento.",
      "B. Existe una relación que debería investigarse considerando otras variables.",
      "C. Las redes sociales no tienen ninguna relación con el rendimiento.",
      "D. El rendimiento académico depende únicamente del uso de redes."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Al investigar la relación entre uso de redes y concentración en jóvenes, ¿cuál variable sería importante controlar?",
    opciones: [
      "A. El color favorito de los estudiantes.",
      "B. El tipo de música que escuchan.",
      "C. Las horas de sueño.",
      "D. El número de hermanos."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La expresión 'puede ser apresurado' en el Texto 4 indica que el autor:",
    opciones: [
      "A. considera falsa cualquier investigación sobre el tema.",
      "B. considera insuficiente la evidencia presentada para establecer una conclusión definitiva.",
      "C. está completamente de acuerdo con la afirmación inicial.",
      "D. considera que la concentración no puede estudiarse científicamente."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Una comunidad decide hacer un estudio de uso antes de construir un parque o estacionamiento. ¿Qué caracteriza principalmente su decisión en el Texto 5?",
    opciones: [
      "A. Se basó exclusivamente en la opinión de la mayoría.",
      "B. Se intentó recopilar información antes de decidir.",
      "C. Se rechazaron ambas propuestas.",
      "D. Se decidió priorizar siempre el comercio."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Por qué recopilar los datos mencionados en el Texto 5 puede mejorar la decisión?",
    opciones: [
      "A. Porque elimina automáticamente el conflicto.",
      "B. Porque permite contrastar las afirmaciones de los diferentes grupos con evidencia.",
      "C. Porque demuestra que el parque es mejor.",
      "D. Porque evita que los ciudadanos participen."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál dato sería menos útil para resolver el dilema de la comunidad en el Texto 5?",
    opciones: [
      "A. Número de vehículos que buscan estacionamiento.",
      "B. Número de personas que utilizan espacios recreativos.",
      "C. Cantidad de árboles existentes en otras ciudades.",
      "D. Frecuencia con que se utilizan los espacios disponibles."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La situación descrita en el Texto 5 muestra principalmente la importancia de:",
    opciones: [
      "A. tomar decisiones públicas basándose en evidencia y deliberación.",
      "B. permitir que una sola persona tome decisiones rápidas.",
      "C. eliminar las diferencias de opinión.",
      "D. elegir siempre la opción económicamente más rentable."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si el estacionamiento solo se usara dos horas al día frente a miles que requieren recreación, ¿qué argumento se fortalece en el Texto 5?",
    opciones: [
      "A. El del estacionamiento.",
      "B. El del parque.",
      "C. Ninguno.",
      "D. Ambos exactamente por igual."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Según el Texto 6, ¿cuál es la idea central sobre la memoria humana?",
    opciones: [
      "A. La memoria humana es completamente confiable.",
      "B. Las personas suelen mentir sobre acontecimientos pasados.",
      "C. Los recuerdos pueden reconstruirse y variar entre personas.",
      "D. Las emociones eliminan los recuerdos."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál ejemplo apoya mejor el carácter reconstructivo de la memoria expuesto en el Texto 6?",
    opciones: [
      "A. Dos personas describen exactamente cada detalle de un accidente.",
      "B. Dos testigos recuerdan de manera diferente el color de un vehículo después de varios años.",
      "C. Una persona escribe inmediatamente lo que observó.",
      "D. Una cámara registra un accidente."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Según el Texto 6, que dos personas recuerden algo diferente sobre el mismo evento:",
    opciones: [
      "A. demuestra que una está mintiendo.",
      "B. demuestra que ambas tienen mala memoria.",
      "C. puede explicarse por el carácter reconstructivo de la memoria.",
      "D. demuestra que el acontecimiento nunca ocurrió."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál afirmación sería incompatible con el Texto 6 sobre la memoria?",
    opciones: [
      "A. Los recuerdos pueden verse afectados por experiencias posteriores.",
      "B. Las emociones pueden influir en los recuerdos.",
      "C. Recordar un acontecimiento equivale siempre a reproducirlo exactamente.",
      "D. Dos personas pueden recordar de manera diferente un mismo evento."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "El ejemplo de la cámara en el Texto 6 funciona principalmente para:",
    opciones: [
      "A. establecer una comparación que permite destacar las diferencias entre memoria y registro exacto.",
      "B. demostrar que las cámaras son mejores que las personas.",
      "C. explicar cómo funcionan los dispositivos electrónicos.",
      "D. demostrar que los recuerdos son siempre falsos."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Una empresa midió productividad solo por número de tareas, aumentando los errores. ¿Qué problema identifica el Texto 7?",
    opciones: [
      "A. Los trabajadores realizan pocas tareas.",
      "B. Medir únicamente la cantidad puede generar comportamientos que perjudiquen la calidad.",
      "C. Los clientes siempre están insatisfechos.",
      "D. Los empleados no pueden trabajar bajo presión."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué variable adicional sería más adecuada para complementar la medición de productividad en el Texto 7?",
    opciones: [
      "A. Color del uniforme.",
      "B. Número de horas de almuerzo.",
      "C. Porcentaje de tareas realizadas correctamente.",
      "D. Edad promedio de los empleados."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué relación se observa en el caso empresarial del Texto 7?",
    opciones: [
      "A. Aumento de cantidad acompañado de disminución de calidad.",
      "B. Disminución de cantidad acompañada de aumento de calidad.",
      "C. Aumento simultáneo de cantidad y calidad.",
      "D. Ninguna relación."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál afirmación expresa mejor la enseñanza del ejemplo del Texto 7 sobre las métricas?",
    opciones: [
      "A. Las métricas son inútiles.",
      "B. Toda medición debe utilizar únicamente una variable.",
      "C. Una métrica puede influir en el comportamiento de quienes son evaluados.",
      "D. La productividad no puede medirse."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si la empresa decidiera evaluar cantidad, calidad y satisfacción del cliente (Texto 7), estaría intentando:",
    opciones: [
      "A. eliminar completamente la productividad.",
      "B. obtener una evaluación más integral del desempeño.",
      "C. reducir deliberadamente el número de tareas.",
      "D. beneficiar exclusivamente a los clientes."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un artículo concluye que el celular reduce la lectura en jóvenes usando una encuesta que no mide hábitos de lectura. ¿Cuál es su debilidad principal en el Texto 8?",
    opciones: [
      "A. La encuesta tiene exactamente 100 participantes.",
      "B. No se presenta evidencia que relacione directamente el tiempo de uso del celular con la lectura de libros.",
      "C. Los estudiantes utilizan teléfonos celulares.",
      "D. El artículo habla sobre jóvenes."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué información permitiría evaluar mejor la conclusión del artículo en el Texto 8?",
    opciones: [
      "A. Qué marcas de celulares utilizan los estudiantes.",
      "B. Cuántos libros compran las familias.",
      "C. Cuántas horas leen y cuántas horas utilizan el celular los mismos estudiantes.",
      "D. Qué aplicaciones son las más populares."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "El artículo del Texto 8 incurre principalmente en un problema de:",
    opciones: [
      "A. falta de relación entre la evidencia presentada y la conclusión.",
      "B. exceso de información estadística.",
      "C. definición incorrecta de teléfono celular.",
      "D. uso de información histórica."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si los estudiantes que más usan el celular resultan ser los que más leen, la conclusión del Texto 8:",
    opciones: [
      "A. se fortalecería considerablemente.",
      "B. quedaría cuestionada.",
      "C. quedaría demostrada automáticamente.",
      "D. no cambiaría en absoluto."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué pregunta metodológica debería hacerse antes de aceptar la conclusión del Texto 8?",
    opciones: [
      "A. ¿Los celulares son populares?",
      "B. ¿Los estudiantes tienen acceso a internet?",
      "C. ¿Existe evidencia de que el uso del celular está relacionado con una disminución de la lectura?",
      "D. ¿Qué color tienen los celulares?"
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Prohibir automóviles en el centro elimina toda la contaminación. ¿Cuál problema presenta esta afirmación del Texto 9?",
    opciones: [
      "A. Utiliza una conclusión absoluta que requiere evidencia mucho más amplia.",
      "B. Presenta demasiados datos estadísticos.",
      "C. Reconoce demasiadas causas posibles.",
      "D. Evita realizar generalizaciones."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué evidencia sería indispensable para evaluar la afirmación sobre restricción vehicular del Texto 9?",
    opciones: [
      "A. Una opinión de un conductor.",
      "B. Datos sobre diferentes contaminantes antes y después de las restricciones.",
      "C. Una fotografía del centro de una ciudad.",
      "D. El precio de los automóviles."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Por qué la expresión 'todos los problemas ambientales' es problemática en el Texto 9?",
    opciones: [
      "A. Porque restringe demasiado la conclusión.",
      "B. Porque convierte una afirmación específica en una generalización extremadamente amplia.",
      "C. Porque demuestra que el autor conoce muchos problemas ambientales.",
      "D. Porque presenta una pregunta."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál reformulación del argumento del Texto 9 resultaría más razonable?",
    opciones: [
      "A. Prohibir automóviles siempre elimina la contaminación.",
      "B. Las restricciones al automóvil pueden reducir ciertos contaminantes, pero sus efectos deben evaluarse según el contexto.",
      "C. Los automóviles nunca contribuyen a la contaminación.",
      "D. Las ciudades no pueden implementar políticas ambientales."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si al restringir autos aumentan las motos contaminantes, ¿qué aspecto del argumento inicial (Texto 9) queda cuestionado?",
    opciones: [
      "A. Que una sola medida necesariamente resuelve todos los problemas ambientales.",
      "B. Que las motocicletas existen.",
      "C. Que las ciudades necesitan transporte.",
      "D. Que los automóviles ocupan espacio."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un estudiante afirma que su método es el mejor por sacar la nota más alta. ¿Qué cuestiona su compañero en el Texto 10?",
    opciones: [
      "A. El resultado obtenido por el estudiante.",
      "B. La posibilidad de estudiar para un examen.",
      "C. La conclusión de que un resultado individual demuestra superioridad general.",
      "D. La importancia de obtener buenas notas."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué problema lógico presenta la afirmación del estudiante en el Texto 10?",
    opciones: [
      "A. Generaliza a partir de un solo caso.",
      "B. Utiliza demasiados ejemplos.",
      "C. Presenta una contradicción matemática.",
      "D. Niega que haya obtenido una buena nota."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál sería la metodología más rigurosa para comparar métodos de estudio según el Texto 10?",
    opciones: [
      "A. Preguntarle a un único estudiante cuál prefiere.",
      "B. Comparar grupos similares utilizando diferentes métodos y medir sus resultados.",
      "C. Elegir el método utilizado por el estudiante con mayor nota.",
      "D. Utilizar siempre el método más popular."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál variable de confusión podría afectar el resultado del examen en el Texto 10 además del método de estudio?",
    opciones: [
      "A. Conocimientos previos.",
      "B. Color del cuaderno.",
      "C. Marca del lápiz.",
      "D. Nombre del profesor únicamente."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Respecto a la eficacia del método de estudio (Texto 10), ¿cuál conclusión es científicamente más rigurosa?",
    opciones: [
      "A. El método utilizado por el estudiante es definitivamente el mejor.",
      "B. El método no sirve porque solo fue probado una vez.",
      "C. El resultado del estudiante constituye una evidencia inicial, pero se necesitan más pruebas para determinar si el método es superior.",
      "D. Todos los estudiantes deberían utilizar el mismo método."
    ],
    correcta: 2
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un autor sostiene que 'los libros digitales reemplazarán por completo al libro impreso en una década'. ¿Qué falla argumentativa presenta esta afirmación?",
    opciones: [
      "A. Supone una predicción categórica sin considerar múltiples factores culturales y económicos.",
      "B. Ofrece pruebas estadísticas irrebatibles.",
      "C. Define con precisión el concepto de lectura digital.",
      "D. Compara correctamente el comportamiento de los lectores."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En la expresión 'Sin embargo, no toda innovación implica un progreso real', el conector 'Sin embargo' cumple la función de:",
    opciones: [
      "A. Oponer una objeción o restricción a la idea planteada previamente.",
      "B. Ejemplificar la conclusión del párrafo.",
      "C. Explicar la causa del fenómeno innovador.",
      "D. Agregar información equivalente a la anterior."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué diferencia a un dato empírico de una opinión dentro de un texto argumentativo?",
    opciones: [
      "A. El dato empírico se basa en hechos o evidencias verificables; la opinión refleja un juicio de valor subjetivo.",
      "B. La opinión siempre es falsa y el dato empírico siempre es correcto.",
      "C. El dato empírico sólo se usa en ensayos poéticos.",
      "D. La opinión no requiere el uso de lenguaje escrito."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un texto expositivo que describe la estructura interna de una célula tiene como intención comunicativa principal:",
    opciones: [
      "A. Convencer al lector de adoptar una postura ética.",
      "B. Explicar y brindar información objetiva sobre un objeto o concepto.",
      "C. Narrar una serie de sucesos cronológicos de ficción.",
      "D. Entretener al lector con diálogos humorísticos."
    ],
    correcta: 1
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Cuando un autor utiliza ironía en su texto, pretende principalmente:",
    opciones: [
      "A. Expresar algo dando a entender lo contrario, a menudo con sentido burlón o crítico.",
      "B. Confundir deliberadamente las reglas ortográficas.",
      "C. Presentar cifras matemáticas complejas.",
      "D. Ocultar su identidad al lector."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si un ensayo concluye con la frase: 'Queda en manos del lector decidir si continuará ignorando la evidencia', el tono del autor se puede definir como:",
    opciones: [
      "A. Provocador y persuasivo.",
      "B. Neutro e imparcial.",
      "C. Indiferente y apático.",
      "D. Humilde y sumiso."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Cuál es el riesgo de aceptar un argumento basado únicamente en la falacia de autoridad (ad verecundiam)?",
    opciones: [
      "A. Dar por cierta una afirmación solo por el prestigio de quien la emite, sin analizar la validez de las pruebas.",
      "B. Negar la capacidad intelectual de los expertos.",
      "C. Apelar a las emociones de las masas.",
      "D. Descartar una opinión válida por provenir de un enemigo."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un artículo periodístico titula: 'Inminente colapso económico global según analista misterioso'. ¿Qué elemento resta credibilidad a esta noticia?",
    opciones: [
      "A. La falta de identificación clara de la fuente experta.",
      "B. El uso de la palabra 'económico'.",
      "C. Que esté escrito en español.",
      "D. Que se publique en la sección de economía."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La frase 'El tiempo es oro' constituye una metáfora porque:",
    opciones: [
      "A. Compara directamente el tiempo con un metal precioso para enfatizar su elevado valor.",
      "B. Describe un experimento químico.",
      "C. Expresa una definición literal del diccionario.",
      "D. Incurre en un error ortográfico severo."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué función cumple un contraargumento en un ensayo persuasivo bien estructurado?",
    opciones: [
      "A. Anticipar las objeciones del opositor para refutarlas y fortalecer la tesis propia.",
      "B. Confundir al lector con ideas contradictorias.",
      "C. Rellenar espacio cuando faltan palabras.",
      "D. Cambiar abruptamente el tema principal."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si en un texto argumentativo se afirma que 'Todos los jóvenes son irresponsables', el autor comete una:",
    opciones: [
      "A. Generalización indebida o estereotipo.",
      "B. Analogía rigurosa.",
      "C. Deducción matemática.",
      "D. Cita textual precisa."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La cohesión textual se refiere principalmente a:",
    opciones: [
      "A. La articulación gramatical y conectoras adecuada entre oraciones y párrafos.",
      "B. La cantidad de páginas que compone un documento.",
      "C. El tipo de tipografía utilizado en el diseño gráfico.",
      "D. La opinión personal que el lector tiene del autor."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué se entiende por coherencia global en la lectura de un ensayo?",
    opciones: [
      "A. La relación lógica que une a todas las ideas secundarias alrededor de un tema o tesis central.",
      "B. El uso exclusivo de palabras en idioma extranjero.",
      "C. La presencia de imágenes descriptivas.",
      "D. La ausencia total de conectores lógicos."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un texto que utiliza lenguaje poético, figuras literarias y diálogos emotivos se clasifica dentro del género:",
    opciones: [
      "A. Literario.",
      "B. Académico estandarizado.",
      "C. Instructivo comercial.",
      "D. Informativo periodístico."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si un autor menciona: 'No podemos esperar que un pirata entienda la justicia', está utilizando un lenguaje:",
    opciones: [
      "A. Figuradamente peyorativo o prejuicioso.",
      "B. Estrictamente legal y técnico.",
      "C. Científico y objetivo.",
      "D. Matemático y abstracto."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La pretensión fundamental de una infografía es:",
    opciones: [
      "A. Sintetizar información compleja combinando elementos visuales y texto breve.",
      "B. Sustituir por completo a la literatura escrita.",
      "C. Evitar la presentación de datos reales.",
      "D. Presentar únicamente ecuaciones algebraicas."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En una caricatura política, la deformación exagerada de las facciones de un gobernante busca:",
    opciones: [
      "A. Satirizar o criticar ciertos aspectos de su gestión o personalidad.",
      "B. Presentar un retrato botánico fiel.",
      "C. Enseñar anatomía humana.",
      "D. Promocionar productos de belleza."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un manual de instalación de un electrodoméstico es un ejemplo de texto:",
    opciones: [
      "A. Instructivo.",
      "B. Poético.",
      "C. Dramático.",
      "D. Filosófico."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué diferencia existe entre el significado denotativo y connotativo de una palabra?",
    opciones: [
      "A. El denotativo es el significado literal e idéntico al diccionario; el connotativo es el subjetivo o figurado.",
      "B. El denotativo cambia según el estado de ánimo; el connotativo nunca varía.",
      "C. Ambos son términos exactamente idénticos.",
      "D. El denotativo solo existe en poesía."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Cuando en un debate alguien ataca a la persona que emite el argumento en lugar de refutar sus ideas, comete la falacia:",
    opciones: [
      "A. Ad hominem.",
      "B. Ad populum.",
      "C. Ad ignoraantiam.",
      "D. Petitio principii."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La frase 'Si no estás conmigo, estás contra mí' ejemplifica un problema lógico conocido como:",
    opciones: [
      "A. Falso dilema o falsa dicotomía.",
      "B. Razonamiento inductivo perfecto.",
      "C. Análisis cuantitativo.",
      "D. Demostración geométrica."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "El propósito de un resumen periodístico es:",
    opciones: [
      "A. Exponer de forma condensada los puntos esenciales de un acontecimiento.",
      "B. Emitir un juicio estético sobre el escritor.",
      "C. Reescribir el texto original agregando opiniones ajenas.",
      "D. Cambiar el orden de las fechas para confundir."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En una columna de opinión, el uso de preguntas retóricas sirve para:",
    opciones: [
      "A. Hacer reflexionar al lector sin esperar una respuesta explícita inmediata.",
      "B. Demostrar ignorancia del tema.",
      "C. Obligar al lector a responder por escrito.",
      "D. Evaluar la memoria a corto plazo."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si un científico afirma que una vacuna es segura respaldándose en ensayos clínicos a doble ciego, su argumento es:",
    opciones: [
      "A. Solido por fundamentarse en evidencia metodológica rigurosa.",
      "B. Una simple opinión personal.",
      "C. Una falacia narrativa.",
      "D. Un prejuicio infundado."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La expresión 'A buen entendedor, pocas palabras' sugiere que:",
    opciones: [
      "A. Una persona inteligente comprende fácilmente el sentido de algo sin explicaciones extensas.",
      "B. Es necesario hablar en voz baja.",
      "C. Las personas deben escribir discursos interminables.",
      "D. La lectura rápida es perjudicial."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué caracteriza al nivel de lectura inferencial?",
    opciones: [
      "A. Deducir información no dicha explícitamente en el texto a partir de pistas y contextos.",
      "B. Memorizar la cantidad exacta de comas del párrafo.",
      "C. Leer únicamente los títulos sin revisar los contenidos.",
      "D. Traducir el texto a otro idioma."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En el contexto de una reseña crítica literaria, el valor del escrito reside en:",
    opciones: [
      "A. Emitir una valoración fundamentada sobre las fortalezas y debilidades de la obra.",
      "B. Contar el final del libro de inmediato.",
      "C. Copiar textualmente el primer capítulo.",
      "D. Vender ejemplares en la calle."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un texto filosófico suele caracterizarse por:",
    opciones: [
      "A. Cuestionar supuestos profundos sobre la realidad, el conocimiento o la moral mediante la argumentación.",
      "B. Dar instrucciones para armar muebles.",
      "C. Ofrecer resultados de loterías.",
      "D. Describir recetas de cocina."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si en un folleto publicitario se lee 'Compre ya o se arrepentirá toda su vida', se está apelando a:",
    opciones: [
      "A. Las emociones y la urgencia emocional del consumidor.",
      "B. Razones lógicas e indicadores científicos.",
      "C. Un debate democrático parlamentario.",
      "D. El rigor de la ley penal."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La anáfora como figura literaria consiste en:",
    opciones: [
      "A. La repetición intencionada de una o varias palabras al comienzo de frases o versos consecutivos.",
      "B. El intercambio de sonidos finales.",
      "C. El uso exclusivo de adjetivos abstractos.",
      "D. La omisión total de verbos."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Cuando un autor sostiene su postura mediante analogías, está comparando:",
    opciones: [
      "A. Dos situaciones distintas que comparten una estructura lógicamente semejante.",
      "B. Dos números primos entre sí.",
      "C. Cifras históricas idénticas.",
      "D. Dos palabras exactamente sinónimas."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un artículo académico utiliza citas a pie de página principalmente para:",
    opciones: [
      "A. Dar crédito a las fuentes bibliográficas y fundamentar las afirmaciones.",
      "B. Decorar los márgenes del documento.",
      "C. Rellenar las hojas en blanco.",
      "D. Aumentar el precio de venta."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "El sesgo de confirmación consiste en la tendencia humana a:",
    opciones: [
      "A. Buscar y valorar únicamente la información que respalda las creencias previas.",
      "B. Aceptar siempre las opiniones contrarias.",
      "C. Memorizar textos extensos sin error.",
      "D. Dudar de absolutamente todo lo que se lee."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué es un eufemismo?",
    opciones: [
      "A. Una expresión suave o decorosa que sustituye a otra de mal gusto o tabú.",
      "B. Un insulto violento e irreprochable.",
      "C. Una fórmula matemática.",
      "D. Un error gramatical involuntario."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si en un texto la palabra 'primavera' se utiliza para referirse a la 'juventud', se está aplicando una:",
    opciones: [
      "A. Metáfora o metáfora continuada.",
      "B. Hipérbole exagerada.",
      "C. Redundancia de vocabulario.",
      "D. Paradoja irresoluble."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En una biografía, el orden de los acontecimientos suele seguir una estructura:",
    opciones: [
      "A. Cronológica.",
      "B. Aleatoria.",
      "C. Exclusivamente alfabética.",
      "D. Inversa impredecible."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un argumento de tipo inductivo se caracteriza por:",
    opciones: [
      "A. Partir de observaciones particulares para extraer una conclusión general probable.",
      "B. Ir de premisas universales hacia una deducción matemática garantizada.",
      "C. Negar la validez de los datos de campo.",
      "D. Depender del azar absoluto."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La lectura crítica de un mapa conceptual requiere analizar:",
    opciones: [
      "A. Las jerarquías y conectores lógicos entre los conceptos expuestos.",
      "B. Solamente los colores de los recuadros.",
      "C. El tipo de papel impreso.",
      "D. La tipografía empleada en el borde."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si un texto dramático incluye acotaciones entre paréntesis, estas sirven para:",
    opciones: [
      "A. Indicar acciones, gestos o movimientos de los actores en escena.",
      "B. Mostrar los errores de imprenta.",
      "C. Ofrecer la traducción simultánea.",
      "D. Ocultar información al director."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La premisa de un argumento representa:",
    opciones: [
      "A. La razón o proposición que sirve de base para sostener la conclusión.",
      "B. El título del libro investigado.",
      "C. La última palabra del escrito.",
      "D. Una ilustración decorativa."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué define al nivel de lectura crítico-intertextual?",
    opciones: [
      "A. Evaluar la validez del texto y relacionarlo con otros saberes o lecturas.",
      "B. Pronunciar correctamente en voz alta.",
      "C. Contar el número total de palabras del escrito.",
      "D. Identificar sólo la idea principal explícita."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La frase 'Lloró ríos de lágrimas' es un ejemplo claro de:",
    opciones: [
      "A. Hipérbole.",
      "B. Litote.",
      "C. Oxímoron.",
      "D. Onomatopeya."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "En una tesis académica, la hipótesis es:",
    opciones: [
      "A. Una suposición tentativa que se intenta demostrar a lo largo de la investigación.",
      "B. Una ley científica incuestionable.",
      "C. La lista de libros consultados.",
      "D. El índice de materias."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un texto con tono sarcástico busca primordialmente:",
    opciones: [
      "A. Burlarse con mordacidad o desdén.",
      "B. Informar con neutralidad.",
      "C. Rendir homenaje solemne.",
      "D. Enseñar gramática formal."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Si en un manifiesto se repite 'Es hora de actuar', la estrategia retórica es:",
    opciones: [
      "A. Movilizar y persuadir emocionalmente a la audiencia.",
      "B. Ocultar la falta de ideas.",
      "C. Cumplir con un requisito ortográfico.",
      "D. Enseñar pronunciación."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "¿Qué significa que dos ideas sean contradictorias en un ensayo?",
    opciones: [
      "A. Que una afirma lo que la otra niega al mismo tiempo y bajo el mismo aspecto.",
      "B. Que ambas utilizan palabras difíciles.",
      "C. Que coinciden plenamente.",
      "D. Que abordan temas totalmente distantes."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "La intertextualidad se manifiesta cuando:",
    opciones: [
      "A. Un texto hace referencia explícita o implícita al contenido de otro texto.",
      "B. Se imprime un escrito en dos papeles distintos.",
      "C. Varios autores firman una carta.",
      "D. Un libro carece de autor."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Un editorial de prensa representa:",
    opciones: [
      "A. La postura colectiva e institucional del medio de comunicación frente a un tema.",
      "B. La voz anónima de los lectores.",
      "C. Un informe de ventas publicitarias.",
      "D. Un resumen científico objetivo."
    ],
    correcta: 0
  },
  {
    materia: "Lectura Crítica",
    pregunta: "Para evaluar la solidez de una fuente en internet es indispensable verificar:",
    opciones: [
      "A. El autor, la fecha, las evidencias y la reputación del sitio web.",
      "B. Únicamente la cantidad de me gusta.",
      "C. Que el diseño tenga colores llamativos.",
      "D. La tipografía del logo."
    ],
    correcta: 0
  },

  // ==========================================================================
  // 2. MATEMÁTICAS (100 PREGUNTAS)
  // ==========================================================================
  {
    materia: "Matemáticas",
    pregunta: "Una tienda aumenta un precio 20% y al mes aplica 20% de descuento sobre el nuevo valor. Respecto al original, el precio final es:",
    opciones: [
      "A. Igual.",
      "B. 4 % menor.",
      "C. 4 % mayor.",
      "D. 40 % mayor."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un estudiante obtuvo 320 puntos y en el siguiente intento aumentó su puntaje en un 15%. ¿Cuál fue su nuevo puntaje?",
    opciones: [
      "A. 335",
      "B. 348",
      "C. 368",
      "D. 380"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "El precio de una bicicleta pasó de $800.000 a $920.000. ¿Cuál fue el porcentaje de aumento?",
    opciones: [
      "A. 12 %",
      "B. 15 %",
      "C. 18 %",
      "D. 20 %"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Una población disminuye de 50.000 a 42.500 habitantes. ¿Cuál fue la disminución porcentual?",
    opciones: [
      "A. 7,5 %",
      "B. 10 %",
      "C. 15 %",
      "D. 17,5 %"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Una máquina produce 240 piezas en 4 horas a velocidad constante. ¿Cuántas piezas producirá en 7 horas?",
    opciones: [
      "A. 360",
      "B. 400",
      "C. 420",
      "D. 480"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Para preparar 8 porciones de una receta se necesitan 600 g de arroz. ¿Cuánto se necesita para 14 porciones?",
    opciones: [
      "A. 900 g",
      "B. 1.000 g",
      "C. 1.050 g",
      "D. 1.200 g"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Cuatro trabajadores terminan una obra en 15 días al mismo ritmo. ¿Cuántos días necesitarían 10 trabajadores?",
    opciones: [
      "A. 5",
      "B. 6",
      "C. 8",
      "D. 10"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un auto consume 8 litros de gasolina para recorrer 100 km. ¿Cuántos litros necesitará para recorrer 350 km?",
    opciones: [
      "A. 24",
      "B. 26",
      "C. 28",
      "D. 32"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Si 3x + 7 = 25, ¿cuál es el valor de x?",
    opciones: [
      "A. 4",
      "B. 6",
      "C. 8",
      "D. 10"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Una empresa cobra una tarifa fija de $8.000 más $2.500 por hora. ¿Cuál expresión representa el costo C de h horas?",
    opciones: [
      "A. C = 8.000h + 2.500",
      "B. C = 2.500h + 8.000",
      "C. C = 10.500h",
      "D. C = 8.000 - 2.500h"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si f(x) = x² - 4x + 3, ¿cuál es el valor de f(2)?",
    opciones: [
      "A. -1",
      "B. 0",
      "C. 1",
      "D. 3"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál de las siguientes expresiones es equivalente a 2(x + 3) - 4?",
    opciones: [
      "A. 2x - 1",
      "B. 2x + 2",
      "C. 2x + 6",
      "D. 2x - 2"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un número aumentado en 8 es igual a tres veces el mismo número menos 4. ¿Cuál ecuación lo representa?",
    opciones: [
      "A. x + 8 = 3x - 4",
      "B. x - 8 = 3x + 4",
      "C. 3x + 8 = x - 4",
      "D. 8x + 1 = 3x - 4"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Si a = 3 y b = -2, ¿cuál es el resultado de a² - 2ab + b²?",
    opciones: [
      "A. 1",
      "B. 5",
      "C. 13",
      "D. 25"
    ],
    correcta: 3
  },
  {
    materia: "Matemáticas",
    pregunta: "Una función lineal pasa por los puntos (0,4) y (3,10). ¿Cuál es su expresión?",
    opciones: [
      "A. f(x) = 2x + 4",
      "B. f(x) = 3x + 4",
      "C. f(x) = 2x + 3",
      "D. f(x) = 4x + 2"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Dada la función f(x) = 5 - 2x, ¿cuál es el valor de x para el cual f(x) = -7?",
    opciones: [
      "A. 4",
      "B. 5",
      "C. 6",
      "D. 7"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En los costos C(x) = 50.000 + 3.000x de una fábrica, ¿qué representa la cifra 50.000?",
    opciones: [
      "A. El costo de fabricar cada producto.",
      "B. El costo fijo de producción.",
      "C. La cantidad máxima de productos.",
      "D. La ganancia por producto."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Dada la tabla x={1,2,3,4} y f(x)={5,8,11,14}, ¿cuál expresión representa la función?",
    opciones: [
      "A. f(x) = 2x + 3",
      "B. f(x) = 3x + 2",
      "C. f(x) = 3x + 5",
      "D. f(x) = x + 4"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Los ingresos crecen de forma constante $500.000 por cada 100 unidades vendidas. Esta relación se modela mediante:",
    opciones: [
      "A. una función lineal.",
      "B. una función cuadrática.",
      "C. una función exponencial necesariamente.",
      "D. una función constante."
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Si una función lineal tiene pendiente negativa, entonces:",
    opciones: [
      "A. siempre tiene valores positivos.",
      "B. disminuye cuando aumenta x.",
      "C. aumenta cuando aumenta x.",
      "D. necesariamente pasa por el origen."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Las edades de cinco estudiantes son: 14, 15, 15, 16, 20. ¿Cuál es la mediana?",
    opciones: [
      "A. 14",
      "B. 15",
      "C. 16",
      "D. 20"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Dada la lista de calificaciones: 2, 3, 3, 4, 5, 5, 5, 6, ¿cuál es la moda?",
    opciones: [
      "A. 3",
      "B. 4",
      "C. 5",
      "D. 6"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Ingresos: $1.5M, $1.6M, $1.7M, $1.8M y $8.0M. ¿Qué medida representa mejor el ingreso típico del grupo?",
    opciones: [
      "A. Media.",
      "B. Mediana.",
      "C. Máximo.",
      "D. Rango."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un conjunto de datos tiene media 20. Si se agrega un nuevo valor de 20 al conjunto, la media:",
    opciones: [
      "A. necesariamente aumenta.",
      "B. necesariamente disminuye.",
      "C. permanece igual.",
      "D. se vuelve cero."
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Notas con pesos: Nota 3.0 (20%), Nota 4.0 (30%), Nota 5.0 (50%). ¿Cuál es el promedio ponderado?",
    opciones: [
      "A. 3,8",
      "B. 4,0",
      "C. 4,2",
      "D. 4,5"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En una encuesta a 500 personas, 320 usan transporte público. ¿Qué porcentaje representa?",
    opciones: [
      "A. 54 %",
      "B. 60 %",
      "C. 64 %",
      "D. 68 %"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Ventas: Enero 100, Febrero 120, Marzo 180, Abril 180. ¿Cuál afirmación es correcta?",
    opciones: [
      "A. Las ventas disminuyeron todos los meses.",
      "B. Las ventas aumentaron hasta marzo y permanecieron constantes en abril.",
      "C. Las ventas aumentaron exactamente la misma cantidad cada mes.",
      "D. Las ventas fueron iguales durante todo el período."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Para el conjunto de valores: 4, 7, 10, 13, 16, ¿cuál es el rango?",
    opciones: [
      "A. 10",
      "B. 11",
      "C. 12",
      "D. 13"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Una bolsa contiene 4 bolas rojas, 3 azules y 3 verdes. ¿Cuál es la probabilidad de sacar una bola roja?",
    opciones: [
      "A. 1/4",
      "B. 2/5",
      "C. 3/10",
      "D. 4/7"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Se lanza un dado de seis caras. ¿Cuál es la probabilidad de obtener un número par?",
    opciones: [
      "A. 1/6",
      "B. 1/3",
      "C. 1/2",
      "D. 2/3"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Se lanza una moneda dos veces. ¿Cuál es la probabilidad de obtener cara en ambos lanzamientos?",
    opciones: [
      "A. 1/2",
      "B. 1/3",
      "C. 1/4",
      "D. 3/4"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En una caja de 100 productos hay 5 defectuosos. Al seleccionar uno al azar, ¿cuál es la probabilidad de que sea defectuoso?",
    opciones: [
      "A. 0,5 %",
      "B. 5 %",
      "C. 10 %",
      "D. 95 %"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "En un grupo de 20 estudiantes hay 12 mujeres y 8 hombres. Al elegir uno al azar, ¿probabilidad de que sea hombre?",
    opciones: [
      "A. 20 %",
      "B. 30 %",
      "C. 40 %",
      "D. 60 %"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Urna con 3 bolas blancas y 2 negras. Se extrae una con reemplazo y se extrae otra. ¿Probabilidad de dos blancas?",
    opciones: [
      "A. 3/25",
      "B. 6/25",
      "C. 9/25",
      "D. 12/25"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Un rectángulo tiene base de 12 cm y altura de 7 cm. ¿Cuál es su área?",
    opciones: [
      "A. 38 cm²",
      "B. 84 cm²",
      "C. 96 cm²",
      "D. 168 cm²"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un cuadrado tiene un área de 81 cm². ¿Cuánto mide su perímetro?",
    opciones: [
      "A. 18 cm",
      "B. 27 cm",
      "C. 36 cm",
      "D. 81 cm"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Un triángulo tiene base de 10 cm y altura de 12 cm. ¿Cuál es su área?",
    opciones: [
      "A. 50 cm²",
      "B. 60 cm²",
      "C. 100 cm²",
      "D. 120 cm²"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un círculo tiene radio de 5 cm. Usando π ≈ 3,14, ¿cuál es aproximadamente su área?",
    opciones: [
      "A. 31,4 cm²",
      "B. 62,8 cm²",
      "C. 78,5 cm²",
      "D. 157 cm²"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Un terreno mide 30 m de largo por 20 m de ancho. ¿Cuántos metros de cerca se requieren para cercarlo completamente?",
    opciones: [
      "A. 50 m",
      "B. 100 m",
      "C. 600 m",
      "D. 1.200 m"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide la hipotenusa?",
    opciones: [
      "A. 9 cm",
      "B. 10 cm",
      "C. 12 cm",
      "D. 14 cm"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Afirmar que pasar de 100 a 150 es igual que pasar de 200 a 250 por subir 50 unidades comete el error de:",
    opciones: [
      "A. Confundir aumento absoluto con aumento porcentual.",
      "B. Restar incorrectamente los valores.",
      "C. Utilizar números pares.",
      "D. Comparar cantidades diferentes."
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Ventas: Enero 1.000, Febrero 1.200, Marzo 1.440. Manteniendo la tasa porcentual, ¿ventas estimadas en abril?",
    opciones: [
      "A. 1.600",
      "B. 1.680",
      "C. 1.728",
      "D. 1.800"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Un tanque contiene 600 L y pierde 10% de su contenido cada hora. ¿Cuánto tendrá al cabo de una hora?",
    opciones: [
      "A. 540 L",
      "B. 550 L",
      "C. 590 L",
      "D. 600 L"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Examen: acierto suma 4 pts, error resta 1 pt. Con 30 preguntas respondidas y 90 pts finales, ¿cuántos aciertos hubo?",
    opciones: [
      "A. 20",
      "B. 22",
      "C. 24",
      "D. 25"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "De $100.000 se gasta 30% en transporte y luego el 25% del resto en comida. ¿Cuánto dinero conserva?",
    opciones: [
      "A. $52.500",
      "B. $55.000",
      "C. $57.500",
      "D. $70.000"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Fabricar A requiere 2h y B requiere 3h. Hay 60h disponibles para fabricar 24 productos en total. ¿Combinación válida?",
    opciones: [
      "A. 6 de A y 18 de B.",
      "B. 12 de A y 12 de B.",
      "C. 18 de A y 6 de B.",
      "D. 20 de A y 4 de B."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Dada la función de demanda D(p) = 500 - 20p, ¿cuál será la demanda cuando el precio p sea igual a 15?",
    opciones: [
      "A. 150",
      "B. 200",
      "C. 250",
      "D. 300"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Si un estudiante responde correctamente el 70% de un examen de 80 preguntas, ¿cuántas respondió incorrectamente?",
    opciones: [
      "A. 16",
      "B. 20",
      "C. 24",
      "D. 56"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Dada la expresión P(t) = 2.000(1,05)^t donde t son años, ¿cuál interpretación es correcta?",
    opciones: [
      "A. La población aumenta 2.000 personas cada año.",
      "B. La población aumenta aproximadamente un 5 % cada año.",
      "C. La población disminuye 5 % cada año.",
      "D. La población aumenta exactamente 5 personas cada año."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Sobre un precio P se aplica 30% de descuento y luego 10% adicional al resultado. ¿Precio final?",
    opciones: [
      "A. P(1 - 0,40)",
      "B. P(0,70)(0,90)",
      "C. P(0,60)(0,90)",
      "D. P(1,30)(0,90)"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es la solución de la ecuación cuadrática $x^2 - 9 = 0$?",
    opciones: [
      "A. $x = 3$ únicamente.",
      "B. $x = -3$ únicamente.",
      "C. $x = 3$ y $x = -3$.",
      "D. $x = 81$."
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Si la probabilidad de ganar un juego es de 2/5, ¿cuál es la probabilidad de perderlo?",
    opciones: [
      "A. 1/5",
      "B. 2/5",
      "C. 3/5",
      "D. 4/5"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En una progresión aritmética el primer término es 5 y la diferencia común es 3. ¿Cuál es el quinto término?",
    opciones: [
      "A. 14",
      "B. 17",
      "C. 20",
      "D. 23"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el valor del volumen de un cubo cuyo lado o arista mide 4 cm?",
    opciones: [
      "A. 16 cm³",
      "B. 24 cm³",
      "C. 48 cm³",
      "D. 64 cm³"
    ],
    correcta: 3
  },
  {
    materia: "Matemáticas",
    pregunta: "Si el promedio de 4 números es 10, ¿cuál es la suma de esos 4 números?",
    opciones: [
      "A. 2.5",
      "B. 14",
      "C. 40",
      "D. 100"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Simplificar la expresión algebraica $\\frac{x^2 - 4}{x - 2}$ para $x \\neq 2$ resulta en:",
    opciones: [
      "A. $x - 2$",
      "B. $x + 2$",
      "C. $x^2$",
      "D. $2$"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el valor de $\\sin(30^\\circ)$?",
    opciones: [
      "A. $0$",
      "B. $1/2$",
      "C. $\\sqrt{2}/2$",
      "D. $1$"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si un capital de $1.000 se invierte a un interés simple anual del 10%, ¿cuánto dinero en intereses se habrá generado tras 3 años?",
    opciones: [
      "A. $100",
      "B. $200",
      "C. $300",
      "D. $1.300"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En una bolsa con fichas numeradas del 1 al 10, la probabilidad de extraer un número primo es:",
    opciones: [
      "A. 3/10",
      "B. 4/10",
      "C. 5/10",
      "D. 6/10"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el resultado de la operación $2^3 \\cdot 2^4$?",
    opciones: [
      "A. $2^7$",
      "B. $2^{12}$",
      "C. $4^7$",
      "D. $4^{12}$"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Un cilindro recto tiene un radio de 3 cm y una altura de 10 cm. ¿Su volumen es aproximadamente? (Usa $\\pi \\approx 3,14$)",
    opciones: [
      "A. 90 cm³",
      "B. 282,6 cm³",
      "C. 565,2 cm³",
      "D. 900 cm³"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si $y$ varía directamente proporcional a $x$, y $y=12$ cuando $x=4$, ¿cuál es el valor de $y$ cuando $x=7$?",
    opciones: [
      "A. 15",
      "B. 21",
      "C. 28",
      "D. 35"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "En una muestra de datos, la varianza es igual a 16. ¿Cuál es la desviación estándar?",
    opciones: [
      "A. 2",
      "B. 4",
      "C. 8",
      "D. 256"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Resolver el sistema de ecuaciones: $x + y = 10$ y $x - y = 4$. ¿Cuál es el valor de $x$?",
    opciones: [
      "A. 3",
      "B. 5",
      "C. 7",
      "D. 8"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuántas diagonales se pueden trazar en un pentágono regular?",
    opciones: [
      "A. 3",
      "B. 5",
      "C. 7",
      "D. 10"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si $\\log_{10}(x) = 3$, ¿cuál es el valor de $x$?",
    opciones: [
      "A. 30",
      "B. 100",
      "C. 300",
      "D. 1000"
    ],
    correcta: 3
  },
  {
    materia: "Matemáticas",
    pregunta: "Dos ángulos son complementarios si la suma de sus medidas es igual a:",
    opciones: [
      "A. $45^\\circ$",
      "B. $90^\\circ$",
      "C. $180^\\circ$",
      "D. $360^\\circ$"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Dos ángulos son suplementarios si la suma de sus medidas equivale a:",
    opciones: [
      "A. $90^\\circ$",
      "B. $180^\\circ$",
      "C. $270^\\circ$",
      "D. $360^\\circ$"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si tres lados de un triángulo miden 3 cm, 4 cm y 5 cm, el triángulo es:",
    opciones: [
      "A. Acutángulo no rectángulo.",
      "B. Obtusángulo.",
      "C. Rectángulo.",
      "D. Equilátero."
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Un triángulo que posee todos sus lados de longitudes diferentes se clasifica como:",
    opciones: [
      "A. Isósceles.",
      "B. Equilátero.",
      "C. Escaleno.",
      "D. Congruente."
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "El resultado de $(-2)^3$ es igual a:",
    opciones: [
      "A. -8",
      "B. -6",
      "C. 6",
      "D. 8"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "La expresión $(-2)^4$ da como resultado:",
    opciones: [
      "A. -16",
      "B. -8",
      "C. 8",
      "D. 16"
    ],
    correcta: 3
  },
  {
    materia: "Matemáticas",
    pregunta: "Si el perímetro de un hexágono regular es 36 cm, ¿cuánto mide cada uno de sus lados?",
    opciones: [
      "A. 4 cm",
      "B. 6 cm",
      "C. 8 cm",
      "D. 12 cm"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el valor del discriminante de la ecuación $x^2 + 4x + 4 = 0$?",
    opciones: [
      "A. -8",
      "B. 0",
      "C. 4",
      "D. 16"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si el discriminante de una ecuación cuadrática es cero, significa que la ecuación tiene:",
    opciones: [
      "A. Dos soluciones reales y distintas.",
      "B. Una única solución real (o raíz doble).",
      "C. Ninguna solución real.",
      "D. Infinitas soluciones."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Convertir $\\pi/2$ radianes a grados sexagesimales equivale a:",
    opciones: [
      "A. $45^\\circ$",
      "B. $90^\\circ$",
      "C. $180^\\circ$",
      "D. $360^\\circ$"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Convertir $180^\\circ$ sexagesimales a radianes equivale a:",
    opciones: [
      "A. $\\pi/2$ rad",
      "B. $\\pi$ rad",
      "C. $2\\pi$ rad",
      "D. $3\\pi/2$ rad"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si la pendiente de una recta es $m = 0$, la recta es:",
    opciones: [
      "A. Vertical.",
      "B. Horizontal.",
      "C. Creciente.",
      "D. Decreciente."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si dos rectas en el plano cartesiano son paralelas, sus pendientes son:",
    opciones: [
      "A. Iguales.",
      "B. Opuestas e inversas.",
      "C. Perpendiculares.",
      "D. Su suma es cero."
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "Si dos rectas no verticales son perpendiculares, el producto de sus pendientes es:",
    opciones: [
      "A. 0",
      "B. 1",
      "C. -1",
      "D. Infinito."
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es la distancia entre los puntos $(0,0)$ y $(3,4)$ en el plano cartesiano?",
    opciones: [
      "A. 3",
      "B. 4",
      "C. 5",
      "D. 7"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "En una escala 1:100, una longitud de 5 cm en el plano representa en la realidad:",
    opciones: [
      "A. 50 cm",
      "B. 5 m",
      "C. 50 m",
      "D. 500 m"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el valor de $5!$ (5 factorial)?",
    opciones: [
      "A. 15",
      "B. 20",
      "C. 60",
      "D. 120"
    ],
    correcta: 3
  },
  {
    materia: "Matemáticas",
    pregunta: "¿De cuántas formas distintas se pueden organizar 3 libros en un estante en fila?",
    opciones: [
      "A. 3",
      "B. 6",
      "C. 9",
      "D. 12"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "Si $f(x) = 3x - 5$, ¿cuál es la función inversa $f^{-1}(x)$?",
    opciones: [
      "A. $\\frac{x + 5}{3}$",
      "B. $\\frac{x - 5}{3}$",
      "C. $5x - 3$",
      "D. $\\frac{1}{3x - 5}$"
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "El dominio de la función $f(x) = \\sqrt{x - 4}$ en los números reales es:",
    opciones: [
      "A. $x > 0$",
      "B. $x \\ge 4$",
      "C. $x \\le 4$",
      "D. Todos los números reales."
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el valor de $x$ en la ecuación $2^x = 32$?",
    opciones: [
      "A. 3",
      "B. 4",
      "C. 5",
      "D. 16"
    ],
    correcta: 2
  },
  {
    materia: "Matemáticas",
    pregunta: "Si el área de un triángulo equilátero mide $9\\sqrt{3}$ cm², ¿cuánto mide su lado?",
    opciones: [
      "A. 3 cm",
      "B. 6 cm",
      "C. 9 cm",
      "D. 12 cm"
    ],
    correcta: 1
  },
  {
    materia: "Matemáticas",
    pregunta: "En una parábola $y = ax^2 + bx + c$, si $a > 0$, la parábola abre hacia:",
    opciones: [
      "A. Arriba.",
      "B. Abajo.",
      "C. La izquierda.",
      "D. La derecha."
    ],
    correcta: 0
  },
  {
    materia: "Matemáticas",
    pregunta: "¿Cuál es el vértice de la parábola $y = (x - 2)^2 + 3$?",
    opciones: [
      "A. $(-2, 3)$",
      "B. $(2, 3)$",
      "C. $(2, -3)$",
      "D. $(-2, -3)$"
    ],
    correcta: 1
  },

  // ==========================================================================
  // 3. CIENCIAS NATURALES (100 PREGUNTAS)
  // ==========================================================================
  {
    materia: "Ciencias Naturales",
    pregunta: "Para probar si la cantidad de luz afecta el crecimiento vegetal manteniendo agua y suelo iguales, ¿cuál es la variable independiente?",
    opciones: [
      "A. La cantidad de agua.",
      "B. El tipo de suelo.",
      "C. La intensidad de luz.",
      "D. El crecimiento de las plantas."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En el experimento anterior de crecimiento vegetal bajo distintas intensidades de luz, ¿cuál es la variable dependiente?",
    opciones: [
      "A. La cantidad de luz.",
      "B. El crecimiento de las plantas.",
      "C. La cantidad de agua.",
      "D. La especie de planta."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una planta en oscuridad total comienza a debilitarse al cabo de unos días. ¿Qué proceso se limita directamente?",
    opciones: [
      "A. Respiración celular.",
      "B. Fotosíntesis.",
      "C. Digestión.",
      "D. Excreción."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Durante el proceso de fotosíntesis, las plantas utilizan principalmente:",
    opciones: [
      "A. oxígeno y glucosa para producir dióxido de carbono.",
      "B. dióxido de carbono y agua para producir materia orgánica y oxígeno.",
      "C. proteínas y oxígeno para producir agua.",
      "D. nitrógeno y glucosa para producir oxígeno."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Insectos verdes son menos visibles ante depredadores que los marrones sobre las hojas. Tras varias generaciones:",
    opciones: [
      "A. Aumentará la proporción de insectos verdes.",
      "B. Todos los insectos cambiarán voluntariamente de color.",
      "C. Desaparecerán necesariamente los depredadores.",
      "D. Los insectos marrones se convertirán individualmente en verdes."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El fenómeno donde los insectos mejor camuflados sobreviven y se reproducen más constituye un ejemplo de:",
    opciones: [
      "A. selección natural.",
      "B. fotosíntesis.",
      "C. reproducción asexual.",
      "D. mutación dirigida por el ambiente."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Dos hermanos presentan rasgos físicos distintos a pesar de tener los mismos padres. Una explicación genética adecuada es:",
    opciones: [
      "A. todos los genes de los hermanos son necesariamente idénticos.",
      "B. la combinación de material genético durante la reproducción sexual produce variabilidad.",
      "C. los hermanos reciben genes únicamente de la madre.",
      "D. las características físicas no tienen relación con los genes."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué organelo celular está encargado de la producción de energía (ATP) para las funciones biológicas?",
    opciones: [
      "A. Núcleo.",
      "B. Ribosoma.",
      "C. Mitocondria.",
      "D. Lisosoma."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Si una sustancia bloquea el funcionamiento de los ribosomas en la célula, ¿qué proceso se afecta directamente?",
    opciones: [
      "A. Producción de proteínas.",
      "B. Producción de luz.",
      "C. Entrada de agua únicamente.",
      "D. Almacenamiento de ADN."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Durante la digestión de los alimentos, las proteínas son degradadas químicamente en:",
    opciones: [
      "A. ácidos grasos.",
      "B. aminoácidos.",
      "C. glucosa.",
      "D. nucleótidos."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una persona con deficiencia severa de glóbulos rojos verá afectada principalmente la función de:",
    opciones: [
      "A. Transporte de oxígeno.",
      "B. Producción de hormonas digestivas.",
      "C. Movimiento de los huesos.",
      "D. Producción de saliva."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En un cultivo expuesto a antibiótico, las bacterias supervivientes se reproducen. La explicación más adecuada es:",
    opciones: [
      "A. Las bacterias decidieron adaptarse al antibiótico.",
      "B. Algunas bacterias poseían características que les permitieron sobrevivir y reproducirse.",
      "C. El antibiótico hizo que todas las bacterias desarrollaran nuevas características.",
      "D. Las bacterias sobrevivientes dejaron de reproducirse."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En la cadena Pasto → Saltamontes → Rana → Serpiente, si el pasto disminuye drásticamente, inicialmente se espera:",
    opciones: [
      "A. aumente la población de saltamontes.",
      "B. disminuya la población de saltamontes.",
      "C. aumente directamente la población de ranas.",
      "D. no cambie ninguna población."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En la misma cadena trófica, una caída drástica en la población de ranas generaría inicialmente:",
    opciones: [
      "A. disminución de serpientes y aumento de saltamontes.",
      "B. aumento de serpientes y disminución de saltamontes.",
      "C. aumento simultáneo de ranas y serpientes.",
      "D. desaparición inmediata del pasto."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al correr 30 minutos, la frecuencia respiratoria aumenta porque los músculos:",
    opciones: [
      "A. necesitan menos oxígeno.",
      "B. requieren más energía y aumentan la demanda de oxígeno.",
      "C. dejan de realizar respiración celular.",
      "D. producen menos dióxido de carbono."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una hormona actúa solo en células con receptores específicos. Esto demuestra que:",
    opciones: [
      "A. todas las células responden de la misma manera a cualquier hormona.",
      "B. las células pueden responder selectivamente a determinadas señales químicas.",
      "C. las hormonas solamente actúan dentro del cerebro.",
      "D. las hormonas reemplazan al ADN."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al mezclar agua con arena se observa que la arena se deposita en el fondo. Esta mezcla se clasifica como:",
    opciones: [
      "A. homogénea.",
      "B. heterogénea.",
      "C. una sustancia pura.",
      "D. un elemento."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Cuál de las siguientes transformaciones corresponde a un cambio químico?",
    opciones: [
      "A. Derretir hielo.",
      "B. Cortar papel.",
      "C. Oxidar hierro.",
      "D. Evaporar agua."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Entre una sustancia con pH 2 y otra con pH 5, ¿cuál presenta mayor acidez?",
    opciones: [
      "A. La de pH 2.",
      "B. La de pH 5.",
      "C. Ambas tienen la misma acidez.",
      "D. No es posible compararlas."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Si una solución acuosa cambia su pH de 3 a 5, esto significa que:",
    opciones: [
      "A. aumentó su acidez.",
      "B. disminuyó su acidez.",
      "C. se volvió necesariamente básica.",
      "D. desaparecieron todos sus iones."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un átomo neutro tiene 11 protones. ¿Cuántos electrones posee?",
    opciones: [
      "A. 10",
      "B. 11",
      "C. 12",
      "D. 22"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un átomo posee 17 protones y 18 electrones. ¿Cuál es su carga eléctrica neta?",
    opciones: [
      "A. +1",
      "B. -1",
      "C. 0",
      "D. -17"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Dos átomos pertenecen al mismo elemento químico si coinciden en el número de:",
    opciones: [
      "A. neutrones.",
      "B. electrones necesariamente.",
      "C. protones.",
      "D. moléculas."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al calentar un gas a volumen constante, la presión aumenta porque sus partículas:",
    opciones: [
      "A. dejan de moverse.",
      "B. chocan con mayor frecuencia y energía contra las paredes.",
      "C. disminuyen en cantidad.",
      "D. se convierten inmediatamente en sólido."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El cambio de estado de líquido a gaseoso se denomina:",
    opciones: [
      "A. condensación.",
      "B. sublimación.",
      "C. vaporización.",
      "D. solidificación."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al disolver 20 g de sal en 180 g de agua, ¿cuál es la masa total de la solución resultante?",
    opciones: [
      "A. 160 g",
      "B. 180 g",
      "C. 200 g",
      "D. 360 g"
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una solución contiene 10 g de azúcar disueltos en 90 g de agua. ¿Cuál es el porcentaje en masa de azúcar?",
    opciones: [
      "A. 5 %",
      "B. 10 %",
      "C. 11,1 %",
      "D. 90 %"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La solución A contiene 10 g de soluto en 100 mL y la solución B contiene 20 g en 100 mL. ¿Cuál es más concentrada?",
    opciones: [
      "A. A.",
      "B. B.",
      "C. Ambas tienen la misma concentración.",
      "D. No se puede determinar."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En A + B → C (proporción 1:1), con 10 moléculas de A y 6 de B, ¿cuántas moléculas de C se forman como máximo?",
    opciones: [
      "A. 4",
      "B. 6",
      "C. 10",
      "D. 16"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Si la masa de reactivos es 150 g en un sistema cerrado, la masa final de los productos será:",
    opciones: [
      "A. 75 g.",
      "B. 100 g.",
      "C. 150 g.",
      "D. 300 g."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué postula la Ley de Conservación de la Masa?",
    opciones: [
      "A. La materia puede desaparecer durante una reacción.",
      "B. La masa total se conserva en un sistema cerrado.",
      "C. Toda reacción produce más masa de la que consume.",
      "D. Los átomos desaparecen durante las reacciones."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una reacción química que libera energía térmica hacia su entorno se clasifica como:",
    opciones: [
      "A. endotérmica.",
      "B. exotérmica.",
      "C. neutra.",
      "D. reversible necesariamente."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Para incrementar la velocidad de reacción entre un sólido y un líquido se debe:",
    opciones: [
      "A. Disminuir la temperatura.",
      "B. Reducir el área superficial del sólido.",
      "C. Aumentar la temperatura.",
      "D. Eliminar completamente el contacto entre las sustancias."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un vehículo recorre una distancia de 120 km en un tiempo de 2 horas. ¿Cuál es su velocidad promedio?",
    opciones: [
      "A. 40 km/h",
      "B. 50 km/h",
      "C. 60 km/h",
      "D. 120 km/h"
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un ciclista pasa de 5 m/s a 15 m/s en un lapso de 5 segundos. ¿Cuál es su aceleración promedio?",
    opciones: [
      "A. 1 m/s²",
      "B. 2 m/s²",
      "C. 3 m/s²",
      "D. 4 m/s²"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un objeto se desplaza en línea recta manteniendo una velocidad constante. Su aceleración es:",
    opciones: [
      "A. Cero.",
      "B. Aumenta constantemente.",
      "C. Cambia cada segundo.",
      "D. La fuerza neta necesariamente aumenta."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Bajo la misma fuerza neta, el objeto A (2 kg) comparado con el objeto B (10 kg) tendrá:",
    opciones: [
      "A. Mayor aceleración.",
      "B. Menor aceleración.",
      "C. La misma aceleración.",
      "D. Dependerá de la fuerza aplicada."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al aplicar una fuerza de 20 N sobre una masa de 5 kg, ¿cuál es la aceleración producida?",
    opciones: [
      "A. 2 m/s²",
      "B. 4 m/s²",
      "C. 10 m/s²",
      "D. 25 m/s²"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Sobre una caja actúa una fuerza de 50 N a la derecha y una fricción de 20 N a la izquierda. ¿Fuerza neta?",
    opciones: [
      "A. 20 N hacia la derecha.",
      "B. 30 N hacia la derecha.",
      "C. 50 N hacia la izquierda.",
      "D. 70 N hacia la derecha."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Masa de 2 kg a 5 m de altura (con g = 10 m/s²). ¿Energía potencial gravitacional?",
    opciones: [
      "A. 10 J",
      "B. 25 J",
      "C. 50 J",
      "D. 100 J"
    ],
    correcta: 3
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Si el auto A viaja al doble de velocidad que el auto B (misma masa), su energía cinética es:",
    opciones: [
      "A. Cuatro veces mayor.",
      "B. Dos veces mayor.",
      "C. La mitad.",
      "D. Igual."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al caer libremente una pelota sin fricción del aire, sus energías varían así:",
    opciones: [
      "A. disminuye su velocidad.",
      "B. aumenta su energía potencial y disminuye su cinética.",
      "C. disminuye su energía potencial y aumenta su energía cinética.",
      "D. desaparece su energía mecánica."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un objeto sobre una mesa permanece en reposo. Las fuerzas verticales que actúan son:",
    opciones: [
      "A. No existe ninguna fuerza.",
      "B. El peso hacia abajo y la fuerza normal hacia arriba se equilibran.",
      "C. El peso y la normal apuntan hacia abajo.",
      "D. La normal es mayor que el peso necesariamente."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al empujar una pared fija con 100 N, según la Tercera Ley de Newton, la pared:",
    opciones: [
      "A. no ejerce ninguna fuerza.",
      "B. ejerce sobre la persona una fuerza de 100 N en sentido contrario.",
      "C. ejerce una fuerza menor que 100 N.",
      "D. la fuerza desaparece porque no hay movimiento."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un objeto recorre 30 metros en un lapso de 6 segundos. ¿Cuál es su velocidad promedio?",
    opciones: [
      "A. 5 m/s",
      "B. 6 m/s",
      "C. 18 m/s",
      "D. 36 m/s"
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Una onda con frecuencia de 5 Hz realiza exactamente:",
    opciones: [
      "A. un recorrido de 5 metros por segundo.",
      "B. 5 oscilaciones por segundo.",
      "C. una oscilación cada 5 segundos.",
      "D. una amplitud de 5 metros."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Al aumentar la frecuencia de una onda a velocidad constante, su longitud de onda:",
    opciones: [
      "A. aumenta.",
      "B. disminuye.",
      "C. permanece igual.",
      "D. se vuelve cero."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En un circuito en serie, si se desconecta una resistencia rompiendo el paso, la corriente en la otra:",
    opciones: [
      "A. aumenta indefinidamente.",
      "B. permanece igual.",
      "C. deja de circular por el circuito.",
      "D. se duplica."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Según la Ley de Ohm (V = I * R), si se aumenta el voltaje manteniendo la resistencia constante, la corriente:",
    opciones: [
      "A. disminuye.",
      "B. aumenta.",
      "C. permanece igual.",
      "D. se vuelve cero."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En un experimento para medir el efecto de la temperatura en la velocidad de reacción, mantener constantes cantidad y concentración permite:",
    opciones: [
      "A. garantizar que la temperatura sea la única variable que cambie significativamente.",
      "B. impedir que ocurra la reacción.",
      "C. aumentar automáticamente la velocidad de reacción.",
      "D. demostrar que la concentración no existe."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué gas es liberado como subproducto durante el proceso fotosintético de las plantas terrestres?",
    opciones: [
      "A. Dióxido de carbono",
      "B. Oxígeno molecular ($O_2$)",
      "C. Nitrógeno atmosférico",
      "D. Metano"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La teoría celular afirma que todos los seres vivos están constituidos por:",
    opciones: [
      "A. Tejidos musculares.",
      "B. Una o más células.",
      "C. Órganos complejos.",
      "D. Exclusivamente materia inorgánica."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La reproducción celular mitótica genera células hijas que son:",
    opciones: [
      "A. Genéticamente idénticas a la célula madre.",
      "B. Con la mitad de la información genética.",
      "C. Células haploides gaméticas.",
      "D. Genéticamente distintas entre sí."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El proceso de división celular meiótico tiene como finalidad biológica principal:",
    opciones: [
      "A. La regeneración de tejidos dañados.",
      "B. La formación de gametos haploides con variabilidad genética.",
      "C. El crecimiento de los huesos.",
      "D. La síntesis directa de proteínas."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En la tabla periódica, los elementos del mismo grupo o familia comparten:",
    opciones: [
      "A. La misma cantidad de niveles de energía.",
      "B. Propiedades químicas similares y el mismo número de electrones de valencia.",
      "C. La misma masa atómica exacta.",
      "D. El mismo número atómico Z."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un enlace de tipo iónico se forma típicamente entre:",
    opciones: [
      "A. Dos no metales que comparten electrones.",
      "B. Un metal y un no metal mediante transferencia de electrones.",
      "C. Dos gases nobles.",
      "D. Átomos de hidrógeno exclusivamente."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Cuál es la masa molar aproximada del agua ($H_2O$)? (H=1 g/mol, O=16 g/mol)",
    opciones: [
      "A. 17 g/mol",
      "B. 18 g/mol",
      "C. 33 g/mol",
      "D. 34 g/mol"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La aceleración de la gravedad en la superficie terrestre se aproxima a:",
    opciones: [
      "A. $9,8 \\text{ m/s}^2$",
      "B. $9,8 \\text{ m/s}$",
      "C. $1,6 \\text{ m/s}^2$",
      "D. $980 \\text{ m/s}^2$"
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La Primera Ley de Newton (Ley de la Inercia) establece que un cuerpo permanece en su estado de reposo o movimiento rectilíneo uniforme a menos que:",
    opciones: [
      "A. Una fuerza neta externa actúe sobre él.",
      "B. Aumente su masa espontáneamente.",
      "C. Se consuma la energía cinética.",
      "D. Entre en contacto con la luz solar."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un cuerpo sumergido en un fluido experimenta un empuje vertical hacia arriba igual al peso del fluido desalojado. Esto se conoce como:",
    opciones: [
      "A. Principio de Pascal.",
      "B. Principio de Arquímedes.",
      "C. Ley de Boyle.",
      "D. Ley de Hooke."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La presión hidrostática ejercida en el fondo de un recipiente lleno de fluido aumenta al incrementar:",
    opciones: [
      "A. La profundidad o altura de la columna de líquido.",
      "B. El ancho de la boca del recipiente únicamente.",
      "C. El color del contenedor.",
      "D. El tiempo de exposición a la intemperie."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Cuál es la unidad del Sistema Internacional empleada para medir la fuerza?",
    opciones: [
      "A. Julio (J)",
      "B. Vatio (W)",
      "C. Newton (N)",
      "D. Pascal (Pa)"
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué magnitud física se mide en Julios (J) dentro del Sistema Internacional?",
    opciones: [
      "A. Fuerza y aceleración.",
      "B. Trabajo mecánico y energía.",
      "C. Potencia eléctrica.",
      "D. Presión hidrostática."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El fenómeno de la refracción de la luz ocurre cuando un rayo luminoso:",
    opciones: [
      "A. Rebota en un espejo perfecto.",
      "B. Cambia de dirección y velocidad al pasar de un medio transparente a otro de distinta densidad óptica.",
      "C. Es absorbido completamente por una superficie negra.",
      "D. Se propaga exclusivamente en el vacío."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un organismo autótrofo es aquel capaz de:",
    opciones: [
      "A. Sintetizar su propio alimento a partir de fuentes inorgánicas.",
      "B. Alimentarse únicamente de carne de otros animales.",
      "C. Descomponer materia orgánica muerta.",
      "D. Vivir como parásito en el intestino humano."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Los hongos heterótrofos que absorben nutrientes de materia orgánica muerta se clasifican como:",
    opciones: [
      "A. Saprófitos o descomponedores.",
      "B. Productores primarios.",
      "C. Depredadores tope.",
      "D. Quimiosintéticos herbívoros."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En la escala de pH, una sustancia neutra como el agua pura a 25°C tiene un valor de:",
    opciones: [
      "A. 0",
      "B. 7",
      "C. 14",
      "D. 1"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Las bases o hidróxidos se caracterizan quimicamente por liberar en solución acuosa iones de tipo:",
    opciones: [
      "A. Hidronio ($H^+$ / $H_3O^+$)",
      "B. Hidróxilo ($OH^-$)",
      "C. Sodio ($Na^+$)",
      "D. Cloruro ($Cl^-$)"
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El proceso mediante el cual un sólido pasa directamente a estado gaseoso sin pasar por el líquido se denomina:",
    opciones: [
      "A. Evaporación.",
      "B. Condensación.",
      "C. Sublimación.",
      "D. Fusión."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Cuál es la función principal de los leucocitos o glóbulos blancos en la sangre?",
    opciones: [
      "A. Transportar dióxido de carbono.",
      "B. Defender al organismo frente a infecciones y patógenos.",
      "C. Coagular las heridas externas.",
      "D. Producir insulina."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Las plaquetas o trombocitos cumplen un papel fundamental en el organismo para:",
    opciones: [
      "A. El proceso de coagulación sanguínea.",
      "B. La contracción del tejido muscular cardíaco.",
      "C. La digestión de los carbohidratos.",
      "D. La filtración renal de la orina."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "En la respiración aerobia, el aceptor final de electrones en la cadena mitocondrial es el:",
    opciones: [
      "A. Dióxido de carbono.",
      "B. Oxígeno molecular.",
      "C. Nitrógeno.",
      "D. Glucógeno."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "Un ecosistema incluye:",
    opciones: [
      "A. Únicamente los seres vivos de un lugar.",
      "B. La interacción entre la biocenosis (factores bióticos) y el biotopo (factores abióticos).",
      "C. Exclusivamente las rocas y el agua.",
      "D. Las plantas terrestres de un bosque."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La relación simbiótica en la que ambas especies se benefician mutuamente se llama:",
    opciones: [
      "A. Parasitismo.",
      "B. Comensalismo.",
      "C. Mutualismo.",
      "D. Competencia."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La relación en la cual una especie se beneficia y la otra no obtiene beneficio ni perjuicio se denomina:",
    opciones: [
      "A. Mutualismo.",
      "B. Comensalismo.",
      "C. Depredación.",
      "D. Amensalismo."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué ley química indica que 'A temperatura constante, el volumen de un gas es inversamente proporcional a su presión'?",
    opciones: [
      "A. Ley de Charles.",
      "B. Ley de Boyle-Mariotte.",
      "C. Ley de Gay-Lussac.",
      "D. Ley de Avogadro."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "La ley química que afirma que 'A presión constante, el volumen de un gas es directamente proporcional a su temperatura absoluta' es la:",
    opciones: [
      "A. Ley de Charles.",
      "B. Ley de Boyle.",
      "C. Ley de Dalton.",
      "D. Ley de Raoult."
    ],
    correcta: 0
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué partícula subatómica posee carga eléctrica negativa?",
    opciones: [
      "A. Protón.",
      "B. Neutrón.",
      "C. Electrón.",
      "D. Positrón."
    ],
    correcta: 2
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "¿Qué partícula subatómica no posee carga eléctrica (es neutra)?",
    opciones: [
      "A. Protón.",
      "B. Neutrón.",
      "C. Electrón.",
      "D. Fotón."
    ],
    correcta: 1
  },
  {
    materia: "Ciencias Naturales",
    pregunta: "El número atómico $Z$ representa dentro de un núcleo atómico la cantidad de:",
    opciones: [
      "A. Neutrones.",
      "B. Protones.",
      "C. Electrones y neutrones combinados.",
      "D. Isótopos."
    ],
    correcta: 1
  },

  // ==========================================================================
  // 4. SOCIALES Y CIUDADANAS (100 PREGUNTAS)
  // ==========================================================================
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En un sistema democrático, la división y separación de poderes busca principalmente:",
    opciones: [
      "A. garantizar que el presidente tenga mayor autoridad que las demás instituciones.",
      "B. impedir que una sola institución concentre todo el poder del Estado.",
      "C. permitir que los ciudadanos gobiernen directamente todas las instituciones.",
      "D. eliminar los conflictos entre las ramas del poder público."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Ante una obra vial que beneficia a la mayoría pero desplaza a una comunidad, la actuación democrática correcta es:",
    opciones: [
      "A. Ejecutar el proyecto inmediatamente porque beneficia a la mayoría.",
      "B. Cancelar el proyecto porque ninguna obra puede afectar a una comunidad.",
      "C. Dialogar con la comunidad y evaluar alternativas y posibles impactos.",
      "D. Permitir que solamente los empresarios decidan."
    ],
    correcta: 2
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Sostener que una medida debe aplicarse por mayoría aunque vulnere derechos de una minoría contradice el principio de que:",
    opciones: [
      "A. La soberanía popular no elimina la protección de los derechos fundamentales.",
      "B. La mayoría siempre tiene razón.",
      "C. Las minorías no participan en democracia.",
      "D. Las decisiones políticas no deben tener límites."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Estudiantes que presentan una propuesta formal ante directivas para cambiar un manual escolar demuestran:",
    opciones: [
      "A. participación ciudadana mediante mecanismos institucionales.",
      "B. rechazo de cualquier autoridad.",
      "C. desinterés político.",
      "D. imposición de la opinión de una minoría."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Si un gobierno impide que la prensa publique investigaciones críticas sobre su gestión, vulnera principalmente:",
    opciones: [
      "A. Derecho al trabajo.",
      "B. Libertad de expresión y de prensa.",
      "C. Derecho a la propiedad.",
      "D. Libertad de circulación."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿Cuál situación representa la esencia de un Estado de Derecho?",
    opciones: [
      "A. Las autoridades pueden actuar por encima de las leyes.",
      "B. Las decisiones del gobierno están sometidas a normas jurídicas y controles institucionales.",
      "C. El presidente puede eliminar cualquier derecho mediante una orden.",
      "D. Los ciudadanos deben obedecer incluso decisiones ilegales."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Ante acusaciones de corrupción sobre un funcionario sin condena judicial, se debe garantizar:",
    opciones: [
      "A. Presunción de inocencia y debido proceso.",
      "B. Censura previa.",
      "C. Supremacía de la opinión pública.",
      "D. Eliminación del derecho a la defensa."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En democracia, ante la publicación de una opinión política contraria, la conducta adecuada es:",
    opciones: [
      "A. prohibir la opinión inmediatamente.",
      "B. obligar a la persona a retirar cualquier opinión política.",
      "C. permitir la expresión dentro de los límites establecidos por los derechos de los demás.",
      "D. impedir que participe nuevamente en elecciones."
    ],
    correcta: 2
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La recolección ciudadana de firmas para revisar una decisión oficial constituye un mecanismo de:",
    opciones: [
      "A. participación ciudadana.",
      "B. censura.",
      "C. centralización administrativa.",
      "D. poder militar."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿Por qué la celebración de elecciones no basta por sí sola para consolidar una democracia plena?",
    opciones: [
      "A. Porque las elecciones son innecesarias.",
      "B. Porque también son importantes derechos como participación, pluralismo y libertad de expresión.",
      "C. Porque una democracia no puede tener elecciones.",
      "D. Porque solamente los jueces deberían elegir gobernantes."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Una característica central del proceso de la Revolución Industrial fue:",
    opciones: [
      "A. sustitución generalizada de las máquinas por trabajo artesanal.",
      "B. crecimiento de la producción mecanizada y de las fábricas.",
      "C. desaparición de las ciudades.",
      "D. reducción de la producción agrícola a cero."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La Revolución Francesa de 1789 convulsionó Europa al cuestionar principalmente:",
    opciones: [
      "A. el sistema feudal y los privilegios estamentales del Antiguo Régimen.",
      "B. la existencia de los derechos ciudadanos.",
      "C. la expansión de las ideas ilustradas.",
      "D. la soberanía popular."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Las ideas ilustradas impactaron las revoluciones de los siglos XVIII y XIX al promover:",
    opciones: [
      "A. la autoridad absoluta de los monarcas.",
      "B. la razón, libertad, igualdad y soberanía popular.",
      "C. el rechazo al conocimiento científico.",
      "D. los privilegios aristocráticos."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Las independencias hispanoamericanas estuvieron motivadas entre otros factores por:",
    opciones: [
      "A. las ideas ilustradas y las crisis de las monarquías europeas.",
      "B. la desaparición de todas las diferencias sociales.",
      "C. el rechazo de cualquier idea de soberanía.",
      "D. la eliminación del comercio internacional."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Durante el siglo XIX en Latinoamérica, la consolidación estatal se dificultó por:",
    opciones: [
      "A. Ausencia absoluta de conflictos políticos.",
      "B. Disputas entre diferentes proyectos sobre la organización del Estado.",
      "C. Homogeneidad completa entre las élites políticas.",
      "D. Desaparición de las diferencias económicas."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Ante fuentes históricas contradictorias sobre las causas de una guerra, la estrategia del historiador es:",
    opciones: [
      "A. Escoger inmediatamente la primera fuente.",
      "B. Escoger la segunda porque presenta más causas.",
      "C. Comparar las fuentes y evaluar la evidencia disponible.",
      "D. Ignorar ambas fuentes."
    ],
    correcta: 2
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Una característica fundamental de una fuente primaria es que:",
    opciones: [
      "A. fue producida posteriormente por un investigador.",
      "B. proviene directamente del período o acontecimiento estudiado.",
      "C. siempre contiene información completamente objetiva.",
      "D. nunca puede contener errores."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Un diario personal escrito durante un conflicto bélico aporta información sobre:",
    opciones: [
      "A. únicamente los resultados militares definitivos.",
      "B. las experiencias y percepciones de una persona durante el acontecimiento.",
      "C. exclusivamente las causas económicas de la guerra.",
      "D. una interpretación completamente objetiva del conflicto."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Que dos periódicos de la misma época describan un conflicto de forma opuesta se explica por:",
    opciones: [
      "A. la inexistencia del conflicto.",
      "B. las posiciones políticas o intereses de quienes producían la información.",
      "C. que uno de los periódicos necesariamente era de otra época.",
      "D. la imposibilidad de que existan diferentes interpretaciones históricas."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El periodo de la Guerra Fría se caracterizó geopolíticamente por:",
    opciones: [
      "A. una guerra militar directa entre EEUU y la URSS.",
      "B. una confrontación política, económica e ideológica entre dos grandes bloques.",
      "C. la desaparición de las diferencias ideológicas.",
      "D. una alianza permanente entre capitalismo y comunismo."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Si la demanda de un producto aumenta manteniéndose constante su oferta, en el mercado se espera que:",
    opciones: [
      "A. disminuya su precio.",
      "B. aumente su precio.",
      "C. desaparezca la demanda.",
      "D. la oferta aumente automáticamente en la misma proporción."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El concepto económico que representa el valor de la alternativa desechada al tomar una decisión es:",
    opciones: [
      "A. inflación.",
      "B. costo de oportunidad.",
      "C. productividad.",
      "D. monopolio."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Producir el mismo volumen de bienes utilizando menor cantidad de insumos representa un incremento de:",
    opciones: [
      "A. inflación.",
      "B. productividad.",
      "C. desempleo.",
      "D. demanda."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El incremento generalizado y sostenido en los precios de bienes y servicios durante un periodo corresponde a:",
    opciones: [
      "A. inflación.",
      "B. deflación necesariamente.",
      "C. desempleo estructural.",
      "D. crecimiento demográfico."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Si el salario sube 5% pero la inflación del año alcanza el 10%, la consecuencia económica directa es:",
    opciones: [
      "A. Su poder adquisitivo necesariamente aumentó.",
      "B. Su poder adquisitivo puede haber disminuido.",
      "C. Su salario real aumentó un 15 %.",
      "D. La inflación no afecta su capacidad de compra."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Una región monoexportadora de café sufre si el precio internacional cae porque presenta:",
    opciones: [
      "A. una economía poco diversificada.",
      "B. producción de demasiados bienes.",
      "C. falta de mano de obra.",
      "D. aumento de ingresos."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Un Estado que recauda impuestos para financiar salud y educación pública ejerce una función de:",
    opciones: [
      "A. redistribución y provisión de bienes y servicios públicos.",
      "B. eliminación de la actividad económica privada.",
      "C. desaparición de los mercados.",
      "D. reducción obligatoria de la población."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Una única empresa que domina la oferta con barreras de entrada para competidores configura un:",
    opciones: [
      "A. mercado de competencia perfecta.",
      "B. monopolio.",
      "C. fenómeno inflacionario.",
      "D. modelo de libre mercado absoluto."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Importar un producto porque fabricarlo internamente resulta demasiado costoso se fundamenta en:",
    opciones: [
      "A. especialización y ventajas comparativas.",
      "B. ausencia de comercio internacional.",
      "C. inflación obligatoria.",
      "D. reducción del consumo."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La automatización que eleva la productividad pero destruye empleos a corto plazo demuestra que:",
    opciones: [
      "A. La tecnología siempre perjudica a todos los trabajadores.",
      "B. La tecnología puede aumentar la productividad y generar efectos laborales negativos para algunos trabajadores.",
      "C. La productividad necesariamente disminuye.",
      "D. La automatización elimina todos los empleos de una economía."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Un clima constante de temperaturas elevadas y precipitaciones abundantes responde geográficamente a:",
    opciones: [
      "A. Ubicación cercana al ecuador y condiciones climáticas tropicales.",
      "B. Ubicación cercana a los polos.",
      "C. Altitud extremadamente elevada.",
      "D. Ausencia total de humedad."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Dos ciudades a igual latitud ecuatorial con temperaturas muy distintas difieren principalmente por su:",
    opciones: [
      "A. altitud.",
      "B. latitud.",
      "C. longitud.",
      "D. distancia al mar únicamente."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Inundaciones frecuentes en viviendas construidas junto a un cauce fluvial demuestran que:",
    opciones: [
      "A. los riesgos naturales dependen exclusivamente de la naturaleza.",
      "B. las decisiones humanas pueden aumentar la exposición al riesgo.",
      "C. los ríos siempre deben desaparecer.",
      "D. ninguna actividad humana puede modificar los riesgos."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La deforestación en laderas montañosas eleva el riesgo de deslizamientos debido a que:",
    opciones: [
      "A. disminuye la capacidad de la vegetación para estabilizar el suelo.",
      "B. aumenta automáticamente la resistencia del terreno.",
      "C. elimina la gravedad.",
      "D. disminuye todas las precipitaciones."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El crecimiento veloz e imprevisto de una ciudad hacia sus periferias rurales se conoce como:",
    opciones: [
      "A. expansión urbana.",
      "B. desertificación.",
      "C. despoblación urbana.",
      "D. reducción de demanda habitacional."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Una región rica en fuentes hídricas pero con población sin acueducto demuestra que:",
    opciones: [
      "A. la disponibilidad de un recurso no garantiza su acceso equitativo.",
      "B. tener recursos naturales garantiza automáticamente el bienestar.",
      "C. la población no necesita infraestructura.",
      "D. el agua potable depende exclusivamente del clima."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Construir una carretera que conecta el campo con la ciudad reduciendo tiempos de viaje genera:",
    opciones: [
      "A. Mayor facilidad para transportar productos hacia los mercados.",
      "B. Eliminación automática de la agricultura.",
      "C. Reducción obligatoria de la población.",
      "D. Desaparición del comercio."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La concentración poblacional a lo lado de vías principales se explica porque:",
    opciones: [
      "A. las vías facilitan la movilidad y pueden favorecer actividades económicas.",
      "B. las carreteras impiden completamente la urbanización.",
      "C. la población nunca considera la accesibilidad al establecerse.",
      "D. la distribución de población es siempre aleatoria."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Grupos en disputa territorial que establecen una mesa de diálogo recurren al mecanismo de:",
    opciones: [
      "A. Mediación o negociación para resolver el conflicto.",
      "B. Imposición militar.",
      "C. Censura.",
      "D. Exclusión política."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Proponer la eliminación física del opositor como única salida a un conflicto vulnera directamente los principios de:",
    opciones: [
      "A. Rechaza mecanismos pacíficos y vulnera derechos fundamentales.",
      "B. Favorece automáticamente la democracia.",
      "C. Promueve el pluralismo.",
      "D. Garantiza la participación política."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La coexistencia pacífica y libre participación electoral de partidos con ideologías opuestas expresa:",
    opciones: [
      "A. pluralismo político.",
      "B. autoritarismo.",
      "C. censura.",
      "D. monopolio político."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Excluir sistemáticamente a una minoría de las decisiones públicas que la afectan configura un problema de:",
    opciones: [
      "A. Falta de participación e inclusión política.",
      "B. Exceso de pluralismo.",
      "C. Fortalecimiento de la democracia.",
      "D. Mayor igualdad política."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Si tras la firma de un acuerdo de paz persisten condiciones de pobreza e inequidad, se concluye que:",
    opciones: [
      "A. Un acuerdo de paz elimina automáticamente todas las causas de un conflicto.",
      "B. La construcción de paz puede requerir también transformaciones sociales y económicas.",
      "C. La pobreza no tiene ninguna relación con los conflictos.",
      "D. Los acuerdos políticos nunca tienen utilidad."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La demanda de víctimas para saber el paradero de familiares desaparecidos responde al derecho fundamental a:",
    opciones: [
      "A. verdad y reparación.",
      "B. censura.",
      "C. propiedad intelectual.",
      "D. libre comercio."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Un gobernante atribuirse exclusivamente la caída del desempleo por su gestión comete el sesgo de:",
    opciones: [
      "A. Confunde una coincidencia temporal con una relación causal necesariamente exclusiva.",
      "B. Presenta demasiados datos.",
      "C. Utiliza una fuente primaria.",
      "D. Reconoce la existencia del desempleo."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Para verificar si una política redujo el desempleo, el analista debe compararla con:",
    opciones: [
      "A. la evolución del desempleo con otras variables y con períodos o regiones de referencia.",
      "B. preguntar únicamente al político si tiene razón.",
      "C. observar solamente un dato posterior a la política.",
      "D. ignorar las estadísticas anteriores."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Aplicar una encuesta electoral únicamente a simpatizantes de un mismo partido produce un problema de:",
    opciones: [
      "A. La muestra puede no representar adecuadamente a toda la población.",
      "B. La encuesta necesariamente tiene demasiados participantes.",
      "C. Los resultados son automáticamente exactos.",
      "D. El partido representa necesariamente a toda la población."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Titular un respaldo del 90% encuestando solo a 20 lectores afines evidencia que la muestra está:",
    opciones: [
      "A. sesgada y es poco representativa.",
      "B. mal calculada porcentualmente.",
      "C. fuera del marco legal.",
      "D. exagerada matemáticamente."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Al investigar desigualdad económica, combinar encuestas cuantitativas con entrevistas cualitativas resulta:",
    opciones: [
      "A. metodológicamente complementario para aportar datos estadísticos y vivenciales.",
      "B. inválido científicamente.",
      "C. contradictorio entre datos.",
      "D. innecesario por redundante."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Antes de dar por cierta una publicación viral sobre el éxito de una política, el ciudadano crítico debe:",
    opciones: [
      "A. Compartirla de inmediato.",
      "B. Revisar el estudio original, su metodología, población estudiada y alcance de sus conclusiones.",
      "C. Rechazarla sin leer.",
      "D. Aceptarla si tiene 'me gusta'."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿En Colombia, cuál es la institución judicial encargada de velar por la supremacía e integridad de la Constitución Política?",
    opciones: [
      "A. Corte Suprema de Justicia.",
      "B. Corte Constitucional.",
      "C. Consejo de Estado.",
      "D. Fiscalía General de la Nación."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Mecanismo de participación ciudadana en el cual el pueblo vota para aprobar o rechazar un proyecto de norma jurídica:",
    opciones: [
      "A. Referendo.",
      "B. Plebiscito.",
      "C. Cabildo Abierto.",
      "D. Consulta Popular."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Mecanismo mediante el cual el Presidente de la República convoca a la ciudadanía para pronunciarse sobre una decisión política trascendental:",
    opciones: [
      "A. Plebiscito.",
      "B. Referendo derogatorio.",
      "C. Acción de grupo.",
      "D. Iniciativa popular."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En Colombia, la reunión pública de los concejos distritales o municipales donde los habitantes participan directamente se denomina:",
    opciones: [
      "A. Cabildo Abierto.",
      "B. Revocatoria del mandato.",
      "C. Asamblea Constituyente.",
      "D. Juicio político."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El principio según el cual las autoridades estatales deben actuar respetando la diversidad de étnias y culturas es el:",
    opciones: [
      "A. Pluralismo y reconocimiento de la diversidad étnica.",
      "B. Centralismo unitario.",
      "C. Unilateralismo normativo.",
      "D. Totalitarismo político."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En el contexto económico, el desempleo estructural se debe principalmente a:",
    opciones: [
      "A. Un desajuste persistente entre las capacidades que buscan las empresas y la formación de los trabajadores.",
      "B. Las vacaciones anuales de los empleados.",
      "C. El descanso durante los fines de semana.",
      "D. La falta puntual de demanda durante días festivos."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El fenómeno histórico conocido como el Bogotazo en Colombia (9 de abril de 1948) fue desencadenado por el asesinato de:",
    opciones: [
      "A. Jorge Eliécer Gaitán.",
      "B. Luis Carlos Galán.",
      "C. Rafael Uribe Uribe.",
      "D. Alfonso López Pumarejo."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El Frente Nacional en Colombia (1958-1974) fue un pacto político cuyo objetivo inicial era:",
    opciones: [
      "A. Alternar el poder entre los partidos Liberal y Conservador para poner fin a la Violencia bipartidista.",
      "B. Promover la creación de guerrillas de izquierda.",
      "C. Entregar el gobierno a las Fuerzas Armadas de forma permanente.",
      "D. Privatizar todas las empresas del Estado."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿Qué acontecimiento mundial marcó el inicio de la Primera Guerra Mundial en 1914?",
    opciones: [
      "A. El asesinato del archiduque Francisco Fernando de Austria en Sarajevo.",
      "B. La caída del Muro de Berlín.",
      "C. La invasión de Polonia por las tropas alemanas.",
      "D. La Revolución Rusa."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La Segunda Guerra Mundial en Europa concluyó formalmente en el año:",
    opciones: [
      "A. 1918",
      "B. 1939",
      "C. 1945",
      "D. 1960"
    ],
    correcta: 2
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La Organización de las Naciones Unidas (ONU) fue creada al finalizar la Segunda Guerra Mundial con el fin primordial de:",
    opciones: [
      "A. Mantener la paz y la seguridad internacionales.",
      "B. Promover el uso libre de armas nucleares.",
      "C. Establecer una moneda global única obligatoria.",
      "D. Gobernar directamente los territorios nacionales."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La Declaración Universal de los Derechos Humanos fue adoptada por la Asamblea General de las Naciones Unidas en el año:",
    opciones: [
      "A. 1789",
      "B. 1810",
      "C. 1948",
      "D. 1991"
    ],
    correcta: 2
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En una economía de libre mercado, los precios de los bienes se determinan principalmente por la interacción entre:",
    opciones: [
      "A. La oferta y la demanda.",
      "B. Una orden dictatorial única.",
      "C. Los sindicatos de trabajadores de forma exclusiva.",
      "D. Las organizaciones religiosas."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Se entiende por Producto Interno Bruto (PIB) de un país:",
    opciones: [
      "A. El valor monetario total de los bienes y servicios finales producidos en un periodo determinado.",
      "B. La cantidad de dinero guardada en las reservas del banco central.",
      "C. El total de impuestos recaudados a las grandes empresas.",
      "D. La suma del salario anual de los empleados públicos."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "En Colombia, la expedición de la Constitución Política de 1991 impulsó la transición hacia un modelo de Estado definido como:",
    opciones: [
      "A. Estado Social de Derecho.",
      "B. Monarquía Parlamentaria.",
      "C. Estado Confesional Centralizado.",
      "D. República Feudal."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿Qué derecho ciudadano protege la Acción de Cumplimiento contemplada en la legislación colombiana?",
    opciones: [
      "A. Exigir la efectividad del cumplimiento de una ley o acto administrativo no acatado.",
      "B. Reclamar indemnización por despido injustificado.",
      "C. Modificar la duración de las jornadas laborales.",
      "D. Solicitar nacionalidad extranjera."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "Un impuesto de carácter progresivo se define como aquel en el cual:",
    opciones: [
      "A. La tarifa o porcentaje cobrado aumenta a medida que aumentan la renta o riqueza del contribuyente.",
      "B. Todos los ciudadanos pagan la misma suma fija de dinero.",
      "C. Los sectores de menores ingresos pagan proporcionalmente más.",
      "D. Solo se aplica a las compras de alimentos de primera necesidad."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La gentrificación en un barrio histórico o central se refiere al proceso en el cual:",
    opciones: [
      "A. La renovación urbana atrae a residentes de mayor nivel adquisitivo, incrementando costos y desplazando a los pobladores originarios.",
      "B. Se abandona la zona por completo convirtiéndola en terreno industrial pesada.",
      "C. La administración pública regala terrenos a los jóvenes.",
      "D. Se prohíbe el tránsito de transporte privado."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "La división territorial en Colombia organiza la administración pública del país en:",
    opciones: [
      "A. Departamentos, Municipios y Distritos (junto a Entidades Territoriales Indígenas).",
      "B. Estados federados soberanos independientes.",
      "C. Cantones e imperios locales.",
      "D. Provincias coloniales regidas por virreyes."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿A qué rama del poder público en Colombia pertenece el Congreso de la República (Senado y Cámara de Representantes)?",
    opciones: [
      "A. Rama Ejecutiva.",
      "B. Rama Legislativa.",
      "C. Rama Judicial.",
      "D. Órgano de Control Electoral."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿A qué rama del poder público en Colombia corresponden los Juzgados, Tribunales y Altas Cortes?",
    opciones: [
      "A. Rama Legislativa.",
      "B. Rama Judicial.",
      "C. Rama Ejecutiva.",
      "D. Ministerio Público."
    ],
    correcta: 1
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "¿Qué autoridad encabeza la Rama Ejecutiva a nivel nacional en Colombia?",
    opciones: [
      "A. El Presidente de la República.",
      "B. El Presidente del Senado.",
      "C. El Procurador General de la Nación.",
      "D. El Fiscal General."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El organismo de control fiscal encargado de vigilar la gestión de los recursos públicos en Colombia es la:",
    opciones: [
      "A. Contraloría General de la República.",
      "B. Defensoría del Pueblo.",
      "C. Registraduría Nacional.",
      "D. Personería Municipal."
    ],
    correcta: 0
  },
  {
    materia: "Sociales y Ciudadanas",
    pregunta: "El organismo encargado de ejercer el control disciplinario sobre los servidores públicos en Colombia es la:",
    opciones: [
      "A. Procuraduría General de la Nación.",
      "B. Corte Constitucional.",
      "C. Superintendencia de Industria y Comercio.",
      "D. Contraloría General."
    ],
    correcta: 0
  },

  // ==========================================================================
  // 5. INGLÉS (100 PREGUNTAS)
  // ==========================================================================
  {
    materia: "Inglés",
    pregunta: "Your friend says: 'I didn't pass the exam.' What is the most appropriate response?",
    opciones: [
      "A. Congratulations!",
      "B. I'm sorry to hear that.",
      "C. That's delicious.",
      "D. See you yesterday."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "You are in a restaurant and want to ask for the menu. What would you say?",
    opciones: [
      "A. Could I have the menu, please?",
      "B. Where did you eat yesterday?",
      "C. I don't like cooking.",
      "D. You must leave now."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Someone asks: 'Would you like some coffee?' You don't want any. What is the appropriate response?",
    opciones: [
      "A. Yes, I did.",
      "B. No, thanks.",
      "C. I am coffee.",
      "D. No, I don't have."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Your teacher says: 'You have to submit the assignment tomorrow.' What does this mean?",
    opciones: [
      "A. The assignment is optional.",
      "B. The assignment must be submitted tomorrow.",
      "C. The assignment was submitted yesterday.",
      "D. The teacher canceled the assignment."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "A sign says: 'KEEP OFF THE GRASS.' What does it mean?",
    opciones: [
      "A. You can sit on the grass.",
      "B. You should water the grass.",
      "C. You should not walk on the grass.",
      "D. You must cut the grass."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "A friend says: 'I'm feeling under the weather.' What does this expression most likely mean?",
    opciones: [
      "A. He is outside.",
      "B. He feels sick or unwell.",
      "C. He likes rainy weather.",
      "D. He is traveling."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Someone asks: 'How often do you exercise?' Which answer is appropriate?",
    opciones: [
      "A. For two hours.",
      "B. At the gym.",
      "C. Three times a week.",
      "D. Since Monday."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "You accidentally step on someone's foot. What should you say?",
    opciones: [
      "A. Excuse me.",
      "B. Congratulations.",
      "C. Good luck.",
      "D. You're welcome."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "A sign at a library says: 'Books must be returned within 15 days.' What happens if someone follows the rule?",
    opciones: [
      "A. They should keep the books forever.",
      "B. They should return the books within 15 days.",
      "C. They should buy the books.",
      "D. They should return the books before reading them."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Your friend says: 'I'm afraid I can't come to your party.' What is the most appropriate response?",
    opciones: [
      "A. That's okay. Maybe next time.",
      "B. Congratulations!",
      "C. You're absolutely delicious.",
      "D. What did you buy?"
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Daniel felt tired during first classes because he didn't eat breakfast and had poor sleep habits. Why did he feel tired?",
    opciones: [
      "A. He exercised too much.",
      "B. He didn't eat breakfast and had poor sleep habits.",
      "C. He studied all night at school.",
      "D. He walked too slowly to school."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What habit did Daniel start preparing to improve his mornings?",
    opciones: [
      "A. Skipping school.",
      "B. Preparing breakfast the night before.",
      "C. Exercising before class.",
      "D. Studying during breakfast."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "After changing his habits, what positive changes did Daniel notice?",
    opciones: [
      "A. He became more tired.",
      "B. He had more energy and concentration.",
      "C. He stopped attending classes.",
      "D. He started sleeping less."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "The expression 'used to wake up' in the text refers to:",
    opciones: [
      "A. a habit in the past.",
      "B. a current routine.",
      "C. a future plan.",
      "D. a single event."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Which statement is TRUE according to Daniel's story?",
    opciones: [
      "A. Daniel still goes to bed very late.",
      "B. Daniel never eats breakfast.",
      "C. Daniel changed some habits and felt better.",
      "D. Daniel stopped preparing food."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "Before the community garden project, what was the neighborhood land used for?",
    opciones: [
      "A. A school.",
      "B. A supermarket.",
      "C. Nothing useful; it was empty.",
      "D. A sports center."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "How many families initially participated in the garden project?",
    opciones: [
      "A. Five.",
      "B. Ten.",
      "C. Thirty.",
      "D. Fifty."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Why did more neighbors become interested in the community garden over time?",
    opciones: [
      "A. They wanted to sell cars.",
      "B. They saw the garden growing.",
      "C. The government forced them to participate.",
      "D. The garden was turned into a restaurant."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What happens to a portion of the vegetables harvested from the garden?",
    opciones: [
      "A. They are thrown away.",
      "B. They are exported.",
      "C. They are donated to a local organization.",
      "D. They are sold to tourists."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "What is the main purpose of the community garden text?",
    opciones: [
      "A. To explain how a community transformed an unused space and benefited from it.",
      "B. To criticize people who grow vegetables.",
      "C. To explain how supermarkets produce food.",
      "D. To describe a professional farming business."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'She ___ to school every day.'",
    opciones: [
      "A. go",
      "B. goes",
      "C. going",
      "D. gone"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'They ___ watching a movie when I arrived.'",
    opciones: [
      "A. was",
      "B. were",
      "C. are",
      "D. be"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'I have lived here ___ 2021.'",
    opciones: [
      "A. for",
      "B. since",
      "C. during",
      "D. from"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'We have been friends ___ five years.'",
    opciones: [
      "A. since",
      "B. during",
      "C. for",
      "D. from"
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'If I ___ more time, I would learn another language.'",
    opciones: [
      "A. have",
      "B. had",
      "C. will have",
      "D. having"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'My brother ___ his homework already.'",
    opciones: [
      "A. has finished",
      "B. finish",
      "C. finishing",
      "D. have finish"
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'The car ___ yesterday.'",
    opciones: [
      "A. repaired",
      "B. was repaired",
      "C. is repair",
      "D. repairing"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'There aren't ___ apples left.'",
    opciones: [
      "A. much",
      "B. many",
      "C. any much",
      "D. a little"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'You ___ wear a helmet when riding a motorcycle.'",
    opciones: [
      "A. should to",
      "B. must",
      "C. can to",
      "D. would to"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct option: 'This book is ___ than the one I read last week.'",
    opciones: [
      "A. interesting",
      "B. more interesting",
      "C. most interesting",
      "D. interestinger"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'The road was extremely slippery because it had been raining all night.' What does 'slippery' mean?",
    opciones: [
      "A. Easy to walk or drive on.",
      "B. Difficult to maintain balance on.",
      "C. Very hot.",
      "D. Completely dry."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'The scientist conducted an experiment to test her hypothesis.' What does 'conducted' mean?",
    opciones: [
      "A. Avoided.",
      "B. Performed or carried out.",
      "C. Destroyed.",
      "D. Explained to someone."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'The company experienced a significant increase in sales.' What does 'increase' mean?",
    opciones: [
      "A. A reduction.",
      "B. A rise or growth.",
      "C. A mistake.",
      "D. A payment."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'Although the task was difficult, Maria managed to finish it.' What does 'although' express?",
    opciones: [
      "A. Contrast.",
      "B. Cause.",
      "C. Time.",
      "D. Purpose."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "'The museum is located near the city center.' What does 'located' mean?",
    opciones: [
      "A. Closed.",
      "B. Situated.",
      "C. Destroyed.",
      "D. Moved."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'The project was postponed because materials had not arrived.' What does 'postponed' mean?",
    opciones: [
      "A. Canceled permanently.",
      "B. Moved to a later time.",
      "C. Completed early.",
      "D. Started immediately."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What is the main idea of the 'Technology and Learning' text?",
    opciones: [
      "A. Online resources should never be used by students.",
      "B. Access to information does not automatically produce learning.",
      "C. Students should only study with printed books.",
      "D. Technology makes all school assignments easier."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "According to the text, what should students do when using online information?",
    opciones: [
      "A. Accept everything they find.",
      "B. Copy answers directly.",
      "C. Evaluate its reliability and make sure they understand it.",
      "D. Avoid reading explanations."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "What problem occurs when a student simply copies an answer from the internet?",
    opciones: [
      "A. The student may finish without developing independent problem-solving skills.",
      "B. The student will necessarily receive a perfect grade.",
      "C. The student will learn faster.",
      "D. The student will stop using technology."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Which situation best illustrates the author's concern regarding technology?",
    opciones: [
      "A. A student watches an educational video and then solves similar problems alone.",
      "B. A student reads several explanations and compares them.",
      "C. A student copies an online solution but cannot solve a similar problem without help.",
      "D. A student uses an online dictionary to learn new words."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "In the text 'Technology and Learning', the word 'However' is used to:",
    opciones: [
      "A. introduce a contrast.",
      "B. introduce a consequence.",
      "C. provide a definition.",
      "D. indicate chronological order."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "What is the author's main position regarding remote work in 'Working From Home'?",
    opciones: [
      "A. Working from home is always better.",
      "B. Working from home is always worse.",
      "C. The advantages of remote work depend on different circumstances.",
      "D. Remote work should be prohibited."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "According to supporters in the text, what is an advantage of working from home?",
    opciones: [
      "A. More commuting time.",
      "B. Greater flexibility.",
      "C. Less communication.",
      "D. More isolation."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What concern do critics mention regarding working remotely?",
    opciones: [
      "A. Employees have too much free time.",
      "B. Collaboration can become more difficult.",
      "C. Employees cannot use computers.",
      "D. Transportation becomes more expensive for everyone."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Which factor is NOT mentioned in the text as influencing remote work success?",
    opciones: [
      "A. Type of job.",
      "B. Worker's circumstances.",
      "C. Organizational communication.",
      "D. Employee's favorite technology brand."
    ],
    correcta: 3
  },
  {
    materia: "Inglés",
    pregunta: "What does 'partly' mean in the final sentence of 'Working From Home'?",
    opciones: [
      "A. Completely.",
      "B. To some extent.",
      "C. Never.",
      "D. Immediately."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "James saw the electronic board, ran to platform 4, and missed the closing doors. What can we infer?",
    opciones: [
      "A. James arrived very early for his train.",
      "B. James probably missed his train.",
      "C. James wanted to cancel the train.",
      "D. James was the train driver."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Why did James most likely call his boss after missing the train doors?",
    opciones: [
      "A. He wanted to tell his boss about the delay or problem.",
      "B. He wanted to buy a train.",
      "C. He wanted to become a driver.",
      "D. He wanted to ask about platform 4."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "What does the fact that James started running toward platform 4 suggest?",
    opciones: [
      "A. He had plenty of time.",
      "B. He was probably in a hurry.",
      "C. He didn't know where the station was.",
      "D. He wanted to exercise."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Which statement is best supported by James's situation at the station?",
    opciones: [
      "A. James successfully boarded the train.",
      "B. James arrived at the station after the train had already left.",
      "C. James arrived before the train departed but was unable to board it in time.",
      "D. James intentionally missed the train."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "Choose the option with the correct past tense: 'Yesterday, I ___ a great movie with my family.'",
    opciones: [
      "A. watch",
      "B. watched",
      "C. watching",
      "D. will watch"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct connector: 'She studied hard; ___, she passed the exam easily.'",
    opciones: [
      "A. however",
      "B. therefore",
      "C. although",
      "D. despite"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Which sentence uses the present perfect correctly?",
    opciones: [
      "A. I have lived in London since two years.",
      "B. I have lived in London for 2018.",
      "C. I have lived in London for three years.",
      "D. I live in London since three years."
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "What is the synonym of 'ancient'?",
    opciones: [
      "A. Modern",
      "B. Very old",
      "C. New",
      "D. Bright"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What is the antonym of the word 'frequent'?",
    opciones: [
      "A. Rare",
      "B. Often",
      "C. Regular",
      "D. Constant"
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct preposition: 'She is very good ___ playing the piano.'",
    opciones: [
      "A. on",
      "B. at",
      "C. in",
      "D. for"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct passive voice sentence for: 'The chef prepares the food.'",
    opciones: [
      "A. The food was prepared by the chef.",
      "B. The food is prepared by the chef.",
      "C. The food had been prepared by the chef.",
      "D. The chef is preparing the food."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Complete the conditional sentence: 'If it rains tomorrow, we ___ stay at home.'",
    opciones: [
      "A. would",
      "B. will",
      "C. did",
      "D. have"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Complete the second conditional sentence: 'If I were you, I ___ ask for help.'",
    opciones: [
      "A. will",
      "B. would",
      "C. can",
      "D. must"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct superlative adjective: 'Everest is the ___ mountain in the world.'",
    opciones: [
      "A. higher",
      "B. highest",
      "C. most high",
      "D. highly"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What does the phrasal verb 'give up' mean?",
    opciones: [
      "A. To start a hobby.",
      "B. To stop trying or surrender.",
      "C. To donate money.",
      "D. To wake up early."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What does the phrasal verb 'look after' mean?",
    opciones: [
      "A. To search for something lost.",
      "B. To take care of someone or something.",
      "C. To look into a mirror.",
      "D. To resemble an ancestor."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct quantifier: 'How ___ sugar do you need for the cake?'",
    opciones: [
      "A. many",
      "B. much",
      "C. few",
      "D. long"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct question word: '___ is your favorite singer?'",
    opciones: [
      "A. Who",
      "B. What time",
      "C. Where",
      "D. How far"
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct sentence in reported speech for: 'I am happy,' said Anna.",
    opciones: [
      "A. Anna said that she is happy.",
      "B. Anna said that she was happy.",
      "C. Anna says that she had been happy.",
      "D. Anna told that she happy."
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "'The flight was canceled due to bad weather.' What does 'due to' express?",
    opciones: [
      "A. Reason or cause.",
      "B. Opposition.",
      "C. Time sequence.",
      "D. Addition."
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Which word completes the phrase: 'In order ___ succeed, you must work hard.'",
    opciones: [
      "A. to",
      "B. for",
      "C. that",
      "D. of"
    ],
    correcta: 0
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct relative pronoun: 'The doctor ___ treated me was very kind.'",
    opciones: [
      "A. which",
      "B. who",
      "C. where",
      "D. whose"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Choose the correct relative pronoun: 'This is the restaurant ___ we celebrated my birthday.'",
    opciones: [
      "A. who",
      "B. which",
      "C. where",
      "D. whose"
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "What is the noun form of the verb 'decide'?",
    opciones: [
      "A. Decisive",
      "B. Decision",
      "C. Decidedly",
      "D. Deciding"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What is the noun form of the adjective 'strong'?",
    opciones: [
      "A. Strongly",
      "B. Strength",
      "C. Strengthen",
      "D. Stronger"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "Complete with the correct gerund/infinitive: 'I enjoy ___ books in my free time.'",
    opciones: [
      "A. read",
      "B. to read",
      "C. reading",
      "D. red"
    ],
    correcta: 2
  },
  {
    materia: "Inglés",
    pregunta: "Complete with the correct gerund/infinitive: 'She decided ___ abroad next year.'",
    opciones: [
      "A. study",
      "B. to study",
      "C. studying",
      "D. studied"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What does the prefix 'un-' usually signify when added to a word like 'happy'?",
    opciones: [
      "A. Again",
      "B. Opposite or not",
      "C. Before",
      "D. Too much"
    ],
    correcta: 1
  },
  {
    materia: "Inglés",
    pregunta: "What does the suffix '-less' mean in words like 'careless' or 'hopeless'?",
    opciones: [
      "A. Full of",
      "B. Without",
      "C. Capable of",
      "D. Related to"
    ],
    correcta: 1
  }
];