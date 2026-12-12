// SIRIUS · Inspección virtual guiada: configuración y salas de ejemplo (v2.5 · provisional · etapa V-5o · Fase V · DEC-181 · 11/12/2026; v2.4 · etapa V-5n; v2.3 · etapa V-5m; v2.2 · etapa V-5k; v2.1 · etapa V-5h; v2.0 · etapa V-5g)
// V-5o (SQL 190): textos.lecturaPendiente (inspector_lectura respondió 'pendiente'). Escena salavirtual5olectura (60055 en «Licencia posterior»: al abrir lee la licencia
//   frontal, que la base guarda —«Leída · 4 datos»—, y la matrícula posterior, que la base no guarda —demo.respuestaLectura 'pendiente'—).
// V-5n (SQL 189): config.cierre.ubicacion { campos, boton, nota, sinUbicacion } (el botón de la ubicación del cliente bajo «Ciudad de circulación») y las capturas leídas con
//   lectura.porCampo { <clave del formulario>: { valor, leido, conf, dato, dudoso?, derivado? } }. Escena salavirtual5ncierre (60052 en el cierre: la licencia frontal con
//   porCampo de nombre, cédula, tipo y caducidad; la foto del motor con su ubicación y demo.direccionDe en Quito).
// V-5m (SQL 187, celular V28.8): config.refrescoSeg 8 (antes 5), refrescoCompletoSeg, refrescoMaxSeg, esperaCapturadaSeg, reintentos { veces, esperaSeg } y baseLenta;
//   textos.baseLentaFoto y textos.reintentando. Escenas del caso 60052 (JORGE ANDRADE SALAZAR, PCQ6052): salavirtual5mlenta (en «Foto del motor»; las lecturas parciales
//   fallan con el 57014 simulado —demo.lecturaSim— y a los 12 s llega la foto del motor) y salavirtual5mclienteerror (el celular avisa { t: 'error', lenta: true }).
// V-5k (SQL 186, página de la virtual V28.7): SIRIUS_VIRTUAL.documentosAntes.sala { titulo, usar, nueva, nota, subido, bitacora }: los textos de respaldo de los documentos que el
//   cliente sube antes de la cita (con la conexión mandan virtual_sala.config.documentosAntes { titulo, usar, nueva, nota }). Qué documentos se pueden adelantar lo decide la base
//   (los grupos de pasos del formulario) y la versión del informe también (visita_version). Escenas del caso 60035 (PATRICIA PANTOJA FLORES, PDC9853, Visita 1 de 12:35 a 13:20):
//   salavirtual5kdocs (documentosCliente en Matrícula frontal y Licencia frontal; el paso en curso, Matrícula frontal) y salavirtual5kcierre (un vehículo, el cierre abierto).
// V-5h (SQL 182, celular V28.4): cierre.precarga del conductor (veh_conductor_habitual, veh_nombre_conductor y veh_cedula_conductor desde solicitud.conductorHabitual,
//   conductorNombre y conductorCedula), cliente { porTerminarPasos, textos } para el celular y textos.noGuardo; las secciones guardadas en d.sala.secciones[riesgo].
//   Escenas salavirtual5hsolextras (r.extras de la solicitud: Aros de aleación y Llantas), salavirtual5hguardado (d.sala.secciones con un extra agregado y una avería, con sus
//   fotos; ?fguardar=0 en salavirtual5hsolextras: la base no guarda), salavirtual5hobs («Observaciones sobre Extras» en la sección; ?fobs=1: llena), salavirtual5hespera (falta el último paso de foto con las secciones sin responder)
//   y coordvirtualencurso (la tarjeta de la Virtual guiada «En curso» con «Cancelar visita…»).
// V-5j (SQL 183): config.bien por composición, tipoPorDefecto, textos.tieneAverias con {bien}, precarga de Equipo y maquinaria y Motos; los formularios de las escenas en d.formularios;
//   escenas salavirtual5jequipo (?fpaso=danos, ?fcierre=1), salavirtual5jmixta (?fcierre=1) y salavirtual5jcambio.
// V-5i: escena salavirtual5isiguiente («Siguiente paso» al completar Extras; ?fultima=1: Extras es lo último y sale «Pasar al cierre»).
// V-5g (SQL 177, celular V28.3): config.secciones { extras, averias: 'obligatorio' | 'opcional' | 'no' } (los pasos extras_extras y danos_danos con req.V; 'no' los quita),
//   textos.extraFoto ({nombre}), textos.espera ({inspector}), textos.otrosExtras y textos.tieneAverias; config.cierre.dependientes vacío: la visibilidad va en la regla «Mostrar si»
//   de cada campo (vis { k, v, op: '=' | '≠' | 'conFilas', texto }); «Observaciones sobre Extras» y «Observaciones sobre Averías» (conFilas de su grilla). Escenas salavirtual5extras
//   (dos extras de la solicitud: uno Sí con foto y otro No con motivo; «otros» No), salavirtual5averias (Sí, una avería con foto), salavirtual5espera (fotos completas, el cliente
//   en espera) y salavirtual5cierreextras (tarjetas de extras y averías; ?fextras=0: sin extras).
// V-5f (SQL 175, maqueta V-5 · 7): config.cierre { precarga, dependientes, iaConfMinima, nota } (el cierre compacto como la app del inspector), config.lecturaIA.intentosMax
//   y textos.decision; riesgos[].solicitud (placa, marca, modelo, anio, color, uso, motor, vin, ciudad); el formulario del 60001 por secciones (Quién atiende, Vehículo, Conductor);
//   escenas salavirtual5sinbordes (marco del celular), salavirtual5vertical (matrícula vertical con fondo difuminado), salavirtual5completas («Pasar al cierre»), salavirtual5repetir
//   (Parabrisas repetido estando en el motor), salavirtual5salir (confirmación), salavirtual5cierrecompacto (cierre precargado) y salavirtual5lecturaerror («No se leyó»).
// V-5e: escenas salavirtual5laptop (la sala en una laptop), salavirtual5giro90 (giroVideo -90, cámara trasera) y salavirtual5giro90f (giroVideo 90, cámara frontal) con un video
//   vertical de muestra (demo.muestraGiro), y coordvirtualagendada (el modal «Visita V1 agendada» con «Enlace del cliente»).
// V-5d (maqueta V-5 · 2): config.lecturaIA { revisarBajo } (un valor leído con menos confianza queda en amarillo «Revisa»); las salas del caso 60001 traen el formulario vigente
//   (formulario: secciones con los campos de «Se pide durante la inspección» en Virtual guiada, con su catálogo —marca, modelo según la marca, color, ciudad—, la grilla de extras
//   de la base, la de averías con «Pieza o zona» según la ubicación y el campo de firma), los extras de la solicitud, las respuestas que ya trae el informe y las lecturas
//   de la IA de cada paso con lector (demo.lecturas). Los pasos «Extras» y «Daños» son extras_extras y danos_danos, como en el formulario.
//   Escenas salavirtual5extras, salavirtual5averias, salavirtual5datos, salavirtual5firma y salavirtual5cierre (?ffirma=0: sin firma).
// V-5c (SQL 173 y 174, celular V28.0): config.semaforo { verde, amarillo } (cronómetro), orientacion { exigir }, revision { nitidezMinima, motivosRepetir } y firma { obligatoria, texto };
//   SIRIUS_VIRTUAL.tipo(sala, riesgo, tipo) simula virtual_tipo (riesgos, pasosPorRiesgo y pasos según el tipo: la Camioneta suma «Balde»); capturas con lat, lng, prec, ancho, alto
//   y orientacion; escenas salavirtual5 (maqueta V-5 · 1c: caso 60001, sedán GRZ3276, paso «Posterior», cronómetro en verde), salavirtual5giro (celular vertical en un paso
//   horizontal; ?fok=1 llega orientacion ok a los 3 s), salavirtual5visor (visor de «Lateral izquierdo»), salavirtual5tipo (sin tipo; al elegir Camioneta aparece «Balde»)
//   y salavirtual5semaforo (60 %, amarillo; ?fsem=rojo: 80 %).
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
    ampliarMinutos: 15, avisoAmpliarMin: 10, capturaSeg: 20, refrescoSeg: 8 /* V-5m (SQL 187): antes 5 */,
    // V-5m (SQL 187): la completa cada refrescoCompletoSeg; si la lectura falla, la espera se duplica hasta refrescoMaxSeg; la foto avanza si la lectura tarda más de esperaCapturadaSeg;
    // virtual_evento, virtual_guardar_secciones y virtual_cerrar se reintentan (reintentos); baseLenta: el aviso amarillo cuando la base está lenta o no responde.
    refrescoCompletoSeg: 60, refrescoMaxSeg: 60, esperaCapturadaSeg: 4, reintentos: { veces: 3, esperaSeg: [2, 4, 8] },
    baseLenta: 'La conexión con la base está lenta. La sala vuelve a intentarlo sola en unos segundos.',
    esperaConexionSeg: 20, esperaConexionIntervaloSeg: 1, // V-3d: con la conexión activa sin CX.rpc, «Conectando con la base…» hasta 20 s (revisa cada 1 s)
    minutosAntes: 10, minutosDespues: 0, duracionMinutos: 30, // ventana de la sala: desde 10 min antes del inicio hasta el fin de la cita (o «Ampliar»)
    textosGuia: { // el texto de cada guía (silueta → su vista, «lateral…» → lateral; marco → guia.marco; si no, libre); el de la base manda (paso.textoGuia)
      frente: 'Ponte de frente, a unos 3 pasos.', posterior: 'Ponte detrás del vehículo, a unos 3 pasos.', lateral: 'Ponte de costado, a unos 3 pasos, con el vehículo completo en la silueta.',
      placa: 'La placa completa y legible dentro del marco.', franja: 'El número completo dentro de la franja.', documento: 'El documento completo dentro del marco, sin reflejos.',
      circulo: 'La llanta completa dentro del círculo.', tablero: 'El tablero completo, con los números a la vista.', libre: 'Centra lo que se pide en la pantalla.' },
    dailyJs: 'https://cdn.jsdelivr.net/npm/@daily-co/daily-js@0.95.0/dist/daily.js',
    textos: { sinGrabacion: 'Se guardan solo las fotos, su ubicación y la bitácora.', guiaPrefijo: 'Dile al cliente: ', camaraError: 'No se pudo usar tu cámara o micrófono', decision: 'Decisión del inspector',
      extraFoto: 'Muestra el {nombre} en el recuadro', espera: 'Espera las indicaciones de {inspector}. Puedes hablar con él o ella; no cierres esta pantalla.', otrosExtras: '¿Tiene otros extras?', tieneAverias: '¿El {bien} tiene averías?' /* V-5j: {bien} = r.bien.uno */, // V-5g
      extrasFalta: 'Extras sin completar', averiasFalta: 'Daños sin completar', noGuardo: 'No se guardó: reintentando' /* V-5h */, lecturaPendiente: 'La base no guardó la lectura: usa «Leer de nuevo».' /* V-5o */, baseLentaFoto: 'Vuelve a pedir la foto en unos segundos.', reintentando: 'Reintentando…' /* V-5m */ },
    // V-5h (SQL 182): el celular V28.4 muestra «Estamos por terminar» con { t: 'paso', faltan } cuando faltan porTerminarPasos o menos.
    cliente: { porTerminarPasos: 3, textos: { porTerminar: 'Estamos por terminar', faltan: 'Faltan {n} pasos', faltaUno: 'Falta 1 paso' } },
    secciones: { extras: 'obligatorio', averias: 'obligatorio' },
    // V-5j (SQL 183): la clase de cada bien por su composición (r.bien la trae virtual_riesgos) y el tipo por defecto de un equipo sin tipo reconocido.
    bien: { 'Vehículo': { uno: 'vehículo', varios: 'vehículos', tipo: 'Tipo de vehículo' }, 'Equipo móvil': { uno: 'equipo', varios: 'equipos', tipo: 'Tipo de equipo' } }, tipoPorDefecto: 'generico', // V-5g (SQL 177): las secciones del recorrido; con 'obligatorio' cuentan en «Obligatorios»
    // V-5c (SQL 173 y 174; con la conexión manda virtual_sala.config): cronómetro en verde hasta verde %, amarillo hasta amarillo % y rojo desde ahí;
    // con orientacion.exigir, «Capturar foto» espera a que el celular esté en la orientación del paso; nitidez mínima (varianza del laplaciano a 320 px) y motivos de «Repetir».
    semaforo: { verde: 40, amarillo: 70 },
    orientacion: { exigir: true },
    revision: { nitidezMinima: 120, motivosRepetir: ['Movida', 'Cortada o fuera de la guía', 'Con reflejo o poca luz', 'No es lo que pide el paso', 'Otro'] },
    firma: { obligatoria: true, texto: 'Confirmo que las fotos son de mi vehículo y que se tomaron durante esta videollamada.', paso: 'firma_atiende' },
    lecturaIA: { revisarBajo: 60, intentosMax: 3 }, // V-5d: un valor leído por la IA con menos de este porcentaje (o dudoso) queda en «Revisa»; V-5f: «Leer de nuevo» hasta intentosMax (el tope de la base)
    // V-5f (SQL 175): el cierre compacto. precarga: de dónde sale el valor inicial de cada campo, probando las fuentes en orden ('firma': quien firmó; 'caso.contacto': el contacto del caso;
    // 'solicitud.<dato>': riesgos[].solicitud). dependientes: los campos se ocultan mientras «si» no contenga «contiene». iaConfMinima: bajo ese %, la lectura queda como sugerencia «Revisa».
    cierre: {
      precarga: { em_marca: ['solicitud.marca'], em_modelo: ['solicitud.modelo'], em_serie: ['solicitud.serie'], em_anio: ['solicitud.anio'] /* V-5j: Equipo y maquinaria */, mot_placa: ['solicitud.placa'], mot_marca: ['solicitud.marca'] /* V-5j: Motos */, veh_conductor_habitual: ['solicitud.conductorHabitual'], veh_nombre_conductor: ['solicitud.conductorNombre'], veh_cedula_conductor: ['solicitud.conductorCedula'] /* V-5h (SQL 182) */, veh_persona_atiende: ['firma', 'caso.contacto'], veh_placa: ['solicitud.placa'], veh_marca: ['solicitud.marca'], veh_modelo: ['solicitud.modelo'], veh_anio_modelo: ['solicitud.anio'],
        veh_color: ['solicitud.color'], veh_uso: ['solicitud.uso'], veh_motor: ['solicitud.motor'], veh_vin: ['solicitud.vin'], veh_ciudad_circulacion: ['solicitud.ciudad'] },
      dependientes: [], // V-5g (SQL 177): vacío; la visibilidad va en la regla «Mostrar si» de cada campo (formulario5)
      iaConfMinima: 60, nota: 'Solo lo que se pide durante la inspección. Lo demás lo completa la IA en el informe.',
      // V-5n (SQL 189): bajo estos campos, el botón que toma el cantón de la ubicación de las fotos del cliente.
      ubicacion: { campos: ['veh_ciudad_circulacion'], boton: 'Registrar la ubicación del dispositivo del cliente', nota: 'Toma el cantón de la ubicación de las fotos del celular del cliente; confírmalo con él.',
        sinUbicacion: 'Ninguna foto de la visita trae la ubicación del cliente: elige la ciudad de la lista.' } },
    textosErrorVideo: { // V-3e: por ev.error.type de Daily; la sala agrega el detalle entre paréntesis y «· código: <tipo>». Solo connection-error reintenta.
      'exp-room': 'La sala de video ya cerró.', 'exp-token': 'Tu acceso a la sala venció: vuelve a entrar.', 'nbf-room': 'La sala de video todavía no abre.', 'nbf-token': 'Tu acceso a la sala todavía no es válido.',
      'no-room': 'La sala de video no existe: vuelve a entrar.', 'meeting-full': 'La sala de video está llena.', 'not-allowed': 'El servicio de video no dio acceso a la sala.', ejected: 'Saliste de la sala de video.',
      'end-of-life': 'El servicio de video pide actualizar la página.', 'connection-error': 'No se pudo conectar con el servicio de video.', otro: 'No se pudo entrar a la sala de video.' }
  };
  // V-5k: los textos de los documentos que el cliente subió antes de la cita, en la sala (config.documentosAntes de virtual_sala manda; subido lleva {hora}).
  const documentosAntes = { sala: { titulo: 'Documento del cliente', usar: 'Usar este documento', nueva: 'Tomar de nuevo', nota: 'Revísalo con el cliente: si se lee completo y vigente, úsalo; si no, tómalo de nuevo en la llamada.',
    subido: 'Subido {hora}', bitacora: 'Usó el documento del cliente' } };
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
  // ---------- V-5c · maqueta V-5 · 1c: caso 60001 (DAVID MENA PAVÓN, sedán GRZ3276), pasos en el orden del formulario, con su orientación ----------
  const qp = (k) => { try { return new URLSearchParams(W.location.search).get(k) || ''; } catch (e) { return ''; } };
  const P5 = (id, name, group, req, ori, guia, propio) => Object.assign(G(id, name, group, req, guia, propio), { orientacion: ori });
  // V-5g: config.secciones → req de los pasos de sección ('obligatorio' 1, 'opcional' 0, 'no' sin paso).
  const SECC5 = { extras_extras: 'extras', danos_danos: 'averias' }, secReq = (k) => { const v = String((config.secciones || {})[k] || 'opcional'); return v === 'no' ? null : v === 'obligatorio' ? 1 : 0; };
  const pasosV5 = (tipo) => { const L = [
    P5('exteriores_frontal', 'Frontal', 'Exteriores', 1, 'horizontal', S('frente')), P5('exteriores_lateral_izquierdo', 'Lateral izquierdo', 'Exteriores', 1, 'horizontal', S('lateral_izquierdo')),
    P5('exteriores_posterior', 'Posterior', 'Exteriores', 1, 'horizontal', S('posterior'), 'Párate detrás del vehículo, a unos 3 pasos, con el celular horizontal.'), P5('exteriores_lateral_derecho', 'Lateral derecho', 'Exteriores', 1, 'horizontal', S('lateral_derecho')),
    P5('exteriores_parabrisas', 'Parabrisas', 'Exteriores', 1, 'horizontal', M('libre'), 'Acércate al parabrisas y tómalo completo, de lado a lado, sin reflejos fuertes.'),
    P5('motor_foto', 'Foto del motor', 'Motor e identificación', 1, 'horizontal', M('libre'), 'Abre el capó y toma el motor completo desde el frente.'), P5('identificacion_chasis_vin', 'Chasis/VIN grabado', 'Motor e identificación', 1, 'horizontal', M('franja')),
    P5('interiores_tablero_completo', 'Tablero completo', 'Interiores', 1, 'horizontal', M('tablero')), P5('interiores_kilometraje', 'Kilometraje', 'Interiores', 1, 'horizontal', M('tablero'), 'Enciende el vehículo y enfoca el tablero hasta que se lean los números del odómetro.'),
    P5('interiores_tablero', 'Tablero de instrumentos', 'Interiores', 1, 'horizontal', M('tablero')), P5('interiores_radio', 'Radio y aire', 'Interiores', 0, 'vertical', M('libre'), 'Enfoca la radio y los controles del aire, con el celular vertical.'),
    P5('interiores_asientos_delanteros', 'Asientos delanteros', 'Interiores', 1, 'horizontal', M('libre'), 'Abre la puerta del conductor y toma los dos asientos delanteros.'), P5('interiores_techo', 'Techo o sunroof', 'Interiores', 0, 'vertical', M('libre'), 'Apunta el celular hacia el techo del vehículo.'),
    P5('interiores_asientos_posteriores', 'Asientos posteriores', 'Interiores', 1, 'horizontal', M('libre'), 'Abre una puerta de atrás y toma los asientos posteriores.'),
    P5('llantas_neumaticos', 'Neumáticos', 'Llantas, extras y daños', 1, 'vertical', M('circulo')), P5('llantas_emergencia', 'Neumático de emergencia', 'Llantas, extras y daños', 1, 'vertical', M('circulo')),
    P5('extras_extras', 'Extras', 'Llantas, extras y daños', secReq('extras'), 'horizontal', M('libre'), 'Muestra los accesorios que no vienen de fábrica.'), P5('danos_danos', 'Daños', 'Llantas, extras y daños', secReq('averias'), 'horizontal', M('libre'), 'Acércate a cada golpe o rayón.'),
    P5('documentos_matricula_frontal', 'Matrícula frontal', 'Documentos', 1, 'horizontal', M('documento')), P5('documentos_matricula_posterior', 'Matrícula posterior', 'Documentos', 1, 'horizontal', M('documento'), 'Dale la vuelta a la matrícula y tómala completa.'),
    P5('documentos_licencia_frontal', 'Licencia frontal', 'Documentos', 1, 'horizontal', M('documento')), P5('documentos_licencia_posterior', 'Licencia posterior', 'Documentos', 1, 'horizontal', M('documento'), 'Dale la vuelta a la licencia y tómala completa.')];
    for (let i = L.length - 1; i >= 0; i--) if (SECC5[L[i].id] && secReq(SECC5[L[i].id]) === null) L.splice(i, 1); // V-5g: la sección con 'no' no se pide
    if (tipo === 'camioneta') L.splice(4, 0, P5('exteriores_balde', 'Balde', 'Exteriores', 1, 'horizontal', M('libre'), 'Toma el balde completo desde atrás, con la compuerta abierta.')); return L; };
  const D5 = '2026-12-09', T5 = (hm) => D5 + 'T' + hm, RID5 = '60001-V1';
  // V-5d: el formulario vigente como lo trae p.formulario con la conexión (aquí, sin ella): los campos clave de Virtual guiada con su catálogo, las grillas y la firma.
  const VIS_COND = { k: 'veh_conductor_habitual', v: ['Otra persona'], op: '=', texto: 'Cédula, nombre y licencia del conductor: solo si es otra persona' }; // V-5g: «Mostrar si» (antes config.cierre.dependientes)
  const CV5 = (key, label, type, o) => Object.assign({ key, label, type, opts: [], campo: { V: 'clave' } }, o || {});
  const formulario5 = () => { const SG = W.SiriusGrilla, ext = SG && SG.DEF_SOLICITUD ? JSON.parse(JSON.stringify(SG.DEF_SOLICITUD.veh_extras)) : null, GA = W.SIRIUS_GRILLAS_AVERIAS, av = GA && GA.veh_averias ? JSON.parse(JSON.stringify(GA.veh_averias)) : null;
    if (av) (av.colsT || []).forEach((c) => { if (c.k === 'veh_av_pieza') Object.assign(c, { t: 'Catálogo maestro', cat: 'piezasExtVehiculo', opts: [], catPor: { col: 'veh_av_ubicacion', valores: { Externa: 'piezasExtVehiculo', Interna: 'piezasIntVehiculo' } } }); if (c.k === 'veh_av_tipo') Object.assign(c, { t: 'Catálogo maestro', cat: 'tiposDano', opts: [] }); });
    // V-5f: por secciones, como el formulario de la app del inspector (la columna V marca lo que se pide en la videollamada: Clave u Opcional; el VIN lo completa la IA en el informe).
    return { nombre: 'Vehículos livianos', version: 23, secs: [
      { id: 'qa', label: 'Quién atiende', fields: [CV5('veh_persona_atiende', 'Persona que atiende', 'Texto'), CV5('veh_relacion_asegurado', 'Relación con el asegurado', 'Catálogo', { opts: ['Asegurado', 'Familiar', 'Empleado', 'Conductor', 'Otro'] })] },
      { id: 'veh', label: 'Vehículo', fields: [CV5('veh_placa', 'Placa', 'Texto'), CV5('veh_marca', 'Marca', 'Catálogo', { catalogo: 'marcas', opts: ['Chevrolet', 'Kia', 'Hyundai', 'Toyota', 'Mazda', 'Renault', 'Nissan'] }),
        CV5('veh_modelo', 'Modelo o versión', 'Catálogo', { catalogo: 'modelos', dependeDe: 'veh_marca' }), CV5('veh_anio_modelo', 'Año', 'Número'), CV5('veh_color', 'Color', 'Catálogo', { catalogo: 'colores' }), CV5('veh_uso', 'Uso', 'Catálogo', { catalogo: 'usosVehiculo' }),
        CV5('veh_ciudad_circulacion', 'Ciudad de circulación', 'Catálogo', { catalogo: 'zonas' }), CV5('veh_kilometraje', 'Kilometraje', 'Número', { fmt: 'miles', campo: { V: 'opcional' } }), CV5('veh_vin', 'Chasis (VIN)', 'Texto', { campo: { V: '' } })] },
      { id: 'con', label: 'Conductor', fields: [CV5('veh_conductor_habitual', 'Conductor habitual', 'Opción única', { opts: ['El asegurado', 'Otra persona'] }), CV5('veh_conductor_cedula', 'Cédula del conductor', 'Texto', { vis: VIS_COND }), CV5('veh_conductor_nombre', 'Nombre del conductor', 'Texto', { vis: VIS_COND }),
        CV5('veh_conductor_licencia', 'Licencia del conductor', 'Texto', { campo: { V: 'opcional' }, vis: VIS_COND })] },
      { id: 'ext', label: 'Extras', fields: (ext ? [Object.assign({ type: 'Grilla' }, ext)] : []).concat([CV5('veh_obs_extras', 'Observaciones sobre Extras', 'Texto', { vis: { k: ext ? ext.key : 'veh_extras', op: 'conFilas' } })]) },
      { id: 'dan', label: 'Averías', fields: (av ? [Object.assign({ type: 'Grilla' }, av)] : []).concat([CV5('veh_obs_averias', 'Observaciones sobre Averías', 'Texto', { vis: { k: av ? av.key || 'veh_averias' : 'veh_averias', op: 'conFilas' } })]) }, // V-5g: con su regla «Mostrar si»
      { id: 'cie', label: 'Cierre', fields: [{ key: 'veh_firma_atiende', label: 'Firma de quien atiende', type: 'Firma', campo: { V: 'opcional' } }] }] }; };
  // Lo que leyó la IA de cada paso con lector (escenas): { clave: { valor, conf, documento, dudoso } }.
  const LECT5 = { documentos_matricula_frontal: { veh_placa: { valor: 'GRZ3276', conf: 98, documento: 'matrícula' }, veh_marca: { valor: 'FORD', conf: 95, documento: 'matrícula' }, veh_modelo: { valor: 'FUSION HIBRIDO', conf: 91, documento: 'matrícula' }, veh_anio_modelo: { valor: '2010', conf: 97, documento: 'matrícula' }, veh_color: { valor: 'GRIS', conf: 64, documento: 'matrícula', dudoso: true }, veh_uso: { valor: 'PARTICULAR', conf: 90, documento: 'matrícula' } },
    interiores_kilometraje: { veh_kilometraje: { valor: '154320', conf: 93, documento: 'tablero' } }, identificacion_chasis_vin: { veh_vin: { valor: '3FADP0L34AR129870', conf: 88, documento: 'grabado' } } };
  const cap5 = (paso, hm, o) => Object.assign({ id: 'cap-' + RID5 + '-' + paso, paso, riesgo: RID5, ruta: 'virtual/60001/' + RID5 + '/' + paso + '.jpg', hora: T5(hm), lectura: null, ancho: 1920, alto: 1080, orientacion: 'horizontal' }, o || {});
  const base5 = (o) => { o = o || {}; const tipo = o.sinTipo ? null : 'sedan', pasos = pasosV5(tipo);
    const r = { id: RID5, ref: 'V1', descripcion: 'Chevrolet Aveo 2019', placa: 'GRZ3276', estado: 'En inspección', tipoId: tipo, tipoNombre: tipo ? 'Sedán' : '', tipoPendiente: !tipo, tipoSilueta: tipo ? 'sedan' : '',
      solicitud: { placa: 'GRZ3276', marca: 'FORD', modelo: 'FUSION HIBRIDO', anio: '2010', color: '', uso: '', motor: '', vin: '', ciudad: '' } }; // V-5f (SQL 175): los datos de la solicitud del riesgo
    return { ok: true, visita: { id: 'V-60001-1', n: 1, estado: 'En curso', modalidad: 'Virtual guiada', inicio: T5('18:58'), fin: T5('19:43'), inspector: 'Carlos Mena', esInspector: true },
      caso: { numero: '60001', asegurado: 'DAVID MENA PAVÓN', ramo: 'Vehículos', contacto: { nombre: 'David Mena Pavón', cel: '0998765432', correo: '' } }, riesgos: [r],
      plantilla: { nombre: 'Vehículos livianos', version: 6 }, pasos, pasosPorRiesgo: { [RID5]: { ref: 'V1', tipo, pasos } },
      sala: { estado: 'En llamada', camara: 'trasera', consentimiento: { hora: T5('18:59'), quien: 'David Mena Pavón' }, ampliadoHasta: null },
      ventana: { abre: T5('18:48'), cierra: T5('19:43'), abierta: true }, enlace: { estado: 'Activo', vence: T5('19:43'), url: 'https://sirius-prueba.asur.ec/v/60001-V1?t=M4K8QZ' },
      capturas: o.sinTipo ? [] : [cap5('exteriores_frontal', '19:01:10', { sinUbicacion: 'el cliente no dio permiso de ubicación' }), cap5('exteriores_lateral_izquierdo', '19:02:05', { lat: -0.17612, lng: -78.48291, prec: 9, demoMovida: true })],
      bitacora: [bit('18:58', 'Inspector en la sala', '', 'Carlos Mena'), bit('18:59', 'Cliente en la sala', 'Celular · Chrome', 'David Mena Pavón'), bit('18:59', 'Consentimiento aceptado', 'Sin grabación de video', 'David Mena Pavón')]
        .concat(o.sinTipo ? [] : [bit('19:01', 'Foto capturada', 'Frontal', 'Carlos Mena'), bit('19:02', 'Foto capturada', 'Lateral izquierdo', 'Carlos Mena')]),
      formulario: formulario5(), extras: [{ veh_extra: 'Aros de aleación', veh_marca: 'Enkei', veh_modelo: 'RPF1', veh_cantidad: 4, veh_valor_unitario: 250, extra: 'Aros de aleación' }], respuestas: { veh_ciudad_circulacion: { valor: 'Ambato', org: 'Solicitud' } },
      config, demo: { lecturas: LECT5, ahora: T5(o.ahora || '19:10:20'), enLlamada: true, clienteConectado: true, llamadaDesde: T5('18:58:30'), orientacion: { fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'exteriores_posterior' }, quienCompleta: 'Carlos Mena completa el informe (inspector interno)' } }; };
  ESC.salavirtual5 = () => base5();
  ESC.salavirtual5giro = () => { const s = base5(); s.demo.orientacion = { fisica: 'vertical', pide: 'horizontal', ok: false, paso: 'exteriores_posterior' };
    if (qp('fok') === '1') s.demo.simular = [{ en: 3000, m: { t: 'orientacion', fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'exteriores_posterior' } }]; return s; };
  ESC.salavirtual5visor = () => { const s = base5(); s.demo.abrirVisor = 'exteriores_lateral_izquierdo'; return s; };
  ESC.salavirtual5tipo = () => { const s = base5({ sinTipo: true, ahora: '19:00:30' }); s.demo.orientacion = null; return s; };
  ESC.salavirtual5semaforo = () => base5({ ahora: qp('fsem') === 'rojo' ? '19:23:00' : '19:17:00' });
  // V-5e · maqueta V-5 · 6: la sala en una laptop (el cliente conectado, en «Lateral izquierdo») y el video girado según el celular V28.1 (giroVideo y camara).
  ESC.salavirtual5laptop = () => { const s = base5(); s.capturas = s.capturas.slice(0, 1); s.bitacora = s.bitacora.filter((b) => !/Lateral izquierdo/.test(b.detalle || '')); s.demo.ahora = T5('19:03:10'); return s; };
  ESC.salavirtual5giro90 = () => { const s = base5(); s.demo.orientacion = { fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'exteriores_posterior', giroVideo: -90, camara: 'trasera' }; s.demo.muestraGiro = true; return s; };
  ESC.salavirtual5giro90f = () => { const s = base5(); s.demo.orientacion = { fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'exteriores_posterior', giroVideo: 90, camara: 'frontal' }; s.demo.muestraGiro = true; return s; };
  // V-5d · escenas de la maqueta V-5 · 2.
  const conLecturas = (s, hm) => { [['documentos_matricula_frontal', '19:12:10'], ['interiores_kilometraje', '19:14:30'], ['identificacion_chasis_vin', '19:13:20']].forEach((x) => s.capturas.push(cap5(x[0], x[1], { lat: -0.17608, lng: -78.48296, prec: 8, lectura: { estado: 'Leído', campos: JSON.parse(JSON.stringify(LECT5[x[0]])) } }))); s.demo.ahora = T5(hm || '19:16:00'); return s; };
  // V-5g: los extras de la solicitud del 60001 (Aros de aleación y Neblineros) y las secciones respondidas.
  const NEBL5 = { veh_extra: 'Neblineros', veh_marca: 'Hella', veh_modelo: '', veh_cantidad: 2, veh_valor_unitario: 60, extra: 'Neblineros' };
  const AROS5 = () => ({ origen: 'Solicitud', fila: 0, nombre: 'Aros de aleación', marca: 'Enkei', modelo: 'RPF1', cantidad: '4', valor: '250', tiene: 'Sí', motivo: '' });
  const AV1 = () => ({ n: 1, ubicacion: 'Externa', pieza: 'Guardafango delantero derecho', tipo: 'Rayón', gravedad: 'Baja', profundidad: 'Superficial', superficie: '2', preexistente: 'Sí', observacion: 'Rayón de unos 10 cm' });
  const capAros = (s, hm) => { s.capturas.push(cap5('extra_aros_de_aleacio_n', hm || '19:19:10', { lat: -0.17608, lng: -78.48296, prec: 7 })); return s; };
  const seccHechas = (s) => { capAros(s, '19:30:10'); s.demo.extras = [AROS5()]; s.demo.secc = { otros: 'No', averias: 'No' }; s.demo.datos = Object.assign({}, s.demo.datos, { veh_obs_extras: 'Aros originales en buen estado' }); /* V-5h: la observación de la sección (obligatoria con extras) */ return s; }; // las escenas con el recorrido completo
  ESC.salavirtual5extras = () => { const s = capAros(base5({ ahora: '19:20:00' })); s.extras.push(Object.assign({}, NEBL5));
    s.demo.paso = 'extras_extras';
    // ?frecarga=1: la sala recargada; las respuestas guardadas (grillas y __secciones) dan las filas y el ✓, sin estado local.
    if (qp('frecarga') === '1') { s.respuestas.grillas = { veh_extras: [{ fila: 0, veh_lo_tiene: 'Sí', veh_foto: 'extra_aros_de_aleacio_n' }, { fila: 1, veh_lo_tiene: 'No', veh_motivo: 'Lo retiré' }] }; s.respuestas.__secciones = { extras_extras: { otros: 'No', ok: true } }; s.respuestas.veh_obs_extras = { valor: 'Aros originales en buen estado', org: 'Videollamada' }; return s; }
    s.demo.extras = [AROS5(), { origen: 'Solicitud', fila: 1, nombre: 'Neblineros', marca: 'Hella', modelo: '', cantidad: '2', valor: '60', tiene: 'No', motivo: 'Lo retiré' }]; s.demo.secc = { otros: 'No' }; s.demo.datos = { veh_obs_extras: 'Aros originales en buen estado' }; /* V-5h */ return s; };
  ESC.salavirtual5averias = () => { const s = base5({ ahora: '19:21:00' }); s.capturas.push(cap5('averia_1', '19:20:30', { lat: -0.17608, lng: -78.48296, prec: 7 }));
    s.demo.paso = 'danos_danos'; s.demo.averias = [AV1()]; s.demo.secc = { averias: 'Sí' }; s.demo.datos = { veh_obs_averias: 'Rayón leve, preexistente' }; /* V-5h */ return s; };
  ESC.salavirtual5datos = () => { const s = conLecturas(base5()); s.demo.tab = 'datos'; s.demo.datos = { veh_relacion_asegurado: 'Asegurado' }; return s; };
  const firmada = (s, hm) => { s.capturas.push(cap5('firma_atiende', hm, { id: 'cap-firma-60001', demoFirma: true, ancho: 800, alto: 300, orientacion: 'horizontal' })); s.demo.firma = { estado: 'recibida', id: 'cap-firma-60001', evidencia: 'cap-firma-60001', nombre: 'David Mena', hora: T5(hm) }; s.bitacora.push(bit(hm.slice(0, 5), 'Firma del cliente', 'David Mena', 'David Mena Pavón')); return s; };
  ESC.salavirtual5firma = () => { const s = firmada(conLecturas(base5(), '19:42:00'), '19:41:00'); s.demo.tab = 'datos'; s.demo.datos = { veh_relacion_asegurado: 'Asegurado' }; s.demo.verFirma = true; return s; };
  // salavirtual5cierre: todos los obligatorios con foto, los datos leídos y la firma (sin ella con ?ffirma=0); falta «Conductor habitual».
  ESC.salavirtual5cierre = () => { const s = conLecturas(base5(), '19:43:00'), hechos = s.capturas.map((c) => c.paso); s.pasos.filter((q) => q.req.V && !SECC5[q.id] && hechos.indexOf(q.id) < 0).forEach((q, i) => s.capturas.push(cap5(q.id, '19:' + String(15 + Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '40' : '05'), { lat: -0.17608, lng: -78.48296, prec: 8 })));
    seccHechas(s); if (qp('ffirma') !== '0') firmada(s, '19:41:00'); s.demo.datos = { veh_relacion_asegurado: 'Asegurado', veh_obs_extras: 'Aros originales en buen estado' }; s.demo.criterio = 'Asegurable'; s.demo.abrirCierre = true; s.demo.fotoCierre = 'interiores_kilometraje'; return s; };
  // V-5f · maqueta V-5 · 7.
  const LECT5F = { documentos_matricula_frontal: { veh_placa: { valor: 'GRZ3276', conf: 98, documento: 'matrícula' }, veh_marca: { valor: 'FORD', conf: 95, documento: 'matrícula' }, veh_modelo: { valor: 'FUSION HIBRIDO', conf: 93, documento: 'matrícula' }, veh_anio_modelo: { valor: '2010', conf: 97, documento: 'matrícula' },
      veh_color: { valor: 'NEGRO', conf: 91, documento: 'matrícula' }, veh_uso: { valor: 'PARTICULAR', conf: 88, documento: 'matrícula' } }, interiores_kilometraje: { veh_kilometraje: { valor: '152340', conf: 58, documento: 'tablero' } },
    identificacion_chasis_vin: { veh_vin: { valor: '3FADP0L34AR129870', conf: 88, documento: 'grabado' } } };
  const sinIzq = (s) => { s.capturas = s.capturas.slice(0, 1); s.bitacora = s.bitacora.filter((b) => !/Lateral izquierdo/.test(b.detalle || '')); s.demo.ahora = T5('19:03:10'); return s; };
  // Todas las fotos del recorrido (con las lecturas de lect en los pasos con lector).
  const todas = (s, lect) => { const ya = s.capturas.map((c) => c.paso); s.capturas.forEach((c) => { if (lect[c.paso]) c.lectura = { estado: 'Leído', campos: JSON.parse(JSON.stringify(lect[c.paso])) }; });
    s.pasos.filter((q) => !SECC5[q.id] && ya.indexOf(q.id) < 0).forEach((q, i) => s.capturas.push(cap5(q.id, '19:' + String(4 + Math.floor(i * 1.5)).padStart(2, '0') + ':' + (i % 2 ? '40' : '05'), { lat: -0.17608, lng: -78.48296, prec: 8, lectura: lect[q.id] ? { estado: 'Leído', campos: JSON.parse(JSON.stringify(lect[q.id])) } : null })));
    s.bitacora.push(bit('19:36', 'Foto capturada', 'Documentos · licencia posterior', 'Carlos Mena')); return seccHechas(s); }; // V-5g: con las secciones respondidas
  ESC.salavirtual5sinbordes = () => { const s = sinIzq(base5()); s.demo.orientacion = { fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'exteriores_lateral_izquierdo', giroVideo: 0, camara: 'trasera', marco: { x: 0.12, y: 0.1, w: 0.76, h: 0.8 }, vista: { x: 0, y: 0, w: 1, h: 1 } }; return s; };
  ESC.salavirtual5vertical = () => { const s = base5({ ahora: '19:12:00' }), q = s.pasos.find((x) => x.id === 'documentos_matricula_frontal'); q.orientacion = 'vertical'; s.demo.paso = q.id;
    s.demo.orientacion = { fisica: 'vertical', pide: 'vertical', ok: true, paso: q.id, giroVideo: 0, camara: 'trasera', marco: { x: 0.08, y: 0.3, w: 0.84, h: 0.4 }, vista: { x: 0, y: 0, w: 1, h: 1 } }; return s; };
  ESC.salavirtual5completas = () => { const s = firmada(todas(base5(), LECT5), '19:38:00'); s.demo.ahora = T5('19:39:10'); s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'documentos_licencia_posterior' }); return s; };
  ESC.salavirtual5repetir = () => { const s = base5({ ahora: '19:12:00' }), idP = 'cap-' + RID5 + '-exteriores_parabrisas';
    ['exteriores_posterior', 'exteriores_lateral_derecho', 'exteriores_parabrisas'].forEach((p0, i) => s.capturas.push(cap5(p0, '19:0' + (5 + i) + ':10', { lat: -0.17608, lng: -78.48296, prec: 7, demoMovida: p0 === 'exteriores_parabrisas' })));
    s.bitacora.push(bit('19:10', 'Pidió repetir la foto', 'Parabrisas · Movida', 'Carlos Mena')); s.demo.paso = 'motor_foto'; s.demo.firmar = true; s.demo.porRep = { [idP]: 'Movida' };
    s.demo.reemplazar = { en: 1500, paso: 'exteriores_parabrisas', nombre: 'Parabrisas', captura: { id: idP + '-2', ruta: 'virtual/60001/' + RID5 + '/exteriores_parabrisas-2.jpg', hora: T5('19:12:01'), demoMovida: false } }; return s; };
  ESC.salavirtual5salir = () => { const s = sinIzq(base5()); s.demo.dlg = 'salir'; return s; };
  ESC.salavirtual5cierrecompacto = () => { const s = firmada(todas(base5(), LECT5F), '19:38:00'); s.demo.firma.nombre = 'DAVID MENA'; s.respuestas = {}; s.demo.datos = { veh_conductor_habitual: 'El asegurado', veh_obs_extras: 'Aros originales en buen estado' };
    s.demo.ahora = T5('19:40:00'); s.demo.abrirCierre = true; s.demo.fotoCierre = 'documentos_matricula_frontal'; s.demo.lecturas = LECT5F; return s; };
  // V-5g: el cliente en espera (fotos y secciones completas, sin firma todavía) y el cierre con las tarjetas de extras y averías (?fextras=0: sin extras).
  ESC.salavirtual5espera = () => { const s = todas(base5(), LECT5); s.demo.ahora = T5('19:39:10'); s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'documentos_licencia_posterior' }); return s; };
  ESC.salavirtual5cierreextras = () => { const s = firmada(todas(base5(), LECT5F), '19:38:00'), sinEx = qp('fextras') === '0'; s.demo.firma.nombre = 'DAVID MENA'; s.respuestas = { veh_ciudad_circulacion: { valor: 'Ambato', org: 'Solicitud' } }; s.demo.datos = { veh_conductor_habitual: 'El asegurado', veh_relacion_asegurado: 'Asegurado', veh_obs_extras: 'Neblineros retirados por el cliente', veh_obs_averias: 'Rayón leve, preexistente' }; /* V-5h: las observaciones se llenan en la sección */
    s.capturas.push(cap5('averia_1', '19:33:20', { lat: -0.17608, lng: -78.48296, prec: 7 })); s.demo.averias = [AV1()]; s.demo.secc = { otros: 'No', averias: 'Sí' };
    if (sinEx) { s.extras = []; s.demo.extras = []; s.capturas = s.capturas.filter((c) => c.paso !== 'extra_aros_de_aleacio_n'); } else { s.extras.push(Object.assign({}, NEBL5)); s.demo.extras = [AROS5(), { origen: 'Solicitud', fila: 1, nombre: 'Neblineros', marca: 'Hella', modelo: '', cantidad: '2', valor: '60', tiene: 'No', motivo: 'Lo retiré' }]; }
    s.demo.ahora = T5('19:40:00'); s.demo.abrirCierre = true; s.demo.fotoCierre = 'documentos_matricula_frontal'; s.demo.lecturas = LECT5F; s.demo.criterio = 'Asegurable'; return s; };
  // V-5h · escenas (maqueta de la prueba del 10/12, caso 60021).
  ESC.salavirtual5hsolextras = () => { const s = base5({ ahora: '19:20:00' }); s.extras = []; s.riesgos[0].extras = [{ veh_extra: 'Aros de aleación', extra: 'Aros de aleación', marca: 'Enkei', modelo: 'RPF1', cantidad: 4, valor_unitario: 250, fila: 0 }, { extra: 'Llantas', fila: 1 }]; s.demo.paso = 'extras_extras'; if (qp('fguardar') === '0') s.demo.guardarFalla = true; /* ?fguardar=0: la base no guarda («No se guardó: reintentando») */ return s; };
  ESC.salavirtual5hguardado = () => { const s = capAros(base5({ ahora: '19:22:00' }), '19:18:40'); s.capturas.push(cap5('extra_barras_de_techo_n1', '19:19:30', { lat: -0.17608, lng: -78.48296, prec: 7 }), cap5('averia_1', '19:20:30', { lat: -0.17608, lng: -78.48296, prec: 7 }));
    s.sala.secciones = { [RID5]: { extras: [{ origen: 'Solicitud', fila: 0, n: null, nombre: 'Aros de aleación', tiene: 'Sí', motivo: '', marca: 'Enkei', modelo: 'RPF1', cantidad: '4', valor: '250' }, { origen: 'Agregado', n: 1, fila: null, nombre: 'Barras de techo', tiene: 'Sí', motivo: '', marca: 'Thule', modelo: '', cantidad: '1', valor: '320' }],
      otros: 'Sí', averias: [AV1()], tieneAverias: 'Sí', obs: { veh_obs_extras: 'Barras de techo nuevas', veh_obs_averias: 'Rayón leve' }, guardado: T5('19:21:10'), por: 'Carlos Mena' } };
    s.demo.paso = 'extras_extras'; return s; };
  ESC.salavirtual5hobs = () => { const s = firmada(todas(base5(), LECT5), '19:38:00'); s.demo.ahora = T5('19:39:10'); s.demo.paso = 'extras_extras'; s.demo.datos = qp('fobs') === '1' ? { veh_obs_extras: 'Aros originales en buen estado' } : {}; return s; };
  ESC.salavirtual5hespera = () => { const s = todas(base5(), LECT5); s.capturas = s.capturas.filter((c) => c.paso !== 'documentos_licencia_posterior' && c.paso !== 'extra_aros_de_aleacio_n'); delete s.demo.extras; delete s.demo.secc; delete s.demo.datos;
    s.demo.ahora = T5('19:36:00'); s.demo.paso = 'documentos_licencia_posterior'; s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'documentos_licencia_posterior' }); return s; };
  // V-5i · «Siguiente paso»: Extras con Aros de aleación (Sí, con foto) y Llantas (No, sin motivo), la observación llena y «¿Tiene otros extras?» sin responder.
  // ?fultima=1: todas las fotos y Averías respondida (No): Extras es lo último pendiente y, al completarla, sale «Pasar al cierre».
  ESC.salavirtual5isiguiente = () => { const ult = qp('fultima') === '1', s = ult ? todas(base5(), LECT5) : capAros(base5({ ahora: '19:22:00' })); s.extras.push({ veh_extra: 'Llantas', extra: 'Llantas' });
    s.demo.paso = 'extras_extras'; s.demo.extras = [AROS5(), { origen: 'Solicitud', fila: 1, nombre: 'Llantas', marca: '', modelo: '', cantidad: '', valor: '', tiene: 'No', motivo: '' }];
    s.demo.secc = ult ? { averias: 'No' } : {}; s.demo.datos = { veh_obs_extras: 'Aros originales en buen estado' }; if (ult) { s.demo.ahora = T5('19:39:10'); s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'documentos_licencia_posterior' }); } return s; };
  // V-5j · varios bienes con su propio formulario, y Equipo y maquinaria (los formularios de la escena en d.formularios; con la conexión, p.formulario(nombre, version)).
  const BIEN = (c) => JSON.parse(JSON.stringify(config.bien[c]));
  const capR = (rid, paso, hm, o) => Object.assign(cap5(paso, hm, Object.assign({ lat: -0.17608, lng: -78.48296, prec: 8 }, o || {})), { id: 'cap-' + rid + '-' + paso, riesgo: rid, ruta: 'virtual/60001/' + rid + '/' + paso + '.jpg' });
  const FX = (key, label, type, col, o) => Object.assign({ key, label, type, opts: [], campo: { [col]: 'clave' } }, o || {});
  const formMotos = () => ({ nombre: 'Motos', version: 2, secs: [{ id: 'mot', label: 'Moto', fields: [FX('mot_placa', 'Placa', 'Texto', 'V'), FX('mot_marca', 'Marca', 'Texto', 'V'), FX('mot_cilindraje', 'Cilindraje', 'Número', 'V', { campo: { V: 'opcional' } }), FX('mot_casco', 'Casco certificado', 'Sí/No', 'V')] }] });
  const formEquipo = () => { const SG = W.SiriusGrilla, GA = W.SIRIUS_GRILLAS_AVERIAS, imp = SG && SG.DEF_SOLICITUD && SG.DEF_SOLICITUD.em_implementos ? JSON.parse(JSON.stringify(SG.DEF_SOLICITUD.em_implementos)) : null, av = GA && GA.em_averias ? JSON.parse(JSON.stringify(GA.em_averias)) : null;
    // Sin campos marcados para V (como el de la base): la sala usa los de P, como la app del inspector.
    return { nombre: 'Equipo y maquinaria', version: 3, secs: [{ id: 'eq', label: 'Equipo', fields: [FX('em_marca', 'Marca', 'Texto', 'P'), FX('em_modelo', 'Modelo', 'Texto', 'P'), FX('em_serie', 'Número de serie', 'Texto', 'P'), FX('em_anio', 'Año', 'Número', 'P', { campo: { P: 'opcional' } }), FX('em_horometro', 'Horómetro (horas)', 'Número', 'P', { campo: { P: 'opcional' }, fmt: 'miles' })] },
      { id: 'imp', label: 'Implementos', fields: imp ? [Object.assign({ type: 'Grilla' }, imp)] : [] },
      { id: 'av', label: 'Averías', fields: (av ? [Object.assign({ type: 'Grilla' }, av, { key: av.key || 'em_averias' })] : []).concat([FX('em_obs_averias', 'Observaciones sobre Averías', 'Texto', 'P', { campo: { P: 'opcional' }, vis: { k: 'em_averias', op: 'conFilas' } })]) }] }; };
  const pasosEq = () => [P5('eq_frontal', 'Frontal', 'Exteriores', 1, 'horizontal', M('libre'), 'Párate frente al equipo, a unos 5 pasos, con el equipo completo.'), P5('eq_lateral_izquierdo', 'Lateral izquierdo', 'Exteriores', 1, 'horizontal', M('libre'), 'Ponte del lado izquierdo, con el equipo completo.'),
    P5('eq_posterior', 'Posterior', 'Exteriores', 1, 'horizontal', M('libre'), 'Párate detrás del equipo, con el equipo completo.'), P5('eq_lateral_derecho', 'Lateral derecho', 'Exteriores', 1, 'horizontal', M('libre'), 'Ponte del lado derecho, con el equipo completo.'),
    P5('eq_placa_serie', 'Placa de serie', 'Identificación', 1, 'horizontal', M('franja'), 'Enfoca la placa con el número de serie hasta que se lea.'), P5('eq_horometro', 'Horómetro', 'Identificación', 1, 'horizontal', M('tablero'), 'Enfoca el horómetro hasta que se lean los números.'),
    P5('eq_cabina', 'Cabina', 'Interiores', 0, 'horizontal', M('libre'), 'Toma la cabina completa desde la puerta.')].concat(secReq('averias') === null ? [] : [P5('danos_danos', 'Daños', 'Daños', secReq('averias'), 'horizontal', M('libre'), 'Acércate a cada golpe o rayón.')]);
  const pasosMoto = () => [P5('motos_frontal', 'Frontal', 'Exteriores', 1, 'horizontal', M('libre')), P5('motos_lateral_izquierdo', 'Lateral izquierdo', 'Exteriores', 1, 'horizontal', M('libre')), P5('motos_posterior', 'Posterior', 'Exteriores', 1, 'horizontal', M('libre')),
    P5('motos_lateral_derecho', 'Lateral derecho', 'Exteriores', 1, 'horizontal', M('libre')), P5('motos_tablero', 'Tablero', 'Interiores', 1, 'horizontal', M('tablero')), P5('documentos_matricula_frontal', 'Matrícula frontal', 'Documentos', 1, 'horizontal', M('documento'))];
  const MOTO_ID = '60001-V2', MOTO = () => ({ id: MOTO_ID, ref: 'V2', descripcion: 'Yamaha FZ 2021', placa: 'PBC1234', estado: 'En inspección', tipoId: 'moto', tipoNombre: 'Moto', tipoPendiente: false, tipoSilueta: 'moto', composicion: 'Vehículo', bien: BIEN('Vehículo'),
    formulario: { nombre: 'Motos', version: 2 }, solicitud: { placa: 'PBC1234', marca: 'YAMAHA', modelo: 'FZ', anio: '2021' } });
  const conMoto = (s) => { const r1 = s.riesgos[0]; Object.assign(r1, { composicion: 'Vehículo', bien: BIEN('Vehículo'), formulario: { nombre: 'Vehículos livianos', version: 6 } }); const m = MOTO(); s.riesgos.push(m);
    s.pasosPorRiesgo[RID5].formulario = r1.formulario; s.pasosPorRiesgo[MOTO_ID] = { ref: 'V2', tipo: 'moto', pasos: pasosMoto(), formulario: m.formulario }; s.formularios = { 'Vehículos livianos': formulario5(), 'Motos': formMotos() }; s.caso.asegurado = 'DAVID MENA PAVÓN'; return s; };
  ESC.salavirtual5jequipo = () => { const s = base5({ ahora: '19:08:00' }), r = s.riesgos[0], pasos = pasosEq(), fr = { nombre: 'Equipo y maquinaria', version: 3 };
    Object.assign(r, { ref: 'E1', descripcion: 'Retroexcavadora CAT 416F 2018', placa: 'EQ-0042', tipoId: 'retroexcavadora', tipoNombre: 'Retroexcavadora', tipoPendiente: false, tipoSilueta: 'retroexcavadora', grupoTipo: 'Maquinaria', composicion: 'Equipo móvil', bien: BIEN('Equipo móvil'), formulario: fr,
      solicitud: { marca: 'CATERPILLAR', modelo: '416F', serie: 'CAT0416FJ2BX00431', anio: '2018' } });
    s.caso.ramo = 'Equipo y maquinaria'; s.plantilla = Object.assign({}, fr); s.pasos = pasos; s.pasosPorRiesgo = { [RID5]: { ref: 'E1', tipo: 'retroexcavadora', pasos, formulario: fr } }; s.formularios = { 'Equipo y maquinaria': formEquipo() }; s.extras = []; s.respuestas = {};
    s.capturas = [cap5('eq_frontal', '19:01:10', { lat: -0.17608, lng: -78.48296, prec: 8 }), cap5('eq_lateral_izquierdo', '19:02:05', { lat: -0.17608, lng: -78.48296, prec: 8 })]; s.bitacora = s.bitacora.filter((b) => !/Foto capturada/.test(b.accion));
    s.demo.orientacion = { fisica: 'horizontal', pide: 'horizontal', ok: true, paso: 'eq_posterior' }; if (qp('fpaso') === 'danos') s.demo.paso = 'danos_danos';
    if (qp('fcierre') === '1') { pasos.filter((q) => !SECC5[q.id] && ['eq_frontal', 'eq_lateral_izquierdo'].indexOf(q.id) < 0).forEach((q, i) => s.capturas.push(cap5(q.id, '19:0' + (3 + i) + ':10', { lat: -0.17608, lng: -78.48296, prec: 8 }))); s.demo.secc = { averias: 'No' }; s.demo.abrirCierre = true; s.demo.ahora = T5('19:20:00'); }
    return s; };
  ESC.salavirtual5jmixta = () => { const s = conMoto(base5({ ahora: '19:12:00' })); s.capturas.push(capR(MOTO_ID, 'motos_frontal', '19:09:10')); s.demo.paso = 'exteriores_posterior';
    if (qp('fcierre') === '1') { s.pasos.filter((q) => !SECC5[q.id]).forEach((q, i) => { if (!s.capturas.some((c) => c.paso === q.id && c.riesgo === RID5)) s.capturas.push(cap5(q.id, '19:' + String(13 + Math.floor(i / 3)).padStart(2, '0') + ':' + String(10 + (i % 3) * 15), { lat: -0.17608, lng: -78.48296, prec: 8 })); });
      seccHechas(s); pasosMoto().forEach((q, i) => { if (!s.capturas.some((c) => c.paso === q.id && c.riesgo === MOTO_ID)) s.capturas.push(capR(MOTO_ID, q.id, '19:3' + i + ':20')); }); s.demo.abrirCierre = true; s.demo.ahora = T5('19:40:00');
      s.demo.datos = Object.assign({}, s.demo.datos, { veh_relacion_asegurado: 'Asegurado' }); }
    return s; };
  ESC.salavirtual5jcambio = () => { const s = conMoto(firmada(todas(base5(), LECT5), '19:36:30')); s.capturas = s.capturas.filter((c) => c.paso !== 'documentos_licencia_posterior'); s.demo.paso = 'documentos_licencia_posterior'; s.demo.ahora = T5('19:37:00');
    s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'documentos_licencia_posterior' }); return s; };
  ESC.salavirtual5lecturaerror = () => { const s = base5({ ahora: '19:13:00' }); s.capturas.push(cap5('documentos_matricula_frontal', '19:12:10', { lat: -0.17608, lng: -78.48296, prec: 8, lectura: { estado: 'Error', error: 'Solo usuarios internos de SIRIUS', intentos: 1 } }));
    s.bitacora.push(bit('19:12', 'Foto capturada', 'Matrícula frontal', 'Carlos Mena')); s.demo.tab = 'datos'; return s; };
  // V-5k · el caso 60035 de la prueba: la sala de base5 con los nombres del caso y las horas corridas (la visita de 18:58–19:43 pasa a 12:35–13:20).
  const C60035 = { cambios: [['60001', '60035'], ['GRZ3276', 'PDC9853'], ['DAVID MENA PAVÓN', 'PATRICIA PANTOJA FLORES'], ['David Mena Pavón', 'Patricia Pantoja Flores'], ['DAVID MENA', 'PATRICIA PANTOJA']], corrimientoMin: (12 * 60 + 35) - (18 * 60 + 58) };
  const aCaso = (C, s0) => { let t = JSON.stringify(s0); C.cambios.forEach((c) => { t = t.split(c[0]).join(c[1]); }); const s = JSON.parse(t); /* V-5m: para cualquier caso (C { cambios, corrimientoMin }) */
    const mover = (v) => { const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(:\d{2})?$/.exec(v); if (!m) return v; const n = +m[2] * 60 + +m[3] + C.corrimientoMin; return m[1] + 'T' + String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0') + (m[4] || ''); };
    const rec = (o) => Object.keys(o).forEach((k) => { const v = o[k]; if (typeof v === 'string') o[k] = mover(v); else if (v && typeof v === 'object') rec(v); }); rec(s); return s; };
  const a60035 = (s0) => aCaso(C60035, s0);
  // Lo que devuelve virtual_sala con el SQL 186: config.documentosAntes y documentosCliente [{ id, riesgo, paso, hora, ruta, canal }] (los que el inspector aún no revisó).
  const conDocs = (s) => { const t = documentosAntes.sala; s.config = Object.assign({}, s.config, { documentosAntes: { titulo: t.titulo, usar: t.usar, nueva: t.nueva, nota: t.nota } }); return s; };
  const docCli = (rid, paso, hm) => ({ id: 'doc-' + rid + '-' + paso, riesgo: rid, paso, hora: T5(hm), ruta: 'virtual/60035/' + rid + '/cliente/' + paso + '.jpg', canal: 'Página de la virtual' });
  ESC.salavirtual5kdocs = () => { const s = conDocs(a60035(base5({ ahora: '19:08:00' }))), rid = s.riesgos[0].id, q = 'documentos_matricula_frontal';
    s.demo.paso = q; s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: q }); s.documentosCliente = [docCli(rid, q, '11:52'), docCli(rid, 'documentos_licencia_frontal', '11:54')]; return s; };
  ESC.salavirtual5kcierre = () => conDocs(a60035(ESC.salavirtual5cierrecompacto()));
  // V-5m · el caso 60052 de la prueba (la base lenta): la sala de base5 con sus nombres, a la misma hora.
  const C60052 = { cambios: [['60001', '60052'], ['GRZ3276', 'PCQ6052'], ['DAVID MENA PAVÓN', 'JORGE ANDRADE SALAZAR'], ['David Mena Pavón', 'Jorge Andrade Salazar'], ['DAVID MENA', 'JORGE ANDRADE']], corrimientoMin: 0 };
  // En «Foto del motor», con las fotos de antes de «Techo o sunroof» tomadas: las lecturas parciales fallan con el 57014 (1,5 s cada una) y a los 12 s llega la foto del motor.
  ESC.salavirtual5mlenta = () => { const s0 = base5({ ahora: '19:14:00' }), i = s0.pasos.findIndex((q) => q.id === 'interiores_techo');
    s0.pasos.slice(0, i).forEach((q, k) => { if (q.id !== 'motor_foto' && !SECC5[q.id] && !s0.capturas.some((c) => c.paso === q.id)) s0.capturas.push(cap5(q.id, '19:' + String(3 + k).padStart(2, '0') + ':10', { lat: -0.17608, lng: -78.48296, prec: 8 })); });
    const s = aCaso(C60052, s0), rid = s.riesgos[0].id; s.demo.paso = 'motor_foto'; s.demo.orientacion = Object.assign({}, s.demo.orientacion, { paso: 'motor_foto' }); s.demo.lecturaSim = { fallanParciales: 99, ms: 1500 };
    s.demo.simular = [{ en: 12000, m: { t: 'capturada', evidencia: 'cap-' + rid + '-motor_foto', paso: 'motor_foto', riesgo: rid, hora: T5('19:14:10') } }]; return s; };
  // El celular (V28.8) no pudo subir la foto tras sus reintentos: { t: 'error', mensaje: config.baseLenta, lenta: true } a los 1,5 s.
  // V-5n · el cierre del 60052: la licencia frontal leída con lectura.porCampo (las claves del formulario; en campos, las del lector) y la foto del motor con la ubicación del cliente.
  const PORCAMPO_LIC = { veh_nombre_conductor: { valor: 'MENA PAVON DAVID ALEJANDRO', leido: 'MENA PAVON DAVID ALEJANDRO', conf: 96, dato: 'titular' }, veh_cedula_conductor: { valor: '1721996351', leido: '1721996351', conf: 98, dato: 'identificacion' },
    veh_tipo_licencia: { valor: 'B', leido: 'B', conf: 94, dato: 'categoria' }, veh_caducidad_licencia: { valor: '2026-12-27', leido: '27/12/2026', conf: 92, dato: 'vigencia' } };
  const CONDUCTOR5N = () => ({ id: 'con', label: 'Conductor', fields: [CV5('veh_conductor_habitual', 'Conductor habitual', 'Opción única', { opts: ['El asegurado', 'Otra persona'] }), CV5('veh_nombre_conductor', 'Nombre del conductor', 'Texto'), CV5('veh_cedula_conductor', 'Cédula del conductor', 'Texto'),
    CV5('veh_tipo_licencia', 'Tipo de licencia', 'Catálogo', { opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] }), CV5('veh_caducidad_licencia', 'Caducidad de la licencia', 'Fecha')] });
  ESC.salavirtual5ncierre = () => { const s0 = firmada(todas(base5(), LECT5F), '19:38:00'); s0.demo.firma.nombre = 'DAVID MENA'; s0.respuestas = {}; s0.demo.datos = { veh_conductor_habitual: 'Otra persona', veh_obs_extras: 'Aros originales en buen estado' };
    s0.formulario.secs = s0.formulario.secs.map((sc) => (sc.id === 'con' ? CONDUCTOR5N() : sc)); // el formulario con las claves del SQL 189
    s0.capturas.forEach((c) => { if (c.paso === 'motor_foto') Object.assign(c, { lat: -0.2105, lng: -78.4896, prec: 6 }); else { delete c.lat; delete c.lng; delete c.prec; }
      if (c.paso === 'documentos_licencia_frontal') c.lectura = { estado: 'Leído', documento: 'licencia', campos: { titular: { valor: 'MENA PAVON DAVID ALEJANDRO', conf: 96 }, identificacion: { valor: '1721996351', conf: 98 }, categoria: { valor: 'B', conf: 94 }, vigencia: { valor: '27/12/2026', conf: 92 } }, porCampo: JSON.parse(JSON.stringify(PORCAMPO_LIC)) }; });
    const s = aCaso(C60052, s0); s.demo.ahora = T5('19:40:00'); s.demo.abrirCierre = true; s.demo.fotoCierre = 'documentos_licencia_frontal'; s.demo.lecturas = LECT5F; s.demo.criterio = 'Asegurable';
    s.demo.direccionDe = { texto: 'Av. 10 de Agosto N24-12 y Colón, Quito', canton: 'Quito', provincia: 'Pichincha', ciudad: '1701', ms: 900 }; return s; };
  // V-5o · el caso 60055 de la prueba: en «Licencia posterior»; al abrir, «Leer» de la licencia frontal (la base guarda: 'ok') y de la matrícula posterior (la base responde 'pendiente').
  const C60055 = { cambios: [['60001', '60055'], ['GRZ3276', 'PDF6055'], ['DAVID MENA PAVÓN', 'MARÍA ELENA ROMERO VACA'], ['David Mena Pavón', 'María Elena Romero Vaca'], ['DAVID MENA', 'MARÍA ROMERO']], corrimientoMin: 0 };
  ESC.salavirtual5olectura = () => { const s0 = todas(base5(), {}), q = 'documentos_licencia_posterior'; s0.capturas = s0.capturas.filter((c) => c.paso !== q); s0.bitacora = s0.bitacora.filter((b) => !/licencia posterior/i.test(b.detalle || ''));
    const s = aCaso(C60055, s0); Object.assign(s.demo, { ahora: T5('19:37:00'), paso: q, tab: 'datos', orientacion: Object.assign({}, s.demo.orientacion, { paso: q }),
      lecturas: Object.assign({}, s.demo.lecturas, { documentos_licencia_frontal: JSON.parse(JSON.stringify(PORCAMPO_LIC)), documentos_matricula_posterior: { veh_motor: { valor: 'G4FC9B123456', conf: 90, documento: 'matrícula' } } }),
      respuestaLectura: { documentos_licencia_frontal: 'ok', documentos_matricula_posterior: 'pendiente' }, leerAlAbrir: ['documentos_licencia_frontal', 'documentos_matricula_posterior'] }); return s; };
  ESC.salavirtual5mclienteerror = () => { const s = aCaso(C60052, base5({ ahora: '19:10:20' })); s.demo.simular = [{ en: 1500, m: { t: 'error', mensaje: config.baseLenta, lenta: true } }]; return s; };
  // V-5c · virtual_tipo simulado: guarda el tipo del vehículo y devuelve { ok, riesgos, pasosPorRiesgo, pasos } con los pasos que aplican a ese tipo.
  function tipo(sv, rid, t) { const SL = W.SIRIUS_SILUETAS || {}, c = (SL.carrocerias || []).find((x) => x.id === t); if (!c) return { ok: false, mensaje: 'Ese tipo de vehículo no está en el catálogo.' };
    const cl = (x) => JSON.parse(JSON.stringify(x || null)), riesgos = cl(sv.riesgos || []).map((r) => (r.id === rid ? Object.assign(r, { tipoId: t, tipoNombre: c.nombre, tipoPendiente: false }) : r)), ppr = cl(sv.pasosPorRiesgo) || {}, r = riesgos.find((x) => x.id === rid) || {};
    ppr[rid] = { ref: r.ref || '', tipo: t, pasos: pasosV5(t) }; return { ok: true, riesgos, pasosPorRiesgo: ppr, pasos: riesgos.length === 1 ? ppr[rid].pasos : cl(sv.pasos) }; }
  function sala(escena) { const f = ESC[escena]; if (!f) return null; return f(JSON.parse(JSON.stringify(base()))); }
  // El caso del ejemplo, para abrir su ficha al cerrar la inspección (solo sin la conexión).
  const casoDemo = (n) => ({ id: n || '50124', orden: 'EMI-2026-150124', ramo: 'Vehículos', broker: 'Andes Brokers', asegurado: 'María José Andrade', ident: '1717283940', placa: 'PCX4512', bien: 'Toyota RAV4 2022 · PCX-4512', fecha: '2026-12-08', sucursal: 'Quito', backoffice: 'Daniela Ruiz', estado: 'Informe por completar', responsable: 'Carlos Mena', comercial: 'Santiago Ortiz' });
  W.SIRIUS_VIRTUAL = { version: '1.0', config, topeVideo, documentosAntes /* V-5k */, sala, tipo, escenas: Object.keys(ESC), casoDemo };
})();
// V-3 · Entradas a la sala con la conexión simulada: el caso 50124 (María José Andrade, Toyota RAV4 2022 · PCX4512) con su visita «Virtual guiada» del 09/12 a las 10:00
// (Carlos Mena) y, para la Agenda y el Inicio del inspector, dos visitas presenciales del mismo día (50131 a las 08:30 y 50132 a las 11:30).
//   coordvirtualespera (09:35, enlace Enviado → «La sala abre a las 09:50»), coordvirtualabierta (09:55, enlace Abierto, botón activo), coordvirtualcerrada (10:45, sala Cerrada,
//   enlace Completado, cronología «Inspección virtual: …»), coordvirtualobservador (09:55, Andrea Salazar, Coordinador: «Entrar como observador»), agendavirtual (09:55, Agenda de
//   Carlos Mena, vista Semana) e iniciovirtual (09:55, Inicio de Carlos Mena con «Mis visitas de hoy»).
(function () {
  const W = window, V = W.SIRIUS_VIRTUAL, CC = W.SIRIUS_CX_COORD; if (!V || !CC || !CC.cxSim || !CC.cxFases) return;
  const D = '2026-12-09', T = (hm) => D + 'T' + hm, CM = 'Carlos Mena', AS = 'Andrea Salazar';
  const RELOJ = { coordvirtualencurso: '10:10' /* V-5h: la Virtual guiada «En curso» con «Cancelar visita…» */, coordvirtualagendada: '09:35' /* V-5e: el modal «Visita V1 agendada» con «Enlace del cliente» */, coordvirtualespera: '09:35', coordvirtualabierta: '09:55', coordvirtualcerrada: '10:45', coordvirtualobservador: '09:55', agendavirtual: '09:55', iniciovirtual: '09:55' };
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
    if (escena !== 'coordvirtualespera' && escena !== 'coordvirtualagendada') { vir.enlace.estado = 'Abierto'; vir.enlaces.push({ tipo: 'Virtual guiada', estado: 'Abierto', abiertoEn: T('09:52'), url: URL, vence: T('10:30') }); ev.unshift(iv('el cliente abrió el enlace', '09:52', 'María José Andrade')); }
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
    if (escena === 'coordvirtualencurso') { Object.assign(vir, { estado: 'En curso' }); vir.sala = { estado: 'En llamada', consentimiento: { hora: T('10:01'), quien: 'María José Andrade' }, ampliadoHasta: null, cierre: null }; } // V-5h
    const usuario = escena === 'coordvirtualobservador' || escena === 'coordvirtualencurso' ? { nombre: AS, email: 'andrea.salazar@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones'] }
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
