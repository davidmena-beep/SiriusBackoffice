// SIRIUS · conexión real de la prueba de concepto (fase P · P-6a) · reemplaza al archivo mínimo del artifact.
// 21/12/2026 · CX-20 · SQL 250-251 (RG-16a): cada caso trae sla_vence (el SLA de la base en todos los estados), rol_responsable y datos.estadoDesde,
//   que la cabecera y la Bandeja usan con el motor de flujo. La primera consulta de casos pide rol_responsable; si falla, siguen las de antes.
// 19/12/2026 · CX-19 · SQL 241 (RG-13a): window.SIRIUS_NORMAS desde la base (las normas y su amenaza), para la zona sísmica del informe.
// 19/12/2026 · CX-18 · SQL 235 (RG-12a): buscarDireccion por sirius-mapas v2.3 (accion 'buscar', en el servidor) en lugar de Nominatim desde el navegador;
//   acepta { cerca, max } (el centro del mapa y el tope) y cada resultado trae tipo y puntaje.
// 18/12/2026 · CX-17 · SQL 228-229 (bitácora de voz): cada evidencia de tipo «audio» trae voz (meta.voz: n, sección, paso, fila, segundos, quién habla, consentimiento)
//   e ia (meta.ia: transcripción, resumen y propuestas de IA-08); sección y fila salen también de meta.voz.
// 17/12/2026 · CX-16 · SQL 223-224 (RG-6a): el catálogo de ramos publicado (SIRIUS_CATALOGOS.ramos) vuelve a SIRIUS_EJEMPLO.ramos al cargar y al publicar,
//   y SIRIUS_CATALOGOS.coberturaRamos a SIRIUS_EJEMPLO.coberturaRamos.
// 15/12/2026 · CX-15 · SQL 219 (RG-4m): cada riesgo trae sumas { ramo: valor } (riesgos.datos.sumas) y el caso, ramosDetalle { ramo: texto } (casos.datos.ramosDetalle).
// 14/12/2026 · CX-14 · SQL 216 (app V8.6): evidencias[caso][] con gpsFuente (de meta): «GPS al tomar la foto», «Última posición (N s)» o «Posición cercana (N s)».
// 15/12/2026 · CX-13 · SQL 208 (RG-4): window.SIRIUS_PREDIO_REGLAS, SIRIUS_MAPAS_BASE y SIRIUS_CUMULOS desde la base (el mapa del predio del Back-office: nivel, validaciones, quién corrige y la sección de las huellas);
//   evidencias[caso][] con seccion, fila, filaNombre y etiqueta (de meta: las fotos de una ubicación que manda la app V8), y rumbo y rumboPrec (V8.4: hacia dónde miraba la foto).
// 13/12/2026 · CX-11 · SQL 201 (RG-3a): window.SIRIUS_MODELOS_CALIFICACION con los modelos de calificación vigentes de la base (sin archivo de datos propio).
// 11/12/2026 · CX-10 · SQL 188 (Disk IO Budget): recarga por caso. Con la huella y bo_casos_cambiados se piden solo los casos que cambiaron (con su cronología,
//   fotos, controles, informes y calificaciones) y solo las listas cuya tabla cambió (usuarios, agencias, honorarios/liquidaciones/facturas, garantías,
//   notificaciones y la red); lo demás se reutiliza. Las acciones y el fin de una lectura usan la misma recarga por caso. La completa: al entrar, cada
//   SIRIUS_RENDIMIENTO.completaMin (10) y cuando la base la pide. Intervalo de la huella: SIRIUS_RENDIMIENTO.huellaSeg (5). Sin el SQL 188, como antes.
// 10/12/2026 · SQL 181: al cargar los casos (como máximo una vez por minuto) llama virtual_vencidas(): las virtuales guiadas con la sala ya cerrada y sin realizar pasan a «Cerrada sin inspección» y su caso vuelve a Coordinación.
// 10/12/2026 · SQL 180: al agendar, la base devuelve el enlace del cliente (enlaceTipo y enlaceToken) y la conexión arma su dirección en «enlace», para el modal «Visita V… agendada».
// 10/12/2026 · SQL 179: un vehículo con enlace de autoinspección vigente queda «Agendado» (antes «Enlace enviado»); el autoagendamiento sigue «Enlace enviado».
// 10/12/2026 · CO-4: casos[].modalidadSolicitud (casos.datos.modalidadSugerida, la que se eligió al crear la solicitud) y riesgos[].recMod sin «Presencial» por defecto:
//   la modalidad de la solicitud del riesgo, si no la del caso, si no vacía (Coordinación pide elegirla).
// 09/12/2026 · V-3c: CX.rpc, CX.firmar y CX.funcion para todos los roles con sesión (el Inspector abría la Sala virtual sin la base).
// 09/12/2026 · N-b2 (SQL 172 · app V7g): visitasBase[].devolucion (respaldo de la visita devuelta por el inspector: «No llegaré» o «El cliente no se presentó»), con la forma de la etapa N-b; la lectura de casos pide visitas.devolucion y, sin la columna, sigue con la lectura anterior.
// 09/12/2026 · V-3 (Fase V · SQL 168-169): visitasBase[] con id (uuid de la visita, para abrir la Sala virtual con ?sala=) y sala (estado, consentimiento, ampliadoHasta, cierre);
//   el enlace «Virtual guiada» con la URL del cliente de SIRIUS_VIRTUAL.urlCliente; SIRIUS_VIRTUAL publicado → window.SIRIUS_VIRTUAL_CFG. Sin el SQL 168, la consulta de antes.
// 08/12/2026 · CX-9: el vehículo de cada control usa la referencia del caso («50119-V1»), como evidencias, informes y calificaciones. Con el id interno (CX-8),
//   en un caso con varios vehículos ningún control coincidía con el vehículo elegido y el paso «Controles» no aparecía (caso 50119).
// 06/12/2026 · CX-8: cada control trae su vehículo (riesgo: id del riesgo; '' = del caso) desde controles.riesgo_id (SQL 156) o, si no está, desde su evidencia.
// 06/12/2026 · CX-7: formularioValidar(version, anterior?, formulario?) → la revisión de la base (SQL 151) para el botón Publicar de Formularios (ENVÍO FM-6).
// 05/12/2026 · CX-6: eventos[caso][i].enlace = { url, tipo, estado ('Vigente'|'Abierto'|…|'Reemplazado'|'Vencido'|'Completado'), vigente, vence, canales, visita, reenvio, original }
//   en «Envió el enlace al cliente», «Reenvió el enlace al cliente» y otros eventos de enlace (para copiar el enlace desde el historial).
// 02/12/2026 · CX-3 (DEC-337): si la base se pasa del tiempo al guardar, el mensaje lo dice claro (antes, el JSON del error 57014).
// 02/12/2026 · CX-2 (DEC-336): acciones más rápidas. Después de cada acción, la conexión relee TODO (casos, evidencias con sus firmas,
// controles, informes, calificaciones) antes de devolver el resultado: con muchos casos de prueba eso tarda varios segundos. Ahora:
// · una sola relectura a la vez (si ya hay una en curso, se usa esa; antes la de cada 20 s y la de la acción podían correr juntas);
// · salvo al crear un caso (la pantalla abre el caso nuevo), la acción responde a lo sumo 1,2 s después y la relectura sigue sola y avisa;
// · tiempos en la consola: «[SIRIUS] crearCaso: base N ms · relectura M ms» y SIRIUS_CONEXION.tiempos() con el detalle de cada consulta.
// 02/12/2026 · CX-1 (DEC-332): cada control trae su foto. La base guarda la evidencia del control (controles.evidencia_id: las lecturas, los
// controles de foto, el VIN de la foto frente a la matrícula…), pero la conexión no la pedía y el visor decía «Este control no tiene foto».
// Ahora se pide evidencia_id y el control lleva evidencia { id, paso, url, canal, tipo } de las evidencias del caso.
// Con una sesión iniciada en index.html, el back-office trabaja con la base de datos (Supabase); sin sesión, en modo demostración.
// Usa la API REST de Supabase directamente (sin bibliotecas) y respeta el contrato SIRIUS_CONEXION del artifact (Etapa P-6a).
// 11/11/2026 · Observación 9 (la v5 publicada volvía a la v4): lo publicado desde Administración (origen «Administración») manda siempre sobre el
// archivo de datos; SIRIUS_FORMULARIOS (Formularios) y SIRIUS_CATALOGOS (catálogos de SIRIUS_EJEMPLO) se aplican al leer la base y al publicar;
// SIRIUS_CONTROLES se vigila como las demás claves. Evento «sirius-configuracion» { clave } cada vez que cambia la configuración aplicada.
// 11/11/2026 · C2-16: cada evidencia trae id, estado, motivo y observación (SQL 22) para confirmar o excluir fotos desde el back-office.
// 11/11/2026 · DEC-198: cada control trae vistoEn y vistoPor (SQL 24); la acción «verControles» { caso, comentario } los marca como vistos.
// 12/11/2026 · P-6e-3: casos[].visitasBase = [{ n, modalidad, estado, inicio, fin, agendadoEn, origen, inspector, enlace: { tipo, estado, vence, url }, enlaces }] (todas las visitas de la base).
// 12/11/2026 · P-6e-2: informes[].responsable { tipo, agencia, usuario, regla, asignadoEn } (SQL 32); evidencias con tipoArchivo (foto, video, documento) y canal «Autoinspección».
// 12/11/2026 · P-6e: cada caso trae formularios[], carrocerias[], anios[] y sumaAsegurada (de sus riesgos) para elegir la plantilla y aplicar los criterios.
// 12/11/2026 · C2-21: casos con registrado (fecha de creación en la base) y visita { estado, inicio, fin, agendadoEn, origen, llegada… }; informes con plantillaClave y plantillaVersion (vacía si la app no envió un número, p. ej. «local»).
// 16/11/2026 · P-6g · SQL 53b: los honorarios se leen con liq_honorarios() (con caso, asegurado, línea, sucursal, ramo y placa aunque el usuario no vea los casos); si la base no la tiene, se leen de la tabla.
// 19/11/2026 · SQL 65: visitas.riesgos_en_curso: en Riesgos, un vehículo con fotos de autoinspección queda «En curso».
// 19/11/2026 · SQL 64: subirImagenCorreo(archivo, nombre) → { ok, url } en el almacén público «correo».
// 13/12/2026 · CX-12 · SQL 203: casos[].ramos = casos.datos.ramos (todos los ramos de la solicitud); sin la lista, solo casos[].ramo como antes.
// 19/11/2026 · SQL 62: CX.usuarios trae sucursal, modalidades, ramos, recibeOfertas y jornada (todos los campos de la ficha única).
// 19/11/2026 · N-1c · SQL 61: SIRIUS_CONEXION.avisos[] = { id, caso, regla, titulo, texto, fecha, leido, rol } (canal App del usuario actual); acciones marcarAvisoLeido { ids } y marcarAvisosLeidos {}.
// 19/11/2026 · N-2d: contextoNotificacion(caso, plantilla) y notificacionContexto(id) para la vista previa y «Ver correo»; salir() conserva ?caso.
// 19/11/2026 · Configuración publicada escrita dentro del objeto de cada archivo de datos (las funciones de ayuda del archivo ven lo publicado).
// 18/11/2026 · N-2c: SIRIUS_CONEXION.configuracion = { clave: { version, fecha, por, datos } } (versión vigente de cada configuración).
// 18/11/2026 · N-2c: SIRIUS_CONEXION.usuario.correo (igual a email), para «Enviar prueba a mi correo».
// 18/11/2026 · N-1 · SQL 58: la bitácora de notificaciones trae la cola real (asunto, rol, aprobación, intentos; estados Pendiente, Por aprobar, Enviado, Fallido, Rechazado) y «Enviar ahora» llama a la función sirius-notificar.
// 18/11/2026 · U-1: al crear, reinvitar o cambiar el correo de un invitado, la invitación sale por correo con la función sirius-invitar (el mensaje dice si salió; si no, se copia el enlace como antes).
// 17/11/2026 · P-6g-2 · SQL 55: SIRIUS_CONEXION.garantias[] y .notificacionesEnvio[] con el contrato de SiriusGarantiasBase (sin el SQL 55, quedan sin definir y siguen los datos de demostración).
// 16/11/2026 · P-6g · Corrección: SIRIUS_CONEXION.usuario con agenciaRuc, identificacion y tipo (Liquidaciones reconoce al proveedor: Finanzas de agencia o independiente).
// 16/11/2026 · P-6g · SQL 53: SIRIUS_CONEXION.honorarios[], .liquidaciones[] y .facturas[] con el contrato de SiriusLiqProceso (si la base aún no tiene el SQL 53, quedan sin definir y el módulo sigue en demostración).
// 16/11/2026 · DEC-246 (SQL 52): un vehículo enviado desde la app queda «Inspeccionado» aunque su visita siga en curso (visitas.riesgos_enviados).
// 15/11/2026 · P-6f-b · DEC-214 (SQL 51): usuarios[] e inspectores[] con tipoIdentificacion, identificacion y agenciaRuc; agencias[] con ruc, razonSocial y nombreComercial (si la base aún no tiene el SQL 51, se lee como antes).
// 15/11/2026 · R-0 · DEC-245 (SQL 47): riesgos[] con tipoConfirmado, plantilla, tipoAnterior, noInspeccionado y revisarDatos; visitasBase[] con motivoCierre y noInspeccionados; evidencias e informes con su riesgo («50012-V1»).
// 15/11/2026 · Corrección: el estado de cada riesgo sale de sus visitas también con el caso «En curso» (DEC-239).
// 15/11/2026 · Corrección: el riesgo de una visita realizada (Enviada o Terminada) queda «Inspeccionado», no «Por coordinar».
// 15/11/2026 · G-2c8 · DEC-238: casos[].riesgos[].estado (coordinación) y .visita { n, estado, inicio, inspector }; el estado y subestado del caso los calcula la base (SQL 41).
// 15/11/2026 · Corrección: el responsable del caso es siempre texto y sale solo de la base; sin responsable en la base, el prototipo usa la regla del flujo (G-2c5 lo protege si llega un objeto).
// 14/11/2026 · G-2c3/G-2c4: casos[].cancelacion; la búsqueda de direcciones es en todo el Ecuador (la ciudad solo da preferencia).
// 14/11/2026 · G-2c2 · DEC-237: visitasBase[].oferta (ofertas abiertas del Coordinador: inspectores, desde, hasta, minutos, nota, vence); ofertarVisita y anularOferta van por bo_accion (SQL 39).
// 23/11/2026 · SQL 86 · DEC-279: facturas[].enPreparacion, .creada y .devuelta { clave, numero, motivo, por, fecha }; la factura en preparación no tiene clave.
//   Acciones del proveedor por accion(tipo, datos): 'facturaAgregar' { liquidaciones[], honorarios[] }, 'facturaQuitar' { liquidaciones[], honorarios[] },
//   'facturaDescartar' {}, 'facturaConfirmar' { clave } → { ok, mensaje, id, subtotal, elementos | numero }. devolverFactura (Finanzas) regresa a la preparación.
// 23/11/2026 · H-2 · SQL 85: honorariosConfig() → { ok, version, publicada, datos: { conceptos, tarifarios, publicaciones }, puedePublicar, agencias[], independientes[] };
//   honorarioProbar(caso, riesgo, servicio, borrador?) → el cálculo de la base { aplica, lineas[], subtotal, aprobacion, estado, proveedor, motivo, con: 'publicada' | 'borrador' };
//   honorariosImpacto(borrador, desde?) → { ok, cambian, diferencia, enCero, filas[] }; honorariosPublicar(borrador, motivo, desde?) → { ok, mensaje, version, recalculados, cambiaron, totalAntes, totalDespues }.
// 23/11/2026 · P-1d · SQL 84: honorarios[].calificacion por el veredicto del vehículo (estado_riesgo y veredicto de liq_honorarios, DEC-271); liquidaciones[].versiones[].enviada en hora de Ecuador.
// 23/11/2026 · SQL 83 · DEC-275: honorarios[].servicio ('inspeccion' | 'completado'), .concepto y calculo.modelo ('fija' | 'horaHombre' | 'completado')
//   y calculo.lineas (desglose por concepto: { concepto, nombre, cantidad, unidad, unitario, valor, origen, aprobacion, porDefinir }). Estado nuevo «Por definir».
// 22/11/2026 · P-1d: liquidaciones[].periodo ('2026-11'), .creada y .aprobada { por, fecha, version } (la aprobación de la versión vigente, desde el historial).
// 22/11/2026 · P-1f: los riesgos de cada caso se ordenan como la base (creado, descripción) antes de numerarlos («V1», «V2»): sin orden, se podían cruzar.
// 22/11/2026 · P-1c5b: calificaciones[caso][].riesgoId = la referencia del vehículo («50046-V1»), como en evidencias e informes.
// 22/11/2026 · P-1c5b: informes[caso][].decision.hora y .criterio.hora llegan convertidas a la hora de Ecuador (antes, en UTC dentro del objeto).
// 22/11/2026 · P-1c3: casos[].riesgosBase[] trae id (referencia «50047-V1»), estado y riesgo_estado de cada riesgo (también con un solo vehículo, donde
//   casos[].riesgos no existe); casos[].riesgos[] (varios vehículos) trae además riesgo_estado { estado, corta, badge, fase, veredicto }.
// 22/11/2026 · P-1b · SQL 81: evidencias[caso][].disp (dispositivo) y .precision (± m del GPS), desde evidencias.meta (las apps los envían).
//   documentoRegistrar({ caso, riesgo, documento: 'veh-informe' | 'veh-resumen', version, huella }) o { documento: 'liquidacion', liquidacion: <número>, huella } (SQL 84 · 'LQ-001416-v1-…') → { ok, codigo, mostrar ('IV-20196-V1-8F3A21C4'),
//   generadoEn, por, estado, veredicto } (el estado y el veredicto al generar los pone la base); documentoValidar(codigo) → { ok, documento, caso,
//   vehiculo, estado, veredicto, version, huella, generadoEn, por }.
// 22/11/2026 · SQL 80 · DEC-271: riesgos[].riesgo_estado = { estado, corta, badge, fase, veredicto, informe } (reemplaza a riesgo_enviado). Con informe,
//   el estado de cada vehículo sale de la base (Informe por completar … Inspeccionado); sin informe, la regla de coordinación de siempre.
// (histórico) SQL 79: riesgos[].riesgo_enviado (enviado en cualquier visita del caso, con su informe en trabajo): el estado de cada vehículo
//   («Inspeccionado») ya no queda en «Enlace enviado» cuando la visita abierta lo vuelve a incluir. Sin el SQL 79, la consulta de respaldo.
// 21/11/2026 · A · SQL 77: visitas[].avance = { fotos, total (suma de los vehículos), video, ultimo, paso, pasoNombre,
//   vehiculos: [{ ref, fotos, total, enviado, ultimo, paso, pasoNombre }] } — siempre por vehículo, como la app del cliente: lo que ese vehículo
//   ya subió en el caso cuenta una vez por paso (también de una visita anterior), sin el video; total = el que ve el cliente (o la estimación).
// 21/11/2026 · R-5c · SQL 76 · DEC-266: la Red es la única fuente. usuarios[] e inspectores[] ya no traen zonas, cobertura (forma de un solo modo),
//   modalidades, ramos, recibeOfertas ni jornada desde la ficha (usuarios.datos): coberturaFilas, coberturaMixta, jornada, recibeOfertas,
//   capacidadDia, modalidades y ramos salen solo de SIRIUS_CONEXION.red (ponerRedEnUsuarios). Sin fila en la Red, esos campos no vienen.
// 21/11/2026 · R-3b · SQL 75 · DEC-265: SIRIUS_CONEXION.redLugar(datos) → red_lugar (solo lectura, permiso de la Red) → { ok, mensaje? , … }:
//   { vista: 'ciudad', ciudad } → { ciudad, ciudadNombre, sucursal, radio, zonas[{ id, nombre, punto, area, inmediata[], red[], coordinacion[], propios[{ nombre, tipo, inmediata, red }], alerta, alertaTipo }],
//     porConfirmar{ inmediata[], red[], redAmpliada, coordinacion[] }, todaCiudad[{ nombre, tipo, nivel, inmediata, red }], porSucursal[…], resumen{ zonas, inmediata, red, coordinacion,
//     inspectores, zonasSinPropios, zonasSinInspectores }, inmediata[], red[], coordinacion[], alerta, alertaTipo ('error'|'aviso') };
//   { vista: 'sucursales' } → { sucursales[{ sucursal, ciudad, ciudadNombre, porSucursal[], todaCiudad[], porZonas, zonas, inmediata, red, coordinacion, inspectores, alerta, alertaTipo }], todas[{ nombre, tipo }] };
//   { vista: 'probar', lugar: { ciudad | ciudadNombre, punto?, direccion? }, sucursal? } → { lugar (zona calculada), sucursal, inmediata[{ nombre, tipo, nivel }], red[…], redAmpliada, mensaje }.
//   Sale de las mismas funciones del portal: lo que muestra la Red es lo que ofrece el portal.
// 21/11/2026 · G-4c · SQL 74: visitasBase[] con canceladoPor, canceladoEn y avance { fotos, total, ultimo, paso }; enlaces[] con canal, canales y enviadoEn (un registro por canal).
// 20/11/2026 · S-1a · SQL 72: casos[] con prov, canton, dir, correoAps, tipoSolicitud, fechaSolicitud, aseguradoDatos y solicitante (solicitud completa); accion('editarSolicitud', { caso, cambios, motivo }).
// 20/11/2026 · DEC-263 (B): consentimiento de WhatsApp, SMS y correo dado por otorgado en los casos de la base (solo prueba; brecha LOPDP para Citytech).
// 20/11/2026 · R-2 · DEC-262: SIRIUS_CONEXION.red (Red de inspectores, SQL 68) = { listo, puedeGestionar, hoy, inspectores: [{ nombre, tipo, tipoInspector, agencia, estado, cuenta,
//   operacion: { modalidades, ramos, recibeOfertas ('red'|'coord'|'no'), jornada: { dias, desde, hasta }, capacidadDia, fuente, actualizado },
//   cobertura: [{ id, nivel ('todas'|'sucursal'|'ciudad'|'zona'), sucursal, ciudad, zona, desde, hasta, vigente, origen, motivo, creado, creadoPor }],
//   bloqueos: [{ id, desde, hasta, motivo, origen }] }], historial: [{ inspector, accion, detalle, motivo, por, hora }] } (null si la base no tiene el SQL 68)
//   y SIRIUS_CONEXION.redAccion(tipo, datos) → red_accion (asignar, retirar, operacion, bloquear, desbloquear) → { ok, mensaje }.
//   usuarios[] e inspectores[] reciben coberturaFilas (vigentes), coberturaMixta y, desde el perfil, jornada, recibeOfertas, capacidadDia
//   (y modalidades y ramos si tienen). Desde R-5c ya no se arma la cobertura de un solo modo.
// 19/11/2026 · G-3b · DEC-224: visitasBase[].oferta incluye la oferta dirigida que pidió el cliente desde el portal (origen 'Cliente', SQL 46), con porCliente: true.
// 14/11/2026 · G-2c · DEC-222 y DEC-225: visitasBase[].lugar y visitasBase[].fueraCobertura (SQL 38 guarda lo que envía agendarVisita).
// 14/11/2026 · G-2a2 · DEC-222: SIRIUS_CONEXION.buscarDireccion(texto, codCiudad) con OpenStreetMap (Nominatim): espera al teclear, 1 consulta por segundo, memoria de búsquedas y respaldo en el diccionario de prueba.
// 14/11/2026 · G-2b · DEC-223: usuarios[].cobertura e inspectores[].cobertura (datos.cobertura; SQL 37 la guarda con editarUsuario y crearUsuario).
// 14/11/2026 · G-2a · DEC-221: SIRIUS_ZONAS (Ciudades y zonas) se vigila: lo publicado en la base manda sobre datos-zonas.js.
// 14/11/2026 · P-6f-0g · DEC-233: SIRIUS_CONEXION.usuarios (con vinculado e historial de la base) y agencias; crearUsuario, editarUsuario y cambiarEstadoUsuario van por bo_accion (SQL 36d).
// 14/11/2026 · P-6f-0f · DEC-232: riesgos con label (placa), detalle («Marca, Modelo, Año») y nowrap; visitasBase[].riesgos (ids del caso) y direccion (texto). agendarVisita guarda los riesgos (SQL 36c).
// 13/11/2026 · P-6f-0e · DEC-231: SIRIUS_CONEXION.inspectores = [{ nombre, tipo ('Interno' | 'Agencia' | 'Independiente'), agencia, zonas [], estado }] (activos con rol Inspector). agendarVisita valida en la base (SQL 36b).
// 13/11/2026 · P-6f-0b · DEC-217: casos[].visitasBase[].plantilla = { nombre, version } (versión con que empezó la visita; null si no empezó o es anterior al SQL 36).
// 13/11/2026 · P-6f-0: cada caso trae tipoRiesgo según su grupo de ramo (Vehículos o Ramos Generales).
// 13/11/2026 · P-6f-0: SIRIUS_CATALOGOS se aplica en la forma del archivo de datos (listas de texto; noaseg, noinsp y verif con su clave del archivo).
// 13/11/2026 · P-6f-0: los riesgos de cada caso llegan en orden fijo (creación y descripción).
// 13/11/2026 · P-6f-0 · DEC-216: SIRIUS_FACULTADES (Niveles de calificación › Facultad del inspector, con tope en USD) se vigila sin archivo de datos y
// window.SIRIUS_FACULTADES toma la versión vigente de la base (SQL 35); al publicar desde Niveles se aplica en la sesión.
// 12/11/2026 · SIRIUS_CONEXION.calificaciones[caso] = [{ riesgo, nivel, veredicto, cobertura, resultado, observacion, por, rol, hora }] (de la más antigua a la más reciente).
(function () {
  var BASE_JS = ((document.currentScript && document.currentScript.src) || '').replace(/[^\/]*$/, '');   // 25/11/2026 · carpeta de este archivo (para cargar sirius-lectura.js)
  var URLB = 'https://qdciqoxselwmudlycprq.supabase.co', KEY = 'sb_publishable_pUrNhusonmxflSItZlU0fQ_ohRpCrYW';
  var CLAVE = 'sb-qdciqoxselwmudlycprq-auth-token', INGRESO = 'index.html', SONDEO_MS = 20000;
  var sesion = null; try { sesion = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (e) {}
  if (!sesion || !sesion.access_token || /[?&]demo=on/.test(location.search)) { window.SIRIUS_CONEXION = { activo: false }; return; }

  // ---------- Configuración: la versión vigente de la base reemplaza a la del archivo de datos (si no es más antigua) ----------
  var CONFIG = null, ORIGEN = {}, ARCH = {}, MEZCLA = {};   // ORIGEN[clave] = { origen, version, creado } de la versión vigente en la base
  function esObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function mezclar(a, b) { if (!esObj(a) || !esObj(b)) return b === undefined ? a : b; var r = {}; Object.keys(a).forEach(function (k) { r[k] = a[k]; }); Object.keys(b).forEach(function (k) { r[k] = mezclar(a[k], b[k]); }); return r; }
  function num(v) { return String(v || '0').split('.').map(function (x) { return parseInt(x, 10) || 0; }); }
  function masNueva(a, b) { var x = num(a), y = num(b); for (var i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; }
  function deAdministracion(clave) { return !!(ORIGEN[clave] && ORIGEN[clave].origen === 'Administración'); }
  // Regla: lo publicado desde Administración manda siempre; lo cargado desde el prototipo (SQL de configuración) manda salvo que el archivo sea más nuevo.
  function aplicar(clave) { var f = ARCH[clave], d = CONFIG && CONFIG[clave];
    if (d && f && !deAdministracion(clave) && masNueva(f.version, d.version)) { console.warn('[SIRIUS] ' + clave + ': el archivo (v' + f.version + ') es más nuevo que la base (v' + d.version + '); se usa el archivo.'); MEZCLA[clave] = f; return; }
    if (d && f && deAdministracion(clave) && masNueva(f.version, d.version)) console.info('[SIRIUS] ' + clave + ': se usa lo publicado desde Administración (v' + d.version + ') aunque el archivo diga v' + f.version + '.');
    MEZCLA[clave] = d ? (f ? enElArchivo(f, mezclar(f, d)) : d) : f; }
  // 19/11/2026 · Corrección definitiva: lo publicado se escribe DENTRO del objeto del archivo de datos (misma identidad), no en una copia.
  // Los archivos datos-*.js traen funciones de ayuda que leen su propio objeto (por ejemplo N.plantilla = (id) => N.plantillas.find(…)).
  // Con una copia, esas funciones seguían leyendo los datos originales del archivo: la pantalla mostraba la versión vigente en la
  // cabecera, pero el contenido de la versión del archivo (la plantilla publicada «no se guardaba»).
  function enElArchivo(f, r) { if (!esObj(f) || !esObj(r) || f === r) return r;
    Object.keys(r).forEach(function (k) { if (f[k] !== r[k]) { try { f[k] = r[k]; } catch (e) {} } }); return f; }
  function vigilar(clave) { if (Object.getOwnPropertyDescriptor(window, clave)) return;
    Object.defineProperty(window, clave, { configurable: true, enumerable: true, get: function () { return MEZCLA[clave]; }, set: function (v) { ARCH[clave] = v; aplicar(clave); } }); }
  ['SIRIUS_COMPANIA','SIRIUS_CATALOGO_CIIU','SIRIUS_INFORMES_RG','SIRIUS_CATALOGOS_MAESTROS','SIRIUS_FLUJO','SIRIUS_FLUJO_MOTOR','SIRIUS_MONITOR','SIRIUS_SEGUIMIENTO',
   'SIRIUS_EQUIPOS','SIRIUS_SALIDA_RG','SIRIUS_SALIDA_VEH','SIRIUS_DOCUMENTOS_PDF','SIRIUS_INFORME_VEH','SIRIUS_CAMPOS','SIRIUS_USUARIOS','SIRIUS_NOTIFICACIONES','SIRIUS_CONFLICTOS',
   'SIRIUS_INICIO','SIRIUS_AGENDA','SIRIUS_LIQUIDACIONES','SIRIUS_HONORARIOS','SIRIUS_TARIFAS_CUENTAS','SIRIUS_MATRIZ_GARANTIAS','SIRIUS_DATOS_IA','SIRIUS_SILUETAS','SIRIUS_CAPTURA',
   'SIRIUS_AUTOINSPECCION','SIRIUS_PORTAL_CLIENTE','SIRIUS_APP_INSPECTOR','SIRIUS_CONTROLES','SIRIUS_DOCUMENTOS_CLIENTE','SIRIUS_COMPLETADO','SIRIUS_ZONAS'].forEach(vigilar);   // G-2a · DEC-221: zonas de las ciudades (datos-zonas.js)   // P-6e-1: catálogo de documentos del cliente (DEC-203)
  // P-6f-0 · DEC-216: la facultad publicada en Niveles de calificación (SIRIUS_FACULTADES) no tiene archivo de datos propio: se registra sin archivo
  // para que, al leer la base y al publicar, window.SIRIUS_FACULTADES tome lo vigente (si la base no la tiene, queda indefinida y manda el ejemplo).
  vigilar('SIRIUS_FACULTADES'); if (!Object.prototype.hasOwnProperty.call(ARCH, 'SIRIUS_FACULTADES')) ARCH.SIRIUS_FACULTADES = undefined;
  // 13/12/2026 · CX-11 · RG-3a (SQL 201): los modelos de calificación de Ramos Técnicos y Generales (Scoring V3…) viven en la base sin archivo de datos
  // propio: window.SIRIUS_MODELOS_CALIFICACION = { modelos, historial } vigente. Si la base no la tiene, queda indefinida y las pantallas usan los del ejemplo.
  vigilar('SIRIUS_MODELOS_CALIFICACION'); if (!Object.prototype.hasOwnProperty.call(ARCH, 'SIRIUS_MODELOS_CALIFICACION')) ARCH.SIRIUS_MODELOS_CALIFICACION = undefined;
  // 15/12/2026 · CX-13 · RG-4 (SQL 205 a 208): el mapa del predio lee de la base, sin archivo de datos propio, las reglas del predio (niveles, validaciones,
  //   roles que corrigen en el mapa y la sección de las huellas), los mapas base (uso y capa del PDF; las capas con su llave solo las entrega sirius-mapas)
  //   y los cúmulos. Sin ellas en la base quedan indefinidas, como antes.
  // 19/12/2026 · CX-19 · SQL 241 (RG-13a): también las normas (SIRIUS_NORMAS: NEC-SE-DS con su amenaza y su texto), que el informe usa para proponer la zona sísmica.
  ['SIRIUS_PREDIO_REGLAS', 'SIRIUS_MAPAS_BASE', 'SIRIUS_CUMULOS', 'SIRIUS_NORMAS'].forEach(function (k) { vigilar(k); if (!Object.prototype.hasOwnProperty.call(ARCH, k)) ARCH[k] = undefined; });
  // (SIRIUS_EJEMPLO y SIRIUS_MONITOR_EJEMPLO no se reemplazan: son datos de demostración; los casos salen de la base.
  //  Excepción: sus partes que publica Administración —plantillas (SIRIUS_FORMULARIOS) y catálogos (SIRIUS_CATALOGOS)— se aplican abajo.)

  // ---------- Configuración publicada que no vive en un archivo propio ----------
  function clon(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  function evento(clave) { try { window.dispatchEvent(new CustomEvent('sirius-configuracion', { detail: { clave: clave } })); } catch (e) {} }
  // SIRIUS_FORMULARIOS → window.SIRIUS_FORMULARIOS (lo lee Formularios) y SIRIUS_EJEMPLO.plantillas / plantillasVigentes (los leen el informe,
  // las evidencias y la capa de la app del back-office). Cada versión con pasos queda con su estado; los pasos conservan sus atributos del
  // prototipo (sec, guia, doc…) y toman de Formularios nombre, grupo, modalidades, guía, lecturas y fotos; la columna Presencial va en su orden.
  function aplicarFormularios(F) {
    if (!F || !Array.isArray(F.formularios)) return true; window.SIRIUS_FORMULARIOS = F;
    var E = window.SIRIUS_EJEMPLO; if (!E || !E.plantillas || typeof E.plantillaVigente !== 'function') return false;   // aún no cargan los datos: se reintenta
    var nombres = {}, claves = {};
    F.formularios.forEach(function (f) { (f.versions || []).forEach(function (v) {
      if (!Array.isArray(v.steps) || !v.steps.length || v.n == null) return;   // Ramos Generales y versiones sin pasos de foto: no aplica
      var k = f.name + ' v' + v.n, previa = E.plantillas[k] || Object.keys(E.plantillas).filter(function (x) { var t = E.plantillas[x]; return (t.nombre || '') === f.name && Number(t.version) < Number(v.n); })
        .sort(function (a, b) { return Number(E.plantillas[b].version) - Number(E.plantillas[a].version); }).map(function (x) { return E.plantillas[x]; })[0];
      var T = previa ? clon(previa) : { nombre: f.name, campos: {}, secciones: [], pasos: [] }, antes = {}; (T.pasos || []).forEach(function (p) { antes[p.id] = p; });
      var O = Array.isArray(v.ordenP) ? v.ordenP : null, pos = function (id) { var i = O ? O.indexOf(id) : -1; return i < 0 ? 1e6 : i; };
      var pasos = v.steps.map(function (s, i) { var p = Object.assign({}, antes[s.id] || { sec: [], doc: '', pd: false });
        ['id', 'group', 'name', 'req', 'min', 'max', 'rep', 'ex', 'link', 'guide', 'vis', 'ayuda'].forEach(function (a) { if (s[a] !== undefined) p[a] = clon(s[a]); });
        if (Array.isArray(s.feeds)) p.feedsX = s.feeds.slice(); p._i = i; return p; });
      if (O) pasos.sort(function (a, b) { return (pos(a.id) - pos(b.id)) || (a._i - b._i); });
      pasos.forEach(function (p) { delete p._i; });
      Object.assign(T, { nombre: f.name, version: v.n, estado: v.estado || 'Vigente', vigenteDesde: v.vigenteDesde || '', motivo: v.motivo || '', pasos: pasos, origen: 'Administración' });
      if (O) T.ordenPresencial = O.slice(); if (v.retiradaEl) T.retiradaEl = v.retiradaEl;
      E.plantillas[k] = T; nombres[f.name] = true; claves[k] = true; }); });
    // Formularios es la fuente de esas plantillas: una versión del prototipo que no viene en lo publicado deja de estar vigente.
    Object.keys(E.plantillas).forEach(function (k) { var t = E.plantillas[k]; if (nombres[t.nombre] && !claves[k] && t.estado === 'Vigente') t.estado = 'Retirada'; });
    E.plantillasVigentes = E.plantillasVigentes || {};
    Object.keys(nombres).forEach(function (n) { var k = E.plantillaVigente(n); if (k) E.plantillasVigentes[n] = k; else delete E.plantillasVigentes[n]; });
    return true; }
  // SIRIUS_CATALOGOS → SIRIUS_EJEMPLO.catalogos (Catálogos › Sucursales, Coberturas, Piezas, Tipos de daño…).
  // P-6f-0: Catálogos publica cada catálogo como registros ({ nombre, … }) y con el id de su pantalla (noaseg, noinsp, verif); las pantallas leen
  // listas de texto con el nombre del archivo de datos (motivosNoAsegurable, motivosNoInspeccion, verificacion). Se aplica en la forma del archivo:
  // si el catálogo del prototipo es una lista de texto, los registros se convierten a su nombre (así «Sucursal» no muestra «[object Object]»).
  var ALIAS_CAT = { noaseg: 'motivosNoAsegurable', noinsp: 'motivosNoInspeccion', verif: 'verificacion' };
  function textoDe(x) { return x && typeof x === 'object' ? String(x.nombre != null ? x.nombre : x.descripcion != null ? x.descripcion : x.codigo != null ? x.codigo : '') : x == null ? '' : String(x); }
  function aplicarCatalogos(C) { var E = window.SIRIUS_EJEMPLO; if (!C || typeof C !== 'object') return true; if (!E) return false;
    E.catalogos = E.catalogos || {}; var orig = E.__catalogosForma || (E.__catalogosForma = {});
    Object.keys(E.catalogos).forEach(function (k) { if (!(k in orig)) { var v = E.catalogos[k]; orig[k] = Array.isArray(v) && v.length && typeof v[0] === 'string' ? 'texto' : 'otro'; } });
    var claves = Object.keys(C).filter(function (k) { return !ALIAS_CAT[k]; }).concat(Object.keys(C).filter(function (k) { return ALIAS_CAT[k]; }));   // lo publicado con el id de la pantalla manda sobre la clave del archivo
    claves.forEach(function (k) { var dest = ALIAS_CAT[k] || k, v = clon(C[k]);
      if (orig[dest] === 'texto' && Array.isArray(v)) v = v.map(textoDe).filter(function (t) { return t !== ''; });
      E.catalogos[dest] = v; });
    // CX-16 · SQL 223: el catálogo de ramos publicado (SIRIUS_CATALOGOS.ramos, solo los vigentes) vuelve a SIRIUS_EJEMPLO.ramos, que es la lista que usan
    // Catálogos › Ramos, Nueva solicitud, Formularios y Modelos. Se actualiza por nombre; los que no vienen quedan Inactivo; los nuevos se agregan en su orden.
    if (Array.isArray(C.ramos) && C.ramos.length) { var R = Array.isArray(E.ramos) ? E.ramos : (E.ramos = []), vistos = {};
      C.ramos.forEach(function (r) { if (!r || !r.nombre) return; vistos[r.nombre] = true; var o = R.filter(function (x) { return x.nombre === r.nombre; })[0];
        var d = { grupo: r.grupo || (o && o.grupo) || 'Ramos Generales', tipoObjeto: r.tipoObjeto || (o && o.tipoObjeto) || 'Ubicación', inspeccionable: !!r.inspeccionable, estado: r.estado || 'Vigente' };
        if (o) Object.assign(o, d); else R.push(Object.assign({ nombre: r.nombre }, d)); });
      R.forEach(function (x) { if (!vistos[x.nombre]) x.estado = 'Inactivo'; });
      var pos = {}; C.ramos.forEach(function (r, i) { if (r && r.nombre) pos[r.nombre] = i; });
      R.sort(function (a, b) { return (a.nombre in pos ? pos[a.nombre] : 1e6) - (b.nombre in pos ? pos[b.nombre] : 1e6); }); }
    // CX-16 · SQL 224: parámetros de la cobertura de ramos y de la silueta (SiriusRamos, Formularios, Catálogos › Cobertura)
    if (C.coberturaRamos && typeof C.coberturaRamos === 'object') E.coberturaRamos = Object.assign({}, E.coberturaRamos || {}, clon(C.coberturaRamos));
    return true; }
  // V-3 · SQL 168-169: SIRIUS_VIRTUAL (parámetros de la inspección virtual guiada: ventana, minutos, motivos, textos de guía, URL del cliente) → window.SIRIUS_VIRTUAL_CFG.
  // No va en vigilar(): window.SIRIUS_VIRTUAL es el archivo de las escenas (datos-cx-virtual.js, con funciones) y no se mezcla con lo publicado.
  function aplicarVirtual(C) { if (C && typeof C === 'object') window.SIRIUS_VIRTUAL_CFG = clon(C); return true; }
  function urlVirtual(token) { var C = (CONFIG && CONFIG.SIRIUS_VIRTUAL) || window.SIRIUS_VIRTUAL_CFG || {}; return String(C.urlCliente || 'https://davidmena-beep.github.io/autoinspecciones_v1/?v=') + token; }
  var ESPECIALES = { SIRIUS_FORMULARIOS: aplicarFormularios, SIRIUS_CATALOGOS: aplicarCatalogos, SIRIUS_VIRTUAL: aplicarVirtual };
  function aplicarEspeciales(soloClave) { var pend = [];
    Object.keys(ESPECIALES).forEach(function (c) { if (soloClave && c !== soloClave) return; var d = CONFIG && CONFIG[c]; if (!d) return;
      if (ESPECIALES[c](d)) evento(c); else pend.push(c); });
    if (pend.length) { var n = 0, t = setInterval(function () { n++; pend = pend.filter(function (c) { if (ESPECIALES[c](CONFIG[c])) { evento(c); return false; } return true; });
      if (!pend.length || n > 200) { clearInterval(t); if (pend.length) console.warn('[SIRIUS] no se pudo aplicar ' + pend.join(', ') + ' (faltan los datos del prototipo).'); } }, 50); } }
  // Tras publicar con éxito, lo publicado pasa a ser la configuración vigente de esta sesión (al salir y volver a una pantalla se ve lo publicado).
  function publicado(carga) { if (!carga || !carga.clave || carga.datos == null) return; CONFIG = CONFIG || {};
    CONFIG[carga.clave] = clon(carga.datos); ORIGEN[carga.clave] = { origen: 'Administración', version: String(carga.version || ''), creado: new Date().toISOString() };
    if (Object.prototype.hasOwnProperty.call(ARCH, carga.clave)) { aplicar(carga.clave); evento(carga.clave); } else aplicarEspeciales(carga.clave); }

  // ---------- API REST ----------
  function cab() { return { apikey: KEY, Authorization: 'Bearer ' + sesion.access_token, 'Content-Type': 'application/json' }; }
  function renovar() { if (sesion.expires_at && sesion.expires_at * 1000 > Date.now() + 60000) return Promise.resolve();
    return fetch(URLB + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: sesion.refresh_token }) })
      .then(function (r) { if (!r.ok) throw new Error('sesion'); return r.json(); })
      .then(function (s) { sesion = Object.assign({}, sesion, s, { expires_at: Math.floor(Date.now() / 1000) + (s.expires_in || 3600) }); localStorage.setItem(CLAVE, JSON.stringify(sesion)); }); }
  var TIEMPOS = {};   // CX-2: lo que tardó la última consulta de cada tabla (ms) y su tamaño (filas)
  function get(ruta) { var t0 = Date.now(), k = String(ruta).split('?')[0]; return renovar().then(function () { return fetch(URLB + '/rest/v1/' + ruta, { headers: cab(), cache: 'no-store' }); }).then(function (r) { if (r.status === 401) throw new Error('sesion'); if (!r.ok) return r.text().then(function (t) { throw new Error(t); }); return r.json(); })
    .then(function (j) { TIEMPOS[k] = { ms: Date.now() - t0, filas: Array.isArray(j) ? j.length : null }; return j; }); }
  // CX-4 · 04/12/2026 (CX-4b: firma por lotes; CX-5: huella de cambios) · La API de Supabase entrega como máximo «Max rows» filas por consulta (1000 de fábrica): pasado ese número, las filas
  // más nuevas no llegaban, sin error (caso 50099: 22 fotos en la base y 0 en el Back-office). getTodo pide la lista por páginas de 1000 hasta
  // la última, con el id como desempate del orden para que ninguna fila se repita ni se salte entre páginas.
  var PAGINA = 1000, CON_ID = /^(agencias|calificaciones|casos|controles|eventos|evidencias|facturas|garantias|honorarios|informes|inspector_bloqueos|inspector_cobertura|liquidaciones|usuarios)$/;
  function getTodo(ruta) {
    var t0 = Date.now(), k = String(ruta).split('?')[0], r = String(ruta), filas = [], pags = 0;
    if (CON_ID.test(k)) { var mo = r.match(/([?&])order=([^&]*)/);
      if (!mo) r += (r.indexOf('?') < 0 ? '?' : '&') + 'order=id';
      else if (!mo[2].split(',').some(function (c) { return c.split('.')[0] === 'id'; })) r = r.replace(/([?&])order=([^&]*)/, function (_, a, b) { return a + 'order=' + b + ',id'; }); }
    function pag(n) { return get(r + (r.indexOf('?') < 0 ? '?' : '&') + 'limit=' + PAGINA + '&offset=' + n).then(function (j) {
      var lote = Array.isArray(j) ? j : []; pags++; Array.prototype.push.apply(filas, lote);
      if (lote.length === PAGINA) return pag(n + PAGINA);
      TIEMPOS[k] = { ms: Date.now() - t0, filas: filas.length, paginas: pags }; return filas; }); }
    return pag(0); }
  function rpc(fn, args) { return renovar().then(function () { return fetch(URLB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: cab(), body: JSON.stringify(args || {}) }); }).then(function (r) { if (!r.ok) return r.text().then(function (t) { throw new Error(t); }); return r.json(); }); }

  // ---------- Formas que espera el back-office ----------
  var p2 = function (n) { return String(n).padStart(2, '0'); };
  function reloj(iso) { if (!iso) return ''; var d = new Date(iso); return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() + ' · ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  // Fecha y hora con la zona de Ecuador (-05:00), para que el back-office no muestre la hora UTC.
  // N-b2 · SQL 172: visitas.devolucion de la base, con la forma que usan «Para hoy» y la tarjeta de Coordinación (sirius-inicio.js, Coordinacion.dc.html):
  //   { tipo: 'noAsistire', motivo, detalle, en, por } | { tipo: 'clienteAusente', llegada, esperaMin, llamadas [{ hora, resultado }], nota, foto { evidencia, ruta }, lat, lng, en, por }.
  //   La base guarda la hora en «hora», la llegada como { hora, lat, lng, distancia } y cada llamada como { hora, manual }.
  function devolucionDe(d) { if (!d || typeof d !== 'object' || !d.tipo) return null; var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; });
    o.en = isoLocal(d.en || d.hora); o.por = d.por || '';
    if (d.llegada) o.llegada = isoLocal(typeof d.llegada === 'object' ? d.llegada.hora : d.llegada);
    o.llamadas = (Array.isArray(d.llamadas) ? d.llamadas : []).map(function (x) { x = x && typeof x === 'object' ? x : { hora: x }; return { hora: isoLocal(x.hora), resultado: x.resultado || (x.manual ? 'Desde otro teléfono' : '') }; });
    o.foto = d.foto && typeof d.foto === 'object' && d.foto.ruta ? { evidencia: d.foto.evidencia || null, ruta: d.foto.ruta } : null;
    return o; }
  function isoLocal(iso) { if (!iso) return null; var d = new Date(iso); if (isNaN(d)) return null; var e = new Date(d.getTime() - 5 * 3600000);
    return e.toISOString().slice(0, 19) + '-05:00'; }
  function fechaIso(iso) { var d = new Date(iso); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  // Forma del prototipo. Los 14 casos de ejemplo toman como base su ficha del prototipo (riesgos, informe, ramos…) y la base manda en estado,
  // responsable, contacto e intentos; los casos nuevos se arman solo con la base. Con varios riesgos se arma «riesgos» con id (lo exige la Bandeja).
  function fichaEjemplo(id) { var E = window.SIRIUS_EJEMPLO; return E && Array.isArray(E.casos) ? E.casos.filter(function (x) { return String(x.id) === id; })[0] : null; }
  // Visitas de la más reciente a la más antigua; el inspector vigente es el de la visita abierta más reciente (texto, nunca objeto)
  function visitasPorReciente(k) { return (k.visitas || []).slice().sort(function (a, b) { return String(b.creado || '').localeCompare(String(a.creado || '')); }); }
  function inspectorVigente(k) { var L = visitasPorReciente(k), abierta = L.filter(function (v) { return v.inspector && v.inspector.nombre && !/cancel|termin|enviada/i.test(v.estado || ''); })[0],
      cualquiera = L.filter(function (v) { return v.inspector && v.inspector.nombre; })[0]; return String(((abierta || cualquiera || {}).inspector || {}).nombre || ''); }
  // G-2c8 · DEC-238: estado de coordinación de un riesgo (Por coordinar, Oferta enviada, Enlace enviado, Agendado, En curso) y su visita
  var FASE_COORD = ['Registrado', 'En coordinación', 'Reaperturado', 'Enlace caducado', 'Agendado'];
  function estadoRiesgo(k, r) {   // DEC-238/239: el estado de cada riesgo sale de SUS visitas, no del estado del caso
    var vs = (k.visitas || []).slice().sort(function (a, b) { return String(a.creado || '').localeCompare(String(b.creado || '')); }), ahora = new Date();
    var con = vs.map(function (v, i) { return { v: v, n: i + 1 }; }).filter(function (x) { return Array.isArray(x.v.riesgo_ids) && x.v.riesgo_ids.indexOf(r.id) >= 0; });
    var hecha = function (x) { return /enviada|termin|realizada/i.test(x.v.estado || ''); }, cancel = function (x) { return /cancel/i.test(x.v.estado || ''); };
    var abierta = con.filter(function (x) { return !cancel(x) && !hecha(x); }).pop(), hecho = con.filter(hecha).pop(), ult = abierta || hecho || con.slice().pop();
    var vis = ult ? { n: ult.n, estado: ult.v.estado || '', inicio: ult.v.inicio || null, inspector: ult.v.inspector ? String(ult.v.inspector.nombre || '') : '' } : null;
    var enFase = FASE_COORD.indexOf(k.estado) >= 0 || k.estado === 'En curso';
    // DEC-271 · SQL 80: con informe, el estado del vehículo sale de SUS datos (informe y calificaciones) con las etapas del flujo:
    // Informe por completar · Devuelto al inspector · Pendiente calificación · Pendiente calificación de suscripción · Inspeccionado (+ veredicto).
    var RE = r.riesgo_estado && typeof r.riesgo_estado === 'object' && r.riesgo_estado.estado ? r.riesgo_estado : null;
    if (RE) return { estado: RE.estado, corta: RE.corta || RE.estado, badge: RE.badge || '', fase: RE.fase || '', veredicto: RE.veredicto || '', visita: vis };
    if (abierta) {
      var v = abierta.v, e = v.estado || '', vig = function (en, tipo) { return en.tipo === tipo && /enviado|entregado|abierto|curso/i.test(en.estado || '') && (!en.vence || new Date(en.vence) > ahora); };
      if (Array.isArray(v.riesgos_enviados) && v.riesgos_enviados.indexOf(r.id) >= 0) return { estado: enFase ? 'Inspeccionado' : k.estado, visita: vis };   // DEC-246 (solo sin el SQL 80: con él manda riesgo_estado)
      if (v.modalidad === 'Autoinspección' && Array.isArray(v.riesgos_en_curso) && v.riesgos_en_curso.indexOf(r.id) >= 0) return { estado: 'En curso', visita: vis };   // SQL 65: el cliente ya subió fotos de este vehículo
      if (/en curso|por sincronizar/i.test(e)) return { estado: 'En curso', visita: vis };
      if (/agendada|en camino/i.test(e)) return { estado: 'Agendado', visita: vis };
      if (v.modalidad === 'Autoinspección' && (v.enlaces || []).some(function (en) { return vig(en, 'Autoinspección'); })) return { estado: 'Agendado', visita: vis };   // SQL 179: autoinspección enviada = Agendado (por vehículo)
      if ((v.ofertas_red || []).some(function (o) { return o.estado === 'Abierta' && new Date(o.vence) > ahora; }) || /buscando/i.test(e)) return { estado: 'Oferta enviada', visita: vis };
      if ((v.enlaces || []).some(function (en) { return vig(en, 'Autoagendamiento'); })) return { estado: 'Enlace enviado', visita: vis };
      return { estado: 'Por coordinar', visita: vis };
    }
    if (hecho) return { estado: enFase ? 'Inspeccionado' : k.estado, visita: vis };   // las fases de informe y calificación por riesgo llegan con DEC-209/212
    return { estado: enFase ? 'Por coordinar' : k.estado, visita: vis };
  }
  var RREF = {};   // R-0 · DEC-245: uuid del riesgo -> id del caso («50012-V1»)
  function aCaso(k, evs) {
    var id = String(k.numero), a = k.asegurado || {}, c = a.contacto || {}, d = k.datos || {}, rs = ordenRiesgos(k.riesgos || []), r0 = rs[0] || { datos: {} },
        placas = rs.map(function (r) { return (r.datos || {}).placa; }).filter(Boolean), base = fichaEjemplo(id), resp = (k.responsable && k.responsable.nombre) || '';   // 15/11: solo el responsable de la base; si no hay, el prototipo aplica la regla del flujo según el estado (en coordinación, el coordinador; agendado, el inspector)
    var x = base ? JSON.parse(JSON.stringify(base)) : {};
    x.id = id; x.ramo = k.ramo; if (Array.isArray(d.ramos) && d.ramos.length) x.ramos = d.ramos.filter(function (r) { return typeof r === 'string' && r.trim(); }); if (d.ramosDetalle && typeof d.ramosDetalle === 'object') x.ramosDetalle = d.ramosDetalle;   /* CX-15 · SQL 219: detalles de emisión por ramo */   /* CX-12 · SQL 203: todos los ramos de la solicitud (el primero es casos.ramo) */ x.estado = k.estado; x.asegurado = a.nombre || x.asegurado || ''; x.ident = a.identificacion || x.ident || '';
    x.orden = d.orden || x.orden || ''; x.fecha = (k.creado ? fechaIso(k.creado) : '') || x.fecha; x.registrado = isoLocal(k.creado); x.responsable = resp || x.responsable || '';   // C2-21: la fecha del caso sale de la base (corregido 12/11: este comentario tapaba la asignación del responsable)
    x.comercial = d.comercial || x.comercial || ''; x.backoffice = d.backoffice || x.backoffice || ''; x.broker = d.broker || x.broker || 'Directo'; x.sucursal = d.sucursal || x.sucursal || '';
    x.tipoRiesgo = k.grupo_ramo === 'Vehículos' ? 'Vehículos' : 'Ramos Generales';   // P-6f-0: la bandeja rotula «3 vehículos» (no «3 ramos») y muestra «PRB1212 +2»
    x.origen = k.origen || x.origen || 'Manual'; x.contacto = c.nombre || x.contacto || ''; x.tel = c.celular || x.tel || ''; x.correo = c.correo || x.correo || '';
    x.nota = d.nota || k.subestado || x.nota || '';
    x.subestado = k.subestado || '';
    // S-1a · SQL 72: solicitud completa. Provincia, cantón y dirección del asegurado (antes salían «—» o la ciudad de la sucursal),
    // datos personales, solicitante distinto y póliza. aseguradoDatos y solicitante: { nombre, tipoIdentificacion, identificacion, nombres, apellidos,
    // fechaNacimiento, estadoCivil, genero, telefonoFijo, celular, correo, provincia, canton, direccion }; poliza: { fechaSolicitud, broker, correoAps, ordenEmision, tipoSolicitud }.
    var tit = function (t) { return String(t || '').toLowerCase().replace(/(^|[\s-])(\S)/g, function (m, a1, b) { return a1 + b.toUpperCase(); }); }, pol = d.poliza || {};
    x.prov = a.provincia ? tit(a.provincia) : (x.prov || ''); x.canton = a.canton || x.canton || ''; x.dir = a.direccion || x.dir || '';
    x.correoAps = pol.correoAps || x.correoAps || ''; x.tipoSolicitud = pol.tipoSolicitud || x.tipoSolicitud || ''; x.fechaSolicitud = pol.fechaSolicitud || '';
    if (pol.ordenEmision) x.orden = pol.ordenEmision;
    x.aseguradoDatos = { nombre: a.nombre || '', tipoIdentificacion: a.tipoIdentificacion || '', identificacion: a.identificacion || '', nombres: a.nombres || '', apellidos: a.apellidos || '',
      fechaNacimiento: a.fechaNacimiento || '', estadoCivil: a.estadoCivil || '', genero: a.genero || '', telefonoFijo: a.telefonoFijo || '', celular: c.celular || '', correo: c.correo || '',
      provincia: a.provincia ? tit(a.provincia) : '', canton: a.canton || '', direccion: a.direccion || '' };
    x.solicitante = d.solicitante ? Object.assign({}, d.solicitante, { provincia: d.solicitante.provincia ? tit(d.solicitante.provincia) : '' }) : null;   // null: el solicitante es el asegurado   // G-2c8 · DEC-238: «N de M agendados», «Oferta enviada», «Enlace enviado» (SQL 41)
    // P-6e · plantilla de cada riesgo (riesgos.datos.formulario, SQL 29) y su carrocería: Coordinación ofrece las modalidades de esa plantilla.
    var formRamo = k.grupo_ramo === 'Vehículos' ? 'Vehículos livianos' : k.ramo === 'Equipo y maquinaria' ? 'Equipo y maquinaria' : '';   // 27/11/2026 · la misma regla de la base (modalidades_caso)
    x.formularios = rs.map(function (r) { return (r.datos || {}).formulario || formRamo; });   // sin formulario en el bien: el de su ramo (antes, un caso de Equipo se evaluaba con la plantilla de Ubicación) x.carrocerias = rs.map(function (r) { return (r.datos || {}).carroceria || ''; });
    x.sumaAsegurada = rs.reduce(function (t, r) { return t + (Number(r.suma_asegurada) || 0); }, 0) || x.sumaAsegurada; x.anios = rs.map(function (r) { return (r.datos || {}).anio || null; }); x.placas = rs.map(function (r) { return (r.datos || {}).placa || r.descripcion || ''; }); x.riesgosBase = rs.map(function (r, i) { var re = r.riesgo_estado && typeof r.riesgo_estado === 'object' ? r.riesgo_estado : null; return { id: id + '-' + (r.composicion === 'Vehículo' ? 'V' : 'U') + (i + 1), descripcion: r.descripcion || '', composicion: r.composicion || '', suma: Number(r.suma_asegurada) || null, datos: r.datos || {}, estado: re ? re.estado : null, riesgo_estado: re }; });   // P-1c3: referencia y estado por fases (DEC-271) también con un solo vehículo   // detalle de la solicitud por riesgo (marca, modelo, versión, año, color, VIN, motor, clase, uso, extras)
    // C2-3 · inspector del caso (para la bandeja «Informes por completar» del Control de calidad) y plazo de 24 h hábiles
    var vi = visitasPorReciente(k).filter(function (v) { return v.inspector && !/cancel/i.test(v.estado || ''); })[0] || visitasPorReciente(k).filter(function (v) { return v.inspector; })[0];
    if (vi) x.inspector = { nombre: vi.inspector.nombre, tipo: vi.inspector.tipo_inspector || '', agencia: vi.inspector.agencia ? vi.inspector.agencia.nombre : '' };
    if (k.sla_vence) x.vence = isoLocal(k.sla_vence);
    // CX-20 · SQL 250-251 (RG-16a): el SLA de la base en todos los estados (sla_vence), el rol del responsable y desde cuándo está en el estado (datos.estadoDesde).
    if (Object.prototype.hasOwnProperty.call(k, 'sla_vence')) x.sla_vence = k.sla_vence || null;
    if (Object.prototype.hasOwnProperty.call(k, 'rol_responsable')) x.rol_responsable = k.rol_responsable || '';
    if (d.estadoDesde) x.datos = Object.assign({}, x.datos || {}, { estadoDesde: d.estadoDesde });
    // C2-7 · solicitud (precargados) y visita (automáticos del informe)
    var dd0 = r0.datos || {}; x.solicitud = { marca: dd0.marca || '', modelo: dd0.modelo || '', anio: dd0.anio ? String(dd0.anio) : '', placa: dd0.placa || '' };
    var vv = (k.visitas || []).slice().sort(function (a, b) { return String(b.creado || '').localeCompare(String(a.creado || '')); })[0];
    // P-6e-3 · todas las visitas de la base con su enlace vigente de cada tipo (Coordinación: reenviar, generar nuevo, cancelar, reagendar)
    var rsOrden = rs.map(function (r, i) { return { uuid: r.id, id: id + '-' + (r.composicion === 'Vehículo' ? 'V' : 'U') + (i + 1) }; });   // P-6f-0f · DEC-232
    if (d.cancelacion && typeof d.cancelacion === 'object') x.cancelacion = { motivo: d.cancelacion.motivo || '', detalle: d.cancelacion.detalle || '', por: d.cancelacion.por || '', hora: d.cancelacion.hora || '' };   // G-2c3 · DEC-237 (SQL 40)
    x.visitasBase = (k.visitas || []).slice().sort(function (a, b) { return String(a.creado || '').localeCompare(String(b.creado || '')); }).map(function (v, i) {
      var ens = (v.enlaces || []).filter(function (e) { return ['Vencido','Invalidado','Revocado'].indexOf(e.estado) < 0; }).map(function (e) {
        return { tipo: e.tipo || 'Autoagendamiento', estado: e.estado, vence: isoLocal(e.vence), url: e.tipo === 'Virtual guiada' ? urlVirtual(e.token) : (e.tipo === 'Autoinspección' ? 'https://davidmena-beep.github.io/autoinspecciones_v1/?t=' : 'https://davidmena-beep.github.io/Autoagendamiento/?t=') + e.token,
          canales: Array.isArray(e.canales) ? e.canales : [], enviadoEn: isoLocal(e.creado) }; });
      // G-4c · SQL 74: un registro por canal en enlaces[] (como en la demostración de S-1b); enlace sigue siendo el primer enlace vigente
      var ensCanal = []; ens.forEach(function (e) { (e.canales.length ? e.canales : ['']).forEach(function (cn) { ensCanal.push(Object.assign({}, e, { canal: cn })); }); });
      return { n: i + 1, id: v.id || null, sala: v.sala && typeof v.sala === 'object' ? v.sala : null, motivoCierre: v.motivo_cierre || '', noInspeccionados: Array.isArray(v.no_inspeccionados) ? v.no_inspeccionados.map(function (x) { return { placa: x.placa || '', motivo: x.motivo || '', detalle: x.detalle || '', por: x.por || '', origen: x.origen || '' }; }) : [], modalidad: v.modalidad || '', estado: v.estado || '', inicio: isoLocal(v.inicio), fin: isoLocal(v.fin), agendadoEn: isoLocal(v.agendado_en), origen: v.origen || '',
               inspector: v.inspector ? v.inspector.nombre : '', enlace: ens[0] || null, enlaces: ensCanal,
               canceladoPor: v.cancelado_por || '', canceladoEn: isoLocal(v.cancelado_en),
               devolucion: devolucionDe(v.devolucion),   // N-b2 · SQL 172: respaldo de la visita devuelta por el inspector (app V7g)
               avance: v.avance_autoinspeccion ? { fotos: +(v.avance_autoinspeccion.fotos || 0), total: v.avance_autoinspeccion.total != null ? +v.avance_autoinspeccion.total : null, video: !!v.avance_autoinspeccion.video, vehiculos: (Array.isArray(v.avance_autoinspeccion.vehiculos) ? v.avance_autoinspeccion.vehiculos : []).map(function (x) { return { ref: x.ref || '', fotos: +(x.fotos || 0), total: x.total != null ? +x.total : null, enviado: !!x.enviado, ultimo: isoLocal(x.ultimo), paso: x.paso || '', pasoNombre: x.pasoNombre || x.paso || '' }; }), ultimo: isoLocal(v.avance_autoinspeccion.ultimo), paso: v.avance_autoinspeccion.paso || '', pasoNombre: v.avance_autoinspeccion.pasoNombre || v.avance_autoinspeccion.paso || '' } : null,   // SQL 77: avance por vehículo (como la app del cliente), total de fotos y video
               plantilla: v.plantilla && v.plantilla.nombre ? { nombre: v.plantilla.nombre, version: v.plantilla.version == null ? null : v.plantilla.version } : null,   // P-6f-0b · DEC-217 (SQL 36)
               riesgos: Array.isArray(v.riesgo_ids) && v.riesgo_ids.length ? rsOrden.filter(function (o) { return v.riesgo_ids.indexOf(o.uuid) >= 0; }).map(function (o) { return o.id; }) : undefined,
               direccion: v.direccion && typeof v.direccion === 'object' && v.direccion.direccion ? String(v.direccion.direccion) : undefined,   // P-6f-0f · DEC-232
               lugar: v.lugar && typeof v.lugar === 'object' ? v.lugar : undefined,   // G-2c · DEC-222 (SQL 38)
               fueraCobertura: v.fuera_cobertura && v.fuera_cobertura.motivo ? { motivo: v.fuera_cobertura.motivo, inspector: v.fuera_cobertura.inspector || '' } : null,   // G-2c · DEC-225
               oferta: (function () { var ab = (v.ofertas_red || []).filter(function (o) { return o.estado === 'Abierta' && (o.origen === 'Coordinador' || o.origen === 'Cliente') && new Date(o.vence) > new Date(); });   // G-2c2 · DEC-237 (SQL 39) · G-3b: también la pedida por el cliente (SQL 46)
                 if (!ab.length) return undefined; var o0 = ab[0];
                 return { inspectores: ab.map(function (o) { return o.inspector ? o.inspector.nombre : ''; }).filter(Boolean), desde: o0.desde || '', hasta: o0.hasta || '', minutos: o0.minutos || 45,
                          nota: o0.nota || '', vence: o0.vence, vigenciaHoras: null, porCliente: o0.origen === 'Cliente' }; })() }; });
    x.modalidadSolicitud = d.modalidadSugerida || '';   // CO-4
    if (vv) x.visita = { estado: vv.estado || '', inicio: isoLocal(vv.inicio), fin: isoLocal(vv.fin), agendadoEn: isoLocal(vv.agendado_en), origen: vv.origen || '', llegada: isoLocal(vv.llegada && vv.llegada.hora), modalidad: vv.modalidad || '', quienRecibe: (vv.direccion && vv.direccion.quien) || '', inspector: vv.inspector ? vv.inspector.nombre : '' };
    if (!base) { x.placa = placas[0] || ''; x.bien = r0.descripcion || ''; if (placas.length > 1) x.placas = placas;
      if (rs.length > 1) x.riesgos = rs.map(function (r, i) { var dd = r.datos || {}; var rEst = estadoRiesgo(k, r);   // G-2c8 · DEC-238: estado de coordinación y visita de cada riesgo
        var mma = [dd.marca, dd.modelo, dd.anio].filter(function (t) { return t != null && String(t).trim() !== ''; }).join(', ');   // P-6f-0f: placa arriba y «Marca, Modelo, Año» abajo
        RREF[r.id] = id + '-' + (r.composicion === 'Vehículo' ? 'V' : 'U') + (i + 1);
        return { id: id + '-' + (r.composicion === 'Vehículo' ? 'V' : 'U') + (i + 1), label: dd.placa || r.descripcion || ('Riesgo ' + (i + 1)), nowrap: !!dd.placa, detalle: (dd.placa ? (mma || r.descripcion) : r.descripcion) || '', estado: rEst.estado, visita: rEst.visita, tipoConfirmado: dd.tipoConfirmado || null, plantilla: dd.plantilla || null, tipoAnterior: dd.tipoAnterior || null,
          noInspeccionado: rEst.estado === 'Por coordinar' && dd.noInspeccionado ? { motivo: dd.noInspeccionado.motivo || '', detalle: dd.noInspeccionado.detalle || '', por: dd.noInspeccionado.por || '', hora: isoLocal(dd.noInspeccionado.hora), origen: dd.noInspeccionado.origen || 'inspector' } : null,
          revisarDatos: dd.revisarDatos ? { motivo: dd.revisarDatos.motivo || '', hora: isoLocal(dd.revisarDatos.hora) } : null, dir: dd.direccion || '', total: r.suma_asegurada || 0, sumas: dd.sumas && typeof dd.sumas === 'object' ? dd.sumas : null /* CX-15 · SQL 219: suma por ramo de la ubicación */, cobertura: dd.cobertura || '', recMod: dd.modalidad || d.modalidadSugerida || '', riesgo_estado: r.riesgo_estado && typeof r.riesgo_estado === 'object' ? r.riesgo_estado : null }; }); }
    var ints = (evs || []).filter(function (e) { return e.accion === 'Intento de contacto'; }).map(function (e) { var p = (e.detalle || '').split(' · '); return { by: (e.actor && e.actor.nombre) || '', fecha: new Date(e.hora).toISOString().slice(0, 16), medio: p[0] || '', resultado: p[1] || '', obs: p.slice(2).join(' · ') }; });
    if (ints.length || !base) x.intentos = ints;
    return x;
  }
  // CX-6 · 05/12/2026: enlaces del caso (todos, también los reemplazados o vencidos) para unir cada evento de envío o reenvío con su enlace.
  // El envío y su enlace se graban en la misma transacción (misma hora); el reenvío usa el último enlace de ese tipo creado antes del evento.
  function urlEnlace(e) { if (e.tipo === 'Virtual guiada') return urlVirtual(e.token); return (e.tipo === 'Autoinspección' ? 'https://davidmena-beep.github.io/autoinspecciones_v1/?t=' : 'https://davidmena-beep.github.io/Autoagendamiento/?t=') + e.token; }
  function enlacesDelCaso(k) { var L = []; (k.visitas || []).forEach(function (v, i) { (v.enlaces || []).forEach(function (e) { if (e && e.token && e.creado) L.push({ tipo: e.tipo || 'Autoagendamiento', estado: e.estado || '', vence: e.vence || null, canales: Array.isArray(e.canales) ? e.canales : [], creado: e.creado, t: new Date(e.creado).getTime(), url: urlEnlace(e), visita: 'V' + (i + 1) }); }); }); return L.sort(function (a, b) { return a.t - b.t; }); }
  function estadoEnlace(e) { var x = e.estado || ''; if (['Invalidado','Revocado','Vencido','Completado'].indexOf(x) < 0 && e.vence && new Date(e.vence).getTime() < Date.now()) return 'Vencido'; return x === 'Invalidado' || x === 'Revocado' ? 'Reemplazado' : !x || x === 'Enviado' ? 'Vigente' : x; }
  function conEnlace(ev, e, EN) { if (!EN || !EN.length || !/enlace/i.test(String(e.accion || ''))) return ev; var h = new Date(e.hora).getTime(), d = String(e.detalle || ''), tipo = /^autoinspecci/i.test(d) ? 'Autoinspección' : /^autoagendamiento/i.test(d) ? 'Autoagendamiento' : null;
    var M = EN.filter(function (x) { return !tipo || x.tipo === tipo; }), f = M.filter(function (x) { return Math.abs(x.t - h) < 5000; })[0], re = false;
    if (!f && /reenvi/i.test(String(e.accion))) { f = M.filter(function (x) { return x.t <= h + 5000; }).pop(); re = !!f; }
    if (!f) return ev; var est = estadoEnlace(f);
    ev.enlace = { url: f.url, tipo: f.tipo, estado: est, vigente: ['Reemplazado','Vencido','Completado'].indexOf(est) < 0, vence: isoLocal(f.vence), canales: f.canales, visita: f.visita, reenvio: re, original: re ? reloj(f.creado) : '' }; return ev; }
  function aEvento(e) { var actor = (e.actor && e.actor.nombre) || (e.actor_tipo === 'Cliente' ? 'Cliente' : e.actor_tipo === 'Sistema' ? 'SIRIUS' : e.actor_tipo || '');
    return { hora: reloj(e.hora), accion: e.accion, detalle: e.detalle || '', actor: actor, rol: e.rol || (e.actor_tipo === 'Cliente' ? 'Portal del cliente' : '') }; }

  // ---------- 25/11/2026 · Lecturas automáticas (SQL 93 · DEC-285 a DEC-289) ----------
  // Para los usuarios internos, carga el motor de lectura (onnxruntime-web + sirius-lectura.js) y arranca su cola en segundo plano: lee las fotos
  // pendientes de matrícula, licencia, placa, kilometraje y VIN; la base precarga el informe (solo campos vacíos) y genera los controles.
  // Lee solo con la pestaña visible y el usuario inactivo. Si algo falla (por ejemplo, sin acceso a los modelos), el Back-office sigue igual.
  var INTERNOS = ['Administrador', 'Coordinador de inspecciones', 'Ejecutivo de inspecciones', 'Suscriptor', 'Ejecutivo comercial', 'Finanzas'];
  function cargarScript(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(s); }); }
  // 09/12/2026 · V-3c: CX.rpc, CX.firmar y CX.funcion para TODOS los usuarios con sesión (antes solo los roles internos, dentro de iniciarLecturas).
  //   El Inspector no tenía CX.rpc: la Sala virtual se abría sin la base (con los datos de ejemplo) y nunca creaba la sala de video.
  function herramientas() {
    if (CX.__herramientas) return; CX.__herramientas = true;
    CX.rpc = rpcCola; CX.firmar = firmar;   // CX-5: la cola de lectura pregunta primero si hay fotos nuevas
    // 26/11/2026 · SQL 101 · DEC-300: funciones de Supabase con la sesión del usuario (lectura de testigos con IA, sala de video sirius-video)
    CX.funcion = function (nombre, cuerpo) { return renovar().then(function () { return fetch(URLB + '/functions/v1/' + nombre, { method: 'POST', headers: cab(), body: JSON.stringify(cuerpo || {}) }); })
      .then(function (r) { return r.json().catch(function () { return { error: 'Respuesta no válida (' + r.status + ')' }; }).then(function (d) { if (!r.ok || (d && d.error)) throw new Error((d && (d.error || d.mensaje || d.message)) || ('La función respondió ' + r.status)); return d; }); }); };
  }
  function iniciarLecturas() {
    try {
      var u = CX.usuario || {}, roles = u.roles || [u.rol]; if (!roles.some(function (r) { return INTERNOS.indexOf(r) >= 0; }) || CX.lecturas || !BASE_JS || /[?&]lecturas=off/.test(location.search)) return;
      herramientas();   // V-3c: rpc, firmar y funcion ya están desde herramientas() para todos los roles
      // 26/11/2026 · SQL 94: recomendaciones de catálogo (valores leídos que no están en un catálogo). Contrato para la pantalla Catálogos:
      //   SIRIUS_CONEXION.catalogoSugerencias = [{ id, campo, valor, veces, estado (Pendiente, Agregada, Descartada), primera, ultima, ultimoCaso, resueltoPor }]
      //   SIRIUS_CONEXION.resolverSugerenciaCatalogo(id, estado) → Promise<{ ok, mensaje? }> (solo Administrador); recarga la lista y avisa a las pantallas.
      CX.catalogoSugerencias = [];
      var cargarSug = function () { return rpc('catalogo_sugerencias_lista', {}).then(function (l) { if (Array.isArray(l)) { var h = JSON.stringify(l); if (h !== JSON.stringify(CX.catalogoSugerencias)) { CX.catalogoSugerencias = l; avisar(); } } }).catch(function () {}); };
      // 28/11/2026 · SQL 108 (DEC-308): si la recomendación se agregó a un catálogo maestro (r.agregado), se vuelve a leer SIRIUS_CATALOGOS_MAESTROS
      //   y se aplica como publicado desde Administración, para que las listas lo muestren sin recargar la página. Respuesta: { ok, agregado, catalogo, mensaje }.
      var recargarMaestros = function () { return rpc('configuracion_vigente', {}).then(function (c) { var d = c && c.SIRIUS_CATALOGOS_MAESTROS; if (d) publicado({ clave: 'SIRIUS_CATALOGOS_MAESTROS', datos: d, version: d.version }); })
        .catch(function (e) { console.warn('[SIRIUS] no se pudo releer el catálogo maestro:', e.message); }); };
      CX.resolverSugerenciaCatalogo = function (id, estado) { return rpc('catalogo_sugerencia_resolver', { p_id: id, p_estado: estado })
        .then(function (r) { return Promise.all([cargarSug(), r && r.agregado ? recargarMaestros() : null]).then(function () { return r; }); })
        .catch(function (e) { return { ok: false, mensaje: e.message }; }); };
      cargarSug(); setInterval(cargarSug, 300000);
      (window.ort ? Promise.resolve() : cargarScript('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.30.0/dist/ort.wasm.min.js'))
        .then(function () { return window.SiriusLectura ? null : cargarScript(BASE_JS + 'sirius-lectura.js?v=103'); })
        .then(function () { CX.recargar = function () { return (cx10Activo() ? sondeo(false, true) : sondeo(true)).then(function (c) { if (c) avisar(); }).catch(function () {}); };   // 26/11/2026 · al terminar una lectura, el informe y los controles se refrescan
          CX.lecturas = window.SiriusLectura.cola(CX, { carpeta: BASE_JS }); })   // SQL 96: la lectura corre en un Web Worker (sirius-lectura-worker.js)
        .catch(function (e) { console.warn('[SIRIUS] lecturas automáticas no disponibles:', e.message); });
    } catch (e) { console.warn('[SIRIUS] lecturas automáticas:', e.message); }
  }

  // ---------- Contrato SIRIUS_CONEXION ----------
  // ---------- P-6b · evidencias (fotos reales con URL firmada), controles e informes ----------
  // CX-4b · 04/12/2026 · Las rutas se firman por lotes de 200: con más de 1000 fotos, una sola firma con todas las rutas fallaba entera y
  // todas las evidencias salían como «Prueba» (sin imagen). Un lote que falla se reintenta una vez y no arrastra a los demás.
  var LOTE_FIRMA = 200;
  function firmarLote(lote, intento) {
    return renovar().then(function () { return fetch(URLB + '/storage/v1/object/sign/evidencias', { method: 'POST', headers: cab(), body: JSON.stringify({ expiresIn: 86400, paths: lote }) }); })
      .then(function (r) { if (!r.ok) throw new Error('firma ' + r.status); return r.json(); })
      .then(function (arr) { var m = {}; (arr || []).forEach(function (x) { if (x && x.path && x.signedURL) m[x.path] = URLB + '/storage/v1' + x.signedURL; }); return m; })
      .catch(function (e) { if (!intento) return firmarLote(lote, 1); console.warn('[SIRIUS] firma de fotos:', e && e.message); return {}; }); }
  function firmar(rutas) { var vistas = {}, reales = rutas.filter(function (r) { if (!r || r.indexOf('(') === 0 || vistas[r]) return false; vistas[r] = 1; return true; }); if (!reales.length) return Promise.resolve({});
    var lotes = []; for (var i = 0; i < reales.length; i += LOTE_FIRMA) lotes.push(reales.slice(i, i + LOTE_FIRMA));
    var m = {}, k = 0;
    function sig() { if (k >= lotes.length) return Promise.resolve(m); var grupo = lotes.slice(k, k + 3); k += 3;   // de 3 en 3 lotes a la vez
      return Promise.all(grupo.map(function (l) { return firmarLote(l, 0); })).then(function (rs) { rs.forEach(function (x) { Object.keys(x).forEach(function (r) { m[r] = x[r]; }); }); return sig(); }); }
    return sig(); }
  // 25/11/2026 · Lecturas para el visor: la lectura automática (lecturas.ocr, SQL 93) se entrega campo por campo { campo: { valor, conf } };
  // la lectura rápida del celular (Tesseract) solo se muestra si todavía no hay lectura automática; la marca «en proceso» no se muestra.
  var NOMBRE_LECTURA = { placa: 'Placa', vin: 'VIN', motor: 'Motor', km: 'Kilometraje', marca: 'Marca', modelo: 'Modelo', anio_modelo: 'Año modelo', color1: 'Color', clase: 'Clase', tipo: 'Tipo',
    cilindraje: 'Cilindraje', pasajeros: 'Pasajeros', combustible: 'Combustible', pais: 'País de origen', ramv: 'RAMV / CPN', identificacion: 'Identificación', propietario: 'Propietario',
    provincia: 'Provincia', canton: 'Cantón', anio_matricula: 'Año de la matrícula', uso: 'Uso (clase de transporte)', fecha_emision: 'Fecha de emisión', fecha_caduca: 'Fecha de caducidad', titular: 'Titular', categoria: 'Categoría', vigencia: 'Vigente hasta',
    tablero_encendido: 'Tablero encendido', check_engine: 'Check engine', abs: 'ABS', airbag: 'Airbag', presion_aceite: 'Presión de aceite', bateria: 'Batería', temperatura: 'Temperatura', frenos: 'Frenos', otros: 'Otros testigos encendidos' };
  function nombresLector(id) { var out = {}; if (!id) return out;   // nombres legibles de los datos de un lector (Administración › Motores de IA)
    var D = window.SIRIUS_DATOS_IA || MEZCLA.SIRIUS_DATOS_IA || {}, l = (Array.isArray(D.lectores) ? D.lectores : []).filter(function (x) { return x && x.id === id; })[0];
    if (l) { out.__lector = l.nombre || id; (l.datos || []).forEach(function (d) { if (d && d.id) out[d.id] = d.nombre || d.id; }); } return out; }
  var NOMBRE_TIPO_OCR = { matricula: 'Matrícula', licencia: 'Licencia', placa: 'Placa', km: 'Kilometraje', vin: 'VIN' };
  function tipoLectura(o, nom) {   // «IA · gemini-3.1-flash-lite · Matrícula de maquinaria · 12,4 s» u «OCR · PP-OCRv4 (navegador del Back-office) · Matrícula»
    var ia = o.tipo === 'ia' || o.tipo === 'tablero' || /gemini|\bIA\b/i.test(String(o.motor || ''));
    var t = ia ? 'IA · ' + (/^gemini-/i.test(String(o.motor || '')) ? o.motor : 'Gemini') : 'OCR · ' + (o.motor || 'PP-OCRv4') + ' (navegador del Back-office)';
    var que = (nom && nom.__lector) || (o.tipo === 'tablero' ? 'Testigos del tablero' : NOMBRE_TIPO_OCR[o.tipo]); if (que) t += ' · ' + que;
    if (o.ms) t += ' · ' + (Math.round(o.ms / 100) / 10).toString().replace('.', ',') + ' s';
    return t; }
  function lecturasVista(e) { var L = e.lecturas || {}, o = L.ocr, r = {};
    if (o && typeof o === 'object') {
      var nom = nombresLector(o.lector);   // 28/11/2026 · LP-2: con lector (SIRIUS_DATOS_IA), el nombre de cada dato es el del lector
      r['Tipo de lectura'] = { valor: tipoLectura(o, nom) };   // qué leyó la foto: IA (modelo, lector, tiempo) u OCR del navegador
      if (o.error) r['Lectura automática'] = { valor: 'no se pudo leer (' + o.error + ')' };
      else { var cs = o.campos || {};
        if (o.coincide === false) r['Documento'] = { valor: 'no corresponde al paso' + (o.documento_detectado ? ' · parece: ' + o.documento_detectado : '') };
        Object.keys(cs).forEach(function (k) { var c = cs[k] || {}; r[nom[k] || NOMBRE_LECTURA[k] || k] = { valor: (Array.isArray(c.valor) ? c.valor.join(', ') : String(c.valor == null ? '' : c.valor)) + (c.dudoso ? ' (por confirmar)' : '') + (c.alerta ? ' · ' + c.alerta : ''), conf: c.conf }; });
        if (o.resumen) r['Resumen (IA)'] = { valor: String(o.resumen) };
        if (Array.isArray(o.hallazgos) && o.hallazgos.length) r['Hallazgos (IA)'] = { valor: o.hallazgos.map(function (h) { return (h.severidad || 'Informativa') + ': ' + h.texto; }).join(' · ') };
        if (!Object.keys(cs).length && !o.resumen && o.coincide !== false && o.tipo && o.tipo !== 'otro') r['Lectura automática'] = { valor: 'sin datos legibles' }; }
    } else if (L.ocr_en_proceso) r['Lectura automática'] = { valor: (Date.now() - new Date(L.ocr_en_proceso).getTime() < 120000) ? 'leyendo…' : 'en cola' };   // la reserva dura 2 minutos (SQL 96)
    // la validación que hace la app en el celular (DEC-285) se muestra siempre, con su nombre (antes se ocultaba al llegar la lectura automática)
    Object.keys(L).forEach(function (k) { if (/^ocr/.test(k)) return; var x = L[k] || {}; if (x.valor == null || x.valor === '' || (x.conf === 0 && String(x.valor).length < 4)) return; r[k === 'lectura' ? 'Validación en el celular' : 'Validación en el celular · ' + k] = x; });
    return r; }
  var FIRMAS = {}, FIRMADO = 0;
  var CONSULTAS_EV = [   // CX-10: cada consulta como función, para pedir solo las que cambiaron
    function () { return getTodo('evidencias?' + filtroCx('caso_id') + 'select=id,caso_id,riesgo_id,paso,canal,ruta,hora,lat,lng,validacion,lecturas,estado,motivo,observacion,tipo_archivo,meta&order=hora').catch(function () { return getTodo('evidencias?' + filtroCx('caso_id') + 'select=id,caso_id,riesgo_id,paso,canal,ruta,hora,lat,lng,validacion,lecturas,estado,motivo,observacion,tipo_archivo&order=hora'); }).catch(function () { return getTodo('evidencias?' + filtroCx('caso_id') + 'select=id,caso_id,paso,canal,ruta,hora,lat,lng,validacion,lecturas,estado,motivo,observacion,tipo_archivo&order=hora'); }).catch(function () { return getTodo('evidencias?' + filtroCx('caso_id') + 'select=id,caso_id,paso,canal,ruta,hora,lat,lng,validacion,lecturas,estado,motivo,observacion&order=hora'); }).catch(function () { return getTodo('evidencias?' + filtroCx('caso_id') + 'select=id,caso_id,paso,canal,ruta,hora,lat,lng,validacion,lecturas&order=hora'); }); },
    function () { return getTodo('controles?' + filtroCx('caso_id') + 'select=id,caso_id,riesgo_id,tipo,severidad,detalle,estado,comentario,creado,evidencia_id,visto_en,visto:usuarios!controles_visto_por_fkey(nombre,rol)&order=creado').catch(function () { return getTodo('controles?' + filtroCx('caso_id') + 'select=id,caso_id,tipo,severidad,detalle,estado,comentario,creado,evidencia_id,visto_en,visto:usuarios!controles_visto_por_fkey(nombre,rol)&order=creado'); }).catch(function () { return getTodo('controles?' + filtroCx('caso_id') + 'select=id,caso_id,tipo,severidad,detalle,estado,comentario,creado&order=creado'); }); },
    function () { return getTodo('informes?' + filtroRiesgos() + 'select=riesgo_id,plantilla_clave,plantilla_version,respuestas,estado,determinacion,motivo,enviado_en,criterio,decision,responsable_tipo,responsable_regla,asignado_en,responsable_agencia:agencias!informes_responsable_agencia_id_fkey(nombre),responsable_usuario:usuarios!informes_responsable_usuario_id_fkey(nombre),riesgo:riesgos(caso_id,descripcion),enviado:usuarios!informes_enviado_por_fkey(nombre)')
        .catch(function () { return getTodo('informes?' + filtroRiesgos() + 'select=riesgo_id,plantilla_clave,plantilla_version,respuestas,estado,determinacion,motivo,enviado_en,criterio,decision,riesgo:riesgos(caso_id,descripcion),enviado:usuarios!informes_enviado_por_fkey(nombre)'); }); },
    function () { return getTodo('calificaciones?' + filtroRiesgos() + 'select=riesgo_id,nivel,resultado,observacion,fecha,riesgo:riesgos(caso_id,descripcion),usuario:usuarios(nombre,rol)&order=fecha').catch(function () { return getTodo('calificaciones?' + filtroRiesgos() + 'select=nivel,resultado,observacion,fecha,riesgo:riesgos(caso_id,descripcion),usuario:usuarios(nombre,rol)&order=fecha'); }).catch(function () { return []; }); }
  ];
  function cargarEvidencias(idPorCaso) {
    return Promise.all(CONSULTAS_EV.map(cx10PedirEv)).then(function (res) { res = cx10Ev(res);   // CX-10
      var evs = res[0], ctr = res[1], inf = res[2], cal = res[3] || [], rutas = evs.map(function (e) { return e.ruta; }).filter(function (r) { return !FIRMAS[r]; });
      var refrescar = Date.now() - FIRMADO > 20 * 3600000;   // CX-5: firmas de 24 h, renovadas cada 20 h if (refrescar) { FIRMAS = {}; rutas = evs.map(function (e) { return e.ruta; }); }
      return firmar(rutas).then(function (m) { Object.keys(m).forEach(function (k) { FIRMAS[k] = m[k]; }); if (refrescar) FIRMADO = Date.now();
        var E = {}, C = {}, I = {}, Q = {};
        // Calificaciones registradas en la base (nivel 0 = al completar el informe dentro de la facultad; 1 = Ejecutivo; 2 = Suscriptor).
        cal.forEach(function (q) { var id = q.riesgo && idPorCaso[q.riesgo.caso_id]; if (!id) return; var r = String(q.resultado || ''), i = r.indexOf(' · ');
          (Q[id] = Q[id] || []).push({ riesgoId: RREF[q.riesgo_id] || null, riesgo: q.riesgo.descripcion, nivel: q.nivel,   /* P-1c5b: la referencia del vehículo («50046-V1»), como evidencias e informes */ veredicto: i < 0 ? r : r.slice(0, i), cobertura: i < 0 ? '' : r.slice(i + 3), resultado: r,
            observacion: q.observacion || '', por: q.usuario ? q.usuario.nombre : '', rol: q.usuario ? q.usuario.rol : '', hora: reloj(q.fecha) }); });
        evs.forEach(function (e) { var id = idPorCaso[e.caso_id]; if (!id) return; (E[id] = E[id] || []).push({ riesgo: RREF[e.riesgo_id] || null, id: e.id, tipoArchivo: e.tipo_archivo || 'foto', estado: e.estado || undefined, motivo: e.motivo || '', observacion: e.observacion || '', paso: e.paso, url: FIRMAS[e.ruta] || null, prueba: !FIRMAS[e.ruta], hora: reloj(e.hora), canal: e.canal, validacion: e.validacion || '', gps: e.lat != null ? [e.lat, e.lng] : null, lecturas: lecturasVista(e), disp: (e.meta && e.meta.disp) || '', dispositivo: (e.meta && e.meta.disp) || (e.canal === 'Autoinspección' ? 'Celular del cliente · navegador' : ''), precision: e.meta && e.meta.prec != null ? +e.meta.prec : null,
            grados: e.meta && e.meta.vuelta != null ? +e.meta.vuelta : null, duracion: e.meta && e.meta.seg != null ? +e.meta.seg : null, tamano: e.meta && e.meta.bytes != null ? +e.meta.bytes : null,
            seccion: (e.meta && (e.meta.seccion || (e.meta.voz && e.meta.voz.seccion))) || undefined, fila: (e.meta && (e.meta.fila || (e.meta.voz && e.meta.voz.fila))) || undefined,
            voz: (e.tipo_archivo === 'audio' && e.meta && e.meta.voz) || undefined, ia: (e.tipo_archivo === 'audio' && e.meta && e.meta.ia) || undefined,   // CX-17 · SQL 228/229: nota de voz y su resultado de IA-08
            filaNombre: (e.meta && e.meta.filaNombre) || undefined, etiqueta: (e.meta && e.meta.etiqueta) || undefined, rumbo: e.meta && e.meta.rumbo != null ? +e.meta.rumbo : undefined, rumboPrec: e.meta && e.meta.rumboPrec != null ? +e.meta.rumboPrec : undefined, gpsFuente: (e.meta && e.meta.gpsFuente) || undefined }); });   // CX-13: la app (V8) manda en meta la sección, la fila (estructura o lindero) y la etiqueta de cada foto de una ubicación   // 25/11/2026 · dispositivo y datos del video (vuelta, duración y tamaño) con los nombres que espera el visor   // P-1b: dispositivo y precisión del GPS (respaldo de la foto, DEC-125)
        var EVID = {}; evs.forEach(function (e) { EVID[e.id] = e; });   // CX-1: la foto de cada control (evidencia_id)
        ctr.forEach(function (c) { var id = idPorCaso[c.caso_id]; if (!id) return; var ev0 = c.evidencia_id ? EVID[c.evidencia_id] : null;
          (C[id] = C[id] || []).push({ id: c.id, riesgo: RREF[c.riesgo_id] || RREF[ev0 && ev0.riesgo_id] || '' /* CX-8 · SQL 156 · CX-9: vehículo del control con la misma referencia que evidencias e informes («50119-V1»); '' = del caso */, tipo: c.tipo, severidad: c.severidad, detalle: c.detalle || {}, estado: c.estado, comentario: c.comentario || '',
            evidencia: ev0 ? { id: ev0.id, paso: ev0.paso, url: FIRMAS[ev0.ruta] || '', prueba: !FIRMAS[ev0.ruta], canal: ev0.canal || '', tipo: ev0.tipo_archivo === 'video' ? 'video' : 'foto' } : undefined, hora: reloj(c.creado), vistoEn: c.visto_en ? reloj(c.visto_en) : '', vistoPor: c.visto ? c.visto.nombre : '', vistoRol: c.visto ? c.visto.rol : '' }); });
        inf.forEach(function (x) { var id = x.riesgo && idPorCaso[x.riesgo.caso_id]; if (!id) return; (I[id] = I[id] || []).push({ riesgoId: RREF[x.riesgo_id] || null, riesgo: x.riesgo.descripcion, responsable: x.responsable_tipo ? { tipo: x.responsable_tipo, agencia: x.responsable_agencia ? x.responsable_agencia.nombre : '', usuario: x.responsable_usuario ? x.responsable_usuario.nombre : '', regla: x.responsable_regla || '', asignadoEn: isoLocal(x.asignado_en) } : null, plantilla: /^\d+(\.\d+)?$/.test(String(x.plantilla_version || '')) && x.plantilla_version !== '1' ? x.plantilla_clave + ' v' + x.plantilla_version : undefined, plantillaClave: x.plantilla_clave || '', plantillaVersion: /^\d+(\.\d+)?$/.test(String(x.plantilla_version || '')) ? String(x.plantilla_version) : '',  // sin versión real: el back-office muestra la vigente
 respuestas: x.respuestas || {}, estado: x.estado, determinacion: x.determinacion || '', motivo: x.motivo || '', enviadoPor: x.enviado ? x.enviado.nombre : '', enviadoEn: reloj(x.enviado_en), criterio: horaLocal(x.criterio), decision: horaLocal(x.decision) }); });   // P-1c5b: la hora de la decisión y del criterio, en la zona de Ecuador como las demás
        return { evidencias: E, controles: C, informes: I, calificaciones: Q }; }); }); }
  // P-1f · Los vehículos de un caso, en el MISMO orden con que la base arma su referencia (sirius_ref_de: por creado y, si empata, por descripción).
  // La consulta no garantiza orden: sin esto, al modificarse un riesgo, «V1» y «V2» podían cruzarse (informes, fotos, calificaciones y PDF del otro vehículo).
  function ordenRiesgos(rs) { return rs.slice().sort(function (a, b) { var ca = String(a.creado || ''), cb = String(b.creado || ''); if (ca !== cb) return ca < cb ? -1 : 1;
    var da = String(a.descripcion || ''), db = String(b.descripcion || ''); return da === db ? 0 : (da < db ? -1 : 1); }); }
  // P-1d · La aprobación vigente de una liquidación, desde su historial con la forma de la base: { accion: 'Aprobó la liquidación (v2)', por, fecha }.
  // Solo cuenta la de la versión actual (una aprobación anterior a una devolución no vale) y solo si la liquidación está Aprobada, Facturada o Pagada.
  function aprobacionDe(l) { if (['Aprobada', 'Facturada', 'Pagada'].indexOf(l.estado) < 0) return null;
    var h = (l.historial || []).filter(function (e) { var m = /^Aprobó la liquidación \(v(\d+)\)/.exec(String(e && e.accion || '')); return m && +m[1] === +(l.version || 1); }).pop();
    return h ? { por: h.por || '', fecha: isoLocal(h.fecha), version: +(l.version || 1) } : null; }
  function horaLocal(o) { if (!o || typeof o !== 'object' || Array.isArray(o)) return o || null; var c = Object.assign({}, o); if (c.hora) c.hora = isoLocal(c.hora); return c; }   // P-1c5b · decision.hora y criterio.hora llegan en UTC dentro del objeto
  var oyentes = [], huella = '';
  var CX = window.SIRIUS_CONEXION = { activo: true, usuario: null, casos: [], inspectores: [], usuarios: [], agencias: [], detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {},
    suscribir: function (fn) { if (typeof fn === 'function') oyentes.push(fn); },
    // P-6c · las acciones se guardan en la base (función bo_accion) y luego se vuelve a leer y a dibujar.
    // 64: sube una imagen de plantilla (banner, pie, logo) al almacén público «correo» y devuelve su dirección completa
    subirImagenCorreo: function (archivo, nombre) {
      if (!archivo) return Promise.resolve({ ok: false, mensaje: 'Elige una imagen' });
      if (!/^image\/(png|jpeg|gif|webp)$/.test(archivo.type || '')) return Promise.resolve({ ok: false, mensaje: 'La imagen debe ser PNG, JPG, GIF o WebP' });
      if (archivo.size > 2 * 1024 * 1024) return Promise.resolve({ ok: false, mensaje: 'La imagen pesa más de 2 MB' });
      var limpio = String(nombre || archivo.name || 'imagen').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '') || 'imagen';
      var ruta = 'plantillas/' + new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '') + '-' + limpio;
      return renovar().then(function () { var h = cab(); h['Content-Type'] = archivo.type; h['x-upsert'] = 'true';
          return fetch(URLB + '/storage/v1/object/correo/' + ruta, { method: 'POST', headers: h, body: archivo }); })
        .then(function (r) { if (!r.ok) return r.text().then(function (t) { var m = t; try { m = JSON.parse(t).message || t; } catch (e) {}
            return { ok: false, mensaje: /bucket/i.test(m) ? 'Falta el almacén de imágenes: ejecuta el SQL 64' : /security|policy|unauthor/i.test(m) ? 'Solo el Administrador sube imágenes' : 'No se pudo subir la imagen: ' + m }; });
          return { ok: true, mensaje: 'Imagen subida', url: URLB + '/storage/v1/object/public/correo/' + ruta, ruta: ruta }; })
        .catch(function (e) { return { ok: false, mensaje: 'No se pudo subir la imagen: ' + (e.message || e) }; });
    },
    // 59f: los datos con que la base arma el correo de un caso (enlaces activos y destinatario típico de la plantilla), para la vista previa
    contextoNotificacion: function (caso, plantilla) { return rpc('notif_contexto', { p_caso: String(caso || ''), p_plantilla: String(plantilla || '') }).catch(function () { return null; }); },
    notificacionContexto: function (id) { return get('notificaciones?select=contexto,asunto,plantilla&id=eq.' + encodeURIComponent(id)).then(function (r) { return (r && r[0]) || null; }).catch(function () { return null; }); },
    // H-2 · SQL 85 · Tarifarios por conceptos: lo que el panel lee, prueba, mide y publica (todo en la base, con el mismo motor que cobra)
    honorariosConfig: function () { return rpc('honorarios_configuracion', {}).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; }); },
    honorarioProbar: function (caso, riesgo, servicio, borrador) { return rpc('honorario_probar', { p_caso: String(caso || ''), p_riesgo: riesgo || null, p_servicio: servicio || 'inspeccion', p_borrador: borrador || null })
      .then(function (r) { return r || { aplica: false, motivo: 'Sin respuesta de la base' }; }); },
    // CX-7 · SQL 151 · ENVÍO FM-6: revisión de una versión de Formularios antes de publicarla → { ok, errores, avisos, cambios, version, anterior, filas[{ e, a, c, d }], mensaje }
    formularioValidar: function (version, anterior, formulario) { return rpc('formulario_validar', { p_version: version || null, p_anterior: anterior || null, p_formulario: formulario || null })
      .then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; })
      .catch(function (e) { return { ok: false, mensaje: 'No se pudo revisar en la base: ' + String((e && e.message) || e).slice(0, 200) }; }); },
    honorariosImpacto: function (borrador, desde) { return rpc('honorarios_impacto', { p_borrador: borrador, p_desde: desde || null }).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; }); },
    honorariosPublicar: function (borrador, motivo, desde) { return rpc('honorarios_publicar', { p_borrador: borrador, p_motivo: motivo || '', p_desde: desde || null }).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; }); },
    documentoRegistrar: function (datos) { return rpc('documento_registrar', { p_datos: datos || {} }).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; })   // P-1b · SQL 81
      .catch(function (e) { var m = String(e.message || e); return { ok: false, mensaje: /documento_registrar|PGRST202/.test(m) ? 'La base todavía no registra documentos (falta el SQL 81)' : m.slice(0, 200) }; }); },
    documentoValidar: function (codigo) { return rpc('documento_validar', { p_codigo: String(codigo || '') }).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; })
      .catch(function (e) { var m = String(e.message || e); return { ok: false, mensaje: /documento_validar|PGRST202/.test(m) ? 'La base todavía no valida documentos (falta el SQL 81)' : m.slice(0, 200) }; }); },
    redLugar: function (datos) { return rpc('red_lugar', { p_datos: datos || {} }).then(function (r) { return r || { ok: false, mensaje: 'Sin respuesta de la base' }; })   // R-3b · SQL 75
      .catch(function (e) { var m = String(e.message || e); return { ok: false, mensaje: /red_lugar|PGRST202/.test(m) ? 'La base todavía no tiene la Red por lugar (falta el SQL 75)' : m.slice(0, 200) }; }); },
    redAccion: function (tipo, datos) { return rpc('red_accion', { p_tipo: tipo, p_datos: datos || {} }).then(function (r) { r = r || { ok: false, mensaje: 'Sin respuesta de la base' };   // R-2 · DEC-262
      return cx10TrasAccion().then(function () { avisar(); return r; }, function () { return r; }); }).catch(function (e) { return { ok: false, mensaje: String(e.message || e).slice(0, 200) }; }); },
    // 26/11/2026 · SQL 97 · DEC-295: placas que ya están en un caso abierto → [{ placa, caso, estado, vehiculo }] (para advertir antes de registrar; ya no bloquea).
    // Al registrar, datos.motivoPlaca (texto, opcional) queda en el control y en el historial de ambos casos; la respuesta trae además «aviso».
    placasEnUso: function (placas) { return rpc('bo_placas_en_uso', { p_placas: placas || [] }).then(function (r) { return Array.isArray(r) ? r : []; }).catch(function () { return []; }); },
    accion: function (tipo, datos) {
      // 29/11/2026 · SQL 117: se publica sobre la versión que cargó esta pantalla («base»); si en la base ya hay otra vigente, no se pisa
      if (tipo === 'publicarConfiguracion' && datos && datos.clave && ORIGEN[datos.clave] && ORIGEN[datos.clave].version) datos = Object.assign({}, datos, { base: String(ORIGEN[datos.clave].version) });
      var tAcc = Date.now();   // CX-2
      return rpc('bo_accion', { p_tipo: tipo, p_datos: datos || {} }).then(function (r) { r = r || { ok: false, mensaje: 'Sin respuesta de la base' }; if (r.ok && r.enlaceToken && !r.enlace) r.enlace = urlEnlace({ tipo: r.enlaceTipo, token: r.enlaceToken });   /* SQL 180 */ var msBase = Date.now() - tAcc;
  // N-2c: la versión vigente de cada configuración, para publicar «vigente + 1» y mostrarla en los editores: { clave: { version, fecha, por, datos } }
  try { Object.defineProperty(CX, 'configuracion', { configurable: true, enumerable: true, get: function () { var o = {};
    Object.keys(CONFIG || {}).forEach(function (k) { var g = ORIGEN[k] || {}; o[k] = { version: String(g.version || (CONFIG[k] && CONFIG[k].version) || ''), fecha: g.creado || null, por: g.origen || '', datos: CONFIG[k] }; });
    return o; } }); } catch (e) {}
        if (r.ok && r.funcion && tipo === 'enviarNotificacionesAhora') {   // N-1: el Administrador manda ya los correos pendientes (función sirius-notificar)
          return renovar().then(function () { return fetch(r.funcion, { method: 'POST', headers: cab(), body: '{"origen":"backoffice"}' }); })
            .then(function (x) { return x.json().catch(function () { return { ok: false, mensaje: 'La función de envío no respondió (¿está publicada?)' }; }); })
            .catch(function () { return { ok: false, mensaje: 'La función de envío no respondió (¿está publicada?)' }; })
            .then(function (m) { r.ok = !!(m && m.ok); r.mensaje = (m && m.mensaje) || 'Sin respuesta'; r.enviados = m && m.enviados; r.fallidos = m && m.fallidos; return cx10TrasAccion().then(function () { avisar(); return r; }, function () { return r; }); });
        }
        if (r.ok && r.activacion && /^(crearUsuario|reinvitarUsuario|editarUsuario)$/.test(tipo)) {   // U-1: la invitación sale por correo (función sirius-invitar)
          var dd = datos || {}, cb = dd.cambios || {}, correo = String(dd.nuevoEmail || cb.email || dd.email || '').trim().toLowerCase();
          return renovar().then(function () { return fetch(URLB + '/functions/v1/sirius-invitar', { method: 'POST', headers: cab(), body: JSON.stringify({ email: correo, redirectTo: r.activacion, nombre: dd.nombre || cb.nombre || '' }) }); })
            .then(function (x) { return x.json().catch(function () { return { ok: false, mensaje: 'La función de correo no respondió (¿está publicada?)' }; }); })
            .catch(function () { return { ok: false, mensaje: 'La función de correo no respondió (¿está publicada?)' }; })
            .then(function (m) { r.correo = m; r.mensaje = (r.mensaje || '') + (m && m.ok ? ' · ' + m.mensaje : ' · El correo no salió: ' + ((m && m.mensaje) || 'sin respuesta') + '. Copia el enlace y envíalo tú.'); })
            .then(function () { return cx10TrasAccion().then(function () { avisar(); return r; }, function () { return r; }); });   // como el resto de las acciones: recarga y avisa
        }
      if (tipo === 'publicarConfiguracion' && r.ok) { try { if (r.version) datos = Object.assign({}, datos, { version: r.version }); publicado(datos);   // 59e: la versión que asignó la base
          if (r.versionBase && ORIGEN[datos.clave]) ORIGEN[datos.clave].version = String(r.versionBase); }   // SQL 117: la versión completa, para la siguiente publicación
        /* */ catch (e) { console.warn('[SIRIUS] configuración publicada:', e); } }
      // CX-2: la relectura avisa a las pantallas cuando termina; salvo crearCaso (abre el caso nuevo), se responde a lo sumo a los 1,2 s
      var tRel = Date.now(), rel = cx10TrasAccion().then(function () { avisar(); console.info('[SIRIUS] ' + tipo + ': base ' + msBase + ' ms · relectura ' + (Date.now() - tRel) + ' ms'); return r; }, function () { return r; });
      if (tipo === 'crearCaso' || !r.ok) return rel;
      return Promise.race([rel, new Promise(function (res) { setTimeout(function () { res(r); }, 1200); })]); }).catch(function (e) { var m = String(e.message || e);
        // CX-3 · DEC-337: si la base se pasa del tiempo (57014), un mensaje claro en lugar del JSON del error
        if (/57014|statement timeout/i.test(m)) return { ok: false, mensaje: 'La base tardó más de lo permitido y no guardó el cambio (tiempo de espera). Vuelve a intentarlo; si se repite, avisa a la asesoría.' };
        return { ok: false, mensaje: m.slice(0, 200) }; }); },
    // CX-2 · diagnóstico: SIRIUS_CONEXION.tiempos() → lo que tardó la última relectura y cada consulta (ms y filas)
    tiempos: function () { return { ultimaRelectura: ULTIMA, consultas: JSON.parse(JSON.stringify(TIEMPOS)) }; },
    cerrarSesion: function () { localStorage.removeItem(CLAVE); location.href = INGRESO; },
    // Diagnóstico en la consola: SIRIUS_CONEXION.configuracion() → clave, versión y origen de lo vigente en la base, y la plantilla vigente que se aplicó.
    configuracion: function () { var E = window.SIRIUS_EJEMPLO || {}; return { origen: clon(ORIGEN), plantillasVigentes: clon(E.plantillasVigentes || {}),
      formularios: window.SIRIUS_FORMULARIOS && window.SIRIUS_FORMULARIOS.vigentes ? clon(window.SIRIUS_FORMULARIOS.vigentes) : null }; } };
  // Aviso visible si la base no responde (para diagnosticar en la copia publicada sin abrir la consola).
  function aviso(txt) { try { var d = document.getElementById('sirius-aviso-conexion') || document.createElement('div'); d.id = 'sirius-aviso-conexion';
    d.setAttribute('role', 'alert'); d.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;max-width:560px;background:#fdecea;color:#b42318;border:1px solid #f1b7b0;border-radius:10px;padding:10px 14px;font:600 13px/1.4 Mulish,system-ui,sans-serif;box-shadow:0 6px 18px #0002';
    d.textContent = 'Conexión con la base: ' + txt; if (!d.parentNode) (document.body || document.documentElement).appendChild(d); } catch (e) {} }
  function avisar() { oyentes.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }
  function salir(motivo) { localStorage.removeItem(CLAVE); var cs = (location.search.match(/[?&]caso=(\d{3,10})/) || [])[1]; location.href = INGRESO + '?motivo=' + encodeURIComponent(motivo) + (cs ? '&caso=' + cs : ''); }   // N-2d: conserva el caso del enlace

  // ---------- R-2 · DEC-262: Red de inspectores (SQL 68) ----------
  var huellaRed = '';
  function hoyEc() { var d = new Date(Date.now() - 5 * 3600000); return d.toISOString().slice(0, 10); }
  function hhmm(t) { return String(t || '').slice(0, 5); }
  function cargarRed() {
    return Promise.all([
      getTodo('usuarios?select=id,nombre,rol,tipo_inspector,estado,auth_id,datos,agencia:agencias(nombre)&order=nombre'),
      get('inspector_operacion?select=usuario_id,modalidades,ramos,recibe_ofertas,jornada_dias,jornada_desde,jornada_hasta,capacidad_dia,fuente,actualizado'),
      getTodo('inspector_cobertura?select=id,usuario_id,nivel,sucursal,ciudad,zona,desde,hasta,origen,motivo,creado,autor:usuarios!inspector_cobertura_creado_por_fkey(nombre)&retirado=is.null&order=creado'),
      getTodo('inspector_bloqueos?select=id,usuario_id,desde,hasta,motivo,origen&retirado=is.null&order=desde'),
      get('red_historial?select=id,usuario_id,accion,detalle,motivo,hora,autor:usuarios!red_historial_por_fkey(nombre)&order=hora.desc&limit=300').catch(function () { return []; })
    ]).then(function (r) {
      var hoy = hoyEc(), porId = {}, ops = {}, cob = {}, blq = {};
      (r[0] || []).forEach(function (u) { porId[u.id] = u; });
      (r[1] || []).forEach(function (o) { ops[o.usuario_id] = o; });
      (r[2] || []).forEach(function (c) { (cob[c.usuario_id] = cob[c.usuario_id] || []).push({ id: c.id, nivel: c.nivel, sucursal: c.sucursal || null, ciudad: c.ciudad || null, zona: c.zona || null,
        desde: c.desde, hasta: c.hasta || null, vigente: c.desde <= hoy && (!c.hasta || c.hasta >= hoy), origen: c.origen, motivo: c.motivo || '', creado: c.creado, creadoPor: c.autor ? c.autor.nombre : '' }); });
      (r[3] || []).forEach(function (b) { (blq[b.usuario_id] = blq[b.usuario_id] || []).push({ id: b.id, desde: b.desde, hasta: b.hasta, motivo: b.motivo || '', origen: b.origen }); });
      var esIns = function (u) { var rs = (u.datos && Array.isArray(u.datos.roles)) ? u.datos.roles : []; return u.rol === 'Inspector' || rs.indexOf('Inspector') >= 0; };
      var yo = CX.usuario || {}, rolesYo = (yo.roles || []).concat([yo.rol]);
      CX.red = { listo: true, hoy: hoy, puedeGestionar: rolesYo.indexOf('Administrador') >= 0 || rolesYo.indexOf('Coordinador de inspecciones') >= 0,
        inspectores: (r[0] || []).filter(esIns).map(function (u) { var o = ops[u.id], t = String(u.tipo_inspector || '').toLowerCase();
          return { nombre: u.nombre, tipoInspector: t || null, tipo: t === 'agencia' ? 'Agencia' : t === 'independiente' ? 'Independiente' : 'Interno', agencia: u.agencia ? u.agencia.nombre : null,
            estado: u.estado || 'Activo', cuenta: !!u.auth_id,
            operacion: o ? { modalidades: o.modalidades || [], ramos: o.ramos || [], recibeOfertas: o.recibe_ofertas, jornada: { dias: o.jornada_dias || [], desde: hhmm(o.jornada_desde), hasta: hhmm(o.jornada_hasta) },
              capacidadDia: o.capacidad_dia, fuente: o.fuente, actualizado: o.actualizado } : null,
            cobertura: cob[u.id] || [], bloqueos: blq[u.id] || [] }; }),
        historial: (r[4] || []).map(function (h) { return { inspector: porId[h.usuario_id] ? porId[h.usuario_id].nombre : '', accion: h.accion, detalle: h.detalle || '', motivo: h.motivo || '', por: h.autor ? h.autor.nombre : '', hora: h.hora }; }) };
      ponerRedEnUsuarios();
    }).catch(function (e) { if (CX.red !== null) console.warn('[SIRIUS] Red de inspectores (¿falta el SQL 68?):', e.message); CX.red = null; });
  }
  function ponerRedEnUsuarios() {
    if (!CX.red) return; var por = {}; CX.red.inspectores.forEach(function (i) { por[i.nombre] = i; });
    [CX.usuarios, CX.inspectores].forEach(function (lista) { (lista || []).forEach(function (u) { var i = por[u.nombre]; if (!i) return;
      var vig = i.cobertura.filter(function (c) { return c.vigente; }), niveles = {}; vig.forEach(function (c) { niveles[c.nivel === 'zona' ? 'ciudad' : c.nivel] = 1; });
      u.coberturaFilas = vig; u.coberturaMixta = Object.keys(niveles).length > 1;   // R-5c: sin la cobertura de un solo modo (coberturaLegada)
      if (i.operacion) { u.jornada = { dias: i.operacion.jornada.dias, desde: i.operacion.jornada.desde, hasta: i.operacion.jornada.hasta }; u.recibeOfertas = i.operacion.recibeOfertas; u.capacidadDia = i.operacion.capacidadDia;
        if (i.operacion.modalidades.length) u.modalidades = i.operacion.modalidades; if (i.operacion.ramos.length) u.ramos = i.operacion.ramos; } }); });
  }
  // DEC-263 (decisión B, solo prueba de concepto): los casos de la base no traen consentimiento del cliente; se da por otorgado en WhatsApp,
  // SMS y correo para que la pantalla permita esos canales (se simulan hasta Genesis, N-3). Brecha LOPDP para Citytech: en producción el
  // consentimiento se registra en la solicitud con fecha y origen, y sin él no se escribe por WhatsApp ni SMS.
  function ponerConsentimiento() {
    var N = window.SIRIUS_NOTIFICACIONES; if (!N) return; N.consentimiento = N.consentimiento || {}; N.consentimiento.casos = N.consentimiento.casos || {};
    (CX.casos || []).forEach(function (c) { var id = String(c.id || ''); if (id && !N.consentimiento.casos[id]) N.consentimiento.casos[id] = { whatsapp: true, sms: true, correo: true, origen: 'Prueba de concepto · se asume (DEC-263)' }; });
  }
  var relectura = null, ULTIMA = null;   // CX-2: una sola relectura a la vez
  // CX-5d · 04/12/2026 · DEC-351 · (CX-5d: la recarga completa no se pierde si coincide con una parcial; CX-5b: la función se llama huellaBase; «huella» ya era una variable de esta conexión) · Antes de recargar todo, el Back-office pregunta a la base qué cambió (bo_huella, SQL 146): si nada cambió,
  // no recarga; con la pestaña oculta no consulta; al volver a la pestaña se pone al día. Cada 10 minutos, recarga completa de respaldo.
  // Sin el SQL 146, recarga como antes.
  // CX-5c: la huella se consulta cada 5 s (es una consulta mínima). Si solo cambiaron fotos, controles, informes o calificaciones, se
  // recargan solo esos (rápido); si cambió otra cosa (casos, visitas, eventos, usuarios…), la recarga completa de siempre.
  var HUELLA = null, HUELLA_OBJ = null, COMPLETA = 0, ULT_SONDEO = 0, SIN_HUELLA = false, COMPLETA_MS = 600000, HUELLA_MS = 5000, ID_POR_CASO = null;
  var SOLO_EVIDENCIAS = { evidencias: 1, controles: 1, informes: 1, calificaciones: 1 };
  function huellaBase() { if (SIN_HUELLA) return Promise.resolve(null);
    return rpc('bo_huella', {}).then(function (h) { return h && typeof h === 'object' ? h : null; },
      function (e) { if (/PGRST202|bo_huella|404/.test(String(e && e.message))) SIN_HUELLA = true; return null; }); }
  // CX-10 · 11/12/2026 · SQL 188 · Recarga por caso (Disk IO Budget). La huella (bo_huella) dice QUÉ tablas cambiaron; bo_casos_cambiados dice QUÉ casos.
  // Con eso se piden solo esos casos y su cronología, solo sus fotos, controles, informes y calificaciones, y solo las otras listas cuya tabla cambió
  // (usuarios, agencias, honorarios/liquidaciones/facturas, garantías, notificaciones, red). Lo demás se reutiliza de la última lectura.
  // La recarga completa queda al entrar, cada SIRIUS_RENDIMIENTO.completaMin (10) y cuando la base lo pide (más de maxCasos o registro sin punto de partida).
  // Las acciones (bo_accion, envíos) y el fin de una lectura usan la recarga por caso en vez de la completa. Sin el SQL 188 (sin bo_casos_cambiados), todo como antes.
  var CX10 = { n: null, sinLog: false, solo: null, ids: null, rids: null, ev: 'todo', raw: null, rawEv: null };
  var CX10_CASO = { casos: 1, riesgos: 1, visitas: 1, enlaces: 1, ofertas_red: 1, eventos: 1 };
  var CX10_EV = { evidencias: 1, controles: 1, informes: 1, calificaciones: 1 };
  var CX10_RED = { usuarios: 1, inspector_operacion: 1, inspector_cobertura: 1, inspector_bloqueos: 1, red_historial: 1 };
  var CX10_OTRAS = { usuarios: [2, 3], agencias: [4], honorarios: [5, 6, 7], liquidaciones: [5, 6, 7], facturas: [5, 6, 7], calificaciones: [5, 6, 7], garantias: [8], notificaciones: [9, 10] };
  function cx10Cfg() { var c = (CONFIG && CONFIG.SIRIUS_RENDIMIENTO) || {}; return c && typeof c === 'object' ? c : {}; }
  function cx10Activo() { return !CX10.sinLog && cx10Cfg().incremental !== false; }
  function cx10Uuid(x) { return /^[0-9a-f-]{36}$/i.test(String(x || '')); }
  function filtroCx(col) { return CX10.ids ? col + '=in.(' + CX10.ids.filter(cx10Uuid).join(',') + ')&' : ''; }
  function filtroRiesgos() { if (!CX10.ids) return ''; var r = (CX10.rids || []).filter(cx10Uuid); return 'riesgo_id=in.(' + (r.length ? r.join(',') : '00000000-0000-0000-0000-000000000000') + ')&'; }
  function cx10Pedir(f, i) { return (!CX10.solo || !CX10.raw || CX10.solo.indexOf(i) >= 0) ? f() : Promise.resolve(clon(CX10.raw[i])); }
  function cx10PedirEv(f, i) { return (CX10.ev === 'nada' && CX10.rawEv) ? Promise.resolve(clon(CX10.rawEv[i])) : (CX10.ev === 'ids' && !CX10.rawEv) ? (CX10.ids = null, f()) : f(); }
  function cx10Fuera(lista, idsSet, campo) { return (lista || []).filter(function (x) { return !idsSet[campo(x)]; }); }
  // Une lo recién pedido (solo los casos cambiados) con lo que ya había. Un caso que ya no viene (otro responsable, sin permiso) sale de la lista.
  function cx10Casos(res) {
    if (CX10.ids && CX10.raw && CX10.solo && CX10.solo.indexOf(0) >= 0 && Array.isArray(res[0]) && Array.isArray(CX10.raw[0])) {
      var S = {}; CX10.ids.forEach(function (i) { S[i] = 1; });
      res[0] = cx10Fuera(clon(CX10.raw[0]), S, function (k) { return k.id; }).concat(res[0]).sort(function (a, b) { return (+a.numero || 0) - (+b.numero || 0); });
      if (Array.isArray(res[1]) && Array.isArray(CX10.raw[1])) res[1] = cx10Fuera(clon(CX10.raw[1]), S, function (e) { return e.caso_id; }).concat(res[1])
        .sort(function (a, b) { return String(a.hora || '') < String(b.hora || '') ? -1 : String(a.hora || '') > String(b.hora || '') ? 1 : 0; });
    }
    CX10.raw = clon(res);
    if (CX10.ids && Array.isArray(res[0])) { var S2 = {}; CX10.ids.forEach(function (i) { S2[i] = 1; }); CX10.rids = [];
      res[0].forEach(function (k) { if (S2[k.id]) (k.riesgos || []).forEach(function (r) { CX10.rids.push(r.id); }); }); }
    return res; }
  function cx10Ev(res) {
    if (CX10.ev === 'ids' && CX10.ids && CX10.rawEv) {
      var S = {}, R = {}; CX10.ids.forEach(function (i) { S[i] = 1; }); (CX10.rids || []).forEach(function (i) { R[i] = 1; });
      var porHora = function (k) { return function (a, b) { return String(a[k] || '') < String(b[k] || '') ? -1 : String(a[k] || '') > String(b[k] || '') ? 1 : 0; }; };
      var old = clon(CX10.rawEv), deCaso = function (x) { return x.caso_id; }, deRiesgo = function (x) { return R[x.riesgo_id] || (x.riesgo && S[x.riesgo.caso_id]) ? x.riesgo_id || 'x' : ''; };
      res[0] = cx10Fuera(old[0], S, deCaso).concat(res[0] || []).sort(porHora('hora'));
      res[1] = cx10Fuera(old[1], S, deCaso).concat(res[1] || []).sort(porHora('creado'));
      res[2] = (old[2] || []).filter(function (x) { return !deRiesgo(x); }).concat(res[2] || []);
      res[3] = (old[3] || []).filter(function (x) { return !deRiesgo(x); }).concat(res[3] || []).sort(porHora('fecha'));
    }
    if (Array.isArray(res[0]) && Array.isArray(res[1]) && Array.isArray(res[2])) CX10.rawEv = clon(res);
    return res; }
  // El número del registro ANTES de leer (así no se pierde lo que cambie mientras se lee). Sin el SQL 188: sinLog y todo como antes.
  function cx10Marca() { if (CX10.sinLog) return Promise.resolve();
    return rpc('bo_casos_cambiados', { p_desde: null }).then(function (r) { CX10.n = r && r.n != null ? +r.n : null; },
      function (e) { if (/PGRST202|bo_casos_cambiados|404|Could not find/i.test(String(e && e.message))) CX10.sinLog = true; CX10.n = null; }); }
  function cx10Limpiar() { CX10.solo = null; CX10.ids = null; CX10.rids = null; CX10.ev = 'todo'; }
  function cx10Completa() { return cx10Marca().then(function () { return recargaCompleta(); }).then(function (c) { COMPLETA = Date.now(); return c; }); }
  function cx10Selectiva(cambiadas) {
    var K = {}; cambiadas.forEach(function (k) { K[k] = 1; });
    var raras = cambiadas.filter(function (k) { return !CX10_CASO[k] && !CX10_EV[k] && !CX10_RED[k] && !CX10_OTRAS[k]; });
    if (raras.length || CX10.n == null || !CX10.raw) return cx10Completa();   // configuración u otra tabla: la completa de siempre
    var deCasos = cambiadas.some(function (k) { return CX10_CASO[k] || CX10_EV[k]; });
    return (deCasos ? rpc('bo_casos_cambiados', { p_desde: CX10.n }).catch(function () { return { completo: true }; }) : Promise.resolve({ n: CX10.n, casos: [] })).then(function (r) {
      if (!r || r.completo) return cx10Completa();
      var ids = Array.isArray(r.casos) ? r.casos.filter(cx10Uuid) : [], solo = [];
      if (ids.length && cambiadas.some(function (k) { return CX10_CASO[k]; })) solo.push(0, 1);
      cambiadas.forEach(function (k) { (CX10_OTRAS[k] || []).forEach(function (i) { if (solo.indexOf(i) < 0) solo.push(i); }); });
      var ev = ids.length && cambiadas.some(function (k) { return CX10_EV[k]; }) ? 'ids' : 'nada', red = cambiadas.some(function (k) { return CX10_RED[k]; });
      if (!solo.length && ev === 'nada' && !red) { CX10.n = r.n; return false; }   // cambió algo que este usuario no ve
      return cargarCasos({ solo: solo, ids: ids.length ? ids : null, ev: ev, red: red }).then(function (c) { CX10.n = r.n; TIEMPOS.cx10 = { casos: ids.length, listas: solo, fotos: ev, red: red, hora: new Date().toISOString() }; return c; }); }); }
  // Tras una acción o una lectura: la recarga por caso (antes, la completa). Sin el SQL 188, la completa como antes.
  function cx10TrasAccion() { return cx10Activo() ? sondeo(false, true) : cargarCasos(); }
  function recargaEvidencias() { if (relectura) return relectura; if (!ID_POR_CASO) return cargarCasos(); var t0 = Date.now();
    relectura = cargarEvidencias(ID_POR_CASO).then(function (ev) {
      var casos = CX.casos || [];
      casos.forEach(function (c) { var inf = (ev.informes[c.id] || []).filter(function (x) { return x.criterio; }).slice(-1)[0]; if (inf) c.criterioInspector = { valor: inf.criterio.valor, comentario: inf.criterio.comentario || '', por: inf.criterio.por || '', hora: reloj(inf.criterio.hora) }; });
      var h = JSON.stringify([casos, CX.eventos, ev.evidencias /* CX-10: la foto completa (estado, motivo, lectura), no solo cuántas hay: una foto excluida o leída no se veía hasta otro cambio */, ev.controles, ev.informes, ev.calificaciones]);
      relectura = null; ULTIMA = { ms: Date.now() - t0, fin: new Date().toISOString(), solo: 'evidencias' };
      if (h === huella) return false; huella = h; CX.evidencias = ev.evidencias; CX.controles = ev.controles; CX.informes = ev.informes; CX.calificaciones = ev.calificaciones || {}; return true; },
      function (e) { relectura = null; throw e; });
    return relectura; }
  // CX-5d: si hay una recarga parcial en curso, la completa espera a que termine y luego corre (antes se tomaba la parcial por completa
  // y el cambio de estado del caso no se veía hasta la recarga de respaldo de 10 min)
  function recargaCompleta() { var pend = relectura;
    return (pend ? pend.then(function () {}, function () {}) : Promise.resolve()).then(function () { return relectura ? relectura.then(function () { return cargarCasos(); }, function () { return cargarCasos(); }) : cargarCasos(); }); }
  function sondeo(forzar, aunOculta) { if (!forzar && !aunOculta && document.visibilityState !== 'visible') return Promise.resolve(false); ULT_SONDEO = Date.now();   // CX-10: aunOculta tras una acción
    return huellaBase().then(function (o) { var h = o ? JSON.stringify(o) : null;
      if (!forzar && h && h === HUELLA && Date.now() - COMPLETA < COMPLETA_MS) return false;
      if (!forzar && !h && Date.now() - COMPLETA < SONDEO_MS) return false;   // sin huella (sin el SQL 146): recarga completa cada 20 s, como antes
      var cambiadas = o && HUELLA_OBJ ? Object.keys(o).filter(function (k) { return String(o[k]) !== String(HUELLA_OBJ[k]); }) : null;
      var parcial = !forzar && cambiadas && cambiadas.length && Date.now() - COMPLETA < COMPLETA_MS && cambiadas.every(function (k) { return SOLO_EVIDENCIAS[k]; });
      var completa = forzar || !cambiadas || !cambiadas.length || Date.now() - COMPLETA >= COMPLETA_MS;   // CX-10: por caso si la base tiene el SQL 188
      return (cx10Activo() ? (completa ? cx10Completa() : cx10Selectiva(cambiadas)) : parcial ? recargaEvidencias() : recargaCompleta().then(function (c) { COMPLETA = Date.now(); return c; }))
        .then(function (c) { if (h) { HUELLA = h; HUELLA_OBJ = o; } TIEMPOS.sondeo = { cambio: cambiadas || ['todo'], parcial: !!parcial, hora: new Date().toISOString() }; return c; }); }); }
  // La cola de lectura pregunta lo mismo: si no llegaron fotos ni cambiaron informes, no vuelve a buscar pendientes (hasta 2 minutos)
  var COLA = { vacia: 0, ev: null, aplicado: null };
  function rpcCola(fn, args) {
    if (fn !== 'lectura_pendientes' && fn !== 'lectura_aplicar_recientes') return rpc(fn, args);
    return (SIN_HUELLA ? Promise.resolve(null) : rpc('bo_huella', {}).catch(function () { return null; })).then(function (h) {
      var ev = h && typeof h === 'object' ? String(h.evidencias) + '|' + String(h.informes) : null;
      if (fn === 'lectura_aplicar_recientes') { if (ev && ev === COLA.aplicado) return null; return rpc(fn, args).then(function (r) { COLA.aplicado = ev; return r; }); }
      if (ev && COLA.vacia && ev === COLA.ev && Date.now() - COLA.vacia < 120000) return { fotos: [], pendientes: 0 };
      return rpc(fn, args).then(function (r) { if (r && Array.isArray(r.fotos) && !r.fotos.length && !r.pendientes) { COLA.vacia = Date.now(); COLA.ev = ev; } else COLA.vacia = 0; return r; }); }); }
  var VENCIDAS_T = 0, VENCIDAS_MS = 60000;   // SQL 181
  function vencerVirtuales() { if (Date.now() - VENCIDAS_T < VENCIDAS_MS) return Promise.resolve(); VENCIDAS_T = Date.now(); return rpc('virtual_vencidas', {}).then(function () {}, function () {}); }
  // CX-10: op = { solo: [índices de CONSULTAS_CASOS], ids: [casos], ev: 'ids' | 'nada', red: bool } para la recarga por caso; sin op, la completa de siempre.
  function cargarCasos(op) { if (relectura) return op ? relectura.then(function () { return cargarCasos(op); }, function () { return cargarCasos(op); }) : relectura; var t0 = Date.now();   // CX-10: la por caso no se pierde detrás de otra lectura
    relectura = vencerVirtuales().then(function () { cx10Limpiar(); if (op && CX10.raw) { CX10.solo = op.solo || []; CX10.ids = op.ids || null; CX10.ev = op.ev || 'nada'; }
      return Promise.all([cargarCasos0(), !op || op.red ? cargarRed() : Promise.resolve(false)]); }).then(function (r) { ponerRedEnUsuarios(); ponerConsentimiento(); var hr = JSON.stringify(CX.red); if (hr !== huellaRed) { huellaRed = hr; return true; } return r[0]; })
      .then(function (x) { relectura = null; cx10Limpiar(); ULTIMA = { ms: Date.now() - t0, fin: new Date().toISOString(), tipo: op ? 'por caso' : 'completa' }; return x; }, function (e) { relectura = null; cx10Limpiar(); throw e; });
    return relectura;
  }

  var CONSULTAS_CASOS = [   // CX-10: cada consulta como función, para pedir solo las que cambiaron
    function () { return getTodo('casos?' + filtroCx('id') + 'select=id,numero,grupo_ramo,ramo,estado,subestado,asegurado,origen,creado,datos,sla_vence,rol_responsable,responsable:usuarios!casos_responsable_id_fkey(nombre),riesgos(id,descripcion,datos,composicion,suma_asegurada,creado,riesgo_estado),visitas(id,sala,devolucion,cancelado_en,cancelado_por,avance_autoinspeccion,estado,inicio,fin,llegada,modalidad,origen,agendado_en,direccion,creado,plantilla,riesgo_ids,lugar,fuera_cobertura,no_inspeccionados,motivo_cierre,riesgos_enviados,riesgos_en_curso,ofertas_red(estado,origen,desde,hasta,minutos,nota,vence,inspector:usuarios!ofertas_red_inspector_id_fkey(nombre)),enlaces(tipo,estado,token,vence,canales,creado),inspector:usuarios!visitas_inspector_id_fkey(nombre,tipo_inspector,agencia:agencias(nombre)))&order=numero&riesgos.order=creado.asc,descripcion.asc').catch(function () { return getTodo('casos?' + filtroCx('id') + 'select=id,numero,grupo_ramo,ramo,estado,subestado,asegurado,origen,creado,datos,sla_vence,responsable:usuarios!casos_responsable_id_fkey(nombre),riesgos(id,descripcion,datos,composicion,suma_asegurada,creado,riesgo_estado),visitas(id,sala,cancelado_en,cancelado_por,avance_autoinspeccion,estado,inicio,fin,llegada,modalidad,origen,agendado_en,direccion,creado,plantilla,riesgo_ids,lugar,fuera_cobertura,no_inspeccionados,motivo_cierre,riesgos_enviados,riesgos_en_curso,ofertas_red(estado,origen,desde,hasta,minutos,nota,vence,inspector:usuarios!ofertas_red_inspector_id_fkey(nombre)),enlaces(tipo,estado,token,vence,canales,creado),inspector:usuarios!visitas_inspector_id_fkey(nombre,tipo_inspector,agencia:agencias(nombre)))&order=numero&riesgos.order=creado.asc,descripcion.asc'); }).catch(function () { return getTodo('casos?' + filtroCx('id') + 'select=id,numero,grupo_ramo,ramo,estado,subestado,asegurado,origen,creado,datos,sla_vence,responsable:usuarios!casos_responsable_id_fkey(nombre),riesgos(id,descripcion,datos,composicion,suma_asegurada,creado,riesgo_estado),visitas(cancelado_en,cancelado_por,avance_autoinspeccion,estado,inicio,fin,llegada,modalidad,origen,agendado_en,direccion,creado,plantilla,riesgo_ids,lugar,fuera_cobertura,no_inspeccionados,motivo_cierre,riesgos_enviados,riesgos_en_curso,ofertas_red(estado,origen,desde,hasta,minutos,nota,vence,inspector:usuarios!ofertas_red_inspector_id_fkey(nombre)),enlaces(tipo,estado,token,vence,canales,creado),inspector:usuarios!visitas_inspector_id_fkey(nombre,tipo_inspector,agencia:agencias(nombre)))&order=numero&riesgos.order=creado.asc,descripcion.asc').catch(function () { return getTodo('casos?' + filtroCx('id') + 'select=id,numero,grupo_ramo,ramo,estado,subestado,asegurado,origen,creado,datos,sla_vence,responsable:usuarios!casos_responsable_id_fkey(nombre),riesgos(id,descripcion,datos,composicion,suma_asegurada,creado),visitas(estado,inicio,fin,llegada,modalidad,origen,agendado_en,direccion,creado,plantilla,riesgo_ids,lugar,fuera_cobertura,no_inspeccionados,motivo_cierre,riesgos_enviados,ofertas_red(estado,origen,desde,hasta,minutos,nota,vence,inspector:usuarios!ofertas_red_inspector_id_fkey(nombre)),enlaces(tipo,estado,token,vence,canales,creado),inspector:usuarios!visitas_inspector_id_fkey(nombre,tipo_inspector,agencia:agencias(nombre)))&order=numero&riesgos.order=creado.asc,descripcion.asc'); }).catch(function () { return getTodo('casos?' + filtroCx('id') + 'select=id,numero,grupo_ramo,ramo,estado,subestado,asegurado,origen,creado,datos,sla_vence,responsable:usuarios!casos_responsable_id_fkey(nombre),riesgos(id,descripcion,datos,composicion,suma_asegurada,creado),visitas(estado,inicio,fin,llegada,modalidad,origen,agendado_en,direccion,creado,plantilla,riesgo_ids,lugar,fuera_cobertura,no_inspeccionados,motivo_cierre,ofertas_red(estado,origen,desde,hasta,minutos,nota,vence,inspector:usuarios!ofertas_red_inspector_id_fkey(nombre)),enlaces(tipo,estado,token,vence,canales,creado),inspector:usuarios!visitas_inspector_id_fkey(nombre,tipo_inspector,agencia:agencias(nombre)))&order=numero&riesgos.order=creado.asc,descripcion.asc'); }); }); },
    function () { return getTodo('eventos?' + filtroCx('caso_id') + 'select=caso_id,hora,accion,detalle,rol,actor_tipo,actor:usuarios!eventos_actor_id_fkey(nombre)&order=hora'); },
    function () { return get('usuarios?select=nombre,tipo_inspector,estado,datos,tipo_identificacion,identificacion,agencia:agencias(nombre,ruc)&rol=eq.Inspector&estado=eq.Activo&order=nombre').catch(function () { return get('usuarios?select=nombre,tipo_inspector,estado,datos,agencia:agencias(nombre)&rol=eq.Inspector&estado=eq.Activo&order=nombre'); }).catch(function (e) { console.warn('[SIRIUS] inspectores:', e.message); return null; }); },
    function () { return getTodo('usuarios?select=nombre,email,rol,tipo_inspector,estado,datos,auth_id,tipo_identificacion,identificacion,sucursal,agencia:agencias(nombre,ruc)&order=nombre').catch(function () { return getTodo('usuarios?select=nombre,email,rol,tipo_inspector,estado,datos,auth_id,tipo_identificacion,identificacion,agencia:agencias(nombre,ruc)&order=nombre'); }).catch(function () { return getTodo('usuarios?select=nombre,email,rol,tipo_inspector,estado,datos,auth_id,agencia:agencias(nombre)&order=nombre'); }).catch(function (e) { console.warn('[SIRIUS] usuarios:', e.message); return null; }); },
    function () { return getTodo('agencias?select=nombre,estado,ruc,razon_social,nombre_comercial&order=nombre').catch(function () { return getTodo('agencias?select=nombre,estado&order=nombre'); }).catch(function (e) { console.warn('[SIRIUS] agencias:', e.message); return null; }); },
    function () { return rpc('liq_honorarios', {}).then(function (rows) { return Array.isArray(rows) ? rows.map(function (x) {   // SQL 53b: con los datos del caso aunque el usuario no vea los casos
          return { id: x.id, estado: x.estado, aprobacion: x.aprobacion, calculo: x.calculo, servicio: x.servicio, concepto: x.concepto, ajuste: x.ajuste, subtotal: x.subtotal, liquidacion_id: x.liquidacion_id, factura_id: x.factura_id, proveedor_tipo: x.proveedor_tipo,
            fecha_inspeccion: x.fecha_inspeccion, visita_id: x.visita_id, _ref: x.riesgo_ref, inspector: x.inspector, agencia: x.agencia, visita: { modalidad: x.modalidad },
            riesgo: { id: null, descripcion: x.bien, datos: { placa: x.placa || '' }, _bien: x.bien, _estado: x.estado_riesgo || null, _veredicto: x.veredicto || null,   /* SQL 84 · DEC-271 */
              caso: { numero: x.caso, ramo: x.ramo, grupo_ramo: x.grupo, estado: x.estado_caso, asegurado: { nombre: x.asegurado }, datos: { sucursal: x.sucursal, linea: x.linea, orden: x.orden } } } }; }) : rows; })
        .catch(function () { return getTodo('honorarios?select=id,estado,aprobacion,calculo,servicio,concepto,ajuste,subtotal,liquidacion_id,factura_id,proveedor_tipo,fecha_inspeccion,visita_id,riesgo:riesgos(id,descripcion,datos,creado,caso:casos(id,numero,ramo,grupo_ramo,estado,asegurado,datos)),inspector:usuarios!honorarios_inspector_id_fkey(nombre,identificacion),agencia:agencias(nombre,ruc),visita:visitas(modalidad,creado,caso_id)&riesgo_id=not.is.null&order=fecha_inspeccion').catch(function () { return getTodo('honorarios?select=id,estado,aprobacion,calculo,ajuste,subtotal,liquidacion_id,factura_id,proveedor_tipo,fecha_inspeccion,visita_id,riesgo:riesgos(id,descripcion,datos,creado,caso:casos(id,numero,ramo,grupo_ramo,estado,asegurado,datos)),inspector:usuarios!honorarios_inspector_id_fkey(nombre,identificacion),agencia:agencias(nombre,ruc),visita:visitas(modalidad,creado,caso_id)&riesgo_id=not.is.null&order=fecha_inspeccion'); }).catch(function (e) { console.info('[SIRIUS] honorarios (SQL 53):', e.message); return null; }); }); },
    function () { return getTodo('liquidaciones?select=id,numero,version,estado,proveedor_tipo,observaciones,motivo,subtotal,iva,total,factura_id,versiones,historial,periodo,creado,agencia:agencias(nombre,ruc),usuario:usuarios(nombre,identificacion)&numero=not.is.null&order=numero').catch(function () { return getTodo('liquidaciones?select=id,numero,version,estado,proveedor_tipo,observaciones,motivo,subtotal,iva,total,factura_id,versiones,historial,agencia:agencias(nombre,ruc),usuario:usuarios(nombre,identificacion)&numero=not.is.null&order=numero'); }).catch(function () { return null; }); },
    function () { return getTodo('facturas?select=id,proveedor_tipo,clave,numero,fecha,sri,liquidaciones,honorarios,subtotal,estado,motivo,pago,historial,creado,agencia:agencias(nombre,ruc),usuario:usuarios(nombre,identificacion)&order=creado').catch(function () { return getTodo('facturas?select=id,proveedor_tipo,clave,numero,fecha,sri,liquidaciones,honorarios,subtotal,estado,motivo,pago,historial,agencia:agencias(nombre,ruc),usuario:usuarios(nombre,identificacion)&order=creado'); }).catch(function () { return null; }); },
    function () { return getTodo('garantias?select=id,caso,riesgo,codigo,titulo,texto,ramo,prioridad,plazo_dias,vence,estado,origen,respaldo,cumplida_en,ampliaciones,endosos,historial&order=id').catch(function () { return null; }); },
    function () { return get('notificaciones?select=id,regla,canal,destinatario,estado,contenido,enviado_en,error,asunto,plantilla,destinatario_nombre,rol_destino,requiere_aprobacion,aprobado_por,aprobado_en,intentos,creado,caso:casos(numero)&order=creado.desc&limit=300').catch(function () { return get('notificaciones?select=id,regla,canal,destinatario,estado,contenido,enviado_en,error,caso:casos(numero)&order=enviado_en.desc&limit=300'); }).catch(function () { return get('notificaciones?select=id,regla,canal,destinatario,estado,contenido,enviado_en,caso:casos(numero)&order=enviado_en.desc&limit=300'); }).catch(function () { return null; }); },
    function () { return CX.usuario && CX.usuario.email ? get('notificaciones?select=id,regla,estado,asunto,contenido,creado,rol_destino,caso:casos(numero)&canal=eq.App&destinatario=eq.' + encodeURIComponent(String(CX.usuario.email).toLowerCase()) + '&order=creado.desc&limit=60').catch(function () { return null; }) : Promise.resolve(null); }
  ];
  function cargarCasos0() {
    return Promise.all(CONSULTAS_CASOS.map(cx10Pedir)).then(function (res) { res = cx10Casos(res);   // CX-10
      var casos = res[0], evs = res[1], porCaso = {};
      if (Array.isArray(res[3])) CX.usuarios = res[3].map(function (u) { var d = u.datos || {}, t = String(u.tipo_inspector || '').toLowerCase(), al = d.alcance || {};
        return { nombre: u.nombre, email: u.email, rol: u.rol, roles: Array.isArray(d.roles) && d.roles.length ? d.roles : [u.rol],
                 tipo: u.agencia ? 'Agencia' : t === 'independiente' ? 'Independiente' : 'Interno', tipoInspector: t || null, agencia: u.agencia ? u.agencia.nombre : null,
                 estado: u.estado || 'Activo', celular: d.celular || '', alcance: { sucursales: Array.isArray(al.sucursales) ? al.sucursales : [], grupos: Array.isArray(al.grupos) ? al.grupos : [] },
                 vinculado: !!u.auth_id,   // R-5c · SQL 76: la cobertura, las zonas y la operación ya no salen de la ficha (las pone ponerRedEnUsuarios desde la Red)
                 historial: Array.isArray(d.historial) ? d.historial : [], tipoIdentificacion: u.tipo_identificacion || null, identificacion: u.identificacion || null,
                 agenciaRuc: u.agencia && u.agencia.ruc ? u.agencia.ruc : null,
                 sucursal: u.sucursal || (Array.isArray(al.sucursales) && al.sucursales[0] && al.sucursales[0] !== 'Todas' ? al.sucursales[0] : '') || '',   // SQL 62: todos los campos de la ficha única
                 }; });   // P-6f-0g · DEC-233 (historial: lo que guarda la base) · P-6f-b · DEC-214
      if (Array.isArray(res[4])) CX.agencias = res[4].map(function (a) { return { nombre: a.nombre, estado: a.estado || 'Activa', ruc: a.ruc || null, razonSocial: a.razon_social || a.nombre, nombreComercial: a.nombre_comercial || null }; });   // P-6f-b · DEC-214
      if (Array.isArray(res[5])) {   // P-6g · SQL 53 · DEC-247/248/249: contrato de SiriusLiqProceso
        var provDe = function (tipo, ag, us) { return tipo === 'agencia' ? { tipo: 'agencia', nombre: ag ? ag.nombre : '', identificacion: ag ? ag.ruc || '' : '' } : { tipo: 'inspector', nombre: us ? us.nombre : '', identificacion: us ? us.identificacion || '' : '' }; };
        var nVis = {};
        CX.honorarios = res[5].map(function (h) { var r = h.riesgo || {}, k = r.caso || {}, d = r.datos || {}, kd = k.datos || {}, a = k.asegurado || {}, c = h.calculo || {}, aj = h.ajuste || null;
          var est = String(k.estado || '');
          return { id: h.id, _rid: r.id, caso: String(k.numero || ''), orden: kd.orden || kd.numeroOrden || '', visita: h.visita_id, riesgo: h._ref || String(k.numero || ''), placa: d.placa || '', bien: r._bien || (d.placa ? [d.marca, d.modelo, d.anio].filter(Boolean).join(' ') : (r.descripcion || '')),
            asegurado: a.nombre || '', linea: kd.linea || k.grupo_ramo || '', sucursal: kd.sucursal || '', ramo: k.grupo_ramo === 'Vehículos' ? 'Vehículos' : (k.ramo || ''), modalidad: (h.visita && h.visita.modalidad) || 'Presencial',
            fecha: h.fecha_inspeccion ? isoLocal(h.fecha_inspeccion) : null, estadoCaso: est, inspector: h.inspector ? h.inspector.nombre : '', inspectorId: h.inspector ? h.inspector.identificacion || '' : '',
            proveedor: provDe(h.proveedor_tipo, h.agencia, h.inspector), aprobacion: h.aprobacion === 'Preacordada' ? 'Preacordada' : 'Liquidación',
            calificacion: r._estado || r._veredicto ? (r._veredicto === 'No asegurable' ? 'No asegurable' : r._estado === 'Inspeccionado' ? 'Asegurable' : 'Pendiente de calificación')   /* SQL 84: por el veredicto del vehículo (DEC-271) */
              : /Calificado|Emitid|Asegurable/i.test(est) ? 'Asegurable' : /No asegurable|Rechaz/i.test(est) ? 'No asegurable' : 'Pendiente de calificación',
            servicio: h.servicio || 'inspeccion', concepto: h.concepto || '',   /* SQL 83 · DEC-275 */
            calculo: { modelo: c.modelo || null, lineas: Array.isArray(c.lineas) ? c.lineas : [], tarifario: c.tarifario || '', clase: c.clase || null, nivel: c.nivel || null, nivelSugerido: c.nivelSugerido || null, horasVisita: c.horasVisita != null ? +c.horasVisita : null, horasRedaccion: c.horasRedaccion != null ? +c.horasRedaccion : null,
              medidoVisita: c.medidoVisita != null ? +c.medidoVisita : null, medidoRedaccion: c.medidoRedaccion != null ? +c.medidoRedaccion : null, equipos: c.equipos != null ? +c.equipos : null, base: +(c.base || 0), ciudadBase: c.ciudadBase || null, ciudadVisita: c.ciudadVisita || null,
              enBase: c.enBase !== false, kmMedicion: c.kmMedicion || 'ida', km: +(c.km || 0), kmSugeridos: +(c.kmSugeridos || 0), valorKm: +(c.valorKm || 0), movilizacion: +(c.movilizacion || 0), subtotal: +(c.subtotal || 0) },
            ajuste: aj ? { nivel: aj.nivel || null, horasVisita: aj.horasVisita != null ? +aj.horasVisita : null, horasRedaccion: aj.horasRedaccion != null ? +aj.horasRedaccion : null, equipos: aj.equipos != null ? +aj.equipos : null, km: aj.km != null ? +aj.km : null, valor: aj.valor != null ? +aj.valor : null, comentario: aj.comentario || '' } : null,
            subtotal: +(h.subtotal || 0), estado: h.estado, liquidacionId: h.liquidacion_id || null, facturaId: h.factura_id || null }; });
        CX.liquidaciones = (res[6] || []).map(function (l) { return { id: l.id, numero: l.numero, version: l.version || 1, proveedor: provDe(l.proveedor_tipo, l.agencia, l.usuario), estado: l.estado,
            lineas: CX.honorarios.filter(function (h) { return h.liquidacionId === l.id; }).map(function (h) { return h.id; }),
            observaciones: (l.observaciones || []).map(function (o) { return { linea: o.linea, texto: o.texto || '', subtotalSugerido: o.subtotalSugerido == null ? null : +o.subtotalSugerido }; }),
            motivo: l.motivo || '', subtotal: +(l.subtotal || 0), iva: +(l.iva || 0), total: +(l.total || 0), facturaId: l.factura_id || null, versiones: (l.versiones || []).map(function (v) { return Object.assign({}, v, { cambios: Array.isArray(v.cambios) ? v.cambios : [] }, v.enviada ? { enviada: isoLocal(v.enviada) } : {}); }),   /* P-1d: hora de Ecuador */ historial: l.historial || [],
            periodo: l.periodo || '', creada: l.creado ? isoLocal(l.creado) : null, aprobada: aprobacionDe(l) }; });   // P-1d: período guardado y la aprobación tal como la escribe la base   // SQL 53c: cambios siempre como lista
        CX.facturas = (res[7] || []).map(function (f) { return { id: f.id, proveedor: provDe(f.proveedor_tipo, f.agencia, f.usuario), clave: f.clave, numero: f.numero, fecha: f.fecha, sri: f.sri || null,
            liquidaciones: f.liquidaciones || [], honorarios: f.honorarios || [], subtotal: +(f.subtotal || 0), estado: f.estado, motivo: f.motivo || '', pago: f.pago || null, historial: f.historial || [],
            creada: f.creado ? isoLocal(f.creado) : null, enPreparacion: f.estado === 'En preparación', devuelta: (f.sri && f.sri.devuelta) ? Object.assign({}, f.sri.devuelta, { fecha: f.sri.devuelta.fecha ? isoLocal(f.sri.devuelta.fecha) : null }) : null }; });   // SQL 86 · DEC-279 (hora de Ecuador)
      }
      if (Array.isArray(res[8])) CX.garantias = res[8].map(function (g) { return { id: g.id, caso: String(g.caso || ''), riesgo: g.riesgo || '', codigo: g.codigo || '', titulo: g.titulo, texto: g.texto || '', ramo: g.ramo || '',
          prioridad: g.prioridad || 'Media', plazoDias: g.plazo_dias, vence: g.vence || null, estado: g.estado, origen: g.origen, respaldo: g.respaldo || null, cumplidaEn: g.cumplida_en ? isoLocal(g.cumplida_en) : null,
          ampliaciones: g.ampliaciones || [], endosos: g.endosos || [], historial: g.historial || [] }; });   // P-6g-2 · SQL 55
      if (Array.isArray(res[9])) CX.notificacionesEnvio = res[9].map(function (n) { return { id: n.id, caso: n.caso ? String(n.caso.numero) : '', regla: n.regla || '', canal: n.canal || '', destinatario: n.destinatario || '',
          estado: n.estado === 'Simulado' ? 'Enviado' : n.estado, contenido: n.contenido || '', fecha: n.enviado_en ? isoLocal(n.enviado_en) : (n.creado ? isoLocal(n.creado) : null), error: n.error || null,
          asunto: n.asunto || '', plantilla: n.plantilla || null, destinatarioNombre: n.destinatario_nombre || '', rolDestino: n.rol_destino || '', simulado: n.estado === 'Simulado',
          requiereAprobacion: !!n.requiere_aprobacion, aprobadoPor: n.aprobado_por || null, aprobadoEn: n.aprobado_en ? isoLocal(n.aprobado_en) : null, intentos: n.intentos || 0 }; });   // N-1 · SQL 58: la cola real
      if (Array.isArray(res[10])) CX.avisos = res[10].map(function (a) { return { id: a.id, caso: a.caso ? String(a.caso.numero) : '', regla: a.regla || '', titulo: a.asunto || '', texto: a.contenido || a.asunto || '',
          fecha: a.creado ? isoLocal(a.creado) : null, leido: a.estado === 'Leído', rol: a.rol_destino || '' }; });   // N-1c · SQL 61: avisos de la campana (canal App) del usuario actual
      if (Array.isArray(res[2])) CX.inspectores = res[2].map(function (u) { var d = u.datos || {}, t = String(u.tipo_inspector || '').toLowerCase();
        return { nombre: u.nombre, tipo: t === 'agencia' ? 'Agencia' : t === 'independiente' ? 'Independiente' : 'Interno', agencia: u.agencia ? u.agencia.nombre : null,
                 estado: u.estado || 'Activo',   // R-5c: sin zonas ni cobertura de la ficha
                 tipoIdentificacion: u.tipo_identificacion || null, identificacion: u.identificacion || null, agenciaRuc: u.agencia && u.agencia.ruc ? u.agencia.ruc : null }; });   // P-6f-b · DEC-214 · G-2b · DEC-223: sin cobertura, el prototipo migra las zonas
      evs.forEach(function (e) { (porCaso[e.caso_id] = porCaso[e.caso_id] || []).push(e); });
      var nuevo = { casos: casos.map(function (k) { return aCaso(k, porCaso[k.id]); }), eventos: {} };
      if (Array.isArray(CX.honorarios)) CX.honorarios.forEach(function (x) { if (x._rid && RREF[x._rid]) x.riesgo = RREF[x._rid]; delete x._rid; });   // «50012-V1»
      casos.forEach(function (k) { var EN = enlacesDelCaso(k); nuevo.eventos[String(k.numero)] = (porCaso[k.id] || []).map(function (e) { return conEnlace(aEvento(e), e, EN); }); });   // CX-6: cada envío o reenvío de enlace lleva su enlace
      var E = window.SIRIUS_EJEMPLO, det = {}, idPorCaso = {}; if (E && E.detallesCasos) nuevo.casos.forEach(function (c) { if (E.detallesCasos[c.id]) det[c.id] = E.detallesCasos[c.id]; });
      casos.forEach(function (k) { idPorCaso[k.id] = String(k.numero); }); ID_POR_CASO = idPorCaso;   // CX-5c: para recargar solo las evidencias
      return cargarEvidencias(idPorCaso).catch(function (e) { console.warn('[SIRIUS] evidencias:', e.message); return { evidencias: CX.evidencias, controles: CX.controles, informes: CX.informes, calificaciones: CX.calificaciones }; }).then(function (ev) {
        nuevo.evidencias = ev.evidencias; nuevo.controles = ev.controles; nuevo.informes = ev.informes; nuevo.calificaciones = ev.calificaciones || {};
        nuevo.casos.forEach(function (c) { var inf = (ev.informes[c.id] || []).filter(function (x) { return x.criterio; }).slice(-1)[0]; if (inf) c.criterioInspector = { valor: inf.criterio.valor, comentario: inf.criterio.comentario || '', por: inf.criterio.por || '', hora: reloj(inf.criterio.hora) }; });
        var h = JSON.stringify([nuevo.casos, nuevo.eventos, ev.evidencias /* CX-10: la foto completa (estado, motivo, lectura), no solo cuántas hay: una foto excluida o leída no se veía hasta otro cambio */, ev.controles, ev.informes, ev.calificaciones]);
        if (h === huella) return false; huella = h; CX.casos = nuevo.casos; CX.eventos = nuevo.eventos; CX.detalles = det; CX.evidencias = ev.evidencias; CX.controles = ev.controles; CX.informes = ev.informes; CX.calificaciones = ev.calificaciones || {}; return true; });
    });
  }

  // G-2a2 · DEC-222: búsqueda de direcciones con OpenStreetMap (Nominatim). Se llama mientras se escribe: espera a que la persona
  // deje de escribir, hace como máximo una consulta por segundo (política de uso de Nominatim) y guarda lo ya buscado. Si no hay
  // respuesta o no encuentra nada, usa el diccionario de prueba del prototipo (SiriusUbicacion.buscarLocal).
  var GEO = { cache: {}, ultimo: 0, pend: null };
  function geoNorm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^(canton|distrito metropolitano de)\s+/, '').trim(); }
  function geoCiudad(nombres, cod) { var G = window.SIRIUS_GEOGRAFIA; if (!G || !G.ciudades) return cod || '';
    for (var i = 0; i < nombres.length; i++) { var n = geoNorm(nombres[i]); if (!n) continue;
      var c = G.ciudades.filter(function (x) { return x.estado !== 'INACTIVO' && (geoNorm(x.buscador) === n || geoNorm(x.nombre) === n); });
      if (c.length) return c[0].cod; }
    return cod || ''; }
  function geoTexto(x) { var a = x.address || {}, p = [[a.road, a.house_number].filter(Boolean).join(' '), a.neighbourhood || a.suburb || a.quarter, a.city || a.town || a.village || a.county].filter(Boolean);
    return p.length ? p.join(', ') : String(x.display_name || '').split(',').slice(0, 3).join(',').trim(); }
  function geoLocal(texto, cod) { var U = window.SiriusUbicacion; try { return U && typeof U.buscarLocal === 'function' ? U.buscarLocal(texto, cod) : []; } catch (e) { return []; } }
  // 19/12/2026 · CX-18 · SQL 235 (sirius-mapas v2.3): la búsqueda de direcciones va por el servidor (accion 'buscar': Esri «sin guardar» y, de respaldo,
  //   OpenStreetMap), nunca desde el navegador. Nominatim no permite autocompletar desde el navegador; con la búsqueda en el servidor la llave de Esri
  //   queda en Secrets. Misma forma de respuesta: [{ texto, ciudad, punto: [lat, lng], proveedor }]; CX.ultimaAtribucion dice de qué proveedor vino.
  //   Letras mínimas: SIRIUS_MAPAS_BASE.busqueda.minCaracteres (4). Sin sesión o con error: la búsqueda local de SiriusUbicacion.
  CX.ultimaAtribucion = '';
  //   Tercer argumento opcional { cerca: [lat, lng] | { lat, lng }, max } (RG-12a: el centro del mapa y el tope de resultados).
  CX.buscarDireccion = function (texto, cod, op) { var q = String(texto || '').trim(), B = (window.SIRIUS_MAPAS_BASE || {}).busqueda || {}, min = +B.minCaracteres || 4; op = op || {};
    var cc = op.cerca, cer = Array.isArray(cc) && cc.length === 2 ? { lat: +cc[0], lng: +cc[1] } : (cc && isFinite(+cc.lat) && isFinite(+cc.lng) ? { lat: +cc.lat, lng: +cc.lng } : null), mx = +op.max || 0;
    if (q.length < min) return Promise.resolve([]);
    var G = window.SIRIUS_GEOGRAFIA;
    var clave = q.toLowerCase() + '|' + (cod || '') + '|' + (cer ? cer.lat.toFixed(2) + ',' + cer.lng.toFixed(2) : '') + '|' + mx; if (GEO.cache[clave]) return Promise.resolve(GEO.cache[clave]);
    return new Promise(function (res) {
      if (GEO.pend) { clearTimeout(GEO.pend.t); GEO.pend.res(null); }
      var p = { res: res }; GEO.pend = p;
      p.t = setTimeout(function () { GEO.pend = null; GEO.ultimo = Date.now();
        var ctr = G && G.centros && cod ? G.centros[cod] : null;   // la ciudad solo da preferencia; la búsqueda es en todo el Ecuador
        if (typeof CX.funcion !== 'function') { res(geoLocal(q, cod)); return; }
        CX.funcion('sirius-mapas', { accion: 'buscar', texto: q, cerca: cer || (ctr ? { lat: ctr[0], lng: ctr[1] } : null) }).then(function (d) {
          var out = (d && Array.isArray(d.resultados) ? d.resultados : []).map(function (x) { var partes = String(x.texto || '').split(',').map(function (t) { return t.trim(); });
            return { texto: String(x.texto || ''), ciudad: geoCiudad(partes.slice(1), cod), punto: [+(+x.lat).toFixed(6), +(+x.lng).toFixed(6)], tipo: x.tipo || '', puntaje: x.puntaje != null ? x.puntaje : null, proveedor: d.proveedor || '' }; })
            .filter(function (x) { return isFinite(x.punto[0]) && isFinite(x.punto[1]); });
          if (mx > 0) out = out.slice(0, mx);
          CX.ultimaAtribucion = out.length ? (d.atribucion || '') : '';
          if (!out.length) out = geoLocal(q, cod); GEO.cache[clave] = out; res(out);
        }, function () { res(geoLocal(q, cod)); });
      }, Math.max(300, 1100 - (Date.now() - GEO.ultimo)));
    }).then(function (r) { return r === null ? [] : r; });   // una búsqueda reemplazada por otra más nueva devuelve []
  };
  // 29/11/2026 · UB-1 (DEC-319): dirección, cantón y provincia de un punto (búsqueda inversa en OpenStreetMap), para la «Ubicación de la inspección».
  // CX.direccionDe(lat, lng) → { texto, ciudad (COD_CANTON), canton, provincia, codProvincia, punto, fuente }. Misma pauta que buscarDireccion: 1 consulta por
  // segundo y memoria. Sin respuesta del servicio, el cantón cuyo centro está más cerca (SIRIUS_GEOGRAFIA.centros) y el texto vacío: nunca queda sin cantón.
  function geoCercano(lat, lng) { var G = window.SIRIUS_GEOGRAFIA, mejor = null, dm = 1e9; if (!G || !G.centros) return null;
    Object.keys(G.centros).forEach(function (cod) { var c = G.centros[cod]; if (!c) return; var d = Math.pow(c[0] - lat, 2) + Math.pow((c[1] - lng) * Math.cos(lat * Math.PI / 180), 2); if (d < dm) { dm = d; mejor = cod; } });
    return mejor; }
  function geoNombres(cod) { var G = window.SIRIUS_GEOGRAFIA || {}, c = (G.ciudades || []).find(function (x) { return x.cod === cod; }) || null, pv = c ? (G.provincias || []).find(function (x) { return x.cod === c.prov; }) : null;
    return { canton: c ? c.nombre : '', provincia: pv ? pv.nombre : '', codProvincia: c ? c.prov : '' }; }
  CX.direccionDe = function (lat, lng) { lat = +lat; lng = +lng; if (!isFinite(lat) || !isFinite(lng)) return Promise.resolve(null);
    var clave = 'rev|' + lat.toFixed(5) + ',' + lng.toFixed(5); if (GEO.cache[clave]) return Promise.resolve(GEO.cache[clave]);
    var armar = function (texto, cod, fuente) { var n = geoNombres(cod); return { texto: texto || '', ciudad: cod || '', canton: n.canton, provincia: n.provincia, codProvincia: n.codProvincia, punto: [+lat.toFixed(6), +lng.toFixed(6)], fuente: fuente, porConfirmar: fuente !== 'OpenStreetMap' }; };   // sin el servicio, el cantón queda «por confirmar»
    return new Promise(function (res) { setTimeout(function () { GEO.ultimo = Date.now();
      fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=17&accept-language=es&lat=' + lat + '&lon=' + lng, { headers: { Accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (x) {
          if (!x || x.error) { res(armar('', geoCercano(lat, lng), 'Cantón más cercano')); return; }
          var ad = x.address || {}, cod = geoCiudad([ad.city, ad.town, ad.municipality, ad.county, ad.village], '') || geoCercano(lat, lng);
          var out = armar(geoTexto(x), cod, 'OpenStreetMap'); GEO.cache[clave] = out; res(out);
        }, function (e) { console.warn('[SIRIUS] búsqueda inversa no disponible:', e && e.message); res(armar('', geoCercano(lat, lng), 'Cantón más cercano')); });
    }, Math.max(0, 1100 - (Date.now() - GEO.ultimo))); });
  };
  herramientas();   // V-3c: desde que hay sesión, antes de que una pantalla (la Sala virtual con ?sala=) pregunte por CX.rpc
  CX.listo = get('usuarios?select=nombre,email,rol,tipo_inspector,datos,identificacion,agencia:agencias(nombre,ruc)&auth_id=eq.' + (sesion.user && sesion.user.id)).catch(function () { return get('usuarios?select=nombre,email,rol,tipo_inspector,datos,agencia:agencias(nombre)&auth_id=eq.' + (sesion.user && sesion.user.id)); })
    .then(function (us) {
      var u = us && us[0]; if (!u) { salir('Tu correo no está habilitado en SIRIUS.'); throw new Error('sin usuario'); }
      var roles = (u.datos && u.datos.roles) || [u.rol]; if (roles.indexOf(u.rol) < 0) roles.unshift(u.rol);
      CX.usuario = { nombre: u.nombre, email: u.email, correo: u.email, rol: u.rol, roles: roles, tipoInspector: u.tipo_inspector, agencia: u.agencia ? u.agencia.nombre : null,
        agenciaRuc: u.agencia && u.agencia.ruc ? u.agencia.ruc : null, identificacion: u.identificacion || null, tipo: u.agencia ? 'Agencia' : String(u.tipo_inspector || '').toLowerCase() === 'independiente' ? 'Independiente' : 'Interno' };   // P-6g: el proveedor de Liquidaciones (agencia por RUC o independiente)
      var origenes = get('configuracion?select=clave,version,origen,creado&vigente=is.true').then(function (fs) { (fs || []).forEach(function (x) { ORIGEN[x.clave] = { origen: x.origen, version: x.version, creado: x.creado }; }); })
        .catch(function (e) { console.warn('[SIRIUS] origen de la configuración no disponible:', e.message); });
      return Promise.all([Promise.all([rpc('configuracion_vigente', {}), origenes]).then(function (r) { CONFIG = r[0] || {}; Object.keys(ARCH).forEach(aplicar); aplicarEspeciales(); evento('*'); })
        .catch(function (e) { console.warn('[SIRIUS] configuración de la base no disponible:', e.message); }), cx10Marca().then(function () { return cargarCasos(); })]);   // CX-10: el número del registro antes de leer
    })
    .then(function () { herramientas(); avisar(); iniciarLecturas(); huellaBase().then(function (o) { if (o) { HUELLA = JSON.stringify(o); HUELLA_OBJ = o; COMPLETA = Date.now(); } });   // CX-5
      var RC = cx10Cfg(); if (+RC.huellaSeg >= 2) HUELLA_MS = +RC.huellaSeg * 1000; if (+RC.completaMin >= 1) COMPLETA_MS = +RC.completaMin * 60000;   // CX-10 · SIRIUS_RENDIMIENTO
      var vuelta = function () { sondeo(false).then(function (c) { if (c) avisar(); }).catch(function (e) { if (e.message === 'sesion') salir('Tu sesión venció. Ingresa de nuevo.'); }); };
      setInterval(vuelta, HUELLA_MS);   // CX-5c: cada 5 s (solo la huella; recarga si algo cambió)
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && Date.now() - ULT_SONDEO > HUELLA_MS) vuelta(); }); })
    .catch(function (e) { if (e.message === 'sesion') salir('Tu sesión venció. Ingresa de nuevo.'); else { console.error('[SIRIUS] conexión:', e); aviso('no se pudieron leer los casos (' + String(e.message || e).slice(0, 220) + ')'); } });
})();
