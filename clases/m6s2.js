/* Módulo 6 · Sesión 2: Visualización de datos y dashboards. Equipos fijos (configurables desde el panel). */
(function () {
  var ROLES = [
    { n: 'Líder de negocio', d: 'Define quién usa el tablero y qué decisión toma. Modera el consenso.', tarea: 'En la auditoría moderas el consenso; en el tablero defines el usuario y la decisión.' },
    { n: 'Ingeniero(a) de datos', d: 'Prepara los datos y diseña las visualizaciones.', tarea: 'En el tablero defines las 3 visualizaciones y de qué datos sale cada una.' },
    { n: 'Analista', d: 'Define el KPI y escribe el prompt para la IA. Envía las respuestas del equipo.', tarea: 'Envías las respuestas; en el tablero defines el KPI principal y el prompt.' },
    { n: 'Comunicador(a)', d: 'Revisa lo que genera la IA y cuenta la historia en la galería.', tarea: 'En el tablero escribes la historia y lo que corrigieron de la IA; presentas en 90 segundos.' }
  ];
  var EMPRESAS = ['FrescoYa', 'SaludCerca', 'RutaÁgil', 'EducaMás', 'AgroAndes', 'MoviPagos'];
  window.CLASE = {
    titulo: 'Módulo 6 · Del dato a la decisión, parte 2: el tablero',
    juego: true,
    soloEquipos: true,
    juegoNombre: 'Del dato a la decisión · El tablero',
    rankingTitulo: '🤝 Ranking de equipos',
    etiquetaCanvas: 'Tablero',
    etiquetaClasif: 'Auditoría',
    empresas: EMPRESAS,
    reglaPuntos: 'Juego: promedio de los integrantes (100 por acierto + rapidez). Auditoría: 25 por afirmación bien juzgada y 25 por cada respuesta abierta (máx. 275). Tablero: 20 por campo completo y 20 por el principio de diseño (máx. 180). Voto del público: 20 por voto. Bonos del profesor: +25 o −25.',
    medallas: [
      ['equipo', '🏆', 'Mejor equipo', ' pts'],
      ['clasif', '🔎', 'Mejores auditores', ' pts'],
      ['canvas', '📊', 'Tablero más completo', ' pts'],
      ['votos', '📣', 'Voto del público', ' votos']
    ],
    equipos: EMPRESAS.map(function (e, i) { return 'Equipo ' + (i + 1) + ' · ' + e; }),
    reporte: {
      uso: [
        ['Empieza por quien decide:', 'un tablero sirve si responde a una persona concreta y a una decisión concreta.'],
        ['Un KPI principal con meta y comparación:', 'sin contexto nadie sabe si un número es bueno o malo.'],
        ['Elige el gráfico por la pregunta:', 'barras para comparar, líneas para tendencias, mapas para lugares y circular solo con pocas partes.'],
        ['Revisa lo que genera la IA:', 'comprueba que los totales cuadren, que los ejes empiecen en cero y que cada gráfico tenga etiqueta y fuente.'],
        ['Cuenta una historia:', '¿qué pasó?, ¿por qué importa? y ¿qué vamos a hacer?']
      ],
      fuentes: 'Knaflic, C. N. (2015). Storytelling with Data; Tufte, E. (1983). The Visual Display of Quantitative Information; Gartner, Magic Quadrant for ABI Platforms (2025). Las empresas y sus datos son ficticios.'
    },
    actividades: [
      {
        id: 'equipo', tipo: 'equipo', diap: 3, titulo: 'Paso 1 · Elige tu equipo',
        intro: 'Hoy los equipos son más pequeños. Tu profesor te dirá cuál es el tuyo (es el número de tu sala).'
      },
      {
        id: 'rol', tipo: 'rol', diap: 3, titulo: 'Paso 2 · Elige tu rol en el equipo',
        intro: 'Los mismos 4 roles. Pónganse de acuerdo: si son 3, alguien asume dos roles.',
        roles: ROLES
      },
      {
        id: 'grafico', tipo: 'quiz', diap: 4, titulo: 'Calentamiento · ¿Qué gráfico usarías?',
        intro: '¿Qué gráfico usarías?',
        opciones: ['Barras', 'Líneas', 'Mapa', 'Tarjeta KPI', 'Circular'],
        items: [
          { q: 'FrescoYa quiere comparar la merma de 5 zonas de tiendas.', a: 0, exp: 'Barras: comparar cantidades entre categorías. Ordénalas de mayor a menor.' },
          { q: 'SaludCerca quiere ver cómo evolucionó la inasistencia mes a mes durante 2 años.', a: 1, exp: 'Líneas: evolución en el tiempo.' },
          { q: 'AgroAndes quiere ver en qué municipios se concentran los rechazos de fruta.', a: 2, exp: 'Mapa: datos geográficos.' },
          { q: 'RutaÁgil quiere mostrar en grande el % de entregas a la primera frente a la meta del 95 %.', a: 3, exp: 'Tarjeta KPI: una métrica clave con su meta y su variación.' },
          { q: 'MoviPagos quiere mostrar qué parte de sus transacciones es QR, transferencia o recarga (3 categorías).', a: 4, exp: 'Circular: proporciones simples, con pocas partes. Con más de 5, mejor barras.' }
        ]
      },
      {
        id: 'auditoria', tipo: 'clasifica', diap: 9, titulo: 'Sala 1 · Auditoría del dashboard',
        intro: 'Miren el dashboard del ejercicio. La persona analista envía la respuesta del equipo; pueden corregirla hasta que el profesor revele los resultados.',
        opciones: ['Es un error', 'Está bien'],
        items: [
          { q: 'Las barras de ventas por categoría suman unos $305.000, pero las ventas totales dicen $350.000.', a: 0, exp: 'Precisión: los totales deben cuadrar. Si no cuadran, nadie confía en el resto del tablero.' },
          { q: 'El eje de la tendencia mensual va de $10.000 a $15.000 y luego salta a $60.000.', a: 0, exp: 'Precisión: un eje con intervalos desiguales distorsiona la tendencia.' },
          { q: 'En la tendencia mensual faltan septiembre, octubre y noviembre.', a: 0, exp: 'Contexto: si faltan meses, la línea une puntos que no son consecutivos.' },
          { q: 'Los meses aparecen como Jan, Apr, Mai y Dez.', a: 0, exp: 'Consistencia: las etiquetas mezclan idiomas (inglés y portugués).' },
          { q: 'Las ventas por región suman $350.000.', a: 1, exp: 'Está bien: 120 + 80 + 90 + 60 = 350 mil. Es la parte del tablero que sí cuadra.' },
          { q: 'Las tarjetas de ventas, margen y clientes no tienen meta ni comparación con el periodo anterior.', a: 0, exp: 'Contexto: sin meta ni comparación no se sabe si el número es bueno o malo.' },
          { q: 'Usar barras para comparar las ventas de tres categorías.', a: 1, exp: 'Está bien: barras es el gráfico adecuado para comparar categorías.' },
          { q: 'El tablero no dice de qué periodo, de qué empresa ni de qué fuente son los datos.', a: 0, exp: 'Contexto: todo tablero necesita fecha de corte y fuente.' }
        ],
        introB: 'Lo que pide el ejercicio del deck:',
        preguntas: [
          { c: 'KPIs', l: '¿Qué KPIs presenta el dashboard?', ph: 'Ej.: ventas totales, margen bruto…' },
          { c: 'Decisión', l: '¿Qué decisión podrían tomar con esta información?', ph: 'Ej.: reforzar la región…' },
          { c: 'Mejora', l: '¿Qué es lo primero que mejorarían en el diseño?', ph: 'Ej.: agregar la meta en cada tarjeta…' }
        ],
        pesos: { item: 25, pregunta: 25 }
      },
      {
        id: 'tablero', tipo: 'canvas', diap: 18, titulo: 'Sala 2 · El tablero de su empresa (con IA)',
        intro: 'Construyan el tablero en HTML con IA usando el kit de su empresa. Cada rol llena su parte aquí; la persona analista lo envía. Pueden corregirlo hasta la galería.',
        roles: ROLES, niveles: ['Claridad', 'Precisión', 'Contexto', 'Jerarquía visual', 'Consistencia'], nivelLabel: '¿Qué principio de diseño cuidaron más?', nivelCorto: 'Principio de diseño',
        campos: [
          { rol: 0, c: 'Usuario y decisión', l: '¿Quién mira el tablero, cada cuánto y qué decisión toma con él?', ph: 'Ej.: el jefe de compras, cada lunes, decide cuánto pedir por tienda', ej: 'El coordinador de rutas, cada mañana, decide la asignación de zonas.' },
          { rol: 2, c: 'KPI principal', l: 'KPI principal, con meta y comparación', ph: 'Ej.: merma 8,1 % (meta 5 %; mes anterior 8,6 %)', ej: 'Entregas a la primera: 85 % (meta 95 %; mes anterior 84 %).' },
          { rol: 2, c: 'Prompt', l: 'Resumen del prompt que usaron con la IA', ph: 'Ej.: un solo HTML con Chart.js, 3 tarjetas KPI con meta, línea mensual…', ej: 'Un solo HTML con Chart.js: 3 KPIs con meta, línea de fallas por mes y barras por ciudad.' },
          { rol: 1, c: 'Visualización 1', l: 'Visualización 1: qué muestra, tipo de gráfico y de qué dato sale', ph: 'Ej.: merma por mes, líneas, columna merma_pct', ej: 'Fallas por mes, líneas, con línea de meta.' },
          { rol: 1, c: 'Visualización 2', l: 'Visualización 2', ph: 'Ej.: merma por zona, barras ordenadas', ej: 'Fallas por ciudad, barras ordenadas.' },
          { rol: 1, c: 'Visualización 3', l: 'Visualización 3', ph: 'Ej.: tarjeta con faltantes de domingo', ej: 'Tarjeta de costo de combustible.' },
          { rol: 3, c: 'Historia', l: 'Frase de la historia: "Este mes… (hallazgo); por eso… (acción)"', ph: 'Este mes…; por eso…', ej: 'Este mes Medellín explica la mitad de las fallas; por eso cambiaremos sus franjas de entrega.' },
          { rol: 3, c: 'Lo que corrigieron', l: '¿Qué corrigieron de lo que generó la IA? (totales, ejes, etiquetas, colores, contexto)', ph: 'Ej.: el eje no empezaba en cero y faltaba la fuente', ej: 'Faltaba la meta en la línea y el eje de barras no empezaba en cero.', nivelDespues: true }
        ],
        pesos: { campo: 20, nivel: 20 }
      },
      {
        id: 'voto', tipo: 'voto', diap: 20, titulo: 'Voto del público',
        pregunta: '¿Qué tablero ayuda más a su empresa a decidir?',
        ayuda: 'Piensa en claridad, contexto (meta y comparación) y en si la historia lleva a una acción. No puedes votar por tu propio equipo.',
        pesos: { voto: 20 }
      },
      {
        id: 'cierre', tipo: 'texto', diap: 21, titulo: 'Cierre · Para convencer a tu jefe',
        pregunta: '¿Qué visualización usarías si tuvieras que convencer a tu jefe de invertir en una nueva estrategia?',
        ayuda: 'Una frase: qué gráfico y qué mostrarías.', max: 160, vista: 'muro'
      }
    ]
  };
})();
