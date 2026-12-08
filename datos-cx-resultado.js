// SIRIUS · El inspector y el Control de calidad ven el resultado de sus casos, con la conexión simulada (v1.0 · provisional · etapa IR-1 · DEC-372 · 08/12/2026)
// Caso 50096 de Vehículos (Logística Andina S.A.), dos vehículos, visita presencial de Mauricio Endara (inspector de Eurosurvey), informes completados por
// Patricia Andrade (Control de calidad de Eurosurvey) y calificados en nivel 1 por Daniela Ruiz (Ejecutivo de inspecciones):
//   50096-V1 PLA9610 · Toyota Hilux 2023: Asegurable · Todo riesgo.
//   50096-V2 PLA9611 · Chevrolet D-Max 2021: No asegurable, con su observación.
// Controles: uno Conforme y uno Requiere acción (con su comentario, quién y cuándo) y uno Pendiente.
// Caso 50097 (otro inspector, Sofía Arteaga de Inspecciones Andinas): para ver que el inspector no lo tiene en su bandeja ni ve su resultado.
// Escenas: insresultado (usuario Mauricio Endara, rol Inspector) y ccresultado (usuario Patricia Andrade, rol Control de calidad (agencia)).
// ?frol=eje en cualquiera de las dos: el mismo caso como Daniela Ruiz (Ejecutivo de inspecciones), para comparar con el comportamiento de siempre.
// ?fpend=1: PLA9611 sigue con el informe en «Datos de campo» y sin calificación (para ver «aún no tiene calificación» y el aviso del PDF).
// Los datos son de demostración, no los de la base real.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim) return;
  const ESC = ['insresultado', 'ccresultado'];
  ESC.forEach((k) => { CC.cxEscenas[k] = ['50096', 'ninguna']; });
  const DR = 'Daniela Ruiz', ME = 'Mauricio Endara', PA = 'Patricia Andrade', D0 = '2026-12-04';
  const R = (valor, org, conf) => (org ? Object.assign({ valor, org }, conf != null ? { conf } : {}) : valor);
  const resp = (pl, marca, modelo, anio, km, casco, obs) => ({
    veh_placa: R(pl, 'foto:identificacion_placa_trasera', 0.96), veh_marca: R(marca, 'Solicitud'), veh_modelo: R(modelo, 'Solicitud'), veh_anio_modelo: R(anio, 'Solicitud'),
    veh_color: R('Blanco', 'Campo'), veh_tipo_carroceria: R('Camioneta', 'Campo'), veh_uso: R('Comercial', 'Campo'), veh_kilometraje: R(km, 'foto:interiores_kilometraje', 0.92),
    veh_persona_atiende: R('Jorge Villacís', 'Campo'), veh_relacion_asegurado: R('Empleado', 'Campo'), veh_modalidad_realizada: R('Presencial', 'Sistema'), veh_inspector_ejecuto: R(ME, 'Sistema'),
    veh_valor_asegurado_casco: R(casco, 'Solicitud'), veh_averias: { valor: [], org: 'Campo' }, veh_observacion_general: R(obs, 'Campo'), veh_decision_inspector: R('Enviar a calificación', 'Campo') });
  const FOTO = (n) => 'assets/prueba-pdf/' + n + '.jpg';
  const PASOS = [['exteriores_frontal', 'frontal'], ['exteriores_posterior', 'posterior'], ['identificacion_placa_trasera', 'placa-trasera'], ['interiores_kilometraje', 'kilometraje'], ['documentos_matricula_frontal', 'matricula']];
  const evid = (rid, h0) => PASOS.map((p, i) => ({ id: rid + '-ev-' + (i + 1), riesgo: rid, paso: p[0], url: FOTO(p[1]), hora: D0 + 'T' + h0 + ':' + String(10 + i * 3).padStart(2, '0'), gps: { lat: -0.17612, lng: -78.47941 }, precision: 5, dispositivo: 'Samsung Galaxy A54 · App del inspector 3.2', canal: 'App del inspector', tipoArchivo: p[0].indexOf('documentos_') === 0 ? 'documento' : 'foto', estado: 'Confirmada' }));
  const RE = (ver) => ({ estado: 'Inspeccionado', corta: 'Inspeccionado', badge: 'success', fase: 5, veredicto: ver });
  const OBS2 = 'Golpe en el balde con corrosión en la base; se debe reparar antes de asegurar.';
  const caso = (id, ins, ag, pls, asegurado) => ({ id, orden: 'EMI-2026-1' + id, origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Andes Brokers', asegurado, ident: '1792961001001', placa: pls[0], bien: 'Flota ' + pls[0] + ' y ' + pls[1],
    fecha: '2026-12-03', registrado: '2026-12-03T09:20', sucursal: 'Quito', backoffice: DR, ejecutivo: DR, estado: 'Inspeccionado', responsable: DR, comercial: 'Santiago Ortiz', flujoVersion: 2, ciudad: 'Quito',
    inspector: { nombre: ins, tipo: 'Agencia', agencia: ag },
    riesgos: [{ id: id + '-V1', label: pls[0], nowrap: true, detalle: 'Toyota, Hilux, 2023', cobertura: 'Todo riesgo', estado: 'Inspeccionado', riesgo_estado: RE('Asegurable'), aseg: 'Asegurable', visita: { n: 1, estado: 'Realizada', inicio: D0 + 'T09:00', inspector: ins } },
      { id: id + '-V2', label: pls[1], nowrap: true, detalle: 'Chevrolet, D-Max, 2021', cobertura: 'Todo riesgo', estado: 'Inspeccionado', riesgo_estado: RE('No asegurable'), aseg: 'No asegurable', visita: { n: 1, estado: 'Realizada', inicio: D0 + 'T09:00', inspector: ins } }],
    riesgosBase: [{ id: id + '-V1', descripcion: 'Toyota, Hilux, 2023 · ' + pls[0], composicion: 'Vehículo', suma: 34800, datos: { placa: pls[0], marca: 'Toyota', modelo: 'Hilux', anio: 2023, uso: 'Comercial', carroceria: 'Camioneta' } },
      { id: id + '-V2', descripcion: 'Chevrolet, D-Max, 2021 · ' + pls[1], composicion: 'Vehículo', suma: 23900, datos: { placa: pls[1], marca: 'Chevrolet', modelo: 'D-Max', anio: 2021, uso: 'Comercial', carroceria: 'Camioneta' } }],
    formularios: ['Vehículos livianos', 'Vehículos livianos'], placas: pls, solicitud: { formularios: ['Vehículos livianos'] }, contacto: { nombre: 'Jorge Villacís', cel: '0991396100', correo: 'flota@logisticaandina.ec' },
    visitasBase: [{ n: 1, modalidad: 'Presencial', estado: 'Realizada', inicio: D0 + 'T09:00', fin: D0 + 'T09:50', llegada: D0 + 'T09:03', agendadoEn: '2026-12-03T15:00', origen: 'Coordinador', inspector: ins, tipoInspector: 'Agencia', agencia: ag, riesgos: [id + '-V1', id + '-V2'], direccion: 'Av. Eloy Alfaro N39-58 y Portugal', lugar: { ciudad: 'Quito', direccion: 'Av. Eloy Alfaro N39-58' }, enlace: null, enlaces: [] }] });
  const informes = (id, pls, ins) => [
    { riesgoId: id + '-V1', riesgo: 'Toyota, Hilux, 2023 · ' + pls[0], estado: 'Completo', plantilla: 'Vehículos livianos · Presencial', plantillaClave: 'Vehículos livianos · Presencial', plantillaVersion: 1, enviadoEn: D0 + 'T10:05', enviadoPor: ins, completadoPor: PA, completadoEn: D0 + 'T14:20', criterio: 'Enviar a calificación', decision: 'enviar', responsable: PA, enviado: true, respuestas: resp(pls[0], 'Toyota', 'Hilux', '2023', '21400', '34800', 'Camioneta en buen estado, sin daños.') },
    { riesgoId: id + '-V2', riesgo: 'Chevrolet, D-Max, 2021 · ' + pls[1], estado: 'Completo', plantilla: 'Vehículos livianos · Presencial', plantillaClave: 'Vehículos livianos · Presencial', plantillaVersion: 1, enviadoEn: D0 + 'T10:10', enviadoPor: ins, completadoPor: PA, completadoEn: D0 + 'T14:35', criterio: 'Enviar a calificación', decision: 'enviar', responsable: PA, enviado: true, respuestas: resp(pls[1], 'Chevrolet', 'D-Max', '2021', '68900', '23900', OBS2) }];
  const califs = (id) => [
    { riesgo: id + '-V1', nivel: 1, veredicto: 'Asegurable', cobertura: 'Todo riesgo', resultado: 'Inspeccionado', observacion: 'Sin observaciones.', por: DR, rol: 'Ejecutivo de inspecciones', hora: '2026-12-05T09:40' },
    { riesgo: id + '-V2', nivel: 1, veredicto: 'No asegurable', cobertura: '', resultado: 'Inspeccionado', observacion: OBS2, por: DR, rol: 'Ejecutivo de inspecciones', hora: '2026-12-05T09:55' }];
  const datos = (escena) => {
    const q = (k) => { try { return new URLSearchParams(location.search).get(k) || ''; } catch (er) { return ''; } }, fr = q('frol'), pend = q('fpend') === '1';
    const c = caso('50096', ME, 'Eurosurvey', ['PLA9610', 'PLA9611'], 'Logística Andina S.A.'), otro = caso('50097', 'Sofía Arteaga', 'Inspecciones Andinas', ['PLA9720', 'PLA9721'], 'Distribuidora Sierra Norte Cía. Ltda.');
    const ev = (id) => evid(id + '-V1', '09').concat(evid(id + '-V2', '09').map((e, i) => Object.assign(e, { hora: D0 + 'T09:' + String(30 + i * 3) })));
    const controles = { '50096': [
      { id: 'ctl-ir-km', riesgo: '50096-V1', tipo: 'Lectura: kilometraje con confianza baja', severidad: 'Media', detalle: { paso: 'interiores_kilometraje', leido: '21400', fuente: 'Lectura automática' }, estado: 'Conforme', comentario: 'El odómetro se lee bien en la foto: 21.400 km.', revisadoPor: DR, revisadoEn: '2026-12-05T09:31', hora: D0 + 'T10:06' },
      { id: 'ctl-ir-placa', riesgo: '50096-V2', tipo: 'La placa de la foto no coincide con la solicitud', severidad: 'Alta', detalle: { paso: 'identificacion_placa_trasera', leida: 'PLA9617', solicitud: 'PLA9611' }, estado: 'Requiere acción', comentario: 'La placa trasera está golpeada y se lee PLA9617; la matrícula confirma PLA9611. Pedir foto nueva de la placa.', revisadoPor: DR, revisadoEn: '2026-12-05T09:48', hora: D0 + 'T10:11' },
      { id: 'ctl-ir-gps', riesgo: '50096-V2', tipo: 'Foto lejos de la dirección de la visita', severidad: 'Baja', detalle: { paso: 'exteriores_posterior', distancia: 140, radio: 100 }, estado: 'Pendiente', comentario: '', hora: D0 + 'T10:11' }],
      '50097': [] };
    const evento = (pls, ins) => [
      { hora: '2026-12-05T09:55', accion: 'Calificación', detalle: pls[1] + ' · No asegurable', actor: DR, rol: 'Ejecutivo de inspecciones' },
      { hora: '2026-12-05T09:40', accion: 'Calificación', detalle: pls[0] + ' · Asegurable · Todo riesgo', actor: DR, rol: 'Ejecutivo de inspecciones' },
      { hora: D0 + 'T14:35', accion: 'Informe completado', detalle: pls[1] + ' · Enviar a calificación', actor: PA, rol: 'Control de calidad (agencia)' },
      { hora: D0 + 'T14:20', accion: 'Informe completado', detalle: pls[0] + ' · Enviar a calificación', actor: PA, rol: 'Control de calidad (agencia)' },
      { hora: D0 + 'T10:10', accion: 'Informe enviado', detalle: pls[1] + ' · ' + ins, actor: ins, rol: 'Inspector' },
      { hora: D0 + 'T10:05', accion: 'Informe enviado', detalle: pls[0] + ' · ' + ins, actor: ins, rol: 'Inspector' },
      { hora: D0 + 'T09:03', accion: 'Visita iniciada', detalle: 'V1 · ' + pls.join(' y ') + ' · ' + ins, actor: ins, rol: 'Inspector' },
      { hora: '2026-12-03T09:20', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
    function pendiente(I) { if (!pend) return I; Object.assign(I[1], { estado: 'Datos de campo', completadoPor: undefined, completadoEn: undefined, criterio: undefined, decision: undefined }); const r2 = c.riesgos[1]; Object.assign(r2, { estado: 'Informe por completar', aseg: undefined, riesgo_estado: { estado: 'Informe por completar', corta: 'Por completar', badge: 'warning', fase: 3, veredicto: null } }); c.estado = 'En calificación'; return I; }
    const usuario = fr === 'eje' ? { nombre: DR, email: 'daniela.ruiz@asur.ec', rol: 'Ejecutivo de inspecciones', roles: ['Ejecutivo de inspecciones'] }
      : escena === 'ccresultado' ? { nombre: PA, email: 'patricia.andrade@eurosurvey.com.ec', rol: 'Control de calidad (agencia)', roles: ['Control de calidad (agencia)'], tipoInspector: 'Agencia', agencia: 'Eurosurvey S.A.' }
        : { nombre: ME, email: 'mauricio.endara@eurosurvey.com.ec', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Agencia', agencia: 'Eurosurvey S.A.' };
    return { usuario, casos: [c, otro], detalles: {}, eventos: { '50096': evento(['PLA9610', 'PLA9611'], ME), '50097': evento(['PLA9720', 'PLA9721'], 'Sofía Arteaga') }, evidencias: { '50096': ev('50096'), '50097': ev('50097') }, controles,
      informes: { '50096': pendiente(informes('50096', ['PLA9610', 'PLA9611'], ME)), '50097': informes('50097', ['PLA9720', 'PLA9721'], 'Sofía Arteaga') }, calificaciones: { '50096': pend ? califs('50096').slice(0, 1) : califs('50096'), '50097': califs('50097') }, inspectores: [], notificaciones: [], resultado: { escena } }; };
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return ESC.indexOf(escena) >= 0 ? datos(escena) : baseCC(escena); };
  CC.cxResultado = { escenas: ESC };
})();
