// SIRIUS · Escenas de Modelos de calificación con el modelo de la base (v1.0 · etapa RG-3a · SQL 201 · CX-11 · 13/12/2026; v1.1 · RG-3b: rg3b y rg3b-cal;
//   v1.2 · RG-3s: rg3s y rg3s-final; el 60081 de rg3a-sim ya no se agrega a SIRIUS_EJEMPLO: con la conexión, el Simulador lista los casos de la base).
// Solo en rg3a, rg3a-sim, rg3b, rg3b-cal, rg3s, rg3s-final, rg3v, rg3c-tec y rg3c-aps (v1.3 · RG-3c: rg3c-tec y rg3c-aps, el __scoring final de rg3s-final).
// · SIRIUS_MODELOS_CALIFICACION como lo deja el SQL 201 y lo expone CX-11 (en GitHub, sirius-conexion.js): { version, modelos: [sv3 Vigente, eu5 Borrador], historial, nota }.
//   En la escena es una copia de los modelos del prototipo, que ya son iguales a los de la base (las 7 reglas «Condición», la composición sin «Incendio y Robo» y la severidad).
// · rg3b-cal: en la base, Scoring V3 con una v2 vigente (C.2 «En otro caso» de 2 a 0 puntos) y, en el informe del 60081 ya completado, respuestas.__scoring
//   calculado con la v1 en modo final el 13/12/2026 a las 15:10 (lo que guarda «Completar y enviar»). La pestaña Calificación muestra lo guardado, «El modelo vigente es v2» y «Recalcular».
// · rg3s-final: el mismo informe completado con la v1 vigente y su __scoring final (sin dato = 0).
// · rg5c2 (v1.4 · RG-5c2 · SQL 222): en la base, «Ramos Técnicos y Generales» con la v1 vigente y un borrador v2 con los cortes 77 / 60 / 50 y dos reglas nuevas con tope
//   para los giros Comercial e Industrial: «Sin protección contra incendio · comercial e industrial» (C1 bajo 20 % → Crítico) y «… · mercancía combustible» (C1 bajo 40 % → Subestándar).
// · rg6c, rg6c-vig y rg6c-cmp (v1.5 · RG-6c): el mismo borrador v2 de rg5c2, para la cabecera común de Modelos de calificación.
(function () {
  const W = window, E = W.SIRIUS_EJEMPLO; if (!E) return;
  const esc = (() => { try { const e0 = new URLSearchParams(W.location.search).get('escena') || ''; return /^(rg7a-rg|rg7b-textos|rg7b-rg|rg7c-v2|rg7c-v3|rg7c-ver|rg7d-completo|rg10b-casa|rg10b-industrial)$/.test(e0) ? 'rg3c-tec' : e0 === 'rg7d-60058' ? 'rg3f' : e0; /* RG-7a · RG-7b · RG-7c · RG-7d: como rg3c-tec (rg7d-60058, como rg3f) */ } catch (e) { return ''; } })();
  if (['rg3a', 'rg3a-sim', 'rg3b', 'rg3b-cal', 'rg3s', 'rg3s-final', 'rg3v', 'rg3c-tec', 'rg3c-aps', 'rg3c-sinref', 'rg3c-unbien', 'rg3f', 'rg5c2', 'rg6c', 'rg6c-vig', 'rg6c-cmp'].indexOf(esc) < 0) return; /* RG-6c: rg6c, rg6c-vig y rg6c-cmp, con el mismo borrador v2 */ /* RG-5c2: rg5c2, con el borrador v2 */ /* RG-3f: rg3f, con la regla de A.4 de producción */ /* RG-3e: rg3c-unbien (el modelo; el resultado es el de «Criterio y decisión») */ /* RG-3d: rg3c-sinref */ /* RG-3v: rg3v */ /* RG-3c: rg3c-tec y rg3c-aps */
  const cl = (x) => JSON.parse(JSON.stringify(x));
  if (!W.SIRIUS_MODELOS_CALIFICACION) W.SIRIUS_MODELOS_CALIFICACION = { version: 1, modelos: cl(E.modelosCalificacion || []), historial: cl(E.historialModelos || []), nota: 'SQL 201: modelos de calificación en la base (CX-11). Las pantallas los leen de aquí; publicar guarda el objeto completo.' };
  const B = W.SIRIUS_MODELOS_CALIFICACION, i = B.modelos.findIndex((x) => x && x.id === 'sv3'); if (i < 0) return; const v1 = cl(B.modelos[i]);
  if (esc === 'rg3f') { const m = B.modelos[i], con = (L) => { const a4 = (L || []).find((c) => c.id === 'A.4'); if (a4 && !(a4.tabla || []).some((t) => t.cuando === 'Con subsuelos')) a4.tabla.unshift({ cuando: 'Con subsuelos', p: 0, prov: false, manual: false, si: { une: 'todas', conds: [{ k: 'rg_con_subsuelos', op: 'no es', vals: ['Sin subsuelos', ''] }] } }); };
    con(m.criterios); if (m.publicado) con(m.publicado.criterios); } /* RG-3f: A.4 da 0 si los subsuelos «no es» ['Sin subsuelos', ''] (como en producción): con el campo sin llenar ya no se cumple */
  if (esc === 'rg5c2' || /^rg6c(-vig|-cmp)?$/.test(esc)) { if (B._rg5c2) return; B._rg5c2 = true; /* una sola vez aunque el archivo se cargue dos veces */ const m = B.modelos[i], cortes = { pref: 77, est: 60, sub: 50 }, G = ['Comercial', 'Industrial'], R0 = ['Incendio y líneas aliadas'];
    m.publicado = { escala: cl(m.escala), bandas: cl(m.bandas), niveles: cl(m.niveles), modulos: cl(m.modulos), composicion: cl(m.composicion), criterios: cl(m.criterios || []), severidad: cl(m.severidad || []) };
    Object.assign(m, { version: 2, estado: 'Borrador', vigenteVersion: 1, vigenteDesde: m.vigenteDesde || '18/10/26' });
    const bs = m.bandas.slice().sort((a, b) => b.desde - a.desde); bs.forEach((b) => { if (cortes[b.id] != null) b.desde = cortes[b.id]; }); bs.forEach((b, k) => { b.hasta = k === 0 ? m.escala.max : Number((bs[k - 1].desde - 0.1).toFixed(1)); });
    const nueva = (id, nombre, v, banda) => ({ id, nombre, tipo: 'regla', join: 'o', conds: [{ t: 'modulo', mod: 'C1', op: '<', v }], efectos: { garantia: true, items: ['gar-inc-03'], tope: true, banda, nivel2: false, alerta: true }, ramos: R0.slice(), giros: G.slice(), msg: 'Protección contra incendio (C1) bajo ' + v + ' %', activa: true });
    const k = (m.severidad || []).findIndex((r) => r.tipo === 'exclusion'), nv = [nueva('s7', 'Sin protección contra incendio · comercial e industrial', 20, 'cri'), nueva('s8', 'Sin protección contra incendio · mercancía combustible', 40, 'sub')];
    m.severidad.splice(k < 0 ? m.severidad.length : k, 0, ...nv);
    B.historial.unshift({ when: '16/12/26 · 18:05', by: 'Andrea Salazar', where: 'Ramos Técnicos y Generales · versión 2', what: 'Creó la versión 2 en Borrador desde Calibración: cortes Preferente 77 · Estándar 60 · Subestándar 50; reglas «Sin protección contra incendio · comercial e industrial» y «… · mercancía combustible»', motivo: 'Calibración con el banco de informes del proveedor (SQL 222)' }); return; }
  if (esc === 'rg3b-cal') { const m = cl(v1), otro = (L) => { const c2 = (L || []).find((c) => c.id === 'C.2'), t = c2 && (c2.tabla || []).find((r) => !r.si); if (t) { t.p = 0; t.cuando = 'En otro caso (sin extintores suficientes)'; } };
    otro(m.criterios); if (m.publicado) otro(m.publicado.criterios); Object.assign(m, { version: 2, estado: 'Vigente', vigenteVersion: 2, vigenteDesde: '13/12/26' }); B.modelos[i] = m;
    B.historial.unshift({ when: '13/12/26 · 16:20', by: 'Andrea Salazar', where: 'Ramos Técnicos y Generales · versión 2', what: 'Publicó la versión 2, vigente desde hoy y ligada a la plantilla «Ramos Técnicos y Generales»; la versión 1 pasó a histórica', motivo: 'C.2: sin extintores suficientes ya no suma puntos' }); }
  if (esc !== 'rg3b-cal' && esc !== 'rg3s-final' && esc !== 'rg3c-tec' && esc !== 'rg3c-aps' && esc !== 'rg3c-sinref') return;
  // El resultado guardado: lo calcula la escena con la v1 y en modo final, como lo haría «Completar y enviar».
  const A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return; const base = A.cxSim;
  A.cxSim = function (e) { const X = base.call(this, e); if (e !== esc || !X) return X; const c0 = X.casos && X.casos[0], inf = c0 && ((X.informes || {})[c0.id] || [])[0], SS = W.SiriusScoring, M = W.SIRIUS_MOTOR; if (!inf || !SS || !M) return X;
    const x = SS.calcular(SS.formularioDe(inf), inf.respuestas, c0, { m: M.vigente(v1), id: v1.id, nombre: v1.nombre, version: 1 }, 'final', SS.versionDe ? SS.versionDe(inf) : undefined /* RG-10b */); if (x) inf.respuestas.__scoring = SS.resumen(x, '2026-12-13T15:10:00-05:00'); return X; };
})();
