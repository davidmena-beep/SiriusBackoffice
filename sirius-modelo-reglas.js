// SIRIUS · Modelos de calificación › criterio con forma «Condición»: editor de reglas por fila (v1.0 · etapa RG-3a · SQL 201 · 13/12/2026).
// Cada fila de la tabla es una regla { cuando, p, prov, manual, si: { une: 'todas' | 'alguna', conds: [{ k, op, vals | v | campo }] } | null }; la primera que se cumple da el
// puntaje y la última, «En otro caso» (si = null), es obligatoria. Campos, opciones y secciones que se repiten salen de la versión ligada del formulario (datos.campos).
// datos: { k, crit: { id, tabla, evalua, campos }, campos: [{ k, l, t, opts, rep, sec }], ptsDe(p) → texto, aRef(texto) → p | null, max: texto, on(cambios) }.
// on({ tabla, evalua, campos }): Modelos lo guarda en el criterio (crea el Borrador si el modelo está vigente). Componentes del sistema de diseño: Button y Badge.
(function () {
  'use strict';
  const W = window; if (W.SiriusModeloReglas) return;
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const R = () => W.React;
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const OPS = [['es', 'es'], ['no es', 'no es'], ['incluye alguno', 'incluye alguno de'], ['tiene valor', 'tiene valor'], ['vacío', 'está vacío'], ['>=', '≥'], ['<=', '≤'], ['>', '>'], ['<', '<'], ['=', '=']];
  const NUM_OPS = ['>=', '<=', '>', '<', '='], SIN_VALOR = ['tiene valor', 'vacío'], NUM_T = ['Número', 'Moneda', 'Cálculo'];
  const LBL = { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' };
  const AYU = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' };
  const SR = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' };
  const ctl = (err) => ({ width: '100%', minWidth: 0, height: 36, padding: '0 8px', border: '1.5px solid ' + (err ? 'var(--color-danger)' : 'var(--input-outlined-border)'), borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 13, color: 'var(--text-strong)', boxSizing: 'border-box' });
  const foco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--color-brand)'; s.boxShadow = '0 0 0 3px var(--cyan-100)'; s.outline = 'none'; };
  const sinFoco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--input-outlined-border)'; s.boxShadow = 'none'; };
  const anillo = (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; };
  const sinAnillo = (e) => { e.currentTarget.style.outline = 'none'; };
  const cl = (x) => JSON.parse(JSON.stringify(x == null ? null : x));
  const icono = (d) => h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d }));
  const I = { up: 'm18 15-6-6-6 6', down: 'm6 9 6 6 6-6', x: 'M18 6 6 18 M6 6l12 12', mas: 'M12 5v14 M5 12h14' };
  let uid = 0;
  const boton = (txt, o) => { const DS = NS(); return DS.Button ? h(DS.Button, Object.assign({ variant: 'ghost', size: 'sm' }, o), txt) : h('button', { type: 'button', onClick: o.onClick }, txt); };
  function BotonIcono(p) { const off = !!p.why; return h('button', { type: 'button', 'aria-label': p.aria, 'aria-disabled': off ? 'true' : undefined, 'data-motivo': off ? p.why : undefined, 'data-regla-accion': p.accion || undefined, onClick: off ? undefined : p.onClick, onFocus: anillo, onBlur: sinAnillo,
    style: { width: 28, height: 28, flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: 'var(--radius-sm)', background: 'transparent', color: off ? 'var(--neutral-400, #A3ADBA)' : 'var(--text-strong)', cursor: off ? 'not-allowed' : 'pointer', padding: 0 } }, icono(p.icono)); }
  function Segmento(p) { return h('div', { role: 'radiogroup', 'aria-label': p.aria, style: { display: 'inline-flex', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', flex: '0 0 auto' } },
    p.opciones.map((o, j) => { const on = o.v === p.valor; return h('button', { key: o.v, type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', 'data-seg-op': o.v, onClick: () => { if (!on) p.onCambio(o.v); }, onFocus: anillo, onBlur: sinAnillo,
      onKeyDown: (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = p.opciones[(j + (e.key === 'ArrowRight' ? 1 : -1) + p.opciones.length) % p.opciones.length]; p.onCambio(n.v); } },
      style: { height: 30, padding: '0 12px', border: 'none', borderLeft: j ? '1.5px solid var(--border-default)' : 'none', background: on ? 'var(--color-brand)' : '#FFFFFF', color: on ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' } }, o.l); })); }

  // Texto «Cuando» generado de la regla: «¿Tiene extintores? es No y Mantenimiento es Vigente con etiqueta».
  function textoRegla(si, CM) { if (!si) return 'En otro caso'; const lab = (k) => (CM[k] && CM[k].l) || k, op = (o) => (OPS.find((x) => x[0] === o) || [o, o])[1];
    const cs = (si.conds || []).map((c) => { if (SIN_VALOR.indexOf(c.op) >= 0) return lab(c.k) + ' ' + op(c.op); if (c.campo) return lab(c.k) + ' ' + op(c.op) + ' ' + lab(c.campo);
      const L = Array.isArray(c.vals) ? c.vals : c.v != null && c.v !== '' ? [c.v] : []; return lab(c.k) + ' ' + op(c.op) + ' ' + (L.length > 1 ? L.slice(0, -1).join(', ') + ' o ' + L[L.length - 1] : L[0] || '…'); });
    return cs.join(si.une === 'alguna' ? ' o ' : ' y ') || 'Sin condiciones'; }

  function Condicion(p) { const c = p.c, CM = p.CM, f = CM[c.k], esNum = NUM_OPS.indexOf(c.op) >= 0, sinV = SIN_VALOR.indexOf(c.op) >= 0, id = p.id, opts = f && (f.opts || []).length ? f.opts : null, errK = !f;
    const set = (patch) => p.onCambio(Object.assign({}, c, patch));
    const campoSel = (val, onCh, aria, idc, err) => h('select', { id: idc, value: val || '', 'aria-label': aria, 'aria-invalid': err ? 'true' : undefined, onChange: (e) => onCh(e.target.value), onFocus: foco, onBlur: sinFoco, style: ctl(err) },
      [h('option', { key: '', value: '' }, 'Elige un campo')].concat(val && !CM[val] ? [h('option', { key: '__x', value: val }, val + ' (no está en la versión)')] : []).concat(p.grupos.map((g) => h('optgroup', { key: g.nombre, label: g.nombre }, g.items.map((x) => h('option', { key: x.k, value: x.k }, x.l + ' · ' + x.k))))));
    let valor = null;
    if (!sinV && esNum) { const otro = !!c.campo; valor = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
      h(Segmento, { aria: 'Comparar con', valor: otro ? 'campo' : 'valor', opciones: [{ v: 'valor', l: 'Valor' }, { v: 'campo', l: 'Otro campo' }], onCambio: (v) => set(v === 'campo' ? { campo: c.campo || '', v: undefined, vals: undefined } : { campo: undefined, v: '' }) }),
      otro ? campoSel(c.campo, (v) => set({ campo: v }), 'Otro campo de la condición', id + '-campo', !!c.campo && !CM[c.campo]) : h('input', { type: 'text', inputMode: 'decimal', 'aria-label': 'Valor de la condición', value: c.v == null ? '' : String(c.v), onChange: (e) => set({ v: e.target.value.trim() === '' ? '' : (isNaN(Number(e.target.value.replace(',', '.'))) ? e.target.value : Number(e.target.value.replace(',', '.'))) }), onFocus: foco, onBlur: sinFoco, style: Object.assign(ctl(false), { width: 120 }) })); }
    else if (!sinV && opts) { const L = Array.isArray(c.vals) ? c.vals : [];
      valor = h('div', { role: 'group', 'aria-label': 'Valores de la condición', style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, opts.concat(L.filter((x) => opts.indexOf(x) < 0)).map((o) => { const on = L.indexOf(o) >= 0, fuera = opts.indexOf(o) < 0;
        return h('button', { key: o, type: 'button', 'aria-pressed': on ? 'true' : 'false', onClick: () => set({ vals: on ? L.filter((x) => x !== o) : L.concat(o), v: undefined }), onFocus: anillo, onBlur: sinAnillo, title: fuera ? 'No es una opción del campo' : undefined,
          style: { minHeight: 28, padding: '3px 10px', border: '1.5px solid ' + (fuera ? 'var(--color-danger)' : on ? 'var(--color-brand)' : 'var(--border-default)'), borderRadius: 999, background: on ? 'var(--color-brand-wash)' : '#FFFFFF', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 12, fontWeight: on ? 700 : 500, cursor: 'pointer', textAlign: 'left' } }, o); })); }
    else if (!sinV) valor = h('input', { type: 'text', 'aria-label': 'Valores de la condición (separados por coma)', value: (Array.isArray(c.vals) ? c.vals : c.v != null ? [c.v] : []).join(', '), placeholder: 'Valores separados por coma', onChange: (e) => set({ vals: e.target.value.split(',').map((x) => x.trim()).filter(Boolean), v: undefined }), onFocus: foco, onBlur: sinFoco, style: ctl(false) });
    return h('li', { 'data-regla-cond': p.i, style: { display: 'flex', flexDirection: 'column', gap: 6, padding: 8, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--neutral-050, #F7F9FB)' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 6 } }, h('span', { style: Object.assign({}, AYU, { flex: 1, fontWeight: 700 }) }, p.i ? (p.une === 'alguna' ? 'o' : 'y') : 'Si'), h(BotonIcono, { aria: 'Quitar la condición ' + (p.i + 1), icono: I.x, accion: 'quitar-cond', onClick: p.onQuitar })),
      campoSel(c.k, (v) => set({ k: v, vals: [], v: undefined, campo: undefined }), 'Campo de la condición ' + (p.i + 1), id + '-k', errK),
      errK && c.k ? h('span', { role: 'status', style: { fontSize: 12, color: 'var(--color-danger)' } }, 'El campo ' + c.k + ' no está en ' + p.version) : null,
      h('select', { 'aria-label': 'Operador de la condición ' + (p.i + 1), value: c.op || 'es', onChange: (e) => { const op = e.target.value; set(NUM_OPS.indexOf(op) >= 0 ? { op, vals: undefined, v: c.v != null && !Array.isArray(c.v) ? c.v : '' } : SIN_VALOR.indexOf(op) >= 0 ? { op, vals: undefined, v: undefined, campo: undefined } : { op, v: undefined, campo: undefined, vals: Array.isArray(c.vals) ? c.vals : [] }); }, onFocus: foco, onBlur: sinFoco, style: ctl(false) },
        OPS.filter((o) => NUM_OPS.indexOf(o[0]) < 0 || !f || NUM_T.indexOf(f.t) >= 0 || NUM_OPS.indexOf(c.op) >= 0).map((o) => h('option', { key: o[0], value: o[0] }, o[1]))),
      valor); }

  function Regla(p) { const t = p.t, i = p.i, CM = p.CM, otro = !t.si, n = p.n, conds = otro ? [] : t.si.conds || [], id = p.id + '-r' + i, auto = textoRegla(t.si, CM);
    const set = (fn) => { const x = cl(t); fn(x); const autoAntes = textoRegla(t.si, CM); if (!x.cuando || x.cuando === autoAntes) x.cuando = textoRegla(x.si, CM); p.onCambio(x); };
    return h('li', { 'data-regla': otro ? 'otro' : i, style: { display: 'flex', flexDirection: 'column', gap: 8, padding: 10, border: '1px solid ' + (otro ? 'var(--border-default)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-md)', background: '#FFFFFF' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 6 } }, h('span', { style: Object.assign({}, LBL, { flex: 1 }) }, otro ? 'En otro caso' : 'Regla ' + (i + 1)),
        otro ? [h('span', { key: 'o', style: AYU }, 'Obligatoria · va al final'), h(BotonIcono, { key: 'x', aria: 'Quitar la fila «En otro caso»', icono: I.x, accion: 'quitar', onClick: p.onQuitar })] : [h(BotonIcono, { key: 'u', aria: 'Subir la regla ' + (i + 1), icono: I.up, accion: 'subir', why: i === 0 ? 'Ya es la primera regla' : '', onClick: () => p.onMover(-1) }),
          h(BotonIcono, { key: 'd', aria: 'Bajar la regla ' + (i + 1), icono: I.down, accion: 'bajar', why: i >= n - 1 ? '«En otro caso» va siempre al final' : '', onClick: () => p.onMover(1) }), h(BotonIcono, { key: 'x', aria: 'Quitar la regla ' + (i + 1), icono: I.x, accion: 'quitar', onClick: p.onQuitar })]),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 8 } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('label', { htmlFor: id + '-p', style: LBL }, 'Puntos'), t.manual ? h('span', { style: AYU }, 'Manual con justificación') : h('input', { id: id + '-p', key: id + '-p-' + p.pts, type: 'text', inputMode: 'decimal', defaultValue: p.pts, 'data-regla-pts': otro ? 'otro' : i, onBlur: (e) => { const v = p.aRef(e.target.value); if (v == null) { e.target.value = p.pts; return; } if (Math.abs(v - (t.p || 0)) > 1e-9) p.onCambio(Object.assign(cl(t), { p: v })); }, onFocus: foco, style: Object.assign(ctl(p.ptsErr), { width: 80, fontWeight: 700, textAlign: 'right' }) })),
        otro ? null : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('span', { style: LBL, id: id + '-une' }, 'Une'), h(Segmento, { aria: 'Une las condiciones de la regla ' + (i + 1), valor: t.si.une === 'alguna' ? 'alguna' : 'todas', opciones: [{ v: 'todas', l: 'Todas' }, { v: 'alguna', l: 'Alguna' }], onCambio: (v) => set((x) => { x.si.une = v; }) }))),
      otro ? null : h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, conds.map((c, j) => h(Condicion, { key: j, c, i: j, une: t.si.une, CM, grupos: p.grupos, version: p.version, id: id + '-c' + j, onCambio: (nc) => set((x) => { x.si.conds[j] = nc; }), onQuitar: () => set((x) => { x.si.conds.splice(j, 1); }) }))),
      otro ? null : (conds.length ? null : h('span', { role: 'status', style: { fontSize: 12, color: 'var(--color-danger)' } }, 'Agrega al menos una condición')),
      otro ? null : h('span', { style: { display: 'flex' } }, boton('Agregar condición', { variant: 'ghost', size: 'sm', 'data-regla-agregar-cond': i, onClick: () => set((x) => { x.si.conds.push({ k: '', op: 'es', vals: [] }); }) })),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('label', { htmlFor: id + '-cu', style: LBL }, 'Cuando'),
        h('div', { style: { display: 'flex', gap: 6, alignItems: 'center' } }, h('input', { id: id + '-cu', key: id + '-cu-' + (t.cuando || ''), type: 'text', defaultValue: t.cuando || '', onBlur: (e) => { const v = e.target.value.trim(); if (v !== (t.cuando || '')) p.onCambio(Object.assign(cl(t), { cuando: v || auto })); }, onFocus: foco, style: ctl(false) }),
          otro || t.cuando === auto ? null : boton('Generar', { variant: 'ghost', size: 'sm', 'aria-label': 'Generar el texto de la regla ' + (i + 1) + ' desde sus condiciones', onClick: () => p.onCambio(Object.assign(cl(t), { cuando: auto })) })),
        otro || t.cuando === auto ? null : h('span', { style: AYU }, 'Texto editado. Desde la regla: «' + auto + '»'))); }

  function Editor(p) { const d = p.d, React = R(), idRef = React.useRef(null); if (!idRef.current) idRef.current = 'mr' + (++uid); const id = idRef.current;
    const CM = {}; (d.campos || []).forEach((f) => { CM[f.k] = f; }); const grupos = []; (d.campos || []).forEach((f) => { let g = grupos.find((x) => x.nombre === f.sec); if (!g) { g = { nombre: f.sec, items: [] }; grupos.push(g); } g.items.push(f); });
    const tabla = (d.crit.tabla || []).slice(), iOtro = tabla.findIndex((t) => !t.si), reglas = tabla.filter((t) => !!t.si), otro = iOtro >= 0 ? tabla[iOtro] : null;
    const guardar = (nuevas, o) => { const out = nuevas.concat(o === undefined ? (otro ? [otro] : []) : o ? [o] : []); d.on({ tabla: out }); };
    const usados = [...new Set([].concat(...reglas.map((t) => (t.si.conds || []).map((c) => c.k).concat((t.si.conds || []).map((c) => c.campo)))).filter(Boolean))];
    const repUsados = usados.filter((k) => CM[k] && CM[k].rep), evalua = d.crit.evalua === 'Por fila' ? 'Por fila' : 'Una vez';
    return h('div', { 'data-modelo-reglas': d.crit.id, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      h('div', { style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } }, h('span', { style: LBL }, 'Reglas'), h('span', { style: AYU }, 'Máximo ' + d.max)),
      h('span', { style: AYU }, 'Se revisan en orden: la primera que se cumple da el puntaje.'),
      repUsados.length ? h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, h('span', { style: LBL, id: id + '-ev' }, 'Evalúa'),
        h(Segmento, { aria: 'Cómo se evalúa el criterio', valor: evalua, opciones: [{ v: 'Por fila', l: 'Por fila' }, { v: 'Una vez', l: 'Una vez' }], onCambio: (v) => d.on({ evalua: v }) }),
        h('span', { style: Object.assign({}, AYU, { flexBasis: '100%' }) }, evalua === 'Por fila' ? 'Cada ' + (CM[repUsados[0]].rep || 'fila') + ' se evalúa sola y se combinan con «Combinación de instancias».' : 'Una sola evaluación con todas las filas.')) : null,
      h('ol', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 } },
        reglas.map((t, i) => h(Regla, { key: id + i + ':' + reglas.length, t, i, n: reglas.length, CM, grupos, version: d.version, id, pts: d.ptsDe(t.p || 0), ptsErr: (t.p || 0) > d.ref + 1e-6, aRef: d.aRef,
          onCambio: (x) => { const L = reglas.slice(); L[i] = x; guardar(L); }, onQuitar: () => { const L = reglas.slice(); L.splice(i, 1); guardar(L); }, onMover: (dd) => { const j = i + dd; if (j < 0 || j >= reglas.length) return; const L = reglas.slice(); const x = L[i]; L[i] = L[j]; L[j] = x; guardar(L); } })),
        otro ? h(Regla, { key: id + 'otro', t: otro, i: reglas.length, n: reglas.length, CM, grupos, version: d.version, id, pts: d.ptsDe(otro.p || 0), ptsErr: false, aRef: d.aRef, onCambio: (x) => guardar(reglas, x), onQuitar: () => guardar(reglas, null), onMover: () => {} }) : null),
      otro ? null : h('div', { role: 'alert', 'data-regla-falta-otro': '1', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--red-100, #FDECEA)', color: 'var(--text-strong)', fontSize: 13 } },
        'Falta la fila «En otro caso»: es obligatoria y da el puntaje cuando ninguna regla se cumple.', h('span', { style: { display: 'flex' } }, boton('Agregar «En otro caso»', { variant: 'secondary', size: 'sm', onClick: () => guardar(reglas, { cuando: 'En otro caso', p: 0, prov: false, manual: false, si: null }) }))),
      h('span', { style: { display: 'flex' } }, boton('Agregar regla', { variant: 'ghost', size: 'sm', 'data-regla-agregar': '1', onClick: () => guardar(reglas.concat({ cuando: '', p: 0, prov: false, manual: false, si: { une: 'todas', conds: [{ k: '', op: 'es', vals: [] }] } })) }))); }

  function SiriusModeloReglas(p) { const d = p && p.datos; if (!R() || !d || !d.crit) return null; return h(Editor, { d }); }
  W.SiriusModeloReglas = SiriusModeloReglas; W.SiriusModeloReglasTexto = textoRegla;
})();
