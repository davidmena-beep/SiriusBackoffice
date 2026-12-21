// SIRIUS · Documentos PDF de los formularios (v1.15 · provisional · etapa RG-7d · 18/12/2026: el Informe técnico (rgt-informe) recupera el contenido del prototipo SAL-RG-01:
//   rgSecciones con bloques (datos, lista de verificación, observaciones, calificación del capítulo y sustento, documentos de respaldo y registro fotográfico), «Mostrar campos
//   sin dato» y «Fotos por fila»; al final, Resumen ejecutivo (rgTexto) y Anexo de decisiones del calificador (rgAnexo); el Resumen para el APS (rgt-resumen) suma Datos del
//   asegurado y Ubicación del riesgo (rgDatos), Recomendaciones, Documentos solicitados y Resumen ejecutivo; tipos de sección nuevos;
//   v1.14 · provisional · etapa RG-7c · 18/12/2026: cada documento se vincula al formulario por su nombre (plantilla, sin número de
//   versión) y a las versiones desde las que aplica (desdeVersion y, opcional, hastaVersion); rgt-informe y rgt-resumen aplican desde la v2 de «Ramos Técnicos y Generales»;
//   rg-informe y rg-resumen (el prototipo DP2) quedan Retirados hasta la v1 y reemplazados por ellos (reemplazadoPor y retiro con su motivo); Vehículos y Equipo desde la v1;
//   v1.13 · provisional · etapa RG-4i · 14/12/2026: identificacion con la fila «{terreno}» (terreno medido frente al documento) y
//   estructuras.columnas con «Plantas» y «Área de construcción» (el largo × ancho va con el área dibujada); v1.12 · provisional · etapa RG-4e · 14/12/2026: identificacion.coordinacion.etiqueta (la píldora del mapa con el punto de Coordinación); v1.11 · etapa RG-4c · 14/12/2026: identificacion.estructuras (título y columnas de la tabla «Estructuras del predio»); v1.10 · etapa RG-4b: filas «Predio» y «Nivel de ubicación» en la identificación del Informe técnico; v1.9 · etapa RG-3c · 13/12/2026; v1.8 · etapa PE-2d · 29/11/2026; v1.7 · etapa PE-2c; v1.3 · etapa DP · 02/11/2026)
// v1.9 (RG-3c): «Informe técnico» (rgt-informe) y «Resumen para el APS» (rgt-resumen) de «Ramos Técnicos y Generales v2» (el formulario por secciones), con el diseño de
//       Vehículos y Equipo y el motor vectorial (sirius-documentos-pdf-rg.js). Secciones nuevas: rgPortada, rgCalificacion, rgGarantias, rgDecision, rgSecciones,
//       rgResultadoRamos, rgGarantiasAps, rgTarjetas y rgFotos; sus opciones (campos, textos, colores por nivel, croquis) viven aquí. rg-informe y rg-resumen (el prototipo) no cambian.
// v1.8 (PE-2d · DEC-320): «Seguimientos del caso» también en el Resumen de Equipo (y en Vehículos, por sirius-documentos-pdf.js); con la conexión muestra las
//       garantías de la base (SIRIUS_CONEXION.garantias) del caso y del bien; sin la conexión no cambia nada.
// v1.7 (PE-2c · DEC-320): Asegurabilidad de Equipo sin «Condiciones y recomendaciones» ni «Detalle de las condiciones» (la base los retiró en SQL 119;
//       las condiciones con plazo son garantías que se definen al calificar y se ven en «Seguimientos del caso»).
// v1.6 (PE-2a · DEC-310): Informe y Resumen de Equipo y maquinaria como la maqueta aprobada: Asegurabilidad, Identificación del equipo, Matrícula y
//       propietario, «Uso y lugar de operación» con el mapa del lugar, Documentos del operador y las listas en tabla (Dato | Valor).
// v1.3: las listas compactas se agrupan en un capítulo «Estado del vehículo»; la lista de equipamiento incluye las opciones
//       que indican presencia (radio fijo, aros de aluminio); grupos de fotos completos.
// v1.2: diagrama en un solo lienzo con las 5 vistas a escala común y siluetas detalladas; tabla de averías debajo, a todo el ancho.
// v1.1: fotos referenciales frontal y posterior en la tarjeta; diagrama de averías con siluetas en 5 vistas según la
//       carrocería; espacio de firmas de 20 mm separado del contenido anterior.
// Modelo común del diseñador «Documento PDF» de Formularios de inspección (reemplaza a BO-27) y bases iniciales.
// Cada plantilla de formulario tiene uno o más documentos PDF; cada documento es una lista de secciones con reglas de
// visibilidad, estilo, logos y pie. Todo es editable: copiar, modificar, retirar o eliminar (si no se usó). Decisiones: DEC-125 y DEC-126.
// Bases: Vehículos (diseño nuevo de SIRIUS a partir de SIAERP, Eurosurvey y el formulario físico antiguo) y Ramos Generales
// (el diseño vigente del bloque S, expresado en este modelo sin cambiar su resultado).
window.SIRIUS_DOCUMENTOS_PDF = {
  version: '1.15', vigencia: 'Provisional',

  // ---------- Principios del diseño de SIRIUS (DEC-125) ----------
  principios: [
    'Primero lo que decide: la primera página responde «qué vehículo, qué resultado, qué hay que saber y cuánto vale». El detalle viene después.',
    'Por excepción: lo normal se resume en una línea («Testigos: todos apagados (7 revisados)»); solo se detalla lo que tiene novedad o valor. Nada de casillas «No» ni de piezas sin avería.',
    'Datos estructurados, no texto: los extras van en su tabla con valor y total, nunca solo en las observaciones; las verificaciones externas van como resultado, no como capturas de pantalla.',
    'Una consulta externa que falló se informa como «No disponible» con su fecha; no se imprime la página de error.',
    'Los cálculos los hace el documento (kilometraje por año, diferencias, totales) y nunca muestran un valor imposible: sin año de compra, el kilometraje por año dice «—».',
    'Toda foto y todo dato extraído muestran su respaldo (fecha, hora, GPS y dispositivo; fuente y confianza en el documento interno).',
    'Un campo vacío no se imprime; una sección sin contenido no aparece; los capítulos se renumeran sin huecos.',
    'El documento se puede validar: pie con «Página N de M», código de verificación y fecha de generación.',
  ],

  // ---------- Modos de visibilidad de un campo ----------
  modosCampo: [
    { id: 'siempre', nombre: 'Siempre', nota: 'Si está vacío muestra «—»' },
    { id: 'conValor', nombre: 'Solo si tiene valor', nota: 'Por defecto' },
    { id: 'excepcion', nombre: 'Solo si es relevante', nota: 'Valor desfavorable según la polaridad, distinto del esperado o con alerta' },
    { id: 'condicion', nombre: 'Según condición', nota: 'Expresión sobre otros campos, p. ej. veh_conductor_habitual = «Otra persona»' },
    { id: 'nunca', nombre: 'No imprimir' },
  ],

  // ---------- Tipos de sección del diseñador ----------
  tiposSeccion: [
    { id: 'encabezado', nombre: 'Encabezado', opciones: ['logos', 'titulo', 'datosCabecera'] },
    { id: 'tarjeta', nombre: 'Tarjeta de identificación', opciones: ['campos', 'destacado', 'fotosReferencia'], nota: 'Bloque grande con la placa o la ubicación y hasta 2 fotos referenciales' },
    { id: 'resultado', nombre: 'Resultado', opciones: ['mostrarOrigen', 'mostrarEmision', 'mostrarReglas'] },
    { id: 'hallazgos', nombre: 'Hallazgos relevantes', opciones: ['reglas', 'textoSinHallazgos'], nota: 'Se arma solo con las reglas de hallazgo' },
    { id: 'campos', nombre: 'Datos', opciones: ['campos', 'columnas', 'modoPorDefecto'] },
    { id: 'lista', nombre: 'Lista compacta', opciones: ['campos', 'textoTodosNormales', 'agruparEn', 'presentacion', 'mapa'], nota: 'Presentación: Frase, Tabla (dato | valor) o Tarjetas (2×2, una por grupo, con el chip «N novedades»; no se parten entre páginas). Equipo y maquinaria usa Tabla (PE-2a); Vehículos se queda en Frase. Mapa (PE-2a): la clave de un campo «Ubicación»; la lista empieza con el mapa del lugar y su pie. Convierte un grupo de Sí/No, de estados o de opciones en una frase: «Tiene: …» o «Todos apagados». Una opción cuenta como presente si no es «No», «No tiene» ni «Ninguno» (radio «Fijo» → «radio fijo»; aros «Aluminio» → «aros de aluminio»). Las listas seguidas con el mismo agruparEn forman un solo capítulo con una línea por lista.' },
    { id: 'tabla', nombre: 'Tabla', opciones: ['grilla', 'columnas', 'totales', 'resumirSiUniforme'] },
    { id: 'valores', nombre: 'Valores', opciones: ['mostrarDiferencias', 'mostrarAlertas'] },
    { id: 'diagrama', nombre: 'Diagrama de daños', opciones: ['vistas', 'siluetaSegunCarroceria'], nota: 'Siluetas de la biblioteca SIRIUS_SILUETAS (estilo «pdf») en 5 vistas, según la carrocería o el tipo de equipo, con las averías numeradas en su zona y en su color de gravedad; solo si hay averías (etapa 12a)' },
    { id: 'verificaciones', nombre: 'Verificaciones externas', opciones: ['fuentes', 'anexarEvidencia'] },
    { id: 'texto', nombre: 'Texto', opciones: ['contenido (con variables)'] },
    { id: 'lineaTiempo', nombre: 'Línea de tiempo', opciones: ['eventos'] },
    { id: 'fotos', nombre: 'Fotos', opciones: ['grupos', 'porFila', 'tamaño', 'leyenda'] },
    { id: 'firmas', nombre: 'Firmas o declaración', opciones: ['segunModalidad', 'espacio'], nota: 'Bloque que no se parte entre páginas; 16 mm de separación del contenido anterior y 20 mm de espacio para firmar sobre cada línea' },
    { id: 'salto', nombre: 'Salto de página', opciones: [] },
    { id: 'rgPortada', nombre: 'Portada de Ramos Técnicos y Generales', opciones: ['titulo', 'medidor', 'modulos', 'notaModulos', 'tarjetas', 'identificacion', 'fotos'], nota: 'Franja con logos, asegurado y sello; medidor de 0 a 100 con las bandas del modelo vigente, barras por módulo con el umbral de «Módulo crítico», tarjetas, mapa con coordenadas y fotos de portada (RG-3c)' },
    { id: 'rgCalificacion', nombre: 'Calificación del riesgo', opciones: ['titulo', 'avisosSeveridad'], nota: 'Criterio por criterio, agrupado por módulo, con el dato del informe y los puntos («Sin dato · 0»); avisos de las reglas de severidad que se cumplieron' },
    { id: 'rgGarantias', nombre: 'Garantías y recomendaciones', opciones: ['titulo', 'aplicaTodo'], nota: 'Del catálogo de seguimientos: código, tipo, norma, hallazgo con sus marcadores llenados, qué hacer, aplica a, evidencia, origen, plazo y prioridad' },
    { id: 'rgDecision', nombre: 'Criterio y decisión', opciones: ['titulo', 'nota'] },
    { id: 'rgSecciones', nombre: 'Capítulos del formulario', opciones: ['omitir', 'resumenFila', 'especiales', 'bloques', 'sinDato', 'fotosPorFila', 'grupoObservaciones', 'camposTexto', 'omitirCampos', 'fotosEstados', 'canalMapa', 'coloresNivel'],
      bloques: [{ id: 'datos', nombre: 'Datos (una tabla por grupo, grillas y textos)' }, { id: 'verificacion', nombre: 'Lista de verificación' }, { id: 'observaciones', nombre: 'Observaciones' }, { id: 'calificacion', nombre: 'Calificación del capítulo y sustento' }, { id: 'documentos', nombre: 'Documentos de respaldo' }, { id: 'fotos', nombre: 'Registro fotográfico' }] /* RG-7d */, nota: 'Las secciones de la versión del formulario en su orden (SAL-RG-01): por capítulo, datos en tablas por grupo, lista de verificación, observaciones, calificación del capítulo y sustento, documentos de respaldo y registro fotográfico; una sección que repite, una tarjeta por fila; croquis y amenazas según «especiales»' },
    { id: 'rgResultadoRamos', nombre: 'Resultado por ramo', opciones: ['titulo', 'nota'] },
    { id: 'rgGarantiasAps', nombre: 'Garantías para el asegurado', opciones: ['titulo', 'aplicaTodo'], nota: 'Código, garantía con su solución, dónde y plazo (sin reglas ni puntajes)' },
    { id: 'rgTarjetas', nombre: 'Tarjetas', opciones: ['tarjetas', 'siguiente'] },
    { id: 'rgFotos', nombre: 'Fotos de portada', opciones: ['titulo', 'cantidad', 'secciones', 'aspecto'] },
    /* RG-7d */
    { id: 'rgDatos', nombre: 'Tabla de datos del formulario', opciones: ['titulo', 'campos', 'sinDato', 'capitulo'], nueva: { titulo: 'Datos', campos: [], sinDato: false },  nota: '«Tabla N · título» con los campos elegidos (dos pares por fila si son cortos); sin «Mostrar campos sin dato», omite las filas vacías' },
    { id: 'rgTexto', nombre: 'Texto del informe', opciones: ['titulo', 'campo', 'capitulo'], nueva: { titulo: 'Resumen ejecutivo', campo: 'rg_cnc_resumen' },  nota: 'Un texto redactado del informe (p. ej. el Resumen ejecutivo de Conclusiones) con las reglas DEC-060: en el Informe técnico, «Texto pendiente de actualizar» o «Sin texto redactado»; el Resumen para el APS los omite' },
    { id: 'rgRecomendaciones', nombre: 'Recomendaciones', opciones: ['titulo', 'tipos', 'capitulo'], nueva: { titulo: 'Recomendaciones', tipos: ['Recomendación'] },  nota: 'Los seguimientos del caso del tipo Recomendación: código, recomendación con qué hacer y ramo' },
    { id: 'rgDocumentos', nombre: 'Documentos solicitados', opciones: ['titulo', 'tipos', 'capitulo'], nueva: { titulo: 'Documentos solicitados', tipos: ['Documento'] },  nota: 'Los seguimientos del caso del tipo Documento: documento con la evidencia, ramo y estado' },
    { id: 'rgAnexo', nombre: 'Anexo · Decisiones del calificador', opciones: ['titulo', 'estados'], nueva: { titulo: 'Anexo · Decisiones del calificador', estados: ['Retirada'] },  nota: 'Garantías no exigidas (Ya cumple, sustituidas o descartadas) con su motivo, persona y fecha, y los textos pendientes de actualizar. Solo en el Informe técnico' },
    { id: 'seguimientos', nombre: 'Seguimientos del caso', opciones: ['soloAceptados'], nota: 'Con la conexión: las garantías de la base del caso y del bien. Sin conexión (Equipo y maquinaria): los seguimientos sugeridos desde los hallazgos que se aceptaron en la calificación' },
  ],

  // ---------- Logos (Formularios › Documento PDF › Logos) ----------
  logos: [
    { id: 'compania', nombre: 'Aseguradora del Sur', archivo: 'assets/ads-horizontal.png', tipo: 'Compañía', uso: 'Encabezado de todos los documentos' },
    { id: 'sirius', nombre: 'SIRIUS', archivo: 'assets/sirius-logo-oscuro.png', tipo: 'Plataforma', uso: 'Pie («Generado con SIRIUS»), opcional' },
    { id: 'proveedor', nombre: 'Agencia de inspección', archivo: null, tipo: 'Agencia', uso: 'Encabezado, a la derecha, cuando inspeccionó una agencia (Eurosurvey, Inspecciones Andinas, Peritajes del Pacífico); cada agencia sube el suyo' },
  ],
  estilo: { pagina: 'A4 vertical', margenes: '14 mm', fuente: 'Mulish (respaldo Arial)', colorPrincipal: '#0B2E59', colorAcento: '#0B5CAD', marcaAgua: 'BORRADOR mientras el informe no esté Enviado',
    pie: ['Página N de M', 'Código de verificación (8 caracteres, valida el documento en SIRIUS)', 'Generado el dd/mm/aaaa · hh:mm por <usuario>'] },

  // ---------- Reglas de hallazgo de Vehículos ----------
  // severidad: alta (rojo) · media (ámbar) · baja (gris). Solo se listan las que se cumplen; orden por severidad.
  hallazgosVeh: [
    { id: 'testigo', si: 'Algún veh_testigo_* = Encendido', texto: 'Testigo encendido: {lista}', severidad: 'alta' },
    { id: 'idNoVerificada', si: 'Alguna veh_verificacion_* = No verificado', texto: 'Identificación no verificada: {lista}', severidad: 'alta' },
    { id: 'externaNovedad', si: 'Verificación externa con resultado «Con novedad»', texto: '{fuente}: {detalle}', severidad: 'alta' },
    { id: 'propiedad', si: 'Propietario de la matrícula distinto del asegurado y sin interés asegurable o sin contrato de compraventa', texto: 'La matrícula está a nombre de {propietario}', severidad: 'alta' },
    { id: 'labradoBajo', si: 'Labrado menor a 1,6 mm', texto: 'Neumático {posicion} con {labrado} mm', severidad: 'alta' },
    { id: 'averia', si: 'Hay averías', texto: '{n} averías · la mayor: {pieza} ({gravedad})', severidad: 'según gravedad' },
    { id: 'diferenciaValor', si: 'Diferencia del casco mayor a ±10 %', texto: 'Valor sugerido {pct} respecto del asegurado ({alerta})', severidad: 'media' },
    { id: 'extrasLimite', si: 'Extras sobre el casco mayor a 20 %', texto: 'Extras por {pct} del casco', severidad: 'media' },
    { id: 'matricula', si: 'Matrícula vencida o que vence en 30 días o menos', texto: 'Matrícula {vencida/vence} el {fecha}', severidad: 'media' },
    { id: 'licencia', si: 'Licencia del conductor habitual caducada', texto: 'Licencia caducada el {fecha}', severidad: 'media' },
    { id: 'kmInconsistente', si: 'Regla «Kilometraje inconsistente» cumplida', texto: 'Kilometraje inconsistente ({km} km para {anios} años)', severidad: 'media' },
    { id: 'fotoGaleria', si: 'Alguna foto cargada desde la galería', texto: '{n} fotos cargadas desde la galería', severidad: 'media' },
    { id: 'externaNoDisponible', si: 'Una verificación externa no se pudo consultar', texto: '{fuente} no disponible el {fecha}', severidad: 'baja' },
    { id: 'labradoAtencion', si: 'Labrado entre 1,6 y 3 mm', texto: 'Neumático {posicion} con {labrado} mm (desgaste)', severidad: 'baja' },
    { id: 'puntos', si: 'Puntos de licencia menores a 10', texto: 'Licencia con {puntos} puntos', severidad: 'baja' },
  ],

  // ---------- Documentos ----------
  documentos: [
    // ===== Vehículos · Informe de inspección (interno) =====
    { id: 'veh-informe', plantilla: 'Vehículos livianos', desdeVersion: 1, nombre: 'Informe de inspección vehicular', destino: 'Uso interno y emisión', estado: 'Vigente', version: 1, base: true,
      secciones: [
        { tipo: 'encabezado', logos: ['compania', 'proveedor'], titulo: 'Informe de inspección vehicular', datosCabecera: ['Caso {caso.numero}', 'Inspección {veh_fecha_hora_inspeccion}', 'Código {documento.codigo}'] },
        { tipo: 'tarjeta', titulo: null, destacado: 'veh_placa (o «Sin placa»)', campos: ['veh_marca', 'veh_modelo', 'veh_anio_modelo', 'veh_color', 'veh_uso', 'veh_kilometraje + km por año', 'veh_vin', 'veh_numero_motor'], fotosReferencia: ['exteriores_frontal', 'exteriores_posterior'], sinFoto: 'Sin foto' },
        { tipo: 'resultado', titulo: 'Resultado', mostrarOrigen: true, mostrarEmision: true, mostrarReglas: true, sinVeredicto: 'Pendiente de calificación' },
        { tipo: 'hallazgos', titulo: 'Hallazgos relevantes', reglas: 'hallazgosVeh', textoSinHallazgos: 'Sin hallazgos relevantes: testigos apagados, identificación verificada, sin averías ni novedades externas.' },
        { tipo: 'valores', titulo: 'Valores', mostrarDiferencias: true, mostrarAlertas: true, nota: 'Asegurado (solicitud) frente a sugerido (inspección): casco, extras y total.' },
        { tipo: 'campos', titulo: 'Datos de la inspección', columnas: 3, campos: [['veh_modalidad_realizada', 'siempre'], ['veh_fecha_hora_inspeccion', 'siempre'], ['inspección.lugar (ciudad y coordenadas)', 'conValor'], ['inspector o agencia', 'siempre'], ['veh_persona_atiende + relación', 'conValor'], ['caso.sucursal', 'siempre'], ['comercial.nombre', 'siempre'], ['broker.nombre', 'conValor']] },
        { tipo: 'salto' },
        { tipo: 'campos', titulo: 'Asegurado y propiedad', columnas: 2, campos: [['asegurado.nombre', 'siempre'], ['asegurado.identificacion', 'siempre'], ['veh_nombre_matricula', 'condicion: distinto del asegurado'], ['veh_interes_asegurable', 'condicion: propietario distinto'], ['veh_contrato_compraventa', 'condicion: propietario distinto'], ['veh_vigencia_matricula', 'siempre'], ['veh_gad_matriculacion', 'conValor'], ['veh_camv_cpn', 'conValor']] },
        { tipo: 'campos', titulo: 'Conductor habitual', condicion: 'veh_conductor_habitual = Otra persona', columnas: 3, campos: [['veh_nombre_conductor', 'siempre'], ['veh_edad_conductor', 'conValor'], ['veh_tipo_licencia', 'conValor'], ['veh_caducidad_licencia', 'conValor'], ['veh_puntos_licencia', 'excepcion']], resumenSiNo: 'Conductor habitual: el asegurado.' },
        { tipo: 'lista', agruparEn: 'Estado del vehículo', titulo: 'Identificación',  campos: ['veh_verificacion_chasis_relieve', 'veh_verificacion_sticker_vin', 'veh_verificacion_plaqueta_panoramica'], frase: 'Verificado: {verificados}. {noAplica en gris}', textoTodosNormales: 'Chasis, sticker VIN y plaqueta verificados.' },
        { tipo: 'lista', agruparEn: 'Estado del vehículo', titulo: 'Equipamiento', campos: ['veh_radio (opción)', 'veh_aros (opción)', 'accesorios Sí/No', 'veh_cantidad_airbags', 'veh_satelital + proveedor', 'veh_telemetria + dispositivo', 'veh_blindaje (solo si Sí, con nivel y empresa)'], frase: 'Tiene: {lista de los Sí}', nota: 'Nunca lista los «No».' },
        { tipo: 'tabla', titulo: 'Extras', grilla: 'ext', columnas: ['Descripción', 'Marca', 'Valor (USD)'], totales: true, condicion: 'hay extras' },
        { tipo: 'tabla', agruparEn: 'Estado del vehículo', titulo: 'Neumáticos', grilla: 'neu', columnas: ['Posición', 'Marca', 'Medida', 'Labrado (mm)'], resumirSiUniforme: 'Neumáticos {marca} {medida}; labrado de {min} a {max} mm (repuesto {rep} mm).' },
        { tipo: 'lista', agruparEn: 'Estado del vehículo', titulo: 'Testigos del tablero', campos: ['veh_testigo_*', 'veh_testigos_otros'], frase: 'Encendidos: {lista}', textoTodosNormales: 'Todos apagados ({n} revisados).' },
        { tipo: 'diagrama', titulo: 'Averías', vistas: ['Lateral izquierdo', 'Lateral derecho', 'Frente', 'Superior', 'Posterior'], siluetaSegunCarroceria: { 'Sedán': 'sedan', 'SUV': 'suv', 'Camioneta': 'camioneta', 'Doble cabina': 'camioneta', 'Hatchback': 'hatchback', otra: 'sedan' }, lienzo: 'Un solo SVG (viewBox 700 × 300): fila 1 laterales izquierdo (frente a la izquierda) y derecho (frente a la derecha); fila 2 frente, superior (horizontal, frente a la derecha) y posterior. Misma escala en las 5 vistas: el largo del lateral es el de la superior y el ancho del frente y del posterior es el de la superior.', dibujo: 'Siluetas con ruedas (neumático y aro), ópticas delanteras y traseras, espejos, pilares, puertas, ventanas y barras de techo; trazo #2f3e52, relleno #f4f7fa, vidrios #dfe8f1. Estilos como atributos de presentación (sin clases ni <use>) para que la vista previa, html2canvas y el PDF lo dibujen igual.', marcas: 'número de la avería en cada vista donde se ve la pieza, círculo con borde blanco, color según gravedad (Alta #b42318, Media #b7791f, Baja #6b7a8c); leyenda de colores debajo del lienzo', mapaPiezas: 'tabla pieza → vistas y posición (la arma el chat a partir de la lista de piezas del formulario)', condicion: 'hay averías' },
        { tipo: 'tabla', titulo: null, grilla: 'ave', columnas: ['#', 'Pieza', 'Tipo de daño', 'Gravedad', 'Profundidad', 'Superficie', 'Foto'], anchos: ['7%', '27%', '16%', '13%', '14%', '12%', '11%'], disposicion: 'Debajo del diagrama, a todo el ancho; table-layout fijo; # como círculo del color de la gravedad; Gravedad como etiqueta de color; Superficie con unidad («3 dm²»); Foto sin partir («F-12»)', condicion: 'hay averías' },
        { tipo: 'verificaciones', titulo: 'Verificaciones externas', fuentes: 'las del formulario', columnas: ['Fuente', 'Resultado', 'Consultada', 'Forma'], anexarEvidencia: true },
        { tipo: 'texto', titulo: 'Observaciones del inspector', contenido: '{veh_observacion_general}', condicion: 'tiene valor' },
        { tipo: 'lineaTiempo', titulo: 'Trazabilidad', eventos: ['Solicitud', 'Enlace enviado', 'Inspección iniciada', 'Informe enviado', 'Calificación', 'Envío a emisión', 'Emisión'] },
        { tipo: 'firmas', espacio: { separacion: '16 mm', firma: '20 mm' }, segunModalidad: { 'Presencial': ['Quien atiende (firma)', 'Inspector'], 'Virtual guiada': ['Inspector', 'Aceptación del cliente en la videollamada'], 'Autoinspección': ['Declaración aceptada por el cliente en el portal el {fecha}'], 'Documental': ['Ejecutivo de inspecciones'] } },
        { tipo: 'salto' },
        { tipo: 'fotos', titulo: 'Registro fotográfico', grupos: ['Exteriores', 'Identificación', 'Motor', 'Interiores', 'Airbags', 'Llantas', 'Extras', 'Daños'], porFila: 3, leyenda: 'paso · fecha hora · GPS · dispositivo' },
        { tipo: 'fotos', titulo: 'Documentos', grupos: ['Documentos'], porFila: 2, nota: 'Ocultar datos personales según LOPDP (pendiente de definir)' },
        { tipo: 'verificaciones', titulo: 'Anexo · evidencia de verificaciones', soloEvidencia: true, condicion: 'hay evidencia adjunta' },
      ] },
    // ===== Vehículos · Resumen para el APS =====
    { id: 'veh-resumen', plantilla: 'Vehículos livianos', desdeVersion: 1, nombre: 'Resumen de inspección vehicular', destino: 'Bróker (APS) y cliente', estado: 'Vigente', version: 1, base: true, paginas: 'Una',
      secciones: [
        { tipo: 'encabezado', logos: ['compania', 'proveedor'], titulo: 'Resumen de inspección vehicular', datosCabecera: ['Caso {caso.numero}', 'Inspección {veh_fecha_hora_inspeccion}', 'Código {documento.codigo}'] },
        { tipo: 'tarjeta', destacado: 'veh_placa', campos: ['veh_marca', 'veh_modelo', 'veh_anio_modelo', 'veh_color', 'veh_kilometraje'], fotosReferencia: ['exteriores_frontal', 'exteriores_posterior'], sinFoto: 'Sin foto' },
        { tipo: 'resultado', titulo: 'Resultado de la inspección', mostrarOrigen: false, mostrarEmision: false, mostrarReglas: false, sinVeredicto: 'No disponible: pendiente de calificación' },
        { tipo: 'hallazgos', titulo: 'Preexistencias', reglas: ['averia', 'testigo', 'labradoBajo', 'labradoAtencion'], textoSinHallazgos: 'Sin preexistencias: sin averías, testigos apagados y neumáticos en buen estado.' },
        { tipo: 'tabla', titulo: 'Extras declarados', grilla: 'ext', columnas: ['Descripción', 'Marca', 'Valor (USD)'], totales: true, condicion: 'hay extras' },
        { tipo: 'fotos', titulo: 'Fotos laterales', pasos: ['exteriores_lateral_izquierdo_de_ade', 'exteriores_lateral_derecho_de_ade'], porFila: 2 },
        { tipo: 'texto', contenido: 'Este resumen no reemplaza las condiciones de la póliza. Consulta el informe completo con tu ejecutivo comercial.' },
      ] },
    // ===== Equipo y maquinaria · Informe de inspección de equipo (etapa 8b · uno por equipo) =====
    // Mismos principios: primero lo que decide; componentes por excepción (solo Regular y Malo); listas compactas; sin silueta (llega en 12a).
    // Hallazgos: reglas de SIRIUS_EQUIPOS.hallazgos. Valores: SiriusEquipos.valores (con el VRN ajustado en calificación, si lo hay).
    // ===== Equipo y maquinaria · Informe de inspección de equipo (etapa 8b · uno por equipo; v1.6 · etapa PE-2a · DEC-310: la maqueta aprobada) =====
    // Mismos principios: primero lo que decide; componentes por excepción (solo Regular y Malo); las listas en tabla (Dato | Valor).
    // Hallazgos: reglas de SIRIUS_EQUIPOS.hallazgos. Valores: SiriusEquipos.valores (con el VRN ajustado en calificación, si lo hay).
    // PE-2a: Asegurabilidad (antes la agregaba el código del PE-2b), Identificación del equipo, Matrícula y propietario y Documentos del operador;
    // «Uso y lugar de operación» empieza con el mapa del lugar (mapa: em_ubicacion_inspeccion) y reemplaza a «Ubicación de la inspección» del PE-2b.
    { id: 'em-informe', plantilla: 'Equipo y maquinaria', desdeVersion: 1, nombre: 'Informe de inspección de equipo', destino: 'Uso interno y emisión', estado: 'Vigente', version: 1, base: true,
      secciones: [
        { tipo: 'encabezado', logos: ['compania', 'proveedor'], titulo: 'Informe de inspección de equipo', datosCabecera: ['Caso {caso.numero}', 'Inspección {em_fecha_hora_inspeccion}', 'Código {documento.codigo}'] },
        { tipo: 'tarjeta', titulo: null, destacado: 'em_tipo', campos: ['em_anio_fabricacion', 'em_serie_chasis', 'em_horometro'], fotosReferencia: ['eq_frontal', 'eq_posterior'], sinFoto: 'Sin foto' },
        { tipo: 'resultado', titulo: 'Resultado', mostrarOrigen: true, mostrarEmision: true, mostrarReglas: true, sinVeredicto: 'Pendiente de calificación' },
        { tipo: 'hallazgos', titulo: 'Hallazgos relevantes', reglas: 'SIRIUS_EQUIPOS.hallazgos', textoSinHallazgos: 'Sin hallazgos relevantes: valores en rango, documentación al día y seguridad completa.' },
        { tipo: 'valores', titulo: 'Valores', mostrarValorReal: true, mostrarFuente: true, mostrarExplicacion: true, ejemploDanio: 50000,
          explicacion: 'La suma asegurada cubre el {pct} % del VRN. En un siniestro parcial se aplica la regla proporcional: la indemnización se reduce en la misma proporción. Por un daño de {danio} se pagarían {pago}.' },
        { tipo: 'asegurabilidad', titulo: 'Asegurabilidad' } /* PE-2c · DEC-320: decisión, cobertura y motivos; sin condiciones */,
        { tipo: 'campos', titulo: 'Identificación del equipo', columnas: 3, campos: [['em_categoria', 'conValor'], ['em_tipo', 'conValor'], ['em_marca', 'conValor'], ['em_modelo', 'conValor'], ['em_anio_fabricacion', 'conValor'], ['em_anio_servicio', 'conValor'], ['em_serie_chasis', 'conValor'], ['em_numero_motor', 'conValor'], ['em_marca_motor', 'conValor'], ['em_potencia', 'conValor'], ['em_capacidad', 'conValor'], ['em_peso_operativo', 'conValor'], ['em_horometro', 'conValor'], ['em_color', 'conValor'], ['em_pais', 'conValor']] },
        { tipo: 'campos', titulo: 'Matrícula y propietario', columnas: 3, campos: [['em_matricula', 'conValor'], ['em_numero_matricula', 'conValor'], ['em_anio_matricula', 'conValor'], ['em_vigencia_matricula', 'conValor'], ['em_especie_matricula', 'conValor'], ['em_documento_propiedad', 'conValor'], ['em_propietario', 'conValor'], ['em_identificacion_propietario', 'conValor'], ['em_avaluo_matricula', 'conValor'], ['em_condicion_matricula', 'conValor']] },
        { tipo: 'campos', titulo: 'Datos de la inspección', columnas: 3, campos: [['em_modalidad_realizada', 'siempre'], ['em_fecha_hora_inspeccion', 'siempre'], ['inspección.lugar (ciudad y coordenadas)', 'conValor'], ['inspector o agencia', 'siempre'], ['caso.sucursal', 'conValor'], ['broker.nombre', 'conValor']] },
        { tipo: 'salto' },
        { tipo: 'tabla', titulo: 'Estado por componentes', grilla: 'em_componentes', porExcepcion: ['Regular', 'Malo'], columnas: ['Componente', 'Estado', 'Observación'], textoTodosNormales: 'Todos los componentes en buen estado ({n} revisados).', restoTexto: 'Resto en buen estado: {lista}.' },
        { tipo: 'lista', presentacion: 'tabla', titulo: 'Uso y lugar de operación', mapa: 'em_ubicacion_inspeccion', campos: ['em_uso', 'em_actividad', 'em_lugar_trabajo', 'em_pernocta', 'em_traslados', 'em_horas_dia', 'em_turnos', 'em_operador', 'em_experiencia_operador', 'em_vigilancia'] },
        { tipo: 'lista', presentacion: 'tabla', titulo: 'Mantenimiento', campos: ['em_bitacora', 'em_preventivo', 'em_frecuencia', 'em_ultimo_mantenimiento', 'em_mantenimiento_quien', 'em_chequeo_previo'] },
        { tipo: 'lista', presentacion: 'tabla', titulo: 'Seguridad', campos: ['em_extintor', 'em_vigencia_extintor', 'em_gps', 'em_gps_proveedor', 'em_alarma_retroceso', 'em_rops'] },
        { tipo: 'lista', presentacion: 'tabla', titulo: 'Documentos del operador', campos: ['em_licencia', 'em_tipo_licencia', 'em_vigencia_licencia', 'em_permiso_operacion', 'em_ficha_tecnica'] },
        { tipo: 'tabla', titulo: 'Implementos y accesorios', grilla: 'em_implementos', columnas: ['Descripción', 'Marca', 'Serie', 'Valor (USD)'], totales: true, condicion: 'hay implementos' },
        { tipo: 'diagrama', titulo: 'Averías', vistas: ['Lateral izquierdo', 'Lateral derecho', 'Frente', 'Superior', 'Posterior'], siluetaSegun: 'Tipo de equipo (SIRIUS_SILUETAS.siluetaEquipo)', condicion: 'hay averías' },
        { tipo: 'tabla', titulo: null, grilla: 'em_averias', columnas: ['#', 'Pieza', 'Tipo de daño', 'Gravedad', 'Profundidad', 'Superficie', 'Foto'], anchos: ['7%', '27%', '16%', '13%', '14%', '12%', '11%'], condicion: 'hay averías', textoSinAverias: 'Sin averías registradas.' },
        { tipo: 'seguimientos', titulo: 'Seguimientos del caso', soloAceptados: true, nota: 'Los aceptados en la calificación para este equipo.' },
        { tipo: 'texto', titulo: 'Observaciones del inspector', contenido: '{em_observacion_general}', condicion: 'tiene valor' },
        { tipo: 'lineaTiempo', titulo: 'Trazabilidad', eventos: ['Solicitud', 'Inspección iniciada', 'Informe enviado', 'Calificación', 'Envío a emisión', 'Emisión'] },
        { tipo: 'firmas', espacio: { separacion: '16 mm', firma: '20 mm' }, segunModalidad: { 'Presencial': ['Quien atiende (firma)', 'Inspector'], 'Virtual guiada': ['Inspector', 'Aceptación del cliente en la videollamada'] } },
        { tipo: 'salto' },
        { tipo: 'fotos', titulo: 'Registro fotográfico', grupos: ['Exteriores', 'Cabina', 'Identificación', 'Equipamiento', 'Seguridad', 'Daños'], porFila: 3, leyenda: 'paso · fecha hora · GPS · dispositivo' },
        { tipo: 'fotos', titulo: 'Documentos', grupos: ['Documentos'], porFila: 2, nota: 'Ocultar datos personales según LOPDP (pendiente de definir)' },
      ] },
    // ===== Equipo y maquinaria · Resumen para el APS (sin valor real ni reglas de envío; v1.6 · PE-2a: la misma portada, Resultado, Hallazgos, Valores, Asegurabilidad e Identificación) =====
    { id: 'em-resumen', plantilla: 'Equipo y maquinaria', desdeVersion: 1, nombre: 'Resumen de inspección de equipo', destino: 'Bróker (APS) y cliente', estado: 'Vigente', version: 1, base: true,
      secciones: [
        { tipo: 'encabezado', logos: ['compania', 'proveedor'], titulo: 'Resumen de inspección de equipo', datosCabecera: ['Caso {caso.numero}', 'Inspección {em_fecha_hora_inspeccion}', 'Código {documento.codigo}'] },
        { tipo: 'tarjeta', destacado: 'em_tipo', campos: ['em_anio_fabricacion', 'em_serie_chasis'], fotosReferencia: ['eq_frontal', 'eq_posterior'], sinFoto: 'Sin foto' },
        { tipo: 'resultado', titulo: 'Resultado de la inspección', mostrarOrigen: false, mostrarEmision: false, mostrarReglas: false, sinVeredicto: 'No disponible: pendiente de calificación' },
        { tipo: 'hallazgos', titulo: 'Hallazgos', reglas: ['infraseguro', 'sobreseguro', 'sinMatricula', 'licencia', 'extintor', 'sinGps', 'hidraulico', 'pernocta', 'sinMantenimiento', 'antiguedad'], textoSinHallazgos: 'Sin hallazgos: documentación al día, seguridad completa y suma asegurada acorde al valor del equipo.' },
        { tipo: 'valores', titulo: 'Suma asegurada', mostrarValorReal: false, mostrarFuente: false, mostrarExplicacion: false, recomendacion: 'Se recomienda actualizar la suma asegurada al VRN.' },
        { tipo: 'asegurabilidad', titulo: 'Asegurabilidad' } /* PE-2c · DEC-320: decisión, cobertura y motivos; sin condiciones */,
        { tipo: 'campos', titulo: 'Identificación del equipo', columnas: 3, campos: [['em_categoria', 'conValor'], ['em_tipo', 'conValor'], ['em_marca', 'conValor'], ['em_modelo', 'conValor'], ['em_anio_fabricacion', 'conValor'], ['em_anio_servicio', 'conValor'], ['em_serie_chasis', 'conValor'], ['em_numero_motor', 'conValor'], ['em_marca_motor', 'conValor'], ['em_potencia', 'conValor'], ['em_capacidad', 'conValor'], ['em_peso_operativo', 'conValor'], ['em_horometro', 'conValor'], ['em_color', 'conValor'], ['em_pais', 'conValor']] },
        { tipo: 'seguimientos', titulo: 'Seguimientos del caso', soloAceptados: true, soloConexion: true }, /* PE-2d · DEC-320: solo con la conexión (las garantías de la base) */
        { tipo: 'texto', contenido: 'Este resumen no reemplaza las condiciones de la póliza. Consulta el informe completo con tu ejecutivo comercial.' },
      ] },
    // ===== Ramos Técnicos y Generales (desde la v2) · Informe técnico (RG-3c: formulario por secciones; motor vectorial con sirius-documentos-pdf-rg.js) =====
    { id: 'rgt-informe', plantilla: 'Ramos Técnicos y Generales', desdeVersion: 2, nombre: 'Informe técnico', destino: 'Uso interno de la compañía', estado: 'Vigente', version: 1, base: true, codigo: 'RG', archivo: 'Informe-tecnico',
      secciones: [
        { tipo: 'rgPortada', titulo: 'Informe técnico de inspección', medidor: true, modulos: true, notaModulos: 'La línea roja marca el {umbral} % de cada módulo (regla de severidad «{regla}»). Módulos por los ramos del caso.',
          tarjetas: ['ubicacion', 'actividad', 'suma', 'resultado'],
          identificacion: { titulo: 'Identificación del riesgo', coordinacion: { etiqueta: 'Punto de Coordinación' }, campos: [['rg_ubi_direccion', 'Dirección'], ['rg_ubi_parroquia', 'Parroquia'], ['rg_gen_ruc', 'RUC'], ['rg_gen_giro', 'Giro'], ['rg_gen_ciiu', 'Ocupación (CIIU)'], ['{predio}', 'Predio'], ['{terreno}', 'Terreno'] /* RG-4i */, ['{nivel}', 'Nivel de ubicación'], ['{inspeccion}', 'Inspección'], ['{atendio}', 'Atendió']], estructuras: { titulo: 'Estructuras del predio', columnas: ['Estructura', 'Tipo', 'Área dibujada', 'Plantas', 'Área de construcción', 'Pisos', 'Altura'] /* RG-4i: el largo × ancho va con el área dibujada */ } },
          fotos: { titulo: 'Registro fotográfico de la portada', cantidad: 3, secciones: ['rg_gen', 'rg_ubi'], aspecto: 1.6 } },
        { tipo: 'rgCalificacion', titulo: 'Calificación del riesgo', avisosSeveridad: true },
        { tipo: 'rgGarantias', titulo: 'Garantías y recomendaciones', aplicaTodo: 'Predio completo' },
        { tipo: 'rgDecision', titulo: 'Criterio y decisión', nota: 'queda en el Historial del caso' },
        { tipo: 'rgSecciones', omitir: [], resumenFila: { rg_con: ['{rg_con_area}', '{rg_con_pisos} pisos', 'altura {rg_con_altura_m}'], rg_alm: ['{rg_alm_area}'], rg_pmp: [] },
          /* RG-7d · SAL-RG-01: bloques de cada capítulo (se encienden, se apagan y se ordenan en Documento PDF › Contenido) */
          bloques: [{ id: 'datos', on: true }, { id: 'verificacion', on: true }, { id: 'observaciones', on: true }, { id: 'calificacion', on: true }, { id: 'documentos', on: true }, { id: 'fotos', on: true }],
          sinDato: true, fotosPorFila: 2, grupoObservaciones: 'Observaciones', camposTexto: ['rg_lin_descripcion', 'rg_con_preexistencias'], omitirCampos: ['rg_cnc_resumen'],
          fotosEstados: ['Asignada', 'Asignada por el inspector', 'Confirmada', 'Aceptada'], canalMapa: 'Contexto externo', coloresNivel: { n1: 'ok', n2: 'ok', n3: 'warn', n4: 'bad', n5: 'bad' },
          especiales: { rg_lin: { tipo: 'croquis', columnaFila: 'Lindero', distancia: 'rg_lin_distancia', minimo: 'rg_lin_dist_min_colapso', riesgo: 'rg_lin_tipo_riesgo', descripcion: 'rg_lin_descripcion', extra: ['rg_lin_altura_colindante', 'rg_lin_tipo_estructura'], izquierda: ['norte', 'oeste'], derecha: ['este', 'sur'] },
            rg_nat: { tipo: 'fichas', nivel: 'rg_nat_exposicion', descripcion: 'rg_nat_descripcion', colores: { Alta: 'bad', Media: 'warn', Baja: 'ok' } } } },
        { tipo: 'rgTexto', titulo: 'Resumen ejecutivo', campo: 'rg_cnc_resumen' } /* RG-7d */,
        { tipo: 'rgAnexo', titulo: 'Anexo · Decisiones del calificador', estados: ['Retirada'] } /* RG-7d */,
        { tipo: 'firmas', titulo: 'Firmas' },
      ] },
    // ===== Ramos Técnicos y Generales (desde la v2) · Resumen para el APS (sin puntajes, bandas, módulos, criterios ni nombres de reglas) =====
    { id: 'rgt-resumen', plantilla: 'Ramos Técnicos y Generales', desdeVersion: 2, nombre: 'Resumen para el APS', destino: 'Bróker (APS)', estado: 'Vigente', version: 1, base: true, codigo: 'RA', archivo: 'Resumen-APS',
      secciones: [
        { tipo: 'rgPortada', titulo: 'Resumen para el APS', medidor: false, modulos: false, tarjetas: [] },
        { tipo: 'rgDatos', titulo: 'Datos del asegurado', campos: ['rg_gen_asegurado', 'rg_gen_ruc', 'rg_gen_representante_legal', 'rg_gen_entrevistado', 'rg_gen_cargo_entrevistado', 'rg_gen_telefono', 'rg_gen_email'], sinDato: false } /* RG-7d */,
        { tipo: 'rgDatos', titulo: 'Ubicación del riesgo', campos: ['rg_ubi_direccion', 'rg_ubi_parroquia', 'rg_ubi_canton', 'rg_ubi_provincia', 'rg_ubi_region', 'rg_ubi_latitud', 'rg_ubi_longitud', 'rg_ubi_altitud'], sinDato: false } /* RG-7d */,
        { tipo: 'rgResultadoRamos', titulo: 'Resultado por ramo', nota: 'Este documento no muestra puntajes, bandas, módulos ni criterios (regla del Resumen para el APS).' },
        { tipo: 'rgGarantiasAps', titulo: 'Garantías que debe cumplir el asegurado', aplicaTodo: 'Predio completo', excluirTipos: ['Recomendación', 'Documento'] /* RG-7d: van en sus secciones */ },
        { tipo: 'rgRecomendaciones', titulo: 'Recomendaciones', tipos: ['Recomendación'] } /* RG-7d */,
        { tipo: 'rgDocumentos', titulo: 'Documentos solicitados', tipos: ['Documento'] } /* RG-7d */,
        { tipo: 'rgTexto', titulo: 'Resumen ejecutivo', campo: 'rg_cnc_resumen', capitulo: false } /* RG-7d */,
        { tipo: 'rgTarjetas', tarjetas: ['suma', 'actividad', 'siguiente'],
          siguiente: { 'Asegurable': ['Emitir', 'Sin garantías pendientes'], 'Asegurable con garantías': ['Emitir con garantías', 'Seguimiento en SIRIUS hasta su cumplimiento'], 'No asegurable': ['No emitir', 'El riesgo no se acepta en estas condiciones'], '': ['Esperar la calificación', 'La compañía define el resultado y las garantías'] } },
        { tipo: 'rgFotos', titulo: 'Registro fotográfico', cantidad: 3, secciones: ['rg_gen', 'rg_ubi'], aspecto: 1.6 },
        { tipo: 'firmas', titulo: 'Firmas' },
        { tipo: 'texto', contenido: 'Este resumen no reemplaza las condiciones de la póliza. Consulta el informe completo con tu ejecutivo comercial.' },
      ] },
    // ===== Ramos Generales (base: el diseño vigente del bloque S) =====
    { id: 'rg-informe', plantilla: 'Ramos Técnicos y Generales', desdeVersion: 1, hastaVersion: 1, nombre: 'Informe técnico de inspección', destino: 'Uso interno y emisión', estado: 'Retirada', version: 1, base: true,
      reemplazadoPor: 'rgt-informe', retiro: { fecha: '18/12/2026 · 13:57', por: 'Andrea Salazar', motivo: 'Prototipo DP2 reemplazado por el Informe técnico y el Resumen para el APS de la v2' } /* RG-7c */,
      desde: 'SIRIUS_SALIDA_RG (documento «Informe técnico», 18 capítulos y anexo)', nota: 'Se expresa en este modelo sin cambiar el resultado: los PDF de 20195 deben quedar idénticos.' },
    { id: 'rg-resumen', plantilla: 'Ramos Técnicos y Generales', desdeVersion: 1, hastaVersion: 1, nombre: 'Resumen para el APS', destino: 'Bróker (APS)', estado: 'Retirada', version: 1, base: true,
      reemplazadoPor: 'rgt-resumen', retiro: { fecha: '18/12/2026 · 13:57', por: 'Andrea Salazar', motivo: 'Prototipo DP2 reemplazado por el Informe técnico y el Resumen para el APS de la v2' } /* RG-7c */,
      desde: 'SIRIUS_SALIDA_RG (documento «Resumen para el APS»)', nota: 'Idéntico al vigente.' },
  ],

  // ---------- Reglas del diseñador (DEC-126) ----------
  reglasDisenador: [
    'Ubicación: Formularios de inspección › (plantilla) › pestaña «Documento PDF». Una plantilla puede tener varios documentos (p. ej. Informe y Resumen).',
    'Acciones: Agregar documento (vacío o copiando otro), Duplicar, Editar, Retirar (deja de usarse; los PDF ya generados no cambian) y Eliminar (solo si nunca se generó).',
    'Versiones: Borrador → Vigente → Retirada. Publicar pide motivo y muestra el impacto (documentos que se generarán distinto desde ahora). Cada PDF generado guarda la versión con la que se hizo.',
    'Editor en tres columnas, igual que el de plantillas de notificación: secciones (ordenables, con teclado), propiedades de la sección o del campo, y vista previa A4 con un caso real (separador ajustable, zoom y pantalla completa).',
    'Un campo se agrega desde la lista de campos de la plantilla de formulario (con su sección de origen); los campos calculados y las variables del caso también están disponibles.',
    'Las bases no se pueden eliminar, sí duplicar y modificar; siempre hay al menos un documento Vigente por destino.',
  ],

  // ---------- Resultado esperado de ejemplo (Informe interno) ----------
  esperado: {
    '20196-V1': 'Página 1: tarjeta PBA4521 · Toyota Corolla Cross 2022 · Plata · uso Comercial · 41.300 km; Resultado No asegurable · Daños preexistentes no reparados · Calificado por Verónica Lema · regla Diferencia de valor −12,1 % · Emitido por excepción; Hallazgos: 2 averías (la mayor: puerta delantera derecha, Media), valor sugerido −12,1 % (posible sobreseguro), plaqueta panorámica no verificada; Valores 29.700 / 26.100 casco y extras 1.200. Página 2: neumáticos resumidos en una línea (Bridgestone 215/60 R17, 5,1 a 6,2 mm; repuesto 7,8), testigos «Todos apagados (7 revisados)», diagrama con 2 marcas y su tabla, extras con total USD 1.200.',
    '20175-V1': 'Sin hallazgos relevantes; sin sección de averías ni de extras; neumáticos en una línea.',
  },
};
