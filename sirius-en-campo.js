// SIRIUS · «Se pide durante la inspección» por modalidad (v2.0 · etapa FM-7 · SQL 152 · 06/12/2026; v1.0 · etapa FM-3 · DEC-349 · SQL 143 · 04/12/2026).
// La base guarda en cada campo de Formularios: campo = { P, V, A } con 'clave' | 'opcional' | null (P = Presencial, app del inspector; V = Virtual guiada,
// la videollamada desde el Back-office; A = Autoinspección, el cliente en su celular). Documental no tiene captura.
//   · clave: se pide durante la inspección y no se puede terminar sin él (en A: el cliente debe llenarlo).
//   · opcional: se pide; si queda vacío, lo completa quien completa el informe.
//   · null (No): lo completa quien completa el informe.
// v2.0 (FM-7 · SQL 152): se retiró «Criterio del app» (un 'criterio' guardado se lee como No: la app del inspector reconoce sola la decisión y la observación)
//   y se agregó A. En A solo se pide al cliente una grilla (Opcional · No; las de averías quedan en No: las registra quien completa el informe) y los
//   campos ligados a una grilla («Mostrar si … tiene al menos una fila», Clave · Opcional · No); los demás campos quedan en No. La autoinspección pide un
//   campo al cliente si by.A = 'Cliente' y, con campo.A, si es clave u opcional; el obligatorio para el cliente es campo.A = 'clave'.
//   Componentes: Selector (lista), Segmentos (Clave · Opcional · No), Resumen, Tabla («Se pide durante la inspección» de la sección) y PorModalidad
//   (sección «Por modalidad» del panel del campo: «En el informe» Obligatorio · Opcional · No aplica y «Se pide durante la inspección»).
// «Obligatorio» (req) no cambia: sigue mandando al completar el informe. Reglas por tipo en P y V: Grilla y Cálculo quedan en No sin poder cambiarse;
// Foto solo Clave o No (la firma de quien atiende). Al guardar o publicar un formulario que use la captura, todos sus campos llevan campo { P, V, A }
// (null sin valor); si ningún campo la trae, la base conserva la de la versión anterior.
// v2.2 · RG-10b · SQL 231 (19/12/2026): la tabla recibe na { tipos, ver, mapa, heredado, cond, ro, roWhy, cuenta, enSeccion, onCambio(clave, lista) }: columna «No aplica en»
//   (SiriusNoAplicaSelector, sirius-perfil-riesgo.js) y, con «Ver como» un tipo, las filas que no aplican atenuadas y el contador.
// v2.1 · RG-8a · SQL 227 (18/12/2026): Presencial guarda también 'criterio' («Criterio del inspector», de «Quién lo llena») y, en las versiones con «Secuencia de la app»
//   (versión.pasosApp), las grillas que no son de averías pueden ser Clave u Opcional (la app V8.7 las pide dentro de su sección). opciones(x, M, { grillas: true }).
// v1.1 · FM-5 (05/12/2026): la tabla muestra bajo el nombre el «Mostrar si» del campo (SiriusVis.corto: «Se muestra si Extras tiene filas»).
(function () {
  'use strict';
  const W = window; if (W.SiriusEnCampo && W.SiriusEnCampo.__v >= 2.2) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); };
  const MODS = [['P', 'Presencial'], ['V', 'Virtual guiada'], ['A', 'Autoinspección']];
  const SUB = { P: 'app del inspector', V: 'videollamada', A: 'cliente' };
  const NOMBRE = { clave: 'Clave', opcional: 'Opcional', criterio: 'Criterio del inspector', '': 'No' };
  const AYUDA = { P: { clave: 'El inspector lo confirma o llena en el lugar y no puede terminar sin él.', opcional: 'El inspector lo ve en el lugar; si lo deja vacío, lo completa quien completa el informe.' },
    V: { clave: 'Se pide en la videollamada; sin él no se termina.', opcional: 'Se pide en la videollamada; si queda vacío, lo completa quien completa el informe.' },
    A: { clave: 'El cliente debe llenarlo en su celular.', opcional: 'El cliente puede llenarlo; si no, lo completa quien completa el informe.' } };
  const AYUDA_NO = 'Lo completa quien completa el informe.';
  const clave = (x) => (x && (x.key || x.k)) || '', tipo = (x) => (x && (x.type || x.t)) || '', nomMod = (M) => (MODS.find((m) => m[0] === M) || [M, M])[1];
  const esGrilla = (x) => tipo(x) === 'Grilla', esLigado = (x) => !!(x && x.vis && x.vis.k && x.vis.op === 'conFilas'), esAverias = (x) => esGrilla(x) && /averia/i.test(clave(x));
  function esCriterio() { return false; } /* v2.0: ya no hay «Criterio del app» */
  // Valores que admite el campo en la modalidad ('' = No). Sin M, los de Presencial (compatibilidad).
  function opciones(x, M, o) { const m = M || 'P';
    if (m === 'A') { if (esAverias(x)) return ['']; if (esGrilla(x)) return ['opcional', '']; if (esLigado(x)) return ['clave', 'opcional', '']; return ['']; }
    const t = tipo(x); if (t === 'Grilla' && m === 'P' && o && o.grillas && !esAverias(x)) return ['clave', 'opcional', '']; /* RG-8a */ if (t === 'Grilla' || t === 'Cálculo') return ['']; if (t === 'Foto') return ['clave', '']; return ['clave', 'opcional', '']; }
  function fijoNo(x, M, o) { return opciones(x, M, o).length === 1; }
  function porQueFijo(x, M) { const m = M || 'P', t = tipo(x);
    if (m === 'A') { if (esAverias(x)) return 'Las averías las registra quien completa el informe.'; if (!esGrilla(x) && !esLigado(x)) return 'La autoinspección solo le pide al cliente grillas y sus campos ligados.'; return ''; }
    if (t === 'Grilla') return 'Las grillas no se eligen aquí: Extras y Averías van siempre en el app.'; if (t === 'Cálculo') return 'Un cálculo no se llena en el lugar: queda en «No».'; return ''; }
  function corto(x, M) { return M === 'A' && fijoNo(x, 'A') ? (esAverias(x) ? 'las registra quien completa' : 'solo grillas y sus campos') : ''; }
  // RG-8a: en Presencial, 'criterio' («Criterio del inspector») y una grilla (no de averías) Clave u Opcional se conservan: los guarda «Quién lo llena».
  function valido(x, M, v) { if (!v) return null; const t = tipo(x); if (M === 'P' && v === 'criterio') return ['Grilla', 'Cálculo', 'Foto', 'Espejo'].indexOf(t) < 0 ? v : null; if (M === 'P' && t === 'Grilla' && !esAverias(x) && (v === 'clave' || v === 'opcional')) return v;
    return v !== 'criterio' && opciones(x, M).indexOf(v) >= 0 ? v : null; }
  function valor(x, M) { const c = x && x.campo; return c && typeof c === 'object' ? valido(x, M, c[M]) : null; }
  function nombre(v) { return NOMBRE[v || ''] || 'No'; }
  function ayuda(M, v) { return (v && AYUDA[M] && AYUDA[M][v]) || AYUDA_NO; }
  function trae(x) { return !!(x && x.campo && typeof x.campo === 'object'); }
  function usa(campos) { return (campos || []).some(trae); }
  // campo completo de un campo: P, V y A siempre presentes (null sin valor); lo que no admite el tipo, o 'criterio', queda en null.
  function completo(x) { return { P: valor(x, 'P'), V: valor(x, 'V'), A: valor(x, 'A') }; }
  // Todos los campos de la lista con campo completo, si alguno la trae. Devuelve cuántos cambiaron (0 si el formulario no usa la captura).
  function normalizar(campos) { const L = campos || []; if (!usa(L)) return 0; let n = 0; L.forEach((x) => { const c = completo(x); if (JSON.stringify(x.campo) !== JSON.stringify(c)) n++; x.campo = c; }); return n; }
  // Valor inicial de los datos del prototipo (la base ya lo trae, SQL 143 y 152). P y V desde «Cómo se llena» (DEC-186): se pide en el lugar lo que la
  // plantilla marca en Campo o Ambos y no es automático; Clave si es obligatorio para terminar la visita, si no Opcional. La firma (Foto) es Clave solo en P.
  // A: para una grilla o un campo ligado a una grilla que el cliente llena (by.A = 'Cliente'): Clave para un ligado obligatorio en A, si no Opcional.
  function inicialA(x) { if (!(esGrilla(x) || esLigado(x)) || esAverias(x) || !(x.by && x.by.A === 'Cliente')) return null; return esLigado(x) && x.req && x.req.A ? 'clave' : 'opcional'; }
  const CRIT = /(^|_)(decision_inspector|motivos?_no_asegurable|motivo_envio_a_calificacion|observacion_general)$/; /* los que antes eran «Criterio del app»: quedan en null (SQL 152) */
  function inicial(x) { const ll = x && x.llenado, A = inicialA(x || {}); if (tipo(x) === 'Grilla' || tipo(x) === 'Cálculo' || CRIT.test(clave(x))) return { P: null, V: null, A };
    if (!ll) return { P: null, V: null, A }; const en = (ll.donde === 'Campo' || ll.donde === 'Ambos') && ll.como !== 'auto'; if (!en) return { P: null, V: null, A };
    if (tipo(x) === 'Foto') return { P: 'clave', V: null, A };
    const v = ll.obligatorio === 'terminar' ? 'clave' : 'opcional'; return { P: v, V: v, A }; }
  // Agrega campo a todos los campos de la lista si ninguno la trae, alguno tiene «Cómo se llena» y al menos uno queda con captura. Devuelve true si la agregó.
  function sembrar(campos) { const L = campos || []; if (!L.length || usa(L) || !L.some((x) => x && x.llenado)) return false; const I = L.map(inicial); if (!I.some((c) => c.P || c.V || c.A)) return false; L.forEach((x, i) => { x.campo = I[i]; }); return true; }
  function cuenta(campos, M) { const o = { clave: 0, opcional: 0, grillas: 0, campos: 0 }; (campos || []).forEach((x) => { const v = valor(x, M); if (!v) return; o[v]++; if (M === 'A') { if (esGrilla(x)) o.grillas++; else o.campos++; } }); return o; }
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  // «Presencial: 14 clave · 2 opcionales» · «Autoinspección: 2 grillas · 1 campo»
  function resumen(campos, M) { const c = cuenta(campos, M), p = [];
    if (M === 'A') { if (c.grillas) p.push(pl(c.grillas, 'grilla', 'grillas')); if (c.campos) p.push(pl(c.campos, 'campo', 'campos')); }
    else { if (c.clave) p.push(c.clave + ' clave'); if (c.opcional) p.push(pl(c.opcional, 'opcional', 'opcionales')); }
    return nomMod(M) + ': ' + (p.length ? p.join(' · ') : 'ninguno'); }
  function texto(x) { const c = completo(x); return MODS.map(([k, l]) => l + ' ' + nombre(c[k])).join(' · '); }

  const selSt = (dis) => ({ width: '100%', minWidth: 0, height: 34, padding: '0 6px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF',
    fontFamily: 'var(--font-brand)', fontSize: 13, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer' });
  // Un selector (lista): Clave · Opcional · No (según el tipo del campo y la modalidad).
  function Selector(p) { const x = p.campo || {}, M = p.mod, cur = p.forzarNo ? '' : (valor(x, M) || ''), ops0 = opciones(x, M, p.opc), ops = cur && ops0.indexOf(cur) < 0 ? [cur].concat(ops0) : ops0 /* RG-8a: «Criterio del inspector» */, fijo = ops.length === 1, dis = !!p.ro || fijo || !!p.forzarNo;
    const why = p.ro ? (p.roWhy || 'Solo lectura') : p.forzarNo ? 'No aplica en el informe: no se pide durante la inspección.' : fijo ? porQueFijo(x, M) : undefined;
    const etq = 'Se pide durante la inspección · ' + nomMod(M) + ' · ' + (x.label || x.l || clave(x));
    return h('select', { 'aria-label': etq, 'data-en-campo': clave(x) + ':' + M, value: cur, disabled: dis, title: why, 'aria-describedby': p.describedBy,
      onChange: (e) => { if (!dis && p.onCambio) p.onCambio(clave(x), M, e.target.value || null); }, onClick: (e) => e.stopPropagation(), style: selSt(dis) },
      (p.forzarNo ? [''] : ops).map((v) => h('option', { key: v || 'no', value: v }, nombre(v)))); }
  // Control segmentado (radiogroup) con foco visible.
  const segCss = '.sec-seg button:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px;position:relative;z-index:1}';
  function Segmentos(p) { const L = p.opciones || [], dis = !!p.disabled;
    return h('div', { role: 'radiogroup', 'aria-label': p.ariaLabel, 'data-seg': p.dataSeg || '', className: 'sec-seg', title: dis ? p.why : undefined,
      style: { display: p.lleno ? 'flex' : 'inline-flex', width: p.lleno ? '100%' : undefined, boxSizing: 'border-box', flexWrap: 'nowrap', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: dis ? 'var(--surface-subtle)' : '#FFFFFF', maxWidth: '100%' } },
      L.map((o, i) => { const on = o.v === p.valor; return h('button', { key: o.v || 'no', type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', disabled: dis, 'data-seg-v': o.v || 'no',
        onClick: () => { if (!dis && !on && p.onElegir) p.onElegir(o.v); },
        onKeyDown: (e) => { if (dis) return; const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault(); const j = (i + d + L.length) % L.length; if (p.onElegir) p.onElegir(L[j].v); const sib = e.currentTarget.parentNode.children[j]; if (sib) setTimeout(() => sib.focus(), 0); },
        tabIndex: on || (!L.some((z) => z.v === p.valor) && i === 0) ? 0 : -1,
        style: { flex: p.lleno ? '1 1 0' : undefined, minWidth: 0, padding: '7px 8px', border: 0, borderLeft: i ? '1px solid var(--input-outlined-border)' : 0, background: on ? (dis ? 'var(--neutral-300)' : 'var(--color-brand)') : 'transparent', color: on ? '#FFFFFF' : dis ? 'var(--text-muted)' : 'var(--text-strong)',
          fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: on ? 700 : 400, cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap' } }, o.l); })); }
  // Resumen por modalidad, arriba de la tabla.
  function Resumen(p) { const mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k));
    if (!mods.length) return h('p', { 'data-en-campo-resumen': '', style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'El formulario no usa Presencial, Virtual guiada ni Autoinspección: no se pide nada durante la inspección.');
    return h('div', { 'data-en-campo-resumen': '', style: { display: 'flex', flexWrap: 'wrap', gap: '4px 6px', fontSize: 13, color: 'var(--text-body)' } },
      p.conTitulo ? h('span', { style: { color: 'var(--text-body)' } }, 'Se pide durante la inspección ·') : null,
      mods.map((k, i) => h('span', { key: k, 'data-en-campo-resumen-mod': k, style: { fontWeight: 600, color: 'var(--text-strong)' } }, resumen(p.todos || [], k) + (i < mods.length - 1 ? ' ·' : '')))); }
  const thSt = { padding: '8px', textAlign: 'left', fontWeight: 700, color: 'var(--text-strong)', fontSize: 13, whiteSpace: 'nowrap', verticalAlign: 'bottom' };
  // Tabla «Se pide durante la inspección» de la sección: Campo · Presencial · Virtual guiada · Autoinspección (las modalidades que usa el formulario).
  function Tabla(p) { const mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k)), L = p.campos || [];
    /* FM-5: «Se muestra si Extras tiene filas» (o «… es A o B») bajo el nombre */
    const etq = (k) => { const f = (p.todos || []).concat(L).find((y) => clave(y) === k); return (f && (f.label || f.l)) || k; };
    const visTxt = (x) => !x || !x.vis || !x.vis.k ? '' : W.SiriusVis && W.SiriusVis.corto ? W.SiriusVis.corto(x.vis, etq(x.vis.k)) : 'Se muestra si ' + etq(x.vis.k) + (x.vis.op === 'conFilas' ? ' tiene filas' : '');
    const noAplica = (x, k) => !!(x.by && x.by[k] === 'No aplica');
    const QS = p.quien ? W.SiriusQuienLlenaSelector : null; /* RG-8a: columna «Quién lo llena» (sirius-secuencia-app.js) */
    const NA = p.na && W.SiriusNoAplicaSelector ? p.na : null, NAS = NA ? W.SiriusNoAplicaSelector : null, naDe = (x) => !!(NA && NA.ver && NA.mapa && NA.mapa.campos[clave(x)]); /* RG-10b: columna «No aplica en» */
    const cab = h('tr', { style: { background: 'var(--table-row-hover)' } }, h('th', { scope: 'col', style: thSt }, 'Campo'), QS ? h('th', { scope: 'col', style: Object.assign({}, thSt, { width: 190 }) }, 'Quién lo llena') : null, NA ? h('th', { scope: 'col', style: Object.assign({}, thSt, { width: 220 }) }, 'No aplica en') : null,
      mods.map((k) => h('th', { key: k, scope: 'col', style: Object.assign({}, thSt, { width: 118 }) },
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 1 } }, h('span', null, nomMod(k)), h('span', { style: { fontSize: 12, fontWeight: 400, color: 'var(--text-muted)' } }, SUB[k])))));
    const filas = L.map((x) => { const on = p.sel === clave(x), na = naDe(x);
      const celdas = mods.map((k) => h('td', { key: k, 'data-en-campo-celda': k, style: { padding: '6px 8px', verticalAlign: 'top' } }, h(Selector, { campo: x, mod: k, ro: p.ro, roWhy: p.roWhy, onCambio: p.onCambio, forzarNo: noAplica(x, k), opc: p.opc }),
        corto(x, k) ? h('span', { style: { display: 'block', marginTop: 2, fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'normal' } }, corto(x, k)) : noAplica(x, k) ? h('span', { style: { display: 'block', marginTop: 2, fontSize: 12, color: 'var(--text-muted)' } }, 'no aplica en el informe') : null));
      const nom = h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, h('span', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--text-strong)' } }, x.label || 'Sin etiqueta', W.SiriusGuiaOpciones && W.SiriusGuiaOpciones.tiene(x.optsAyuda) ? h('span', { 'data-en-campo-guia': '', title: 'Tiene guía de opciones: la app la muestra con «?»', style: { display: 'inline-flex', whiteSpace: 'nowrap' } }, (W.AseguradoraDelSurDesignSystem_4fbf29 || {}).Badge ? h(W.AseguradoraDelSurDesignSystem_4fbf29.Badge, { tone: 'brand' }, h('span', { style: { whiteSpace: 'nowrap' } }, 'Guía')) : 'Guía') : null /* RG-10a */),
        h('span', { style: { fontSize: 12, color: 'var(--text-muted)', overflowWrap: 'anywhere' } }, tipo(x) + ' · ', h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 12 } }, clave(x))),
        visTxt(x) ? h('span', { 'data-en-campo-vis': '', style: { fontSize: 12, lineHeight: 1.4, color: 'var(--color-brand)' } }, visTxt(x)) : null,
        na ? h('span', { 'data-en-campo-na': NA.ver, style: { fontSize: 12, fontWeight: 700, lineHeight: 1.4, color: 'var(--text-muted)' } }, 'No aplica a ' + NA.ver + (NA.mapa.campos[clave(x)] === 'seccion' ? ' (por la sección)' : NA.mapa.campos[clave(x)] === 'condicion' ? ' (por la condición de la sección)' : '')) : null);
      return h('tr', { key: clave(x), 'data-en-campo-fila': clave(x), 'data-na': na ? '1' : undefined, 'aria-selected': on ? 'true' : 'false', onClick: () => p.onAbrir && p.onAbrir(clave(x)), style: { background: on ? 'var(--color-brand-wash)' : na ? 'var(--neutral-100, #EEF1F5)' : '#FFFFFF', color: na ? 'var(--text-muted)' : undefined, cursor: 'pointer', borderTop: '1px solid var(--border-subtle)' } },
        h('td', { style: { padding: '8px', verticalAlign: 'top' } }, nom), QS ? h('td', { 'data-quien-celda': '', style: { padding: '6px 8px', verticalAlign: 'top' } }, h(QS, { campo: x, version: p.version, ro: p.ro, roWhy: p.roWhy, onCambio: p.onQuien })) : null,
        NA ? h('td', { 'data-no-aplica-celda': '', style: { padding: '6px 8px', verticalAlign: 'top', minWidth: 200 } }, h(NAS, { item: x, clave: clave(x), tipos: NA.tipos, heredado: NA.heredado, ro: NA.ro, roWhy: NA.roWhy, etiqueta: x.label || clave(x), onCambio: (Lx) => NA.onCambio && NA.onCambio(clave(x), Lx) })) : null, celdas); });
    const tabla = h('table', { 'aria-labelledby': 'sec-tabla-t', style: { width: '100%', minWidth: 180 + mods.length * 118 + (QS ? 190 : 0) + (NA ? 220 : 0), borderCollapse: 'collapse', fontSize: 14, color: 'var(--text-body)' } }, h('thead', null, cab), h('tbody', null, filas));
    return h('div', { 'data-en-campo-tabla': '', style: { display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 } },
      h('h3', { id: 'sec-tabla-t', style: { margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'Se pide durante la inspección'),
      h(Resumen, { mods, todos: p.todos }), NA && NA.cuenta ? h('p', { 'data-en-campo-cuenta': NA.ver, role: 'status', style: { margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, NA.cuenta, NA.enSeccion ? h('span', { style: { display: 'block', fontSize: 12, fontWeight: 400, color: 'var(--text-muted)' } }, NA.enSeccion) : null) : null,
      NA && NA.cond ? h('p', { 'data-en-campo-cond': '', style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)' } }, 'La sección tiene «Se incluye»: ' + NA.cond + '. Para los demás tipos no se muestra, además de lo que diga «No aplica en».') : null, p.filtroTxt ? h('p', { 'data-en-campo-filtro': '', style: { margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--color-brand)' } }, p.filtroTxt) : null,
      h('div', { style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } }, tabla),
      p.nota ? h('p', { style: { margin: 0, fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, p.nota) : null); }
  // Panel del campo (compatibilidad): un selector por modalidad con su ayuda.
  function Panel(p) { const x = p.campo || {}, mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k));
    return h('section', { 'aria-labelledby': 'fp-encampo', 'data-en-campo-panel': clave(x), style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      h('h4', { id: 'fp-encampo', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Se pide durante la inspección'),
      mods.map((k) => { const v = valor(x, k) || ''; return h('div', { key: k, style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', alignItems: 'center', gap: '4px 10px' } },
        h('span', { style: { fontSize: 13, color: 'var(--text-body)' } }, nomMod(k)), h(Selector, { campo: x, mod: k, ro: p.ro, roWhy: p.roWhy, onCambio: p.onCambio }),
        h('span', { style: { gridColumn: '1 / -1', fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, fijoNo(x, k) ? porQueFijo(x, k) : ayuda(k, v))); })); }
  // FM-7: sección «Por modalidad» del panel del campo. Filas = modalidades del formulario (P, V, A, D); columnas «En el informe» (Obligatorio · Opcional ·
  // No aplica) y «Se pide durante la inspección» (Clave · Opcional · No en P, V y A; en D «— no hay captura»). Con «No aplica», la captura queda en No.
  // Props: campo, mods, ro, roWhy, onInforme(clave, M, 'Obligatorio' | 'Opcional' | 'No aplica'), onCambio(clave, M, valor | null), visTxt.
  const DSUB = { P: 'app del inspector', V: 'videollamada desde el Back-office', A: 'al cliente, en su celular', D: 'sin captura' };
  function informe(x, M) { return x && x.by && x.by[M] === 'No aplica' ? 'No aplica' : x && x.req && x.req[M] ? 'Obligatorio' : 'Opcional'; }
  function PorModalidad(p) { const x = p.campo || {}, k0 = clave(x), mods = ['P', 'V', 'A', 'D'].filter((k) => (p.mods || []).indexOf(k) >= 0), ro = !!p.ro;
    const lab = { fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' };
    /* Cada modalidad en un bloque (el panel del campo es angosto): su nombre y debajo «En el informe» y «Se pide durante la inspección», cada uno con su control segmentado */
    const filas = mods.map((k, i) => { const inf = informe(x, k), na = inf === 'No aplica', nm = k === 'D' ? 'Documental' : nomMod(k), cap = k !== 'D', v0 = cap ? (na ? '' : valor(x, k) || '') : '', ops0 = cap ? opciones(x, k, p.opc) : [], fijo = cap && ops0.length === 1 && !(v0 && ops0.indexOf(v0) < 0), v = v0;
      const ops = cap ? (fijo ? [''] : (v && ops0.indexOf(v) < 0 ? [v].concat(ops0) : ops0)).map((o) => ({ v: o, l: o === 'criterio' ? 'Criterio' : nombre(o) })) : [], why = ro ? (p.roWhy || 'Solo lectura') : na ? 'No aplica en el informe: no se pide durante la inspección.' : fijo ? porQueFijo(x, k) : undefined;
      const idI = 'pm-' + k + '-inf', idC = 'pm-' + k + '-cap';
      return h('div', { key: k, role: 'group', 'aria-labelledby': 'pm-' + k + '-n', 'data-pm-fila': k, style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 0', borderTop: i ? '1px solid var(--border-subtle)' : 0, minWidth: 0 } },
        h('span', { id: 'pm-' + k + '-n', style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, nm),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 4, minWidth: 0 } }, h('span', { id: idI, style: lab }, 'En el informe'),
          h(Segmentos, { ariaLabel: 'En el informe · ' + nm, dataSeg: 'inf-' + k, valor: inf, disabled: ro, why: p.roWhy, lleno: true,
            opciones: [{ v: 'Obligatorio', l: 'Obligatorio' }, { v: 'Opcional', l: 'Opcional' }, { v: 'No aplica', l: 'No aplica' }], onElegir: (val) => p.onInforme && p.onInforme(k0, k, val) })),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 4, minWidth: 0 } }, h('span', { id: idC, style: lab }, 'Se pide durante la inspección'),
          cap ? h(Segmentos, { ariaLabel: 'Se pide durante la inspección · ' + nm, dataSeg: 'cap-' + k, valor: v, disabled: ro || fijo || na, why, lleno: true, opciones: ops, onElegir: (val) => p.onCambio && p.onCambio(k0, k, val || null) }) : null,
          h('span', { 'data-pm-ayuda': k, style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)' } }, !cap ? '— no hay captura' : na ? 'No aplica en el informe: no se pide.' : fijo ? 'No · ' + porQueFijo(x, k) : DSUB[k] + ' · ' + ayuda(k, v)))); });
    return h('section', { 'aria-labelledby': 'fp-pm', 'data-por-modalidad': k0, id: 'fp-pm-sec', style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
      h('style', null, segCss),
      h('h4', { id: 'fp-pm', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Por modalidad'),
      !mods.length ? h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'El formulario no tiene modalidades activas.') : h('div', { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } }, filas),
      h('span', { 'data-pm-nota': '', style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, (p.visTxt ? 'Mostrar si: ' + p.visTxt + ' · ' : '') + 'Quién completa el informe lo deciden las reglas de completado.')); }

  W.SiriusEnCampo = { __v: 2.2, MODS, SUB, NOMBRE, opciones, porQueFijo, corto, esCriterio, esGrilla, esLigado, esAverias, fijoNo, valor, nombre, ayuda, informe, trae, usa, completo, normalizar, inicial, sembrar, cuenta, resumen, texto };
  W.SiriusEnCampoSelector = Selector; W.SiriusEnCampoSegmentos = Segmentos; W.SiriusEnCampoResumen = Resumen; W.SiriusEnCampoTabla = Tabla; W.SiriusEnCampoPanel = Panel; W.SiriusEnCampoPorModalidad = PorModalidad;
})();
