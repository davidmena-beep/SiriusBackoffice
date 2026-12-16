// SIRIUS · Calibración del modelo de calificación (v1.0 · etapa RG-5b · 16/12/2026 · SQL 220).
// SiriusCalibracion: la pestaña «Calibración» de Modelos de calificación compara el modelo con los informes reales del proveedor que la base guarda en el banco de calibración.
//   · config(): SIRIUS_CALIBRACION (con la conexión real, configuracion.SIRIUS_CALIBRACION de la base): modelo, banco, escala y conversión, claves por módulo, familias,
//     equivalencia categoría → banda, nombres de las categorías, severidad y notas fuera de la tabla final.
//   · evaluar(p): CX.rpc('calibracion_evaluar', { p }) → { ok, banco, modelo, parametros, resumen, sugerencia, informes, garantias }. Con p se prueba sin guardar:
//     { cortes: { pref, est, sub }, pesos: { A, … }, escala: { conversion }, severidad, incluirFueraDeTabla, familias }. Sin p, con el modelo vigente.
//   · informe(solicitud): CX.rpc('calibracion_informe', { p_solicitud }) → { ok, informe, elementos [{ clave, elemento, valor, recalculo, enTabla, regla, comentario }], garantias }.
//   Solo para usuarios internos (lo valida la base). Con la conexión real, la base; sin ella (o con la simulada), SIRIUS_CX_CALIBRACION (datos-cx-calibracion.js).
//   Sin ninguna, responde «Sin conexión con la base» y la pestaña lo muestra.
(function () {
  const W = window, sd = (x) => (x == null ? '' : String(x));
  const CX = () => { const X = W.SIRIUS_CONEXION; if (X && X.activo === true && !X.simulada && typeof X.rpc === 'function') return X; return W.SIRIUS_CX_CALIBRACION || null; };
  const datos = (r) => { if (r && typeof r === 'object' && ('data' in r || 'error' in r)) { if (r.error) return { ok: false, mensaje: sd(r.error.message || r.error.mensaje || r.error) || 'La base no respondió.' }; return r.data; } return r; };
  const falla = (e) => ({ ok: false, mensaje: sd((e && (e.message || e.mensaje)) || e) || 'La base no respondió.' });
  const rpc = (n, p) => { const c = CX(); if (!c || typeof c.rpc !== 'function') return Promise.resolve({ ok: false, mensaje: 'Sin conexión con la base.' }); return Promise.resolve().then(() => c.rpc(n, p)).then(datos, falla).then((r) => (r && typeof r === 'object' ? r : { ok: false, mensaje: 'La base no devolvió datos.' })); };
  const config = () => { const X = W.SIRIUS_CONEXION || {}; return (X.activo === true && !X.simulada && (X.configuracion || {}).SIRIUS_CALIBRACION) || W.SIRIUS_CALIBRACION || null; };
  W.SiriusCalibracion = { version: '1.0', config,
    evaluar(p) { return rpc('calibracion_evaluar', p ? { p } : {}); },
    informe(sol) { return rpc('calibracion_informe', { p_solicitud: sd(sol) }); },
    real() { const X = W.SIRIUS_CONEXION; return !!(X && X.activo === true && !X.simulada); } };
})();
