/* Capa de datos: Firebase Realtime Database (modo en vivo) o el navegador (modo demo). */
(function () {
  var params = new URLSearchParams(location.search);
  /* La sala es la clase + el grupo (si hay). Ej.: m4s1, o m3s3-grupoB para repetir la clase con otro grupo. */
  var SALA = (params.get('sala') || ((window.CLASE_ID || 'clase') + (window.GRUPO ? '-' + window.GRUPO : ''))).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60) || 'clase';
  var cfg = window.FIREBASE_CONFIG || {};
  var configurado = !!(cfg.apiKey && cfg.databaseURL && String(cfg.apiKey).indexOf('PEGA_AQUI') < 0 && String(cfg.databaseURL).indexOf('PEGA_AQUI') < 0);
  var demo = params.get('demo') === '1';
  var TS = { '.sv': 'timestamp' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Modo demo: todo vive en este navegador; sirve para probar con varias pestañas ---------- */
  function Demo() {
    var KEY = 'fbdemo:' + SALA, bc = null, subs = [];
    try { bc = new BroadcastChannel(KEY); } catch (e) {}
    function tree() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
    function save(t) { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch (e) {} fire(); if (bc) bc.postMessage(1); }
    function get(t, p) { var parts = p.split('/').filter(Boolean); for (var i = 0; i < parts.length; i++) { if (t == null || typeof t !== 'object') return null; t = t[parts[i]]; } return t === undefined ? null : t; }
    function fix(v) { if (v && typeof v === 'object') { if (v['.sv'] === 'timestamp') return Date.now(); var o = Array.isArray(v) ? [] : {}; for (var k in v) o[k] = fix(v[k]); return o; } return v; }
    function setp(t, p, v) { var parts = p.split('/').filter(Boolean), o = t; for (var i = 0; i < parts.length - 1; i++) { if (!o[parts[i]] || typeof o[parts[i]] !== 'object') o[parts[i]] = {}; o = o[parts[i]]; } if (v === null) delete o[parts[parts.length - 1]]; else o[parts[parts.length - 1]] = fix(v); }
    function fire() { var t = tree(); subs.forEach(function (s) { var v = get(t, s.p), j = JSON.stringify(v); if (j !== s.last) { s.last = j; s.cb(v); } }); }
    if (bc) bc.onmessage = fire;
    window.addEventListener('storage', function (e) { if (e.key === KEY) fire(); });
    var uid = null;
    try { uid = sessionStorage.getItem('demo-uid'); if (!uid) { uid = 'demo' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('demo-uid', uid); } } catch (e) { uid = 'demo' + Math.random().toString(36).slice(2, 10); }
    return {
      modo: 'demo', uid: uid,
      iniciar: function () { return Promise.resolve(uid); },
      loginProfe: function () { return Promise.resolve(true); },
      escuchar: function (p, cb) { var s = { p: 'salas/' + SALA + '/' + p, cb: cb, last: undefined }; subs.push(s); setTimeout(fire, 0); return function () { subs = subs.filter(function (x) { return x !== s; }); }; },
      poner: function (p, v) { var t = tree(); setp(t, 'salas/' + SALA + '/' + p, v); save(t); return Promise.resolve(); },
      borrar: function (p) { var t = tree(); setp(t, 'salas/' + SALA + '/' + p, null); save(t); return Promise.resolve(); },
      leer: function (p) { return Promise.resolve(get(tree(), 'salas/' + SALA + '/' + p)); },
      presencia: function () {
        var self = this, p = 'online/' + uid;
        self.poner(p, true);
        window.addEventListener('pagehide', function () { self.borrar(p); });
        window.addEventListener('pageshow', function (e) { if (e.persisted) self.poner(p, true); });
      },
      reiniciarTodo: function () { try { localStorage.removeItem(KEY); } catch (e) {} fire(); if (bc) bc.postMessage(1); }
    };
  }

  /* ---------- Modo en vivo: Firebase ---------- */
  function Live() {
    var V = '10.12.2', base = 'https://www.gstatic.com/firebasejs/' + V + '/';
    var F = {}, db = null, api = { modo: 'live', uid: null };
    api.iniciar = function () {
      return Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-database.js')]).then(function (m) {
        F.app = m[0]; F.auth = m[1]; F.db = m[2];
        var app = F.app.initializeApp(cfg);
        var auth = F.auth.getAuth(app);
        db = F.db.getDatabase(app);
        return F.auth.signInAnonymously(auth).then(function (c) { api.uid = c.user.uid; return api.uid; });
      });
    };
    function r(p) { return F.db.ref(db, p); }
    api.loginProfe = function (clave) { return F.db.set(r('profes/' + api.uid), clave).then(function () { return true; }); };
    api.escuchar = function (p, cb, err) { return F.db.onValue(r('salas/' + SALA + '/' + p), function (s) { cb(s.val()); }, function (e) { if (err) err(e); else console.warn(e); }); };
    api.poner = function (p, v) { return F.db.set(r('salas/' + SALA + '/' + p), v); };
    api.leer = function (p) { return F.db.get(r('salas/' + SALA + '/' + p)).then(function (s) { return s.val(); }); };
    api.borrar = function (p) { return F.db.remove(r('salas/' + SALA + '/' + p)); };
    /* Presencia: Firebase borra online/{uid} solo cuando se cierra la conexión (pestaña cerrada, sin internet). */
    api.presencia = function () {
      var me = r('salas/' + SALA + '/online/' + api.uid);
      F.db.onValue(r('.info/connected'), function (s) {
        if (!s.val()) return;
        F.db.onDisconnect(me).remove().then(function () { return F.db.set(me, true); }).catch(function (e) { console.warn(e); });
      });
      window.addEventListener('pagehide', function () { F.db.remove(me).catch(function () {}); });
      window.addEventListener('pageshow', function (e) { if (e.persisted) F.db.set(me, true).catch(function () {}); });
    };
    api.conexion = function (cb) { return F.db.onValue(r('.info/connected'), function (s) { cb(!!s.val()); }); };
    return api;
  }

  window.APP = {
    SALA: SALA, CLASE_ID: window.CLASE_ID, GRUPO: window.GRUPO || '', TS: TS, esc: esc, store: store, demo: demo, configurado: configurado,
    DB: demo ? Demo() : (configurado ? Live() : null),
    clase: window.CLASE,
    act: function (id) { return (window.CLASE.actividades.filter(function (a) { return a.id === id; })[0]) || null; },
    clave: function (a, q) { return (a.tipo === 'quiz' || a.tipo === 'encuesta') ? a.id + '_' + (q || 0) : a.id; },
    /* Resultado personal de madurez: promedio por dimensión */
    promedios: function (a, v) {
      var out = [], k = 0;
      a.grupos.forEach(function (g) { var s = 0, n = 0; g.items.forEach(function () { var x = +((v || [])[k++]); if (x >= 1 && x <= 5) { s += x; n++; } }); out.push(n ? s / n : 0); });
      return out;
    },
    nivel: function (x) { return x < 2 ? 'Inicial' : x < 3 ? 'En desarrollo' : x < 4 ? 'Avanzado' : 'Líder'; },
    /* Misión de pasos: 10 puntos por paso bien clasificado + 30 por el cuello de botella */
    puntosPasos: function (v) {
      var pr = (window.CLASE.procesos || [])[v && v.p]; if (!pr) return { pts: 0, ok: 0, max: 0, cuello: false };
      var ok = 0; pr.pasos.forEach(function (st, i) { if ((v.r || [])[i] === st.a) ok++; });
      var c = v.c === pr.cuello;
      return { pts: ok * 10 + (c ? 30 : 0), ok: ok, total: pr.pasos.length, max: pr.pasos.length * 10 + 30, cuello: c };
    },
    /* Misión de riesgos (Zero Trust): filas completas + respuesta a la alerta + fases del ataque que los controles elegidos habrían frenado */
    puntosRiesgos: function (a, v) {
      var P = (a && a.pesos) || { fila: 40, alerta: 40, fase: 35 }, F = (a && a.fases) || [];
      var filas = ((v && v.f) || []).filter(function (x) { return x && String(x.r || '').trim() && x.i >= 0 && x.c >= 0 && String(x.m || '').trim(); });
      var alerta = !!(v && v.ac >= 0 && String(v.ax || '').trim());
      var usados = {}; filas.forEach(function (x) { usados[x.c] = 1; }); if (alerta) usados[v.ac] = 1;
      var fases = F.map(function (f) { return f.b.some(function (c) { return usados[c]; }); });
      var nf = Math.min(3, filas.length), bloq = fases.filter(Boolean).length;
      return { pts: nf * P.fila + (alerta ? P.alerta : 0) + bloq * P.fase, max: 3 * P.fila + P.alerta + F.length * P.fase, filas: nf, alerta: alerta, fases: fases, bloq: bloq };
    },
    /* Plan con presupuesto + simulacro: puntos del plan escrito + incidentes revelados contenidos (n = incidentes revelados) */
    puntosPresupuesto: function (a, v, n) {
      var P = (a && a.pesos) || { politica: 20, cultura: 20, zt: 20, contenido: 50, parcial: 20 }, U = (a && a.umbral) || [10, 20];
      var I = (a && a.incidentes) || [], b = (v && v.b) || [], nn = n == null ? I.length : Math.max(0, Math.min(I.length, n));
      var pol = ((v && v.p) || []).filter(function (x) { return String(x || '').trim(); }).length;
      var plan = Math.min(3, pol) * P.politica + (v && String(v.c || '').trim() ? P.cultura : 0) + (v && v.z >= 0 && String(v.zx || '').trim() ? P.zt : 0);
      var inc = I.map(function (it, i) { var s = it.b.reduce(function (t, j) { return t + (+b[j] || 0); }, 0); return { s: s, st: s >= U[1] ? 2 : (s >= U[0] ? 1 : 0), rev: i < nn }; });
      var pi = inc.reduce(function (t, x) { return t + (x.rev ? (x.st === 2 ? P.contenido : (x.st === 1 ? P.parcial : 0)) : 0); }, 0);
      return { plan: plan, inc: inc, pi: pi, pts: plan + pi, max: 3 * P.politica + P.cultura + P.zt + I.length * P.contenido, n: nn, cont: inc.filter(function (x) { return x.rev && x.st === 2; }).length };
    },
    /* Equipos configurables desde el panel: nombres generados con las empresas de la clase */
    equiposDe: function (n) {
      var E = (window.CLASE && window.CLASE.empresas) || [], out = [];
      for (var i = 0; i < n; i++) out.push('Equipo ' + (i + 1) + (E.length ? ' · ' + E[i % E.length] : ''));
      return out;
    },
    aplicarEquipos: function (cfg) {
      var C = window.CLASE; if (!C) return false;
      if (!C._equiposBase) C._equiposBase = (C.equipos || []).slice();
      var L = cfg && cfg.lista && cfg.lista.length ? cfg.lista.map(function (x) { return String(x || '').slice(0, 60); }) : C._equiposBase;
      var cambio = JSON.stringify(L) !== JSON.stringify(C.equipos || []); C.equipos = L.slice(); return cambio;
    },
    /* Reto por equipos: clasificación por consenso + preguntas propias */
    puntosClasifica: function (a, v) {
      var P = (a && a.pesos) || { item: 25, pregunta: 25 }, it = (a && a.items) || [], r = (v && v.r) || [];
      var ok = it.filter(function (x, i) { return r[i] === x.a; }).length, q = ((v && v.q) || []).filter(function (x) { return String(x || '').trim(); }).length;
      return { ok: ok, total: it.length, q: q, pts: ok * P.item + q * P.pregunta, max: it.length * P.item + ((a && a.preguntas) || []).length * P.pregunta };
    },
    /* Canvas por equipos: puntos por completitud */
    /* Curva de emociones: lee el número inicial de los campos de emoción (1 a 5) */
    emociones: function (a, v) { return ((a.curva && a.curva.campos) || []).map(function (i) { var m = String(((v && v.f) || [])[i] || '').match(/^\s*(\d)/); return m ? +m[1] : null; }); },
    curvaSVG: function (a, lista) {
      var E = a.curva.etapas, W = 660, H = 270, L = 70, Rm = 56, T = 18, B = 56, cols = ['#1565B0', '#C0392B', '#2E7D4F', '#B7791F', '#7B3FA0', '#00838F', '#D35400', '#455A64', '#AD1457', '#6D4C41', '#3949AB', '#558B2F'];
      var X = function (k) { return L + k * (W - L - Rm) / (E.length - 1); }, Y = function (e) { return T + (5 - e) * (H - T - B) / 4; };
      var esc2 = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var g = '';
      [1, 2, 3, 4, 5].forEach(function (e) { g += '<line x1="' + L + '" x2="' + (W - Rm) + '" y1="' + Y(e) + '" y2="' + Y(e) + '" stroke="#ddd"/><text x="' + (L - 8) + '" y="' + (Y(e) + 4) + '" font-size="13" text-anchor="end">' + ['😣', '🙁', '😐', '🙂', '😍'][e - 1] + '</text>'; });
      E.forEach(function (t, k) { g += '<text x="' + X(k) + '" y="' + (H - B + 20) + '" font-size="11" text-anchor="middle" fill="#555">' + esc2(t) + '</text>'; });
      var ley = '';
      lista.forEach(function (it, j) {
        var em = window.APP.emociones(a, it.v), c = cols[j % cols.length], pts = [];
        em.forEach(function (e, k) { if (e) pts.push(X(k) + ',' + Y(e)); });
        if (pts.length > 1) g += '<polyline fill="none" stroke="' + c + '" stroke-width="3" points="' + pts.join(' ') + '"/>';
        em.forEach(function (e, k) { if (e) g += '<circle cx="' + X(k) + '" cy="' + Y(e) + '" r="5" fill="' + c + '"/>'; });
        ley += '<span style="display:inline-flex;align-items:center;gap:6px;margin:2px 12px 2px 0"><i style="width:14px;height:4px;background:' + c + ';display:inline-block"></i>' + esc2(it.n) + '</span>';
      });
      return '<div style="overflow-x:auto"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;min-width:420px;max-width:760px;font-family:inherit" role="img" aria-label="Curva de emociones por etapa">' + g + '</svg></div>' + (lista.length > 1 ? '<div style="font-size:.9rem">' + ley + '</div>' : '');
    },
    valle: function (a, v) { var em = window.APP.emociones(a, v), m = 9, k = -1; em.forEach(function (e, i) { if (e && e < m) { m = e; k = i; } }); return k; },
    puntosCanvas: function (a, v) {
      var P = (a && a.pesos) || { campo: 20, nivel: 20 }, F = (a && a.campos) || [];
      var n = ((v && v.f) || []).filter(function (x) { return String(x || '').trim(); }).length;
      return { n: n, total: F.length, pts: n * P.campo + (v && v.n >= 0 && (a.niveles || []).length ? P.nivel : 0), max: F.length * P.campo + ((a.niveles || []).length ? P.nivel : 0) };
    },
    /* Mi primer bot: horas liberadas al mes */
    horasMes: function (v) { if (!v) return 0; var d = Math.max(0, (+v.a || 0) - (+v.b || 0)); return d * (+v.f || 0) * 52 / 12 / 60; },
    bloqueo: function (v) { for (var i = 0; i < 5; i++) { if ((+v[i] || 0) <= 3) return i; } return -1; }
  };
})();
