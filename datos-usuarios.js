// SIRIUS · Usuarios, roles, permisos, agencias e invitaciones (v2.4 · version 1.9 · provisional · etapa V-2 · 09/12/2026)
// v2.4 · version 1.9 (etapa V-2 · Fase V · DEC-181): acción «Conducir la inspección virtual» (grupo «Informe»: Inspector, lo propio —conduce sus visitas virtuales, captura y cierra—;
//       Administrador, Coordinador de inspecciones, Ejecutivo de inspecciones y Suscriptor, Ver —entran como observadores, sin capturar ni cerrar—). `version` pasa de 1.8 a 1.9.
// v2.3 · version 1.8 (etapa IR-1 · DEC-372): acción «Ver el resultado de sus casos (controles, calificación y PDF)» (grupo «Informe»: Administrador ve; Inspector y Control de calidad (agencia), lo propio):
//       solo lectura de los casos de sus visitas (inspector) o de los inspectores de su agencia (Control de calidad). La propiedad `version` pasa de 1.7 a 1.8, por encima
//       de la publicada en la base, para que la base no pise el cambio (regla de los archivos de configuración vigilados).
// v2.2 (etapa R-4 · DEC-262): `fichaInspector` (textos de la ficha del inspector: «Operación (solo lectura)», «Vínculo: tipo y agencia» y el alcance de trabajo de quien solo es Inspector).
//       La propiedad `version` pasa de 1.5 a 1.7: por encima de la publicada en la base, para que la base no pise el cambio (regla de los archivos de configuración vigilados).
// v2.1 (etapa R-3a · DEC-262): acción «Gestionar la red de inspectores» (grupo «Red de inspectores»: Administrador y Coordinador de inspecciones, Editar);
//       el rol «Gestor de inspecciones» está pendiente de definir.
// v2.0 (etapa C2-19 · DEC-198): acción «Ver los controles y confirmar que se vieron» (Administrador edita; inspector y Control de calidad, lo propio);
//       «Calificar nivel 1» incluye revisar los controles del caso: Control de calidad e inspector ya no los marcan.
// v1.9 (etapa C2-5): el Administrador puede todas las acciones (Liquidar honorarios y Aprobar cambios de cuenta bancaria en Aprobar).
// v1.8 (etapa C2-3 · DEC-180): rol del sistema «Control de calidad (agencia)» (usuario de la agencia: ve y completa los informes de los inspectores
//       de su agencia, los devuelve al inspector y ve sus evidencias; no califica, no coordina y no ve otras agencias) con Patricia Andrade (Eurosurvey);
//       acciones «Completar el informe», «Devolver el informe al inspector» y «Ver evidencias de campo»; opción de la agencia
//       `operacion.completaInspector` («Sus inspectores completan su propio informe») con su historial.
// v1.7: acciones «Ver y configurar las tarifas a sus inspectores y las cuentas bancarias» (Usuarios y roles › Agencias y ficha de los independientes:
//       Administrador edita, Finanzas de agencia lo propio, Coordinador y Finanzas ven) y «Aprobar cambios de cuenta bancaria» (Finanzas · DEC-174).
// v1.6: inspectores de la red Mauricio Endara (Eurosurvey) y Sofía Arteaga (Inspecciones Andinas); `dispositivos` de la app del inspector
//       (celular de confianza registrado en el primer ingreso; el Administrador lo revoca desde la ficha · DEC-173).
// v1.5: `niveles` y `accionesInfo` (niveles válidos y explicación corta de cada acción) para la pantalla Roles y permisos de un rol a la vez;
//       el Monitor del proceso pasa a DEC-170 (DEC-168 es la placa o el VIN con carácter dudoso).
// v1.4: acción «Ver el monitor del proceso» (Administración › Flujo y SLA › Monitor · DEC-170): Administrador y Coordinador.
// v1.3: rol «Finanzas de agencia» (Carla Ponce, Eurosurvey) y acciones «Aprobar honorarios» y «Validar honorarios y facturas de
//       la agencia» según SIRIUS_HONORARIOS.facultades (DEC-138).
// v1.2: acciones «Ver agenda» y «Ver reportes» en la matriz (antes se sumaban en memoria en sirius-usuarios.js).
// v1.1: dominio de la compañía asur.ec.
// Fuente única de: usuarios (incluye el estado de la conexión de Gmail, que antes estaba en SIRIUS_NOTIFICACIONES),
// roles con su matriz de permisos (anexo 1), agencias de inspección, invitaciones y políticas de acceso.
// Las facultades del inspector siguen en Niveles de calificación (BO-21); aquí solo se enlazan. Decisiones: DEC-113 (actualizada), DEC-128 a DEC-130.
(function () {
  const U = {
    version: '1.9', vigencia: 'Provisional', compania: 'Aseguradora del Sur', dominio: 'asur.ec',
    // ---------- Ficha del inspector (etapa R-4 · DEC-262): la cobertura y la operación son de Red de inspectores; aquí solo se ven ----------
    fichaInspector: {
      operacion: { titulo: 'Operación (solo lectura)', boton: 'Abrir en Red de inspectores', nota: 'La gestiona el negocio (permiso «Gestionar la red de inspectores»). Desde aquí no se edita.',
        sinPermiso: 'Tu rol no gestiona la red de inspectores: la operación se ve aquí y se cambia en Red de inspectores.', sinDatos: 'La red de inspectores todavía no tiene la operación de este inspector. Se define en Red de inspectores.', nuevo: 'La cobertura y la operación se asignan en Red de inspectores cuando el usuario activa su cuenta.' },
      vinculo: { titulo: 'Vínculo: tipo y agencia', nota: 'Se queda en Usuarios: el tipo y la agencia deciden qué datos puede ver y cómo se le paga.' },
      alcanceInspector: { principal: 'Alcance de trabajo: no aplica. Ve los casos de sus visitas.', secundaria: 'Para coordinadores y calificadores se elige aquí por sucursal y grupo de ramo.' }
    },
    // ---------- Acceso (DEC-113 actualizada, DEC-128) ----------
    acceso: {
      internos: { metodos: ['Google', 'Usuario y contraseña'], nota: 'Correo del dominio de la compañía; eligen cualquiera de los dos al entrar' },
      externos: { metodos: ['Usuario y contraseña'], segundoFactor: 'Código por correo en cada inicio de sesión desde un dispositivo nuevo', nota: 'Inspectores externos y de agencias' },
      contrasena: { minimo: 12, reglas: ['Al menos una mayúscula, una minúscula y un número', 'No puede contener el nombre ni el correo', 'Caduca a los 180 días'], bloqueo: '5 intentos fallidos bloquean la cuenta 15 minutos' },
      sesion: { inactividad: '30 minutos', aviso: '2 minutos antes de cerrar' },
    },
    invitacion: {
      validez: '72 horas', reenvios: 'Ilimitados; cada reenvío invalida el enlace anterior',
      pasos: [
        'El Administrador crea al usuario: queda «Invitado» y se envía la invitación por correo (canal de Notificaciones).',
        'El usuario abre el enlace. Interno: «Continuar con Google» (o crear contraseña). Externo o de agencia: crea su contraseña y confirma el código.',
        'Interno que entró con Google: SIRIUS pide autorización para enviar correos en su nombre, solo en los casos en los que participa o están a su cargo según el flujo y las reglas.',
        'Si autoriza, su Gmail queda «Conectada». Si no, puede usar SIRIUS igual; sus correos salen de la cuenta institucional y se abre la advertencia gmail_vencido en Conflictos.',
        'Al terminar, el usuario queda «Activo» y entra a su inicio por rol.',
      ],
      textoAutorizacion: 'SIRIUS enviará correos con tu cuenta solo para los casos en los que participas o que están a tu cargo (avisos de visitas, garantías, endosos y seguimientos). Puedes retirar este permiso desde Mi perfil cuando quieras.',
    },
    estadosUsuario: [
      { id: 'Invitado', badge: 'brand', nota: 'Invitación enviada y vigente' },
      { id: 'Invitación vencida', badge: 'warning', nota: 'Pasaron 72 horas; reenviar' },
      { id: 'Activo', badge: 'success' },
      { id: 'Suspendido', badge: 'danger', nota: 'No puede entrar; conserva sus casos (se reasignan con motivo)' },
      { id: 'Inactivo', badge: 'neutral', nota: 'Dado de baja; no se elimina para conservar la trazabilidad' },
    ],
    // ---------- Roles y permisos (anexo 1) ----------
    // C crea · V ve · E edita · A aprueba o decide · P solo lo propio o asignado · '' sin acceso. Roles del sistema: no se
    // eliminan; se pueden duplicar para crear roles propios y editar sus permisos (con motivo e impacto).
    roles: [
      { id: 'adm', nombre: 'Administrador', sistema: true }, { id: 'com', nombre: 'Ejecutivo comercial', sistema: true },
      { id: 'coo', nombre: 'Coordinador de inspecciones', sistema: true }, { id: 'ins', nombre: 'Inspector', sistema: true },
      { id: 'eje', nombre: 'Ejecutivo de inspecciones', sistema: true, nota: 'Calificador nivel 1' }, { id: 'sus', nombre: 'Suscriptor', sistema: true, nota: 'Calificador nivel 2' },
      { id: 'fin', nombre: 'Finanzas', sistema: true, nota: 'Solo Inicio y Liquidaciones' },
      { id: 'fag', nombre: 'Finanzas de agencia', sistema: true, nota: 'Usuario de la agencia: valida sus honorarios y facturas' },
      { id: 'cca', nombre: 'Control de calidad (agencia)', sistema: true, nota: 'Usuario de la agencia: completa los informes de sus inspectores' }, // etapa C2-3 · DEC-180
    ],
    acciones: [
      // [grupo, acción, adm, com, coo, ins, eje, sus, fin, fag, cca]
      // Etapa C2-5: el Administrador puede todas las acciones del sistema (liquidar y aprobar cambios de cuenta pasan de Ver a Aprobar; coordinar, completar y calificar ya estaban).
      ['Solicitudes', 'Crear solicitud manual', 'C', 'C', 'C', '', '', '', '', '', ''],
      ['Solicitudes', 'Ver bandeja de casos', 'V', 'P', 'V', 'P', 'P', 'P', '', '', ''],
      ['Coordinación', 'Coordinar visitas, reagendar, cambiar inspector, dividir, cancelar', 'E', '', 'E', '', '', '', '', '', ''],
      ['Coordinación', 'Registrar intento de contacto', 'E', '', 'E', '', '', '', '', '', ''],
      ['Coordinación', 'Cancelar caso por falta de datos o contacto', 'E', '', 'E', '', '', '', '', '', ''],
      ['Coordinación', 'Reaperturar caso cancelado', 'E', 'E', '', '', '', '', '', '', ''],
      ['Coordinación', 'Ver visitas', 'V', 'V', 'V', 'P', 'V', 'V', '', '', ''],
      ['Agenda', 'Ver agenda', 'V', 'V', 'E', 'P', 'V', 'V', '', '', ''],
      ['Red de inspectores', 'Gestionar la red de inspectores', 'E', '', 'E', '', '', '', '', '', ''], // R-3a · DEC-262: menú «Red de inspectores» (cobertura, operación, jornada y bloqueos). El rol «Gestor de inspecciones» está pendiente de definir.
      ['Informe', 'Registrar informe', 'E', '', '', 'P', 'P', '', '', '', ''],
      ['Informe', 'Determinar asegurabilidad desde el informe', '', '', '', 'P', '', '', '', '', ''],
      ['Informe', 'Completar el informe', 'E', '', '', 'P', 'P', '', '', '', 'P'], // etapa C2-3 · DEC-180 · P-6e-2 · DEC-207: el Ejecutivo de inspecciones completa (y califica) los de autoinspección con responsable Interno
      ['Informe', 'Devolver el informe al inspector', 'E', '', '', '', '', '', '', '', 'P'],
      ['Informe', 'Ver evidencias de campo', 'V', 'V', 'V', 'P', 'V', 'V', '', '', 'P'],
      ['Informe', 'Ver los controles y confirmar que se vieron', 'E', '', '', 'P', '', '', '', '', 'P'], // etapa C2-19 · DEC-198: «Ya los vi»; no cambia el estado de los controles
      ['Informe', 'Ver el resultado de sus casos (controles, calificación y PDF)', 'V', '', '', 'P', '', '', '', '', 'P'], // etapa IR-1 · DEC-372: solo lectura; quien califica no la usa
      ['Informe', 'Conducir la inspección virtual', 'V', '', 'V', 'P', 'V', 'V', '', '', ''], // etapa V-2 · DEC-181: P conduce sus visitas virtuales; V entra como observador
      ['Calificación', 'Calificar nivel 1', 'A', '', '', '', 'A', '', '', '', ''],
      ['Calificación', 'Calificar nivel 2 (dictamen final)', 'A', '', '', '', '', 'A', '', '', ''],
      ['Calificación', 'Marcar revisión de control como revisada', 'A', '', '', '', 'A', '', '', '', ''],
      ['Emisión', 'Crear orden de emisión (caso sin orden)', 'C', 'C', '', '', '', '', '', '', ''],
      ['Garantías', 'Adjuntar documento o respaldo de garantía', 'C', 'C', '', '', '', '', '', '', ''],
      ['Garantías', 'Marcar documento como cumplido o rechazar adjunto', 'A', '', '', '', 'A', 'A', '', '', ''],
      ['Garantías', 'Marcar garantía como cumplida o rechazar respaldo', 'A', '', '', '', 'A', '', '', '', ''],
      ['Garantías', 'Solicitar inspección de garantías', 'C', 'C', '', '', '', '', '', '', ''],
      ['Garantías', 'Solicitar ampliación de plazo o cierre', 'C', 'C', '', '', '', '', '', '', ''],
      ['Garantías', 'Aprobar ampliación de plazo', 'A', '', '', '', 'P', 'P', '', '', ''],
      ['Liquidaciones', 'Liquidar honorarios', 'A', '', '', 'P', '', '', 'A', 'P', ''],
      ['Liquidaciones', 'Aprobar honorarios', 'A', '', '', '', 'A', '', 'A', '', ''],
      ['Liquidaciones', 'Validar honorarios y facturas de la agencia', '', '', '', '', '', '', '', 'P', ''],
      ['Liquidaciones', 'Aprobar cambios de cuenta bancaria', 'A', '', '', '', '', '', 'A', '', ''],
      ['Reportes', 'Ver reportes', 'V', 'V', 'V', '', 'V', 'V', '', '', ''],
      ['Administración', 'Configurar formularios, niveles, facultades, reglas, catálogos, plantillas y notificaciones', 'E', '', '', '', '', '', '', '', ''],
      ['Administración', 'Gestionar usuarios, roles e invitaciones', 'E', '', '', '', '', '', '', '', ''],
      ['Administración', 'Ver y resolver conflictos de configuración', 'E', '', '', '', '', '', '', '', ''],
      ['Administración', 'Ver el monitor del proceso', 'V', '', 'V', '', '', '', '', '', ''],
      ['Administración', 'Ver y configurar las tarifas a sus inspectores y las cuentas bancarias', 'E', '', 'V', '', '', '', 'V', 'P', ''],
    ],
    // Niveles en el orden del selector y, por acción, los niveles válidos (además de «Sin acceso») con su explicación corta.
    niveles: [['', 'Sin acceso'], ['V', 'Ver'], ['P', 'Lo propio'], ['E', 'Editar'], ['A', 'Aprobar'], ['C', 'Crear']],
    accionesInfo: {
      'Crear solicitud manual': ['C', 'Nueva solicitud y carga masiva'],
      'Ver bandeja de casos': ['VP', 'Lo propio: solo los casos a su cargo'],
      'Coordinar visitas, reagendar, cambiar inspector, dividir, cancelar': ['E', 'Incluye el enlace de autoinspección: generar, reenviar, ampliar y revocar'],
      'Registrar intento de contacto': ['E', 'Queda en la cronología del caso'],
      'Cancelar caso por falta de datos o contacto': ['E', 'Pide motivo de catálogo; «Cliente no contesta» exige 3 intentos'],
      'Reaperturar caso cancelado': ['E', 'Solo motivos de coordinación y hasta 30 días'],
      'Ver visitas': ['VP', 'Lo propio: las visitas que le toca hacer'],
      'Ver agenda': ['VPE', 'Editar: mover visitas en la agenda'],
      'Gestionar la red de inspectores': ['E', 'Cobertura, operación, jornada y bloqueos de cada inspector, con motivo. Pendiente: el rol «Gestor de inspecciones» está por definir'],
      'Registrar informe': ['PE', 'Lo propio: los informes de sus visitas'],
      'Determinar asegurabilidad desde el informe': ['P', 'Solo con la facultad de la ficha del inspector'],
      'Completar el informe': ['PE', 'Lo propio: el inspector, los de sus visitas si le toca completarlos; Control de calidad, los de los inspectores de su agencia; el Ejecutivo de inspecciones, los de autoinspección con responsable Interno (completa y califica en un paso)'],
      'Devolver el informe al inspector': ['PE', 'Lo propio: los informes de los inspectores de su agencia · con motivo'],
      'Ver evidencias de campo': ['VP', 'Lo propio: las de sus casos o las de los inspectores de su agencia'],
      'Ver los controles y confirmar que se vieron': ['PE', 'Quien completa el informe ve los controles con su evidencia y confirma «Ya los vi»; no los marca Conforme ni Requiere acción'],
      'Ver el resultado de sus casos (controles, calificación y PDF)': ['VP', 'Lo propio: solo lectura de los casos de sus visitas (inspector) o de los inspectores de su agencia (Control de calidad)'],
      'Conducir la inspección virtual': ['VP', 'Lo propio: conduce sus visitas virtuales (captura y cierra). Ver: entra como observador, sin capturar ni cerrar'],
      'Calificar nivel 1': ['A', 'Incluye revisar los controles del caso (Conforme o Requiere acción, uno por uno o «Marcar todos como conformes»): solo el calificador · DEC-198'],
      'Calificar nivel 2 (dictamen final)': ['A', 'Dictamen del Suscriptor'],
      'Marcar revisión de control como revisada': ['A', 'Revisión de control por muestreo'],
      'Crear orden de emisión (caso sin orden)': ['C', 'Llama al BPM de Emisión'],
      'Adjuntar documento o respaldo de garantía': ['C', 'Seguimiento de garantías y endosos'],
      'Marcar documento como cumplido o rechazar adjunto': ['A', 'Garantías con documentos por validar'],
      'Marcar garantía como cumplida o rechazar respaldo': ['A', 'Garantías con respaldo por validar'],
      'Solicitar inspección de garantías': ['C', 'Pide la visita de verificación'],
      'Solicitar ampliación de plazo o cierre': ['C', 'Queda pendiente de aprobación'],
      'Aprobar ampliación de plazo': ['PA', 'Lo propio: las garantías de sus casos'],
      'Liquidar honorarios': ['VPA', 'Lo propio: «Mis honorarios»'],
      'Aprobar honorarios': ['A', 'Con facultad y tope en la ficha del usuario'],
      'Validar honorarios y facturas de la agencia': ['PA', 'Lo propio: los de su agencia'],
      'Ver reportes': ['V', 'Reportes del proceso'],
      'Configurar formularios, niveles, facultades, reglas, catálogos, plantillas y notificaciones': ['E', 'Formularios, catálogos, reglas, plantillas y notificaciones'],
      'Gestionar usuarios, roles e invitaciones': ['E', 'Usuarios y roles'],
      'Ver y resolver conflictos de configuración': ['E', 'Centro de conflictos'],
      'Ver el monitor del proceso': ['V', 'Administración › Flujo y SLA › Monitor'],
      'Aprobar cambios de cuenta bancaria': ['VA', 'Liquidaciones › Cuentas bancarias: aprueba o rechaza con motivo'],
      'Ver y configurar las tarifas a sus inspectores y las cuentas bancarias': ['VPE', 'Lo propio: las tarifas y la cuenta de su agencia (Usuarios y roles › Agencias)'],
    },
    // ---------- Agencias de inspección ----------
    // Etapa P-6f-b · DEC-214: cada agencia se identifica por su RUC (13 dígitos que terminan en 001, único), con razón social y nombre comercial;
    // cada usuario, por tipoIdentificacion (Cédula o Pasaporte) e identificacion, únicas en la compañía. Identificaciones de prueba (no son de personas reales).
    agencias: [
      // Etapa C2-3 · DEC-180: operacion.completaInspector («Sus inspectores completan su propio informe»). Aplica a los casos cuya visita termina
      // después del cambio (historial con desde). No: lo completa el Control de calidad de la agencia; Sí: el propio inspector en el back-office.
      { id: 'eurosurvey', nombre: 'Eurosurvey S.A.', razonSocial: 'Eurosurvey S.A.', nombreComercial: 'Eurosurvey', ruc: '1791456320001', ciudadBase: '1701', contacto: 'operaciones@eurosurvey.com.ec', logo: 'proveedor', estado: 'Activa', sucursales: ['Quito', 'Guayaquil'], operacion: { completaInspector: false, historial: [] } },
      { id: 'andinas', nombre: 'Inspecciones Andinas Cía. Ltda.', razonSocial: 'Inspecciones Andinas Cía. Ltda.', nombreComercial: 'Inspecciones Andinas', ruc: '1792788441001', ciudadBase: '1801', contacto: 'coordinacion@inspeccionesandinas.ec', logo: null, estado: 'Activa', sucursales: ['Ambato', 'Cuenca', 'Ibarra'], operacion: { completaInspector: true, historial: [{ fecha: '2026-10-14T09:10', desde: '2026-10-14T09:10', por: 'Andrea Salazar', de: false, a: true, motivo: 'La agencia no tiene Control de calidad; sus inspectores completan el informe en el back-office.' }] } },
      { id: 'pacifico', nombre: 'Peritajes del Pacífico S.A.', razonSocial: 'Peritajes del Pacífico S.A.', nombreComercial: 'Peritajes del Pacífico', ruc: '0992671543001', contacto: 'peritajes@pacifico.ec', logo: null, estado: 'Activa', sucursales: ['Guayaquil', 'Manta'], operacion: { completaInspector: false, historial: [] } },
    ],
    // ---------- Usuarios ----------
    // gmail: Conectada · Sin conectar · Permiso vencido · No aplica (externos). alcance: sucursales y grupos de ramo que ve.
    usuarios: [
      { nombre: 'Andrea Salazar', tipoIdentificacion: 'Cédula', identificacion: '0909991010', correo: 'andrea.salazar@asur.ec', celular: '0991234567', tipo: 'Interno', roles: ['Administrador', 'Coordinador de inspecciones'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-01T09:12', ultimoAcceso: '2026-10-18T19:55' },
      { nombre: 'Verónica Lema', tipoIdentificacion: 'Cédula', identificacion: '1709991028', correo: 'veronica.lema@asur.ec', celular: '0987451230', tipo: 'Interno', roles: ['Ejecutivo de inspecciones'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-01T10:40', ultimoAcceso: '2026-10-18T18:20' },
      { nombre: 'Daniela Ruiz', tipoIdentificacion: 'Cédula', identificacion: '1709991036', correo: 'daniela.ruiz@asur.ec', celular: '0984412598', tipo: 'Interno', roles: ['Ejecutivo de inspecciones'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-03T11:20', ultimoAcceso: '2026-10-17T17:05' },
      { nombre: 'Santiago Ortiz', tipoIdentificacion: 'Cédula', identificacion: '0909991044', correo: 'santiago.ortiz@asur.ec', celular: '0995528841', tipo: 'Interno', roles: ['Ejecutivo comercial'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-02T08:55', ultimoAcceso: '2026-10-18T16:40' },
      { nombre: 'Ricardo Almeida', tipoIdentificacion: 'Cédula', identificacion: '1709991051', correo: 'ricardo.almeida@asur.ec', celular: '0998815532', tipo: 'Interno', roles: ['Suscriptor'], alcance: { sucursales: 'Todas', grupos: ['Ramos Generales'] }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'Sin conectar', gmailDesde: null, ultimoAcceso: '2026-10-16T13:20', nota: 'Entra con contraseña; no autorizó Gmail' },
      { nombre: 'Rodrigo Salvador', tipoIdentificacion: 'Cédula', identificacion: '1709991069', correo: 'rodrigo.salvador@asur.ec', celular: '0991140027', tipo: 'Interno', roles: ['Suscriptor'], cargo: 'Gerencia técnica', alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-09-15T10:00', ultimoAcceso: '2026-10-17T10:05', nota: 'Autoriza emisiones por excepción' },
      { nombre: 'Mónica Ríos', tipoIdentificacion: 'Cédula', identificacion: '0909991077', correo: 'monica.rios@asur.ec', celular: '0983307719', tipo: 'Interno', roles: ['Finanzas'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Permiso vencido', gmailDesde: '2026-08-14T15:02', ultimoAcceso: '2026-10-15T09:30', nota: 'Debe volver a autorizar Gmail' },
      { nombre: 'Marco Tapia', tipoIdentificacion: 'Cédula', identificacion: '1709991085', correo: 'marco.tapia@asur.ec', celular: '0994471205', tipo: 'Interno', roles: ['Inspector'], alcance: { sucursales: ['Quito'], grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-01T08:00', ultimoAcceso: '2026-10-18T10:05', dispositivos: [{ id: 'DV-0142-1', nombre: 'Samsung Galaxy A35 · Chrome', registrado: '2026-10-01T08:20', ultimaConexion: '2026-10-18T10:05', desbloqueo: 'Huella', estado: 'Activo' }] },
      { nombre: 'Cristian Vaca', tipoIdentificacion: 'Cédula', identificacion: '1709991093', correo: 'cristian.vaca@asur.ec', celular: '0996632418', tipo: 'Interno', roles: ['Inspector'], alcance: { sucursales: ['Quito', 'Manta'], grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-01T08:10', ultimoAcceso: '2026-10-15T09:31' },
      { nombre: 'Paola Vinueza', tipoIdentificacion: 'Cédula', identificacion: '0909991101', correo: 'paola.vinueza@asur.ec', celular: '0992210384', tipo: 'Interno', roles: ['Inspector'], alcance: { sucursales: ['Guayaquil'], grupos: 'Todos' }, estado: 'Activo', acceso: 'Google', gmail: 'Conectada', gmailDesde: '2026-10-02T12:30', ultimoAcceso: '2026-10-16T15:12' },
      { nombre: 'Luis Andrade', tipoIdentificacion: 'Cédula', identificacion: '1709991119', ciudadBase: '2301', correo: 'luis.andrade.inspecciones@gmail.com', celular: '0987790341', tipo: 'Externo', roles: ['Inspector'], alcance: { sucursales: ['Quito', 'Ambato'], grupos: ['Vehículos', 'Ramos Generales'] }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-16T12:10', dispositivos: [{ id: 'DV-0031-1', nombre: 'Xiaomi Redmi Note 13 · Chrome', registrado: '2026-09-02T09:40', ultimaConexion: '2026-10-16T12:10', desbloqueo: 'PIN', estado: 'Activo' }] },
      { nombre: 'Diana Cárdenas', tipoIdentificacion: 'Cédula', identificacion: '1709991127', correo: 'diana.cardenas@eurosurvey.com.ec', celular: '0985514472', tipo: 'Agencia', agencia: 'eurosurvey', roles: ['Inspector'], alcance: { sucursales: ['Quito', 'Guayaquil'], grupos: ['Vehículos'] }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-14T11:40' },
      { nombre: 'Mauricio Endara', tipoIdentificacion: 'Cédula', identificacion: '0909991135', correo: 'mauricio.endara@eurosurvey.com.ec', celular: '0984417736', tipo: 'Agencia', agencia: 'eurosurvey', roles: ['Inspector'], alcance: { sucursales: ['Quito'], grupos: ['Vehículos', 'Ramos Generales'] }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-18T19:42', nota: 'Red de inspectores (DEC-172)', dispositivos: [{ id: 'DV-0044-1', nombre: 'Samsung Galaxy A54 · Chrome', registrado: '2026-10-05T07:58', ultimaConexion: '2026-10-18T19:42', desbloqueo: 'Huella', estado: 'Activo' }, { id: 'DV-0044-2', nombre: 'Motorola Moto G54 · Chrome', registrado: '2026-08-11T10:15', ultimaConexion: '2026-10-02T18:30', desbloqueo: 'PIN', estado: 'Activo', nota: 'Celular anterior' }] },
      { nombre: 'Sofía Arteaga', tipoIdentificacion: 'Cédula', identificacion: '1709991143', correo: 'sofia.arteaga@inspeccionesandinas.ec', celular: '0995520184', tipo: 'Agencia', agencia: 'andinas', roles: ['Inspector'], alcance: { sucursales: ['Quito', 'Ambato', 'Cuenca'], grupos: 'Todos' }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-17T16:05', nota: 'Red de inspectores (DEC-172)', dispositivos: [{ id: 'DV-0015-1', nombre: 'iPhone 13 · Safari', registrado: '2026-09-20T08:30', ultimaConexion: '2026-10-17T16:05', desbloqueo: 'Rostro', estado: 'Activo' }] },
      { nombre: 'Jorge Pazmiño', tipoIdentificacion: 'Cédula', identificacion: '1709991150', correo: 'jorge.pazmino@inspeccionesandinas.ec', celular: '0993348120', tipo: 'Agencia', agencia: 'andinas', roles: ['Inspector'], alcance: { sucursales: ['Ambato', 'Cuenca'], grupos: 'Todos' }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-13T16:25' },
      { nombre: 'Carla Ponce', tipoIdentificacion: 'Cédula', identificacion: '0909991168', correo: 'carla.ponce@eurosurvey.com.ec', celular: '0984470213', tipo: 'Agencia', agencia: 'eurosurvey', roles: ['Finanzas de agencia'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-17T15:40', nota: 'Valida los honorarios y las facturas de Eurosurvey' },
      { nombre: 'Patricia Andrade', tipoIdentificacion: 'Cédula', identificacion: '1709991176', correo: 'patricia.andrade@eurosurvey.com.ec', celular: '0983350917', tipo: 'Agencia', agencia: 'eurosurvey', roles: ['Control de calidad (agencia)'], alcance: { sucursales: 'Todas', grupos: 'Todos' }, estado: 'Activo', acceso: 'Usuario y contraseña', gmail: 'No aplica', ultimoAcceso: '2026-10-18T19:55', nota: 'Completa los informes de los inspectores de Eurosurvey' }, // etapa C2-3 · DEC-180
      // Ejemplos de invitación
      { nombre: 'Gabriela Torres', tipoIdentificacion: 'Cédula', identificacion: '1709991184', correo: 'gabriela.torres@asur.ec', celular: '0990012355', tipo: 'Interno', roles: ['Ejecutivo comercial'], alcance: { sucursales: ['Cuenca'], grupos: 'Todos' }, estado: 'Invitado', acceso: null, gmail: 'Sin conectar', invitado: ['Andrea Salazar', '2026-10-17T15:30'], vence: '2026-10-20T15:30' },
      { nombre: 'Pedro Lasso', tipoIdentificacion: 'Cédula', identificacion: '0909991192', correo: 'pedro.lasso@peritajes-pacifico.ec', celular: '0982261190', tipo: 'Agencia', agencia: 'pacifico', roles: ['Inspector'], alcance: { sucursales: ['Manta'], grupos: ['Ramos Generales'] }, estado: 'Invitación vencida', acceso: null, gmail: 'No aplica', invitado: ['Andrea Salazar', '2026-10-10T09:00'], vence: '2026-10-13T09:00' },
      { nombre: 'Renata Cobo', tipoIdentificacion: 'Cédula', identificacion: '0909991200', correo: 'renata.cobo@gmail.com', celular: '0993318842', tipo: 'Externo', roles: ['Inspector'], alcance: { sucursales: ['Quito'], grupos: ['Vehículos'] }, estado: 'Inactivo', acceso: null, gmail: 'No aplica', invitado: ['Andrea Salazar', '2026-10-05T10:00'], baja: ['Andrea Salazar', '2026-10-12T10:00', 'Invitación revocada: no llegó a activar la cuenta'], vence: null }, // P-6g-1e: Inactivo que nunca activó su cuenta
      { nombre: 'Felipe Andrade', tipoIdentificacion: 'Pasaporte', identificacion: 'PA4815162', correo: 'felipe.andrade@asur.ec', celular: '0997718462', tipo: 'Interno', roles: ['Coordinador de inspecciones'], alcance: { sucursales: ['Guayaquil'], grupos: 'Todos' }, estado: 'Inactivo', acceso: 'Google', gmail: 'Sin conectar', baja: ['Andrea Salazar', '2026-09-30T17:00', 'Salió de la compañía'] },
    ],
    reglas: [
      'Un usuario puede tener varios roles; el rol activo se cambia desde la barra superior.',
      'El correo es único y no cambia después de la invitación; un interno debe usar el dominio de la compañía.',
      'Suspender o dar de baja a alguien con casos a su cargo pide reasignarlos (Flujo y SLA › reasignación) antes de confirmar.',
      'Quitar un rol muestra el impacto: casos y pendientes que dejarán de estar a su cargo.',
      'Un usuario nunca se elimina: queda Inactivo para conservar la trazabilidad.',
      'Las facultades del inspector (determinar Asegurable o No asegurable) se configuran en Niveles de calificación y se muestran aquí en solo lectura con enlace.',
    ],
  };
  U.usuario = (nombre) => U.usuarios.find(u => u.nombre === nombre) || null;
  U.permiso = (rolNombre, accion) => { const i = U.roles.findIndex(r => r.nombre === rolNombre), a = U.acciones.find(x => x[1] === accion); return i < 0 || !a ? '' : a[2 + i]; };
  window.SIRIUS_USUARIOS = U;
})();
