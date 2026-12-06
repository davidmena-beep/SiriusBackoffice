// SIRIUS · «Mostrar si» de campos y pasos (v1.0 · etapa T-2c · DEC-328 · 01/12/2026).
// Una sola regla en todos lados: SiriusVis.cumple(vis, valores).
//   vis = { k, v, op? }: k es la clave del campo de la condición; v es un texto (como antes) o una lista («es uno de»); op '≠' la invierte.
//   valores: objeto { clave: valor } o función (clave) → valor. Un valor que es lista (Opción múltiple) cumple si alguno de sus elementos está en v.
//   Se compara como texto (String), sin cambiar mayúsculas ni tildes. Sin vis, se cumple. Un campo o paso que no cumple está oculto y no es obligatorio.
// SiriusVis.lista(vis) → los valores de la condición como lista. SiriusVis.texto(vis, etiqueta) → «Solo se muestra y es obligatorio si «X» es A o B.».
// v1.1 · etapa FM-5 (05/12/2026): op 'conFilas' (sin v) = «la grilla tiene al menos una fila», como el SQL 148, la app V7f.5 y la autoinspección V26.6.
//   En las grillas con «Lo tiene» (veh_extras, em_implementos) solo cuentan las filas que el bien tiene: «Lo tiene» = Sí o agregadas (no vienen de la solicitud);
//   las marcadas «No lo tiene» no cuentan. En las demás grillas (averías…) cuenta cualquier fila. El valor puede ser la lista de filas (objetos o listas),
//   la lista en texto JSON o { valor: lista }. SiriusVis.filas(valor, k) → cuántas filas cuentan. SiriusVis.corto(vis, etiqueta) → «Se muestra si Extras tiene filas».
(function () {
  'use strict';
  if (window.SiriusVis) return;
  const lista = (vis) => { if (!vis) return []; const v = vis.v; return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== '').map(String); };
  const leer = (valores, k) => { const x = typeof valores === 'function' ? valores(k) : (valores || {})[k]; return x && typeof x === 'object' && !Array.isArray(x) && 'valor' in x ? x.valor : x; };
  // FM-5: filas de una grilla que cuentan para 'conFilas'.
  const vacia = (x) => x == null || x === '' || (Array.isArray(x) && !x.length);
  function filasDe(x) { if (typeof x === 'string') { const t = x.trim(); if (!t || t.charAt(0) !== '[') return []; try { x = JSON.parse(t); } catch (e) { return []; } }
    if (x && typeof x === 'object' && !Array.isArray(x) && Array.isArray(x.filas)) x = x.filas; return Array.isArray(x) ? x.filter((r) => r != null && r !== '') : []; }
  const META = /^(origen|_.*|dano|derivado)$/;
  const conDato = (r) => Object.keys(r).some((q) => !META.test(q) && !/(^|_)lo_tiene$|^Lo tiene$/i.test(q) && !vacia(r[q]) && r[q] !== 0);
  function cuenta(r) { if (Array.isArray(r)) return r.some((e) => !vacia(e) && e !== true && typeof e !== 'object');
    if (typeof r !== 'object') return String(r).trim() !== '';
    const kL = Object.keys(r).find((q) => /(^|_)lo_tiene$/i.test(q) || q === 'Lo tiene'), cl = r._cliente && typeof r._cliente === 'object' ? r._cliente : null;
    const lt = kL ? String(r[kL] == null ? '' : r[kL]) : cl && cl.loTiene ? String(cl.loTiene) : null;
    if (lt !== null) { if (lt === 'No') return false; if (lt === 'Sí' || lt === 'Si' || lt === 'true') return true;
      return (!!(cl && cl.agregado) || (r.origen != null && r.origen !== '' && !/solicitud/i.test(String(r.origen)))) && conDato(r); } /* sin responder: solo la agregada con algún dato */
    return conDato(r); }
  const filas = (valor) => filasDe(valor && typeof valor === 'object' && !Array.isArray(valor) && 'valor' in valor ? valor.valor : valor).filter(cuenta).length;
  function cumple(vis, valores) { if (!vis || !vis.k) return true; if (vis.op === 'conFilas') return filas(leer(valores, vis.k)) > 0; const L = lista(vis), x = leer(valores, vis.k);
    const xs = (Array.isArray(x) ? x : [x]).map((e) => (e == null ? '' : String(e))), esta = xs.some((e) => L.indexOf(e) >= 0);
    return vis.op === '≠' ? !esta : esta; }
  const unir = (L) => L.length <= 1 ? (L[0] || '') : L.slice(0, -1).join(', ') + ' o ' + L[L.length - 1];
  function texto(vis, etiqueta) { if (!vis) return ''; if (vis.op === 'conFilas') return 'Solo se muestra y es obligatorio si «' + (etiqueta || vis.k) + '» tiene al menos una fila.'; return 'Solo se muestra y es obligatorio si «' + (etiqueta || vis.k) + '» ' + (vis.op === '≠' ? 'no es ' : 'es ') + unir(lista(vis)) + '.'; }
  function corto(vis, etiqueta) { if (!vis) return ''; const e = etiqueta || vis.k; if (vis.op === 'conFilas') return 'Se muestra si ' + e + ' tiene filas'; return 'Se muestra si ' + e + (vis.op === '≠' ? ' no es ' : ' es ') + unir(lista(vis)); }
  // T-2c: suma a una plantilla del prototipo ({ campos: { sección: [campos] } }) el campo de sistema «Tipo de vehículo inspeccionado» (veh_tipo_inspeccion, lo llena la base)
  // y los campos cuyo «Mostrar si» depende de él, tomados de la versión publicada (lista de campos con la forma de la plantilla: k, l, t, req, vis…), después de «Tipo de Vehículo».
  // Sin esos campos en lo publicado, devuelve la misma plantilla.
  function conCamposTipo(T, publicados) { const C = (T && T.campos) || {}, hay = (k) => Object.keys(C).some((s) => (C[s] || []).some((x) => x && x.k === k));
    const L = (publicados || []).filter((f) => f && f.k && (f.k === 'veh_tipo_inspeccion' || (f.vis && f.vis.k === 'veh_tipo_inspeccion')) && !hay(f.k)); if (!L.length) return T;
    const sid = Object.keys(C).find((s) => (C[s] || []).some((x) => x && x.k === 'veh_tipo_carroceria')) || Object.keys(C)[0]; if (!sid) return T;
    const arr = C[sid].slice(), i = arr.findIndex((x) => x && x.k === 'veh_tipo_carroceria'); arr.splice(i >= 0 ? i + 1 : arr.length, 0, ...L);
    return Object.assign({}, T, { campos: Object.assign({}, C, { [sid]: arr }) }); }
  window.SiriusVis = { version: '1.1', cumple, lista, texto, corto, filas, unir, conCamposTipo };
})();
