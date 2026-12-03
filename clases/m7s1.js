/* Módulo 7 · Sesión 1: Customer journey, UX/UI y personalización con IA. Por equipos. */
(function () {
  var ETAPAS = ['Descubrimiento', 'Consideración', 'Compra o conversión', 'Uso y soporte', 'Fidelización y recomendación'];
  var EMO = ['1 · 😣 Muy frustrado', '2 · 🙁 Molesto', '3 · 😐 Neutral', '4 · 🙂 Satisfecho', '5 · 😍 Encantado'];
  var PRINCIPIOS = ['Diseño centrado en el usuario', 'Mobile-first y responsive', 'Accesibilidad (WCAG)', 'Microinteracciones y feedback', 'Pruebas A/B'];
  var ROLES = [
    { n: 'Voz del cliente', d: 'Construye la persona y cuida que el mapa diga lo que el cliente piensa y siente.', tarea: 'En el journey defines la persona; en el rediseño, la idea de personalización y cómo se pide el permiso.' },
    { n: 'Diseñador(a) del recorrido', d: 'Describe qué hace el cliente en cada etapa y marca su emoción.', tarea: 'En el journey llenas qué hace y piensa el cliente y su emoción en cada etapa.' },
    { n: 'Diseñador(a) UX/UI', d: 'Encuentra el momento de la verdad y lo rediseña con los principios de UX/UI.', tarea: 'Eliges el momento valle y el principio de UX/UI con el que lo rediseñan.' },
    { n: 'Constructor(a) con IA', d: 'Envía las respuestas del equipo desde su celular o computador, arma el HTML con la IA y lo presenta.', tarea: 'Envías el journey y el rediseño; copias el prompt que te da la app, construyes el HTML y presentas en la galería.' }
  ];
  var campos = [
    { g: 'La persona', rol: 0, c: 'Empresa y persona', l: 'Empresa o servicio, y su persona: nombre, edad y situación', ph: 'Ej.: SaludCerca · Marta, 58 años, cajera, hipertensa, vive en Soacha', ej: 'SaludCerca · Marta, 58 años, cajera en Soacha, controla su hipertensión.' },
    { g: 'La persona', rol: 0, c: 'Objetivo y frustración', l: '¿Qué quiere lograr y qué la frustra hoy?', ph: 'Ej.: quiere sus controles sin perder un día de trabajo; la frustran las llamadas eternas', ej: 'Quiere sus controles sin perder un día de trabajo; la frustra esperar en el call center.' }
  ];
  var ej = [['Su hija le cuenta que la cita se puede pedir por WhatsApp.', '4 · 🙂 Satisfecho'], ['Compara: llamar, ir a la sede o escribir. Nadie le dice cuál es más rápido.', '3 · 😐 Neutral'], ['Le dan cita con dermatología para dentro de 21 días, a las 7 a. m.', '2 · 🙁 Molesto'], ['Olvida la cita; nadie le recuerda. Pierde el turno y debe empezar de cero.', '1 · 😣 Muy frustrado'], ['Si la atienden bien, la recomienda en el grupo del barrio.', '3 · 😐 Neutral']];
  ETAPAS.forEach(function (e, k) {
    campos.push({ g: (k + 1) + '. ' + e, rol: 1, c: e + ' · qué hace', l: '¿Qué hace, dónde y qué piensa?', ph: 'Acción, punto de contacto y lo que piensa', ej: ej[k][0] });
    campos.push({ g: (k + 1) + '. ' + e, rol: 1, c: e + ' · emoción', l: '¿Cómo se siente?', sel: EMO, ej: ej[k][1] });
  });
  campos.push({ g: 'Momento de la verdad', rol: 2, c: 'Momento de la verdad', l: '¿Cuál es el valle de la curva (el momento más bajo) y por qué es decisivo?', ph: 'Ej.: Uso: olvida la cita y pierde el turno; ahí se va el cliente', ej: 'Uso y soporte: olvida la cita y pierde el turno; ahí decide cambiarse de IPS.' });

  window.CLASE = {
    titulo: 'Módulo 7 · Experiencia del cliente: el viaje de su cliente',
    juego: true,
    soloEquipos: true,
    juegoNombre: 'El viaje del cliente',
    rankingTitulo: '🤝 Ranking de equipos',
    etiquetaCanvas: 'Journey y rediseño',
    empresas: ['SaludCerca', 'MoviPagos', 'EducaMás', 'RutaÁgil', 'FrescoYa', 'AgroAndes'],
    reglaPuntos: 'Juegos: promedio de los integrantes (100 por acierto + rapidez). Journey: 15 por campo completo (máx. 195). Rediseño: 20 por campo y 20 por el principio de UX/UI (máx. 140). Voto del público: 20 por voto. Bonos del profesor: +25 o −25.',
    medallas: [
      ['equipo', '🏆', 'Mejor equipo', ' pts'],
      ['canvas', '🗺️', 'Journey y rediseño más completos', ' pts'],
      ['votos', '📣', 'Voto del público', ' votos']
    ],
    equipos: ['Equipo 1 · SaludCerca', 'Equipo 2 · MoviPagos', 'Equipo 3 · EducaMás', 'Equipo 4 · RutaÁgil', 'Equipo 5 · FrescoYa', 'Equipo 6 · AgroAndes'],
    prompt: function (v, eq) {
      var f = v.f || [], L = [];
      L.push('Actúa como diseñador(a) de experiencia de cliente y desarrollador(a) web. Crea un Customer Journey Map visual en UN SOLO archivo HTML, con el CSS y el JavaScript dentro del mismo archivo, listo para abrir en el navegador.');
      L.push('');
      L.push('PERSONA: ' + (f[0] || '[empresa o servicio y persona]'));
      L.push('OBJETIVO Y FRUSTRACIÓN: ' + (f[1] || '[objetivo y frustración]'));
      L.push('');
      L.push('ETAPAS (qué hace y piensa · emoción de 1 a 5):');
      ETAPAS.forEach(function (e, k) { L.push((k + 1) + '. ' + e + ': ' + (f[2 + 2 * k] || '[…]') + ' · emoción: ' + (f[3 + 2 * k] || '[1 a 5]')); });
      L.push('');
      L.push('MOMENTO DE LA VERDAD: ' + (f[12] || '[etapa y por qué]'));
      L.push('');
      L.push('REQUISITOS');
      L.push('1. Arriba, una tarjeta con la persona: nombre, edad, situación, objetivo y frustración.');
      L.push('2. Las 5 etapas como columnas (en celular, una debajo de otra), cada una con lo que hace, el punto de contacto, lo que piensa entre comillas y su emoción con emoji.');
      L.push('3. Una curva de emociones en SVG que una las 5 etapas, en una escala de 1 a 5, con el punto más bajo (el valle) resaltado y etiquetado.');
      L.push('4. Una sección "Rediseño del momento de la verdad" con: el principio de UX/UI aplicado, un boceto en HTML de la pantalla rediseñada dentro de un marco de celular, una idea de personalización con IA (qué se adapta y con qué dato) y cómo se pide permiso para usar ese dato. Propón una versión inicial: nosotros la vamos a corregir.');
      L.push('5. Accesible: contraste suficiente (WCAG 2.2 AA), texto de al menos 16 px y que la emoción no dependa solo del color.');
      L.push('6. Mobile-first y responsive. Todo en español.');
      L.push('7. Pie de página: "Persona y datos ficticios · Diplomado · ' + (eq || '') + '".');
      L.push('Al final, explica en 3 viñetas tus decisiones de diseño.');
      return L.join('\n');
    },
    reporte: {
      uso: [
        ['Empieza por una persona concreta:', 'un nombre, una edad y una situación, no "el cliente".'],
        ['Mapea las emociones, no solo los pasos:', 'el valle de la curva es donde más vale la pena mejorar.'],
        ['Diseña primero para el celular', 'y revisa contraste y tamaño de letra: la accesibilidad es para todos.'],
        ['Decide con pruebas A/B,', 'no con el gusto de quien tiene el cargo más alto.'],
        ['Personaliza con permiso:', 'explica qué dato usas y para qué (Ley 1581 de 2012).']
      ],
      fuentes: 'W3C, WCAG 2.2 (2023); Gomez-Uribe y Hunt, The Netflix Recommender System (2015); Ley 1581 de 2012 (protección de datos personales); MinTIC, Resolución 1519 de 2020. Las personas y empresas son ficticias.'
    },
    actividades: [
      { id: 'equipo', tipo: 'equipo', diap: 3, titulo: 'Paso 1 · Elige tu equipo', intro: 'El número de tu sala. Tu profesor te dirá si trabajan con la empresa del módulo 6 o con un servicio real.' },
      { id: 'rol', tipo: 'rol', diap: 3, titulo: 'Paso 2 · Elige tu rol', intro: 'Cuatro roles nuevos para este módulo. Si son 3, alguien asume dos.', roles: ROLES },
      { id: 'entrada', tipo: 'texto', diap: 4, titulo: 'Arranque · Una app que te encanta', pregunta: '¿Qué app te encanta usar? Una o dos palabras.', ayuda: 'La que abres sin pensarlo: la del banco, la de música, la de domicilios…', max: 30, vista: 'nube' },
      {
        id: 'etapas', tipo: 'quiz', diap: 5, titulo: 'Calentamiento · ¿En qué etapa está?', intro: '¿En qué etapa del customer journey está?',
        opciones: ETAPAS,
        items: [
          { q: 'Ves en Instagram un anuncio de una app para ahorrar que no conocías.', a: 0, exp: 'Descubrimiento: el primer contacto con la marca.' },
          { q: 'Comparas tres planes de celular y lees reseñas en Google.', a: 1, exp: 'Consideración: comparas opciones antes de decidir.' },
          { q: 'Escribes los datos de tu tarjeta y pulsas "Pagar".', a: 2, exp: 'Compra o conversión: la acción que la marca buscaba.' },
          { q: 'Escribes al chat porque no sabes cómo cambiar la fecha de tu reserva.', a: 3, exp: 'Uso y soporte: ya eres cliente y necesitas ayuda.' },
          { q: 'Renuevas tu suscripción anual y se la recomiendas a tu hermana.', a: 4, exp: 'Fidelización y recomendación: vuelves y la recomiendas.' },
          { q: 'Te llega un correo de bienvenida con un video para configurar la app que acabas de pagar.', a: 3, exp: 'Uso y soporte: el acompañamiento después de la compra (onboarding).' }
        ]
      },
      {
        id: 'journey', tipo: 'canvas', diap: 11, titulo: 'Sala 1 · El viaje de su cliente',
        intro: 'La persona con el rol de constructor(a) envía el journey del equipo; los demás le dictan. Pueden corregirlo hasta que el profesor muestre las curvas.',
        enviado: 'Journey enviado. Pueden corregirlo hasta que el profesor muestre las curvas.',
        roles: ROLES, campos: campos, pesos: { campo: 15, nivel: 0 }, simCampos: 13,
        curva: { etapas: ['Descubrimiento', 'Consideración', 'Compra', 'Uso y soporte', 'Fidelización'], campos: [3, 5, 7, 9, 11], titulo: 'Curva de emociones de los clientes' },
        tituloLista: 'Journeys de los equipos'
      },
      {
        id: 'ux', tipo: 'quiz', diap: 18, titulo: 'Juego · Detecta el problema de UX', intro: '¿Qué principio se rompe en esta pantalla?',
        opciones: PRINCIPIOS,
        items: [
          { q: 'Pantalla 1 · El formulario de pago tiene texto gris claro sobre blanco y los errores solo se marcan en rojo.', a: 2, exp: 'Accesibilidad: poco contraste y un mensaje que depende solo del color.' },
          { q: 'Pantalla 2 · En el celular, la página se ve igual que en el computador: letra diminuta, botones pegados y hay que mover la pantalla de lado.', a: 1, exp: 'Mobile-first: no se diseñó pensando primero en el celular.' },
          { q: 'Pantalla 3 · Pulsas "Pagar", nada cambia durante 5 segundos, lo pulsas otra vez… y te cobran dos veces.', a: 3, exp: 'Microinteracciones y feedback: faltó confirmar que la acción se estaba procesando.' },
          { q: 'Pantalla 4 · Para descargar una guía gratuita piden 14 datos, incluidos el fax y el estado civil.', a: 0, exp: 'Diseño centrado en el usuario: se diseñó para lo que quiere la empresa, no para lo que necesita el usuario.' },
          { q: 'Pantalla 5 · El gerente escoge el diseño de la página de inicio porque "le gusta más", sin datos de los usuarios.', a: 4, exp: 'Pruebas A/B: se decide midiendo con usuarios reales, no por gusto.' }
        ]
      },
      {
        id: 'ab', tipo: 'encuesta', diap: 19, titulo: 'Prueba A/B · ¿Cuál agenda más citas?', intro: 'Vota antes de ver el resultado.',
        opciones: ['Versión A', 'Versión B'],
        items: [{ q: '¿Con qué versión de la página agendan más citas los pacientes de la clínica VidaPlus?', nota: 'Ganó la versión B: 6,3 % de las visitas agendaron cita, frente a 4,1 % de la versión A (5.000 visitas en cada versión; datos ficticios). Un solo mensaje y un solo botón le ganaron a la página más bonita.' }]
      },
      {
        id: 'rediseno', tipo: 'canvas', diap: 26, titulo: 'Sala 2 · Rediseño del momento de la verdad (con IA)',
        intro: 'Construyan el journey en HTML con la IA y llenen aquí el rediseño. La persona constructora lo envía; pueden corregirlo hasta la galería.',
        enviado: 'Rediseño enviado. Pueden corregirlo hasta la galería.',
        promptDe: 'journey', promptTitulo: 'Prompt para construir su journey en HTML', promptAyuda: 'Ya trae el journey que enviaron. Cópienlo, péguenlo en la IA y guarden el resultado como journey.html.',
        promptAusente: 'El prompt con su journey aparece en el celular o computador de quien envió el journey. Si no lo tienen, usen la plantilla del kit.',
        roles: ROLES, niveles: PRINCIPIOS, nivelLabel: '¿Qué principio de UX/UI aplican en el momento valle?', nivelCorto: 'Principio de UX/UI',
        campos: [
          { rol: 2, c: 'Qué cambia en la pantalla', l: '¿Qué cambia en la pantalla del momento valle?', ph: 'Ej.: un botón grande "Confirmar cita" y un recordatorio el día anterior', ej: 'Recordatorio por WhatsApp el día anterior con botón "Confirmo" o "Cambiar hora".', nivelDespues: true },
          { rol: 1, c: 'Nueva emoción', l: 'Con el rediseño, ¿de qué emoción a cuál pasaría el cliente en el valle, y por qué?', ph: 'Ej.: de 1 a 4, porque ya no pierde el turno', ej: 'De 1 a 4: ya no pierde el turno ni empieza de cero.' },
          { rol: 0, c: 'Personalización con IA', l: 'Personalización con IA: ¿qué se adapta, para quién y con qué dato?', ph: 'Ej.: la hora del recordatorio según a qué hora suele leer sus mensajes', ej: 'La hora del recordatorio se ajusta a cuándo suele responder y a su historial de inasistencias.' },
          { rol: 0, c: 'Permiso de datos', l: '¿Cómo le piden permiso para usar ese dato?', ph: 'Ej.: al agendar, una casilla clara que explica para qué se usa', ej: 'Al agendar, un mensaje claro: "¿Te recordamos por WhatsApp? Solo usaremos tu número para tus citas".' },
          { rol: 3, c: 'Lo que corrigieron de la IA', l: '¿Qué corrigieron de lo que generó la IA?', ph: 'Ej.: el contraste era bajo y la curva no marcaba el valle', ej: 'La curva no marcaba el valle y el texto era muy pequeño en el celular.' },
          { rol: 3, c: 'Frase para la galería', l: 'Frase para la galería: "[Persona] pasaba de… a…; con nuestro rediseño…"', ph: 'Marta pasaba de… a…; con nuestro rediseño…', ej: 'Marta perdía su cita y se iba frustrada; con nuestro recordatorio, llega a tiempo.' }
        ],
        pesos: { campo: 20, nivel: 20 }
      },
      { id: 'voto', tipo: 'voto', diap: 28, titulo: 'Voto del público', pregunta: '¿Qué equipo entendió mejor a su cliente y rediseñó mejor su momento de la verdad?', ayuda: 'Piensa en la persona, la curva de emociones y si el rediseño cambia de verdad la emoción. No puedes votar por tu propio equipo.', pesos: { voto: 20 } },
      { id: 'cierre', tipo: 'texto', diap: 29, titulo: 'Cierre · Lo que voy a aplicar', pregunta: '¿Qué principio de experiencia vas a aplicar en tu trabajo, y dónde?', ayuda: 'Una frase. Ej.: accesibilidad, en los formularios que enviamos a los clientes.', max: 160, vista: 'muro' }
    ]
  };
})();
