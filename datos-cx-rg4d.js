// SIRIUS · Escenas rg4d-app y rg4i-areas (v1.2 · etapa RG-4i · 14/12/2026: rg4i-areas, el 60083 como lo manda la app V8.5 (SQL 215): «Área del terreno» 6.371 m² con origen
//   «Inspector · medida en el mapa», «Área según documento» 3.900 m² del «Comprobante predial»; Galpón 1 con 3.185 m², 2 plantas, pisos 1–3 y _areaOrigen «Huella × 2 plantas»;
//   Oficinas con 300 m² escritos a mano y 1 planta; v1.1 · etapa RG-4h · 14/12/2026: las fotos de los linderos con rumbo y rumboPrec, como la app V8.4 (Norte 4°, Sur 182°, Este 88°, Oeste 271°,
//   el de Oeste en meta como lo guarda evidencias.meta) y una segunda de «Este» con rumbo 174° (mira al Sur: el Back-office la marca); 13 fotos; v1.0 · etapa RG-4d · 14/12/2026): el caso 60082 de Ramos Técnicos y Generales tal como lo manda la app del inspector (V8), con la conexión simulada.
// · Informe «Datos de campo» con la plantilla «Ramos Técnicos y Generales · Presencial» v2 y el criterio del inspector en informe.criterio { valor, comentario, por, hora }.
// · Respuestas: respuestas[clave] = { valor, org: 'Inspector' } ('Solicitud · confirmado en campo' si vino de la solicitud y el inspector lo confirmó); secciones que se repiten
//   como { valor: [{ _fila, _nombre, clave: valor… }], org: 'Inspector' } (rg_con: edif1 y edif2 con rg_con_tipo; rg_lin: norte, sur, este y oeste); grillas como
//   { valor: [{ columna: valor }] } con la clave de SiriusGrilla.slug (extintores); metadatos en respuestas.__app = { version, en, fotos, enviado }.
// · 13 fotos con canal «App del inspector» y paso = etiqueta o «etiqueta@fila» (2 por estructura, 1 por lindero y otra de Este con rumbo 174°, vista satelital, tablero, extintor) y el comprobante predial
//   (paso ev_comprobante_predial, seccion '__predio'). Como en la base simulada, las demás fotos no traen seccion, fila ni etiqueta: el Back-office las ubica por la etiqueta.
// · El predio (lote, 2 huellas, clave «0101020300401200», Comprobante predial) lo entrega datos-cx-predio.js, como llega con predio_guardar_ubicacion después del informe.
// Arma el caso sobre el de datos-cx-rg2b.js (la v2 del formulario y la forma del caso) con otro número, asegurado y ubicación.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO, esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ESCS = { 'rg4d-app': '60082', 'rg4i-areas': '60083' }, ESC = esc0(), ID = ESCS[ESC], VIEJO = '60081', AR = ESC === 'rg4i-areas'; if (!A || !A.cxSim || !ID) return; /* RG-4i */
  A.cxEscenas[ESC] = [ID, 'interno', 'ejecutivo'];
  // El nombre de la foto del comprobante (en la base, en el catálogo de etiquetas de evidencia).
  const E = W.SIRIUS_EJEMPLO; if (E && Array.isArray(E.etiquetasEvidencia) && !E.etiquetasEvidencia.some((y) => (Array.isArray(y) ? y[0] : y && y.id) === 'ev_comprobante_predial')) E.etiquetasEvidencia.push(['ev_comprobante_predial', 'Comprobante predial', 'Comprobante del impuesto predial con la clave catastral legible.']);
  const I = (valor) => ({ valor, org: 'Inspector' }), S = (valor) => ({ valor, org: 'Solicitud · confirmado en campo' });
  const base = A.cxSim;
  A.cxSim = function (escena) { const X0 = base.call(this, escena); if (escena !== ESC || !X0) return X0;
    const X = JSON.parse(JSON.stringify(X0).split(VIEJO).join(ID)), c = X.casos[0], inf = ((X.informes || {})[ID] || [])[0]; if (!c || !inf) return X0;
    const ubi = 'Av. Galo Plaza Lasso N64-120 y Sebastián Moreno, Quito';
    Object.assign(c, { asegurado: 'Distribuidora Andina del Pacífico S.A.', ident: '1791823450001', bien: 'Bodega y oficinas · ' + ubi, estado: 'Informe por completar', registrado: '2026-12-09T10:05', fecha: '2026-12-09', vence: '2026-12-16T17:00',
      contacto: { nombre: 'Héctor Villacís', cel: '0987650082' }, subestado: '' }); delete c.criterioInspector; /* la app no es autoinspección */
    (c.riesgosBase || []).forEach((r) => { r.descripcion = 'Bodega y oficinas · ' + ubi; r.suma = 1650000; r.datos = Object.assign({}, r.datos, { direccion: ubi, ciudad: 'Quito', giro: 'Comercial' }); });
    (c.riesgos || []).forEach((r) => { r.label = 'Bodega El Condado'; r.detalle = 'Ubicación 1 · Av. Galo Plaza Lasso N64-120'; });
    c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: 'Mauricio Endara', inicio: '2026-12-14T09:10', llegada: '2026-12-14T09:10', fin: '2026-12-14T10:40', quienRecibe: 'Héctor Villacís' });
    const hora = '2026-12-14T10:40';
    inf.respuestas = {
      rg_gen_asegurado: S('Distribuidora Andina del Pacífico S.A.'), rg_gen_ruc: S('1791823450001'), rg_gen_entrevistado: I('Héctor Villacís'), rg_gen_cargo_entrevistado: I('Jefe de bodega'),
      rg_gen_tipo_propiedad: I('Propio'), rg_gen_anio_inicio: I('2005'), rg_gen_giro: I('Comercial'), rg_gen_ciiu: I('G4630 · Venta al por mayor de alimentos, bebidas y tabaco'),
      rg_ubi_direccion: S(ubi), rg_ubi_canton: S('Quito'), rg_ubi_provincia: S('Pichincha'), rg_ubi_parroquia: I('El Condado'), rg_ubi_latitud: I('-0.1205'), rg_ubi_longitud: I('-78.4762'), rg_ubi_area_predio: I('8400'),
      rg_lin: { valor: [{ _fila: 'norte', _nombre: 'Norte', rg_lin_tipo_riesgo: 'Vía pública', rg_lin_descripcion: 'Av. Galo Plaza Lasso, 6 carriles', rg_lin_distancia: '15' },
        { _fila: 'sur', _nombre: 'Sur', rg_lin_tipo_riesgo: 'Comercio', rg_lin_descripcion: 'Concesionario de vehículos', rg_lin_distancia: '6' },
        { _fila: 'este', _nombre: 'Este', rg_lin_tipo_riesgo: 'Vivienda', rg_lin_descripcion: 'Conjunto habitacional de 3 pisos', rg_lin_distancia: '10' },
        { _fila: 'oeste', _nombre: 'Oeste', rg_lin_tipo_riesgo: 'Baldío', rg_lin_descripcion: 'Terreno sin construcción', rg_lin_distancia: '20' }], org: 'Inspector' },
      rg_con: { valor: [{ _fila: 'edif1', _nombre: 'Galpón 1', rg_con_nombre: 'Galpón 1', rg_con_tipo: 'Galpón o nave industrial', rg_con_area: '2400', rg_con_descripcion: 'Bodega de alimentos secos', rg_con_pisos: '1–3', rg_con_altura_m: '9', rg_con_anio_construccion: '2006', rg_con_conservacion: 'Bueno', rg_con_paredes: 'Hormigón o bloque', rg_con_techo: 'Metálico o teja', rg_con_estructura: 'Acero protegido', rg_con_medios_egreso: 'Existen y libres' },
        { _fila: 'edif2', _nombre: 'Oficinas', rg_con_nombre: 'Oficinas', rg_con_tipo: 'Oficinas', rg_con_area: '450', rg_con_pisos: '1–3', rg_con_altura_m: '6', rg_con_conservacion: 'Bueno', rg_con_paredes: 'Hormigón o bloque', rg_con_techo: 'Losa de hormigón', rg_con_medios_egreso: 'Existen y libres' }], org: 'Inspector' },
      rg_pci_ext_existe: I('Sí'), rg_pci_tipo_riesgo: I('Ordinario'),
      rg_pci_extintores: { valor: [{ agente: 'PQS', capacidad: '20', cantidad: '8', ubicacion: 'Galpón 1', fecha_de_ultima_recarga: '15/03/2026', estado_del_manometro_descarg: 'En zona de operación (verde)' },
        { agente: 'CO2', capacidad: '10', cantidad: '2', ubicacion: 'Oficinas', fecha_de_ultima_recarga: '15/03/2026', estado_del_manometro_descarg: 'En zona de operación (verde)' }] },
      __app: { version: 'V8.4', en: 'Ubicación', fotos: 13, enviado: hora } };
    if (AR) { const R = inf.respuestas, C = R.rg_con.valor; /* RG-4i · SQL 215: las áreas medidas en el mapa (app V8.5) */
      R.rg_ubi_area_predio = { valor: '6371', org: 'Inspector · medida en el mapa' }; R.rg_ubi_area_documento = I('3900'); R.rg_ubi_area_documento_fuente = I('Comprobante predial');
      Object.assign(C[0], { rg_con_area: '3185', rg_con_plantas: '2', rg_con_pisos: '1–3', _areaOrigen: 'Huella × 2 plantas' }); Object.assign(C[1], { rg_con_area: '300', rg_con_plantas: '1', rg_con_pisos: '1–3' }); R.__app.version = 'V8.5'; }
    Object.assign(inf, { estado: 'Datos de campo', canal: 'App del inspector', enviadoEn: hora, enviadoPor: 'Mauricio Endara', criterio: { valor: 'Asegurable', comentario: 'Bodega ordenada y extintores con recarga vigente; la cubierta del Galpón 1 tiene filtraciones menores.', por: 'Mauricio Endara', hora } });
    delete inf.criterioInspector; delete inf.decision;
    // Fotos como las manda la app: paso = etiqueta o etiqueta@fila; solo el comprobante trae su sección.
    const F = []; const foto = (paso, h0, extra) => F.push(Object.assign({ id: 'ev-' + ID + '-' + (F.length + 1), caso: ID, paso, hora: '2026-12-14T' + h0, riesgo: (c.riesgos && c.riesgos[0] && c.riesgos[0].id) || null, gps: [-0.1205, -78.4762], precision: 6, dispositivo: 'Samsung A54', canal: 'App del inspector', estado: 'Aceptada', url: '' }, extra || {}));
    foto('ev_fachada@edif1', '09:20'); foto('ev_cubierta_interior@edif1', '09:24'); foto('ev_fachada@edif2', '09:35'); foto('ev_cubierta_interior@edif2', '09:38');
    foto('ev_lindero@norte', '09:50', { rumbo: 4, rumboPrec: 12 }); foto('ev_lindero@sur', '09:53', { rumbo: 182, rumboPrec: 10 }); foto('ev_lindero@este', '09:56', { rumbo: 88, rumboPrec: 8 }); foto('ev_lindero@oeste', '09:59', { meta: { rumbo: 271, rumboPrec: 15 } });
    foto('ev_lindero@este', '10:01', { rumbo: 174, rumboPrec: 14 }); /* RG-4h: tomada en la fila «Este» mirando al Sur */
    foto('ev_vista_satelital', '09:15'); foto('ev_tablero_principal', '10:10'); foto('ev_extintor', '10:20'); foto('ev_comprobante_predial', '10:30', { seccion: '__predio' });
    X.evidencias = X.evidencias || {}; X.evidencias[ID] = F;
    X.eventos = X.eventos || {}; X.eventos[ID] = [{ hora, accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · Ramos Técnicos y Generales v2 · 13 fotos · criterio del inspector: Asegurable', actor: 'Mauricio Endara', rol: 'Inspector' },
      { hora: '2026-12-09T10:05', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión · Incendio y líneas aliadas + Robo', actor: 'BPM de Emisión', rol: 'Sistema' }];
    return X; };
})();
