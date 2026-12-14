// SIRIUS · Motor de fórmulas de los campos «Cálculo» (etapa EQ-2 · DEC-314 · 28/11/2026; v1.1 · FO-1 · DEC-333: EDAD y ctx.crudo;
//   v1.2 · RG-2b · DEC-242 · 13/12/2026: CONTAR({sección}) con ctx.filas(clave) y el cálculo por fila con ctx.fila;
//   RG-2a · 13/12/2026: errores(texto, tipoDe, rep) marca {campo que se repite} fuera de su sección: rep = { de(clave) → id de la sección que se repite o null, seccion: id de la sección de la fórmula };
//   v1.3 · RG-2c · SQL 197 · 13/12/2026: texto entre comillas como argumento, REDONDEAR_ARRIBA, REDONDEAR, PARAMETRO, TABLA, MAX/MIN por sección o columna, CONTAR_ANIOS, PORCENTAJE_SI,
//   evaluarValor (número o texto), errores(texto, tipoDe, rep, parametros) con la cantidad de argumentos y las tablas, columnas y parámetros de Catálogos › Parámetros de cálculo, y referencias(texto);
//   RG-2q · SQL 200: el valor de la fila y de las columnas con SIRIUS_COMPANIA.leerNumero —punto de miles, coma decimal—).
// RG-2c: los parámetros y las tablas salen de ctx.parametros (objeto o función) o, si no, de SIRIUS_CATALOGOS_MAESTROS.parametrosCalculo = { parametros: [{ clave, valor, … }],
//   tablas: [{ clave, columnas: [{ clave, nombre, tipo: 'Número' | 'Texto' }], filas: [{ clave, <columna>: valor }], origen?: { configuracion, lista, clave } }], coincidencia }.
//   TABLA("tabla", {campo}, "columna"): la fila cuya clave es igual al valor del campo tal como está (ctx.crudo; en una fila, primero la fila) o el valor empieza por la clave seguida de
//   un separador de coincidencia.separadores (espacio, «·» o «-»), sin distinguir mayúsculas ni tildes; con origen, las filas son window[configuracion][lista] y la clave, su campo origen.clave.
//   Columna «Número» → número; «Texto» → texto (solo vale como resultado si toda la fórmula es esa TABLA: evaluarValor). Sin fila: vacío. Una operación con texto da vacío.
//   CONTAR_ANIOS({grilla}.columna, n): filas con fecha (parseFecha) dentro de los n años anteriores a la inspección (ctx.inspeccion o hoy); lee las fechas con ctx.columna(clave, columna) (texto).
//   PORCENTAJE_SI({campo}, …): Sí ÷ (Sí + No) × 100; vacíos y «No aplica» no cuentan; sin respuestas, vacío.
// RG-2b: en una sección que se repite, ctx.fila = { clave: valor } de la fila: {campo} lee primero la fila (texto vacío = vacío) y después ctx.valor.
//   CONTAR({sección}) = cuántas filas tiene (ctx.filas(clave) → lista; sin filas, 0) y SUMA({sección}.campo) suma esa columna con ctx.grilla, como en las grillas.
// Lee la fórmula tal como la guarda Formularios: {campo}, + − × ÷ / * -, paréntesis, MAX(a, b, …), MIN(a, b, …), AÑO(HOY()),
// SUMA({grilla}.columna), DEPRECIACION_EQUIPO(año de puesta en servicio, año de fabricación, horómetro) y EDAD(fecha de nacimiento [, fecha de referencia]).
// window.SiriusFormula.evaluar(texto, ctx) → número o null. ctx: { valor(clave) → número|null, grilla(clave, columna) → [números], anio() → año actual,
//   crudo(clave) → texto de la fecha tal como está en el informe (lo usa EDAD; sin crudo, EDAD da vacío), inspeccion() → fecha de la inspección del informe (opcional), hoy() → { y, m, d } (opcional) }.
// EDAD: años cumplidos a la fecha de referencia (entero; si aún no cumple años ese año, uno menos). Acepta 'AAAA-MM-DD', 'DD/MM/AAAA' (o DD/MM/AA) y fecha con hora.
//   Sin la segunda fecha (o vacía): la fecha de la inspección del informe (ctx.inspeccion() o el crudo de veh_fecha_hora_inspeccion / em_fecha_hora_inspeccion); si no hay, hoy.
//   Nacimiento vacío o inválido, o posterior a la referencia: vacío (null). Validación en Formularios: SiriusFormula.errores(texto, tipoDe).
// Un dato vacío deja vacío el resultado (null), salvo SUMA (suma lo que haya; sin filas es 0) y el horómetro de DEPRECIACION_EQUIPO (vacío = 0).
// Una fórmula que no se puede leer (texto descriptivo) devuelve null y se informa con SiriusFormula.valida(texto).
// DEPRECIACION_EQUIPO: años = año actual − (año de puesta en servicio o, si falta, año de fabricación); devuelve el porcentaje total de
// SiriusEquipos.depreciacion (tabla de SIRIUS_EQUIPOS.valores.depreciacion, con el ajuste por horas y el piso). Sin ningún año: null.
(function () {
  'use strict';
  if (window.SiriusFormula) return;
  const CIERRE = { '"': '"', "'": "'", '“': '”', '‘': '’' }, ALIAS = { CONTAR_ANOS: 'CONTAR_ANIOS' }; /* RG-2c: CONTAR_AÑOS se lee como CONTAR_ANIOS */
  const TXT_FUERA = 'El texto entre comillas solo va dentro de una función';
  const OPS = { '+': '+', '-': '-', '−': '-', '–': '-', '*': '*', '×': '*', 'x': null, '/': '/', '÷': '/' };
  function tokens(s) { const out = [], t = String(s || ''); let i = 0;
    while (i < t.length) { const ch = t[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '{') { const j = t.indexOf('}', i); if (j < 0) throw new Error('llave sin cerrar'); const k = t.slice(i + 1, j).trim(); i = j + 1; let col = null;
        if (t[i] === '.') { const m = /^\.([A-Za-zÁÉÍÓÚÑáéíóúñ0-9_ ()]+?)(?=[\s)+\-−–*×/÷,]|$)/.exec(t.slice(i)); if (m) { col = m[1].trim(); i += m[0].length; } }
        out.push({ t: 'campo', k, col }); continue; }
      if (/[0-9]/.test(ch)) { const m = /^[0-9]+(?:[.,][0-9]+)?/.exec(t.slice(i)); out.push({ t: 'num', v: Number(m[0].replace(',', '.')) }); i += m[0].length; continue; }
      if (OPS[ch]) { out.push({ t: 'op', v: OPS[ch] }); i++; continue; }
      if (ch === '(' || ch === ')' || ch === ',') { out.push({ t: ch }); i++; continue; }
      if (CIERRE[ch]) { const j = t.indexOf(CIERRE[ch], i + 1); if (j < 0) throw new Error('comillas sin cerrar'); out.push({ t: 'txt', v: t.slice(i + 1, j) }); i = j + 1; continue; } /* RG-2c */
      const m = /^[A-Za-zÁÉÍÓÚÑáéíóúñ_]+/.exec(t.slice(i)); if (m) { const f = m[0].toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); out.push({ t: 'fn', v: ALIAS[f] || f }); i += m[0].length; continue; }
      throw new Error('carácter no válido: ' + ch); }
    return out; }
  // Árbol: { n: número } · { c: clave, col } · { op, a, b } · { neg } · { fn, args }
  function parse(tx) { let p = 0; const peek = () => tx[p], next = () => tx[p++];
    const prim = () => { const x = next(); if (!x) throw new Error('fórmula incompleta');
      if (x.t === 'num') return { n: x.v }; if (x.t === 'campo') return { c: x.k, col: x.col }; if (x.t === 'txt') return { s: x.v };
      if (x.t === 'op' && x.v === '-') return { neg: prim() };
      if (x.t === '(') { const e = expr(); if (!peek() || peek().t !== ')') throw new Error('paréntesis sin cerrar'); next(); return e; }
      if (x.t === 'fn') { if (!peek() || peek().t !== '(') throw new Error('falta «(» después de ' + x.v); next(); const args = []; if (peek() && peek().t === ')') { next(); return { fn: x.v, args }; }
        for (;;) { args.push(expr()); const y = next(); if (!y) throw new Error('paréntesis sin cerrar'); if (y.t === ')') break; if (y.t !== ',') throw new Error('se esperaba «,»'); } return { fn: x.v, args }; }
      throw new Error('fórmula no válida'); };
    const term = () => { let a = prim(); while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) { const o = next().v; a = { op: o, a, b: prim() }; } return a; };
    const expr = () => { let a = term(); while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) { const o = next().v; a = { op: o, a, b: term() }; } return a; };
    const r = expr(); if (p < tx.length) throw new Error('sobra texto en la fórmula');
    (function chk(n, arg) { if (!n || typeof n !== 'object') return; if (n.s != null && !arg) throw new Error(TXT_FUERA); if (n.neg) chk(n.neg, false); if (n.op) { chk(n.a, false); chk(n.b, false); } if (n.fn) n.args.forEach((a) => chk(a, true)); })(r, false); /* RG-2c */
    return r; }
  const CACHE = {};
  function compilar(s) { const k = String(s || ''); if (CACHE[k] !== undefined) return CACHE[k]; let r = null; try { r = k.trim() ? parse(tokens(k)) : null; } catch (e) { r = null; } CACHE[k] = r; return r; }
  function anioActual() { const SE = window.SiriusEquipos, E = window.SIRIUS_EJEMPLO || {}; return SE && SE.anioActual ? SE.anioActual() : E.ahora ? E.ahora().getFullYear() : new Date().getFullYear(); }
  function depreciacionEquipo(servicio, fabricacion, horometro, anio) { const base = servicio != null && servicio > 0 ? servicio : fabricacion != null && fabricacion > 0 ? fabricacion : null; if (base == null) return null;
    const SE = window.SiriusEquipos, anios = Math.max(0, (anio || anioActual()) - base); if (!SE || !SE.depreciacion) return null; return SE.depreciacion(anios, horometro || 0).total; }

  // ---- EDAD (FO-1 · DEC-333): fechas como texto, sin zona horaria ----
  function fechaValida(y, m, d) { if (!(m >= 1 && m <= 12 && d >= 1 && y >= 1000)) return null; const dm = new Date(y, m, 0).getDate(); return d <= dm ? { y, m, d } : null; }
  function parseFecha(t, nac) { if (t == null) return null; if (t instanceof Date) return isNaN(t) ? null : { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
    const x = String(t).trim(); if (!x) return null; let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[T\s·,])/.exec(x); if (m) return fechaValida(+m[1], +m[2], +m[3]);
    m = /^(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})(?:$|[T\s·,])/.exec(x); if (!m) return null; let y = +m[3]; if (m[3].length === 2) { /* año de 2 cifras: la inspección y las demás fechas son 20AA; un nacimiento que quedaría en el futuro es 19AA */ y = nac && 2000 + y > anioActual() ? 1900 + y : 2000 + y; } return fechaValida(y, +m[2], +m[1]); }
  function hoyFecha(ctx) { if (ctx && ctx.hoy) { const h = ctx.hoy(); const f = h && h.y ? h : parseFecha(h); if (f) return f; } const E = window.SIRIUS_EJEMPLO || {}, d = E.ahora ? E.ahora() : E.hoy ? E.hoy() : new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }; }
  function anios(n, r) { if (!n || !r || n.y > r.y || (n.y === r.y && (n.m > r.m || (n.m === r.m && n.d > r.d)))) return null; let a = r.y - n.y; if (r.m < n.m || (r.m === n.m && r.d < n.d)) a--; return a; }
  // edad(nacimiento, referencia, ctx): referencia vacía = hoy (en el informe, EDAD usa antes la fecha de la inspección).
  function edad(nac, ref, ctx) { const r = ref != null && String(ref).trim() !== '' ? parseFecha(ref) : hoyFecha(ctx); return anios(parseFecha(nac, true), r); }
  const enFila = (ctx, k) => !!(ctx && ctx.fila && typeof ctx.fila === 'object' && Object.prototype.hasOwnProperty.call(ctx.fila, k)); /* RG-2b */
  const numFila = (x) => { if (x == null || typeof x === 'object') return null; const s = String(x).trim(); if (s === '') return null; const C0 = window.SIRIUS_COMPANIA; if (C0 && C0.leerNumero) return C0.leerNumero(s).n; /* RG-2q · SQL 200 */ const n = Number(s.replace(',', '.')); return isNaN(n) ? null : n; };
  function crudoDe(n, ctx) { if (!n) return ''; if (n.c != null && !n.col) { if (enFila(ctx, n.c)) { const f = ctx.fila[n.c]; return f == null ? '' : f; } const v = ctx.crudo ? ctx.crudo(n.c) : null; return v == null ? '' : v; } return ''; }
  function refInspeccion(ctx) { let t = ctx.inspeccion ? ctx.inspeccion() : null; if (t == null || String(t).trim() === '' || !parseFecha(t)) { t = ctx.crudo ? (ctx.crudo('veh_fecha_hora_inspeccion') || ctx.crudo('em_fecha_hora_inspeccion')) : null; } return t != null && parseFecha(t) ? t : null; }
  function evEdad(A, ctx) { if (!ctx.crudo || !A.length || A.length > 2 || A[0].fn) return null; const nac = parseFecha(crudoDe(A[0], ctx), true); if (!nac) return null; let ref = null;
    if (A[1] && A[1].fn === 'HOY') ref = hoyFecha(ctx);
    else { const t = A[1] ? crudoDe(A[1], ctx) : ''; if (String(t).trim() !== '') { ref = parseFecha(t); if (!ref) return null; } else { const ri = refInspeccion(ctx); ref = ri ? parseFecha(ri) : hoyFecha(ctx); } }
    return anios(nac, ref); }
  // ---- RG-2c · SQL 197: parámetros y tablas de Catálogos › Parámetros de cálculo ----
  const norm = (x) => String(x == null ? '' : x).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ');
  function catalogo(ctx) { let P = ctx && ctx.parametros; if (typeof P === 'function') P = P(); if (P && typeof P === 'object') return P; const CM = window.SIRIUS_CATALOGOS_MAESTROS; return CM && CM.parametrosCalculo && typeof CM.parametrosCalculo === 'object' ? CM.parametrosCalculo : null; }
  const porClave = (L, k) => (Array.isArray(L) ? L : []).find((x) => x && norm(x.clave) === norm(k)) || null;
  function parametroDe(A, ctx) { if (A.length !== 1 || !A[0] || A[0].s == null) return null; const C = catalogo(ctx); return C ? porClave(C.parametros, A[0].s) : null; }
  function filasTabla(T) { const o = T && T.origen; if (o && o.configuracion && o.lista) { const B = window[o.configuracion], L = B && B[o.lista], kc = o.clave || 'clave'; return (Array.isArray(L) ? L : []).map((r) => Object.assign({}, r, { clave: r ? r[kc] : '' })); } return Array.isArray(T && T.filas) ? T.filas : []; }
  // coincide(valor, clave, coincidencia): igual a la clave, o empieza por la clave seguida de un separador; sin mayúsculas ni tildes (coincidencia.separadores, por defecto espacio, «·» y «-»).
  function coincide(v, k, CO) { const a = norm(v), b = norm(k); if (!b || !a) return false; if (a === b) return true; const sep = (CO && Array.isArray(CO.separadores) && CO.separadores.length ? CO.separadores : [' ', '·', '-']); return a.indexOf(b) === 0 && sep.indexOf(a.charAt(b.length)) >= 0; }
  function crudoValor(n, ctx) { if (!n) return ''; if (n.c != null && !n.col) { const t = crudoDe(n, ctx); if (String(t).trim() !== '') return t; if (!enFila(ctx, n.c) && !ctx.crudo && ctx.valor) { const v = ctx.valor(n.c); return v == null ? '' : v; } return t; } const v = ev(n, ctx); return v == null || typeof v === 'object' ? '' : v; }
  function evTabla(A, ctx) { if (A.length !== 3 || !A[0] || A[0].s == null || !A[2] || A[2].s == null) return null; const C = catalogo(ctx); if (!C) return null; const T = porClave(C.tablas, A[0].s); if (!T) return null;
    const col = (T.columnas || []).find((c) => c && norm(c.clave) === norm(A[2].s)); if (!col) return null; const v = crudoValor(A[1], ctx); if (String(v).trim() === '') return null;
    const L = filasTabla(T), f = L.find((r) => r && norm(r.clave) === norm(v)) || L.find((r) => r && coincide(v, r.clave, C.coincidencia)); if (!f) return null; const x = f[col.clave];
    if (col.tipo === 'Número') { if (typeof x === 'number') return isFinite(x) ? x : null; return numFila(x); } return x == null || String(x).trim() === '' ? null : String(x); }
  function evContarAnios(A, ctx) { const x = A[0]; if (A.length !== 2 || !x || x.c == null || !x.col) return null; const n = ev(A[1], ctx); if (typeof n !== 'number') return null;
    const L = ctx.columna ? ctx.columna(x.c, x.col) : ctx.grilla ? ctx.grilla(x.c, x.col) : []; const ri = refInspeccion(ctx), r = ri ? parseFecha(ri) : hoyFecha(ctx); if (!r) return null;
    const desde = { y: r.y - Math.floor(n), m: r.m, d: r.d }, cmp = (a, b) => (a.y - b.y) || (a.m - b.m) || (a.d - b.d);
    return (L || []).filter((t) => { const d = parseFecha(t); return d && cmp(d, desde) >= 0 && cmp(d, r) <= 0; }).length; }
  function ev(n, ctx) { if (!n) return null;
    if (n.n != null) return n.n;
    if (n.c != null) { if (n.col) return null; if (enFila(ctx, n.c)) return numFila(ctx.fila[n.c]); /* RG-2b: el campo de la misma fila */ const v = ctx.valor ? ctx.valor(n.c) : null; return v == null || isNaN(v) ? null : Number(v); }
    if (n.s != null) return n.s; /* RG-2c: texto entre comillas (argumento) */
    if (n.neg) { const a = ev(n.neg, ctx); return typeof a === 'number' ? -a : null; }
    if (n.op) { const a = ev(n.a, ctx), b = ev(n.b, ctx); if (typeof a !== 'number' || typeof b !== 'number') return null; /* RG-2c: una operación con texto da vacío */ if (n.op === '+') return a + b; if (n.op === '-') return a - b; if (n.op === '*') return a * b; return b === 0 ? null : a / b; }
    if (n.fn) { const f = n.fn, A = n.args;
      if (f === 'HOY') return { hoy: true };
      if (f === 'ANO' || f === 'ANIO') { const x = A[0]; if (x && x.fn === 'HOY') return ctx.anio ? ctx.anio() : anioActual(); const v = ev(x, ctx); return typeof v === 'number' ? v : null; }
      if (f === 'MAX' || f === 'MIN') { const vs = []; let falta = false; A.forEach((x) => { if (x && x.c != null && x.col) { const L = ctx.grilla ? ctx.grilla(x.c, x.col) : []; (L || []).forEach((y) => { const v = numFila(y); if (v != null) vs.push(v); }); return; } /* RG-2c: {sección}.campo o {grilla}.columna, sin los vacíos */
          const v = ev(x, ctx); if (typeof v !== 'number') falta = true; else vs.push(v); }); if (!vs.length || falta) return null; return f === 'MAX' ? Math.max.apply(null, vs) : Math.min.apply(null, vs); }
      if (f === 'REDONDEAR_ARRIBA' || f === 'REDONDEAR') { const x = ev(A[0], ctx), d = A[1] ? ev(A[1], ctx) : 0; if (typeof x !== 'number' || typeof d !== 'number' || (f === 'REDONDEAR' && A.length !== 2) || A.length > 2) return null; const p = Math.pow(10, Math.max(0, Math.round(d)));
        return f === 'REDONDEAR' ? Math.sign(x) * Math.round(Math.abs(x) * p) / p : Math.ceil(x * p - 1e-9) / p; } /* RG-2c */
      if (f === 'PARAMETRO') { const P = parametroDe(A, ctx); return P ? numFila(P.valor) : null; }
      if (f === 'TABLA') return evTabla(A, ctx);
      if (f === 'CONTAR_ANIOS') return evContarAnios(A, ctx);
      if (f === 'PORCENTAJE_SI') { let si = 0, no = 0; for (const x of A) { if (!x || x.c == null || x.col) return null; const t = norm(crudoValor(x, ctx)); if (t === 'si') si++; else if (t === 'no') no++; } return si + no ? si / (si + no) * 100 : null; }
      if (f === 'SUMA') { const x = A[0]; if (x && x.c != null && x.col) { const L = ctx.grilla ? ctx.grilla(x.c, x.col) : []; return (L || []).reduce((s, y) => s + (y == null || isNaN(y) ? 0 : Number(y)), 0); } const vs = A.map((y) => ev(y, ctx)); return vs.reduce((s, y) => s + (typeof y === 'number' ? y : 0), 0); }
      if (f === 'CONTAR') { const x = A[0]; if (A.length !== 1 || !x || x.c == null || x.col) return null; const L = ctx.filas ? ctx.filas(x.c) : null; return Array.isArray(L) ? L.length : 0; } /* RG-2b: filas de una sección que se repite */
      if (f === 'EDAD') return evEdad(A, ctx);
      if (f === 'DEPRECIACION_EQUIPO') { const vs = A.map((x) => { const v = ev(x, ctx); return typeof v === 'number' ? v : null; }); return depreciacionEquipo(vs[0], vs[1], vs[2], ctx.anio ? ctx.anio() : null); }
      return null; }
    return null; }
  function evaluar(s, ctx) { const n = compilar(s); if (!n) return null; const r = ev(n, ctx || { valor: () => null }); return typeof r === 'number' && isFinite(r) ? r : null; }
  // RG-2c: número o texto. El texto vale solo si toda la fórmula es una TABLA de una columna «Texto»; si no, vacío (null).
  function evaluarValor(s, ctx) { const n = compilar(s); if (!n) return null; const r = ev(n, ctx || { valor: () => null }); if (typeof r === 'number') return isFinite(r) ? r : null; return typeof r === 'string' && n.fn === 'TABLA' && r.trim() !== '' ? r : null; }
  function valida(s) { return !!compilar(s); }

  // Validación para Formularios (FO-1): lista de mensajes; vacía si la fórmula se puede leer. tipoDe(clave) → tipo del campo de la versión (o null si no existe).
  const CONOCIDAS = ['HOY', 'ANO', 'ANIO', 'MAX', 'MIN', 'SUMA', 'CONTAR', 'DEPRECIACION_EQUIPO', 'EDAD', 'REDONDEAR_ARRIBA', 'REDONDEAR', 'PARAMETRO', 'TABLA', 'CONTAR_ANIOS', 'PORCENTAJE_SI'];
  // RG-2c · SQL 197: textos de la base para lo que no está en Catálogos › Parámetros de cálculo.
  const TXT_TABLA = 'Fórmula con una tabla que no está en Catálogos › Parámetros de cálculo', TXT_COLUMNA = 'Fórmula con una columna que la tabla no tiene', TXT_PARAM = 'Fórmula con un parámetro que no está en Catálogos › Parámetros de cálculo';
  const ARGS = { TABLA: 'TABLA recibe la tabla, el campo y la columna: TABLA("tabla", {campo}, "columna").', PARAMETRO: 'PARAMETRO recibe la clave del parámetro entre comillas: PARAMETRO("clave").',
    REDONDEAR_ARRIBA: 'REDONDEAR_ARRIBA recibe el número y, si quieres, los decimales: REDONDEAR_ARRIBA(x) o REDONDEAR_ARRIBA(x, 2).', REDONDEAR: 'REDONDEAR recibe el número y los decimales: REDONDEAR(x, 2).',
    CONTAR_ANIOS: 'CONTAR_ANIOS recibe la columna de fecha de una grilla y los años: CONTAR_ANIOS({grilla}.columna, 5).', PORCENTAJE_SI: 'PORCENTAJE_SI recibe campos Sí/No: PORCENTAJE_SI({campo}, {campo}, …).',
    MAX: 'MAX recibe al menos un valor: MAX(a, b, …) o MAX({sección}.campo).', MIN: 'MIN recibe al menos un valor: MIN(a, b, …) o MIN({sección}.campo).' };
  function argsMal(n) { const A = n.args || [], f = n.fn, esC = (a) => a && a.c != null && !a.col, esT = (a) => a && a.s != null;
    if (f === 'TABLA') return A.length !== 3 || !esT(A[0]) || !esT(A[2]) || esT(A[1]); if (f === 'PARAMETRO') return A.length !== 1 || !esT(A[0]);
    if (f === 'REDONDEAR_ARRIBA') return A.length < 1 || A.length > 2 || A.some(esT); if (f === 'REDONDEAR') return A.length !== 2 || A.some(esT);
    if (f === 'CONTAR_ANIOS') return A.length !== 2 || !A[0] || A[0].c == null || !A[0].col || esT(A[1]); if (f === 'PORCENTAJE_SI') return !A.length || !A.every(esC);
    if (f === 'MAX' || f === 'MIN') return !A.length || A.some(esT); return false; }
  const REP_TXT = () => 'Cálculo con un campo que se repite: usa SUMA({sección}.campo) o CONTAR({sección})';
  function errores(s, tipoDe, rep, parametros) { const k = String(s || ''); if (!k.trim()) return []; let tree; try { tree = parse(tokens(k)); } catch (e) { return [String(e && e.message || 'fórmula no válida').replace(/^./, (c) => c.toUpperCase())]; }
    const C = catalogo({ parametros }), out = [], uno = (m) => { if (out.indexOf(m) < 0) out.push(m); }; (function rec(n) { if (!n || typeof n !== 'object') return; if (n.neg) rec(n.neg); if (n.op) { rec(n.a); rec(n.b); }
      if (n.fn) { if (CONOCIDAS.indexOf(n.fn) < 0) out.push('Función no reconocida: ' + n.fn + '.');
        if (ARGS[n.fn] && argsMal(n)) uno(ARGS[n.fn]); /* RG-2c: cantidad y forma de los argumentos */
        else if (C && n.fn === 'TABLA') { const T = porClave(C.tablas, n.args[0].s); if (!T) uno(TXT_TABLA); else if (!(T.columnas || []).some((c) => c && norm(c.clave) === norm(n.args[2].s))) uno(TXT_COLUMNA); }
        else if (C && n.fn === 'PARAMETRO' && !porClave(C.parametros, n.args[0].s)) uno(TXT_PARAM);
        if (n.fn === 'CONTAR' && (n.args.length !== 1 || n.args[0].c == null || n.args[0].col)) out.push('CONTAR recibe una sección que se repite o una grilla, sin columna: CONTAR({sección}).');
        if (n.fn === 'EDAD') { if (n.args.length < 1 || n.args.length > 2) out.push('EDAD recibe la fecha de nacimiento y, si quieres, la fecha de referencia: EDAD({fecha}) o EDAD({fecha}, {fecha de referencia}).');
          n.args.forEach((a, i) => { const nombre = i === 0 ? 'la fecha de nacimiento' : 'la fecha de referencia';
            if (a.fn === 'HOY' && i === 1) return;
            if (a.c == null || a.col) { out.push('EDAD espera un campo de tipo Fecha en ' + nombre + ' (por ejemplo {veh_fecha_nac_conductor}).'); return; }
            const t = tipoDe ? tipoDe(a.c) : null; if (tipoDe && t == null) out.push('EDAD: el campo {' + a.c + '} no existe en esta versión.'); else if (t != null && t !== 'Fecha') out.push('EDAD: {' + a.c + '} es de tipo ' + t + ' y ' + nombre + ' debe ser un campo de tipo Fecha.'); }); }
        else (n.args || []).forEach(rec); }
      if (n.c != null && !n.col && rep && rep.de) { const sid = rep.de(n.c); if (sid && sid !== rep.seccion) { const m = REP_TXT(sid); if (out.indexOf(m) < 0) out.push(m); } } /* RG-2a: fuera de su sección, un campo que se repite no tiene un solo valor */ })(tree);
    return out; }
  // RG-2c: tablas (con su columna) y parámetros que nombra la fórmula, para «Dónde se usa» en Catálogos › Parámetros de cálculo.
  function referencias(s) { const out = { tablas: [], parametros: [] }; const n0 = compilar(s); if (!n0) return out;
    (function rec(n) { if (!n || typeof n !== 'object') return; if (n.neg) rec(n.neg); if (n.op) { rec(n.a); rec(n.b); } if (!n.fn) return; const A = n.args || [];
      if (n.fn === 'TABLA' && A[0] && A[0].s != null) out.tablas.push({ tabla: A[0].s, columna: A[2] && A[2].s != null ? A[2].s : '' }); if (n.fn === 'PARAMETRO' && A[0] && A[0].s != null && out.parametros.indexOf(A[0].s) < 0) out.parametros.push(A[0].s); A.forEach(rec); })(n0);
    return out; }
  // Claves de campo que usa la fórmula (para saber qué la recalcula).
  function claves(s) { const out = []; try { tokens(s).forEach((x) => { if (x.t === 'campo' && out.indexOf(x.k) < 0) out.push(x.k); }); } catch (e) { /* nada */ } return out; }
  // RG-3f: unidad con singular y plural («edificación|edificaciones»): con 1 la primera y con otro valor la segunda; sin número (etiqueta), el plural. Sin «|», igual que antes.
  function unidad(u, n) { const s = String(u == null ? '' : u); if (s.indexOf('|') < 0) return s; const p = s.split('|').map((x) => x.trim()), x = n == null || n === '' ? null : Number(n); return (x != null && Math.abs(x) === 1 ? p[0] : (p[1] || p[0])) || ''; }
  window.SiriusFormula = { version: '1.4', unidad, evaluar, evaluarValor, valida, claves, referencias, coincide, depreciacionEquipo, anioActual, edad, parseFecha, errores };
})();
