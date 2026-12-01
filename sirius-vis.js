// SIRIUS · «Mostrar si» de campos y pasos (v1.0 · etapa T-2c · DEC-328 · 01/12/2026).
// Una sola regla en todos lados: SiriusVis.cumple(vis, valores).
//   vis = { k, v, op? }: k es la clave del campo de la condición; v es un texto (como antes) o una lista («es uno de»); op '≠' la invierte.
//   valores: objeto { clave: valor } o función (clave) → valor. Un valor que es lista (Opción múltiple) cumple si alguno de sus elementos está en v.
//   Se compara como texto (String), sin cambiar mayúsculas ni tildes. Sin vis, se cumple. Un campo o paso que no cumple está oculto y no es obligatorio.
// SiriusVis.lista(vis) → los valores de la condición como lista. SiriusVis.texto(vis, etiqueta) → «Solo se muestra y es obligatorio si «X» es A o B.».
(function () {
  'use strict';
  if (window.SiriusVis) return;
  const lista = (vis) => { if (!vis) return []; const v = vis.v; return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== '').map(String); };
  const leer = (valores, k) => { const x = typeof valores === 'function' ? valores(k) : (valores || {})[k]; return x && typeof x === 'object' && !Array.isArray(x) && 'valor' in x ? x.valor : x; };
  function cumple(vis, valores) { if (!vis || !vis.k) return true; const L = lista(vis), x = leer(valores, vis.k);
    const xs = (Array.isArray(x) ? x : [x]).map((e) => (e == null ? '' : String(e))), esta = xs.some((e) => L.indexOf(e) >= 0);
    return vis.op === '≠' ? !esta : esta; }
  const unir = (L) => L.length <= 1 ? (L[0] || '') : L.slice(0, -1).join(', ') + ' o ' + L[L.length - 1];
  function texto(vis, etiqueta) { if (!vis) return ''; return 'Solo se muestra y es obligatorio si «' + (etiqueta || vis.k) + '» ' + (vis.op === '≠' ? 'no es ' : 'es ') + unir(lista(vis)) + '.'; }
  // T-2c: suma a una plantilla del prototipo ({ campos: { sección: [campos] } }) el campo de sistema «Tipo de vehículo inspeccionado» (veh_tipo_inspeccion, lo llena la base)
  // y los campos cuyo «Mostrar si» depende de él, tomados de la versión publicada (lista de campos con la forma de la plantilla: k, l, t, req, vis…), después de «Tipo de Vehículo».
  // Sin esos campos en lo publicado, devuelve la misma plantilla.
  function conCamposTipo(T, publicados) { const C = (T && T.campos) || {}, hay = (k) => Object.keys(C).some((s) => (C[s] || []).some((x) => x && x.k === k));
    const L = (publicados || []).filter((f) => f && f.k && (f.k === 'veh_tipo_inspeccion' || (f.vis && f.vis.k === 'veh_tipo_inspeccion')) && !hay(f.k)); if (!L.length) return T;
    const sid = Object.keys(C).find((s) => (C[s] || []).some((x) => x && x.k === 'veh_tipo_carroceria')) || Object.keys(C)[0]; if (!sid) return T;
    const arr = C[sid].slice(), i = arr.findIndex((x) => x && x.k === 'veh_tipo_carroceria'); arr.splice(i >= 0 ? i + 1 : arr.length, 0, ...L);
    return Object.assign({}, T, { campos: Object.assign({}, C, { [sid]: arr }) }); }
  window.SiriusVis = { cumple, lista, texto, unir, conCamposTipo };
})();
