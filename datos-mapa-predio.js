// SIRIUS · Administración › Mapa del predio y app: nombres de negocio, ayudas, unidades y rangos por defecto de los parámetros (v1.0 · etapa RG-6b · 17/12/2026;
//   v1.1 · RG-6b2: las gravedades guardan los valores de la base y de la app, «Aviso» y «Error», y «Error» se muestra como «Bloquea»; parámetro de la llave de las capas;
//   v1.2 · RG-6f: nombres de negocio para los parámetros de la app V8.6 que antes caían en «Avanzado» (zoom, espera del GPS del punto, precisión en rojo, origen de la clave,
//   foto del comprobante, uso de capa del mapa de la app, colores de las estructuras y formato de clave por municipio) y los dos grupos de «Avanzado»;
//   v1.3 · RG-6g · 17/12/2026: el mapa del predio se reparte según su naturaleza. Lo que captura la app (R.app, R.huellas, R.comprobante) ya no se edita en Administración:
//   se edita por versión del formulario (Formularios › «Mapa del predio» en los de Ubicación y «Fotos y GPS» en Pasos de foto: formulario y fotos, abajo). Administración
//   queda con dos pantallas (vistas): «Calidad de ubicación» (niveles A–E, validaciones, quién corrige y mismo predio, formato de clave catastral por municipio) y
//   «Mapas y capas» (capas, captura para el informe, tipos de estructura y colores); lo que la pantalla no conoce va en «Otros parámetros», plegado al final.)
// Los VALORES viven en la base: configuracion.SIRIUS_PREDIO_REGLAS y configuracion.SIRIUS_MAPAS_BASE (con la conexión, CX-13; en la base simulada, datos-cx-predio.js).
// Este archivo solo dice cómo se muestran: pestaña, nombre, ayuda breve, unidad, escala de la pantalla (p. ej. 0,25 → 25 %) y el rango razonable si la configuración no trae
// el suyo (la configuración manda: SIRIUS_PREDIO_REGLAS.rangos y SIRIUS_MAPAS_BASE.rangos, con la ruta del parámetro sin el nombre del objeto: 'app.fotos.extraPorPaso').
// Lo que la configuración trae y no está aquí se ve en «Avanzado» (si la base agrega un parámetro de la app, aparece solo).
// Rutas: R. = SIRIUS_PREDIO_REGLAS, M. = SIRIUS_MAPAS_BASE; '*' = cualquier clave en ese nivel.
// tipo: 'num' (por defecto), 'bool', 'texto', 'color', 'campo' (un campo del formulario vigente), 'seccion' (una sección), 'capa' (una capa), 'uso' (un uso de capa), 'validacion' (un código),
//   'lista' (opciones editables), 'objeto' (sus campos, en «campos»), 'colores' (tabla clave · color) y 'claves' (tabla de municipios con «Agregar»).
window.SIRIUS_MAPA_PREDIO_UI = {
  version: 1,
  claves: { R: 'SIRIUS_PREDIO_REGLAS', M: 'SIRIUS_MAPAS_BASE' },
  // RG-6g: las dos pantallas de Administración (vistas). objetos: los objetos de configuración que edita la vista; extra: rutas de otro objeto que también edita;
  //   sin: rutas de sus objetos que edita la otra vista. Lo de enFormulario no se edita en Administración (vive en cada versión del formulario).
  vistas: {
    calidad: { titulo: 'Calidad de ubicación', desc: 'Cómo se califica la ubicación del predio: los niveles A–E, las validaciones al guardar el mapa, quién lo corrige y el formato de la clave catastral. Cada cambio se publica como una versión nueva con su motivo.', tabs: ['niveles', 'validaciones', 'quien', 'claves'], objetos: ['R'], sin: ['R.coloresEstructura'] },
    mapas: { titulo: 'Mapas y capas', desc: 'Los mapas base que usan la app y el Back-office, la imagen del predio para el informe y el color de cada tipo de estructura. Cada cambio se publica como una versión nueva con su motivo.', tabs: ['capas', 'captura', 'estructuras'], objetos: ['M'], extra: ['R.coloresEstructura'] }
  },
  enFormulario: ['R.app', 'R.huellas', 'R.comprobante'],
  // Cómo se nombra cada objeto en el historial y en los avisos (sin nombres técnicos).
  nombres: { R: 'las reglas de ubicación del predio', M: 'los mapas y capas' },
  versionTxt: 'Versión {n} · publicada el {fecha} por {por}',
  tabs: [
    { id: 'niveles', l: 'Niveles A–E', intro: 'Qué tan bien quedó ubicado el predio. La app y el Back-office asignan el nivel con estas reglas.' },
    { id: 'validaciones', l: 'Validaciones', intro: 'Revisiones que corren al guardar el mapa del predio. «Aviso» deja continuar con la observación; «Bloquea» no deja guardar hasta corregir.' },
    { id: 'quien', l: 'Quién corrige y mismo predio', intro: 'Quién puede corregir el mapa del predio desde el Back-office y cuándo dos ubicaciones son el mismo predio.' },
    { id: 'claves', l: 'Formato de clave catastral por municipio', intro: 'Cuántos dígitos tiene la clave catastral en cada municipio. La validación de la clave catastral usa este formato.' },
    { id: 'capas', l: 'Capas del mapa', intro: 'Mapas base que usan la app y el Back-office. Las llaves de los proveedores viven solo en los secretos de Supabase: aquí se ve el nombre del secreto, nunca la llave.' },
    { id: 'captura', l: 'Captura para el informe', intro: 'La imagen del predio que se guarda para el Informe técnico y el PDF.' },
    { id: 'estructuras', l: 'Tipos de estructura y colores', intro: 'Los tipos de estructura que el inspector elige al dibujar cada huella y el color con que se ve cada uno en el mapa y en el informe.' }
  ],
  // Parámetros sueltos (una fila con su campo).
  params: {
    // RG-6f: lo que la app V8.6 usa y antes solo se veía en «Avanzado».
    'R.app.zoom': { l: 'Zoom inicial del mapa en la app', u: 'nivel', r: [10, 21], ayuda: 'Nivel de acercamiento con que la app abre el mapa del predio.' },
    'R.app.gpsEsperaSeg': { l: 'Espera del GPS para fijar el punto', u: 's', r: [5, 180], ayuda: 'Cuánto espera la app una posición con la precisión objetivo antes de fijar el punto del predio. La espera del GPS para cada foto está en Pasos de foto › «Fotos y GPS».' },
    'R.app.redSiPrecisionMayor': { l: 'Precisión en rojo desde', u: 'm', r: [10, 1000], ayuda: 'La app muestra la precisión del GPS en rojo cuando es peor que este valor.' },
    'R.app.usoMapa': { tipo: 'uso', l: 'Uso de capa del mapa de la app', vacio: 'El de siempre', ayuda: 'Las capas con este uso forman el mapa de la app. Vacío: la app usa sus capas de siempre.' },
    'R.coloresEstructura': { tab: 'estructuras', tipo: 'colores', l: 'Color de cada tipo de estructura', cols: ['Tipo de estructura', 'Color'], ayuda: 'Los tipos que el inspector elige al dibujar una huella y el color de su huella en el mapa y en el informe.', agregar: 'Agregar tipo', nuevo: 'Nuevo tipo de estructura', quitar: 'Quitar', colorNuevo: '#78716C', vacioErr: 'Escribe el nombre del tipo.', repetidoErr: 'El tipo «{tipo}» ya está en la lista.' },
    'R.app.precisionObjetivo': { l: 'Precisión objetivo del punto', u: 'm', r: [1, 100], ayuda: 'La app espera esta precisión del GPS antes de fijar el punto del predio.' },
    'R.app.fotos.extraPorPaso': { l: 'Fotos extra por paso', u: 'fotos', r: [0, 10], ayuda: 'Fotos adicionales que el inspector puede agregar en cada paso, además de las pedidas.' },
    'R.app.fotos.gpsEsperaSeg': { l: 'Espera del GPS para cada foto', u: 's', r: [5, 180], ayuda: 'Cuánto espera la app una posición con la precisión objetivo antes de tomar la mejor que tenga. La espera para fijar el punto del predio está en «Mapa del predio» (formularios de Ubicación).' },
    'R.app.fotos.gpsVigenciaSeg': { l: 'Vigencia de la posición', u: 's', r: [10, 600], ayuda: 'Una foto usa la última posición del GPS si no tiene más de este tiempo.' },
    'R.app.recorridoPasoM': { l: 'Distancia entre puntos del recorrido', u: 'm', r: [1, 50], ayuda: 'Cada cuántos metros guarda la app un punto al recorrer el perímetro.' },
    'R.app.recorridoPrecisionMax': { l: 'Precisión máxima del recorrido', u: 'm', r: [1, 100], ayuda: 'Los puntos con una precisión peor que esta no entran al recorrido.' },
    'R.app.distanciaCoordinacionAviso': { l: 'Aviso por distancia al punto de Coordinación', u: 'm', r: [10, 5000], ayuda: 'La app avisa si el inspector está más lejos que esto del punto confirmado en Coordinación.' },
    'R.app.puntoObligatorio': { tipo: 'bool', l: 'Punto del predio obligatorio', ayuda: 'Sin el punto, la app no deja enviar el informe.' },
    'R.app.loteObligatorio': { tipo: 'bool', l: 'Lote obligatorio', ayuda: 'Sin el lote dibujado, la app no deja enviar el informe.' },
    'R.app.huellasObligatorias': { tipo: 'bool', l: 'Huellas obligatorias', ayuda: 'Cada edificación de «Descripción constructiva» necesita su huella dibujada.' },
    'R.app.claveObligatoria': { tipo: 'bool', l: 'Clave catastral obligatoria', ayuda: 'La app pide la clave catastral del lote antes de enviar.' },
    'R.app.fuentesClave': { tipo: 'lista', l: 'Origen de la clave catastral', ayuda: 'Opciones que la app ofrece para decir de dónde salió la clave catastral.', agregar: 'Agregar opción', quitar: 'Quitar', vacioErr: 'Escribe la opción o quítala.', repetidaErr: 'Esta opción está repetida.' },
    'R.app.evidenciaClave': { tipo: 'objeto', l: 'Foto del comprobante predial', ayuda: 'La foto que la app pide como respaldo de la clave catastral: su nombre en el formulario y la etiqueta que ve el inspector.', campos: [{ k: 'nombre', l: 'Nombre' }, { k: 'etiqueta', l: 'Etiqueta' }] },
    'R.clavesMunicipio': { tab: 'claves', tipo: 'claves', l: 'Formato de clave catastral por municipio', ayuda: 'Cuántos dígitos tiene la clave catastral en cada municipio (código del municipio, cantón y los largos válidos, separados por coma).', cols: { codigo: 'Código', canton: 'Cantón', digitos: 'Dígitos' }, agregar: 'Agregar municipio', quitar: 'Quitar', vacia: 'Todavía no hay municipios con un formato propio.', r: [1, 30], codigoErr: 'Escribe el código del municipio.', repetidoErr: 'El código {codigo} está repetido.', digitosErr: 'Dígitos: números enteros entre 1 y 30, separados por coma.' },
    'R.app.linderos.alertaGrados': { l: 'Desvío de la brújula antes del aviso', u: '°', r: [5, 90], ayuda: 'Si la foto de un lindero mira más de estos grados lejos de su lado, la app avisa.' },
    'R.app.linderos.alerta': { tipo: 'texto', l: 'Texto del aviso', ayuda: '{lado} se reemplaza por el nombre del lado al que mira la foto.' },
    'R.mismoPredioMetros': { tab: 'quien', l: 'Mismo predio a menos de', u: 'm', r: [0, 500], ayuda: 'Dos ubicaciones a esta distancia o menos se consideran el mismo predio.' },
    'M.usoInforme': { tab: 'captura', tipo: 'uso', l: 'Uso de las capas del informe', ayuda: 'El uso que debe tener una capa para salir en el Informe técnico.' },
    'M.capaPdf': { tab: 'captura', tipo: 'capa', l: 'Capa del PDF', ayuda: 'La capa de fondo del mapa en el PDF del informe. Debe estar Activa y tener el uso del informe.' },
    'M.captura.capa': { tab: 'captura', tipo: 'capa', l: 'Capa de la captura', ayuda: 'La capa con que se arma la imagen guardada del predio. Debe estar Activa y tener el uso del informe.' },
    'M.captura.aspecto': { tab: 'captura', l: 'Proporción de la imagen', u: 'ancho ÷ alto', r: [0.5, 3], dec: 2, ayuda: 'El recuadro de la captura se amplía a esta proporción alrededor del predio.' },
    'M.captura.margen': { tab: 'captura', l: 'Margen alrededor del predio', u: '%', escala: 100, r: [0, 1], ayuda: 'Espacio que se deja alrededor del lote, en porcentaje de su tamaño.' },
    'M.captura.margenMinimo': { tab: 'captura', l: 'Margen mínimo', u: 'm', r: [0, 200], ayuda: 'El margen no baja de esta distancia, aunque el lote sea pequeño.' },
    'M.captura.minMargenM': { tab: 'captura', l: 'Margen mínimo', u: 'm', r: [0, 200], ayuda: 'El margen no baja de esta distancia, aunque el lote sea pequeño.' },
    'M.captura.zoom': { tab: 'captura', l: 'Nivel de zoom de la captura', u: 'nivel', r: [10, 21], ayuda: 'Nivel de detalle de las teselas de la captura.' },
    'M.captura.zoomMax': { tab: 'captura', l: 'Nivel de zoom máximo', u: 'nivel', r: [10, 21], ayuda: 'La captura no pide teselas más detalladas que este nivel.' },
    'M.captura.maxTeselas': { tab: 'captura', l: 'Teselas como máximo', u: 'teselas', r: [1, 64], ayuda: 'Tope de teselas por captura; si el predio necesita más, baja el zoom.' },
    'M.captura.calidad': { tab: 'captura', l: 'Calidad de la imagen', u: '%', escala: 100, r: [0.3, 1], ayuda: 'Calidad JPEG de la imagen guardada.' },
    'M.captura.vigenciaEnlace': { tab: 'captura', l: 'Vigencia del enlace de la imagen', u: 's', r: [60, 86400], ayuda: 'Cuánto dura el enlace firmado con que el Back-office muestra la imagen.' },
    'M.captura.vigenciaUrlSeg': { tab: 'captura', l: 'Vigencia del enlace de la imagen', u: 's', r: [60, 86400], ayuda: 'Cuánto dura el enlace firmado con que el Back-office muestra la imagen.' },
    // Técnicos («Avanzado»): campos y secciones del formulario vigente
    'R.app.areas.terreno.campo': { tipo: 'campo', l: 'Área del terreno (medida en el mapa)' },
    'R.app.areas.terreno.documento': { tipo: 'campo', l: 'Área según documento' },
    'R.app.areas.terreno.fuente': { tipo: 'campo', l: 'Fuente del área' },
    'R.app.areas.terreno.validacion': { tipo: 'validacion', l: 'Validación del terreno' },
    'R.app.areas.estructuras.seccion': { tipo: 'seccion', l: 'Sección de las estructuras' },
    'R.app.areas.estructuras.area': { tipo: 'campo', l: 'Área de construcción' },
    'R.app.areas.estructuras.plantas': { tipo: 'campo', l: 'Número de plantas' },
    'R.app.areas.estructuras.pisos': { tipo: 'campo', l: 'Número de pisos (rango)' },
    'R.app.areas.estructuras.validacion': { tipo: 'validacion', l: 'Validación de las estructuras' },
    'R.app.linderos.seccion': { tipo: 'seccion', l: 'Sección de los linderos' },
    'R.huellas.seccion': { tipo: 'seccion', l: 'Sección de las huellas' },
    'R.huellas.*.campos.*': { tipo: 'campo', l: 'Campo de la huella' },
    'R.comprobante.seccion': { tipo: 'texto', l: 'Sección del comprobante predial' },
    'R.comprobante.etiqueta': { tipo: 'texto', l: 'Etiqueta de la foto del comprobante' }
  },
  // Tablas
  niveles: { u: 'm', r: [1, 1000], fuentes: 'Fuentes aceptadas' },
  // RG-6b2: la base y la app usan «Aviso» y «Error» (la app solo bloquea con 'Error'). Se guarda el valor (v) y se muestra la etiqueta (l). Las gravedades de la configuración
  //   (SIRIUS_PREDIO_REGLAS.gravedades, strings u objetos { v, l }) mandan; sin ellas, las de aquí. Un valor fuera de la lista no deja publicar.
  gravedades: [{ v: 'Aviso', l: 'Aviso' }, { v: 'Error', l: 'Bloquea' }],
  etiquetasGravedad: { Aviso: 'Aviso', Error: 'Bloquea' },
  gravedadNoValida: 'Gravedad no válida: usa {opciones}',
  // Umbral de cada validación: la clave que traiga (umbral, diferenciaMax, distanciaMax…), con su unidad y rango.
  umbrales: {
    'V03.umbral': { l: 'Precisión máxima', u: 'm', r: [1, 500] }, 'V04.diferenciaMax': { l: 'Diferencia máxima', u: '%', escala: 100, r: [0, 1] },
    'V06.umbral': { l: 'Diferencia máxima', u: '%', r: [1, 100] }, 'V08.umbral': { l: 'Distancia máxima', u: 'm', r: [10, 2000] }, 'V09.umbral': { l: 'Antigüedad máxima', u: 'años', r: [1, 20] },
    'V10.umbral': { l: 'Diferencia máxima', u: '%', r: [1, 100] }, 'V11.distanciaMax': { l: 'Distancia máxima', u: 'm', r: [10, 5000] },
    '*.precisionMax': { l: 'Precisión máxima', u: 'm', r: [1, 500] }, '*.diferenciaMax': { l: 'Diferencia máxima', u: '%', escala: 100, r: [0, 1] }, '*.distanciaMax': { l: 'Distancia máxima', u: 'm', r: [1, 5000] }, '*.umbral': { l: 'Umbral', u: '', r: [0, 10000] }
  },
  porPlantas: 'Por plantas (huella × plantas)',
  rangosPisos: { l: 'Rangos de pisos', ayuda: 'Pasa del número de plantas al rango del campo «Número de pisos». «Hasta» crece fila a fila y el último va vacío (sin tope).', r: [1, 200] },
  plantasSugeridas: { l: 'Plantas sugeridas', u: 'plantas', r: [1, 100], ayuda: 'Valores que la app ofrece como atajo al pedir el número de plantas de una estructura (separados por coma).' },
  linderos: { colores: 'Color de cada lado', ayudaColor: 'El color del lado en el mapa y en las fotos (texto blanco encima).' },
  editan: { l: 'Roles que corrigen el mapa', ayuda: 'Pueden mover el punto, redibujar el lote y las huellas y actualizar la captura desde el Back-office.' },
  // Capas
  usos: ['dibujo', 'revision', 'ubicacion', 'informe'],
  usosNombre: { dibujo: 'Dibujo', revision: 'Revisión', ubicacion: 'Ubicación', informe: 'Informe', pdf: 'PDF' },
  estadosCapa: ['Activa', 'Inactiva'],
  capa: { orden: { r: [1, 50] }, zoomMax: { r: [1, 22] }, limiteMensual: { u: 'teselas al mes', r: [0, 100000000] } },
  avisoLlaveDias: 30,
  // RG-6b2: token.parametro es el nombre del parámetro de la llave en la dirección de las teselas (no es un secreto); sirius-mapas usa «token» si la capa no lo trae.
  llaveParametro: { l: 'Parámetro de la llave', porDefecto: 'token', notaDefecto: 'por defecto de sirius-mapas' },
  secretoDonde: 'en Supabase › Edge Functions › Secrets',
  // Lo que nunca se muestra ni se guarda en una capa: llaves y direcciones con llave (url solo si lleva una llave: urlConLlave); del token quedan el nombre del secreto
  //   (token.secreto) y el nombre del parámetro (token.parametro, RG-6b2).
  prohibido: { capaClaves: ['llave', 'apiKey', 'apikey', 'key', 'url', 'urlConLlave'], urlConLlave: '[?&](token|key|apikey|api_key|access_token)=' },
  // RG-6f: «Avanzado» queda para los enlaces con el formulario y lo que la pantalla no conoce.
  avanzado: { intro: 'Parámetros que la base trae y esta pantalla todavía no conoce. Si la base agrega uno, aparece aquí. Cambia esto solo si cambió la app o la base.' /* RG-6g: los enlaces con el formulario ya no están en Administración */,
    enlaces: { t: 'Enlaces con el formulario', ayuda: 'Cambia esto solo si cambió el formulario.', prefijos: ['R.app.camposPunto', 'R.app.areas', 'R.huellas', 'R.app.linderos', 'R.comprobante'] },
    otros: { t: 'Otros parámetros', ayuda: 'Lo que la base trae y esta pantalla todavía no conoce. Cambia esto solo si cambió la app o la base.' } },
  // RG-6g: Formularios › «Mapa del predio» (formularios de Ubicación) y «Fotos y GPS» (Pasos de foto, todos los formularios). Editan versión.predio y versión.fotos
  //   (SQL 226: la copia de la configuración general en cada versión). Ruta del parámetro dentro de versión.predio; su nombre y ayuda salen de params['R.app.' + ruta]
  //   o de formulario.params. «Valor general»: la versión no trae esa clave (manda la configuración general: app sin fotos || versión.predio, como predio_config).
  //   raiz: claves de primer nivel cuyo valor general está en la raíz de la configuración (no en app).
  formulario: {
    tab: 'Mapa del predio',
    intro: 'Cómo captura el inspector el mapa del predio con esta versión del formulario. Los valores con «Valor general» vienen de la configuración general; al cambiarlos pasan a ser de esta versión.',
    valorGeneral: 'Valor general', seGuardaEn: 'Se guarda en:', elige: 'Elige un campo',
    ro: 'Solo lectura: la versión {n} está {estado} y no se edita. Para cambiar el mapa del predio, crea una nueva versión: se duplica como borrador.',
    sinGeneral: 'Sin la configuración general: con la conexión se lee de la base.',
    campoNoExiste: '{param}: el campo «{campo}» no existe en esta versión.', seccionNoExiste: '{param}: la sección «{campo}» no existe en esta versión.',
    noExisteOpc: '(no existe en esta versión)', modular: 'Campos de los módulos de esta versión.',
    raiz: ['huellas', 'comprobante'],
    grupos: [
      { id: 'capturar', t: 'Qué debe capturar el inspector', params: ['puntoObligatorio', 'loteObligatorio', 'huellasObligatorias', 'claveObligatoria', 'fuentesClave', 'evidenciaClave'] },
      { id: 'punto', t: 'Punto y GPS', params: ['precisionObjetivo', 'gpsEsperaSeg', 'redSiPrecisionMayor', 'zoom', 'usoMapa'] },
      { id: 'recorrido', t: 'Recorrido y linderos', params: ['recorridoPasoM', 'recorridoPrecisionMax', 'distanciaCoordinacionAviso', 'linderos.lados', 'linderos.alertaGrados', 'linderos.alerta'] },
      { id: 'areas', t: 'Áreas y campos del formulario', intro: 'Dónde se guarda cada medida del mapa. Los campos se eligen entre los de esta versión.', params: ['areas.terreno.campo', 'areas.terreno.documento', 'areas.terreno.fuente', 'areas.estructuras.area', 'areas.estructuras.plantas', 'areas.estructuras.pisos', 'huellas.seccion', 'linderos.seccion', 'comprobante.seccion', 'camposPunto.latitud', 'camposPunto.longitud', 'areas.estructuras.rangosPisos', 'areas.plantasSugeridas'] }
    ],
    params: {
      'linderos.lados': { tipo: 'lados', l: 'Lados con nombre y color', ayuda: 'El nombre y el color de cada lado del lote en la guía de linderos (texto blanco encima).', cols: ['Lado', 'Nombre', 'Color'] },
      'areas.terreno.campo': { tipo: 'campo', l: 'Área del terreno', ayuda: 'El área del lote medida en el mapa.' },
      'areas.terreno.documento': { tipo: 'campo', l: 'Área según documento', ayuda: 'El área que dice el documento del predio.' },
      'areas.terreno.fuente': { tipo: 'campo', l: 'Fuente del área', ayuda: 'De qué documento salió el área.' },
      'areas.estructuras.area': { tipo: 'campo', l: 'Área de construcción', ayuda: 'El área de cada estructura (huella × plantas).' },
      'areas.estructuras.plantas': { tipo: 'campo', l: 'Número de plantas', ayuda: 'Las plantas de cada estructura.' },
      'areas.estructuras.pisos': { tipo: 'campo', l: 'Número de pisos (rango)', ayuda: 'El rango de pisos que sale del número de plantas.' },
      'huellas.seccion': { tipo: 'seccion', l: 'Huellas de las estructuras', ayuda: 'La sección con una fila por estructura (una huella por fila).' },
      'linderos.seccion': { tipo: 'seccion', l: 'Linderos', ayuda: 'La sección con la fila de cada lindero.' },
      'comprobante.seccion': { tipo: 'seccion', l: 'Foto del comprobante predial', ayuda: 'La sección donde queda la foto del comprobante.', especiales: [{ v: '__predio', l: 'Predio y huellas (la arma la app)' }] },
      'camposPunto.latitud': { tipo: 'campo', l: 'Latitud del punto', ayuda: 'La latitud del punto del predio.' },
      'camposPunto.longitud': { tipo: 'campo', l: 'Longitud del punto', ayuda: 'La longitud del punto del predio.' },
      'areas.estructuras.rangosPisos': { tipo: 'rangos', l: 'Rangos de pisos' },
      'areas.plantasSugeridas': { tipo: 'numeros', l: 'Plantas sugeridas', u: 'plantas' }
    },
    fotos: { t: 'Fotos y GPS', intro: 'Cómo toma las fotos la app con esta versión del formulario y cuánto espera al GPS. Los valores con «Valor general» vienen de la configuración general; al cambiarlos pasan a ser de esta versión.', params: ['extraPorPaso', 'gpsEsperaSeg', 'gpsVigenciaSeg'] },
    cambio: { predio: 'Mapa del predio', fotos: 'Fotos y GPS' }
  },
  // No se editan (datos de la versión)
  meta: ['version', 'nota', 'rangos', 'gravedades', 'usos', '__version', '__fecha', '__por'],
  app: 'La app del inspector toma la configuración nueva al descargar la siguiente visita.'
};
