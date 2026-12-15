// SIRIUS · Escenas rg4j, rg4j-informe y rg4j-vacia (v1.0 · etapa RG-4j · 14/12/2026): un caso de Ramos Técnicos y Generales con la conexión simulada antes y después de que el
// inspector envíe el informe, como el 60060 de la prueba conectada: «Vivienda · Incendio y líneas aliadas, Robo, Equipo electrónico», visita Presencial en curso.
// · El caso no trae c.formulario: el formulario del riesgo llega en c.formularios[] (riesgos.datos.formulario, SQL 214).
// · rg4j: sin informe (informes[caso] = []); la vigente de «Ramos Técnicos y Generales» es la v2 (la publica datos-cx-rg2b.js en estas escenas).
// · rg4j-informe: el mismo caso con el informe que manda la app (plantillaClave «Ramos Técnicos y Generales · Presencial», v2) y sus respuestas.
// · rg4j-vacia: sin informe y la vigente es la v1 sin secciones (como en producción antes de publicar la v2).
// · Fotos de la app V8.6 (CX-14): gpsFuente «Última posición (40 s)» en la fachada, «GPS al tomar la foto» en la vista satelital y una foto sin GPS.
// Datos de demostración (asegurado y dirección inventados).
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO, esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ESC = esc0(), ID = '60060', VIEJO = '60081', CON = ESC === 'rg4j-informe'; if (!A || !A.cxSim || ['rg4j', 'rg4j-informe', 'rg4j-vacia'].indexOf(ESC) < 0) return;
  A.cxEscenas[ESC] = [ID, 'interno', 'ejecutivo'];
  const base = A.cxSim;
  A.cxSim = function (escena) { const X0 = base.call(this, escena); if (escena !== ESC || !X0) return X0;
    const X = JSON.parse(JSON.stringify(X0).split(VIEJO).join(ID)), c = X.casos[0], RID = ID + '-U1'; if (!c) return X0;
    const ubi = 'Calle Los Cipreses N45-210 y Av. El Inca, Quito', ramos = ['Incendio y líneas aliadas', 'Robo', 'Equipo electrónico'], FORM = (W.SIRIUS_RG_V2 || {}).formulario || 'Ramos Técnicos y Generales';
    Object.assign(c, { asegurado: 'Familia Cevallos Ruiz', ident: '1712345678', bien: 'Vivienda · ' + ramos.join(', '), ramo: ramos[0], ramos, tipoRiesgo: 'Ramos Generales', estado: CON ? 'Informe por completar' : 'En curso', fecha: '2026-12-14', registrado: '2026-12-14T08:40', vence: '2026-12-18T17:00',
      contacto: { nombre: 'Lucía Cevallos', cel: '0998760060' }, formularios: [FORM], solicitud: { formularios: [FORM] },
      riesgos: [{ id: RID, label: 'Vivienda', detalle: 'Ubicación 1 · ' + ubi, cobertura: ramos.join(' · '), estado: CON ? 'Informe por completar' : 'En curso' }],
      riesgosBase: [{ id: RID, descripcion: 'Vivienda · ' + ubi, composicion: 'Ubicación', suma: 185000, datos: { direccion: ubi, ciudad: 'Quito', giro: 'Residencial', formulario: FORM } }] });
    delete c.formulario; delete c.criterioInspector; c.subestado = ''; /* como la conexión: el formulario solo en c.formularios */
    c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: 'Mauricio Endara', inicio: '2026-12-14T21:35', llegada: '2026-12-14T21:35', fin: CON ? '2026-12-14T22:30' : '', quienRecibe: 'Lucía Cevallos' });
    const inf = ((X.informes || {})[ID] || [])[0];
    if (CON && inf) { Object.assign(inf, { riesgo: RID, riesgoId: RID, enviadoEn: '2026-12-14T22:30', enviadoPor: 'Mauricio Endara', canal: 'App del inspector' }); const RS = inf.respuestas || {};
      Object.assign(RS, { rg_gen_asegurado: { valor: 'Familia Cevallos Ruiz', org: 'solicitud' }, rg_gen_ruc: { valor: '1712345678', org: 'solicitud' }, rg_gen_entrevistado: { valor: 'Lucía Cevallos', org: 'Campo' }, rg_gen_giro: { valor: 'Residencial', org: 'Campo' },
        rg_ubi_direccion: { valor: 'Calle Los Cipreses N45-210 y Av. El Inca', org: 'Campo' }, rg_ubi_latitud: { valor: '-0.21234', org: 'Campo' }, rg_ubi_longitud: { valor: '-78.49876', org: 'Campo' } }); }
    else X.informes[ID] = []; /* RG-4j: el inspector aún no envía el informe */
    const F = [], foto = (paso, h0, extra) => F.push(Object.assign({ id: 'ev-' + ID + '-' + (F.length + 1), caso: ID, paso, hora: '2026-12-14T' + h0, riesgo: RID, gps: [-0.21234, -78.49876], precision: 12, dispositivo: 'Samsung A54', canal: 'App del inspector', estado: 'Aceptada', url: '' }, extra || {}));
    foto('ev_fachada', '22:02', { gpsFuente: 'Última posición (40 s)' }); foto('ev_vista_satelital', '22:05', { gps: [-0.21231, -78.49871], precision: 6, meta: { gpsFuente: 'GPS al tomar la foto' } }); foto('ev_tablero_principal', '22:11', { gps: null, precision: null });
    X.evidencias = X.evidencias || {}; X.evidencias[ID] = F;
    X.eventos = X.eventos || {}; X.eventos[ID] = (CON ? [{ hora: '2026-12-14T22:30', accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · ' + FORM + ' v2', actor: 'Mauricio Endara', rol: 'Inspector' }] : []).concat([{ hora: '2026-12-14T21:35', accion: 'Visita iniciada desde la app', detalle: 'Presencial · ' + ubi, actor: 'Mauricio Endara', rol: 'Inspector' },
      { hora: '2026-12-14T08:40', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión · ' + ramos.join(' + '), actor: 'BPM de Emisión', rol: 'Sistema' }]);
    return X; };
})();
