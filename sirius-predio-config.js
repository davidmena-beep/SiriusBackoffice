// SIRIUS · Configuración del mapa del predio y de las fotos por versión del formulario (v1.0 · etapa RG-6g · 17/12/2026).
// Replica predio_config(p_formulario, p_version) del SQL 226: predio = configuración general de la app sin fotos || versión.predio; fotos = app.fotos || versión.fotos
// (|| de jsonb: lo de la versión manda en cada clave de primer nivel); origen 'Versión del formulario' si la versión trae predio, si no 'Configuración general'.
// La configuración general es SIRIUS_PREDIO_REGLAS (con la conexión, configuracion.SIRIUS_PREDIO_REGLAS); los formularios, SIRIUS_FORMULARIOS (o SiriusRamos.formularios()).
// API (window.SiriusPredioConfig):
//   · general() → { predio, fotos, R } | null · deVersion(v) → { predio, fotos, origen, hayGeneral } · de(nombre, n) (sin n: la vigente) · formulario(nombre) · version(f, n)
//   · usar(nombre, n) / actual(): el formulario y la versión del caso que se está viendo (los lectores del Back-office: SiriusPredio, el mapa del caso y el PDF).
//   · valor(v, clave, ruta) → { v, general } (clave 'predio' | 'fotos'; general = la versión no trae esa clave de primer nivel) · poner(v, clave, ruta, valor) → objeto nuevo.
//   · camposDe(v) → { campos: [{ v, l }], secs: [{ v, l }], modular } · revisar(f, v) → [mensaje] (campos o secciones que no existen y números fuera de rango: no deja publicar)
//   · cambios(a, b, f) → [{ kind, name, where, detail }] para «Comparar versiones» y la publicación. Nombres, ayudas y textos: SIRIUS_MAPA_PREDIO_UI.formulario.
(function () {
  const W = window; if (W.SiriusPredioConfig) return;
  const UI = () => W.SIRIUS_MAPA_PREDIO_UI || {}, FU = () => UI().formulario || {};
  const cl = (x) => (x == null ? x : JSON.parse(JSON.stringify(x))), esO = (x) => !!x && typeof x === 'object' && !Array.isArray(x), sd = (x) => (x == null ? '' : String(x));
  const reglas = () => { const X = W.SIRIUS_CONEXION || {}; return W.SIRIUS_PREDIO_REGLAS || ((X.configuracion || {}).SIRIUS_PREDIO_REGLAS) || null; };
  const partes = (p) => sd(p).split('.').filter(Boolean);
  const get = (o, p) => { let x = o; for (const k of partes(p)) { if (x == null) return undefined; x = x[k]; } return x; };
  function general() { const R = reglas(); if (!R) return null; const a = esO(R.app) ? cl(R.app) : {}, fo = esO(a.fotos) ? a.fotos : {}; delete a.fotos; return { predio: a, fotos: cl(fo), R }; }
  const limpio = (t) => sd(t).split(' · ')[0].replace(/\s+v\d+$/i, '').trim();
  function formularios() { const F = W.SIRIUS_FORMULARIOS; if (F && Array.isArray(F.formularios) && F.formularios.length) return F.formularios; const SR = W.SiriusRamos; try { return SR && SR.formularios ? SR.formularios() || [] : []; } catch (e) { return []; } }
  function formulario(nombre) { const n = limpio(nombre); if (!n) return null; return formularios().find((f) => f && (limpio(f.name) === n || (f.nombreAnterior && limpio(f.nombreAnterior) === n))) || null; }
  function version(f, n) { const vs = (f && f.versions) || [], k = Number(n); return (k ? vs.find((v) => v && Number(v.n) === k) : null) || vs.find((v) => v && v.estado === 'Vigente') || null; }
  function deVersion(v) { const G = general(), vp = v && esO(v.predio) ? v.predio : null, vf = v && esO(v.fotos) ? v.fotos : null;
    return { predio: Object.assign({}, G ? cl(G.predio) : {}, cl(vp) || {}), fotos: Object.assign({}, G ? cl(G.fotos) : {}, cl(vf) || {}), origen: vp ? 'Versión del formulario' : 'Configuración general', hayGeneral: !!G }; }
  const de = (nombre, n) => deVersion(version(formulario(nombre), n));
  let ctx = null;
  function usar(nombre, n) { ctx = nombre ? { nombre: limpio(nombre), n: n == null || n === '' ? null : Number(String(n).replace(/^v/i, '')) || null } : null; return ctx; }
  function actual() { if (!ctx) return null; const f = formulario(ctx.nombre); return f ? deVersion(version(f, ctx.n)) : null; }
  // Valor general de una ruta: lo de la raíz (formulario.raiz: huellas, comprobante) sale de la raíz de la configuración; lo demás, de app (o de app.fotos).
  function valorGeneral(clave, ruta) { const G = general(); if (!G) return undefined; const top = partes(ruta)[0]; if (clave === 'fotos') return get(G.fotos, ruta);
    return (FU().raiz || []).indexOf(top) >= 0 ? get(G.R, ruta) : get(G.predio, ruta); }
  function valor(v, clave, ruta) { const own = v && esO(v[clave]) ? v[clave] : null, top = partes(ruta)[0]; if (own && top in own) return { v: get(own, ruta), general: false }; return { v: valorGeneral(clave, ruta), general: true }; }
  // Cambiar un valor: la clave de primer nivel pasa a ser de la versión (si no la tenía, se copia la general y se cambia la ruta).
  function poner(v, clave, ruta, x) { const o = v && esO(v[clave]) ? cl(v[clave]) : {}, ks = partes(ruta), top = ks[0];
    if (!(top in o)) { const g = clave === 'fotos' ? valorGeneral('fotos', top) : (FU().raiz || []).indexOf(top) >= 0 ? cl(get((general() || {}).R, top)) : valorGeneral('predio', top); o[top] = ks.length > 1 ? (esO(g) ? cl(g) : {}) : g; }
    if (ks.length === 1) { o[top] = x; return o; } let n = o; for (let i = 0; i < ks.length - 1; i++) { if (!esO(n[ks[i]])) n[ks[i]] = {}; n = n[ks[i]]; } if (x === undefined) delete n[ks[ks.length - 1]]; else n[ks[ks.length - 1]] = x; return o; }
  // Campos y secciones de la versión: las secciones (v2) o, en una versión modular, los módulos con su estructura (SIRIUS_EJEMPLO.modulos), como Administración los leía.
  function camposDe(v) { const out = { campos: [], secs: [], modular: false }; if (!v) return out;
    if ((v.secs || []).length) { v.secs.forEach((s) => { out.secs.push({ v: s.id, l: (s.label || s.id) }); (s.fields || []).forEach((x) => { if (x && x.key) out.campos.push({ v: x.key, l: (x.label || x.key) + ' · ' + (s.label || s.id) }); }); }); return out; }
    const M = ((W.SIRIUS_EJEMPLO || {}).modulos) || []; out.modular = (v.modulos || []).length > 0;
    (v.modulos || []).forEach((x) => { const m = M.find((y) => y.id === x.id) || {}, sid = sd(m.prefijo || x.id).replace(/_$/, ''); out.secs.push({ v: sid, l: m.nombre || x.id }); (m.estructura || []).forEach((s) => (s.campos || []).forEach((c) => { const k = c.k || c.clave || c.key; if (k) out.campos.push({ v: k, l: (c.l || c.etiqueta || c.label || k) + ' · ' + (m.nombre || x.id) }); })); });
    return out; }
  const esUbicacion = (f) => /^ubicaci/i.test(sd(f && f.tipoObjeto));
  // Definición de un parámetro: la del formulario (formulario.params) o la de Administración (params['R.app.' + ruta]).
  function def(clave, ruta) { const P = UI().params || {}, F = FU().params || {}; if (clave === 'fotos') return P['R.app.fotos.' + ruta] || { l: ruta }; return Object.assign({}, P['R.app.' + ruta] || {}, F[ruta] || {}); }
  function rango(clave, ruta, d) { const R = (reglas() || {}).rangos || {}, k = 'app.' + (clave === 'fotos' ? 'fotos.' : '') + ruta, r = R[k] || (d && d.r); return Array.isArray(r) && r.length === 2 ? r : null; }
  const rutas = (clave) => (clave === 'fotos' ? ((FU().fotos || {}).params || []) : [].concat(...(FU().grupos || []).map((g) => g.params || [])));
  function revisar(f, v) { const out = [], U = FU(), cs = camposDe(v), K = cs.campos.map((c) => c.v), S = cs.secs.map((c) => c.v), n = (x) => String(x).replace('.', ',');
    const claves = (esUbicacion(f) && general()) ? ['predio', 'fotos'] : (general() ? ['fotos'] : []);
    claves.forEach((clave) => rutas(clave).forEach((ruta) => { const d = def(clave, ruta), t = d.tipo || 'num', x = valor(v, clave, ruta).v, nom = (clave === 'fotos' ? ((U.fotos || {}).t || 'Fotos y GPS') : (U.tab || 'Mapa del predio')) + ' › ' + (d.l || ruta);
      if (t === 'campo' && x && K.length && K.indexOf(x) < 0 && !cs.modular) out.push(sd(U.campoNoExiste || '{param}: el campo «{campo}» no existe en esta versión.').replace('{param}', nom).replace('{campo}', x));
      else if (t === 'seccion' && x && S.length && S.indexOf(x) < 0 && !(d.especiales || []).some((o) => o.v === x) && !cs.modular) out.push(sd(U.seccionNoExiste || '{param}: la sección «{campo}» no existe en esta versión.').replace('{param}', nom).replace('{campo}', x));
      else if (t === 'num' && x !== undefined) { const r = rango(clave, ruta, d); if (typeof x !== 'number' || !isFinite(x)) out.push(nom + ': escribe un número.'); else if (r && (x < r[0] || x > r[1])) out.push(nom + ': fuera de rango (entre ' + n(r[0]) + ' y ' + n(r[1]) + (d.u ? ' ' + d.u : '') + ').'); }
      else if (t === 'rangos' && Array.isArray(x)) { let prev = -Infinity; x.some((q, i) => { const h = q && q.hasta, ult = i === x.length - 1; if (ult) { if (h != null && h !== '') { out.push(nom + ': el último rango va sin «hasta» (sin tope).'); return true; } return false; }
        if (typeof h !== 'number' || !isFinite(h) || !(h > prev)) { out.push(nom + ': fila ' + (i + 1) + ', «hasta» debe ser un número creciente.'); return true; } prev = h; return false; }); }
      else if (t === 'numeros' && x !== undefined) { const r = rango(clave, ruta, (UI().plantasSugeridas || {})); if (!Array.isArray(x) || x.some((q) => typeof q !== 'number' || !isFinite(q) || Math.floor(q) !== q || (r && (q < r[0] || q > r[1])))) out.push(nom + ': números enteros' + (r ? ' entre ' + n(r[0]) + ' y ' + n(r[1]) : '') + ', separados por coma.'); } }));
    return out; }
  function txt(clave, ruta, x) { const d = def(clave, ruta), t = d.tipo || 'num'; if (x === undefined || x === null || x === '') return '—'; if (typeof x === 'boolean') return x ? 'Sí' : 'No';
    if (t === 'num' && typeof x === 'number') return String(x).replace('.', ',') + (d.u ? ' ' + d.u : ''); if (t === 'uso') { const N = UI().usosNombre || {}; return N[x] || x; }
    if (t === 'lados' && esO(x)) { const L = x.lados || {}, NN = x.nombres || {}, C = x.colores || {}; return Object.keys(L).map((k) => L[k] + ' ' + (NN[L[k]] || '') + ' ' + (C[L[k]] || '')).join(' · '); }
    if (t === 'rangos' && Array.isArray(x)) return x.map((r) => (r.hasta == null ? 'sin tope' : 'hasta ' + r.hasta) + ' → ' + (r.valor || '')).join('; ');
    if (Array.isArray(x)) return x.join(', '); if (esO(x)) return Object.keys(x).map((k) => x[k]).join(' · '); return sd(x); }
  // Para comparar: el valor de «lados» es el objeto linderos con lados, nombres y colores.
  function valCmp(v, clave, ruta) { if (ruta === 'linderos.lados') { const L = valor(v, 'predio', 'linderos').v; return esO(L) ? { lados: L.lados, nombres: L.nombres, colores: L.colores } : undefined; } return valor(v, clave, ruta).v; }
  function cambios(a, b, f) { const out = [], U = FU(), CB = U.cambio || {}; if (!general()) return out;
    const claves = esUbicacion(f) ? ['predio', 'fotos'] : ['fotos'];
    claves.forEach((clave) => rutas(clave).forEach((ruta) => { const x = valCmp(a, clave, ruta), y = valCmp(b, clave, ruta); if (JSON.stringify(x) === JSON.stringify(y)) return; const d = def(clave, ruta), g = clave === 'predio' ? ((U.grupos || []).find((q) => (q.params || []).indexOf(ruta) >= 0) || {}).t : '';
      out.push({ kind: CB[clave] || clave, name: d.l || ruta, where: g || '', detail: txt(clave, ruta, x) + ' → ' + txt(clave, ruta, y) }); }));
    return out; }
  W.SiriusPredioConfig = { version: '1.0', general, deVersion, de, formulario, version, usar, actual, valor, valorGeneral, poner, camposDe, revisar, cambios, def, rango, rutas, txt, esUbicacion, limpio };
})();
