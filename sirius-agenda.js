// SIRIUS · Lógica de la Agenda de inspecciones (etapa 11 · DEC-135). Lee SIRIUS_AGENDA (confirmación y vistas), la operación de cada inspector
// por SiriusRedFuente (R-5a · DEC-266: jornada, capacidad, modalidades y bloqueos de la Red de inspectores) y SIRIUS_FLUJO (feriados). Las visitas no viven aquí: las entrega el Back-office (visitas de cada caso y
// SIRIUS_FLUJO.ingresos), sin duplicarlas. validar() revisa un reagendamiento: choque, jornada, bloqueo, zona, modalidad y capacidad.
// Etapa G-2e: validarCx() revisa mover una visita de la base (Agenda conectada) con las reglas de Coordinar visita: jornada y días, choque, hora pasada y cobertura (con motivo).
// Etapa AG-2: lo común de la rejilla de horas: carriles() (las visitas que se cruzan van lado a lado), huecos() (el tiempo libre de la jornada), cargaTono() (el mapa de capacidad)
// y sugerir() (la primera hora que cumple las reglas, para soltar una visita «Por agendar» o cuando un movimiento no cumple).
(function () {
  var A = {};
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  A.D = function () { return window.SIRIUS_AGENDA || { confirmacion: { estados: [], ejemplos: {} }, vistas: ['Día', 'Semana', 'Lista'] }; };
  var RF = function () { return window.SiriusRedFuente || null; }; // R-5a · DEC-266: el lector único de la Red
  A.min = function (h) { if (!h) return null; var p = String(h).split(':'); return +p[0] * 60 + +(p[1] || 0); };
  A.hhmm = function (m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  A.parse = function (iso) { var p = String(iso).split(/[-T:]/).map(Number); return new Date(p[0], p[1] - 1, p[2], p[3] || 0, p[4] || 0); };
  A.iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  A.sumaDias = function (iso, n) { var d = A.parse(iso); d.setDate(d.getDate() + n); return A.iso(d); };
  A.lunes = function (iso) { var d = A.parse(iso), k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return A.iso(d); };
  A.corta = function (iso) { var p = String(iso).split('-'); return p[2] + '/' + p[1]; };
  A.diaNombre = function (iso) { return DIAS[A.parse(iso).getDay()]; };
  A.diaTxt = function (iso) { return A.diaNombre(iso) + ' ' + A.corta(iso); };
  A.diaLargo = function (iso) { var s = A.diaNombre(iso); return s.charAt(0).toUpperCase() + s.slice(1) + ' ' + A.corta(iso); };
  A.lista = function (a) { a = a.slice(); if (a.length <= 1) return a.join(''); var u = a.pop(); return a.join(', ') + ' y ' + u; };
  // P-6f-b · DEC-214: el inspector se busca por su identificación (o su nombre, actual o anterior). R-5a: disp(n) = el inspector con jornada propia en la Red
  // (agenda fija), con la forma de siempre { inspector, dias (0 a 6), jornada [desde, hasta], zonas, capacidadDia, modalidades, credencial, ciudadBase, base }.
  A.disp = function (n) { var R = RF(); return R ? R.disp(n) : null; };
  A.feriado = function (iso) { var F = window.SIRIUS_FLUJO, f = F && F.calendario && F.calendario.feriados.find(function (x) { return x.fecha === iso && x.alcance === 'Nacional'; }); return f ? f.nombre : null; };
  A.trabaja = function (n, iso) { var R = RF(); return !!A.disp(n) && !!R && R.trabaja(n, iso); }; // solo la agenda fija (con jornada propia), como antes
  // Bloqueos del inspector en un día: [{ ini, fin (minutos), motivo, todoElDia }]
  A.bloqueos = function (n, iso) { var R = RF(); return R ? R.bloqueos(n, iso) : []; }; // R-5a: los bloqueos de la Red (la Agenda los muestra; se gestionan en Red de inspectores)
  A.confEstados = function () { return (A.D().confirmacion || {}).estados || []; };
  A.confTono = function (e) { var x = A.confEstados().find(function (y) { return y.id === e; }); return x ? x.badge : 'neutral'; };
  // Confirmación de una visita abierta: la de la visita si la registró la pantalla; si no, la de SIRIUS_AGENDA.confirmacion.ejemplos; si no, «Por confirmar».
  A.confirmacion = function (caso, v) { if (!v || v.estado === 'Realizada' || v.estado === 'Cancelada' || v.mod === 'Autoinspección' || v.mod === 'No requiere inspección' || v.mod === 'Documental') return null;
    var ej = (A.D().confirmacion || {}).ejemplos || {}, e = v.confirmacion || ej[caso] || 'Por confirmar';
    // Etapa 11-b: sin respuesta a las 17:00 del día anterior → «Sin respuesta» (SIRIUS_AGENDA.confirmacion.regla).
    if (e === 'Por confirmar' && v.fecha) { var E = window.SIRIUS_EJEMPLO, now = E && E.ahora ? E.ahora() : null, lim = A.parse(A.sumaDias(v.fecha, -1) + 'T' + ((((window.SIRIUS_APP_INSPECTOR || {}).confirmacionVisita) || {}).horaSinRespuesta || '18:00')); /* etapa 15-2: hora de SIRIUS_APP_INSPECTOR.confirmacionVisita */ if (now && now >= lim) e = 'Sin respuesta'; }
    return e; };
  // Etapa D: sin hora de fin, la duración de SiriusDuracion (grupo, modalidad y riesgos de la visita).
  A.dur = function (v) { var i = A.min(v.hIni), f = A.min(v.hFin), SD = window.SiriusDuracion; return i != null && f != null && f > i ? f - i : SD ? SD.de({ grupo: v.grupo, ramo: v.ramo, modalidad: v.mod, riesgos: Array.isArray(v.riesgos) && v.riesgos.length ? v.riesgos.length : 1 }) : 60; };
  A.ocupa = function (v) { return !!v.inspector && v.mod !== 'Autoinspección' && v.estado !== 'Cancelada' && v.estado !== 'Reagendada'; }; // G-4: una visita reagendada ya no ocupa al inspector
  // Valida mover la visita v a { inspector, fecha, hIni }. visitas: todas las visitas vigentes. Devuelve { ok, motivos: [{ tipo, texto }] }.
  A.validar = function (v, dst, visitas, caso) {
    var out = [], n = dst.inspector, d = A.disp(n), ini = A.min(dst.hIni), fin = ini + A.dur(v), suc = v.zona || (caso && caso.sucursal) || v.sucursal || ''; // etapa 14: la visita autoagendada lleva la zona del riesgo
    if (!n) return { ok: false, motivos: [{ tipo: 'inspector', texto: 'Elige un inspector: para dejar la visita sin inspector usa Coordinación.' }] };
    if (!d) return { ok: false, motivos: [{ tipo: 'inspector', texto: n + ' no tiene disponibilidad registrada en la Agenda.' }] };
    var fer = A.feriado(dst.fecha);
    if (fer) out.push({ tipo: 'jornada', texto: 'El ' + A.diaNombre(dst.fecha) + ' ' + A.corta(dst.fecha) + ' es feriado (' + fer + ').' });
    else if (d.dias.indexOf(A.parse(dst.fecha).getDay()) < 0) out.push({ tipo: 'jornada', texto: n + ' no trabaja los ' + A.diaNombre(dst.fecha) + '.' });
    else if (ini < A.min(d.jornada[0]) || fin > A.min(d.jornada[1])) out.push({ tipo: 'jornada', texto: 'De ' + A.hhmm(ini) + ' a ' + A.hhmm(fin) + ' queda fuera de la jornada de ' + n + ' (' + d.jornada[0] + ' a ' + d.jornada[1] + ').' });
    A.bloqueos(n, dst.fecha).forEach(function (b) { if (ini < b.fin && fin > b.ini) out.push({ tipo: 'bloqueo', texto: n + ' tiene un bloqueo el ' + A.corta(dst.fecha) + (b.todoElDia ? ' todo el día' : ' de ' + A.hhmm(b.ini) + ' a ' + A.hhmm(b.fin)) + ': ' + b.motivo + '.' }); });
    var otras = visitas.filter(function (x) { return x.key !== v.key && A.ocupa(x) && x.inspector === n && x.fecha === dst.fecha; });
    otras.forEach(function (x) { var a = A.min(x.hIni), b = a + A.dur(x); if (a != null && ini < b && fin > a) out.push({ tipo: 'choque', texto: 'Choca con la visita del caso ' + x.caso + ' (' + A.hhmm(a) + '–' + A.hhmm(b) + ').' }); });
    // Etapa G-2b · DEC-223: la cobertura del inspector (SiriusCobertura) con la sucursal del caso; sin el módulo, las zonas como antes.
    var COB = window.SiriusCobertura;
    // Etapa G-2c · DEC-222: con el lugar de la visita, también su ciudad y su zona (un inspector «Por ciudad y zona» cubre la visita de su zona).
    var lug = v.lugar && typeof v.lugar === 'object' ? v.lugar : null;
    if ((suc || lug) && COB) { var cb = COB.cubre(d, { sucursal: suc, ciudad: lug ? lug.ciudad : '', zonaId: lug && lug.zona ? lug.zona.id : '' }); if (!cb.nivel) { var dn = lug && window.SiriusLugar ? window.SiriusLugar.texto(lug) : suc; out.push({ tipo: 'zona', texto: cb.faltaLugar ? n + ': falta el lugar de la inspección para saber si cubre ' + dn + ' (' + COB.corto(d) + ').' : n + ' no cubre ' + dn + ' (su cobertura: ' + COB.corto(d) + ').' }); } }
    if (v.mod && d.modalidades.indexOf(v.mod) < 0) out.push({ tipo: 'modalidad', texto: n + ' no hace visitas «' + v.mod + '» (hace ' + A.lista(d.modalidades.map(function (m) { return '«' + m + '»'; })) + ').' });
    if (otras.length + 1 > d.capacidadDia) out.push({ tipo: 'capacidad', texto: n + ' ya tiene ' + otras.length + ' de ' + d.capacidadDia + ' visitas el ' + A.corta(dst.fecha) + '.' });
    if (v.fecha === dst.fecha && v.hIni === dst.hIni && v.inspector === n) out.push({ tipo: 'igual', texto: 'Es la misma fecha, hora e inspector: no hay nada que mover.' });
    return { ok: !out.length, motivos: out, fin: A.hhmm(fin) };
  };
  A.CHECKS = [['choque', 'Sin choque de horario'], ['jornada', 'Dentro de la jornada'], ['bloqueo', 'Sin bloqueos'], ['zona', 'Cobertura del inspector'], ['modalidad', 'Modalidad que hace'], ['capacidad', 'Capacidad del día']];
  // Etapa G-2e · Agenda conectada: mover una visita de la base = reagendar, con las reglas de Coordinar visita. ctx = { disp(n) → { dias (0 = domingo), jornada [ini, fin], cobertura… } | null,
  // ahora 'AAAA-MM-DDTHH:MM' (reloj real de Ecuador), jornadaTxt(n) }. Bloquean: jornada y días del inspector, choque y hora pasada. Fuera de cobertura no bloquea: va en avisos y pide motivo.
  A.CHECKS_CX = [['choque', 'Sin choque de horario'], ['jornada', 'Dentro de la jornada y los días del inspector'], ['pasada', 'No es una hora pasada'], ['zona', 'Cobertura del inspector']];
  A.validarCx = function (v, dst, visitas, ctx) {
    ctx = ctx || {}; var out = [], avisos = [], n = dst.inspector, d = n && ctx.disp ? ctx.disp(n) : null, ini = A.min(dst.hIni), fin = ini + A.dur(v), jt = ctx.jornadaTxt ? ctx.jornadaTxt(n) : '';
    if (!n) return { ok: false, motivos: [{ tipo: 'inspector', texto: 'Elige un inspector: para dejar la visita sin inspector usa Coordinar visita.' }], avisos: [], fin: A.hhmm(fin) };
    if (!d) return { ok: false, motivos: [{ tipo: 'inspector', texto: n + ' no está entre los inspectores activos de la base.' }], avisos: [], fin: A.hhmm(fin) };
    var fer = A.feriado(dst.fecha);
    if (fer) out.push({ tipo: 'jornada', texto: 'El ' + A.diaNombre(dst.fecha) + ' ' + A.corta(dst.fecha) + ' es feriado (' + fer + ').' });
    else if (d.dias.indexOf(A.parse(dst.fecha).getDay()) < 0) out.push({ tipo: 'jornada', texto: n + ' no trabaja los ' + A.diaNombre(dst.fecha) + ' (' + jt + ').' });
    else if (ini < A.min(d.jornada[0]) || fin > A.min(d.jornada[1])) out.push({ tipo: 'jornada', texto: 'De ' + A.hhmm(ini) + ' a ' + A.hhmm(fin) + ' queda fuera de la jornada de ' + n + ' (' + jt + ').' });
    (visitas || []).filter(function (x) { return x.key !== v.key && x.inspector === n && x.fecha === dst.fecha && x.hIni && !/cancel|reagend/i.test(String(x.estado || '')) && x.mod !== 'Autoinspección'; }).forEach(function (x) { var a = A.min(x.hIni), b = a + A.dur(x); if (ini < b && fin > a) out.push({ tipo: 'choque', texto: 'Choca con la visita V' + (x.n || '') + ' del caso ' + x.caso + ' (' + A.hhmm(a) + '–' + A.hhmm(b) + ').' }); });
    if (ctx.ahora && dst.fecha + 'T' + A.hhmm(ini) < String(ctx.ahora).slice(0, 16)) out.push({ tipo: 'pasada', texto: 'Las ' + A.hhmm(ini) + ' del ' + A.diaNombre(dst.fecha) + ' ' + A.corta(dst.fecha) + ' ya pasaron (ahora son las ' + String(ctx.ahora).slice(11, 16) + ' en Ecuador).' });
    var COB = window.SiriusCobertura, lug = v.lugar && typeof v.lugar === 'object' ? v.lugar : null;
    if (COB && lug && lug.ciudad) { var cb = COB.cubre(d, { sucursal: v.sucursal || '', ciudad: lug.ciudad, zonaId: lug.zona ? lug.zona.id : '' }); if (!cb.nivel) avisos.push({ tipo: 'zona', texto: n + ' no cubre ' + (v.lugarTxt || 'este lugar') + ' (su cobertura: ' + COB.corto(d) + '). Se puede mover con el motivo: la visita queda con la alerta «Fuera de cobertura».' }); }
    if (v.fecha === dst.fecha && v.hIni === dst.hIni && v.inspector === n) out.push({ tipo: 'igual', texto: 'Es la misma fecha, hora e inspector: no hay nada que mover.' });
    return { ok: !out.length, motivos: out, avisos: avisos, fuera: avisos.length > 0, fin: A.hhmm(fin) };
  };

  // ---------- Etapa AG-2 · rejilla de horas ----------
  // Carriles de las visitas que se cruzan. visitas: las de una columna (con hIni y su duración A.dur, o { ini, fin } en minutos). Un grupo = las que se cruzan entre sí,
  // directa o indirectamente; cada visita recibe el primer carril libre del grupo y el total de carriles del grupo (no hay anchos mínimos: el ancho es 1 / total).
  // Devuelve [{ v, ini, fin, carril, total, grupo, cruza: [visitas del mismo grupo que empezaron antes y se cruzan con esta] }] ordenadas por inicio.
  A.carriles = function (visitas) {
    var L = (visitas || []).map(function (v, i) { var a = v && v.ini != null ? v.ini : A.min(v && v.hIni), b = v && v.fin != null ? v.fin : a == null ? null : a + A.dur(v); return { v: v, ini: a, fin: b, k: i }; })
      .filter(function (x) { return x.ini != null && x.fin != null; }).sort(function (x, y) { return x.ini - y.ini || y.fin - x.fin || x.k - y.k; });
    var out = [], grupo = [], fins = [], finG = -1, g = -1;
    var cierra = function () { var t = 0; grupo.forEach(function (x) { if (x.carril + 1 > t) t = x.carril + 1; }); grupo.forEach(function (x) { x.total = t; }); };
    L.forEach(function (x) {
      if (!grupo.length || x.ini >= finG) { if (grupo.length) cierra(); grupo = []; fins = []; finG = x.fin; g++; }
      var c = -1; for (var j = 0; j < fins.length; j++) if (fins[j] <= x.ini) { c = j; break; }
      if (c < 0) { c = fins.length; fins.push(x.fin); } else fins[c] = x.fin;
      x.cruza = grupo.filter(function (y) { return y.ini < x.fin && x.ini < y.fin; }).map(function (y) { return y.v; });
      x.carril = c; x.grupo = g; grupo.push(x); out.push(x); if (x.fin > finG) finG = x.fin; });
    if (grupo.length) cierra();
    return out.map(function (x) { return { v: x.v, ini: x.ini, fin: x.fin, carril: x.carril, total: x.total, grupo: x.grupo, cruza: x.cruza }; }); };
  // Hueco mínimo que se muestra como «Libre»: SIRIUS_AGENDA.huecoMinimo o, si no está, la franja mínima de la agenda (franjaMinima).
  A.huecoMinimo = function () { var D = A.D(), n = Number(D.huecoMinimo) || Number(D.franjaMinima); return n > 0 ? n : 30; };
  // Huecos libres de una jornada [ini, fin] (minutos) sin los tramos ocupados [[ini, fin]] (visitas que ocupan y bloqueos). desde (minutos, p. ej. la hora actual) se redondea al paso.
  // Devuelve [{ ini, fin }] de al menos «minimo» minutos (por defecto A.huecoMinimo()).
  A.huecos = function (jornada, ocupados, desde, paso, minimo) {
    if (!jornada || jornada[0] == null || jornada[1] == null) return [];
    var j0 = jornada[0], j1 = jornada[1], p = paso > 0 ? paso : 1, m = minimo == null ? A.huecoMinimo() : minimo, t = j0, out = [];
    if (desde != null && desde > t) t = Math.ceil(desde / p) * p;
    (ocupados || []).filter(function (o) { return o && o[0] != null && o[1] != null && o[1] > o[0]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (o) {
      var a = Math.min(o[0], j1); if (a > t && a - t >= m) out.push({ ini: t, fin: a }); if (o[1] > t) t = o[1]; });
    if (j1 - t >= m) out.push({ ini: t, fin: j1 });
    return out; };
  // «2 h 15», «1 h», «45 min».
  A.durTxt = function (m) { m = Math.max(0, Math.round(m)); var hh = Math.floor(m / 60), mm = m % 60; return hh ? hh + ' h' + (mm ? ' ' + pad(mm) : '') : mm + ' min'; };
  // Mapa de capacidad: tono de la carga del día (visitas / capacidad). Umbrales en SIRIUS_AGENDA.carga { media, casi } (fracción de la capacidad); si faltan, un tercio y dos tercios.
  var CARGA0 = { media: 0.34, casi: 0.66 };
  A.umbralCarga = function () { var c = A.D().carga || {}, n = function (x, d) { return x != null && x !== '' && isFinite(+x) ? +x : d; }; return { media: n(c.media, CARGA0.media), casi: n(c.casi, CARGA0.casi) }; };
  A.cargaTono = function (k, cap) { if (!(cap > 0)) return k > 0 ? 'lleno' : 'vacio'; var r = k / cap, u = A.umbralCarga(); return r >= 1 ? 'lleno' : r >= u.casi ? 'casi' : r >= u.media ? 'media' : 'vacio'; };
  // Sugerencia: la primera hora del día (desde dst.hIni o el inicio de la jornada, cada «paso» minutos) en que valida(dst) cumple sin avisos. jornada [ini, fin] en minutos.
  // valida: function (dst) → { ok, avisos }. Devuelve { inspector, fecha, hIni } o null.
  A.sugerir = function (v, dst, jornada, valida, paso, desde) {
    if (!jornada || !valida) return null; var p = paso > 0 ? paso : 15, d = A.dur(v), t = Math.max(jornada[0], desde != null ? Math.ceil(desde / p) * p : jornada[0]);
    for (var k = 0; t + d <= jornada[1] && k < 200; t += p, k++) { var x = { inspector: dst.inspector, fecha: dst.fecha, hIni: A.hhmm(t) }, r = valida(x); if (r && r.ok && !(r.avisos && r.avisos.length)) return x; }
    return null; };
  window.SiriusAgenda = A;
})();
