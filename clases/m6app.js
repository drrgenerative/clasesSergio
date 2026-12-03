/* Módulo 6 · Sesión adicional: Mi primera app con Google Sheets y Apps Script. Caso común: FrescoYa registra la merma. */
(function () {
  var EMPRESAS = ['FrescoYa', 'SaludCerca', 'RutaÁgil', 'EducaMás', 'AgroAndes', 'MoviPagos'];
  window.CLASE = {
    titulo: 'Módulo 6 · Sesión adicional: mi primera app con Sheets y Apps Script',
    juego: true,
    soloEquipos: true,
    juegoNombre: 'Mi primera app con Sheets',
    rankingTitulo: '🤝 Ranking de equipos',
    empresas: EMPRESAS,
    reglaPuntos: 'Juegos: promedio de los integrantes de cada equipo (100 por acierto + rapidez). Bono del profesor: +25 al equipo en el que todos tienen su app funcionando y +25 por cada mejora hecha con IA que muestren en la galería.',
    medallas: [
      ['equipo', '🏆', 'Mejor equipo', ' pts']
    ],
    equipos: EMPRESAS.map(function (e, i) { return 'Equipo ' + (i + 1) + ' · ' + e; }),
    reporte: {
      uso: [
        ['Diseña primero la hoja:', 'una tabla por pestaña, encabezados en la fila 1, un ID y la fecha de registro.'],
        ['Piensa en tres piezas:', 'la hoja guarda, Código.gs decide y valida, index.html es lo que ve el usuario.'],
        ['Pide a la IA una mejora a la vez', 'y pégale siempre los dos archivos completos.'],
        ['Después de cada cambio, publica una nueva versión:', 'si no, la app sigue igual.'],
        ['Cuida el acceso:', 'comparte la app solo con tu empresa y no uses datos sensibles sin aprobación.']
      ],
      fuentes: 'Google, documentación de Apps Script (HtmlService, google.script.run, aplicaciones web y cuotas). FrescoYa y sus datos son ficticios.'
    },
    actividades: [
      {
        id: 'equipo', tipo: 'equipo', diap: 3, titulo: 'Paso 1 · Elige tu equipo',
        intro: 'Los mismos equipos de la sesión 2. Cada quien construye su propia app; el equipo se ayuda en la sala.'
      },
      {
        id: 'piezas', tipo: 'quiz', diap: 4, titulo: 'Calentamiento · ¿Hoja, código, pantalla o enlace?',
        intro: '¿Qué pieza de la app hace esto?',
        opciones: ['La hoja (Sheets)', 'El código (Código.gs)', 'La pantalla (index.html)', 'La implementación (el enlace)'],
        items: [
          { q: 'Guarda una fila por cada registro de merma.', a: 0, exp: 'La hoja es la base de datos: cada fila es un registro y cada columna un dato.' },
          { q: 'Muestra el formulario con la lista de tiendas en el celular del jefe de tienda.', a: 2, exp: 'index.html es la pantalla: HTML, CSS y JavaScript, como en sus dashboards.' },
          { q: 'Revisa que los kilos sean un número mayor que cero y escribe la fila.', a: 1, exp: 'Código.gs es el servidor: valida y escribe. La validación que nadie puede saltarse va aquí.' },
          { q: 'Es lo que se comparte con los 40 jefes de tienda para que abran la app.', a: 3, exp: 'Al implementar como aplicación web, Google entrega una URL que termina en /exec.' },
          { q: 'Tiene los encabezados ID, Fecha, Tienda, Producto… en la fila 1.', a: 0, exp: 'La fila 1 de la hoja define las columnas de la base de datos.' }
        ]
      },
      {
        id: 'avance', tipo: 'encuesta', diap: 10, titulo: '¿En qué paso vas?',
        intro: 'Respuesta anónima. Tu profesor la usa para saber a qué ritmo seguir.',
        opciones: ['Todavía no abro Apps Script', 'Ya pegué los dos archivos', 'Ya implementé y autoricé', 'Mi app ya guardó un registro'],
        items: [{ q: '¿En qué paso del nivel 1 vas?', nota: 'Si te quedaste atrás, pide ayuda en el chat: casi siempre es el nombre del archivo index o la autorización.' }]
      },
      {
        id: 'diagnostico', tipo: 'quiz', diap: 13, titulo: 'Juego · Diagnostica el error',
        intro: '¿Qué pasó?',
        opciones: ['No publicaron una nueva versión', 'Un nombre no coincide', 'Se devolvió una fecha a la pantalla', 'Falta autorizar'],
        items: [
          { q: 'Cambiaron el código, guardaron, abren la app con el enlace /exec y se ve igual que antes.', a: 0, exp: 'Hay que ir a Administrar implementaciones y crear una nueva versión. O probar con el enlace /dev.' },
          { q: 'Al abrir la app sale: "No HTML file named index was found".', a: 1, exp: 'El archivo HTML debe llamarse exactamente index.' },
          { q: 'La hoja tiene 30 registros, pero la tabla de la app sale vacía y no hay mensaje de error.', a: 2, exp: 'google.script.run no puede devolver objetos Date: hay que convertir las fechas a texto en el servidor.' },
          { q: 'Sale: "Cannot read properties of null (reading \'appendRow\')".', a: 1, exp: 'La pestaña de la hoja no se llama como dice el código, así que getSheetByName devuelve null.' },
          { q: 'La primera vez que abren la app aparece "Se necesita autorización".', a: 3, exp: 'Es normal: el código pide permiso para usar su hoja. Se autoriza una vez.' }
        ]
      },
      {
        id: 'cierre', tipo: 'texto', diap: 16, titulo: 'Cierre · Mi próxima app',
        pregunta: '¿Qué proceso de tu trabajo convertirías en una app con Sheets y Apps Script?',
        ayuda: 'Una frase, sin datos confidenciales. Ej.: las solicitudes de vacaciones de mi área.', max: 160, vista: 'muro'
      }
    ]
  };
})();
