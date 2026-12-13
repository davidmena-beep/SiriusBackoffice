// SIRIUS · Catálogos › Parámetros de cálculo (v1.1 · etapa RG-2p · SQL 199: «Dónde se usa» de una tabla suma los campos del catálogo que la lee —provincias → provincia_region—
//   y eso también bloquea eliminarla o cambiar su clave; cada uso como «campo · formulario vN · sección»; v1.0 · etapa RG-2c · SQL 197 · 13/12/2026).
// Edita SIRIUS_CATALOGOS_MAESTROS.parametrosCalculo, lo que leen las fórmulas de los campos «Cálculo» con PARAMETRO("clave") y TABLA("tabla", {campo}, "columna") (sirius-formulas.js v1.3):
//   · Parámetros: clave (fija una vez guardada), nombre, valor, unidad, fuente y nota.
//   · Una tarjeta por tabla: nombre, fuente y nota; columnas (se renombran; la clave no cambia mientras una fórmula la use) y filas (se agregan, editan, quitan y ordenan).
//     Una tabla con origen muestra las filas del otro catálogo en solo lectura («Las filas se editan en el catálogo …»).
//   · «Dónde se usa»: los campos de Formularios (SIRIUS_FORMULARIOS, todas las versiones menos las retiradas) cuya fórmula los nombra (SiriusFormula.referencias):
//     formulario, versión, sección › campo. Lo que está en uso no se elimina y el motivo va en la ayuda (Button.unavailableReason).
//   · Los cambios quedan en borrador hasta «Guardar cambios», que pide el motivo; datos.onGuardar(parametrosCalculo, motivo, resumen) guarda como los demás maestros.
// datos: { pc, rev, admin, abrir (clave de la tabla abierta), onGuardar(pc, motivo, resumen) → promesa, onAviso(texto) }. Componentes del sistema de diseño: Button y Badge;
//   lo que no está disponible usa el botón con motivo de Catálogos (data-motivo).
// Ninguna regla por nombre de tabla, columna ni parámetro. No toca React al cargar (HF-1).
(function () {
  'use strict';
  const W = window; if (W.SiriusParametrosCalculo) return; const MEM = {};
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const R = () => W.React;
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const cl = (x) => JSON.parse(JSON.stringify(x == null ? null : x));
  const norm = (x) => String(x == null ? '' : x).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ');
  const LBL = { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' };
  const AYU = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' };
  const ERR = { fontSize: 12, lineHeight: 1.3, color: 'var(--color-danger)' };
  const H4 = { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' };
  const MONO = { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 13, color: 'var(--text-strong)', overflowWrap: 'anywhere' };
  const TH = { textAlign: 'left', padding: '8px 10px', fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--surface-subtle)', whiteSpace: 'nowrap' };
  const TD = { padding: '6px 10px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)', fontSize: 14, color: 'var(--text-body)' };
  const inp = (ro, err, num) => ({ width: '100%', minWidth: 0, height: 38, padding: '0 10px', border: '1.5px solid ' + (err ? 'var(--color-danger)' : 'var(--input-outlined-border)'), borderRadius: 'var(--radius-sm)', background: ro ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', boxSizing: 'border-box', textAlign: num ? 'right' : 'left', fontVariantNumeric: num ? 'tabular-nums' : undefined });
  const foco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--color-brand)'; s.boxShadow = '0 0 0 3px var(--cyan-100)'; s.outline = 'none'; };
  const sinFoco = (err) => (e) => { const s = e.currentTarget.style; s.borderColor = err ? 'var(--color-danger)' : 'var(--input-outlined-border)'; s.boxShadow = 'none'; };
  const anillo = (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; };
  const sinAnillo = (e) => { e.currentTarget.style.outline = 'none'; };
  const icono = (d, n) => h('svg', { width: n || 16, height: n || 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', style: { flex: '0 0 auto' } }, h('path', { d }));
  // Botón del sistema de diseño; si no está disponible, el botón con su motivo de Catálogos (data-motivo, sirius-motivo.js: enfocable, aria-disabled y el motivo en la ayuda,
  // con una ayuda fija que no se sale de la pantalla en los botones del borde derecho).
  const boton = (txt, o) => { const DS = NS(), why = o.unavailableReason, sm = (o.size || 'sm') === 'sm', extra = {}; Object.keys(o).forEach((k) => { if (/^(data-|aria-)/.test(k)) extra[k] = o[k]; });
    if (why || !DS.Button) return h('button', Object.assign({ type: 'button', onClick: why ? undefined : o.onClick, 'aria-disabled': why ? 'true' : undefined, 'data-motivo': why || undefined, onFocus: anillo, onBlur: sinAnillo,
      style: { display: 'inline-flex', alignItems: 'center', gap: 8, height: sm ? 36 : 40, padding: sm ? '0 16px' : '0 20px', border: 'none', borderRadius: 8, background: why ? 'var(--neutral-100)' : 'transparent', color: why ? 'var(--neutral-700, #3B4A5C)' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: sm ? 14 : 16, fontWeight: 700, cursor: why ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap' } }, extra), o.iconLeft || null, txt);
    const q = Object.assign({ variant: 'ghost', size: 'sm' }, o); delete q.unavailableReason; return h(DS.Button, q, txt); };
  const insignia = (txt, tone) => { const DS = NS(); return DS.Badge ? h(DS.Badge, { tone: tone || 'neutral' }, h('span', { style: { whiteSpace: 'nowrap' } }, txt)) : h('span', null, txt); };
  const plural = (n, s, p) => n + ' ' + (n === 1 ? s : p);
  // Números como se escriben en Ecuador (coma decimal) y de vuelta.
  const numTxt = (x) => (x == null || x === '' ? '' : typeof x === 'number' ? String(x).replace('.', ',') : String(x));
  const numDe = (x) => { const t = String(x == null ? '' : x).trim(); if (!t) return null; const n = Number(t.replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; };

  // ---------- Dónde se usa ----------
  function usos() { const S = W.SIRIUS_FORMULARIOS, SF = W.SiriusFormula, out = []; if (!S || !Array.isArray(S.formularios) || !SF || !SF.referencias) return out;
    S.formularios.forEach((F) => { if (!F) return; (F.versions || []).forEach((v) => { if (!v || v.estado === 'Retirada') return;
      (v.secs || []).forEach((s) => (s.fields || []).forEach((f) => { if (!f || f.type !== 'Cálculo' || !String(f.formula || '').trim()) return; const r = SF.referencias(f.formula); if (!r.tablas.length && !r.parametros.length) return;
        out.push({ formulario: F.name || F.id, version: v.n, seccion: s.label || s.id, campo: f.label || f.key, clave: f.key, refs: r }); })); }); });
    return out; }
  const usoTxt = (u) => u.campo + ' · ' + u.formulario + ' v' + u.version + ' · ' + u.seccion; /* RG-2p: «Provincia · Ramos Técnicos y Generales v2 · Ubicación» */
  const deTabla = (U, t) => U.filter((u) => u.refs.tablas.some((x) => norm(x.tabla) === norm(t)));
  const deColumna = (U, t, c) => U.filter((u) => u.refs.tablas.some((x) => norm(x.tabla) === norm(t) && norm(x.columna) === norm(c)));
  const deParam = (U, p) => U.filter((u) => u.refs.parametros.some((x) => norm(x) === norm(p)));
  const quienes = (L) => { if (L.length === 1) return '«' + L[0].campo + '» (' + L[0].formulario + ' v' + L[0].version + ' › ' + L[0].seccion + (L[0].catalogo ? ', con el catálogo ' + L[0].catalogo : '') + ')'; const n = L.slice(0, 3).map((u) => '«' + u.campo + '»' + (u.catalogo ? ' (catálogo ' + u.catalogo + ')' : ''));
    return L.length > 3 ? n.join(', ') + ' y ' + (L.length - 3) + ' más' : n.slice(0, -1).join(', ') + ' y ' + n[n.length - 1]; };
  // RG-2p · SQL 199: los campos cuyo catálogo lee la tabla (catálogo «provincias» → provincia_region: SiriusCatalogoValores.catsDeTabla y usos).
  function deCatalogo(t) { const CV = W.SiriusCatalogoValores; if (!CV || !CV.catsDeTabla || !CV.usos) return []; const out = [];
    CV.catsDeTabla(t).forEach((c) => (CV.usos(c.id) || []).forEach((u) => { if (!u.columna) out.push({ formulario: u.formulario, version: u.version, seccion: u.seccion, campo: u.campo, clave: u.clave, catalogo: c.id, refs: { tablas: [], parametros: [] } }); }));
    return out; }
  const motivoUso = (L, el) => 'No se puede eliminar: ' + (L.length === 1 ? el + ' usa ' : el + ' usan ') + quienes(L);

  // ---------- Borrador: números como texto mientras se edita ----------
  function borrador(pc) { const x = cl(pc) || {}; x.parametros = (Array.isArray(x.parametros) ? x.parametros : []).map((p) => Object.assign({}, p, { valor: numTxt(p.valor) }));
    x.tablas = (Array.isArray(x.tablas) ? x.tablas : []).map((t) => { const cols = Array.isArray(t.columnas) ? t.columnas : []; return Object.assign({}, t, { _clave0: t.clave, columnas: cols.map((c) => Object.assign({}, c, { _clave0: c.clave })),
      filas: (Array.isArray(t.filas) ? t.filas : []).map((f) => { const o = Object.assign({}, f); cols.forEach((c) => { if (c.tipo === 'Número') o[c.clave] = numTxt(f[c.clave]); }); return o; }) }); });
    return x; }
  function final(b) { const x = cl(b); x.parametros = x.parametros.map((p) => { const o = Object.assign({}, p); delete o._nuevo; const n = numDe(p.valor); o.valor = n == null || isNaN(n) ? p.valor : n; return o; });
    x.tablas = x.tablas.map((t) => { const o = Object.assign({}, t); delete o._clave0; o.columnas = t.columnas.map((c) => { const c2 = Object.assign({}, c); delete c2._clave0; return c2; });
      o.filas = (t.origen ? [] : t.filas).map((f) => { const f2 = { clave: String(f.clave == null ? '' : f.clave).trim() }; t.columnas.forEach((c) => { const v = f[c.clave]; /* al cambiar la clave de la columna, el valor ya se movió en la fila */ if (c.tipo === 'Número') { const n = numDe(v); f2[c.clave] = n == null || isNaN(n) ? (v == null ? '' : v) : n; } else f2[c.clave] = v == null ? '' : String(v); }); return f2; });
      return o; });
    return x; }
  // Errores del borrador: { id: texto }.
  function validar(b) { const E = {}, claveOk = /^[a-z0-9_]+$/;
    const dupl = (L, k) => { const n = {}; L.forEach((x, i) => { const v = norm(x[k]); if (v) (n[v] = n[v] || []).push(i); }); return n; };
    const dp = dupl(b.parametros, 'clave');
    b.parametros.forEach((p, i) => { const k = String(p.clave || '').trim(); if (!k) E['p' + i + ':clave'] = 'Escribe la clave'; else if (!claveOk.test(k)) E['p' + i + ':clave'] = 'Solo minúsculas, números y _'; else if (dp[norm(k)].length > 1) E['p' + i + ':clave'] = 'Ya existe un parámetro con esta clave';
      if (!String(p.nombre || '').trim()) E['p' + i + ':nombre'] = 'Escribe el nombre'; const n = numDe(p.valor); if (n == null) E['p' + i + ':valor'] = 'Escribe el valor'; else if (isNaN(n)) E['p' + i + ':valor'] = 'Escribe un número'; });
    const dt = dupl(b.tablas, 'clave');
    b.tablas.forEach((t, i) => { const k = String(t.clave || '').trim(); if (!k) E['t' + i + ':clave'] = 'Escribe la clave'; else if (!claveOk.test(k)) E['t' + i + ':clave'] = 'Solo minúsculas, números y _'; else if (dt[norm(k)].length > 1) E['t' + i + ':clave'] = 'Ya existe una tabla con esta clave';
      if (!String(t.nombre || '').trim()) E['t' + i + ':nombre'] = 'Escribe el nombre';
      const dc = dupl(t.columnas, 'clave'); t.columnas.forEach((c, j) => { const kc = String(c.clave || '').trim(); if (!kc) E['t' + i + 'c' + j + ':clave'] = 'Escribe la clave'; else if (!claveOk.test(kc)) E['t' + i + 'c' + j + ':clave'] = 'Solo minúsculas, números y _'; else if (dc[norm(kc)].length > 1 || norm(kc) === 'clave') E['t' + i + 'c' + j + ':clave'] = 'Ya existe esta clave'; if (!String(c.nombre || '').trim()) E['t' + i + 'c' + j + ':nombre'] = 'Escribe el nombre'; });
      if (t.origen) return; const df = dupl(t.filas, 'clave');
      t.filas.forEach((f, r) => { const kf = String(f.clave || '').trim(); if (!kf) E['t' + i + 'f' + r + ':clave'] = 'Escribe la clave'; else if (df[norm(kf)].length > 1) E['t' + i + 'f' + r + ':clave'] = 'Clave repetida';
        t.columnas.forEach((c) => { if (c.tipo === 'Número' && isNaN(numDe(f[c.clave]))) E['t' + i + 'f' + r + ':' + c.clave] = 'Escribe un número'; }); }); });
    return E; }
  // Resumen de lo que cambió (para el historial).
  function resumen(a0, b0) { const a = borrador(a0), b = b0, L = [], fx = (x) => String(x == null ? '' : x).trim();
    const pa = {}; a.parametros.forEach((p) => { pa[p.clave] = p; }); const pb = {}; b.parametros.forEach((p) => { pb[p.clave] = p; });
    b.parametros.forEach((p) => { const o = pa[p.clave]; if (!o) { L.push('Agregó el parámetro ' + p.clave); return; } ['nombre', 'valor', 'unidad', 'fuente', 'nota'].forEach((k) => { if (fx(o[k]) !== fx(p[k])) L.push(p.clave + ' › ' + k + ': ' + (fx(o[k]) || '—') + ' → ' + (fx(p[k]) || '—')); }); });
    a.parametros.forEach((p) => { if (!pb[p.clave]) L.push('Eliminó el parámetro ' + p.clave); });
    const ta = {}; a.tablas.forEach((t) => { ta[t._clave0] = t; }); const vistos = {};
    b.tablas.forEach((t) => { const o = ta[t._clave0]; vistos[t._clave0] = 1; if (!o) return; if (t.clave !== o.clave) L.push('Tabla ' + o.clave + ': clave → ' + t.clave);
      ['nombre', 'fuente', 'nota'].forEach((k) => { if (fx(o[k]) !== fx(t[k])) L.push(t.clave + ' › ' + k + ': ' + (fx(o[k]) || '—') + ' → ' + (fx(t[k]) || '—')); });
      t.columnas.forEach((c) => { const oc = o.columnas.find((x) => x.clave === c._clave0); if (!oc) return; if (oc.clave !== c.clave) L.push(t.clave + ' › columna ' + oc.clave + ': clave → ' + c.clave); if (fx(oc.nombre) !== fx(c.nombre)) L.push(t.clave + ' › columna ' + c.clave + ': ' + fx(oc.nombre) + ' → ' + fx(c.nombre)); });
      if (t.origen) return; const fa = {}; o.filas.forEach((f) => { fa[norm(f.clave)] = f; }); const fb = {}; t.filas.forEach((f) => { fb[norm(f.clave)] = f; });
      t.filas.forEach((f) => { const of = fa[norm(f.clave)]; if (!of) { L.push(t.clave + ' › agregó la fila «' + fx(f.clave) + '»'); return; } t.columnas.forEach((c) => { const ov = of[c._clave0], nv = f[c.clave]; if (fx(ov) !== fx(nv)) L.push(t.clave + ' › ' + fx(f.clave) + ' › ' + c.clave + ': ' + (fx(ov) || '—') + ' → ' + (fx(nv) || '—')); }); });
      o.filas.forEach((f) => { if (!fb[norm(f.clave)]) L.push(t.clave + ' › quitó la fila «' + fx(f.clave) + '»'); });
      const ordA = o.filas.map((f) => norm(f.clave)).filter((k) => fb[k]), ordB = t.filas.map((f) => norm(f.clave)).filter((k) => fa[k]); if (ordA.join('|') !== ordB.join('|')) L.push(t.clave + ' › cambió el orden de las filas'); });
    a.tablas.forEach((t) => { if (!vistos[t._clave0]) L.push('Eliminó la tabla ' + t.clave); });
    return L; }

  // ---------- Piezas ----------
  function Celda(p) { const id = p.id, err = p.err || '', errId = id + '-err';
    const ctl = h('input', { id, type: 'text', value: p.valor == null ? '' : String(p.valor), inputMode: p.num ? 'decimal' : undefined, readOnly: !!p.ro, 'aria-readonly': p.ro ? 'true' : undefined, 'data-solo-lectura': p.ro ? p.roWhy || undefined : undefined,
      'aria-label': p.aria, 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': err ? errId : undefined, 'aria-required': p.req ? 'true' : undefined, onChange: (e) => { if (!p.ro) p.onCambio(e.target.value); }, onFocus: foco, onBlur: sinFoco(!!err), style: Object.assign(inp(p.ro, !!err, p.num), p.mono ? { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 13 } : {}) });
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 } }, ctl, err ? h('span', { id: errId, style: ERR }, err) : null); }
  function Campo(p) { return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, flex: p.flex || '1 1 220px' } }, h('label', { htmlFor: p.id, style: LBL }, p.label), h(Celda, Object.assign({}, p, { aria: undefined })), p.ayuda ? h('span', { style: AYU }, p.ayuda) : null); }
  function ListaUsos(p) { const L = p.lista || []; if (!L.length) return h('span', { style: AYU }, p.vacio || 'Sin usos: ninguna fórmula ni catálogo la usa');
    return h('ul', { style: { margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 2 } }, L.map((u, i) => h('li', { key: i, style: { fontSize: 13, lineHeight: 1.4, color: 'var(--text-body)' } }, usoTxt(u), p.col ? h('span', { style: { color: 'var(--text-muted)' } }, ' · ' + p.col(u)) : null))); }
  const iconoArriba = 'M12 19V5 M5 12l7-7 7 7', iconoAbajo = 'M12 5v14 M5 12l7 7 7-7', iconoQuitar = 'M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6', iconoMas = 'M12 5v14 M5 12h14', iconoChev = 'M9 6l6 6-6 6';
  function BotonIcono(p) { const off = !!p.off; return h('button', { type: 'button', 'aria-label': p.aria, 'aria-disabled': off ? 'true' : undefined, 'data-motivo': off ? p.offWhy || undefined : undefined, 'data-mover': p.mover || undefined, onClick: off ? undefined : p.onClick, onFocus: anillo, onBlur: sinAnillo,
    style: { width: 32, height: 32, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', color: off ? 'var(--text-muted)' : 'var(--text-strong)', cursor: off ? 'not-allowed' : 'pointer', opacity: off ? 0.55 : 1, padding: 0 } }, icono(p.icono, 15)); }

  // Tarjeta de una tabla.
  function Tabla(p) { const t = p.t, i = p.i, U = p.U, E = p.E, ro = p.ro, roWhy = p.roWhy, abierta = p.abierta, uT = deTabla(U, t._clave0 || t.clave).concat(deCatalogo(t._clave0 || t.clave)), cols = t.columnas || [], hid = 'par-t-' + i + '-h', bid = 'par-t-' + i + '-b';
    const set = (fn) => p.cambia((b) => fn(b.tablas[i]));
    const filasOrigen = () => { const o = t.origen || {}, B = W[o.configuracion], L = B && Array.isArray(B[o.lista]) ? B[o.lista] : []; return L.map((r) => Object.assign({}, r, { clave: r ? r[o.clave || 'clave'] : '' })); };
    const filas = t.origen ? filasOrigen() : (t.filas || []), nF = filas.length;
    const fuenteCat = t.origen ? (/^cat[aá]logo\b/i.test(String(t.fuente || '')) ? String(t.fuente).replace(/^C/, 'c') : 'catálogo ' + (t.origen.configuracion || '')) : '';
    const claveRo = ro || uT.length > 0, claveWhy = ro ? roWhy : 'La clave no cambia mientras una fórmula use la tabla: ' + quienes(uT);
    const mover = (r, d) => { set((T) => { const j = r + d; if (j < 0 || j >= T.filas.length) return; const x = T.filas[r]; T.filas[r] = T.filas[j]; T.filas[j] = x; }); setTimeout(() => { const el = document.querySelector('[data-par-fila="' + i + ':' + (r + d) + '"] [data-mover="' + (d < 0 ? 'up' : 'down') + '"]'); if (el && el.getAttribute('aria-disabled') !== 'true') el.focus(); else { const o = document.querySelector('[data-par-fila="' + i + ':' + (r + d) + '"] input'); if (o) o.focus(); } }, 30); };
    const agregar = () => { set((T) => { const f = { clave: '' }; cols.forEach((c) => { f[c.clave] = ''; }); T.filas.push(f); }); setTimeout(() => { const el = document.getElementById('par-t' + i + '-f' + nF + '-clave'); if (el) el.focus(); }, 30); };
    const quitar = (r) => { const k = String(filas[r].clave || '').trim(); set((T) => { T.filas.splice(r, 1); }); if (p.aviso) p.aviso('Se quitó la fila' + (k ? ' «' + k + '»' : '') + '. Se guarda con «Guardar cambios»'); };
    const encabezado = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' } },
      h('button', { type: 'button', id: hid + '-btn', 'aria-expanded': abierta ? 'true' : 'false', 'aria-controls': bid, onClick: () => p.abrir(!abierta), onFocus: anillo, onBlur: sinAnillo,
        style: { flex: '1 1 320px', minWidth: 0, display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-brand)' } },
        h('span', { style: { display: 'inline-flex', transform: abierta ? 'rotate(90deg)' : 'none', transition: 'transform .15s', color: 'var(--text-muted)' } }, icono(iconoChev, 18)),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, h('h3', { id: hid, style: { margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, t.nombre || t.clave || 'Tabla sin nombre'),
          h('span', { style: { display: 'flex', flexWrap: 'wrap', gap: '2px 10px', alignItems: 'baseline' } }, h('span', { style: MONO }, t.clave || '…'), h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, (cols.length === 1 ? 'Columna: ' : 'Columnas: ') + cols.map((c) => c.nombre || c.clave).join(', '))))),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, insignia(plural(nF, 'fila', 'filas'), 'neutral'), t.origen ? insignia('Filas del ' + fuenteCat, 'brand') : null, insignia(uT.length ? 'Se usa en ' + plural(uT.length, 'campo', 'campos') : 'Sin usos', uT.length ? 'success' : 'neutral'),
        boton('Eliminar tabla', { variant: 'ghost', size: 'sm', 'data-par-eliminar-tabla': t.clave, unavailableReason: ro ? roWhy : uT.length ? motivoUso(uT, 'la') : undefined, onClick: () => { p.cambia((b) => { b.tablas.splice(i, 1); }); if (p.aviso) p.aviso('Se eliminó la tabla «' + (t.nombre || t.clave) + '». Se guarda con «Guardar cambios»'); } })));
    if (!abierta) return h('section', { 'aria-labelledby': hid, 'data-par-tabla': t._clave0 || t.clave, style: { display: 'flex', flexDirection: 'column', gap: 10, padding: '12px 16px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } }, encabezado);
    const datos = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px 16px' } },
      h(Campo, { id: 'par-t' + i + '-clave', label: 'Clave de la tabla', valor: t.clave, mono: true, ro: claveRo, roWhy: claveWhy, err: E['t' + i + ':clave'], req: true, flex: '1 1 180px', onCambio: (v) => set((T) => { T.clave = v.trim(); }) }),
      h(Campo, { id: 'par-t' + i + '-nombre', label: 'Nombre', valor: t.nombre, ro, roWhy, err: E['t' + i + ':nombre'], req: true, flex: '3 1 360px', onCambio: (v) => set((T) => { T.nombre = v; }) }),
      h(Campo, { id: 'par-t' + i + '-fuente', label: 'Fuente', valor: t.fuente, ro, roWhy, flex: '1 1 180px', onCambio: (v) => set((T) => { T.fuente = v; }) }),
      h(Campo, { id: 'par-t' + i + '-nota', label: 'Nota', valor: t.nota, ro, roWhy, flex: '3 1 360px', onCambio: (v) => set((T) => { T.nota = v; }) }));
    const columnas = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('h4', { style: H4 }, 'Columnas'),
      h('span', { style: AYU }, 'Cada fila se busca por su clave. Una columna «Número» da un número; una «Texto», un texto que el informe muestra tal cual.'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 10 } }, cols.map((c, j) => { const uC = deColumna(U, t._clave0 || t.clave, c._clave0 || c.clave), cro = ro || uC.length > 0;
        return h('div', { key: j, 'data-par-columna': c.clave, style: { flex: '1 1 300px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 8, padding: 10, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)' } },
          h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } }, h('span', { style: LBL }, 'Columna ' + (j + 1)), insignia(c.tipo || 'Texto', c.tipo === 'Número' ? 'brand' : 'neutral')),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
            h(Campo, { id: 'par-t' + i + 'c' + j + '-clave', label: 'Clave', valor: c.clave, mono: true, ro: cro, roWhy: ro ? roWhy : 'La clave no cambia mientras una fórmula use la columna: ' + quienes(uC), err: E['t' + i + 'c' + j + ':clave'], req: true, flex: '1 1 120px',
              onCambio: (v) => set((T) => { const C = T.columnas[j], k0 = C.clave, k1 = v.trim(); T.filas.forEach((f) => { if (k0 !== k1) { f[k1] = f[k0]; delete f[k0]; } }); C.clave = k1; }) }),
            h(Campo, { id: 'par-t' + i + 'c' + j + '-nombre', label: 'Nombre', valor: c.nombre, ro, roWhy, err: E['t' + i + 'c' + j + ':nombre'], req: true, flex: '2 1 160px', onCambio: (v) => set((T) => { T.columnas[j].nombre = v; }) })),
          uC.length ? h('span', { style: AYU }, 'La usa ' + quienes(uC)) : null); })));
    const thR = (txt, w, num) => h('th', { scope: 'col', style: Object.assign({}, TH, w ? { width: w } : {}, num ? { textAlign: 'right' } : {}) }, txt);
    let cuerpo;
    if (t.origen) {
      cuerpo = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('div', { role: 'note', 'data-par-origen': '1', style: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 14, color: 'var(--text-strong)' } }, 'Las filas se editan en el ' + fuenteCat + '.'),
        h('div', { tabIndex: 0, role: 'region', 'aria-label': 'Filas de ' + (t.nombre || t.clave) + ' (solo lectura)', onFocus: anillo, onBlur: sinAnillo, style: { maxHeight: 320, overflow: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
          h('table', { style: { width: '100%', borderCollapse: 'collapse', minWidth: 520 } }, h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Filas de ' + (t.nombre || t.clave)),
            h('thead', null, h('tr', null, thR('Clave', 140), cols.map((c) => h('th', { key: c.clave, scope: 'col', style: Object.assign({}, TH, c.tipo === 'Número' ? { textAlign: 'right' } : {}) }, c.nombre || c.clave)))),
            h('tbody', null, filas.map((f, r) => h('tr', { key: r }, h('td', { style: Object.assign({}, TD, MONO) }, String(f.clave == null ? '' : f.clave)), cols.map((c) => h('td', { key: c.clave, style: Object.assign({}, TD, c.tipo === 'Número' ? { textAlign: 'right', fontVariantNumeric: 'tabular-nums' } : {}) }, f[c.clave] == null || f[c.clave] === '' ? '—' : numTxt(f[c.clave]))))))))); }
    else {
      cuerpo = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
        h('div', { tabIndex: 0, role: 'region', 'aria-label': 'Filas de ' + (t.nombre || t.clave), onFocus: anillo, onBlur: sinAnillo, style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
          h('table', { style: { width: '100%', borderCollapse: 'collapse', minWidth: 360 + cols.length * 170 } }, h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Filas de ' + (t.nombre || t.clave) + ': clave y ' + cols.map((c) => c.nombre || c.clave).join(', ')),
            h('thead', null, h('tr', null, thR('#', 44), thR('Clave', null), cols.map((c) => h('th', { key: c.clave, scope: 'col', style: Object.assign({}, TH, c.tipo === 'Número' ? { textAlign: 'right' } : {}) }, c.nombre || c.clave)), thR(h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acciones'), 120))),
            h('tbody', null, filas.map((f, r) => { const nom = String(f.clave || '').trim() || 'fila ' + (r + 1);
              return h('tr', { key: r, 'data-par-fila': i + ':' + r },
                h('td', { style: Object.assign({}, TD, { color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', paddingTop: 14 }) }, String(r + 1)),
                h('td', { style: Object.assign({}, TD, { minWidth: 160 }) }, h(Celda, { id: 'par-t' + i + '-f' + r + '-clave', aria: 'Clave de la fila ' + (r + 1), valor: f.clave, ro, roWhy, err: E['t' + i + 'f' + r + ':clave'], req: true, onCambio: (v) => set((T) => { T.filas[r].clave = v; }) })),
                cols.map((c) => h('td', { key: c.clave, style: Object.assign({}, TD, { minWidth: 150 }) }, h(Celda, { id: 'par-t' + i + '-f' + r + '-' + c.clave, aria: (c.nombre || c.clave) + ' de «' + nom + '»', valor: f[c.clave], num: c.tipo === 'Número', ro, roWhy, err: E['t' + i + 'f' + r + ':' + c.clave], onCambio: (v) => set((T) => { T.filas[r][c.clave] = v; }) }))),
                h('td', { style: Object.assign({}, TD, { whiteSpace: 'nowrap' }) }, h('div', { style: { display: 'flex', gap: 6, alignItems: 'center', paddingTop: 3 } },
                  h(BotonIcono, { aria: 'Subir «' + nom + '»', icono: iconoArriba, mover: 'up', off: ro || r === 0, offWhy: ro ? roWhy : 'Ya es la primera fila', onClick: () => mover(r, -1) }),
                  h(BotonIcono, { aria: 'Bajar «' + nom + '»', icono: iconoAbajo, mover: 'down', off: ro || r === filas.length - 1, offWhy: ro ? roWhy : 'Ya es la última fila', onClick: () => mover(r, 1) }),
                  h(BotonIcono, { aria: 'Quitar «' + nom + '»', icono: iconoQuitar, off: ro, offWhy: roWhy, onClick: () => quitar(r) })))); })))),
        h('div', null, boton('Agregar fila', { variant: 'secondary', size: 'sm', iconLeft: icono(iconoMas, 16), unavailableReason: ro ? roWhy : undefined, onClick: agregar }))); }
    const donde = h('div', { 'data-par-usos': t._clave0 || t.clave, style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('h4', { style: H4 }, 'Dónde se usa'), h(ListaUsos, { lista: uT, col: (u) => (u.catalogo ? 'catálogo «' + u.catalogo + '»' : 'TABLA, columna «' + u.refs.tablas.filter((x) => norm(x.tabla) === norm(t._clave0 || t.clave)).map((x) => x.columna).filter(Boolean).join('», «') + '»') }));
    return h('section', { 'aria-labelledby': hid, 'data-par-tabla': t._clave0 || t.clave, style: { display: 'flex', flexDirection: 'column', gap: 14, padding: '12px 16px 16px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } },
      encabezado, h('div', { id: bid, style: { display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 4, borderTop: '1px solid var(--border-subtle)' } }, datos, columnas, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('h4', { style: H4 }, 'Filas'), cuerpo), donde)); }

  function Panel(p) { const d = p.d, React = R(); const [b, setB] = React.useState(() => borrador(d.pc)); const [ab, setAb] = React.useState(() => MEM.ab || (d.abrir ? { [d.abrir]: true } : {})); /* RG-2p: al guardar, las tarjetas abiertas siguen abiertas */
    const [motivo, setMotivo] = React.useState(''); const [guardando, setGuardando] = React.useState(false); const [sucio, setSucio] = React.useState(false);
    const ro = d.admin !== true, roWhy = 'Solo el Administrador edita los parámetros de cálculo', U = usos(), E = validar(b), nE = Object.keys(E).length, aviso = (t) => { if (d.onAviso) d.onAviso(t); };
    const cambia = (fn) => { if (ro) return; setB((x) => { const y = cl(x); fn(y); return y; }); setSucio(true); };
    const cambios = sucio ? resumen(d.pc, b) : [], hay = cambios.length > 0;
    const guardar = () => { if (guardando || !hay || nE || !motivo.trim()) return; setGuardando(true); const pc = final(b), rs = cambios.length <= 3 ? cambios.join(' · ') : cambios.slice(0, 3).join(' · ') + ' y ' + (cambios.length - 3) + ' cambios más';
      Promise.resolve(d.onGuardar ? d.onGuardar(pc, motivo.trim(), rs) : { ok: true }).then((r) => { setGuardando(false); if (r && r.ok === false) return; setSucio(false); setMotivo(''); }, () => setGuardando(false)); };
    const descartar = () => { setB(borrador(d.pc)); setSucio(false); setMotivo(''); aviso('Se descartaron los cambios'); };
    const H = Array.isArray((d.pc || {}).historial) ? d.pc.historial : [], ult = H.length ? H[H.length - 1] : null, CO = (d.pc || {}).coincidencia || {};
    const intro = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 860 } },
      h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text-body)', textWrap: 'pretty' } }, 'En una fórmula, PARAMETRO("clave") da el valor de un parámetro y TABLA("tabla", {campo}, "columna"), el de la fila de la tabla que corresponde al campo. Lo que una fórmula usa no se elimina, y sus claves no cambian.'),
      CO.texto ? h('p', { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--text-muted)', textWrap: 'pretty' } }, 'Cómo se busca la fila: ' + CO.texto + '.') : null,
      ult ? h('p', { 'data-par-ultimo': '1', style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'Último cambio: ' + [ult.fecha, ult.persona, ult.motivo].filter(Boolean).join(' · ')) : null,
      ro ? h('div', { role: 'status', style: { padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 14, color: 'var(--text-body)' } }, roWhy + '.') : null);
    const motId = 'par-motivo', motErr = hay && !motivo.trim(), porQue = nE ? 'Corrige ' + plural(nE, 'valor marcado', 'valores marcados') : !motivo.trim() ? 'Escribe el motivo del cambio' : '';
    const barra = hay ? h('section', { 'aria-label': 'Cambios sin guardar', 'data-par-barra': '1', style: { position: 'sticky', top: 0, zIndex: 5, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '10px 16px', padding: '12px 16px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' } },
      h('div', { role: 'status', style: { flex: '1 1 260px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 } }, h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, plural(cambios.length, 'cambio sin guardar', 'cambios sin guardar')),
        h('span', { style: Object.assign({}, AYU, { overflowWrap: 'anywhere' }) }, cambios.slice(0, 2).join(' · ') + (cambios.length > 2 ? ' · …' : ''))),
      h('div', { style: { flex: '2 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 } }, h('label', { htmlFor: motId, style: LBL }, 'Motivo del cambio', h('span', { 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, ' *')),
        h('input', { id: motId, type: 'text', value: motivo, 'aria-required': 'true', onChange: (e) => setMotivo(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter') guardar(); }, onFocus: foco, onBlur: sinFoco(false), placeholder: 'Por qué cambian estos valores', style: inp(false, false) })),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, boton('Descartar', { variant: 'secondary', size: 'md', onClick: descartar }), boton('Guardar cambios', { variant: 'primary', size: 'md', loading: guardando, 'data-par-guardar': '1', unavailableReason: porQue || undefined, onClick: guardar }))) : null;
    void motErr;
    // Parámetros
    const parTh = (txt, w, num) => h('th', { scope: 'col', style: Object.assign({}, TH, w ? { width: w } : {}, num ? { textAlign: 'right' } : {}) }, txt);
    const params = h('section', { 'aria-labelledby': 'par-p-h', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 14px' } }, h('h2', { id: 'par-p-h', style: { margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-strong)' } }, 'Parámetros'), h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, plural(b.parametros.length, 'parámetro', 'parámetros') + ' · PARAMETRO("clave") da su valor')),
      h('div', { tabIndex: 0, role: 'region', 'aria-label': 'Parámetros de cálculo', onFocus: anillo, onBlur: sinAnillo, style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
        h('table', { style: { width: '100%', borderCollapse: 'collapse', minWidth: 960, tableLayout: 'fixed' } }, h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Parámetros de cálculo: clave, nombre, valor, unidad, fuente y nota; debajo de cada uno, dónde se usa'),
          h('thead', null, h('tr', null, parTh('Clave', 190), parTh('Nombre', null), parTh('Valor', 110, true), parTh('Unidad', 90), parTh('Fuente', 130), parTh('Nota', null), parTh(h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acciones'), 110))),
          b.parametros.length ? b.parametros.map((q, i) => { const uP = q._nuevo ? [] : deParam(U, q.clave), nom = q.clave || 'parámetro ' + (i + 1), set = (k) => (v) => cambia((x) => { x.parametros[i][k] = k === 'clave' ? v.trim() : v; });
            return h('tbody', { key: i, 'data-par-param': q.clave }, h('tr', null,
              h('td', { style: TD }, q._nuevo ? h(Celda, { id: 'par-p' + i + '-clave', aria: 'Clave del parámetro nuevo', valor: q.clave, mono: true, err: E['p' + i + ':clave'], req: true, onCambio: set('clave') }) : h('div', { style: Object.assign({}, MONO, { paddingTop: 9 }), 'data-solo-lectura': 'La clave del parámetro no cambia: las fórmulas lo nombran por ella', tabIndex: 0, onFocus: anillo, onBlur: sinAnillo }, q.clave)),
              h('td', { style: TD }, h(Celda, { id: 'par-p' + i + '-nombre', aria: 'Nombre de ' + nom, valor: q.nombre, ro, roWhy, err: E['p' + i + ':nombre'], req: true, onCambio: set('nombre') })),
              h('td', { style: TD }, h(Celda, { id: 'par-p' + i + '-valor', aria: 'Valor de ' + nom, valor: q.valor, num: true, ro, roWhy, err: E['p' + i + ':valor'], req: true, onCambio: set('valor') })),
              h('td', { style: TD }, h(Celda, { id: 'par-p' + i + '-unidad', aria: 'Unidad de ' + nom, valor: q.unidad, ro, roWhy, onCambio: set('unidad') })),
              h('td', { style: TD }, h(Celda, { id: 'par-p' + i + '-fuente', aria: 'Fuente de ' + nom, valor: q.fuente, ro, roWhy, onCambio: set('fuente') })),
              h('td', { style: TD }, h(Celda, { id: 'par-p' + i + '-nota', aria: 'Nota de ' + nom, valor: q.nota, ro, roWhy, onCambio: set('nota') })),
              h('td', { style: Object.assign({}, TD, { paddingTop: 7 }) }, boton('Eliminar', { variant: 'ghost', size: 'sm', 'aria-label': 'Eliminar ' + nom, unavailableReason: ro ? roWhy : uP.length ? motivoUso(uP, 'lo') : undefined, onClick: () => { cambia((x) => { x.parametros.splice(i, 1); }); aviso('Se eliminó «' + nom + '». Se guarda con «Guardar cambios»'); } }))),
              h('tr', { 'data-par-usos': q.clave }, h('td', { colSpan: 7, style: { padding: '0 10px 10px', fontSize: 13, color: 'var(--text-body)' } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '2px 8px', alignItems: 'baseline' } }, h('span', { style: LBL }, 'Dónde se usa:'), uP.length ? uP.map((u, j) => h('span', { key: j }, usoTxt(u) + (j < uP.length - 1 ? ' ·' : ''))) : h('span', { style: AYU }, 'Sin usos: ninguna fórmula lo nombra'))))); })
            : h('tbody', null, h('tr', null, h('td', { colSpan: 7, style: Object.assign({}, TD, { textAlign: 'center', color: 'var(--text-muted)', padding: 18 }) }, 'Todavía no hay parámetros.'))))),
      h('div', null, boton('Agregar parámetro', { variant: 'secondary', size: 'sm', iconLeft: icono(iconoMas, 16), unavailableReason: ro ? roWhy : undefined, onClick: () => { const n = b.parametros.length; cambia((x) => { x.parametros.push({ clave: '', nombre: '', valor: '', unidad: '', fuente: '', nota: '', _nuevo: true }); }); setTimeout(() => { const el = document.getElementById('par-p' + n + '-clave'); if (el) el.focus(); }, 30); } })));
    // Tablas
    const tablas = h('section', { 'aria-labelledby': 'par-t-h', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 14px' } }, h('h2', { id: 'par-t-h', style: { margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-strong)' } }, 'Tablas'), h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, plural(b.tablas.length, 'tabla', 'tablas') + ' · TABLA("tabla", {campo}, "columna") da el valor de la fila del campo')),
      b.tablas.length ? b.tablas.map((t, i) => h(Tabla, { key: (t._clave0 || 'n') + i, t, i, U, E, ro, roWhy, cambia, aviso, abierta: !!ab[t._clave0 || t.clave], abrir: (on) => setAb((x) => (MEM.ab = Object.assign({}, x, { [t._clave0 || t.clave]: on }))) }))
        : h('div', { role: 'status', style: { padding: 24, border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 15 } }, 'Todavía no hay tablas.'));
    return h('div', { 'data-par-panel': '1', style: { display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 } }, intro, barra, params, tablas); }

  function SiriusParametrosCalculo(p) { const d = p && p.datos; if (!R() || !d || typeof d !== 'object') return null;
    if (!d.pc) return h('div', { role: 'status', style: { padding: 24, border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 15 } }, 'La base todavía no trae Parámetros de cálculo (SQL 197).');
    return h(Panel, { d, key: 'rev-' + (d.rev || 0) }); }
  W.SiriusParametrosCalculo = SiriusParametrosCalculo;
  W.SiriusParametrosCalculoUsos = { usos, usoTxt, deTabla, deColumna, deParam };
})();
