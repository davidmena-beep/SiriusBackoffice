// SIRIUS · Duración de las visitas, paso del tablero y horario de las cintas (v1.2 · etapa CO-7 · 11/12/2026: «Pasadas contraídas» con SIRIUS_AGENDA.contraerPasadas; v1.1 · etapa CO-3 · 10/12/2026: paso elegido en pantalla y SIRIUS_AGENDA.tablero.pasos; v1.0 · etapa D · 09/12/2026).
// Una sola fuente: SIRIUS_AGENDA (se publica con SiriusPublicar como hoy; no hace falta SQL).
//   duracion = { porModalidad: { grupo: { modalidad: minutos por riesgo } }, porRiesgo: { grupo: true } (multiplica por los riesgos de la visita),
//                porRamo: { ramo: minutos | { modalidad: minutos } } (reemplaza la del grupo; un número vale para Presencial), minima, unidades }.
//     Si SIRIUS_AGENDA.duracion falta (una base que aún no la publicó), se arma desde SIRIUS_PORTAL_CLIENTE.agenda.duracionPorGrupo y
//     SIRIUS_AGENDA.autoagendamiento.duracionPorModalidad / duracionPorRamo, sin multiplicar por riesgo: nada cambia hasta que se publique.
//   tablero = { pasoMinutos (paso por defecto: dónde cae la tarjeta al soltarla), pasos (opciones del selector «Paso» de Coordinación), pasoPropuesta (cada cuánto se busca el primer horario libre) }.
//   horarioCinta = { desde, hasta, ampliadoDesde, ampliadoHasta } (HH:MM): las cintas de «Inspector y horario» (Coordinación) y de la Agenda.
// window.SiriusDuracion: de({ grupo, ramo, modalidad, riesgos }) → minutos (base × riesgos cuando porRiesgo aplica); base(), grupoDe(ramo, tipo), etiqueta(),
//   txt(), cfg(), validar(), guardar(nuevo, motivo, por) (motivo ≥ 10, historial; con la conexión publica SIRIUS_AGENDA y revierte con { ok: false }), historial(), on().
// window.SiriusCinta: paso() (el elegido en pantalla o, si no, tablero.pasoMinutos), pasoBase() (tablero.pasoMinutos: la Agenda), pasos(), elegirPaso(n) (dura la sesión),
//   tablero() / validarTablero() / guardarTablero(nuevo, motivo, por) (mismo motivo e historial que la duración), pasoPropuesta(),
//   ampliado() / ampliar(b) (la elección dura la sesión del navegador), rango({ jornadas, visitas, ampliado }) → { t0, t1 },
//   marcas(t0, t1, anchoPx) (cada 1, 2, 3, 4 o 6 h según el ancho, sin encimarse).
// Lo editado vive aquí (los componentes vuelven a ejecutar los archivos de datos y reemplazan SIRIUS_AGENDA), como SiriusJornada y SiriusIntentos.
(function () {
  'use strict';
  const W = window; if (W.SiriusDuracion) return;
  const MODS = ['Presencial', 'Virtual guiada', 'Autoinspección'];
  // Respaldo: solo cuando SIRIUS_AGENDA no trae el dato (los valores vigentes están en datos-agenda-liquidaciones.js o en la base).
  const RESPALDO = { minutos: 60, minima: 15, limites: [5, 600], unidades: { 'Vehículos': ['vehículo', 'vehículos'], 'Ramos Generales': ['ubicación', 'ubicaciones'], 'Equipo y maquinaria': ['equipo', 'equipos'] },
    tablero: { pasoMinutos: 5, pasos: [5, 10, 15, 30], pasoPropuesta: 15 }, horarioCinta: { desde: '07:00', hasta: '19:00', ampliadoDesde: '05:00', ampliadoHasta: '23:00' } };
  const clon = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x)), ON = [], S = { valor: null, hist: [], tablero: null };
  const AG = () => W.SIRIUS_AGENDA || {}, PCA = () => ((W.SIRIUS_PORTAL_CLIENTE || {}).agenda) || {};
  const avisar = () => ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } });
  const num = (v) => (v != null && v !== '' && isFinite(+v) ? +v : null);
  const aMin = (t) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '')); return m ? +m[1] * 60 + +m[2] : null; };
  const aHora = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const D = { MODS };
  D.on = (f) => { ON.push(f); return () => { const i = ON.indexOf(f); if (i >= 0) ON.splice(i, 1); }; };
  D.historial = () => S.hist.slice();
  // Lo anterior (duracionPorGrupo + duracionPorModalidad + duracionPorRamo), para una base sin duracion.
  D.legado = () => { const G = PCA().duracionPorGrupo || {}, au = AG().autoagendamiento || {}, DM = au.duracionPorModalidad || {}, pm = {};
    Object.keys(G).forEach((g) => { pm[g] = {}; MODS.forEach((m) => { if (m === 'Autoinspección' && g !== 'Vehículos') return; const d = DM[m]; const v = d == null ? G[g] : typeof d === 'object' ? (d[g] != null ? d[g] : d.default != null ? d.default : G[g]) : d; pm[g][m] = +v; }); });
    return { porModalidad: pm, porRiesgo: {}, porRamo: clon(au.duracionPorRamo || {}), legado: true }; };
  const norm = (d) => ({ porModalidad: clon(d.porModalidad || {}), porRiesgo: clon(d.porRiesgo || {}), porRamo: clon(d.porRamo || {}), minima: num(d.minima), unidades: d.unidades ? clon(d.unidades) : null });
  // Configuración vigente: lo editado en la sesión; si no, SIRIUS_AGENDA.duracion; si no, lo anterior.
  D.cfg = () => { if (S.valor) return clon(S.valor); const d = AG().duracion; return d && typeof d === 'object' && d.porModalidad ? norm(d) : D.legado(); };
  D.minima = () => { const c = D.cfg(); return c.minima != null ? c.minima : num((AG().duracion || {}).minima) != null ? +AG().duracion.minima : RESPALDO.minima; };
  D.grupos = () => Object.keys(D.cfg().porModalidad);
  D.unidad = (grupo) => { const u = D.cfg().unidades || (AG().duracion || {}).unidades || RESPALDO.unidades; return u[grupo] || null; };
  // Grupo de la duración: «Equipo y maquinaria» tiene la suya; si no, el grupo de ramo del flujo (Vehículos o Ramos Generales).
  D.grupoDe = (ramo, tipo) => { if (ramo === 'Equipo y maquinaria') return ramo; const F = W.SIRIUS_FLUJO; if (ramo && F && F.grupoDe) { try { const g = F.grupoDe({ ramo, tipoRiesgo: tipo || '' }); if (g) return g; } catch (e) { /* nada */ } }
    if (tipo === 'Vehículos' || ramo === 'Vehículos') return 'Vehículos'; return tipo || (ramo ? 'Ramos Generales' : 'Vehículos'); };
  // Minutos por riesgo: la del ramo (si la tiene para esa modalidad), si no la del grupo y la modalidad, si no la presencial del grupo.
  D.base = (o) => { o = o || {}; const c = D.cfg(), mod = o.modalidad || 'Presencial', g = o.grupo || D.grupoDe(o.ramo, o.tipo), r = o.ramo ? c.porRamo[o.ramo] : null;
    if (r != null) { if (typeof r === 'object') { if (num(r[mod]) != null) return +r[mod]; } else if (mod === 'Presencial' && num(r) != null) return +r; }
    const G = c.porModalidad[g] || {}; if (num(G[mod]) != null) return +G[mod]; if (num(G.Presencial) != null) return +G.Presencial; return RESPALDO.minutos; };
  D.porRiesgo = (grupo) => !!D.cfg().porRiesgo[grupo];
  D.de = (o) => { o = o || {}; const g = o.grupo || D.grupoDe(o.ramo, o.tipo), n = Math.max(1, Math.floor(+o.riesgos || 1)); return D.base(Object.assign({}, o, { grupo: g })) * (D.porRiesgo(g) ? n : 1); };
  D.txt = (m) => (m == null ? '—' : m + ' min');
  // «2 vehículos · 90 min» (con la unidad del grupo); sin unidad, solo los minutos.
  D.etiqueta = (o) => { o = o || {}; const g = o.grupo || D.grupoDe(o.ramo, o.tipo), n = Math.max(1, Math.floor(+o.riesgos || 1)), m = o.minutos != null ? o.minutos : D.de(Object.assign({}, o, { grupo: g })), u = D.unidad(g);
    return (u ? n + ' ' + (n === 1 ? u[0] : u[1]) + ' · ' : '') + D.txt(m); };
  // Errores del borrador { 'grupo|modalidad': texto, 'ramo:R': texto }.
  D.validar = (c) => { const e = {}, L = RESPALDO.limites, ok = (v) => num(v) != null && Number.isInteger(+v) && +v >= L[0] && +v <= L[1], msg = 'Escribe un número entero de ' + L[0] + ' a ' + L[1] + ' minutos.';
    Object.keys(c.porModalidad || {}).forEach((g) => Object.keys(c.porModalidad[g] || {}).forEach((m) => { if (!ok(c.porModalidad[g][m])) e[g + '|' + m] = msg; }));
    Object.keys(c.porRamo || {}).forEach((r) => { const v = c.porRamo[r]; if (typeof v === 'object' && v) Object.keys(v).forEach((m) => { if (!ok(v[m])) e['ramo:' + r + '|' + m] = msg; }); else if (!ok(v)) e['ramo:' + r] = msg; });
    return e; };
  const ahora = () => { const SC = W.SiriusCompania; if (SC && SC.ahoraIso) return SC.ahoraIso(); const E = W.SIRIUS_EJEMPLO || {}, d = E.ahora ? E.ahora() : new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes()); };
  const cambios = (a, b) => { const out = [];
    Object.keys(b.porModalidad).forEach((g) => Object.keys(b.porModalidad[g]).forEach((m) => { const x = (a.porModalidad[g] || {})[m], y = b.porModalidad[g][m]; if (x !== y) out.push(g + ' › ' + m + ': ' + D.txt(x) + ' → ' + D.txt(y)); }));
    Object.keys(Object.assign({}, a.porRiesgo, b.porRiesgo)).forEach((g) => { if (!!a.porRiesgo[g] !== !!b.porRiesgo[g]) out.push(g + ' › Por cada ' + ((D.unidad(g) || ['riesgo'])[0]) + ': ' + (b.porRiesgo[g] ? 'sí' : 'no')); });
    Object.keys(Object.assign({}, a.porRamo, b.porRamo)).forEach((r) => { const x = a.porRamo[r], y = b.porRamo[r]; if (JSON.stringify(x) !== JSON.stringify(y)) out.push('Ramo ' + r + ': ' + (x == null ? 'la del grupo' : typeof x === 'object' ? JSON.stringify(x) : D.txt(x)) + ' → ' + (y == null ? 'la del grupo' : typeof y === 'object' ? JSON.stringify(y) : D.txt(y))); });
    return out.join(' · '); };
  // Guarda la configuración nueva (completa). Devuelve una promesa { ok, mensaje?, local?, validacion? }.
  D.guardar = (nuevo, motivo, por) => { const mot = String(motivo || '').trim(), antes = D.cfg(), n = norm(Object.assign({}, antes, nuevo)), err = D.validar(n);
    if (Object.keys(err).length) return Promise.resolve({ ok: false, validacion: true, mensaje: err[Object.keys(err)[0]] });
    const que = cambios(antes, n); if (!que) return Promise.resolve({ ok: false, validacion: true, mensaje: 'No hay cambios para guardar.' });
    if (mot.length < 10) return Promise.resolve({ ok: false, validacion: true, mensaje: 'Escribe el motivo (mínimo 10 caracteres).' });
    const prev = S.valor, agPrev = W.SIRIUS_AGENDA && W.SIRIUS_AGENDA.duracion ? clon(W.SIRIUS_AGENDA.duracion) : null; if (n.minima == null) delete n.minima; if (!n.unidades) delete n.unidades; S.valor = n; if (W.SIRIUS_AGENDA) W.SIRIUS_AGENDA.duracion = clon(n);
    S.hist.unshift({ fecha: ahora(), por: por || '', que: 'Duración de las visitas: ' + que, motivo: mot, estado: 'Guardado' }); const reg = S.hist[0]; avisar();
    const SP = W.SiriusPublicar; if (!SP || !SP.activo || !SP.activo()) return Promise.resolve({ ok: true, local: true });
    const datos = Object.assign({}, clon(W.SIRIUS_AGENDA || {}), { duracion: clon(n) });
    return SP.publicar({ clave: 'SIRIUS_AGENDA', version: SP.versionDe ? SP.versionDe('SIRIUS_AGENDA', 0) : 1, datos, motivo: mot, pantalla: 'Agenda › Duración de las visitas', aviso: 'Publicado: Coordinación, la Agenda y el portal usan la duración nueva desde ahora',
      revertir: () => { S.valor = prev; if (W.SIRIUS_AGENDA) { if (agPrev) W.SIRIUS_AGENDA.duracion = agPrev; else delete W.SIRIUS_AGENDA.duracion; } const i = S.hist.indexOf(reg); if (i >= 0) S.hist.splice(i, 1); avisar(); },
      alPublicar: (info) => { reg.estado = 'Publicado en la base · versión ' + info.version; avisar(); } }); };
  W.SiriusDuracion = D;

  // ---------- Cintas de agenda: paso del tablero y horario ----------
  const C = { amp: null, ON: [] };
  const HC = () => Object.assign({}, RESPALDO.horarioCinta, AG().horarioCinta || {}), TB = () => Object.assign({}, RESPALDO.tablero, AG().tablero || {}, S.tablero || {});
  const CLAVE = 'sirius.cinta.ampliado', CLAVE_P = 'sirius.cinta.paso';
  // Etapa CO-3: el paso por defecto (tablero.pasoMinutos, el de la Agenda) y las opciones del selector «Paso» de Coordinación (tablero.pasos).
  C.pasoBase = () => { const n = num(TB().pasoMinutos); return n != null && n >= 1 ? Math.floor(n) : RESPALDO.tablero.pasoMinutos; };
  C.pasos = () => { const L = (Array.isArray(TB().pasos) ? TB().pasos : []).map(num).filter((n) => n != null && n >= 1).map(Math.floor).filter((n, i, a) => a.indexOf(n) === i).sort((a, b) => a - b), b = C.pasoBase();
    return L.indexOf(b) >= 0 ? L : L.concat([b]).sort((a, c) => a - c); };
  // Lo elegido en la pantalla dura la sesión del navegador, como «Ampliar horario»; si ya no está entre las opciones, vale el de por defecto.
  C.elegido = () => { if (C.pel === undefined) { try { const v = num(W.sessionStorage.getItem(CLAVE_P)); C.pel = v; } catch (e) { C.pel = null; } } return C.pel != null && C.pasos().indexOf(C.pel) >= 0 ? C.pel : null; };
  C.elegirPaso = (n) => { const v = num(n); C.pel = v; try { if (v == null) W.sessionStorage.removeItem(CLAVE_P); else W.sessionStorage.setItem(CLAVE_P, String(v)); } catch (e) { /* nada */ } C.ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } }); };
  C.paso = () => { const e = C.elegido(); return e != null ? e : C.pasoBase(); };
  C.tablero = () => ({ pasoMinutos: C.pasoBase(), pasos: C.pasos(), pasoPropuesta: C.pasoPropuesta() });
  C.txtTablero = (t) => { t = t || C.tablero(); return 'paso por defecto ' + t.pasoMinutos + ' min · opciones ' + t.pasos.join(', '); };
  // Errores del borrador del tablero: opciones enteras de 1 a 60 minutos, sin repetir, y el paso por defecto entre ellas.
  C.validarTablero = (t) => { const L = (t && t.pasos) || [], ok = (v) => num(v) != null && Number.isInteger(+v) && +v >= 1 && +v <= 60;
    if (!L.length) return 'Escribe al menos una opción.'; if (!L.every(ok)) return 'Cada opción es un número entero de 1 a 60 minutos.';
    if (L.some((v, i) => L.indexOf(v) !== i)) return 'Hay opciones repetidas.'; if (L.map(Number).indexOf(+t.pasoMinutos) < 0) return 'El paso por defecto tiene que estar entre las opciones.'; return ''; };
  // Guarda el tablero con el mismo motivo e historial que la duración; con la conexión publica SIRIUS_AGENDA y revierte con { ok: false }.
  C.guardarTablero = (nuevo, motivo, por) => { const mot = String(motivo || '').trim(), antes = C.tablero(), n = { pasoMinutos: +nuevo.pasoMinutos, pasos: (nuevo.pasos || []).map(Number).sort((a, b) => a - b), pasoPropuesta: antes.pasoPropuesta }, e = C.validarTablero(n);
    if (e) return Promise.resolve({ ok: false, validacion: true, mensaje: e });
    if (n.pasoMinutos === antes.pasoMinutos && JSON.stringify(n.pasos) === JSON.stringify(antes.pasos)) return Promise.resolve({ ok: false, validacion: true, mensaje: 'No hay cambios para guardar.' });
    if (mot.length < 10) return Promise.resolve({ ok: false, validacion: true, mensaje: 'Escribe el motivo (mínimo 10 caracteres).' });
    const prev = S.tablero, agPrev = W.SIRIUS_AGENDA && W.SIRIUS_AGENDA.tablero ? clon(W.SIRIUS_AGENDA.tablero) : null; S.tablero = n; if (W.SIRIUS_AGENDA) W.SIRIUS_AGENDA.tablero = clon(n);
    S.hist.unshift({ fecha: ahora(), por: por || '', que: 'Tablero: ' + C.txtTablero(antes) + ' → ' + C.txtTablero(n), motivo: mot, estado: 'Guardado' }); const reg = S.hist[0]; avisar(); C.ON.slice().forEach((f) => { try { f(); } catch (x) { /* nada */ } });
    const SP = W.SiriusPublicar; if (!SP || !SP.activo || !SP.activo()) return Promise.resolve({ ok: true, local: true });
    const datos = Object.assign({}, clon(W.SIRIUS_AGENDA || {}), { tablero: clon(n) });
    return SP.publicar({ clave: 'SIRIUS_AGENDA', version: SP.versionDe ? SP.versionDe('SIRIUS_AGENDA', 0) : 1, datos, motivo: mot, pantalla: 'Agenda › Duración de las visitas', aviso: 'Publicado: Coordinación y la Agenda usan el paso nuevo desde ahora',
      revertir: () => { S.tablero = prev; if (W.SIRIUS_AGENDA) { if (agPrev) W.SIRIUS_AGENDA.tablero = agPrev; else delete W.SIRIUS_AGENDA.tablero; } const i = S.hist.indexOf(reg); if (i >= 0) S.hist.splice(i, 1); avisar(); },
      alPublicar: (info) => { reg.estado = 'Publicado en la base · versión ' + info.version; avisar(); } }); };
  C.pasoPropuesta = () => { const n = num(TB().pasoPropuesta); return n != null && n >= 1 ? Math.floor(n) : RESPALDO.tablero.pasoPropuesta; };
  C.horario = () => { const h = HC(); return { desde: aMin(h.desde), hasta: aMin(h.hasta), ampliadoDesde: aMin(h.ampliadoDesde), ampliadoHasta: aMin(h.ampliadoHasta), txt: h.desde + '–' + h.hasta, txtAmpliado: h.ampliadoDesde + '–' + h.ampliadoHasta }; };
  C.on = (f) => { C.ON.push(f); return () => { const i = C.ON.indexOf(f); if (i >= 0) C.ON.splice(i, 1); }; };
  C.ampliado = () => { if (C.amp == null) { try { C.amp = W.sessionStorage.getItem(CLAVE) === '1'; } catch (e) { C.amp = false; } } return !!C.amp; };
  C.ampliar = (b) => { C.amp = !!b; try { W.sessionStorage.setItem(CLAVE, b ? '1' : '0'); } catch (e) { /* nada */ } C.ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } }); };
  // Rango de la cinta en minutos: el normal (o el ampliado) y, además, hasta la jornada más temprana y la más tardía de los inspectores que muestra
  // y hasta cualquier visita fuera del rango (en horas completas). jornadas y visitas: [[ini, fin]] en minutos o 'HH:MM'.
  C.rango = (o) => { o = o || {}; const H = C.horario(), amp = o.ampliado != null ? !!o.ampliado : C.ampliado(), m = (x) => (typeof x === 'number' ? x : aMin(x));
    let t0 = amp ? H.ampliadoDesde : H.desde, t1 = amp ? H.ampliadoHasta : H.hasta; const ext = [];
    (o.jornadas || []).concat(o.visitas || []).forEach((p) => { if (!p) return; const a = m(p[0]), b = m(p[1]); if (a != null) ext.push(a); if (b != null) ext.push(b); });
    ext.forEach((x) => { if (x < t0) t0 = Math.floor(x / 60) * 60; if (x > t1) t1 = Math.min(24 * 60, Math.ceil(x / 60) * 60); });
    return { t0, t1, span: t1 - t0, ampliado: amp, extendido: t0 < (amp ? H.ampliadoDesde : H.desde) || t1 > (amp ? H.ampliadoHasta : H.hasta) }; };
  // Marcas de hora sin encimarse: cada 1, 2, 3, 4 o 6 horas según los píxeles por hora (mínimo 68 px entre marcas: los extremos van alineados al borde).
  C.marcas = (t0, t1, ancho) => { const span = Math.max(60, t1 - t0), pxH = (ancho > 0 ? ancho : 720) / (span / 60), paso = [1, 2, 3, 4, 6].find((k) => k * pxH >= 68) || 6, out = [];
    for (let t = Math.ceil(t0 / 60) * 60; t <= t1; t += 60) if ((t / 60) % paso === 0) out.push(t); return out; };
  // Etapa CO-7 · «Pasadas contraídas» (Coordinar visita › Inspector y horario, solo hoy): SIRIUS_AGENDA.contraerPasadas { activo, antesMinutos, redondeo };
  // sin la clave (p. ej. con la conexión), los mismos valores: contrae, sin contexto antes de ahora, a la hora en punto. La elección dura la sesión, como «Ampliar horario».
  const CLAVE_C = 'sirius.cinta.contraer', CONTRAER0 = { activo: true, antesMinutos: 0, redondeo: 60 };
  C.contraerCfg = () => { const c = AG().contraerPasadas || {}, n0 = (v, d) => (num(v) != null && num(v) >= 0 ? num(v) : d); return { activo: c.activo == null ? CONTRAER0.activo : !!c.activo, antesMinutos: n0(c.antesMinutos, CONTRAER0.antesMinutos), redondeo: n0(c.redondeo, CONTRAER0.redondeo) || CONTRAER0.redondeo }; };
  C.contraido = () => { if (C.ctr === undefined) { try { const v = W.sessionStorage.getItem(CLAVE_C); C.ctr = v == null ? null : v === '1'; } catch (e) { C.ctr = null; } } return C.ctr == null ? C.contraerCfg().activo : C.ctr; };
  C.contraer = (b) => { C.ctr = !!b; try { W.sessionStorage.setItem(CLAVE_C, b ? '1' : '0'); } catch (e) { /* nada */ } C.ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } }); };
  // Hora de corte (minutos) para «ahora»: la hora redondeada hacia abajo, menos el contexto configurado.
  C.corte = (ahora) => { const c = C.contraerCfg(); return Math.floor(Math.max(0, ahora - c.antesMinutos) / c.redondeo) * c.redondeo; };
  C.hora = aHora;
  W.SiriusCinta = C;
})();
