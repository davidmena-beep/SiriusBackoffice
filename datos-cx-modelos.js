// SIRIUS · Escenas de Modelos de calificación con el modelo de la base (v1.0 · etapa RG-3a · SQL 201 · CX-11 · 13/12/2026). Solo en rg3a y rg3a-sim.
// · SIRIUS_MODELOS_CALIFICACION como lo deja el SQL 201 y lo expone CX-11 (en GitHub, sirius-conexion.js): { version, modelos: [sv3 Vigente, eu5 Borrador], historial, nota }.
//   En la escena es una copia de los modelos del prototipo, que ya son iguales a los de la base (las 7 reglas «Condición», la composición sin «Incendio y Robo» y la severidad).
// · rg3a-sim: el caso 60081 de rg2c-informe en el Simulador. Los valores salen del informe de la conexión simulada (SIRIUS_CX_AUTO.cxSim('rg2c-informe')), una lista por campo
//   en las secciones que se repiten; para mostrar «Peor caso», el Galpón 1 tiene 4–6 pisos y Oficinas 1–3. Los campos «Cálculo» los calcula el motor con las fórmulas de la v2.
(function () {
  const W = window, E = W.SIRIUS_EJEMPLO; if (!E) return;
  const esc = (() => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } })();
  if (esc !== 'rg3a' && esc !== 'rg3a-sim') return;
  const cl = (x) => JSON.parse(JSON.stringify(x));
  if (!W.SIRIUS_MODELOS_CALIFICACION) W.SIRIUS_MODELOS_CALIFICACION = { version: 1, modelos: cl(E.modelosCalificacion || []), historial: cl(E.historialModelos || []), nota: 'SQL 201: modelos de calificación en la base (CX-11). Las pantallas los leen de aquí; publicar guarda el objeto completo.' };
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
