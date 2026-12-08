// SIRIUS · Informe y PDF con las grillas nuevas de Extras e Implementos con la conexión simulada (v1.2 · provisional · etapa EX-4 · 02/12/2026)
// v1.2 (EX-4): las filas que llegan de una app traen _cliente = { por, loTiene, motivo, foto, agregado } (SQL 134). cxinfextras: Aros sin _cliente (informe anterior),
//   Neblineros «No lo tengo · Lo retiré» del cliente (no suma) y Barras de techo agregado por el cliente; cxinfimpl: Martillo sin _cliente, Pulgar hidráulico de la
//   solicitud que el cliente no tiene y Cucharón zanjador agregado por el cliente.
// v1.1 (EX-3a): escena cxextrasfotos (caso 50007 · Vehículos livianos 14): 2 extras de la solicitud —Aros de aleación con su foto «extra_aros_de_aleacio_n» y Neblineros sin foto— y
//   Barras de techo que agregó el cliente con su foto «extra_barras_de_techo». Cada fila une su foto como la base (SQL 125): _paso y _evidencia.
// El SQL 121 publicó Vehículos livianos 14 y la versión siguiente de Equipo y maquinaria con grillas nuevas: veh_extras (Extra, Marca, Modelo, Cantidad, Valor unitario,
// Valor total, Lo tiene, Motivo y Foto) y em_implementos (Descripción, Marca, Modelo, Serie, Cantidad, Valor unitario, Valor total, Lo tiene, Motivo y Foto); las sumas
// pasan a SUMA({veh_extras}.valor_total) y SUMA({em_implementos}.valor_total). Al crear el informe la base copia las filas de la solicitud con origen «Solicitud»;
// cada fila trae la clave de cada columna, su etiqueta (marca, valor_total…) y los nombres de antes (descripcion, valor).
// Esta base simulada solo sirve a las escenas:
//   cxinfextras (caso 50007 · Vehículos livianos 14 · 3 extras: Aros de aleación Enkei 4 × 250 de la solicitud; Neblineros 1 × 90 de la solicitud que ya no tiene
//               «Lo retiré»; Otro: Barras de techo Thule 1 × 320 que agregó el inspector).
//   cxinfimpl   (caso 50087 · Equipo y maquinaria v4 · Excavadora Caterpillar 320 GX con 1 implemento de la solicitud: Martillo hidráulico Stanley MBX11872, 1 × 18.500).
// Las definiciones de las grillas son las de la base (SiriusGrilla.DEF_SOLICITUD, que copia el SQL 121).
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } };
  A.cxEscenas.cxinfextras = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.modocompletar = ['50087', 'interno', 'ejecutivo']; /* WS-1 */ A.cxEscenas.cxextrasfotos = ['50007', 'interno', 'ejecutivo']; /* EX-3a */ A.cxEscenas.evtodas = ['50007', 'interno', 'ejecutivo']; /* WS-5 */ A.cxEscenas.lecturaespera = ['50007', 'interno', 'ejecutivo']; /* IA-5d */ /* cxinfimpl se registra en datos-cx-equipo.js (arma el caso de Equipo) */
  const DEF = (k) => { const SG = window.SiriusGrilla, d = SG && SG.DEF_SOLICITUD && SG.DEF_SOLICITUD[k]; return d ? JSON.parse(JSON.stringify(d)) : null; };
  // La versión nueva publicada en Formularios: la anterior queda Retirada (los informes tomados con ella se ven como antes).
  const NUEVA = { cxinfextras: { nom: 'Vehículos livianos', clave: 'veh_extras', suma: 'veh_valor_sugerido_extras', n: 14 }, cxextrasfotos: { nom: 'Vehículos livianos', clave: 'veh_extras', suma: 'veh_valor_sugerido_extras', n: 14 }, cxinfimpl: { nom: 'Equipo y maquinaria', clave: 'em_implementos', suma: 'em_valor_implementos', n: 4 } }; NUEVA.modocompletar = NUEVA.cxinfimpl; /* WS-1 */
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E), X = NUEVA[esc0()]; if (!r || !X || !Array.isArray(r.formularios)) return r;
    const f = r.formularios.find((x) => x && x.name === X.nom), d = DEF(X.clave); if (!f || !d || !Array.isArray(f.versions) || !f.versions.length) return r;
    const v = JSON.parse(JSON.stringify(f.versions[f.versions.length - 1]));
    Object.assign(v, { n: X.n, estado: 'Vigente', desde: '2026-11-30', vigenteDesde: '2026-11-30', by: 'Asesoría SIRIUS', motivo: 'SQL 121: ' + d.label + ' con cantidad, valor unitario, valor total, «Lo tiene», motivo y foto' });
    (v.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (x.key === X.clave) Object.assign(x, { cols: d.colsT.map((c) => c.l), colsT: d.colsT, filas: d.filas, rows: [] }); if (x.key === X.suma) x.formula = 'SUMA({' + X.clave + '}.valor_total)'; }));
    f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v); r.vigentes[f.id] = X.n; return r; };
  // Una fila como la deja la base: la clave de cada columna, la etiqueta en su forma simple y los nombres de antes.
  const fila = (p, o) => { const r = { origen: o.origen }; const put = (k, v) => { if (v == null || v === '') return; r[p + '_' + k] = v; r[k] = v; };
    put(p === 'veh' ? 'extra' : 'descripcion', o.nombre); put('marca', o.marca); put('modelo', o.modelo); put('serie', o.serie); put('cantidad', o.cantidad); put('valor_unitario', o.vu); put('lo_tiene', o.tiene); put('motivo', o.motivo); put('foto', o.foto);
    const tot = o.tiene === 'No' ? 0 : Math.round((o.cantidad || 1) * (o.vu || 0) * 100) / 100; r[p + '_valor_total'] = tot; r.valor_total = tot; r.descripcion = o.nombre; r.valor = tot; return r; };
  const R = (valor, org, conf) => Object.assign({ valor: valor, org: org }, conf ? { conf: conf } : {});
  // documentoRegistrar de la base simulada para el PDF de cxinfextras (el de Equipo sigue con el suyo): código de 8 caracteres de la huella.
  if (A.cxEquipo && A.cxEquipo.documentoRegistrar) { const regEq = A.cxEquipo.documentoRegistrar; A.cxEquipo.escenas = (A.cxEquipo.escenas || []).concat(['cxinfextras', 'cxextrasfotos']);
    A.cxEquipo.documentoRegistrar = function (X, d) { if (['cxinfextras', 'cxextrasfotos'].indexOf(esc0()) < 0) return regEq(X, d); const cod = String((d || {}).huella || '').slice(0, 8).toUpperCase(), pre = /resumen/.test(String((d || {}).documento)) ? 'RV' : 'IV';
      return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + d.caso + '-V1-' + cod, generadoEn: '2026-11-30T10:30', por: ((X && X.usuario) || {}).nombre || '', estado: 'Informe por completar', veredicto: null }); }; }
  const simX = A.cxSim;
  A.cxSim = function (escena) {
    // IA-5d · SQL 162: lecturaespera parte del caso 50007: la foto del tablero sigue en la cola con su espera (lecturas.ocr_espera, como la guarda lectura_espera)
    // y el caso trae el control nuevo «Lectura: propietario de la matrícula distinto al asegurado» (Media). Datos de demostración.
    if (escena === 'lecturaespera') { const out = simX(escena); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], ID = c.id, L = (out.evidencias[ID] || []).map((e) => Object.assign({}, e));
      const tb = L.find((e) => e.paso === 'interiores_tablero_de_instrumento'); if (tb) tb.lecturas = { ocr_espera: { intento: 2, max: 5, motivo: '503 · El modelo tiene alta demanda en este momento; se reintenta en 2 minutos', at: '2026-10-17T10:33' } };
      const km = L.find((e) => e.paso === 'interiores_kilometraje'); if (km) km.lecturas = { ocr: { estado: 'error', intentos: 5, error: 'No se pudo leer después de 5 intentos: 429 · Se superó el límite de solicitudes del modelo' } }; /* IA-5e: la base guarda el error final en lecturas.ocr.error */
      out.evidencias[ID] = L;
      out.controles[ID] = (out.controles[ID] || []).concat([{ id: 'ctl-le-prop', tipo: 'Lectura: propietario de la matrícula distinto al asegurado', severidad: 'Media', detalle: { paso: 'documentos_matricula_frontal', leido: 'MORALES VEGA CARLOS ANDRES', solicitud: String(c.asegurado || '').toUpperCase(), revisar: 'El propietario de la matrícula no es el asegurado: confirma el interés asegurable (compraventa, leasing o familiar).', fuente: 'Lectura automática' }, estado: 'Pendiente', comentario: '', hora: '2026-10-17T10:34' }]);
      out.lecturaEspera = { escena }; return out; }
    // WS-1: modocompletar parte de cxinfimpl y suma una foto por implemento (paso «impl_<nombre>», sección Implementos y accesorios) unida a su fila (_paso, _evidencia).
    if (escena === 'modocompletar') { const out = A.cxSim('cxinfimpl'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], ID = c.id, inf = (out.informes[ID] || [])[0]; if (!inf) return out;
      const L = out.evidencias[ID] || [], b0 = L.find((e) => e.tipo !== 'video') || {}, foto = (id, paso, nom, hora) => Object.assign(JSON.parse(JSON.stringify(b0)), { id: id, paso: paso, pasoNombre: nom, hora: hora, fecha: hora, url: '', lecturas: null, estado: 'Asignada', seccion: 'eqx', riesgo: ID + '-E1' });
      L.push(foto('im-martillo', 'impl_martillo_hidraulico', 'Implemento: Martillo hidráulico', '2026-11-25T16:12'), foto('im-cucharon', 'impl_cucharon_zanjador', 'Implemento: Cucharón zanjador', '2026-11-25T16:14')); out.evidencias[ID] = L;
      const F = ((inf.respuestas || {}).em_implementos || {}).valor || []; const une = (n, ev, paso) => { const f = F.find((x) => x.em_descripcion === n); if (f) Object.assign(f, { _evidencia: ev, _paso: paso, em_foto: ev, foto: ev }); };
      une('Martillo hidráulico', 'im-martillo', 'impl_martillo_hidraulico'); une('Cucharón zanjador', 'im-cucharon', 'impl_cucharon_zanjador'); out.modoCompletar = { escena }; return out; }
    // EX-3a: cxextrasfotos parte de cxinfextras; la autoinspección tomó una foto por extra (paso «extra_<nombre>») y la base la une a su fila (_paso, _evidencia).
    if (escena === 'cxextrasfotos') { const out = A.cxSim('cxinfextras'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], inf = (out.informes[c.id] || [])[0]; if (!inf) return out;
      const L = (out.evidencias[c.id] || []).filter((e) => !/^extras?_/.test(String(e.paso))), b0 = L.find((e) => e.paso === 'exteriores_frontal') || L[0] || {};
      const foto = (id, paso, hora) => Object.assign(JSON.parse(JSON.stringify(b0)), { id: id, paso: paso, hora: hora, url: '', lecturas: null, estado: 'Asignada' });
      L.push(foto('ex-aros', 'extra_aros_de_aleacio_n', '2026-10-17T17:38'), foto('ex-barras', 'extra_barras_de_techo', '2026-10-17T17:39')); out.evidencias[c.id] = L;
      const F = [Object.assign(fila('veh', { nombre: 'Aros de aleación', marca: 'Enkei', cantidad: 4, vu: 250, tiene: 'Sí', foto: 'ex-aros', origen: 'Solicitud' }), { _paso: 'extra_aros_de_aleacio_n', _evidencia: 'ex-aros' }),
        fila('veh', { nombre: 'Neblineros', cantidad: 1, vu: 90, tiene: 'Sí', origen: 'Solicitud' }),
        Object.assign(fila('veh', { nombre: 'Otro: Barras de techo', marca: 'Thule', cantidad: 1, vu: 320, tiene: 'Sí', foto: 'ex-barras', origen: 'Cliente' }), { _paso: 'extra_barras_de_techo', _evidencia: 'ex-barras' })];
      inf.respuestas = Object.assign({}, inf.respuestas, { veh_extras: R(F, 'Campo') }); out.extrasEx3a = { escena }; return out; }
    if (escena === 'cxinfextras') { const out = simX('autoporseccion'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], inf = (out.informes[c.id] || [])[0]; if (!inf) return out;
      const ev = (out.evidencias[c.id] || []), fx = (ev.find((e) => /extra/i.test(String(e.paso))) || ev[0] || {}).id || '';
      /* EX-4: Aros sin _cliente (como un informe anterior al SQL 134); Neblineros con la respuesta del cliente «No lo tengo · Lo retiré» (no suma); Barras de techo agregado por el cliente con foto */
      const F = [fila('veh', { nombre: 'Aros de aleación', marca: 'Enkei', cantidad: 4, vu: 250, tiene: 'Sí', origen: 'Solicitud' }), Object.assign(fila('veh', { nombre: 'Neblineros', cantidad: 1, vu: 90, tiene: 'No', motivo: 'Lo retiré', origen: 'Solicitud' }), { _cliente: { por: 'Cliente', loTiene: 'No', motivo: 'Lo retiré' } }),
        Object.assign(fila('veh', { nombre: 'Otro: Barras de techo', marca: 'Thule', cantidad: 1, vu: 320, tiene: 'Sí', foto: fx, origen: 'Cliente' }), { _cliente: { por: 'Cliente', loTiene: 'Sí', foto: true, agregado: true } })];
      Object.assign(inf, { plantillaVersion: 14 }); inf.respuestas = Object.assign({}, inf.respuestas, { veh_extras: R(F, 'Campo') });
      if (!Array.isArray(c.riesgosBase) || !c.riesgosBase.length) { const so = c.solicitud || {}; c.riesgosBase = [{ id: c.id + '-V1', descripcion: [so.marca, so.modelo, so.anio].filter(Boolean).join(' ') + ' · ' + (so.placa || c.placa || ''), composicion: 'Vehículo', suma: 31500, datos: { placa: so.placa || c.placa || '', marca: so.marca || '', modelo: so.modelo || '', anio: so.anio || '' } }]; } /* el vehículo de la solicitud (como lo guarda la base) */
      const rb = (c.riesgosBase || [])[0]; if (rb) { rb.datos = Object.assign({}, rb.datos, { grillas: { veh_extras: { formulario: 'Vehículos livianos', version: 14, filas: F.slice(0, 2).map((o) => { const s = {}; Object.keys(o).forEach((k) => { if (/^veh_/.test(k) && !/lo_tiene|motivo|foto/.test(k)) s[k] = o[k]; }); return s; }) } }, extras: ['Aros de aleación', 'Neblineros'], valorExtras: 1090 }); }
      out.extrasEx0c = { escena }; return out; }
    const out = simX(escena); if (escena !== 'cxinfimpl' || !out || !out.casos || !out.casos[0]) return out;
    const c = out.casos[0], ID = c.id, RID = ID + '-E1', inf = (out.informes[ID] || [])[0]; if (!inf) return out; const bien = 'Excavadora Caterpillar 320 GX · serie CAT0320GXK2004417';
    const IMP = fila('em', { nombre: 'Martillo hidráulico', marca: 'Stanley', serie: 'MBX11872', cantidad: 1, vu: 18500, tiene: 'Sí', origen: 'Solicitud' }); /* EX-4: sin _cliente (informe anterior al SQL 134) */
    const PUL = Object.assign(fila('em', { nombre: 'Pulgar hidráulico', marca: 'Caterpillar', modelo: 'HT20', serie: 'CTH20-5531', cantidad: 1, vu: 3200, tiene: 'No', motivo: 'Lo retiré', origen: 'Solicitud' }), { _cliente: { por: 'Cliente', loTiene: 'No', motivo: 'Lo retiré' } });
    const CUC = Object.assign(fila('em', { nombre: 'Cucharón zanjador', marca: 'Caterpillar', modelo: 'GP 600', serie: 'CGP600-0921', cantidad: 1, vu: 2800, tiene: 'Sí', origen: 'Cliente' }), { _cliente: { por: 'Cliente', loTiene: 'Sí', foto: true, agregado: true } });
    Object.assign(c, { orden: 'EMI-2026-119087', asegurado: 'Constructora Vial Andes S.A.', ident: '1791884720001', bien, contacto: { nombre: 'Paola Jácome', cel: '0991230078' },
      riesgos: [{ id: RID, label: 'Excavadora Caterpillar 320 GX', detalle: 'Excavadora · 2020', cobertura: 'Todo riesgo', estado: 'Informe por completar' }],
      riesgosBase: [{ id: RID, descripcion: bien, composicion: 'Equipo móvil', suma: 100000, datos: { tipoEquipo: 'Excavadora', categoria: 'Construcción y minería', marca: 'CATERPILLAR', modelo: '320 GX', anio: '2020', serie: 'CAT0320GXK2004417', motor: '', referenciaEquipo: '', formulario: 'Equipo y maquinaria',
        grillas: { em_implementos: { formulario: 'Equipo y maquinaria', version: 4, filas: [{ em_descripcion: 'Martillo hidráulico', em_marca: 'Stanley', em_serie: 'MBX11872', em_cantidad: 1, em_valor_unitario: 18500, em_valor_total: 18500 }, { em_descripcion: 'Pulgar hidráulico', em_marca: 'Caterpillar', em_modelo: 'HT20', em_serie: 'CTH20-5531', em_cantidad: 1, em_valor_unitario: 3200, em_valor_total: 3200 }] } }, valorImplementos: 21700 } }] });
    Object.assign(inf, { riesgo: RID, riesgoId: RID, plantillaVersion: 4 });
    inf.respuestas = { em_categoria: R('Construcción y minería', 'Cliente'), em_tipo: R('Excavadora', 'Cliente'), em_marca: R('CATERPILLAR', 'foto:eq_placa_fabricante', 0.95), em_modelo: R('320 GX', 'foto:eq_placa_fabricante', 0.92),
      em_anio_fabricacion: R('2020', 'foto:eq_placa_fabricante', 0.93), em_serie_chasis: R('CAT0320GXK2004417', 'foto:eq_placa_fabricante', 0.9), em_horometro: R('952', 'foto:eq_tablero', 0.94), em_color: R('AMARILLO', 'Cliente'),
      em_uso: R('Propio', 'Cliente'), em_actividad: R('Construcción', 'Cliente'), em_suma_asegurada: R('100000', 'solicitud'), em_vrn: R('150000', 'Campo'), em_vrn_fuente: R('Cotización', 'Campo'), em_implementos: R([IMP, PUL, CUC], 'Solicitud') };
    (out.eventos[ID] || []).forEach((e) => { e.detalle = String(e.detalle || '').replace('Montacargas Toyota 8FGCU25', 'Excavadora Caterpillar 320 GX'); });
    return out; };
})();
