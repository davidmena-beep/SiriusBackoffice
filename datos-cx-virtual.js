// SIRIUS · Inspección virtual guiada: configuración y salas de ejemplo (v1.5 · provisional · etapa V-3f · Fase V · DEC-181 · 09/12/2026)
// V-3f: SIRIUS_VIRTUAL.topeVideo (aviso y tope mensual de minutos de video, como los devuelve sirius-video · SQL 171) y las escenas salavirtualavisovideo y salavirtualtope.
// V-3e: config.textosErrorVideo (el error de Daily en palabras, por ev.error.type), textos.camaraError y las escenas salavirtualerror (not-allowed) y salavirtualutc
//   (horas en UTC, «…T17:00:00+00:00», que se ven como 12:00 en Ecuador).
// V-3d: config.esperaConexionSeg y esperaConexionIntervaloSeg (la sala con la conexión activa sin CX.rpc) y la escena salavirtualconectando.
// V-3b: cada paso trae textoGuia como lo resuelve la base (SQL 170: el texto propio del paso en Formularios o, si no tiene, textosGuia según su guía: silueta → vista,
//   marco → guia.marco); «Chasis/VIN grabado» llega sin textoGuia ({ tipo: 'marco', marco: 'franja' }) para probar el respaldo de la sala.
// V-3: minutosAntes, minutosDespues y duracionMinutos (ventana de la sala), textosGuia (el texto de cada guía: silueta por vista, tipo o libre) y pasos con su guía
//   como la publica el formulario ({ tipo, vista } o auto.texto). Con la conexión manda window.SIRIUS_VIRTUAL_CFG; estos valores son el respaldo.
//   Escenas de las entradas a la sala (conexión simulada, caso 50124): coordvirtualespera, coordvirtualabierta, coordvirtualcerrada, coordvirtualobservador, agendavirtual
//   e iniciovirtual; cada una con su hora (relojes) y las visitas de la base con id (uuid), sala { estado, consentimiento, ampliadoHasta, cierre } y su enlace «Virtual guiada».
// SIRIUS_VIRTUAL.config: lo parametrizable de la sala (con la conexión manda virtual_sala.config; estos son los valores sin la conexión y de respaldo):
//   motivos de omisión e interrupción, texto del consentimiento, minutos para ampliar y desde cuándo se ofrece, espera de la captura, refresco y textos de la pantalla.
// SIRIUS_VIRTUAL.sala(escena): sin la conexión, la misma forma que devuelve virtual_sala(p_visita) (SQL 168):
//   { ok, visita { id, n, estado, inicio, fin, inspector, esInspector }, caso { numero, asegurado, contacto }, riesgos [{ id, ref, descripcion, placa, estado }],
//     plantilla { nombre, version }, pasos [{ id, name, group, req { V }, opt { V }, guia }], sala { estado, consentimiento, ampliadoHasta },
//     ventana { abre, cierra, abierta }, enlace { estado, vence, url }, capturas [{ id, paso, riesgo, ruta, hora, lectura }], bitacora [{ hora, accion, detalle, quien }], config }
//   y, solo en el ejemplo, campos (los del formulario con «Se pide durante la inspección» en Virtual guiada; con la conexión salen del formulario vigente)
//   y demo { ahora, enLlamada, clienteConectado } (el reloj y la llamada simulados).
// Escenas: salavirtual, salavirtualespera, salavirtualfuera, salavirtualcierre, salavirtualvarios y salavirtualobservador (caso 50124, Toyota RAV4 2022 · PCX-4512).
// Los datos son de demostración, no los de la base real.
(function () {
  const W = window;
  const config = {
    motivosOmision: ['El cliente no tuvo acceso al vehículo en ese momento', 'No aplica: el vehículo no tiene esa parte', 'La cámara del celular no permite tomarla', 'Mala señal: no llegó la foto', 'Otro'],
    motivosInterrupcion: ['El cliente tuvo que retirarse antes de terminar', 'Se perdió la conexión y no se pudo retomar', 'El vehículo no está completo en el lugar', 'El cliente pidió continuar otro día', 'Se alcanzó el tope mensual de video'],
    consentimiento: 'Antes de empezar, el cliente acepta que se tomen fotos de su vehículo desde su celular durante la videollamada. No se graba el video.',
    ampliarMinutos: 15, avisoAmpliarMin: 10, capturaSeg: 20, refrescoSeg: 5,
    esperaConexionSeg: 20, esperaConexionIntervaloSeg: 1, // V-3d: con la conexión activa sin CX.rpc, «Conectando con la base…» hasta 20 s (revisa cada 1 s)
    minutosAntes: 10, minutosDespues: 0, duracionMinutos: 30, // ventana de la sala: desde 10 min antes del inicio hasta el fin de la cita (o «Ampliar»)
    textosGuia: { // el texto de cada guía (silueta → su vista, «lateral…» → lateral; marco → guia.marco; si no, libre); el de la base manda (paso.textoGuia)
      frente: 'Ponte de frente, a unos 3 pasos.', posterior: 'Ponte detrás del vehículo, a unos 3 pasos.', lateral: 'Ponte de costado, a unos 3 pasos, con el vehículo completo en la silueta.',
      placa: 'La placa completa y legible dentro del marco.', franja: 'El número completo dentro de la franja.', documento: 'El documento completo dentro del marco, sin reflejos.',
      circulo: 'La llanta completa dentro del círculo.', tablero: 'El tablero completo, con los números a la vista.', libre: 'Centra lo que se pide en la pantalla.' },
    dailyJs: 'https://cdn.jsdelivr.net/npm/@daily-co/daily-js@0.95.0/dist/daily.js',
    textos: { sinGrabacion: 'Se guardan solo las fotos, su ubicación y la bitácora.', guiaPrefijo: 'Dile al cliente: ', camaraError: 'No se pudo usar tu cámara o micrófono' },
    textosErrorVideo: { // V-3e: por ev.error.type de Daily; la sala agrega el detalle entre paréntesis y «· código: <tipo>». Solo connection-error reintenta.
      'exp-room': 'La sala de video ya cerró.', 'exp-token': 'Tu acceso a la sala venció: vuelve a entrar.', 'nbf-room': 'La sala de video todavía no abre.', 'nbf-token': 'Tu acceso a la sala todavía no es válido.',
      'no-room': 'La sala de video no existe: vuelve a entrar.', 'meeting-full': 'La sala de video está llena.', 'not-allowed': 'El servicio de video no dio acceso a la sala.', ejected: 'Saliste de la sala de video.',
      'end-of-life': 'El servicio de video pide actualizar la página.', 'connection-error': 'No se pudo conectar con el servicio de video.', otro: 'No se pudo entrar a la sala de video.' }
  };
  // Pasos como los trae virtual_sala: guia del formulario ({ tipo: 'silueta', vista } o { tipo: 'marco', marco }) y textoGuia resuelto por la base: el texto propio
  // del paso (propio) o el de config.textosGuia según la guía. sinTexto: el paso llega sin textoGuia (una base sin el SQL 170) y la sala usa su respaldo.
  const claveGuia = (g) => (g.tipo === 'silueta' ? (/^lateral/.test(g.vista) ? 'lateral' : g.vista) : g.marco || 'libre');
  // V-3f: tope mensual de video (Daily: 10.000 participante-minuto gratis al mes). sirius-video suma los minutos del periodo antes de abrir una sala nueva:
  // desde avisoMinutosMes responde avisoVideo; con topeMinutosMes, { ok: false, tope: true, mensaje, avisoVideo } y no abre la sala (la inspección ya empezada sigue).
  const topeVideo = { avisoMinutosMes: 7500, topeMinutosMes: 9000, textoAviso: 'Video del periodo: {usados} de {tope} minutos.',
    mensajeTope: 'Se alcanzó el tope mensual de minutos de video. Reagenda la inspección como presencial o espera al próximo periodo.', motivoInterrupcion: 'Se alcanzó el tope mensual de video' };
  const mil = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), avisoDe = (usados) => topeVideo.textoAviso.replace('{usados}', mil(usados)).replace('{tope}', mil(topeVideo.topeMinutosMes));
  const G = (id, name, group, req, guia, propio, sinTexto) => Object.assign({ id, name, group, req: { V: !!req }, opt: { V: !req }, guia }, sinTexto ? {} : { textoGuia: propio || config.textosGuia[claveGuia(guia)] || config.textosGuia.libre });
  const S = (vista) => ({ tipo: 'silueta', vista }), M = (marco) => ({ tipo: 'marco', marco });
  const PASOS = [
    G('exteriores_frontal', 'Frontal', 'Exteriores', 1, S('frente')),
    G('exteriores_posterior', 'Posterior', 'Exteriores', 1, S('posterior')),
    G('exteriores_lateral_izquierdo', 'Lateral izquierdo', 'Exteriores', 1, S('lateral_izquierdo')),
    G('exteriores_lateral_derecho', 'Lateral derecho', 'Exteriores', 1, S('lateral_derecho')),
    G('exteriores_parabrisas', 'Parabrisas', 'Exteriores', 1, M('libre'), 'Acércate al parabrisas y tómalo completo, de lado a lado, sin reflejos fuertes.'),
    G('exteriores_techo', 'Techo', 'Exteriores', 1, M('libre'), 'Levanta el celular por encima del vehículo para que se vea el techo completo.'),
    G('identificacion_chasis_vin', 'Chasis/VIN grabado', 'Identificación', 1, M('franja'), '', true),
    G('interiores_kilometraje', 'Kilometraje', 'Identificación', 1, M('tablero'), 'Enciende el vehículo y enfoca el tablero hasta que se lean los números del odómetro.'),
    G('documentos_matricula_frontal', 'Matrícula frontal', 'Documentos', 1, M('documento')),
    G('documentos_matricula_posterior', 'Matrícula posterior', 'Documentos', 0, M('documento'), 'Dale la vuelta a la matrícula y tómala completa.'),
    G('documentos_licencia_frontal', 'Licencia frontal', 'Documentos', 1, M('documento')),
    G('documentos_licencia_posterior', 'Licencia posterior', 'Documentos', 1, M('documento'), 'Dale la vuelta a la licencia y tómala completa.'),
    G('interiores_tablero', 'Tablero de instrumentos', 'Interiores', 1, M('tablero')),
    G('interiores_asientos_delanteros', 'Asientos delanteros', 'Interiores', 1, M('libre'), 'Abre la puerta del conductor y toma los dos asientos delanteros.'),
    G('interiores_asientos_posteriores', 'Asientos posteriores', 'Interiores', 0, M('libre'), 'Abre una puerta de atrás y toma los asientos posteriores.'),
    G('motor_habitaculo', 'Habitáculo del motor', 'Motor', 0, M('libre'), 'Abre el capó y toma el motor completo desde el frente.'),
    G('llantas_delantera_izquierda', 'Llanta delantera izquierda', 'Llantas', 1, M('circulo')),
    G('llantas_trasera_izquierda', 'Llanta trasera izquierda', 'Llantas', 1, M('circulo')),
    G('llantas_emergencia', 'Llanta de emergencia', 'Llantas', 0, M('circulo'))];
  const CAMPOS = [ // del formulario vigente: campo.V = 'clave' | 'opcional'
    { key: 'veh_kilometraje', label: 'Kilometraje', type: 'Número', campo: { V: 'clave' }, fmt: 'miles' },
    { key: 'veh_estado_general', label: 'Estado general del vehículo', type: 'Opción única', opts: ['Bueno', 'Regular', 'Malo'], campo: { V: 'clave' } },
    { key: 'veh_color', label: 'Color', type: 'Texto', campo: { V: 'opcional' } }];
  const D = '2026-12-09', T = (hm) => D + 'T' + hm;
  const cap = (paso, riesgo, hm, lectura) => ({ id: 'cap-' + riesgo + '-' + paso, paso, riesgo, ruta: 'virtual/50124/' + riesgo + '/' + paso + '.jpg', hora: T(hm), lectura: lectura || null });
  const caps1 = (r) => [cap('documentos_matricula_frontal', r, '10:02', { estado: 'Leído', campos: { veh_placa: { valor: 'PCX4512', conf: 98 } } }), cap('exteriores_frontal', r, '10:04'), cap('exteriores_posterior', r, '10:05'), cap('exteriores_lateral_izquierdo', r, '10:06'),
    cap('identificacion_chasis_vin', r, '10:07', { estado: 'Leído', campos: { veh_vin: { valor: 'JTMRWRFV0ND012345', conf: 94 } } }), cap('interiores_kilometraje', r, '10:08', { estado: 'Leído', campos: { veh_kilometraje: { valor: '45210', conf: 100 } } }),
    cap('documentos_matricula_posterior', r, '10:03', { estado: 'Leído', campos: {} })];
  const bit = (hm, accion, detalle, quien) => ({ hora: T(hm), accion, detalle: detalle || '', quien: quien || '' });
  const BIT1 = [bit('09:58', 'Inspector en la sala', '', 'Carlos Mena'), bit('10:01', 'Cliente en la sala', 'Celular · Chrome', 'María José Andrade'), bit('10:01', 'Consentimiento aceptado', 'Sin grabación de video', 'María José Andrade'),
    bit('10:02', 'Foto capturada', 'Matrícula frontal', 'Carlos Mena'), bit('10:03', 'Foto capturada', 'Matrícula posterior', 'Carlos Mena'), bit('10:04', 'Foto capturada', 'Frontal', 'Carlos Mena'), bit('10:05', 'Foto capturada', 'Posterior', 'Carlos Mena'),
    bit('10:06', 'Foto capturada', 'Lateral izquierdo', 'Carlos Mena'), bit('10:07', 'Foto capturada', 'Chasis/VIN grabado · leído', 'Carlos Mena'), bit('10:08', 'Foto capturada', 'Kilometraje · 45.210 km', 'Carlos Mena'),
    bit('10:09', 'Reconexión del cliente', '35 s sin señal', 'Sistema')];
  const base = () => ({
    ok: true,
    visita: { id: 'V-50124-1', n: 1, estado: 'En curso', modalidad: 'Virtual guiada', inicio: T('10:00'), fin: T('10:30'), inspector: 'Carlos Mena', esInspector: true },
    caso: { numero: '50124', asegurado: 'María José Andrade', contacto: { nombre: 'María José Andrade', cel: '0991234567', correo: 'mjandrade@correo.ec' } },
    riesgos: [{ id: '50124-V1', ref: 'V1', descripcion: 'Toyota RAV4 2022', placa: 'PCX-4512', estado: 'En inspección' }],
    plantilla: { nombre: 'Vehículos livianos', version: 5 },
    pasos: PASOS.map((p) => Object.assign({}, p)),
    sala: { estado: 'En llamada', consentimiento: { hora: T('10:01'), quien: 'María José Andrade' }, ampliadoHasta: null },
    ventana: { abre: T('09:50'), cierra: T('10:30'), abierta: true },
    enlace: { estado: 'Activo', vence: T('10:30'), url: 'https://sirius-prueba.asur.ec/v/50124-V1?t=7Q2KX9' },
    capturas: caps1('50124-V1'), bitacora: BIT1.slice(), config,
    campos: CAMPOS, demo: { ahora: T('10:09:42'), enLlamada: true, clienteConectado: true, llamadaDesde: T('10:01:00'), quienCompleta: 'Carlos Mena completa el informe (inspector interno)' } });
  const ESC = {
    salavirtual: (s) => s,
    salavirtualespera: (s) => { s.sala.estado = 'Abierta'; s.sala.consentimiento = null; s.capturas = []; s.bitacora = [bit('09:58', 'Inspector en la sala', '', 'Carlos Mena')]; Object.assign(s.demo, { ahora: T('10:00:20'), enLlamada: false, clienteConectado: false }); return s; },
    salavirtualfuera: (s) => { s.sala.estado = 'Abierta'; s.sala.consentimiento = null; s.ventana.abierta = false; s.capturas = []; s.bitacora = []; Object.assign(s.demo, { ahora: T('09:31'), enLlamada: false, clienteConectado: false }); return s; },
    salavirtualcierre: (s) => { const extra = ['exteriores_lateral_derecho', 'exteriores_techo', 'documentos_licencia_frontal', 'documentos_licencia_posterior', 'interiores_tablero', 'interiores_asientos_delanteros', 'llantas_delantera_izquierda', 'llantas_trasera_izquierda', 'interiores_asientos_posteriores', 'motor_habitaculo'];
      extra.forEach((p, i) => s.capturas.push(cap(p, '50124-V1', '10:' + String(10 + i)))); s.bitacora = s.bitacora.concat(extra.map((p, i) => bit('10:' + String(10 + i), 'Foto capturada', (PASOS.find((x) => x.id === p) || {}).name, 'Carlos Mena')));
      Object.assign(s.demo, { ahora: T('10:20'), abrirCierre: true }); return s; },
    salavirtualvarios: (s) => { s.riesgos.push({ id: '50124-V2', ref: 'V2', descripcion: 'Kia Sportage 2021', placa: 'PDV-6801', estado: 'En inspección' }); s.caso.asegurado = 'María José Andrade';
      s.capturas = s.capturas.concat([cap('exteriores_frontal', '50124-V2', '10:09'), cap('exteriores_posterior', '50124-V2', '10:09')]); return s; },
    salavirtualobservador: (s) => { s.visita.esInspector = false; return s; },
    // V-3f: la sala abierta (en llamada) con el aviso del periodo que devolvió sirius-video.
    salavirtualavisovideo: (s) => { s.demo.respuestaVideo = { ok: true, avisoVideo: avisoDe(8000) }; return s; },
    // V-3f: antes de la llamada; al pulsar «Entrar a la llamada», sirius-video responde con el tope.
    salavirtualtope: (s) => { s.sala.estado = 'Abierta'; s.sala.consentimiento = null; s.capturas = []; s.bitacora = [bit('09:58', 'Inspector en la sala', '', 'Carlos Mena')];
      Object.assign(s.demo, { ahora: T('10:00:20'), enLlamada: false, clienteConectado: false, respuestaVideo: { ok: false, tope: true, mensaje: topeVideo.mensajeTope, avisoVideo: avisoDe(topeVideo.topeMinutosMes) } }); return s; },
    // V-3e: la sala antes de la llamada con el error de Daily al entrar (not-allowed, sin reintentos).
    salavirtualerror: (s) => { s.sala.estado = 'Abierta'; s.sala.consentimiento = null; s.capturas = []; s.bitacora = [bit('09:58', 'Inspector en la sala', '', 'Carlos Mena')];
      Object.assign(s.demo, { ahora: T('10:00:20'), enLlamada: false, clienteConectado: false, errorVideo: { action: 'error', errorMsg: 'account-missing-payment-method', error: { type: 'not-allowed', msg: 'account-missing-payment-method' } } }); return s; },
    // V-3e: las horas como las envía la base, en UTC: la cita de las 12:00–12:45 de Ecuador llega como 17:00–17:45 +00:00 (todo corrido 2 h y pasado a UTC).
    salavirtualutc: (s) => { s.visita.fin = T('10:45'); s.ventana.cierra = T('10:45'); s.enlace.vence = T('10:45');
      const utc = (x) => { const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(x); if (!m) return x; const t = new Date(Date.UTC(+m[1].slice(0, 4), +m[1].slice(5, 7) - 1, +m[1].slice(8, 10), +m[2] + 2 + 5, +m[3], +(m[4] || 0))); return t.toISOString().replace(/\.\d{3}Z$/, '+00:00'); };
      const rec = (o) => { Object.keys(o).forEach((k) => { const v = o[k]; if (typeof v === 'string') o[k] = utc(v); else if (v && typeof v === 'object') rec(v); }); }; rec(s); return s; } };
  function sala(escena) { const f = ESC[escena]; if (!f) return null; return f(JSON.parse(JSON.stringify(base()))); }
  // El caso del ejemplo, para abrir su ficha al cerrar la inspección (solo sin la conexión).
  const casoDemo = (n) => ({ id: n || '50124', orden: 'EMI-2026-150124', ramo: 'Vehículos', broker: 'Andes Brokers', asegurado: 'María José Andrade', ident: '1717283940', placa: 'PCX4512', bien: 'Toyota RAV4 2022 · PCX-4512', fecha: '2026-12-08', sucursal: 'Quito', backoffice: 'Daniela Ruiz', estado: 'Informe por completar', responsable: 'Carlos Mena', comercial: 'Santiago Ortiz' });
  W.SIRIUS_VIRTUAL = { version: '1.0', config, topeVideo, sala, escenas: Object.keys(ESC), casoDemo };
})();
// V-3 · Entradas a la sala con la conexión simulada: el caso 50124 (María José Andrade, Toyota RAV4 2022 · PCX4512) con su visita «Virtual guiada» del 09/12 a las 10:00
// (Carlos Mena) y, para la Agenda y el Inicio del inspector, dos visitas presenciales del mismo día (50131 a las 08:30 y 50132 a las 11:30).
//   coordvirtualespera (09:35, enlace Enviado → «La sala abre a las 09:50»), coordvirtualabierta (09:55, enlace Abierto, botón activo), coordvirtualcerrada (10:45, sala Cerrada,
//   enlace Completado, cronología «Inspección virtual: …»), coordvirtualobservador (09:55, Andrea Salazar, Coordinador: «Entrar como observador»), agendavirtual (09:55, Agenda de
//   Carlos Mena, vista Semana) e iniciovirtual (09:55, Inicio de Carlos Mena con «Mis visitas de hoy»).
(function () {
  const W = window, V = W.SIRIUS_VIRTUAL, CC = W.SIRIUS_CX_COORD; if (!V || !CC || !CC.cxSim || !CC.cxFases) return;
  const D = '2026-12-09', T = (hm) => D + 'T' + hm, CM = 'Carlos Mena', AS = 'Andrea Salazar';
  const RELOJ = { coordvirtualespera: '09:35', coordvirtualabierta: '09:55', coordvirtualcerrada: '10:45', coordvirtualobservador: '09:55', agendavirtual: '09:55', iniciovirtual: '09:55' };
  const ESC = Object.keys(RELOJ); V.relojes = {}; ESC.forEach((k) => { V.relojes[k] = T(RELOJ[k]); CC.cxEscenas[k] = ['50124', 'ninguna']; }); V.escenasEntrada = ESC.slice();
  const URL = 'https://sirius-prueba.asur.ec/v/50124-V1?t=7Q2KX9';
  const lugar = (dir, punto, zona) => ({ provincia: '17', ciudad: '1701', direccion: dir, referencia: '', punto, zona, estadoZona: 'Calculada', lejos: false, origen: 'Búsqueda' });
  const caso = (id, aseg, placa, auto, L, cel) => ({ id, orden: 'EMI-2026-1' + id, origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Andes Brokers', asegurado: aseg, ident: '17' + id + '0001', placa, bien: auto + ' · ' + placa,
    fecha: '2026-12-08', registrado: '2026-12-08T09:10', sucursal: 'Quito', backoffice: 'Daniela Ruiz', estado: 'Agendado', responsable: CM, comercial: 'Santiago Ortiz', flujoVersion: 2,
    riesgos: [{ id: id + '-V1', label: placa, detalle: auto, nowrap: true, cobertura: 'Todo riesgo', estado: 'Agendado' }], solicitud: { formularios: ['Vehículos livianos'] }, formularios: ['Vehículos livianos'],
    contacto: { nombre: aseg, cel: cel, correo: '' }, consentimiento: { whatsapp: true, sms: true, correo: false }, dir: (L[0] && L[0].direccion) || '', visitasBase: L });
  function datos(escena) {
    const vir = { id: '7f3c2a10-5b8e-4c1d-9a6f-2e4b8d1c5a01', n: 1, modalidad: 'Virtual guiada', estado: 'Agendada', inicio: T('10:00'), fin: T('10:30'), agendadoEn: '2026-12-08T15:20', origen: 'Coordinador', inspector: CM, riesgos: ['50124-V1'],
      sala: { estado: 'Programada', consentimiento: null, ampliadoHasta: null, cierre: null },
      enlace: { tipo: 'Virtual guiada', estado: 'Enviado', url: URL, vence: T('10:30') }, enlaces: [{ tipo: 'Virtual guiada', estado: 'Enviado', canal: 'WhatsApp', enviadoEn: '2026-12-08T15:21', url: URL, vence: T('10:30') }] };
    const ev = [{ hora: '2026-12-08T15:21', accion: 'Enlace enviado', detalle: 'V1 · Virtual guiada · por WhatsApp a María José Andrade', actor: AS, rol: 'Coordinador de inspecciones' },
      { hora: '2026-12-08T15:20', accion: 'Visita agendada', detalle: 'V1 · Virtual guiada · 09/12 10:00 a 10:30 · ' + CM, actor: AS, rol: 'Coordinador de inspecciones' },
      { hora: '2026-12-08T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
    const iv = (accion, hm, actor) => ({ hora: T(hm), accion: 'Inspección virtual: ' + accion, detalle: '', actor: actor || 'Sistema', rol: actor === CM ? 'Inspector' : actor ? 'Cliente' : 'Sistema' });
    if (escena !== 'coordvirtualespera') { vir.enlace.estado = 'Abierto'; vir.enlaces.push({ tipo: 'Virtual guiada', estado: 'Abierto', abiertoEn: T('09:52'), url: URL, vence: T('10:30') }); ev.unshift(iv('el cliente abrió el enlace', '09:52', 'María José Andrade')); }
    if (escena === 'coordvirtualcerrada') {
      Object.assign(vir, { estado: 'Realizada' }); vir.enlace.estado = 'Completado';
      vir.sala = { estado: 'Cerrada', consentimiento: { hora: T('10:01'), quien: 'María José Andrade' }, ampliadoHasta: null, cierre: { hora: T('10:27'), por: CM, resultado: 'Asegurable', informe: 'Por completar', capturas: 16, omitidos: 3 } };
      ev.unshift(iv('inspección cerrada · Asegurable · 16 fotos, 3 pasos omitidos', '10:27', CM), iv('el cliente aceptó el consentimiento (sin grabación de video)', '10:01', 'María José Andrade'), iv('el cliente entró a la sala', '10:01', 'María José Andrade'), iv('el inspector entró a la sala', '09:58', CM)); }
    const pres = (id, hIni, hFin, dir, punto, zona, est) => ({ id: 'a1b2c3d4-0000-4000-8000-' + id + '00001', n: 1, modalidad: 'Presencial', estado: est || 'Agendada', inicio: T(hIni), fin: T(hFin), agendadoEn: '2026-12-08T11:00', origen: 'Coordinador', inspector: CM,
      riesgos: [id + '-V1'], direccion: dir, lugar: lugar(dir, punto, zona), enlace: null, enlaces: [] });
    const casos = [caso('50124', 'María José Andrade', 'PCX4512', 'Toyota, RAV4, 2022', [vir], '0991234567'),
      caso('50131', 'Andrés Paredes Villacís', 'PCX4531', 'Chevrolet, Tracker, 2023', [pres('50131', '08:30', '09:15', 'Av. Amazonas N36-152 y Naciones Unidas, Quito', [-0.1765, -78.4845], { id: 'z1701-1', nombre: 'Norte' }, 'Realizada')], '0987654321'),
      caso('50132', 'Ferretería La Floresta', 'PCX4532', 'Hyundai, Tucson, 2021', [pres('50132', '11:30', '12:15', 'Av. 6 de Diciembre N24-253 y Wilson, Quito', [-0.2031, -78.4892], { id: 'z1701-2', nombre: 'Centro' })], '0998877665')];
    const ins = JSON.parse(JSON.stringify(CC.cxFases.inspectores)), mt = ins.find((i) => i.nombre === 'Marco Tapia');
    ins.push({ nombre: CM, tipo: 'Interno', agencia: null, zonas: ['Quito'], estado: 'Activo', coberturaFilas: mt ? JSON.parse(JSON.stringify(mt.coberturaFilas)) : [] });
    const usuario = escena === 'coordvirtualobservador' ? { nombre: AS, email: 'andrea.salazar@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones'] }
      : { nombre: CM, email: 'carlos.mena@asur.ec', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Interno' };
    const X = { usuario, casos, detalles: {}, eventos: { '50124': ev }, evidencias: {}, controles: {}, informes: {}, calificaciones: {}, inspectores: ins, notificaciones: [], virtualEscena: { escena, reloj: V.relojes[escena] } };
    casos.forEach((c) => { if (!X.eventos[c.id]) X.eventos[c.id] = [{ hora: '2026-12-08T11:00', accion: 'Visita agendada', detalle: 'V1 · Presencial · 09/12 ' + c.visitasBase[0].inicio.slice(11) + ' · ' + CM, actor: AS, rol: 'Coordinador de inspecciones' }, { hora: '2026-12-08T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }]; X.evidencias[c.id] = []; X.controles[c.id] = []; X.informes[c.id] = []; X.calificaciones[c.id] = []; });
    if (escena === 'coordvirtualcerrada') { Object.assign(casos[0], { estado: 'Informe por completar', responsable: CM }); casos[0].riesgos[0].estado = 'Informe por completar'; }
    if (escena === 'agendavirtual') X.agendaEscena = { escena, vista: 'Semana', fecha: D };
    if (W.SiriusCoordEstado) casos.forEach((c) => W.SiriusCoordEstado.aplicarBase(c, AS));
    return X; }
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return ESC.indexOf(escena) >= 0 ? datos(escena) : baseCC(escena); };
})();
