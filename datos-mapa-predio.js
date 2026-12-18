// SIRIUS · Administración › Mapa del predio y app: nombres de negocio, ayudas, unidades y rangos por defecto de los parámetros (v1.0 · etapa RG-6b · 17/12/2026;
//   v1.1 · RG-6b2: las gravedades guardan los valores de la base y de la app, «Aviso» y «Error», y «Error» se muestra como «Bloquea»; parámetro de la llave de las capas).
// Los VALORES viven en la base: configuracion.SIRIUS_PREDIO_REGLAS y configuracion.SIRIUS_MAPAS_BASE (con la conexión, CX-13; en la base simulada, datos-cx-predio.js).
// Este archivo solo dice cómo se muestran: pestaña, nombre, ayuda breve, unidad, escala de la pantalla (p. ej. 0,25 → 25 %) y el rango razonable si la configuración no trae
// el suyo (la configuración manda: SIRIUS_PREDIO_REGLAS.rangos y SIRIUS_MAPAS_BASE.rangos, con la ruta del parámetro sin el nombre del objeto: 'app.fotos.extraPorPaso').
// Lo que la configuración trae y no está aquí se ve en «Avanzado» (si la base agrega un parámetro de la app, aparece solo).
// Rutas: R. = SIRIUS_PREDIO_REGLAS, M. = SIRIUS_MAPAS_BASE; '*' = cualquier clave en ese nivel.
// tipo: 'num' (por defecto), 'bool', 'texto', 'color', 'campo' (un campo del formulario vigente), 'seccion' (una sección), 'capa' (una capa), 'uso' (un uso de capa), 'validacion' (un código).
window.SIRIUS_MAPA_PREDIO_UI = {
  version: 1,
  claves: { R: 'SIRIUS_PREDIO_REGLAS', M: 'SIRIUS_MAPAS_BASE' },
  tabs: [
    { id: 'niveles', l: 'Precisión y niveles', intro: 'Qué tan bien quedó ubicado el predio. La app y el Back-office asignan el nivel con estas reglas; la precisión objetivo es la que espera la app antes de fijar el punto.' },
    { id: 'validaciones', l: 'Validaciones', intro: 'Revisiones que corren al guardar el mapa del predio. «Aviso» deja continuar con la observación; «Bloquea» no deja guardar hasta corregir.' },
    { id: 'fotos', l: 'Fotos y GPS', intro: 'Cómo toma las fotos la app del inspector y cuánto espera al GPS.' },
    { id: 'areas', l: 'Áreas', intro: 'Áreas que se miden en el mapa: el terreno, las estructuras y cómo se pasa del número de plantas al rango de pisos del formulario.' },
    { id: 'linderos', l: 'Linderos', intro: 'La guía de linderos de la app: el color y el nombre de cada lado y cuánto puede desviarse la brújula antes del aviso.' },
    { id: 'recorrido', l: 'Recorrido y obligatorios', intro: 'El recorrido del perímetro en la app y lo que el inspector no puede dejar sin hacer.' },
    { id: 'capas', l: 'Capas del mapa', intro: 'Mapas base que usan la app y el Back-office. Las llaves de los proveedores viven solo en los secretos de Supabase: aquí se ve el nombre del secreto, nunca la llave.' },
    { id: 'captura', l: 'Captura para el informe', intro: 'La imagen del predio que se guarda para el Informe técnico y el PDF.' },
    { id: 'quien', l: 'Quién corrige', intro: 'Quién puede corregir el mapa del predio desde el Back-office y cuándo dos ubicaciones son el mismo predio.' }
  ],
  // Parámetros sueltos (una fila con su campo).
  params: {
    'R.app.precisionObjetivo': { tab: 'niveles', l: 'Precisión objetivo del punto', u: 'm', r: [1, 100], ayuda: 'La app espera esta precisión del GPS antes de fijar el punto del predio.' },
    'R.app.fotos.extraPorPaso': { tab: 'fotos', l: 'Fotos extra por paso', u: 'fotos', r: [0, 10], ayuda: 'Fotos adicionales que el inspector puede agregar en cada paso, además de las pedidas.' },
    'R.app.fotos.gpsEsperaSeg': { tab: 'fotos', l: 'Espera del GPS', u: 's', r: [5, 180], ayuda: 'Cuánto espera la app una posición con la precisión objetivo antes de tomar la mejor que tenga.' },
    'R.app.fotos.gpsVigenciaSeg': { tab: 'fotos', l: 'Vigencia de la posición', u: 's', r: [10, 600], ayuda: 'Una foto usa la última posición del GPS si no tiene más de este tiempo.' },
    'R.app.recorridoPasoM': { tab: 'recorrido', l: 'Distancia entre puntos del recorrido', u: 'm', r: [1, 50], ayuda: 'Cada cuántos metros guarda la app un punto al recorrer el perímetro.' },
    'R.app.recorridoPrecisionMax': { tab: 'recorrido', l: 'Precisión máxima del recorrido', u: 'm', r: [1, 100], ayuda: 'Los puntos con una precisión peor que esta no entran al recorrido.' },
    'R.app.distanciaCoordinacionAviso': { tab: 'recorrido', l: 'Aviso por distancia al punto de Coordinación', u: 'm', r: [10, 5000], ayuda: 'La app avisa si el inspector está más lejos que esto del punto confirmado en Coordinación.' },
    'R.app.puntoObligatorio': { tab: 'recorrido', tipo: 'bool', l: 'Punto del predio obligatorio', ayuda: 'Sin el punto, la app no deja enviar el informe.' },
    'R.app.loteObligatorio': { tab: 'recorrido', tipo: 'bool', l: 'Lote obligatorio', ayuda: 'Sin el lote dibujado, la app no deja enviar el informe.' },
    'R.app.huellasObligatorias': { tab: 'recorrido', tipo: 'bool', l: 'Huellas obligatorias', ayuda: 'Cada edificación de «Descripción constructiva» necesita su huella dibujada.' },
    'R.app.claveObligatoria': { tab: 'recorrido', tipo: 'bool', l: 'Clave catastral obligatoria', ayuda: 'La app pide la clave catastral del lote antes de enviar.' },
    'R.app.linderos.alertaGrados': { tab: 'linderos', l: 'Desvío de la brújula antes del aviso', u: '°', r: [5, 90], ayuda: 'Si la foto de un lindero mira más de estos grados lejos de su lado, la app avisa.' },
    'R.app.linderos.alerta': { tab: 'linderos', tipo: 'texto', l: 'Texto del aviso', ayuda: '{lado} se reemplaza por el nombre del lado al que mira la foto.' },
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
  // No se editan (datos de la versión)
  meta: ['version', 'nota', 'rangos', 'gravedades', 'usos', '__version', '__fecha', '__por'],
  app: 'La app del inspector toma la configuración nueva al descargar la siguiente visita.'
};
