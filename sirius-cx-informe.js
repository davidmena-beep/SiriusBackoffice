// SIRIUS · Lectura del informe de la base (v1.13 · etapa RG-13a · SQL 239: la respuesta con org «Contexto externo» llega como origen externo con su fuente y su respaldo; con propuesto
//   (estado «Modificado»), el valor cambiado conserva el propuesto para la nota «Modificado · propuesto: …»; v1.11 · etapa RG-4i · SQL 215: spec guarda el origen tal como llega (org, p. ej. «Inspector · medida en el mapa»); las filas de una sección que se repite
//   conservan sus marcas «_…» que no son campos (meta, p. ej. _areaOrigen «Huella × 2 plantas»): no se pintan como campos y filaGuardar las vuelve a guardar; v1.10 · etapa RG-2q · SQL 200: los números de las filas con SIRIUS_COMPANIA.leerNumero —«1.320» = 1320—; v1.9 · etapa RG-2c · SQL 197 · 13/12/2026: los cálculos de la fila con SiriusFormula.evaluarValor (número o texto) y ctx.crudo, columna, parametros e inspeccion; v1.8 · etapa RG-2b · DEC-240 a DEC-244 · 13/12/2026: secciones que se repiten (rep fijo o libre) con filasSeccion(respuestas, sección),
//   repVista (título, «Mostrar si», obligatorios, cálculos y estado de cada fila), filaGuardar, copiarVacios, incluida («Se incluye» por ramo o campo) y plural; v1.7 · etapa FM-5 · 05/12/2026: filasGrilla(ctx, k) y valoresVis(ctx, val) para «Mostrar si … tiene filas» en la vista previa y el PDF; v1.6 · etapa AV-3 · 05/12/2026: verificaciones externas también con { consulta, resultado, fecha, forma, observacion }; v1.5 · etapa IN-2 · DEC-354 · 05/12/2026: plantillaVersion(T, fv), la plantilla del informe de Vehículos desde la versión publicada, y clavesVersion(fv); v1.4 · etapa AV-1b · 02/12/2026: grillas(L, defs) con defs.veh_averias da aveN y las averías por sus columnas (averiasDef); v1.3 · etapa EX-0c · DEC-322 · DEC-323 · 30/11/2026: las grillas con la definición de su versión (celda, fila, calcular, grillaDef, filasResp) y grillas(L, defs) con extN; v1.2 · etapa L-1 · DEC-292 a DEC-294 · 26/11/2026: procedencia de la lectura automática, __lecturas; v1.1 · etapa P-1f · DEC-273: la foto de cada extra y la avería sin pieza; v1.0 · etapa P-1c2 · DEC-272)
// Una sola lectura de informes[caso].respuestas para la pestaña Informe (etapa C2-8) y el PDF de Vehículos: cada campo por su clave de la plantilla
// (veh_*) y, si no está, por la clave de la app (APP_K). El valor llega como texto o como { valor, org, conf, solicitud, confirmadoPor, documento }.
// Lo guardado o completado en el back-office llega con la clave de la plantilla y por eso tiene prioridad sobre lo de la app. Antes vivía en el
// Back-office (cxResp y cxSpecInforme); ahora el Back-office y SiriusSalidaVeh.contextoCx la usan desde aquí.
(function () {
  const APP_K = { veh_placa: 'placa', veh_vin: 'vin', veh_numero_motor: 'motor', veh_anio_modelo: 'anio', veh_color: 'color', veh_kilometraje: 'km', veh_marca: 'marca', veh_modelo: 'modelo' };
  const ORG = { sistema: 'Sistema', campo: 'Campo', solicitud: 'Solicitud', lectura: 'Lectura', corregido: 'Corregido en campo', bo: 'Back-office', placas: 'Servicio de placas', calc: 'Cálculo', vacio: 'Por completar' };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // Claves de los campos de la plantilla (por defecto «Vehículos livianos v1», como la pestaña Informe).
  function claves(T) { const t = T || ((window.SIRIUS_EJEMPLO || {}).plantillas || {})['Vehículos livianos v1'] || {}, out = []; Object.keys(t.campos || {}).forEach((sid) => (t.campos[sid] || []).forEach((fd) => out.push(fd.k))); return out; }
  // Vehículo (riesgo) de un informe: riesgoId, o el texto «riesgo» con la placa, el id o la etiqueta del vehículo.
  function ridDe(i, riesgos) { if (!i) return ''; const rs = riesgos || [], ids = rs.map((r) => String(r.id)); if (i.riesgoId && ids.includes(String(i.riesgoId))) return String(i.riesgoId); const q = String(i.riesgo || '').trim().toUpperCase(); if (!q) return '';
    const r = rs.find((x) => String(x.id).toUpperCase() === q || [x.label, x.placa].some((y) => y && String(y).toUpperCase() === q)) || rs.find((x) => x.label && String(x.label).length >= 4 && q.indexOf(String(x.label).toUpperCase()) >= 0); return r ? String(r.id) : ''; }
  // Respuestas leídas: { [clave]: { val, org, conf, sol, confBy, doc, app } }. L: informes del vehículo; rv: su riesgo de la solicitud (riesgosBase) para casco y extras.
  function respuestas(L, keys, rv) { const out = {}, ks = keys || claves();
    const pick = (k) => { for (const inf of L || []) { const r = (inf && inf.respuestas) || {}; if (has(r, k) && r[k] != null) return r[k]; } return null; };
    ks.forEach((k) => { let x = pick(k), app = false; if (x == null && APP_K[k]) { x = pick(APP_K[k]); app = true; } if (x == null) return;
      const o = typeof x === 'object' && !Array.isArray(x) ? x : { valor: x }; if (o.valor != null && typeof o.valor === 'object') return;
      let val = o.valor == null ? '' : String(o.valor).trim(); if (k === 'veh_kilometraje' || k === 'veh_anio_modelo') val = val.replace(/\D/g, '');
      const n = o.conf == null || o.conf === '' ? NaN : Number(o.conf), cf = isNaN(n) ? undefined : Math.round(n <= 1 ? n * 100 : n);
      out[k] = { val, org: String(o.org || ''), conf: cf, sol: o.solicitud != null && o.solicitud !== '' ? String(o.solicitud) : '', confBy: o.confirmadoPor || '', doc: o.documento ? String(o.documento) : '', app, fuente: o.fuente ? String(o.fuente) : '', respaldo: o.respaldo ? String(o.respaldo) : '', propuesto: o.propuesto != null && o.propuesto !== '' ? String(o.propuesto) : '' /* RG-13a */ }; });
    // P-6f-0 · DEC-219: si la respuesta no trae el casco o los extras de la solicitud, se toman de riesgosBase con origen «Solicitud» (bloqueados).
    if (rv) { const ok = (x) => x != null && x !== '' && isFinite(Number(x)), poner = (k, n) => { if (!ok(n)) return; const x = out[k], v = String(Number(n)); if (!x || x.val === '') out[k] = { val: v, org: 'Solicitud', sol: '', confBy: '', doc: '', app: false, rb: true }; else if (!/^solicitud/i.test(x.org) && !x.sol) x.sol = v; };
      poner('veh_valor_asegurado_casco', rv.suma); poner('veh_valor_asegurado_extras', (rv.datos || {}).valorExtras); }
    return out; }
  // L-1 · DEC-292: procedencia de la lectura automática. informes[caso].respuestas.__lecturas[clave] = { valor, origen: 'Lectura automática', evidencia, conf, por_confirmar, fecha }.
  // La clave __lecturas NO es un campo (respuestas() solo lee las claves de la plantilla): esta función es la única que la lee. Devuelve { clave: { valor, doc, conf, porC, fecha } }.
  function lecturas(L) { const out = {}; (L || []).forEach((inf) => { const m = inf && inf.respuestas && inf.respuestas.__lecturas; if (!m || typeof m !== 'object' || Array.isArray(m)) return;
      Object.keys(m).forEach((k) => { const x = m[k]; if (out[k] || !x || typeof x !== 'object' || x.valor == null) return; const n = x.conf == null || x.conf === '' ? NaN : Number(x.conf);
        out[k] = { valor: String(x.valor).trim(), doc: x.evidencia ? String(x.evidencia) : '', conf: isNaN(n) ? undefined : Math.round(n <= 1 ? n * 100 : n), porC: x.por_confirmar === true || x.por_confirmar === 'true' || x.por_confirmar === 1, fecha: x.fecha || '' }; }); });
    return out; }
  // Valores de la pestaña Informe (lo que ve el campo con la conexión): el valor de la respuesta, más la observación y la decisión de la app si el formulario no las trae.
  function valores(R, inf0) { const out = {}; Object.keys(R || {}).forEach((k) => { if (R[k].val !== '') out[k] = R[k].val; });
    const r0 = (inf0 || {}).respuestas || {}; if (r0.obs && !(R || {}).veh_observacion_general) out.veh_observacion_general = String(r0.obs);
    const det = String((inf0 || {}).determinacion || '').toLowerCase(); if (det && !(R || {}).veh_decision_inspector) out.veh_decision_inspector = det === 'asegurable' ? 'Determinar como asegurable' : /^no/.test(det) ? 'Determinar como no asegurable' : 'Enviar a calificación';
    return out; }
  // Lo que se pinta en el formulario (origen y confianza de cada campo): la misma lectura con la forma del formulario.
  function spec(R, inf0, L) { const V = window.SiriusCxVistas || {}, out = {}, LE = lecturas(L && L.length ? L : inf0 ? [inf0] : []);
    Object.keys(R || {}).forEach((k) => { const r = R[k], o = r.org; if (/^solicitud/i.test(o) || /^por completar/i.test(o)) return; if (r.val === '') { if (!r.app) out[k] = Object.assign({ v: '' }, r.propuesto ? { prop: r.propuesto } : {}); return; }
      if (/^contexto externo/i.test(o)) { out[k] = { v: r.val, src: 'externo', orgK: 'externo', fuente: r.fuente || '', respaldo: r.respaldo || '' }; return; } /* RG-13a · SQL 239 */
      /* L-1 · DEC-292: con __lecturas[k] y el valor igual → «Lectura» (o «Por confirmar» si por_confirmar); con otro valor → «Editado» (la persona lo cambió) */
      const le = LE[k]; if (le) { if (r.val === le.valor) { out[k] = Object.assign({ v: r.val, src: 'lec', doc: le.doc || 'lectura automática', conf: le.conf, porC: le.porC }, r.confBy ? { confBy: r.confBy } : {}); } else out[k] = { v: r.val, src: 'bo', orgK: 'bo' }; return; }
      const m = /^(foto|ocr|lectura)\s*(?:[:·]\s*(.+))?$/i.exec(o);
      if (m) { out[k] = Object.assign({ v: r.val, src: 'ext', doc: m[2] ? 'Foto «' + (V.etiqueta ? V.etiqueta(m[2].trim()) : m[2]) + '»' : r.doc || 'foto o documento', conf: r.conf }, r.confBy ? { confBy: r.confBy } : {}); return; }
      const oK = /^sistema/i.test(o) ? 'sistema' : /corregid/i.test(o) ? 'corregido' : /back.?office|editado/i.test(o) ? 'bo' : null;
      out[k] = Object.assign({ v: r.val, src: /placas/i.test(o) ? 'placas' : oK === 'bo' ? 'bo' : r.app || /inspector|campo|app/i.test(o) ? 'app' : 'cx' }, oK ? { orgK: oK } : {}, r.sol ? { sol: r.sol } : {}, o ? { org: o } : {} /* RG-4i: el origen tal como llega */, r.propuesto ? { prop: r.propuesto } : {} /* RG-13a */); });
    const r0 = (inf0 || {}).respuestas || {}; if (r0.obs && !(R || {}).veh_observacion_general) out.veh_observacion_general = { v: String(r0.obs), src: 'app' };
    const det = String((inf0 || {}).determinacion || '').toLowerCase(); if (det && !(R || {}).veh_decision_inspector) out.veh_decision_inspector = { v: det === 'asegurable' ? 'Determinar como asegurable' : /^no/.test(det) ? 'Determinar como no asegurable' : 'Enviar a calificación', src: 'app' };
    return out; }
  // Grillas de las respuestas (neumáticos, extras, averías y verificaciones externas), con la forma de informe.grillas del prototipo:
  // neu { posición: { marca, medida, labrado } } · ext { descripción: { marca, valor } } y extManual [] · ave [] · vex { fuente: { res, at, obs, forma } }.
  function grillas(L, defs) { const pick = (k) => { for (const inf of L || []) { const r = (inf && inf.respuestas) || {}; if (has(r, k) && r[k] != null) { const x = r[k], v = x && typeof x === 'object' && !Array.isArray(x) ? x.valor : x; if (Array.isArray(v)) return v; } } return null; };
    const out = {}, s = (x) => x == null ? '' : String(x);
    const neu = pick('veh_neumaticos'); if (neu) { out.neu = {}; neu.forEach((n) => { const p = s(n.pos || n.posicion || n['Posición']); if (p) out.neu[p] = { marca: s(n.marca), medida: s(n.medida), labrado: s(n.labrado) }; }); }
    const ext = pick('veh_extras'), dX = defs && defs.veh_extras; /* EX-0c: con la definición de la versión (colsT), por sus columnas; las versiones anteriores, como antes */
    if (ext && dX) { const GX = grillaDef(ext, dX, 'Inspector'); if (GX) { out.extN = GX; const ix = (re) => GX.cols.findIndex((c) => re.test(c.k || '') || re.test(slugG(c.l))), iX = ix(/(^|_)extra$|descripcion$/), iMa = ix(/(^|_)marca$/), iF = GX.cols.findIndex((c) => c.t === 'Foto');
      out.extManual = GX.filas.map((f) => ({ desc: s(f.celdas[iX >= 0 ? iX : 0]), marca: iMa >= 0 ? s(f.celdas[iMa]) : '', valor: f.total == null ? '' : s(f.total), foto: iF >= 0 && f.celdas[iF] && f.celdas[iF] !== true ? s(f.celdas[iF]) : '', src: 'inspector' })).filter((e) => e.desc); } }
    else if (ext) { out.extManual = ext.map((e) => ({ desc: s(e.desc || e.descripcion), marca: s(e.marca), valor: s(e.valor), foto: s(e.foto || e.fotoPaso), src: 'inspector' })).filter((e) => e.desc); }
    const ave = pick('veh_averias'), dA = defs && defs.veh_averias, GA = ave && dA ? grillaDef(ave, dA, 'Inspector') : null; /* AV-1b: con la definición de la base (SQL 135), por sus columnas; las versiones anteriores, como antes */
    if (GA) { out.aveN = GA; out.ave = averiasDef(GA); }
    else if (ave) out.ave = ave.map((a) => ({ pieza: s(a.pieza), tipo: s(a.tipo || a.tipoDano), grav: s(a.grav || a.gravedad), prof: s(a.prof || a.profundidad), sup: s(a.sup || a.superficie), desc: s(a.desc || a.descripcion), estado: a.estado || 'aceptada' })).filter((a) => a.pieza || a.tipo || a.desc); /* P-1f: una avería sin pieza va solo en la tabla */
    const vex = pick('veh_verificaciones_externas'); if (vex) { out.vex = {}; vex.forEach((v) => { const c = s(v.consulta || v.fuente || v.c); if (c) out.vex[c] = { res: s(v.res || v.resultado), at: s(v.at || v.consultada || v.fecha), obs: s(v.obs || v.observacion), forma: s(v.forma) }; }); } /* AV-3: también { consulta, resultado, fecha, forma, observacion }, la forma en que las guarda el Back-office */
    return out; }
  // EX-0c · DEC-322 · DEC-323: una sola forma de leer una fila de una grilla con su definición (colsT de la versión del informe).
  // celda(o, col): por la clave de la columna (k); si no está, por la etiqueta, su forma simple (marca, valor_total) o la clave sin prefijo, y por los nombres de antes (descripcion, desc, valor).
  const slugG = (t) => String(t == null ? '' : t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const ANTES = { extra: ['desc', 'descripcion', 'extra'], descripcion: ['desc', 'descripcion', 'implemento'], valor_unitario: ['valor', 'valor_usd'], foto: ['foto', 'fotoPaso', 'evidencia'], lo_tiene: ['lo_tiene', 'tiene'] };
  function celda(o, col) { if (!o || typeof o !== 'object' || !col) return undefined; const sl = slugG(col.l), sinPre = String(col.k || '').replace(/^[a-z]+_/, ''), keys = [col.k, col.l, sl, sinPre].concat(ANTES[sl] || []);
    for (const k of keys) { if (k && has(o, k) && o[k] != null && o[k] !== '') return o[k]; } return undefined; }
  const numG = (x) => { if (x == null || x === '') return null; if (typeof x === 'number') return isFinite(x) ? x : null; const t = String(x).trim(), n = Number(/,\d{1,2}$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '')); return isFinite(n) ? n : null; };
  // La fila como lista de celdas en el orden de las columnas (Número y Moneda como número; Foto como texto o false), con el origen después de las columnas.
  function fila(o, cols, org) { const r = (cols || []).map((c) => { const x = celda(o, c); if (x === undefined) return c.t === 'Foto' ? false : ''; return c.t === 'Número' || c.t === 'Moneda' ? (numG(x) == null ? String(x) : numG(x)) : c.t === 'Foto' ? (x === true ? true : String(x)) : String(x); });
    r.push(String((o && (o.origen || o.org)) || org || '')); return r; }
  // Las columnas Cálculo de la fila (SiriusGrilla.calcular si está en la página; si no, el producto de las columnas de la fórmula) y si la fila está libre («Lo tiene» = No).
  function calcular(cols, r) { const SG = window.SiriusGrilla, n = (cols || []).length; if (SG && SG.calcular) return SG.calcular({ cols }, r.slice(0, n), { defectos: true }).concat(r.slice(n));
    const ex = cols.findIndex((c) => c.exime), libre = ex >= 0 && String(r[ex] == null ? '' : r[ex]).trim() === 'No', out = r.slice();
    cols.forEach((c, ci) => { if (c.t !== 'Cálculo') return; if (libre) { out[ci] = 0; return; } const ks = (String(c.f || '').match(/\{(\w+)\}/g) || []).map((x) => x.slice(1, -1)); let p = ks.length ? 1 : null;
      ks.forEach((k) => { const j = cols.findIndex((x) => x.k === k); let v = j < 0 ? null : numG(r[j]); if (v == null && j >= 0 && cols[j].def !== '' && cols[j].def != null) v = numG(cols[j].def); p = p == null || v == null ? null : p * v; }); out[ci] = p == null ? '' : Math.round(p * 100) / 100; });
    return out; }
  // Grilla con su definición: { cols, filas: [{ celdas, origen, libre, motivo, total }], total } (total = suma de la primera columna Cálculo; la fila libre suma 0).
  function grillaDef(filas, def, org) { const cols = (def && (def.colsT || def.cols)) || []; if (!Array.isArray(cols) || !cols.length || typeof cols[0] !== 'object') return null;
    const iC = cols.findIndex((c) => c.t === 'Cálculo'), iE = cols.findIndex((c) => c.exime), iM = cols.findIndex((c) => /^motivo$/i.test(c.l || '') || /_motivo$/.test(c.k || ''));
    const out = (filas || []).filter((o) => o && typeof o === 'object').map((o) => { const r = calcular(cols, fila(o, cols, org)), libre = iE >= 0 && String(r[iE]).trim() === 'No'; return { celdas: r.slice(0, cols.length), origen: r[cols.length], libre, motivo: iM >= 0 ? String(r[iM] || '') : '', total: iC >= 0 && typeof r[iC] === 'number' ? r[iC] : null }; })
      .filter((x) => x.celdas.some((v, i) => cols[i].t !== 'Cálculo' && v !== '' && v !== false && v != null));
    return { cols, filas: out, total: Math.round(out.reduce((t, x) => t + (x.total || 0), 0) * 100) / 100 }; }
  // AV-1b: las averías de una grilla con la definición de la base (grillaDef) en la forma de siempre { pieza, tipo, grav, prof, sup, desc, foto, estado } más ubic (Ubicación),
  // preex (Preexistente) y estadoAv (el Estado tal cual); estado = 'descartada' si el Estado es «Descartado» (el PDF no la imprime), si no 'aceptada'.
  function averiasDef(GA) { if (!GA) return []; const s = (x) => x == null || x === false ? '' : String(x), ix = (re, reL) => GA.cols.findIndex((c) => re.test(c.k || '') || reL.test(c.l || ''));
    const I = { ubic: ix(/(^|_)ubicacion$/, /^ubicaci/i), pieza: ix(/(^|_)pieza$/, /^pieza/i), tipo: ix(/(^|_)tipo$/, /^tipo de da/i), prof: ix(/(^|_)profundidad$/, /^profundidad/i), grav: ix(/(^|_)gravedad$/, /^gravedad/i), sup: ix(/(^|_)superficie$/, /^superficie/i), preex: ix(/(^|_)preexistente$/, /^preexistente/i), est: ix(/(^|_)estado$/, /^estado$/i), obs: ix(/(^|_)observacion$/, /^observaci/i), foto: GA.cols.findIndex((c) => c.t === 'Foto') };
    const g = (f, k) => I[k] >= 0 ? s(f.celdas[I[k]]) : '';
    return GA.filas.map((f) => ({ pieza: g(f, 'pieza'), ubic: g(f, 'ubic'), tipo: g(f, 'tipo'), prof: g(f, 'prof'), grav: g(f, 'grav'), sup: g(f, 'sup'), preex: g(f, 'preex'), desc: g(f, 'obs'), foto: g(f, 'foto') === 'true' ? '' : g(f, 'foto'), origen: s(f.origen), estadoAv: g(f, 'est'), estado: /^descartad/i.test(g(f, 'est')) ? 'descartada' : 'aceptada' })).filter((a) => a.pieza || a.tipo || a.desc); }
  // Filas de una grilla en las respuestas del informe (la primera respuesta que la trae), o null.
  function filasResp(L, k) { for (const inf of L || []) { const r = (inf && inf.respuestas) || {}; if (has(r, k) && r[k] != null) { const x = r[k], v = x && typeof x === 'object' && !Array.isArray(x) ? (Array.isArray(x.valor) ? x.valor : x.filas) : x; if (Array.isArray(v)) return v; } } return null; }
  // IN-2 · DEC-354: con la conexión, en el informe de Vehículos manda la versión publicada del formulario del informe (plantilla_clave + plantilla_version).
  // plantillaVersion(T, fv) arma la plantilla del informe con la forma de siempre (secciones [id, título], campos por sección { k, l, t, req, … }) desde la versión:
  // secciones (orden y título), campos de cada sección (orden, etiqueta, tipo, opciones, catálogo, ayuda, obligatorio por modalidad, «Mostrar si», fórmula, formato,
  // mín/máx, alertas) y grillas (columnas, colsT, filas fijas, pie). La plantilla del prototipo T solo completa lo que la versión no trae para la misma clave
  // (p. ej. «ui», «fix», «sys» o la presentación); nunca etiqueta, orden, filas, columnas ni opciones. Un campo de la versión que el prototipo no tiene entra con su tipo;
  // uno que la versión no tiene no entra. Las secciones sin campos no entran. Sin versión o sin campos en ella, devuelve T tal cual. La usan el Back-office (Informe,
  // modo Completar, índice de secciones, conteos y pendientes) y sirius-salida-veh.js (vista previa, PDF y salida de vehículos).
  const PV = new WeakMap();
  const VER_SIEMPRE = ['opts', 'cols', 'rows', 'colsT', 'filas', 'foot'];
  const VER_SI = ['help', 'src', 'vis', 'min', 'max', 'lmax', 'locked', 'ui', 'alertas', 'by', 'preex', 'code', 'rules', 'catalogo', 'dependeDe', 'llenado', 'core', 'dest', 'campo'];
  const reqTxt = (r) => typeof r === 'string' ? r : ['P', 'V', 'A', 'D'].filter((m) => r && r[m]).join('');
  const copia = (x) => x == null || typeof x !== 'object' ? x : JSON.parse(JSON.stringify(x));
  function campoVersion(p, f) { const o = Object.assign({}, p || {}); if (!p) o.nuevoVersion = true; /* un campo que el prototipo no tiene (para el PDF) */ o.k = String(f.key); o.l = f.label || f.key; o.t = f.type || (p && p.t) || 'Texto';
    VER_SIEMPRE.forEach((a) => { if (f[a] != null && !(Array.isArray(f[a]) && !f[a].length && a !== 'opts' && a !== 'rows' && a !== 'cols')) o[a] = copia(f[a]); else delete o[a]; });
    if (has(f, 'req')) o.req = reqTxt(f.req);
    VER_SI.forEach((a) => { if (!has(f, a) || f[a] === undefined) return; const y = f[a]; if (y === '' && (a === 'min' || a === 'max' || a === 'lmax')) { delete o[a]; return; } o[a] = copia(y); });
    if (has(f, 'fmt')) { if (f.fmt && f.fmt !== 'Ninguno') o.fmt = f.fmt; else delete o.fmt; }
    if (has(f, 'formula')) { if (f.formula) o.f = f.formula; else if (o.t !== 'Cálculo') delete o.f; }
    return o; }
  function plantillaVersion(T, fv) { const secs = ((fv && (fv.secs || fv.secciones)) || []).filter((x) => x && x.id && Array.isArray(x.fields)); if (!T || !secs.some((x) => x.fields.some((f) => f && f.key))) return T;
    const hit = PV.get(T); if (hit && hit.fv === fv) return hit.t;
    const P = {}, tit = {}; Object.keys(T.campos || {}).forEach((sid) => (T.campos[sid] || []).forEach((fd) => { if (fd && fd.k && !P[fd.k]) P[fd.k] = fd; })); (T.secciones || []).forEach((s) => { if (Array.isArray(s)) tit[s[0]] = s[1]; });
    const campos = {}, secciones = []; let nuevos = 0;
    secs.forEach((sc) => { const L = sc.fields.filter((f) => f && f.key).map((f) => { if (!P[f.key]) nuevos++; return campoVersion(P[f.key], f); }); if (!L.length) return; campos[sc.id] = L; secciones.push([sc.id, sc.label || sc.titulo || sc.nombre || tit[sc.id] || sc.id]); });
    const t = Object.assign({}, T, { secciones, campos, deVersion: { n: fv.n, nuevos } }); PV.set(T, { fv, t }); return t; }
  // Claves de los campos de una versión (para leer sus respuestas, también las de campos que el prototipo no tiene).
  function clavesVersion(fv) { const out = []; ((fv && (fv.secs || fv.secciones)) || []).forEach((sc) => ((sc && sc.fields) || []).forEach((f) => { if (f && f.key && out.indexOf(f.key) < 0) out.push(String(f.key)); })); return out; }
  // FM-5: filas de una grilla del contexto de la vista previa o el PDF (ctx de SiriusSalidaVeh) como objetos { clave de columna: valor, origen }, para «Mostrar si … tiene filas»
  // (SiriusVis, op 'conFilas'). Con la definición de la versión (extN, aveN, grillas.<k>N) por sus columnas; si no, las filas de siempre (ext, ave). null si el contexto no la trae.
  function filasGrilla(ctx, k) { if (!ctx) return null; const G = k === 'veh_extras' ? ctx.extN : k === 'veh_averias' ? ctx.aveN : ((ctx.grillas || {})[k + 'N'] || null);
    if (G && Array.isArray(G.cols) && Array.isArray(G.filas)) return G.filas.map((f) => { const o = { origen: f.origen || '' }; G.cols.forEach((c, i) => { if (c && c.k) o[c.k] = (f.celdas || [])[i]; }); return o; });
    if (k === 'veh_extras' && Array.isArray(ctx.ext)) return ctx.ext.map((x) => Object.assign({}, x));
    if (k === 'veh_averias' && Array.isArray(ctx.ave)) return ctx.ave.filter((a) => a && a.estado !== 'descartada').map((x) => Object.assign({}, x));
    const g = (ctx.grillas || {})[k]; return Array.isArray(g) ? g : null; }
  // Valores para SiriusVis.cumple en la vista previa y el PDF: el valor del campo y, si es una grilla que no está en val, sus filas del contexto.
  function valoresVis(ctx, val) { return (k) => { const x = (val || {})[k]; return x !== undefined ? x : filasGrilla(ctx, k); }; }

  // ---------- RG-2b · DEC-240 a DEC-244: secciones que se repiten y «Se incluye» ----------
  // Una sección con rep = { tipo: 'fijo', items: [{ cod, label }], etiqueta } (una fila por ítem, en el orden de la versión) o rep = { tipo: 'libre', por, prefijo, agregar, min, max, titulo }
  // (filas que agrega quien completa; _fila = prefijo + n y n no se reutiliza). Se guarda en respuestas[<id de la sección>] = { valor: [ { _fila, _nombre, <clave>: <valor> } ], org }.
  // Los campos con noRepite van una sola vez (como cualquier campo, con su clave). Nada depende del nombre del formulario, de la sección ni de los campos.
  const sinTilde = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function repDe(sec) { const r = sec && sec.rep; return r && typeof r === 'object' && (r.tipo === 'fijo' || r.tipo === 'libre') ? r : null; }
  // Filas guardadas: { valor: [...] }, la lista sola o la lista como texto JSON. Solo objetos.
  function listaFilas(x) { let v = x && typeof x === 'object' && !Array.isArray(x) ? x.valor : x; if (typeof v === 'string' && /^\s*\[/.test(v)) { try { v = JSON.parse(v); } catch (e) { v = null; } }
    return Array.isArray(v) ? v.filter((o) => o && typeof o === 'object' && !Array.isArray(o)) : null; }
  function nDe(fila, prefijo) { const m = new RegExp('^' + escRe(prefijo || 'fila') + '(\\d+)$').exec(String(fila == null ? '' : fila)); return m ? Number(m[1]) : null; }
  const valsDe = (o) => { const v = {}; Object.keys(o || {}).forEach((k) => { if (k.charAt(0) !== '_') v[k] = o[k]; }); return v; };
  const metaDe = (o) => { const m = {}; Object.keys(o || {}).forEach((k) => { if (k.charAt(0) === '_' && k !== '_fila' && k !== '_nombre') m[k] = o[k]; }); return m; }; /* RG-4i: _areaOrigen y otras marcas de la app */
  // filasSeccion(respuestas, sección) → { tipo, filas: [{ _fila, _nombre, vals }], next } o null si la sección no se repite.
  //   Fija: todas las filas de la versión, en su orden, aunque estén vacías (lo guardado se toma por _fila). Libre: las guardadas en su orden; next = el n siguiente al mayor.
  function filasSeccion(respuestas, sec) { const rep = repDe(sec); if (!rep) return null; const L = listaFilas((respuestas || {})[sec.id]) || [];
    if (rep.tipo === 'fijo') return { tipo: 'fijo', filas: (rep.items || []).filter((it) => it && it.cod != null).map((it) => { const o = L.find((x) => String(x._fila) === String(it.cod)) || {}; return { _fila: String(it.cod), _nombre: String(it.label || it.cod), vals: valsDe(o), meta: metaDe(o) }; }), next: null };
    const pre = rep.prefijo || 'fila'; let max = 0; L.forEach((o) => { const n = nDe(o._fila, pre); if (n && n > max) max = n; }); const usadas = {};
    const filas = L.map((o) => { let f = String(o._fila == null ? '' : o._fila); if (!f || usadas[f]) { max++; f = pre + max; } usadas[f] = 1; return { _fila: f, _nombre: o._nombre != null ? String(o._nombre) : '', vals: valsDe(o), meta: metaDe(o) }; });
    return { tipo: 'libre', filas, next: max + 1 }; }
  // Plural de un nombre en español («edificación» → «edificaciones», «bodega» → «bodegas», «escenario» → «escenarios»).
  function plural(s) { const t = String(s || ''); if (/ón$/.test(t)) return t.slice(0, -2) + 'ones'; if (/[aeiouáéíóú]$/i.test(t)) return t + 's'; if (/z$/.test(t)) return t.slice(0, -1) + 'ces'; return t + 'es'; }
  const mayus = (s) => { const t = String(s || ''); return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; };
  const vacioV = (v) => v == null || (Array.isArray(v) ? !v.length : String(v).trim() === '');
  const numV = (v) => { if (v == null || typeof v === 'object') return null; const s = String(v).trim(); if (!s) return null; const C0 = W0().SIRIUS_COMPANIA; if (C0 && C0.leerNumero) return C0.leerNumero(s).n; /* RG-2q · SQL 200: punto de miles y coma decimal */ const n = Number(s.replace(/\s/g, '').replace(',', '.')); return isNaN(n) ? null : n; };
  const NUM_T = ['Número', 'Moneda', 'Porcentaje', 'Decimal', 'Entero'];
  // Título de la fila: fija, su ítem; libre, el valor del campo que la nombra (rep.titulo) o «<Por> N».
  function tituloFila(rep, fila, i) { if (!rep || rep.tipo === 'fijo') return fila._nombre || String(fila._fila);
    const k = rep.titulo, v = k && fila.vals && !vacioV(fila.vals[k]) ? String(fila.vals[k]).trim() : ''; if (v) return v; const n = nDe(fila._fila, rep.prefijo) || ((i || 0) + 1); return mayus(rep.por || 'fila') + ' ' + n; }
  // Nombre para los pendientes: «Lindero Sur», «Galpón 1».
  function nombreFila(rep, fila, i) { const t = tituloFila(rep, fila, i); return rep && rep.tipo === 'fijo' && rep.etiqueta ? rep.etiqueta + ' ' + t : t; }
  // «Mostrar si» de un campo de la fila: si la condición es de un campo de la misma fila, con el valor de la fila; si no, con el de la sección (valor(k)).
  function visibleEnFila(fd, vals, valor, claves) { if (!fd.vis || !fd.vis.k || !W0().SiriusVis) return true; const enF = (claves || []).indexOf(fd.vis.k) >= 0; return W0().SiriusVis.cumple(fd.vis, enF ? (k) => (k === fd.vis.k ? vals[k] : valor ? valor(k) : undefined) : (k) => (valor ? valor(k) : undefined)); }
  function W0() { return typeof window !== 'undefined' ? window : {}; }
  const reqEn = (fd, M) => { const r = fd.req, rs = typeof r === 'string' ? r : r && typeof r === 'object' ? ['P', 'V', 'A', 'D'].filter((m) => r[m]).join('') : ''; return !!M && rs.indexOf(M) >= 0 && ((fd.by || {})[M] !== 'No aplica'); };
  // RG-10b (v1.12): ctx.oculto(clave) = true deja el campo como no visible en la fila (no se pinta ni cuenta).
  // repVista(sec, campos, filas, ctx) → cada fila con { _fila, titulo, nombre, vals, calc, vis, req, pend: [clave], err: { clave: texto }, estado: 'completa' | 'pendiente' | 'error', llenos, total }.
  //   campos: los de la fila (forma de la plantilla: { k, l, t, req, by, vis, f, … }); ctx: { M (modalidad P/V/A/D), valor(k) de la sección, filas(k), grilla(k, col), anio() }.
  //   RG-2c: también crudo(k) (texto del campo para TABLA y PORCENTAJE_SI; la fila va primero), columna(k, col) (textos, para CONTAR_ANIOS), parametros e inspeccion(); un cálculo de texto queda como texto.
  function repVista(sec, campos, filas, ctx) { const rep = repDe(sec) || {}, X = ctx || {}, SF = W0().SiriusFormula, C = campos || [], claves = C.map((fd) => fd.k);
    return (filas || []).map((fila, i) => { const vals = Object.assign({}, fila.vals), calc = {}, vis = {}, req = {}, err = {}, pend = []; let llenos = 0, total = 0;
      const cs = C.filter((fd) => fd.t === 'Cálculo' && fd.f); for (let pasada = 0; pasada < 2; pasada++) cs.forEach((fd) => { if (!SF) return; const x = (SF.evaluarValor || SF.evaluar)(fd.f, { fila: Object.assign({}, vals, calc), valor: (k) => (X.valor ? numV(X.valor(k)) : null), filas: X.filas, grilla: X.grilla, columna: X.columna, crudo: X.crudo, parametros: X.parametros, inspeccion: X.inspeccion, anio: X.anio || (() => SF.anioActual()) }); calc[fd.k] = x == null ? '' : typeof x === 'string' ? x : String(Math.round(x * 100) / 100); });
      C.forEach((fd) => { const v = X.oculto && X.oculto(fd.k) ? false : visibleEnFila(fd, Object.assign({}, vals, calc), X.valor, claves); /* RG-10b: ctx.oculto(clave), lo que no aplica al tipo de riesgo */ vis[fd.k] = v; if (!v || fd.t === 'Cálculo') return; const r = reqEn(fd, X.M), val = vals[fd.k]; req[fd.k] = r; total++; if (!vacioV(val)) llenos++;
        if (NUM_T.indexOf(fd.t) >= 0 && !vacioV(val) && numV(val) == null) err[fd.k] = 'Escribe un número'; else if (r && vacioV(val)) pend.push(fd.k); });
      const nE = Object.keys(err).length; return { _fila: fila._fila, titulo: tituloFila(rep, fila, i), nombre: nombreFila(rep, fila, i), vals, meta: Object.assign({}, fila.meta) /* RG-4i */, calc, vis, req, pend, err, estado: nE ? 'error' : pend.length ? 'pendiente' : 'completa', llenos, total }; }); }
  // Lo que se guarda de una fila: { _fila, _nombre, <clave>: <valor> } con los cálculos de la fila.
  function filaGuardar(v) { const o = Object.assign({ _fila: v._fila, _nombre: v.titulo }, v.meta || {}); /* RG-4i: con sus marcas «_…» */ Object.keys(v.vals || {}).forEach((k) => { o[k] = v.vals[k]; }); Object.keys(v.calc || {}).forEach((k) => { o[k] = v.calc[k]; }); return o; }
  // «Copiar de <fila anterior>»: solo lo que está vacío en la fila (sin cálculos). Devuelve los valores nuevos y cuántos copió.
  function copiarVacios(destino, origen, campos) { const out = Object.assign({}, destino); let n = 0; (campos || []).forEach((fd) => { if (fd.t === 'Cálculo' || fd.ro) return; const k = fd.k; if (vacioV(out[k]) && !vacioV((origen || {})[k])) { out[k] = Array.isArray(origen[k]) ? origen[k].slice() : origen[k]; n++; } }); return { vals: out, n }; }
  // «Se incluye»: siempre; o si algún ramo del caso está en incluye.ramos; o si un campo cumple su condición («es uno de»; «incluye» en Opción múltiple). Sin regla, se incluye.
  function incluida(inc, ctx) { if (!inc || !inc.tipo || inc.tipo === 'siempre') return true; const X = ctx || {}, R0 = (X.ramos || []).map(sinTilde);
    if ((inc.ramos || []).some((r) => R0.indexOf(sinTilde(r)) >= 0)) return true;
    return (inc.campos || []).some((cd) => { if (!cd || !cd.k) return false; let v = X.valor ? X.valor(cd.k) : null; if (typeof v === 'string' && /^\s*\[/.test(v)) { try { v = JSON.parse(v); } catch (e) { /* texto */ } }
      const L = (Array.isArray(v) ? v : vacioV(v) ? [] : [v]).map((x) => String(x)), vs = (cd.vals || []).map((x) => String(x)); return L.some((x) => vs.indexOf(x) >= 0); }); }
  window.SiriusCxInforme = { version: '1.12', filasSeccion, repDe, listaFilas, repVista, filaGuardar, copiarVacios, incluida, tituloFila, nombreFila, plural, filasGrilla, valoresVis, APP_K, ORG, claves, ridDe, respuestas, lecturas, valores, spec, grillas, celda, fila, calcular, grillaDef, filasResp, averiasDef, plantillaVersion, clavesVersion, campoVersion };
})();
