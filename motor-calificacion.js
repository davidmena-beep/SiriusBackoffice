// Motor único de calificación de Ramos Generales: lo usan el Simulador de Modelos de calificación y «Probar con un caso» de Garantías y políticas.
// v2 · etapa RG-3a · SQL 201 · CX-11 · 13/12/2026: sin reglas escritas ni cálculos propios.
// RG-3f (14/12/2026): un campo sin llenar se compara como vacío ('') en «es», «no es», «es uno de» e «incluye» (también en las condiciones de campo de la severidad); un criterio
//   sin ningún dato sigue «sin dato». Cada criterio trae filas: los puntos de cada instancia (fila) del mismo cálculo, para el PDF y el informe.
//   · modelos() e historial(): SIRIUS_MODELOS_CALIFICACION de la base (CX-11) si existe; si no, SIRIUS_EJEMPLO.modelosCalificacion e historialModelos.
//   · Forma «Condición»: tabla[] con { cuando, p, prov, manual, si: { une: 'todas' | 'alguna', conds: [{ k, op, vals | v | campo }] } | null }: la primera fila que se cumple
//     da el puntaje (si = null: «En otro caso»). Operadores: es · no es · incluye alguno · tiene valor · vacío · >= · <= · > · < · = (con «campo», contra otro campo).
//     evalua 'Por fila': cada fila de la sección que se repite se evalúa sola y se combina con «combina»; 'Una vez': una sola evaluación. El valor: «Etiqueta: valor» de sus campos.
//   · completar(valores): los campos «Cálculo» que faltan se calculan con las fórmulas de la versión ligada del formulario (SiriusFormula.evaluarValor y Catálogos ›
//     Parámetros de cálculo); el informe ya los trae. Versión ligada: la del formulario «plantilla» del modelo, la vigente o, si no tiene secciones, el último Borrador con secciones.
// RG-10b · SQL 231 · DEC-421 (19/12/2026): «No aplica» por el tipo de riesgo. Con inf.version (la versión del formulario del informe; sin ella, la ligada), su perfilRiesgo
//   y el tipo respondido, un criterio cuyos campos no aplican todos (SiriusPerfilRiesgo.mapa) queda «No aplica»: sin puntos, no es «sin dato» y sale del denominador del módulo.
//   Un módulo con todos sus criterios «No aplica» sale de la calificación (noAplica, max 0) y su peso se reparte en proporción entre los demás (total = puntos / máximo de los que quedan).
//   El resultado trae noAplica { tipo, campo, nombre, criterios, modulos }.
//   · Composición y severidad por la unión de los ramos del caso (inf.ramos; inf.ramo se acepta como lista de uno). El resultado conserva su forma (crits, mods, total, banda…).
window.SIRIUS_MOTOR = {
  version: '2',
  // ---- RG-3a: fuente del modelo y del formulario ligado ----
  modelos() { const B = window.SIRIUS_MODELOS_CALIFICACION; return B && Array.isArray(B.modelos) ? B.modelos : (((window.SIRIUS_EJEMPLO || {}).modelosCalificacion) || []); },
  historial() { const B = window.SIRIUS_MODELOS_CALIFICACION; return B && Array.isArray(B.historial) ? B.historial : (((window.SIRIUS_EJEMPLO || {}).historialModelos) || []); },
  deBase() { const B = window.SIRIUS_MODELOS_CALIFICACION; return !!(B && Array.isArray(B.modelos)); },
  plantillaDe(nombre) { if (nombre) return nombre; const L = this.modelos(); return ((L.find(x => x && x.estado === 'Vigente') || L[0] || {}).plantilla) || ''; },
  versionLigada(nombre) { const W = window, n = this.plantillaDe(nombre), conSecs = (v) => !!(v && Array.isArray(v.secs) && v.secs.length), S = W.SIRIUS_FORMULARIOS;
    if (S && Array.isArray(S.formularios)) { const F = S.formularios.find(f => f && (f.name === n || f.nombreAnterior === n)); if (F) { const vs = (F.versions || []).filter(Boolean), vig = vs.filter(v => v.estado === 'Vigente').slice(-1)[0], v = conSecs(vig) ? vig : vs.filter(x => x.estado === 'Borrador' && conSecs(x)).slice(-1)[0]; if (v) return { formulario: F.name, n: v.n, estado: v.estado, secs: v.secs, perfilRiesgo: v.perfilRiesgo || null }; } }
    const V2 = W.SIRIUS_RG_V2; if (V2 && conSecs(V2) && (!n || V2.formulario === n || V2.nombreAnterior === n)) return { formulario: V2.formulario, n: V2.version, estado: V2.estado, secs: V2.secs, perfilRiesgo: V2.perfilRiesgo || null };
    return null; },
  // RG-10b: una versión concreta del formulario (la del informe): de SIRIUS_FORMULARIOS por nombre o nombreAnterior y número; si no, SIRIUS_RG_V2 con ese número.
  versionForm(nombre, n) { const W = window, S = W.SIRIUS_FORMULARIOS, nm = this.plantillaDe(nombre), num = String(n);
    if (S && Array.isArray(S.formularios)) { const F = S.formularios.find(f => f && (f.name === nm || f.nombreAnterior === nm)); const v = F && (F.versions || []).find(x => x && String(x.n) === num && Array.isArray(x.secs) && x.secs.length); if (v) return { formulario: F.name, n: v.n, estado: v.estado, secs: v.secs, perfilRiesgo: v.perfilRiesgo || null }; }
    const V2 = W.SIRIUS_RG_V2; if (V2 && String(V2.version) === num && (!nm || V2.formulario === nm || V2.nombreAnterior === nm)) return { formulario: V2.formulario, n: V2.version, estado: V2.estado, secs: V2.secs, perfilRiesgo: V2.perfilRiesgo || null };
    return null; },
  // RG-10b: lo que no aplica al tipo de riesgo del informe: { tipo, campo, nombre, campos: { clave: motivo } } o null (sin perfil, sin tipo o sin nada que no aplique).
  noAplicaDe(m, inf, v) { const PR = window.SiriusPerfilRiesgo; if (!PR || !m) return null; const VL = inf && inf.version != null && inf.version !== '' ? this.versionForm(m.plantilla, inf.version) : this.versionLigada(m.plantilla);
    if (!VL || !VL.perfilRiesgo) return null; const tipo = PR.tipoDe(VL, v || {}); if (!tipo) return null; const M = PR.mapa(VL, tipo), P0 = PR.perfil(VL); return { tipo, campo: P0 ? P0.campo : '', nombre: P0 ? P0.nombre : '', campos: M.campos }; },
  // { clave: { k, l, t, opts, sec, secLabel, rep, f, unidad } } de la versión ligada (vacío si no hay).
  camposLigados(nombre) { const VL = this.versionLigada(nombre); if (!VL) return {}; if (this._clSrc === VL.secs) return this._cl; const m = {};
    VL.secs.forEach(s => { const rep = !!(s.rep && (s.rep.tipo === 'fijo' || s.rep.tipo === 'libre')); (s.fields || []).forEach(f => { if (f && f.key) m[f.key] = { k: f.key, l: f.label || f.key, t: f.type, opts: f.type === 'Sí/No' && !(f.opts || []).length ? ['Sí', 'No'] : (f.opts || []), sec: s.id, secLabel: s.label || s.id, rep: rep && !f.noRepite, f: f.formula || '', unidad: f.unidad || '' }; }); });
    this._clSrc = VL.secs; this._cl = m; return m; },
  num(x) { if (x === undefined || x === null || x === '') return null; if (typeof x === 'number') return isFinite(x) ? x : null; if (typeof x === 'object') return null; const C = window.SIRIUS_COMPANIA; const r = C && C.leerNumero ? C.leerNumero(x).n : Number(String(x).replace(',', '.')); return r == null || isNaN(r) ? null : r; },
  ramosDe(inf) { const L = inf && Array.isArray(inf.ramos) && inf.ramos.length ? inf.ramos : inf && inf.ramo ? [inf.ramo] : []; return L.filter(Boolean); },
  fmt(n, dec) { if (n === null || n === undefined || isNaN(n)) return '—'; let s = Number(n).toFixed(dec); if (s.includes('.')) s = s.replace(/\.?0+$/, ''); return s.replace('.', ','); },
  catItem(id) { return ((window.SIRIUS_EJEMPLO || {}).catalogoSeguimientos || []).find(x => x.id === id); },
  // Modelo con el que se califica hoy: la versión vigente publicada (o el modelo tal cual si no tiene publicación).
  vigente(m) { return m && m.publicado && m.estado !== 'Vigente' ? Object.assign({}, m, m.publicado) : m; },
  arr(v) { return Array.isArray(v) ? v : v === undefined || v === null || v === '' ? [] : [v]; },
  evalCrit(c, v) { const A = (k) => this.arr(v[k]), one = (k) => { const a = A(k); return a.length ? a[0] : undefined; };
    if (c.admiteNA && c.naCuando) { const mm = c.naCuando.match(/^\s*([a-z0-9_]+)\s*=\s*(.+?)\s*$/i); if (mm && String(one(mm[1])) === mm[2]) return { na: true, valor: mm[1] + ' = ' + mm[2] }; }
    const comb = (vals, txts) => { if (!vals.length) return { raw: 0, valor: 'Sin dato' }; let raw; const how = c.combina || '';
      if (how.startsWith('Ponderado')) { const w = (((v.__w || {})[c.campos[0]]) || A('rg_con_area')).map(Number), tw = vals.reduce((a, _, i) => a + (w[i] || 1), 0); raw = vals.reduce((a, x, i) => a + x * (w[i] || 1), 0) / tw; }
      else if (how.startsWith('Peor')) raw = Math.min(...vals); else if (how.startsWith('Mejor')) raw = Math.max(...vals); else raw = vals.reduce((a, x) => a + x, 0) / vals.length;
      const t = [...new Set(txts)].filter(x => x !== '' && x != null) /* RG-3a: sin « · » colgando por una fila vacía */; return { raw, valor: t.join(' · ') + (vals.length > 1 ? ' (' + vals.length + ' instancias · ' + (how || 'promedio').toLowerCase() + ')' : '') }; };
    if (c.forma === 'Condición') return this.evalCondicion(c, v, comb); /* RG-3a: la regla es dato del modelo */
    const k = c.campos[0], vals = A(k);
    if (c.forma.startsWith('Mejor')) { const hits = c.tabla.filter(r => vals.includes(r.cuando)); if (!hits.length) { const z = c.tabla.find(r => /^sin/i.test(r.cuando)); return { raw: z ? z.p : 0, valor: vals.length ? vals.join(', ') : 'Sin red' }; } return { raw: Math.max(...hits.map(r => r.p || 0)), valor: vals.join(', ') + (vals.length > 1 ? ' (mejor opción)' : '') }; }
    if (!vals.length) return { raw: 0, valor: 'Sin dato', falta: true };
    const ps = [], txts = [], nivs = []; vals.forEach(x => { const r = c.tabla.find(rr => rr.cuando === x); nivs.push(r && r.nivel || ''); if (r && r.manual) { const mp = ((v.__manual || {})[c.id]); ps.push(mp !== undefined ? mp : 0); txts.push(x + ' (puntaje manual)'); } else { ps.push(r ? r.p || 0 : 0); txts.push(x); } });
    const out = comb(ps, txts), un = [...new Set(nivs)]; if (un.length === 1 && un[0]) out.nivel = un[0]; out.filas = ps.slice() /* RG-3f: puntos de cada instancia (fila), en el orden de los valores */; return out; },

  // RG-3a: «Condición» con tabla[].si. Devuelve { raw, valor } (con 'Por fila', la combinación de las filas, como los demás criterios repetibles).
  /* RG-3f: en «es», «no es», «es uno de» e «incluye», un campo sin llenar (undefined, null o '') se compara como vacío (''): «no es ['Sin subsuelos', '']» no se cumple con el campo vacío */
  OPS_VACIO: ['es', 'no es', 'es uno de', 'no es uno de', 'incluye', 'incluye alguno', 'en', 'no_en'],
  condCumple(cd, vals, otro) { const xs0 = vals.filter(x => x !== undefined && x !== null && x !== '').map(x => typeof x === 'object' ? x : String(x)), xs = !xs0.length && this.OPS_VACIO.includes(cd.op) ? [''] : xs0, L = (Array.isArray(cd.vals) ? cd.vals : cd.v != null && cd.v !== '' ? [cd.v] : []).map(String);
    switch (cd.op) { case 'es': case 'es uno de': case 'en': case 'incluye': case 'incluye alguno': return xs.some(x => L.includes(x)); case 'no es': case 'no es uno de': case 'no_en': return !xs.some(x => L.includes(x)); case 'tiene valor': return xs0.length > 0; case 'vacío': return !xs0.length;
      default: { const a = this.num(xs0[0]), b = cd.campo ? this.num((otro || [])[0]) : this.num(cd.v); if (a == null || b == null) return false;
        return cd.op === '>=' ? a >= b - 1e-9 : cd.op === '<=' ? a <= b + 1e-9 : cd.op === '>' ? a > b + 1e-9 : cd.op === '<' ? a < b - 1e-9 : cd.op === '=' ? Math.abs(a - b) < 1e-9 : false; } } },
  reglaCumple(t, valsDe) { if (!t || !t.si) return true; const cs = t.si.conds || []; if (!cs.length) return true; const ok = (cd) => this.condCumple(cd, valsDe(cd.k), cd.campo ? valsDe(cd.campo) : null); return t.si.une === 'alguna' ? cs.some(ok) : cs.every(ok); },
  evalCondicion(c, v, comb) { const CL = this.camposLigados(), lab = (k) => (CL[k] && CL[k].l) || this.campoInfo(k).l || k, ks = c.campos || [];
    const esRep = (k) => (CL[k] ? !!CL[k].rep : this.arr(v[k]).length > 1), porFila = c.evalua === 'Por fila', krep = porFila ? ks.filter(esRep) : [];
    const n = krep.length ? Math.max(1, ...krep.map(k => this.arr(v[k]).length)) : 1;
    const valsDe = (i) => (k) => { const a = this.arr(v[k]); if (krep.includes(k)) { const x = a[i]; return x === undefined || x === null || x === '' ? [] : this.arr(x); } return a; };
    const txtDe = (vd) => ks.map(k => { const xs = vd(k).filter(x => x !== undefined && x !== null && x !== '' && typeof x !== 'object').map(x => typeof x === 'number' ? this.numTxt(x) : String(x)); return lab(k) + ': ' + (xs.join(', ') || '—'); }).join(' · ');
    const una = (i) => { const vd = valsDe(i), r = (c.tabla || []).find(t => this.reglaCumple(t, vd)), txt = txtDe(vd); if (!r) return { p: 0, txt };
      if (r.manual) { const mp = (v.__manual || {})[c.id]; return { p: mp !== undefined ? mp : 0, txt: txt + ' (puntaje manual)' }; } return { p: r.p || 0, txt, nivel: r.nivel || '' }; };
    if (!krep.length || n <= 1) { const r = una(0), out = { raw: r.p, valor: r.txt }; if (r.nivel) out.nivel = r.nivel; if (krep.length) out.filas = [r.p]; /* RG-3f */ return out; }
    const rs = Array.from({ length: n }, (_, i) => una(i)), out = comb(rs.map(r => r.p), rs.map(r => r.txt)); out.filas = rs.map(r => r.p); /* RG-3f: puntos de cada fila */ return out; },
  // RG-3a: los campos «Cálculo» que faltan, con las fórmulas de la versión ligada (sin reglas propias). Las secciones que se repiten van como listas (una por fila).
  completar(v0, nombre) { const o = Object.assign({}, v0 || {}), VL = this.versionLigada(nombre), SF = window.SiriusFormula; if (!VL || !SF || !SF.evaluarValor) return o;
    const secDe = {}, repSec = {}; VL.secs.forEach(s => { const rep = !!(s.rep && (s.rep.tipo === 'fijo' || s.rep.tipo === 'libre')); repSec[s.id] = rep ? (s.fields || []).filter(f => f && !f.noRepite).map(f => f.key) : null; (s.fields || []).forEach(f => { if (f && f.key) secDe[f.key] = { s, f, rep: rep && !f.noRepite }; }); });
    const filasN = (sid) => Math.max(0, ...(repSec[sid] || []).map(k => this.arr(o[k]).length)), one = (k) => { const a = this.arr(o[k]); return a.length ? a[0] : undefined; };
    const sl = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    const colGrid = (k, col) => this.arr(o[k]).filter(r => r && typeof r === 'object').map(r => { if (Object.prototype.hasOwnProperty.call(r, col)) return r[col]; const kk = Object.keys(r).find(x => sl(x) === sl(col) || sl(x).split('_')[0] === sl(col)); return kk ? r[kk] : undefined; });
    const txt = (x) => (x === undefined || x === null || typeof x === 'object' ? '' : String(x));
    const ctx0 = { anio: () => this.anioActual(), parametros: () => (((window.SIRIUS_CATALOGOS_MAESTROS || {}).parametrosCalculo) || null), inspeccion: () => (o.__inspeccion || null),
      valor: (k) => this.num(one(k)), crudo: (k) => txt(one(k)),
      grilla: (k, col) => (repSec[k] ? this.arr(o[col]).map(x => this.num(x)) : colGrid(k, col).map(x => this.num(x))), columna: (k, col) => (repSec[k] ? this.arr(o[col]).map(txt) : colGrid(k, col).map(txt)),
      filas: (k) => (repSec[k] ? Array.from({ length: filasN(k) }, () => ({})) : this.arr(o[k])) };
    for (let pasada = 0; pasada < 2; pasada++) Object.keys(secDe).forEach(k => { const d = secDe[k]; if (d.f.type !== 'Cálculo' || !String(d.f.formula || '').trim() || (v0 && v0[k] !== undefined)) return;
      if (d.rep) { const n = filasN(d.s.id); if (!n) return; const out = []; for (let i = 0; i < n; i++) { const fila = {}; repSec[d.s.id].forEach(q => { if (q === k) return; const a = this.arr(o[q]); if (a[i] !== undefined && a[i] !== null) fila[q] = a[i]; }); const x = SF.evaluarValor(d.f.formula, Object.assign({}, ctx0, { fila })); out.push(x == null ? null : x); }
        if (out.some(x => x != null)) o[k] = out; else delete o[k]; return; }
      const x = SF.evaluarValor(d.f.formula, ctx0); if (x == null) delete o[k]; else o[k] = x; });
    return o; },
  // ---- Políticas de suscripción (Envío 3C). Mismo cálculo en el Simulador de Modelos y en «Probar con un caso».
  anioActual() { const E = window.SIRIUS_EJEMPLO || {}; return (E.ahora ? E.ahora() : new Date()).getFullYear(); },
  hoyISO() { const E = window.SIRIUS_EJEMPLO || {}, d = E.ahora ? E.ahora() : new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
  /* RG-3a: sin derivados(): los valores calculados llegan del informe o de completar() (fórmulas del formulario ligado y Parámetros de cálculo) */
  campoInfo(k) { if (!this._ci || this._ciSrc !== (window.SIRIUS_EJEMPLO || {}).modulos) { const E = window.SIRIUS_EJEMPLO || {}, m = {}; (E.modulos || []).forEach(mo => (mo.estructura || []).forEach(sc => (sc.campos || []).forEach(c => { if (c.k && !m[c.k]) m[c.k] = { l: c.l, unidad: c.unidad || '', t: c.t, opts: c.opts || [], vis: c.vis || null }; }))); this._ci = m; this._ciSrc = E.modulos; }
    return this._ci[k] || { l: k, unidad: '', t: 'Texto', opts: [], vis: null }; },
  // Campo oculto por una condición falsa (vis): el campo que lo controla tiene valor y no cumple la condición.
  campoOculto(k, v) { const f = this.campoInfo(k); if (!f.vis) return false; if (f.vis.op === 'conFilas') return !window.SiriusVis.cumple(f.vis, { [f.vis.k]: v[f.vis.k] }); /* FM-5: «la grilla tiene filas»; sin filas, oculto */ const x = this.arr(v[f.vis.k]); if (!x.length) return false; return !window.SiriusVis.cumple(f.vis, { [f.vis.k]: x }); }, /* T-2c · DEC-328: SiriusVis (texto o lista); sin valor no se oculta, como antes */
  // Criterio cuyos campos están todos ocultos: toma el nivel «No tiene» (o «Sin…») de su tabla, o 0 si el modelo no lo define. No cuenta como sin dato.
  ocultoCrit(c, v) { if (c.forma === 'Condición' || !(c.campos || []).length || !c.campos.every(k => this.campoOculto(k, v))) return null; const t = (c.tabla || []).find(r => /^(no tiene|sin\b|ning)/i.test(r.cuando)); return { raw: t ? t.p || 0 : 0, nivel: t ? t.cuando : '', valor: 'Oculto por condición · ' + (t ? 'nivel «' + t.cuando + '»' : 'el modelo no define «No tiene»: 0 pts') }; },
  /* RG-3a: un ramo de la lista aplica si alguno de los ramos del caso está en ella (lista vacía: aplica a todos) */ aplicaRamos(lista, ramos) { return !lista || !lista.length || ramos.some(r => lista.includes(r)); },
  polEstado(p) { const h = this.hoyISO(); if (!p.activa) return 'Inactiva'; if (p.desde && p.desde > h) return 'Programada'; if (p.hasta && p.hasta < h) return 'Vencida'; return 'Vigente'; },
  CONS: { alerta: 'Mostrar alerta', nivel2: 'Requerir evaluación de suscripción', noAsegurable: 'Sugerir No asegurable salvo excepción' },
  numTxt(n) { const s = String(Math.round(n * 100) / 100).split('.'); return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (s[1] ? ',' + s[1] : ''); },
  // Una condición: { ok, sinDato, txt } con el valor del informe.
  polCond(c, v) { const E = window.SIRIUS_EJEMPLO || {}, f = this.campoInfo(c.k), vals = this.arr(v[c.k]).filter(x => x !== null && x !== undefined && x !== '') /* RG-3a: una fila sin dato (p. ej. sin año, sin edad) no cuenta */, u = f.unidad ? ' ' + f.unidad : '';
    if (!vals.length) return { ok: false, sinDato: true, txt: f.l + ': sin dato' };
    if (c.op === 'catalogo') { const cat = ((E.catalogos || {})[c.cat] || []), CZ = window.SIRIUS_CIIU, cd = (x) => CZ ? CZ.codeOf(x) : String(x), cls = (x) => cd(x).split('.')[0];
      // Una política que lista una clase aplica a la clase y a todas sus subclases; una que lista una subclase aplica solo a esa subclase.
      const hit = vals.find(x => { const k = cd(x); return k && cat.some(z => z.codigo.indexOf('.') < 0 ? (k === z.codigo || k.indexOf(z.codigo + '.') === 0) : k === z.codigo); });
      const pre = !hit ? vals.map(x => cd(x)).find(k => k && k.indexOf('.') < 0 && cat.some(z => z.codigo.indexOf(k + '.') === 0)) : null;
      if (pre) return { ok: false, sinDato: true, precisa: pre, faltaTxt: 'precisa la subclase de ' + pre, txt: f.l + ': ' + vals.join(', ') + ' · precisa la subclase de ' + pre };
      return { ok: !!hit, txt: f.l + ': ' + vals.join(', ') + (hit ? ' (en el catálogo)' : '') }; }
    if (c.op === 'es') { const ok = vals.some(x => (c.vals || []).includes(String(x))); return { ok, txt: f.l + ': ' + vals.join(', ') }; }
    const nums = vals.map(Number).filter(x => !isNaN(x)), ok = nums.some(x => c.op === 'menor' ? x < c.a : c.op === 'mayor' ? x > c.a : x === c.a);
    return { ok, txt: f.l + ': ' + nums.map(x => this.numTxt(x)).join(', ') + u }; },
  // Evalúa las políticas vigentes para un informe { ramo, giro, valores }. Devuelve las que se activan y el detalle de todas.
  politicas(inf, lista) { const E = window.SIRIUS_EJEMPLO || {}, v = this.completar(inf.valores || {}), ramosC = this.ramosDe(inf), out = { hits: [], todas: [], nivel2: false, alerta: false, noAsegurable: false };
    (lista || E.politicasSuscripcion || []).forEach(p => { const est = this.polEstado(p); if (est !== 'Vigente') { out.todas.push({ p, ok: false, motivo: est }); return; }
      if (!this.aplicaRamos(p.ramos, ramosC)) { out.todas.push({ p, ok: false, motivo: 'No aplica al ramo' }); return; }
      if (p.giros && p.giros.length && !p.giros.includes(inf.giro)) { out.todas.push({ p, ok: false, motivo: 'No aplica al giro' }); return; }
      const gs = (p.grupos || []).map(g => { const rs = (g.conds || []).map(c => this.polCond(c, v)); return { ok: rs.length > 0 && rs.every(r => r.ok), rs }; });
      const ok = p.join === 'y' ? gs.length > 0 && gs.every(g => g.ok) : gs.some(g => g.ok), hitG = gs.find(g => g.ok), all = [].concat(...gs.map(g => g.rs)), sd = all.filter(r => r.sinDato);
      const detalle = ok ? hitG.rs.map(r => r.txt).join(' · ') : (sd.length && sd.length === all.length ? 'Sin dato: ' + [...new Set(sd.map(r => r.txt.replace(/: sin dato$/, '')))].join(', ') : [...new Set(all.map(r => r.txt))].join(' · '));
      // Dato faltante: si ningún grupo se cumple y en alguno las condiciones con dato se cumplen pero falta otro dato, la política no se pudo evaluar (nunca se da por cumplida ni por descartada).
      const faltan = ok ? [] : [...new Set([].concat(...gs.filter(g => g.rs.some(r => r.sinDato) && g.rs.every(r => r.ok || r.sinDato)).map(g => g.rs.filter(r => r.sinDato).map(r => r.faltaTxt || r.txt.replace(/: sin dato$/, '')))))];
      const just = !!(inf.justificaciones && String(inf.justificaciones[p.id] || '').trim()), sinEval = faltan.length > 0;
      const pcl = sinEval ? [...new Set(all.filter(r => r.precisa).map(r => r.precisa))] : [], soloPre = sinEval && pcl.length > 0 && faltan.every(x => /^precisa la subclase/.test(x));
      const rec = { p, ok, sinEval, precisa: soloPre ? pcl[0] : '', justificada: sinEval && just, faltan, detalle: soloPre ? 'No se pudo evaluar · precisa la subclase de ' + pcl.join(', ') : sinEval ? 'Falta: ' + faltan.join(', ') : detalle, msg: soloPre ? 'No se pudo evaluar ' + p.codigo + ' ' + p.nombre + ' · precisa la subclase de ' + pcl.join(', ') : sinEval ? 'No se pudo evaluar ' + p.codigo + ' ' + p.nombre + ': falta ' + faltan.join(', ').toLowerCase() : '', consecuencias: (p.consecuencias || []).map(k => this.CONS[k]).filter(Boolean) }; out.todas.push(rec);
      if (sinEval) (out.sinEval = out.sinEval || []).push(rec);
      if (ok) { out.hits.push(rec); if ((p.consecuencias || []).includes('nivel2')) out.nivel2 = true; if ((p.consecuencias || []).includes('alerta')) out.alerta = true; if ((p.consecuencias || []).includes('noAsegurable')) out.noAsegurable = true; } });
    out.excepciones = [...new Set(out.hits.filter(h => (h.p.consecuencias || []).includes('noAsegurable')).map(h => h.p.excepcion).filter(x => x && x !== 'No admite'))];
    out.sinEval = out.sinEval || []; out.pendientes = out.sinEval.filter(r => !r.justificada);
    // Mientras haya políticas sin evaluar y sin justificación del calificador, el caso no puede calificarse.
    out.bloquea = out.pendientes.length > 0;
    out.sinExcepcion = out.hits.some(h => (h.p.consecuencias || []).includes('noAsegurable') && h.p.excepcion === 'No admite');
    return out; },
  sugPol(P) { if (!P || !P.noAsegurable) return ''; return P.sinExcepcion ? 'No asegurable (la política no admite excepción)' : 'No asegurable salvo excepción' + (P.excepciones.length ? ' (' + P.excepciones.join(' o ') + ')' : ''); },
  // Vista previa (opt.preview): excluye los criterios sin dato (ningún campo con valor final) y los módulos sin criterios con dato; no cambia la calificación ni guarda nada.
  calc(m, inf, opt) { const PV = !!(opt && opt.preview), FIN = !PV && !!(opt && opt.final) /* RG-3s: modo final: un criterio sin dato cuenta 0 y su módulo no se normaliza */, E = m.escala, rg = E.max - E.min, B = m.bandas.slice().sort((a, b) => b.desde - a.desde), CR = m.criterios || [], v = this.completar(inf.valores || {}, m.plantilla), ramosC = this.ramosDe(inf);
    const modPts = (id) => { const x = m.modulos.find(y => y.id === id); return x ? x.peso / 100 * rg : 0; };
    /* RG-3a: la unión de los módulos de los ramos del caso, en el orden del modelo */ const compsC = (m.composicion || []).filter(c => ramosC.includes(c.ramo)), modsC = (m.modulos || []).map(x => x.id).filter(id => compsC.some(c => (c.mods || []).includes(id)));
    const comp = compsC.length ? { ramo: compsC.map(c => c.ramo).join(' + '), ramos: compsC.map(c => c.ramo), mods: modsC } : null;
    const bandOf = (score) => B.find(b => score >= b.desde - 1e-9) || B[B.length - 1] || null;
    const niv = m.niveles.slice().sort((a, b) => b.desde - a.desde), nivOf = (p) => niv.find(n => p >= n.desde - 1e-9) || niv[niv.length - 1];
    if (!comp) return { sinModelo: true };
    const NA = this.noAplicaDe(m, inf, v), naC = (c) => !!(NA && (c.campos || []).length && c.campos.every(k => NA.campos[k])) /* RG-10b: todos sus campos no aplican al tipo de riesgo */;
    const crits = [], mods = comp.mods.map(id => { const x = m.modulos.find(y => y.id === id), cs = CR.filter(c => c.mod === id); let pts = 0, max = 0;
      cs.forEach(c => { if (naC(c)) { crits.push({ c, na: true, noAplica: true, valor: 'No aplica a ' + NA.tipo, mod: id }); return; } const mp = c.pct / 100 * modPts(id), oc = this.ocultoCrit(c, v), r = oc || this.evalCrit(c, v); if (r.na) { crits.push({ c, na: true, valor: r.valor, mod: id }); return; } const sinD = !oc && (c.campos || []).every(k => !this.arr(v[k]).length); if (PV && sinD) { crits.push({ c, sinDato: true, pts: 0, max: mp, valor: 'Sin dato', mod: id }); return; } if (FIN && sinD) { max += mp; crits.push({ c, sinDato: true, pts: 0, max: mp, pct: 0, valor: 'Sin dato', mod: id }); return; } const p = c.ref ? r.raw / c.ref * mp : 0; pts += p; max += mp; crits.push({ c, pts: p, max: mp, pct: c.ref ? r.raw / c.ref * 100 : 0, valor: r.valor, falta: r.falta, mod: id, nivelFijo: r.nivel || '', oculto: !!oc, filas: Array.isArray(r.filas) ? r.filas.map(x => (c.ref ? (Number(x) || 0) / c.ref * mp : 0)) : null /* RG-3f: el mismo cálculo, por fila */ }); });
      const fuera = cs.length > 0 && cs.every(c => naC(c)) /* RG-10b: módulo sin criterios que apliquen: sale y su peso se reparte */, full = modPts(id), score = max > 0 ? pts / max * full : 0, pct = max > 0 ? pts / max * 100 : 0; if (fuera) return { id, nombre: x ? x.nombre : id, pts: 0, max: 0, full, sinDato: false, noAplica: true, nSinDato: 0, pct: 0, renorm: false, band: null };
      return { id, nombre: x ? x.nombre : id, pts: score, max: PV && !(max > 0) ? 0 : full, full, sinDato: PV && !(max > 0), nSinDato: crits.filter(k => k.mod === id && k.sinDato).length, pct, renorm: Math.abs(max - full) > 1e-9, band: bandOf(E.min + pct / 100 * rg) }; });
    const raw = mods.reduce((a, x) => a + x.pts, 0), rawMax = mods.reduce((a, x) => a + x.max, 0), total = rawMax > 0 ? E.min + raw / rawMax * rg : E.min, band = bandOf(total);
    const naInfo = NA ? { tipo: NA.tipo, campo: NA.campo, nombre: NA.nombre, criterios: crits.filter(k => k.noAplica).map(k => k.c.id), modulos: mods.filter(x => x.noAplica).map(x => x.id), pesoRepartido: mods.filter(x => x.noAplica).reduce((a, x) => a + x.full, 0) } : null; /* RG-10b */
    const critMods = mods.filter(x => !x.sinDato && !x.noAplica && x.pct < 40) /* RG-3b: un módulo sin dato (provisional) no es crítico */, fired = [], notFired = []; let final = band, nivel2 = false, garantias = [], garItems = [];
    const cmp = (a, op, b) => op === '<' ? a < b - 1e-9 : op === '<=' ? a <= b + 1e-9 : op === '>' ? a > b + 1e-9 : op === '>=' ? a >= b - 1e-9 : Math.abs(a - b) < 1e-6;
    (m.severidad || []).forEach(r => { if (r.tipo === 'exclusion' || !r.activa) return; if (!this.aplicaRamos(r.ramos, ramosC)) { notFired.push(r.nombre + ' (no aplica al ramo)'); return; } if (r.giros.length && !r.giros.includes(inf.giro)) { notFired.push(r.nombre + ' (no aplica al giro)'); return; }
      const det = [], res = r.conds.map(c => { if (c.t === 'modulo') { const hit = mods.filter(x => !x.sinDato && !x.noAplica && (c.mod === '*' || x.id === c.mod) && cmp(x.pct, c.op, c.v)); hit.forEach(x => det.push(x.id + ' en ' + this.fmt(x.pct, 1) + ' %')); return hit.length > 0; }
        if (c.t === 'criterio') { const x = crits.find(y => y.c.id === c.crit && !y.na); if (!x) return false; const ok = cmp(x.pts, c.op, c.v); if (ok) det.push(c.crit + ' = ' + this.fmt(x.pts, 1) + ' pts'); return ok; }
        if (c.t === 'campo') { const vals0 = this.arr(v[c.k]).filter(z => z !== undefined && z !== null && z !== '').map(String), vals = vals0.length ? vals0 : [''] /* RG-3f: sin llenar = vacío */, hit = vals.some(z => (c.vals || []).includes(z)), ok = c.op === 'no_en' ? !hit : hit; if (ok) det.push(c.k + ' = ' + (vals0.join(', ') || 'sin dato')); return ok; }
        if (c.t === 'banda') { const bi = B.findIndex(b => b.id === c.b), ti = B.indexOf(band), ok = c.op === 'peor' ? ti >= bi : ti === bi; if (ok) det.push('banda ' + (band ? band.etiqueta : '')); return ok; }
        if (c.t === 'ncrit') { const ok = cmp(critMods.length, c.op, c.v); if (ok) det.push(critMods.length + ' módulos críticos'); return ok; } return false; });
      const on = r.join === 'y' ? res.every(Boolean) : res.some(Boolean); if (!on) { notFired.push(r.nombre); return; }
      const e = r.efectos, efs = [];
      if (e.garantia) { const T = (id) => (this.catItem(id) || {}).titulo || id;
        if (e.porModulo) critMods.forEach(x => { const it = e.porModulo[x.id]; if (it) { garantias.push(T(it)); garItems.push({ id: it, regla: r.nombre, reglaId: r.id, modulo: x.id, pct: x.pct }); efs.push('Exige «' + T(it) + '» por ' + x.id); } else efs.push(x.id + ': sin ítem, solo alerta'); });
        else (e.items || []).forEach(id => { garantias.push(T(id)); garItems.push({ id, regla: r.nombre, reglaId: r.id }); efs.push('Exige «' + T(id) + '»'); }); }
      if (e.tope) { const tb = B.find(b => b.id === e.banda); if (tb && final && B.indexOf(final) < B.indexOf(tb)) { final = tb; efs.push('Tope ' + tb.etiqueta + ': baja el resultado'); } else if (tb) efs.push('Tope ' + tb.etiqueta + ': sin cambio'); }
      if (e.nivel2) { nivel2 = true; efs.push('Requiere evaluación de suscripción (nivel 2)'); } if (e.alerta) efs.push('Alerta al calificador');
      fired.push({ r, detalle: det.join(' · '), efectos: efs.join(' · ') }); });
    const exR = (m.severidad || []).find(r => r.tipo === 'exclusion'), pol = exR && exR.activa ? this.politicas(Object.assign({}, inf, { valores: v })) : { hits: [], todas: [], excepciones: [], sinEval: [], pendientes: [], bloquea: false };
    if (exR && exR.activa) { if (pol.hits.length) { if (pol.nivel2) nivel2 = true; fired.push({ r: exR, politica: true, detalle: pol.hits.map(h => h.p.codigo + ' ' + h.p.nombre).join(' · '), efectos: [pol.nivel2 ? 'Requiere evaluación de suscripción (nivel 2)' : '', pol.alerta ? 'Alerta al calificador' : '', this.sugPol(pol) ? 'Sugiere ' + this.sugPol(pol).charAt(0).toLowerCase() + this.sugPol(pol).slice(1) : ''].filter(Boolean).join(' · '), msg: pol.hits.map(h => h.p.texto).join(' ') }); } else notFired.push(exR.nombre + ' (ninguna política se activa)'); }
    return { noAplica: naInfo, comp, mods, crits, raw, rawMax, total, band, final, provisional: PV, modo: PV ? 'provisional' : FIN ? 'final' : '', sinDato: crits.filter(k => k.sinDato).length, fired, notFired, nivel2, garantias, garItems, critMods, nivOf, pol, polSug: this.sugPol(pol), polNivel2: !!pol.nivel2, polBloquea: !!pol.bloquea }; }
};
