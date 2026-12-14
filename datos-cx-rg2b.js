// SIRIUS · Escenas del informe de Ramos Generales con secciones que se repiten (v1.0 · etapa RG-2b · DEC-240 a DEC-244 · 13/12/2026; v1.2 · RG-2n · SQL 195: «Ramos Técnicos y Generales» con nombreAnterior;
//   v1.3 · RG-2c · SQL 197: rg2c (Catálogos › Parámetros de cálculo como Administrador, con la v2 en SIRIUS_FORMULARIOS para «Dónde se usa») y rg2c-informe (el caso con los datos de los cálculos)).
// rg2c-informe: el caso 60081 con área 2.850 m² (Galpón 1 de 9 m y Oficinas de 6 m de altura), Pichincha, CIIU C1010, Zona V, riesgo Ordinario, 20 detectores, Lindero Norte «1–2 pisos»,
//   siniestros del 10/05/2019, 01/02/2023 y 20/11/2025, inspección el 13/12/2026 y agravantes 3 Sí, 5 No y 1 vacío. Abre en Protección contra incendios.
// v1.4 · RG-2p · SQL 199: rg2p abre Formularios como Administrador (la v2 › Ubicación › «Provincia» y su «Dato de la solicitud»).
// v1.5 · RG-2q · SQL 200: rg2q (los datos de rg2c-informe con Provincia Tungurahua y Cantón Ambato; abre en Ubicación con el foco en Cantón) y rg2q-num
//   (Descripción constructiva con una sola edificación, «Bodega de producto terminado», con el área como la escribió la app: «1.320»).
// v1.14 · RG-3e: rg3c-unbien (el 60081 con un solo bien en la forma exacta de la conexión: sin c.riesgos ni c._rid, riesgosBase sin el bien, total en el caso e informe con
//   riesgoId null y riesgo = la descripción del bien; «Informe por completar» en «Criterio y decisión»); documentoRegistrar resuelve «<caso>-U<n>» por el número, como sirius_riesgo_ref.
// v1.13 · RG-3d: rg3c-sinref (los datos de rg3c-tec con el informe sin riesgoId y con riesgo = la descripción del bien, como llega de producción).
// v1.12 · RG-3c: rg3c-tec y rg3c-aps (el 60081 de rg3s-final con la vista previa del Informe técnico o del Resumen para el APS): las fotos de la visita (portada y por
//   edificación, sin url: imagen de prueba), el Lindero Sur a 4 m (bajo la distancia mínima por colapso), el Oeste, el nivel de cada amenaza natural, el criterio del inspector
//   y documentoRegistrar de la base simulada (código «RG-60081-U1-xxxxxxxx» o «RA-…» para el resumen, con el estado del riesgo).
// v1.11 · RG-3v: rg3v (el 60081 con ramos ['Incendio y líneas aliadas', 'Robo'], como los entrega CX-12 desde casos.datos.ramos) y rg3v-ns (Nueva solicitud con dos ramos).
// v1.10 · RG-3u: plantillaClave «<formulario> · Presencial» y plantilla «<formulario> · Presencial v2», como el 60058 en producción.
// v1.9 · RG-3t: el informe del 60081 trae plantilla como la entrega la conexión («Ramos Técnicos y Generales v2») y plantillaClave = el formulario.
// v1.8 · RG-3s: rg3s (Simulador como Administrador) y rg3s-final (el informe enviado, con el resultado final); rg3a-sim toma el 60081 de aquí (Galpón 1 con 4–6 pisos).
// v1.7 · RG-3b: rg3b (el informe de rg2c-informe en «Criterio y decisión») y rg3b-cal (el mismo informe completado, «Pendiente calificación»).
// v1.6 · RG-3a · SQL 201: rg3a y rg3a-sim con la base simulada como Administrador (Modelos de calificación; datos-cx-modelos.js pone SIRIUS_MODELOS_CALIFICACION y el 60081 en el Simulador).
// rg2b: el caso 60081 con la conexión simulada (Textiles Andinos del Norte S.A., Incendio y líneas aliadas + Robo, giro Industrial) en «Informe por completar», con la v2 de
//   «Ramos Técnicos y Generales» (SIRIUS_RG_V2, la que deja el SQL 194). Linderos: Norte completo, Sur a medias (falta la distancia) y Este con solo la descripción;
//   Descripción constructiva: «Galpón 1» y «Oficinas». Abre en Linderos con la lista de secciones contraída.
// rg2b-pend: el mismo caso con «Secciones del informe» abierta: los pendientes por fila («Lindero Sur › Distancia al colindante») e «Ir al siguiente pendiente».
// RG-2a (v1.1): rg2a y rg2a-campo abren Formularios como Administrador con la misma base simulada.
// Solo en estas escenas: el formulario va en SIRIUS_FORMULARIOS como lo deja el SQL 194 (modular: false): la v1 Vigente con sus módulos y sin secciones (la de los datos
// del prototipo) y la v2 Borrador tal como viene (22 secciones, rep e incluye); con la base real manda lo publicado.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO, V2 = W.SIRIUS_RG_V2; if (!A || !A.cxSim || !A.formularios || !V2 || !Array.isArray(V2.secs)) return;
  const ESC = { rg2b: 1, 'rg2b-pend': 1, rg2a: 1, 'rg2a-campo': 1, rg2c: 1, 'rg2c-informe': 1, rg2p: 1, rg2q: 1, 'rg2q-num': 1, rg3a: 1, 'rg3a-sim': 1, rg3b: 1, 'rg3b-cal': 1, rg3s: 1, 'rg3s-final': 1, rg3v: 1, 'rg3v-ns': 1, 'rg3c-tec': 1, 'rg3c-aps': 1, 'rg3c-sinref': 1, 'rg3c-unbien': 1 }, ADMIN = { rg2a: 1, 'rg2a-campo': 1, rg2c: 1, rg2p: 1, rg3a: 1, 'rg3a-sim': 1, rg3s: 1, 'rg3v-ns': 1 }, ID = '60081', RID = ID + '-U1', FORM = V2.formulario, VER = V2.version;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  Object.keys(ESC).forEach((k) => { A.cxEscenas[k] = [ID, 'interno', 'ejecutivo']; });
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF.call(this, E); if (!r || !ESC[esc0()] || !Array.isArray(r.formularios)) return r;
    if (r.formularios.some((f) => f && f.name === FORM)) return r; const PL = ((E || W.SIRIUS_EJEMPLO || {}).plantillasRG) || {}, T = Object.keys(PL).map((k) => PL[k]).find((x) => x && x.tipoObjeto === 'Ubicación' && String(x.version) === '1') || {}; /* RG-2n: la v1 por su tipo de objeto */
    const v1 = { n: 1, estado: 'Vigente', desde: T.desde || '2026-08-01', vigenteDesde: T.desde || '2026-08-01', mod: T.mod || '', by: T.by || 'Andrea Salazar', motivo: 'Plantilla modular', informes: 0, log: [], secs: [], steps: [], modulos: JSON.parse(JSON.stringify(T.modulos || [])) };
    const v2 = { n: VER, estado: V2.estado || 'Borrador', desde: '', vigenteDesde: '', mod: '2026-12-12', by: 'Andrea Salazar', motivo: '', informes: 0, log: [], secs: JSON.parse(JSON.stringify(V2.secs)), steps: [] };
    const id = T.id || 'frg'; r.formularios.push({ id, name: FORM, tipo: T.tipo || 'Ramos Generales', alcance: T.alcance || 'Ubicación', tipoObjeto: T.tipoObjeto || 'Ubicación', modoCaptura: T.modoCaptura || 'Libre', compania: T.compania || 'Aseguradora del Sur', prefijo: 'rg_', modular: false, nombreAnterior: V2.nombreAnterior || T.nombreAnterior || '' /* RG-2n · SQL 195 */, versions: [v1, v2] }); r.vigentes[id] = 1;
    return r; };
  // RG-3v: en rg3v-ns, crearCaso lo aplica la base simulada de coordinación (como en cxnuevarg); las demás acciones siguen igual.
  const baseAp = A.aplicar; A.aplicar = function (X, tipo, d) { const CCx = W.SIRIUS_CX_COORD; if (tipo === 'crearCaso' && esc0() === 'rg3v-ns' && CCx && CCx.aplicar) { const r = CCx.aplicar(X, tipo, d), lim = (L) => (Array.isArray(L) ? L : []).map((x) => String(x || '').trim()).filter((x, i, a) => x && a.indexOf(x) === i); /* como el SQL 203 (casos.datos.ramos, sin vacíos ni repetidos) y CX-12 (casos[].ramos) */
    const c = r && r.ok !== false && r.caso ? (X.casos || []).find((x) => x && String(x.id) === String(r.caso)) : null, L = lim(d && d.ramos); if (c && L.length) { c.ramos = L; c.ramo = L[0]; } return r; } return baseAp ? baseAp.call(this, X, tipo, d) : null; };
  // RG-3c: documentoRegistrar de la base simulada para los PDF del 60081 en estas escenas (como la de Equipo: 8 caracteres de la huella, el estado del riesgo y su veredicto).
  if (A.cxEquipo && A.cxEquipo.documentoRegistrar) { const regEq = A.cxEquipo.documentoRegistrar, E3 = Object.keys(ESC); /* las escenas del 60081 (rg3c-tec y rg3c-aps, y las demás para «Revisa el PDF») */ A.cxEquipo.escenas = (A.cxEquipo.escenas || []).concat(E3);
    A.cxEquipo.documentoRegistrar = function (X, d) { if (E3.indexOf(esc0()) < 0) return regEq(X, d); const c = ((X && X.casos) || []).find((k) => String(k.id) === String((d || {}).caso)), RL = c && Array.isArray(c.riesgos) ? c.riesgos : [], nU = Number((/-U(\d+)$/i.exec(String((d || {}).riesgo || '')) || [])[1]) || 0;
      const r = !c ? null : RL.find((x) => String(x.id) === String(d.riesgo)) || (RL.length ? RL[nU - 1] || null : nU === 1 ? { estado: c.estado } : null); /* RG-3e: como sirius_riesgo_ref, «<caso>-U<n>» es el bien n; sin lista (un solo bien), el caso */
      if (!r) return Promise.resolve({ ok: false, mensaje: 'La base no encontró la ubicación del documento.' }); if (!/^[0-9a-f]{64}$/.test(String(d.huella || ''))) return Promise.resolve({ ok: false, mensaje: 'Falta la huella del documento' });
      const re = r.riesgo_estado || {}, cod = String(d.huella).slice(0, 8).toUpperCase(), pre = /resumen/.test(String(d.documento)) ? 'RA' : 'RG', u = String(d.riesgo).slice(String(c.id).length + 1);
      return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + c.id + '-' + u + '-' + cod, generadoEn: '2026-12-13T16:05:00-05:00', por: ((X.usuario || {}).nombre) || '', estado: re.estado || r.estado || '', veredicto: re.veredicto || null }); }; }
  const R = (valor, org) => ({ valor, org: org || 'Campo' });
  const baseSim = A.cxSim;
  A.cxSim = function (escena) { if (!ESC[escena]) return baseSim.call(this, escena);
    const X = baseSim.call(this, 'autoporseccion'); if (!X) return null; const c = X.casos[0], viejo = c.id, inf = (X.informes[viejo] || [])[0]; if (!inf) return X;
    Object.assign(c, { id: ID, orden: 'EMI-2026-160081', ramo: 'Incendio y líneas aliadas', ramos: ['Incendio y líneas aliadas', 'Robo'], tipoRiesgo: 'Ramos Generales', asegurado: 'Textiles Andinos del Norte S.A.', ident: '1792456780001', placa: '', placas: [],
      bien: 'Planta textil · Panamericana Norte km 12, Carapungo, Quito', fecha: '2026-12-08', registrado: '2026-12-08T09:20', vence: '2026-12-15T17:00', formularios: [FORM], solicitud: { formularios: [FORM] }, modalidad: 'Presencial',
      contacto: { nombre: 'Gabriela Torres', cel: '0991230081' },
      riesgos: [{ id: RID, label: 'Planta Carapungo', detalle: 'Ubicación 1 · Panamericana Norte km 12', cobertura: 'Incendio y líneas aliadas · Robo', estado: 'Informe por completar' }],
      riesgosBase: [{ id: RID, descripcion: 'Planta textil · Panamericana Norte km 12, Carapungo, Quito', composicion: 'Ubicación', suma: 2850000, datos: { direccion: 'Panamericana Norte km 12, Carapungo', ciudad: 'Quito', giro: 'Industrial' } }] });
    c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: 'Mauricio Endara', inicio: '2026-12-11T09:05', llegada: '2026-12-11T09:05', fin: '2026-12-11T11:40', quienRecibe: 'Gabriela Torres' });
    Object.assign(inf, { riesgo: RID, riesgoId: RID, plantillaClave: FORM + ' · ' + c.modalidad, plantilla: FORM + ' · ' + c.modalidad + (VER !== 1 && String(VER) !== '1' ? ' v' + VER : ''), plantillaVersion: VER, /* RG-3t/RG-3u: como la entrega la base: «<formulario> · <modalidad>» y « vN» si la versión no es 1 */ enviadoEn: '2026-12-11T11:40', enviadoPor: 'Mauricio Endara', canal: 'App del inspector' });
    inf.respuestas = {
      rg_gen_asegurado: R('Textiles Andinos del Norte S.A.', 'solicitud'), rg_gen_ruc: R('1792456780001', 'solicitud'), rg_gen_entrevistado: R('Gabriela Torres'), rg_gen_cargo_entrevistado: R('Jefa de mantenimiento'),
      rg_gen_tipo_propiedad: R('Propio'), rg_gen_anio_inicio: R('1998'), rg_gen_giro: R('Industrial'), rg_gen_ciiu: R('C1312 · Tejedura de productos textiles'),
      rg_ubi_direccion: R('Panamericana Norte km 12, Carapungo'), rg_ubi_canton: R('Quito'), rg_ubi_provincia: R('Pichincha'), rg_ubi_latitud: R('-0.0921'), rg_ubi_longitud: R('-78.4495'), rg_ubi_area_predio: R('8400'),
      // Linderos (fija): Norte completo, Sur sin la distancia, Este con la descripción; Oeste vacío.
      rg_lin: { valor: [
        { _fila: 'norte', _nombre: 'Norte', rg_lin_tipo_riesgo: 'Vía pública', rg_lin_descripcion: 'Panamericana Norte, 4 carriles', rg_lin_altura_colindante: '1–2 pisos', rg_lin_tipo_estructura: 'Hormigón armado', rg_lin_distancia: '18' },
        { _fila: 'sur', _nombre: 'Sur', rg_lin_tipo_riesgo: 'Industria', rg_lin_descripcion: 'Bodega de una distribuidora de pinturas', rg_lin_altura_colindante: '3–5 pisos', rg_lin_tipo_estructura: 'Metálica', rg_lin_distancia: '' },
        { _fila: 'este', _nombre: 'Este', rg_lin_descripcion: 'Lote baldío con maleza' }], org: 'Campo' },
      // Descripción constructiva (libre): dos edificaciones.
      rg_con: { valor: [
        { _fila: 'edif1', _nombre: 'Galpón 1', rg_con_nombre: 'Galpón 1', rg_con_area: '2400', rg_con_descripcion: 'Tejeduría y bodega de hilos', rg_con_pisos: '1–3', rg_con_altura_m: '9', rg_con_anio_construccion: '2008', rg_con_conservacion: 'Bueno', rg_con_paredes: 'Hormigón o bloque', rg_con_techo: 'Metálico o teja', rg_con_estructura: 'Acero protegido', rg_con_medios_egreso: 'Existen y libres' },
        { _fila: 'edif2', _nombre: 'Oficinas', rg_con_nombre: 'Oficinas', rg_con_area: '450', rg_con_pisos: '1–3', rg_con_conservacion: 'Bueno', rg_con_paredes: 'Hormigón o bloque', rg_con_techo: 'Losa de hormigón', rg_con_medios_egreso: 'Existen y libres' }], org: 'Campo' } };
    if (escena === 'rg2c-informe' || escena === 'rg2c' || escena === 'rg2q' || escena === 'rg2q-num' || escena === 'rg3b' || escena === 'rg3b-cal' || escena === 'rg3a-sim' || escena === 'rg3s' || escena === 'rg3s-final' || escena === 'rg3v' || escena === 'rg3c-tec' || escena === 'rg3c-aps' || escena === 'rg3c-sinref' || escena === 'rg3c-unbien') { /* RG-3e: rg3c-unbien */ /* RG-3d: rg3c-sinref */ /* RG-3c: rg3c-tec y rg3c-aps */ /* RG-3v: rg3v */ /* RG-3s: también rg3a-sim, rg3s y rg3s-final */ /* RG-3b: rg3b y rg3b-cal con los datos de rg2c-informe */ /* RG-2c · SQL 197: los datos que leen los cálculos con parámetros (rg2c también, para ver el informe después de cambiar una tabla) */
      const RS = inf.respuestas, si = (v) => R(v);
      Object.assign(RS, { rg_gen_ciiu: R('C1010 · Procesamiento y conservación de carne'), rg_nat_zona_sismica: R('Zona V'), rg_pci_ext_existe: R('Sí'), rg_pci_tipo_riesgo: R('Ordinario'), rg_pci_det_existe: R('Sí'), rg_pci_det_instalados: R('20'),
        rg_sin_siniestros: { valor: [{ ramo: 'Incendio y líneas aliadas', fecha: '10/05/2019', estado: 'Pagado', monto: '18500' }, { ramo: 'Robo', fecha: '01/02/2023', estado: 'Liquidado', monto: '4200' }, { ramo: 'Incendio y líneas aliadas', fecha: '20/11/2025', estado: 'Pago parcial', monto: '12750' }], org: 'Campo' },
        rg_cmb_agr_01: si('Sí'), rg_cmb_agr_02: si('Sí'), rg_cmb_agr_03: si('Sí'), rg_cmb_agr_04: si('No'), rg_cmb_agr_05: si('No'), rg_cmb_agr_06: si('No'), rg_cmb_agr_07: si('No'), rg_cmb_agr_08: si('No') });
      RS.rg_con.valor[1].rg_con_altura_m = '6';
      c.visita = Object.assign({}, c.visita, { inicio: '2026-12-13T09:05', llegada: '2026-12-13T09:05', fin: '2026-12-13T11:40' }); Object.assign(inf, { enviadoEn: '2026-12-13T11:40' }); }
    if (escena === 'rg2q') Object.assign(inf.respuestas, { rg_ubi_provincia: R('Tungurahua'), rg_ubi_canton: R('Ambato'), rg_ubi_direccion: R('Av. Indoamérica km 4, Izamba') }); /* RG-2q · SQL 200 */
    if (escena === 'rg2q-num') inf.respuestas.rg_con = { valor: [{ _fila: 'edif1', _nombre: 'Bodega de producto terminado', rg_con_nombre: 'Bodega de producto terminado', rg_con_area: '1.320', rg_con_pisos: '1–3', rg_con_altura_m: '9', rg_con_anio_construccion: '2015', rg_con_conservacion: 'Bueno', rg_con_paredes: 'Hormigón o bloque', rg_con_techo: 'Metálico o teja', rg_con_estructura: 'Acero protegido', rg_con_medios_egreso: 'Existen y libres' }], org: 'Campo' }; /* RG-2q: el área como la escribió la app */
    if (escena === 'rg3b') { const ciI = { valor: 'Asegurable', comentario: 'Planta ordenada; los extintores se están recargando.', por: 'Mauricio Endara', hora: '2026-12-13T11:40' }; inf.criterioInspector = ciI; c.criterioInspector = Object.assign({}, ciI, { hora: '13/12/2026 · 11:40' }); } /* RG-3b: el criterio del inspector en campo (Asegurable), para comparar con el sugerido */
    if (escena === 'rg3a-sim') inf.respuestas.rg_con.valor[0].rg_con_pisos = '4–6'; /* RG-3a: Galpón 1 con 4–6 pisos para ver «Peor caso» (antes lo agregaba datos-cx-modelos.js a los datos de ejemplo) */
    if (escena === 'rg3b-cal' || escena === 'rg3s-final' || escena === 'rg3c-tec' || escena === 'rg3c-aps' || escena === 'rg3c-sinref') { /* RG-3c: también rg3c-tec y rg3c-aps */ /* RG-3d: y rg3c-sinref */ /* RG-3b: el informe ya completado y enviado a calificación por el Ejecutivo; respuestas.__scoring lo pone datos-cx-modelos.js */
      c.estado = 'Pendiente calificación'; (c.riesgos || []).forEach((r0) => { r0.estado = 'Pendiente calificación'; });
      Object.assign(inf, { estado: 'Completo', completadoPor: 'Daniela Ruiz', completadoEn: '2026-12-13T15:10', decision: { tipo: 'cambiar', criterio: 'No asegurable', motivo: 'Sin extintores instalados ni mantenimiento; detección sin central.', por: 'Daniela Ruiz', rol: 'Ejecutivo de inspecciones', hora: '2026-12-13T15:10' } }); }
    const hist = [{ hora: ['rg2c-informe', 'rg2q', 'rg2q-num', 'rg3b', 'rg3b-cal', 'rg3a-sim', 'rg3s', 'rg3s-final', 'rg3v', 'rg3c-tec', 'rg3c-aps', 'rg3c-sinref', 'rg3c-unbien'].indexOf(escena) >= 0 ? '2026-12-13T11:40' : '2026-12-11T11:40', accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · ' + FORM + ' v' + VER, actor: 'Mauricio Endara', rol: 'Inspector' },
      { hora: '2026-12-08T09:20', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión · Incendio y líneas aliadas + Robo', actor: 'BPM de Emisión', rol: 'Sistema' }];
    const out = { usuario: X.usuario, casos: [c], detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {} };
    const RG3C = escena === 'rg3c-tec' || escena === 'rg3c-aps' || escena === 'rg3c-sinref' || escena === 'rg3c-unbien', UNO = escena === 'rg3c-unbien', fotos = [];
    if (UNO) { const desc = c.bien; c.total = (c.riesgosBase[0] || {}).suma; delete c.riesgos; delete c._rid; c.riesgosBase = []; inf.riesgoId = null; inf.riesgo = desc; } /* RG-3e: un solo bien, como lo entrega la conexión (sin RREF) */
    if (escena === 'rg3c-sinref') { delete inf.riesgoId; inf.riesgo = 'Planta textil · ' + c.ramos.join(', '); } /* RG-3d: como llega de producción (el 60058): sin riesgoId y riesgo = la descripción del bien */
    if (RG3C) { /* RG-3c: datos de campo para los capítulos del PDF (no cambian la calificación: B.4 lee el tipo de riesgo y C.1 a C.6 no leen estas filas) */
      const RS = inf.respuestas, L0 = RS.rg_lin.valor; L0[1].rg_lin_distancia = '4'; L0.push({ _fila: 'oeste', _nombre: 'Oeste', rg_lin_tipo_riesgo: 'Baldío', rg_lin_descripcion: 'Terreno sin construcción', rg_lin_distancia: '20' });
      RS.rg_nat = { valor: [{ _fila: 'sismico', _nombre: 'Sísmico', rg_nat_exposicion: 'Alta', rg_nat_descripcion: 'Zona V · factor Z 0,40' }, { _fila: 'inundacion', _nombre: 'Inundación', rg_nat_exposicion: 'Baja', rg_nat_descripcion: 'Sin historial de inundaciones' },
        { _fila: 'volcanico', _nombre: 'Volcánico', rg_nat_exposicion: 'Media', rg_nat_descripcion: 'Caída de ceniza · Cotopaxi' }, { _fila: 'vientos_y_rayos', _nombre: 'Vientos y rayos', rg_nat_exposicion: 'Baja' },
        { _fila: 'maremoto', _nombre: 'Maremoto', rg_nat_descripcion: 'Sierra: no aplica' }, { _fila: 'deslizamiento', _nombre: 'Deslizamiento', rg_nat_exposicion: 'Baja', rg_nat_descripcion: 'Terreno plano' }], org: 'Campo' };
      const ci = { valor: 'Asegurable', comentario: 'Planta ordenada; los extintores se están recargando.', por: 'Mauricio Endara', hora: '2026-12-13T11:40' }; inf.criterioInspector = ci; c.criterioInspector = Object.assign({}, ci, { hora: '13/12/2026 · 11:40' });
      const F = (paso, nombre, seccion, fila, hora, portada) => fotos.push({ id: 'ev-' + ID + '-' + (fotos.length + 1), caso: ID, paso, nombre, seccion, fila: fila || '', portada: !!portada, hora: '2026-12-13T' + hora, riesgo: UNO ? null : RID, gps: [-0.0921, -78.4495], precision: 8, dispositivo: 'Samsung A54', canal: 'App del inspector', estado: 'Aceptada', url: '' });
      F('rg_fachada', 'Fachada principal', 'rg_gen', '', '09:12', true); F('rg_vista_general', 'Vista general del predio', 'rg_ubi', '', '09:15', true); F('rg_acceso', 'Acceso vehicular', 'rg_ubi', '', '09:18', true);
      F('rg_con_fachada', 'Galpón 1 · Fachada', 'rg_con', 'edif1', '09:31'); F('rg_con_cubierta', 'Galpón 1 · Cubierta', 'rg_con', 'edif1', '09:34'); F('rg_con_interior', 'Galpón 1 · Interior', 'rg_con', 'edif1', '09:37');
      F('rg_con_fachada', 'Oficinas · Fachada', 'rg_con', 'edif2', '09:52'); F('rg_con_gradas', 'Oficinas · Gradas', 'rg_con', 'edif2', '09:55');
      F('rg_lin_sur', 'Lindero Sur', 'rg_lin', 'sur', '10:10'); F('rg_pci_extintores', 'Extintores del Galpón 1', 'rg_pci', '', '10:25'); }
    out.eventos[ID] = hist; out.evidencias[ID] = fotos; out.controles[ID] = []; out.informes[ID] = [inf]; out.calificaciones[ID] = [];
    if (ADMIN[escena]) out.usuario = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] }; /* RG-2a: Formularios */
    return out; };
})();
