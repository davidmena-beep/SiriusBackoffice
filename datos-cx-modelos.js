// SIRIUS · Escenas de Modelos de calificación con el modelo de la base (v1.0 · etapa RG-3a · SQL 201 · CX-11 · 13/12/2026; v1.1 · RG-3b: rg3b y rg3b-cal). Solo en rg3a, rg3a-sim, rg3b y rg3b-cal.
// · SIRIUS_MODELOS_CALIFICACION como lo deja el SQL 201 y lo expone CX-11 (en GitHub, sirius-conexion.js): { version, modelos: [sv3 Vigente, eu5 Borrador], historial, nota }.
//   En la escena es una copia de los modelos del prototipo, que ya son iguales a los de la base (las 7 reglas «Condición», la composición sin «Incendio y Robo» y la severidad).
// · rg3a-sim: el caso 60081 de rg2c-informe en el Simulador. Los valores salen del informe de la conexión simulada (SIRIUS_CX_AUTO.cxSim('rg2c-informe')), una lista por campo
//   en las secciones que se repiten; para mostrar «Peor caso», el Galpón 1 tiene 4–6 pisos y Oficinas 1–3. Los campos «Cálculo» los calcula el motor con las fórmulas de la v2.
(function () {
  const W = window, E = W.SIRIUS_EJEMPLO; if (!E) return;
  const esc = (() => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } })();
  if (['rg3a', 'rg3a-sim', 'rg3b', 'rg3b-cal'].indexOf(esc) < 0) return;
  const cl = (x) => JSON.parse(JSON.stringify(x));
  // RG-3b · rg3b-cal: en la base, Scoring V3 con una v2 vigente (C.2 «En otro caso» de 2 a 0 puntos) y, en el informe del 60081 ya completado, respuestas.__scoring
  //   calculado con la v1 el 13/12/2026 a las 15:10 (lo que guardó «Completar y enviar»). La pestaña Calificación muestra lo guardado, «El modelo vigente es v2» y «Recalcular».
  function rg3bCal() { const B = W.SIRIUS_MODELOS_CALIFICACION, i = B.modelos.findIndex((x) => x && x.id === 'sv3'); if (i < 0) return; const v1 = cl(B.modelos[i]), m = cl(v1);
    const otro = (L) => { const c2 = (L || []).find((c) => c.id === 'C.2'), t = c2 && (c2.tabla || []).find((r) => !r.si); if (t) { t.p = 0; t.cuando = 'En otro caso (sin extintores suficientes)'; } };
    otro(m.criterios); if (m.publicado) otro(m.publicado.criterios); Object.assign(m, { version: 2, estado: 'Vigente', vigenteVersion: 2, vigenteDesde: '13/12/26' }); B.modelos[i] = m;
    B.historial.unshift({ when: '13/12/26 · 16:20', by: 'Andrea Salazar', where: 'Scoring V3 – Ramos de ubicación · versión 2', what: 'Publicó la versión 2, vigente desde hoy y ligada a la plantilla «Ramos Técnicos y Generales»; la versión 1 pasó a histórica', motivo: 'C.2: sin extintores suficientes ya no suma puntos' });
    const A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return; const base = A.cxSim;
    A.cxSim = function (e) { const X = base.call(this, e); if (e !== 'rg3b-cal' || !X) return X; const c0 = X.casos && X.casos[0], inf = c0 && ((X.informes || {})[c0.id] || [])[0], SS = W.SiriusScoring, M = W.SIRIUS_MOTOR; if (!inf || !SS || !M) return X;
      const x = SS.calcular(inf.plantilla || '', inf.respuestas, c0, { m: M.vigente(v1), id: v1.id, nombre: v1.nombre, version: 1 }); if (x) inf.respuestas.__scoring = SS.resumen(x, '2026-12-13T15:10:00-05:00'); return X; }; }
  if (!W.SIRIUS_MODELOS_CALIFICACION) W.SIRIUS_MODELOS_CALIFICACION = { version: 1, modelos: cl(E.modelosCalificacion || []), historial: cl(E.historialModelos || []), nota: 'SQL 201: modelos de calificación en la base (CX-11). Las pantallas los leen de aquí; publicar guarda el objeto completo.' };
  if (esc === 'rg3b-cal') rg3bCal(); /* RG-3b */
  if (esc !== 'rg3a-sim') return;
  // El caso sale de la conexión simulada, que se arma con scripts que cargan después de este: se intenta ahora y, si aún no está, al terminar de cargar la página.
  let caso = null, armando = false;
  const poner = (E) => { if (!E || !Array.isArray(E.casos)) return false; if (E.casos.some((c) => c && c.id === '60081')) return true;
    if (!caso && !armando && document.readyState !== 'loading') { /* la conexión simulada está lista al terminar de cargar */ armando = true; try { caso = armar(); } finally { armando = false; } } if (!caso) return false; E.casos.push(cl(caso)); return true; };
  const armar = () => { let X = null; try { const A = W.SIRIUS_CX_AUTO; X = A && A.cxSim ? A.cxSim('rg2c-informe') : null; } catch (e) { X = null; }
  const c0 = X && X.casos && X.casos[0], inf = c0 && X.informes && (X.informes[c0.id] || [])[0]; if (!inf) return null;
  const R = inf.respuestas || {}, v = {}, txt = (x) => (x && typeof x === 'object' && !Array.isArray(x) && 'valor' in x ? x.valor : x);
  Object.keys(R).forEach((k) => { const x = txt(R[k]);
    if (Array.isArray(x) && x.length && x[0] && typeof x[0] === 'object' && '_fila' in x[0]) { /* sección que se repite: una lista por campo, alineada por fila */
      const ks = [...new Set([].concat(...x.map((f) => Object.keys(f).filter((q) => q[0] !== '_'))))]; ks.forEach((q) => { v[q] = x.map((f) => (f[q] == null ? '' : f[q])); }); return; }
    v[k] = x; });
  if (Array.isArray(v.rg_con_pisos) && v.rg_con_pisos.length > 1) v.rg_con_pisos[0] = '4–6'; /* escena: una edificación de 4–6 pisos y otra de 1–3 */
  v.__inspeccion = '13/12/2026';
  return { id: c0.id, orden: c0.orden || '', ramo: (c0.ramos || [c0.ramo]).join(' + '), ramos: (c0.ramos || [c0.ramo]).slice(), broker: 'Directo', asegurado: c0.asegurado, ident: c0.ident || '', placa: '', bien: c0.bien || '', fecha: c0.fecha || '', sucursal: 'Quito', ciudad: 'Quito (Pichincha)', giro: (c0.riesgosBase && c0.riesgosBase[0] && c0.riesgosBase[0].datos && c0.riesgosBase[0].datos.giro) || 'Industrial', backoffice: 'Daniela Ruiz', estado: 'Informe por completar', responsable: 'Daniela Ruiz', comercial: '',
    informe: { estado: 'Enviado', plantilla: inf.plantilla || '', version: inf.plantillaVersion || 2, inspector: inf.enviadoPor || 'Mauricio Endara', agencia: 'Aseguradora del Sur', fecha: '2026-12-13', valores: v } }; };
  if (!poner(W.SIRIUS_EJEMPLO)) { try { document.addEventListener('DOMContentLoaded', () => poner(W.SIRIUS_EJEMPLO)); } catch (e) { /* nada */ } }
  // Cada pantalla que carga datos-ejemplo.js (p. ej. Modelos de calificación) vuelve a crear SIRIUS_EJEMPLO y la lista de casos se rehace: al leerlo, el caso se agrega si falta.
  try { let cur = W.SIRIUS_EJEMPLO; Object.defineProperty(W, 'SIRIUS_EJEMPLO', { configurable: true, enumerable: true, get: () => { if (!armando && cur && Array.isArray(cur.casos)) { try { poner(cur); } catch (e) { /* nada */ } } return cur; }, set: (x) => { cur = x; } }); } catch (e) { /* nada */ }
})();
