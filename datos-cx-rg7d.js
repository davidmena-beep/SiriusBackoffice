// SIRIUS · Base simulada de la etapa RG-7d (v1.0 · 18/12/2026): escena rg7d-completo, un caso de «Ramos Técnicos y Generales» v2 con todas las secciones llenas.
// Los valores salen del informe del prototipo (20195, datos-informe-rg.js: valores, envío, redacción de IA-05, observaciones F3, fotos, mapas y rutas de IA-04 y documentos)
// llevados a las claves de la v2 donde existan (W.__RG7D.sinClave lista las que la v2 no tiene). Cada respuesta queda como la entrega la base: { valor, org };
// No aplica y No consultado con su motivo (org y motivo; en una fila, _estados); los textos de IA-05 en respuestas.__textos.estados (Texto desactualizado u Omitido).
// Fotos y documentos son evidencias del caso (los documentos con tipoArchivo «documento», sus páginas y los campos que se leyeron de ellos).
// La calificación (veredicto), las garantías exigidas y las no exigidas (Ya cumple y Descartada, con su motivo) van en calificaciones y garantias, con la forma del contrato.
// Solo para la escena (y para rg10b-casa y rg10b-industrial, RG-10b, que parten de este caso): no cambia ninguna otra.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ESC7 = ['rg7d-completo', 'rg10b-casa', 'rg10b-industrial'] /* RG-10b */; if (ESC7.indexOf(esc0()) < 0) return;
  const ID = '60081', RID = '60081-U1', sd = (x) => String(x == null ? '' : x), norm = (s) => sd(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(), cl = (x) => JSON.parse(JSON.stringify(x));
  const base = A.cxSim;
  A.cxSim = function (escena) { const X = base.call(this, escena); if (ESC7.indexOf(esc0()) < 0 || !X || !X.casos || !X.casos[0]) return X;
    const P = W.SIRIUS_INFORMES_RG, V2 = W.SIRIUS_RG_V2; if (!P || !P.casos || !P.casos['20195'] || !V2) return X;
    const C0 = P.casos['20195'], I0 = C0.informe, EN = P.envio || {}, RED = P.redaccion || {}, F3 = P.f3 || {}, OBS = (P.observacionesFotos || {}).fotos || {};
    const c = X.casos[0], inf = ((X.informes || {})[ID] || [])[0]; if (!inf) return X;
    // Dónde vive cada clave en la v2 y cómo se llama la fila de cada instancia («Norte» → norte; «Edificación 1» → edif1 con su nombre).
    const secDe = {}; V2.secs.forEach((s) => (s.fields || []).forEach((f) => { secDe[f.key] = s; }));
    const nombreInst = (inst) => { const IN = I0.instancias || {}; for (const k of Object.keys(IN)) { const x = (IN[k] || []).find((y) => y && typeof y === 'object' && y.id === inst); if (x) return x.nombre || inst; } return inst; };
    const filaDe = (s, inst) => { const r = s.rep || {}; if (r.tipo === 'fijo') { const it = (r.items || []).find((x) => norm(x.label) === norm(inst)); return it ? { id: it.cod, nombre: it.label } : null; } const n = (/(\d+)\s*$/.exec(sd(inst)) || [])[1]; return n ? { id: (r.prefijo || 'fila') + n, nombre: nombreInst(inst) } : null; };
    const RS = {}, filas = {}, sinClave = [], fila = (s, inst) => { const fi = filaDe(s, inst); if (!fi) return null; filas[s.id] = filas[s.id] || []; let r = filas[s.id].find((x) => x._fila === fi.id); if (!r) { r = { _fila: fi.id, _nombre: fi.nombre }; const tk = (s.rep || {}).titulo; if (tk && s.rep.tipo !== 'fijo') r[tk] = fi.nombre; filas[s.id].push(r); } return r; }; /* el nombre de la fila en su campo título (rg_con_nombre, rg_alm_nombre…) */
    /* una grilla del prototipo («Agente», «Estado del manómetro») queda con las columnas como las define la v2 («Agente (PQS, CO2, …)») */
    const SG = W.SiriusGrilla, colsV2 = (k) => { const f = (secDe[k].fields || []).find((x) => x.key === k) || {}; return Array.isArray(f.cols) ? f.cols : []; }, nomCol = (c) => (SG && SG.nombreCol ? SG.nombreCol(c) : sd(c));
    const grillaV2 = (k, a) => { const C = colsV2(k); return a.map((r) => { const o = {}; Object.keys(r || {}).forEach((x) => { const c = C.find((y) => y === x || norm(nomCol(y)) === norm(x)); o[c || x] = r[x]; }); return o; }); };
    const poner = (k, inst, valor, origen) => { const s = secDe[k]; if (!s) { if (sinClave.indexOf(k) < 0) sinClave.push(k); return; } const o = origen || {}, tipo = sd(o.tipo), esp = /^no (aplica|consultado)$/i.test(tipo), v = valor == null ? '' : Array.isArray(valor) ? grillaV2(k, cl(valor)) : (typeof valor === 'object' ? cl(valor) : sd(valor));
      if (s.rep && inst) { const r = fila(s, inst); if (!r) return; if (esp && v === '') { r._estados = r._estados || {}; r._estados[k] = { tipo, motivo: sd(o.motivo) }; } else r[k] = v; return; }
      RS[k] = esp && v === '' ? { valor: '', org: tipo, motivo: sd(o.motivo) } : { valor: v, org: /solicitud/i.test(tipo) ? 'solicitud' : 'Campo' }; };
    (I0.valores || []).forEach((x) => poner(x.clave, x.instancia, x.valor, x.origen));
    (EN.valores || []).forEach((x) => poner(x.clave, x.instancia, x.valor, x.origen));
    (EN.cambiosPosteriores || []).forEach((x) => poner(x.clave, x.instancia, x.valor, x.origen));
    // Textos de IA-05 (redacción y observaciones F3); los omitidos y el desactualizado, en __textos.
    const TX = { todos: 'Aceptado', estados: {} }, claveTx = (k, inst) => { const s = secDe[k], fi = s && s.rep && inst ? filaDe(s, inst) : null; return fi ? k + '@' + fi.id : k; };
    (RED.textos || []).concat(F3.textos || []).forEach((t) => poner(t.clave, t.instancia, t.texto, { tipo: 'IA' }));
    (((EN.textos || {}).excepciones) || []).forEach((e) => { if (/desactualizado/i.test(e.estado)) { const cp = (EN.cambiosPosteriores || []).find((z) => z.instancia === e.instancia) || {}; TX.estados[claveTx(e.clave, e.instancia)] = { estado: 'Texto desactualizado', clave: cp.clave || '', anterior: cp.anterior, valor: cp.valor }; }
      else if (/editado/i.test(e.estado)) { const s = secDe[e.clave], r = s && s.rep ? fila(s, e.instancia) : null; if (r && r[e.clave]) r[e.clave] = sd(r[e.clave]).replace('2013', '2015'); TX.estados[claveTx(e.clave, e.instancia)] = { estado: 'Editado', cambio: e.cambio || '' }; } });
    (RED.omitidos || []).forEach((o) => { TX.estados[claveTx(o.clave, o.instancia)] = { estado: 'Omitido', motivo: o.motivo || '' }; });
    Object.keys(filas).forEach((sid) => { RS[sid] = { valor: filas[sid], org: 'Campo' }; }); RS.__textos = TX;
    inf.respuestas = RS;
    // Fotos (asignadas, confirmadas y por confirmar, como quedaron al enviar) con su observación; mapas y rutas de Contexto externo con su fuente.
    const estF = {}; (EN.fotos || []).forEach((x) => { (x.ids || [x.id]).forEach((id) => { estF[id] = x; }); });
    const evSec = (cod) => V2.secs.find((s) => (s.evidencias || []).some((e) => e.etiqueta === cod)) || null;
    const vistos = {}, fotos = (I0.fotos || []).concat(F3.fotos || []).filter((f0) => f0 && !vistos[f0.id] && (vistos[f0.id] = true)) /* una vez cada foto (otra pantalla pudo sumar las de F3 al informe) */.map((f0) => { const e = estF[f0.id] || {}, f = Object.assign({}, f0, e.codigo ? { codigo: e.codigo, etiqueta: e.etiqueta, instancia: e.instancia } : {}), s = evSec(f.codigo), fi = s && s.rep && f.instancia ? filaDe(s, f.instancia) : null;
      return { id: 'ev-' + ID + '-' + f.id, caso: ID, riesgo: RID, paso: sd(f.codigo), etiqueta: f.etiqueta || '', nombre: f.etiqueta || '', seccion: s ? s.id : '', fila: fi ? fi.id : '', portada: f.id === 'F01', hora: '2026-10-16T' + (f.hora || '09:00'), estado: e.estado || f.estado || '', canal: f.canal || 'App del inspector', fuente: f.fuente || '', observacion: OBS[f.id] || '', url: '', tipoArchivo: f.estado === 'Documento detectado' ? 'documento' : 'foto' }; }).filter((x) => x.tipoArchivo === 'foto');
    const docs = (I0.documentos || []).concat(EN.documentos || []).map((d0) => ({ id: 'doc-' + ID + '-' + d0.id, caso: ID, riesgo: RID, paso: 'documento' /* el Back-office lista las evidencias con paso */, tipoArchivo: 'documento', nombre: d0.nombre, paginas: d0.paginas || 0, campos: (d0.camposLeidos || []).map((k) => sd(k).split(' · ')[0]), cumpleEn: d0.cumpleEn || [], estado: 'Asignado', url: '' }));
    X.evidencias = X.evidencias || {}; X.evidencias[ID] = fotos.concat(docs);
    // El caso, la visita y el informe enviado, como 20195.
    const CA = C0.caso || {}, U = CA.ubicacion || {}, ramos = (CA.ramos || []).map((r) => r.ramo), suma = (CA.ramos || []).reduce((a, r) => a + (Number(r.valorAsegurado) || 0), 0);
    Object.assign(c, { asegurado: CA.asegurado, ident: (CA.identificacion || {}).numero || '', ramo: ramos[0], ramos, bien: U.tipoBien + ' · ' + U.direccion, estado: 'Inspeccionado', modalidad: 'Presencial' });
    c.riesgos = [{ id: RID, label: U.tipoBien, detalle: 'Ubicación 1 · ' + U.direccion, cobertura: ramos.join(' · '), estado: 'Inspeccionado' }];
    c.riesgosBase = [{ id: RID, descripcion: U.tipoBien + ' · ' + U.direccion, composicion: 'Ubicación', suma, datos: { direccion: U.direccion, ciudad: U.canton, giro: CA.giro } }];
    c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: (CA.visita || {}).inspector || 'Luis Andrade', inicio: '2026-10-16T09:05', llegada: '2026-10-16T09:05', fin: '2026-10-16T12:02', quienRecibe: CA.asegurado });
    const ci = { valor: 'Asegurable con garantías', comentario: 'Local ordenado; falta centralizar la detección y entregar el plan de emergencia.', por: c.visita.inspector, hora: '2026-10-18T20:30' };
    Object.assign(inf, { estado: 'Completo', enviadoEn: '2026-10-18T20:30', enviadoPor: EN.enviadoPor || 'Luis Andrade', completadoPor: 'Verónica Lema', completadoEn: '2026-10-18T21:05', decision: null, criterioInspector: ci }); c.criterioInspector = Object.assign({}, ci, { hora: '18/10/2026 · 20:30' });
    X.calificaciones = X.calificaciones || {}; X.calificaciones[ID] = [{ riesgoId: RID, veredicto: 'Asegurable con garantías', resultado: 'Asegurable con garantías', por: 'Verónica Lema', rol: 'Ejecutivo de inspecciones', hora: '2026-10-18T21:10' }];
    // Garantías del caso (SQL 55): las exigidas, las recomendaciones y los documentos (Pendiente) y las no exigidas (Retirada, con la decisión y el motivo).
    const g = (codigo, estado, extra) => Object.assign({ id: 'g7d-' + codigo.toLowerCase(), caso: ID, riesgo: RID, codigo, titulo: '', texto: '', ramo: '', prioridad: '', plazoDias: null, vence: '', estado, origen: 'Calificador', respaldo: null, ampliaciones: [], endosos: [], historial: [] }, extra || {});
    const quien = { por: 'Verónica Lema', fecha: '2026-10-18T21:10' }, no = (codigo, decision, motivo) => g(codigo, 'Retirada', { vence: '2026-10-18', decision, motivo, historial: [Object.assign({ que: decision, motivo }, quien)] });
    X.garantias = (Array.isArray(X.garantias) ? X.garantias : []).filter((x) => sd(x.caso) !== ID).concat([
      g('GAR-INC-03', 'Pendiente', { plazoDias: 90, vence: '2027-01-16', ramo: 'Incendio y líneas aliadas' }), g('GAR-ROB-01', 'Pendiente', { plazoDias: 30, vence: '2026-11-17', ramo: 'Robo' }),
      g('REC-02', 'Pendiente', { plazoDias: 180, vence: '2027-04-16', ramo: 'Incendio y líneas aliadas' }), g('REC-05', 'Pendiente', { plazoDias: 180, vence: '2027-04-16', ramo: 'Incendio y líneas aliadas' }),
      g('DOC-01', 'Pendiente', { plazoDias: 30, vence: '2026-11-17' }), g('DOC-02', 'Pendiente', { plazoDias: 30, vence: '2026-11-17' }),
      no('GAR-INC-01', 'Ya cumple', 'rg_bom_permiso = Vigente del año en curso'), no('GAR-INC-02', 'Ya cumple', 'C.2 = 5 de 5'),
      no('GAR-INC-07', 'Descartada', 'Propuesta del asistente: el plan de emergencia se pide como documento (DOC-01) y la brigada queda en la recomendación REC-02')]);
    // Calificación guardada con el modelo vigente (la misma que guardaría «Completar y enviar»).
    try { const SS = W.SiriusScoring, M = W.SIRIUS_MOTOR, B = W.SIRIUS_MODELOS_CALIFICACION, m0 = B && (B.modelos || []).find((x) => x && x.id === 'sv3');
      if (SS && M && m0) { const x = SS.calcular(SS.formularioDe(inf), inf.respuestas, c, { m: M.vigente(m0), id: m0.id, nombre: m0.nombre, version: m0.vigenteVersion || m0.version || 1 }, 'final', SS.versionDe ? SS.versionDe(inf) : undefined /* RG-10b */); if (x) inf.respuestas.__scoring = SS.resumen(x, '2026-10-18T21:05:00-05:00'); } } catch (e) { /* sin modelo: la calificación en vivo */ }
    W.__RG7D = { valores: Object.keys(RS).length, sinClave, fotos: fotos.length, documentos: docs.length };
    return X; };
})();
