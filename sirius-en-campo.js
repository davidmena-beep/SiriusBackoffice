// SIRIUS · «En campo» por modalidad: los datos clave que el app del inspector muestra de cada campo (v1.0 · etapa FM-3 · DEC-349 · SQL 143 · 04/12/2026).
// La base guarda en cada campo de Formularios: campo = { P: 'clave' | 'opcional' | 'criterio' | null, V: … } (P = Presencial, V = Virtual guiada).
//   · clave: el inspector lo confirma o llena en el lugar y no puede terminar sin él.
//   · opcional: lo ve en el lugar; si lo deja vacío, se completa después.
//   · criterio: lo llena el criterio de asegurabilidad del app (Decisión del inspector, motivo, observación general).
//   · null: solo en el Back-office.
// «Obligatorio» (req) no cambia: sigue mandando al completar el informe.
// Reglas por tipo: Grilla y Cálculo quedan en «No» sin poder cambiarse (Extras y Averías van siempre en el app por su propio paso); Foto solo Clave o No
// (es la firma de quien atiende); «Criterio del app» solo para Decisión del inspector, Motivo de no asegurable, Motivo de envío a calificación y Observación general.
// Al guardar o publicar un formulario que use «En campo», todos sus campos llevan campo (null en las modalidades sin valor): si ningún campo la trae,
// la base conserva la de la versión anterior (SQL 143). Este módulo tiene las reglas, el valor inicial de los datos del prototipo, el resumen por modalidad
// y los dos controles de Formularios (la tabla de la sección y el selector del panel del campo). Lo usan Formularios.dc.html y sus pruebas.
// v1.1 · FM-5 (05/12/2026): la tabla muestra bajo el nombre el «Mostrar si» del campo (SiriusVis.corto: «Se muestra si Extras tiene filas») y, si es obligatorio, «si se muestra».
(function () {
  'use strict';
  const W = window; if (W.SiriusEnCampo && W.SiriusEnCampo.__v) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); };
  const MODS = [['P', 'Presencial'], ['V', 'Virtual guiada']];
  const NOMBRE = { clave: 'Clave', opcional: 'Opcional', criterio: 'Criterio del app', '': 'No' };
  const AYUDA = { clave: 'El inspector lo confirma o llena en el lugar y no puede terminar sin él.', opcional: 'Lo ve en el lugar; si lo deja vacío, se completa después.',
    criterio: 'Lo llena el criterio de asegurabilidad del app.', '': 'Solo en el Back-office.' };
  const CRIT = /(^|_)(decision_inspector|motivos?_no_asegurable|motivo_envio_a_calificacion|observacion_general)$/;
  const clave = (x) => (x && (x.key || x.k)) || '', tipo = (x) => (x && (x.type || x.t)) || '';
  function esCriterio(x) { return CRIT.test(clave(x)); }
  function fijoNo(x) { const t = tipo(x); return t === 'Grilla' || t === 'Cálculo'; }
  // Valores que admite el campo ('' = No).
  function opciones(x) { if (fijoNo(x)) return ['']; if (tipo(x) === 'Foto') return ['clave', '']; const o = ['clave', 'opcional']; if (esCriterio(x)) o.push('criterio'); o.push(''); return o; }
  function porQueFijo(x) { const t = tipo(x); if (t === 'Grilla') return 'Las grillas no se eligen aquí: Extras y Averías van siempre en el app.'; if (t === 'Cálculo') return 'Un cálculo no se llena en el lugar: queda en «No».'; return ''; }
  function valido(x, v) { return v && opciones(x).indexOf(v) >= 0 ? v : null; }
  function valor(x, M) { const c = x && x.campo; return c && typeof c === 'object' ? valido(x, c[M]) : null; }
  function nombre(v) { return NOMBRE[v || ''] || 'No'; }
  function trae(x) { return !!(x && x.campo && typeof x.campo === 'object'); }
  function usa(campos) { return (campos || []).some(trae); }
  // campo completo de un campo: P y V siempre presentes (null sin valor); lo que no admite el tipo queda en null.
  function completo(x) { return { P: valor(x, 'P'), V: valor(x, 'V') }; }
  // Todos los campos de la lista con campo completo, si alguno la trae. Devuelve cuántos se completaron (0 si el formulario no usa «En campo»).
  function normalizar(campos) { const L = campos || []; if (!usa(L)) return 0; let n = 0; L.forEach((x) => { const c = completo(x); if (JSON.stringify(x.campo) !== JSON.stringify(c)) n++; x.campo = c; }); return n; }
  // Valor inicial de los datos del prototipo (la base ya lo trae, SQL 143): desde «Cómo se llena» (DEC-186) del campo. Se muestra en el lugar lo que la
  // plantilla marca en Campo o Ambos y no es automático; Clave si es obligatorio para terminar la visita, si no Opcional. Los del criterio, «Criterio del app».
  // La firma (Foto) es Clave solo en Presencial. Sin «Cómo se llena», null.
  function inicial(x) { const ll = x && x.llenado; if (fijoNo(x)) return { P: null, V: null };
    if (esCriterio(x)) return { P: 'criterio', V: 'criterio' }; if (!ll) return { P: null, V: null };
    const en = (ll.donde === 'Campo' || ll.donde === 'Ambos') && ll.como !== 'auto'; if (!en) return { P: null, V: null };
    if (tipo(x) === 'Foto') return { P: 'clave', V: null };
    const v = ll.obligatorio === 'terminar' ? 'clave' : 'opcional'; return { P: v, V: v }; }
  // Agrega campo a todos los campos de la lista si ninguno la trae, alguno tiene «Cómo se llena» y al menos uno queda en el app. Devuelve true si la agregó.
  function sembrar(campos) { const L = campos || []; if (!L.length || usa(L) || !L.some((x) => x && x.llenado)) return false; /* sin «Cómo se llena» en ningún campo, el formulario no usa «En campo» */ const I = L.map(inicial); if (!I.some((c) => c.P || c.V)) return false; L.forEach((x, i) => { x.campo = I[i]; }); return true; }
  // «En campo · Presencial: 18 clave · 3 opcionales»
  function cuenta(campos, M) { const o = { clave: 0, opcional: 0, criterio: 0 }; (campos || []).forEach((x) => { const v = valor(x, M); if (v) o[v]++; }); return o; }
  function resumen(campos, M) { const c = cuenta(campos, M), p = []; p.push(c.clave + ' clave'); p.push(c.opcional + (c.opcional === 1 ? ' opcional' : ' opcionales'));
    if (c.criterio) p.push(c.criterio + ' del criterio del app'); return 'En campo · ' + ((MODS.find((m) => m[0] === M) || [M, M])[1]) + ': ' + p.join(' · '); }
  function texto(x) { const c = completo(x); return MODS.map(([k, l]) => l + ' ' + nombre(c[k])).join(' · '); }

  const selSt = (dis) => ({ width: '100%', minWidth: 0, height: 34, padding: '0 6px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF',
    fontFamily: 'var(--font-brand)', fontSize: 13, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer' });
  // Un selector: Clave · Opcional · Criterio del app · No (según el tipo del campo).
  function Selector(p) { const x = p.campo || {}, M = p.mod, ops = opciones(x), cur = valor(x, M) || '', fijo = fijoNo(x), dis = !!p.ro || fijo, why = p.ro ? (p.roWhy || 'Solo lectura') : fijo ? porQueFijo(x) : undefined;
    const etq = (p.etiqueta || 'En campo') + ' · ' + ((MODS.find((m) => m[0] === M) || [M, M])[1]) + ' · ' + (x.label || x.l || clave(x));
    return h('select', { 'aria-label': etq, 'data-en-campo': clave(x) + ':' + M, value: cur, disabled: dis, title: why, 'aria-describedby': p.describedBy,
      onChange: (e) => { if (!dis && p.onCambio) p.onCambio(clave(x), M, e.target.value || null); }, onClick: (e) => e.stopPropagation(), style: selSt(dis) },
      ops.map((v) => h('option', { key: v || 'no', value: v }, nombre(v)))); }
  // Resumen por modalidad, arriba de la tabla.
  function Resumen(p) { const mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k));
    if (!mods.length) return h('p', { 'data-en-campo-resumen': '', style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'El formulario no usa Presencial ni Virtual guiada: «En campo» no aplica.');
    return h('div', { 'data-en-campo-resumen': '', style: { display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: 13, color: 'var(--text-body)' } },
      mods.map((k) => h('span', { key: k, 'data-en-campo-resumen-mod': k, style: { fontWeight: 600, color: 'var(--text-strong)' } }, resumen(p.todos || [], k)))); }
  const thSt = { padding: '8px', textAlign: 'left', fontWeight: 700, color: 'var(--text-strong)', fontSize: 13, whiteSpace: 'nowrap', verticalAlign: 'bottom' };
  // Tabla de los campos de la sección: Campo · Tipo · Obligatorio · En campo (un selector por modalidad que use el formulario).
  function Tabla(p) { const mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k)), L = p.campos || [];
    /* FM-5: «Se muestra si Extras tiene filas» (o «… es A o B») bajo el nombre; «Obligatorio» y «En campo · Clave» solo valen cuando se muestra */
    const etq = (k) => { const f = (p.todos || []).concat(L).find((y) => clave(y) === k); return (f && (f.label || f.l)) || k; };
    const visTxt = (x) => !x || !x.vis || !x.vis.k ? '' : W.SiriusVis && W.SiriusVis.corto ? W.SiriusVis.corto(x.vis, etq(x.vis.k)) : 'Se muestra si ' + etq(x.vis.k) + (x.vis.op === 'conFilas' ? ' tiene filas' : '');
    const req = (x) => { const r = x.req || {}; const s = ['P', 'V', 'A', 'D'].filter((k) => r[k]); return s.length ? s.join('·') : 'No'; };
    const cab = h('tr', { style: { background: 'var(--table-row-hover)' } },
      h('th', { scope: 'col', style: thSt }, 'Campo'), h('th', { scope: 'col', style: Object.assign({}, thSt, { width: 84 }) }, 'Tipo'), h('th', { scope: 'col', style: Object.assign({}, thSt, { width: 88 }) }, 'Obligatorio'),
      mods.map((k) => h('th', { key: k, scope: 'col', style: Object.assign({}, thSt, { width: 124 }) },
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 1 } }, h('span', null, 'En campo'), h('span', { style: { fontSize: 12, fontWeight: 400, color: 'var(--text-muted)' } }, (MODS.find((m) => m[0] === k) || [k, k])[1])))));
    const filas = L.map((x) => { const on = p.sel === clave(x);
      const celdas = mods.map((k) => h('td', { key: k, style: { padding: '6px 8px', verticalAlign: 'top' } }, h(Selector, { campo: x, mod: k, ro: p.ro, roWhy: p.roWhy, onCambio: p.onCambio })));
      const nom = h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, h('span', { style: { fontWeight: 600, color: 'var(--text-strong)' } }, x.label || 'Sin etiqueta'),
        h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 12, color: 'var(--text-muted)', overflowWrap: 'anywhere' } }, clave(x)), visTxt(x) ? h('span', { 'data-en-campo-vis': '', style: { fontSize: 12, lineHeight: 1.4, color: 'var(--color-brand)' } }, visTxt(x)) : null); /* FM-5: «Mostrar si» */
      return h('tr', { key: clave(x), 'data-en-campo-fila': clave(x), 'aria-selected': on ? 'true' : 'false', onClick: () => p.onAbrir && p.onAbrir(clave(x)), style: { background: on ? 'var(--color-brand-wash)' : '#FFFFFF', cursor: 'pointer', borderTop: '1px solid var(--border-subtle)' } },
        h('td', { style: { padding: '8px', verticalAlign: 'top' } }, nom), h('td', { style: { padding: '8px', verticalAlign: 'top' } }, tipo(x)), h('td', { style: { padding: '8px', verticalAlign: 'top', whiteSpace: 'nowrap' } }, req(x), x.vis && req(x) !== 'No' ? h('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'normal' } }, 'si se muestra') : null), celdas); });
    const tabla = h('table', { style: { width: '100%', minWidth: 250 + mods.length * 124, borderCollapse: 'collapse', fontSize: 14, color: 'var(--text-body)' } }, h('thead', null, cab), h('tbody', null, filas));
    return h('div', { 'data-en-campo-tabla': '', style: { display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 } },
      h(Resumen, { mods, todos: p.todos }),
      h('div', { style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } }, tabla),
      p.nota ? h('p', { style: { margin: 0, fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, p.nota) : null); }
  // Panel del campo: un selector por modalidad con lo que significa el valor elegido.
  function Panel(p) { const x = p.campo || {}, mods = (p.mods || []).filter((k) => MODS.some((m) => m[0] === k)), fijo = porQueFijo(x);
    return h('section', { 'aria-labelledby': 'fp-encampo', 'data-en-campo-panel': clave(x), style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      h('h4', { id: 'fp-encampo', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'En campo · datos clave del app'),
      !mods.length ? h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'El formulario no usa Presencial ni Virtual guiada.') :
        mods.map((k) => { const v = valor(x, k) || '';
          return h('div', { key: k, style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', alignItems: 'center', gap: '4px 10px' } },
            h('span', { style: { fontSize: 13, color: 'var(--text-body)' } }, (MODS.find((m) => m[0] === k) || [k, k])[1]),
            h(Selector, { campo: x, mod: k, ro: p.ro, roWhy: p.roWhy, onCambio: p.onCambio }),
            h('span', { style: { gridColumn: '1 / -1', fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, AYUDA[v])); }),
      h('span', { style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, fijo || (tipo(x) === 'Foto' ? 'Foto: solo Clave o No (la firma de quien atiende).' : esCriterio(x) ? 'Este campo puede llenarlo el criterio de asegurabilidad del app.' : '«Obligatorio» no cambia: sigue mandando al completar el informe.'))); }

  W.SiriusEnCampo = { __v: 1, MODS, NOMBRE, opciones, porQueFijo, esCriterio, fijoNo, valor, nombre, trae, usa, completo, normalizar, inicial, sembrar, cuenta, resumen, texto };
  W.SiriusEnCampoSelector = Selector; W.SiriusEnCampoResumen = Resumen; W.SiriusEnCampoTabla = Tabla; W.SiriusEnCampoPanel = Panel;
})();
