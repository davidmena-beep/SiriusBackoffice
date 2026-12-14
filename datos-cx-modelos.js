// SIRIUS · Escenas de Modelos de calificación con el modelo de la base (v1.0 · etapa RG-3a · SQL 201 · CX-11 · 13/12/2026; v1.1 · RG-3b: rg3b y rg3b-cal;
//   v1.2 · RG-3s: rg3s y rg3s-final; el 60081 de rg3a-sim ya no se agrega a SIRIUS_EJEMPLO: con la conexión, el Simulador lista los casos de la base).
// Solo en rg3a, rg3a-sim, rg3b, rg3b-cal, rg3s, rg3s-final, rg3v, rg3c-tec y rg3c-aps (v1.3 · RG-3c: rg3c-tec y rg3c-aps, el __scoring final de rg3s-final).
// · SIRIUS_MODELOS_CALIFICACION como lo deja el SQL 201 y lo expone CX-11 (en GitHub, sirius-conexion.js): { version, modelos: [sv3 Vigente, eu5 Borrador], historial, nota }.
//   En la escena es una copia de los modelos del prototipo, que ya son iguales a los de la base (las 7 reglas «Condición», la composición sin «Incendio y Robo» y la severidad).
// · rg3b-cal: en la base, Scoring V3 con una v2 vigente (C.2 «En otro caso» de 2 a 0 puntos) y, en el informe del 60081 ya completado, respuestas.__scoring
//   calculado con la v1 en modo final el 13/12/2026 a las 15:10 (lo que guarda «Completar y enviar»). La pestaña Calificación muestra lo guardado, «El modelo vigente es v2» y «Recalcular».
// · rg3s-final: el mismo informe completado con la v1 vigente y su __scoring final (sin dato = 0).
(function () {
  const W = window, E = W.SIRIUS_EJEMPLO; if (!E) return;
  const esc = (() => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } })();
  if (['rg3a', 'rg3a-sim', 'rg3b', 'rg3b-cal', 'rg3s', 'rg3s-final', 'rg3v', 'rg3c-tec', 'rg3c-aps', 'rg3c-sinref', 'rg3c-unbien', 'rg3f'].indexOf(esc) < 0) return; /* RG-3f: rg3f, con la regla de A.4 de producción */ /* RG-3e: rg3c-unbien (el modelo; el resultado es el de «Criterio y decisión») */ /* RG-3d: rg3c-sinref */ /* RG-3v: rg3v */ /* RG-3c: rg3c-tec y rg3c-aps */
  const cl = (x) => JSON.parse(JSON.stringify(x));
  if (!W.SIRIUS_MODELOS_CALIFICACION) W.SIRIUS_MODELOS_CALIFICACION = { version: 1, modelos: cl(E.modelosCalificacion || []), historial: cl(E.historialModelos || []), nota: 'SQL 201: modelos de calificación en la base (CX-11). Las pantallas los leen de aquí; publicar guarda el objeto completo.' };
  const B = W.SIRIUS_MODELOS_CALIFICACION, i = B.modelos.findIndex((x) => x && x.id === 'sv3'); if (i < 0) return; const v1 = cl(B.modelos[i]);
  if (esc === 'rg3f') { const m = B.modelos[i], con = (L) => { const a4 = (L || []).find((c) => c.id === 'A.4'); if (a4 && !(a4.tabla || []).some((t) => t.cuando === 'Con subsuelos')) a4.tabla.unshift({ cuando: 'Con subsuelos', p: 0, prov: false, manual: false, si: { une: 'todas', conds: [{ k: 'rg_con_subsuelos', op: 'no es', vals: ['Sin subsuelos', ''] }] } }); };
    con(m.criterios); if (m.publicado) con(m.publicado.criterios); } /* RG-3f: A.4 da 0 si los subsuelos «no es» ['Sin subsuelos', ''] (como en producción): con el campo sin llenar ya no se cumple */
  if (esc === 'rg3b-cal') { const m = cl(v1), otro = (L) => { const c2 = (L || []).find((c) => c.id === 'C.2'), t = c2 && (c2.tabla || []).find((r) => !r.si); if (t) { t.p = 0; t.cuando = 'En otro caso (sin extintores suficientes)'; } };
    otro(m.criterios); if (m.publicado) otro(m.publicado.criterios); Object.assign(m, { version: 2, estado: 'Vigente', vigenteVersion: 2, vigenteDesde: '13/12/26' }); B.modelos[i] = m;
    B.historial.unshift({ when: '13/12/26 · 16:20', by: 'Andrea Salazar', where: 'Scoring V3 – Ramos de ubicación · versión 2', what: 'Publicó la versión 2, vigente desde hoy y ligada a la plantilla «Ramos Técnicos y Generales»; la versión 1 pasó a histórica', motivo: 'C.2: sin extintores suficientes ya no suma puntos' }); }
  if (esc !== 'rg3b-cal' && esc !== 'rg3s-final' && esc !== 'rg3c-tec' && esc !== 'rg3c-aps' && esc !== 'rg3c-sinref') return;
  // El resultado guardado: lo calcula la escena con la v1 y en modo final, como lo haría «Completar y enviar».
  const A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return; const base = A.cxSim;
  A.cxSim = function (e) { const X = base.call(this, e); if (e !== esc || !X) return X; const c0 = X.casos && X.casos[0], inf = c0 && ((X.informes || {})[c0.id] || [])[0], SS = W.SiriusScoring, M = W.SIRIUS_MOTOR; if (!inf || !SS || !M) return X;
    const x = SS.calcular(SS.formularioDe(inf), inf.respuestas, c0, { m: M.vigente(v1), id: v1.id, nombre: v1.nombre, version: 1 }, 'final'); if (x) inf.respuestas.__scoring = SS.resumen(x, '2026-12-13T15:10:00-05:00'); return X; };
})();
