// SIRIUS · Datos de ejemplo de Cúmulos para las escenas sin conexión (v1.6 · etapa RG-13e · SQL 248: también en rg13e-reportes y rg13e-lectura, con los datos de
//   rg13d; la PML la simula datos-cx-rg13e.js. v1.5 · etapa RG-13d · SQL 246 · 20/12/2026: escenas rg13d-cumulos (Administrador), rg13d-lectura
//   (Suscriptor) y rg13d-inspector (la base responde como a un Inspector) con los datos de rg13c más SIRIUS_CUMULOS v11 (umbrales vacíos con el formato nuevo,
//   umbralesCatalogo, el tramo «Marcado» en lugares, bienes con lugar y mapaPredio), 3 vehículos sin lugar en Quito y rpc('cumulos_fijar_lugar', { p }) simulado.
//   v1.4 · etapa RG-13c · SQL 244 · 19/12/2026: escenas rg13c-cumulos, rg13c-ficha y rg13c-reglas con
//   los datos de rg13b más SIRIUS_CUMULOS v10 (capasMapa.huellas), «ubicacion» = «riesgo» = un uuid de ejemplo (el mismo de cumulos_por_regla) y «huellas» en cada bien;
//   1 a 3 huellas de ejemplo por ubicación con punto y el caso 60060 en Quito (Galpón 1 · 492 m² y Oficinas · 118 m²); rpc('cumulos_huellas', { p_oeste, p_sur,
//   p_este, p_norte } o { p_riesgos }) con { tope, features } (?htope=n baja el tope para probar la nota); R-05 «Por confirmar con reaseguro». v1.3 · etapa RG-13b · SQL 240 · 19/12/2026: escenas rg13b-cumulos, rg13b-ficha, rg13b-reglas y
//   rg13b-reportes con los datos de rg13a más el vehículo del caso 60007 (Ferretería El Tornillo, PCH7492 · KIA · SPORTAGE, en Ibarra, GPS de las fotos ±100 m; el asegurado
//   llega como objeto { nombre, id } como en el SQL 240) y 7 ubicaciones de Ibarra a menos de 200 m; cada fila con asegurado_id, estado_caso y fecha_lugar; configuración
//   con lugares (Predio, GPS de fotos, Solo cantón, Sin lugar), metodosLlano, nombreCorto de bienes y de la capa sísmica y sus colores; el caso 60007 entra en
//   SIRIUS_EJEMPLO.casos para que «Abrir caso» lo abra. v1.2 · etapa RG-13a · SQL 238 y 239 · 19/12/2026: también en rg13a-cumulos y rg13a-zona, con
//   SIRIUS_CUMULOS v7 (bienes Ubicaciones · Vehículos · Equipo y maquinaria con su marcador, reglas con bienes, la capa de amenaza 'nec_sismica' tipo geojson y «Zona sísmica
//   NEC-15» en agregacion): cumulos_ubicaciones y cumulos_resumen con p_bien y todos los bienes (14 vehículos en el lugar de su inspección, la cargadora frontal en Shushufindi y
//   la excavadora en El Coca, por cantón), composicion, tipo_bien, bien, direccion, origen_lugar, zona_sismica, factor_z y zona_sismica_fuente (la zona de ejemplo de
//   SIRIUS_NEC_EJEMPLO, datos-cx-rg13a.js); cumulos_zonas_geojson('nec_sismica' | 'nec_sismica_canton') arma la capa sobre los límites de los cantones. v1.1 · etapa RG-11b · SQL 236 · DEC-425 a DEC-430 · 19/12/2026: también en rg11b-reglas, rg11b-sb311
//   y rg11b-oed, con SIRIUS_CUMULOS v4 (reglas como lista de 5 reglas —3 con cúmulos—, los textos de antes en notas, sb311 y oed); cumulos_resumen devuelve participacion_pct
//   (en %), mayor_caso y la fila sin zona con codigo vacío; cumulos_ubicaciones trae ubicacion y, en las escenas rg11b, predio y 12 ubicaciones sin coberturas; cumulos_por_regla
//   arma los cúmulos por radio, separación o predio sobre las ubicaciones con punto (en las escenas rg11b se acercan algunas para que haya cúmulos) y, por zona, responde
//   «Capa por cargar». v1.0 · etapa RG-11a · SQL 233 y 234 · DEC-418, DEC-425 y DEC-427 · 19/12/2026).
// Solo en rg11a-mapa, rg11a-zona y rg11a-cresta. Con la conexión activa, la pantalla lee SIRIUS_CONEXION.rpc('cumulos_ubicaciones' | 'cumulos_resumen' | 'cumulos_zonas_geojson')
// y configuracion.SIRIUS_CUMULOS; este archivo no se usa.
// · W.SIRIUS_CUMULOS: la configuración como la deja el SQL 233 (versión 3): cresta, agregacion, georreferencia, capasMapa, umbrales y reglas.
// · W.SIRIUS_CX_CUMULOS.rpc(nombre, p): la base simulada con las mismas tres funciones. Las ubicaciones son las de las maquetas A y B (Quito 412 y USD 2,42 M,
//   Guayaquil, Cuenca, Manta…; total 1.248 y USD 7,0 M), repartidas con una semilla fija dentro de su cantón; los límites salen de datos-zonas-ecuador.js
//   (W.SIRIUS_ZONAS_EC, INEC 2015), que se carga aquí solo para estas escenas. La CRESTA se arma uniendo las provincias de cada zona de SIRIUS_CUMULOS.cresta.
// · Las capas base son las de sirius-mapas (en estas escenas, la base simulada de datos-cx-predio.js): ninguna URL vive en este archivo ni en la pantalla.
(function () {
  const W = window;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ESC = ['rg11a-mapa', 'rg11a-zona', 'rg11a-cresta', 'rg11b-reglas', 'rg11b-sb311', 'rg11b-oed' /* RG-11b */, 'rg13a-cumulos', 'rg13a-zona' /* RG-13a */, 'rg13b-cumulos', 'rg13b-ficha', 'rg13b-reglas', 'rg13b-reportes' /* RG-13b */, 'rg13c-cumulos', 'rg13c-ficha', 'rg13c-reglas' /* RG-13c */, 'rg13d-cumulos', 'rg13d-lectura', 'rg13d-inspector' /* RG-13d */, 'rg13e-reportes', 'rg13e-lectura' /* RG-13e */]; if (ESC.indexOf(esc0()) < 0) return;
  const R13D = esc0().indexOf('rg13d-') === 0 || esc0().indexOf('rg13e-') === 0 /* RG-13e: los datos de rg13d */, R13C = esc0().indexOf('rg13c-') === 0 || R13D, R13B = esc0().indexOf('rg13b-') === 0 || R13C, R13 = esc0().indexOf('rg13a-') === 0 || R13B, R11B = esc0().indexOf('rg11b-') === 0 || R13;
  // ---------- Configuración (SQL 233 · configuracion.SIRIUS_CUMULOS v3) ----------
  W.SIRIUS_CUMULOS = W.SIRIUS_CUMULOS || {
    version: 3, __fecha: '2026-12-19T15:40', __por: 'Andrea Salazar',
    filtros: { cobertura: 'Terremoto', nivel: 'canton' },
    cresta: { nombre: 'CRESTA · zonas de baja resolución', zonas: [
      { codigo: 'EC-01', nombre: 'Guayas', provincias: ['09'] },
      { codigo: 'EC-02', nombre: 'Pichincha', provincias: ['17'] },
      { codigo: 'EC-03', nombre: 'Resto del país', resto: true }] },
    agregacion: [
      { id: 'provincia', nombre: 'Provincia', capa: 'provincia', sinZona: 'Sin provincia' },
      { id: 'canton', nombre: 'Cantón', capa: 'canton', sinZona: 'Sin cantón' },
      { id: 'cresta', nombre: 'Zona CRESTA', capa: 'cresta', sinZona: 'Sin zona CRESTA' },
      { id: 'zona_sismica', nombre: 'Zona sísmica (NEC)', capa: null, sinZona: 'Sin zona sísmica', requiere: 'zona_sismica', aviso: 'Capa por cargar' }],
    georreferencia: { niveles: [
      { id: 'punto', nombre: 'Punto GPS de la inspección', descripcion: 'Precisión de 100 m o menos' },
      { id: 'punto_impreciso', nombre: 'Punto con baja precisión', descripcion: 'Más de 100 m: cuenta en su zona, se dibuja en el punto' },
      { id: 'canton', nombre: 'Centro del cantón', descripcion: 'Sin punto: se dibuja en el centro de su cantón' },
      { id: 'sin', nombre: 'Sin ubicación', descripcion: 'Sin cantón: no se dibuja; corrige la ciudad del caso' }] },
    capasMapa: {
      base: ['osm-calles', 'esri-imagen'], baseInicial: 'osm-calles', centro: [-1.6, -78.6], zoom: 6,
      zonas: { clases: 5, metodo: 'cuantiles', colores: ['--cyan-100', '--cyan-300', '--cyan-500', '--cyan-700', '--blue-800'], borde: '--blue-900', bordeSel: '--gold-500', opacidad: 0.62 },
      ubicaciones: { agruparHastaZoom: 8, radioMin: 2.5, radioMax: 9, color: '--blue-900', halo: '#FFFFFF' },
      amenazas: [
        { id: 'sismica', nombre: 'Zonificación sísmica NEC', fuente: 'NEC-SE-DS 2015', estado: 'Por cargar' },
        { id: 'inundacion', nombre: 'Susceptibilidad a inundación', fuente: 'SNGRE', estado: 'En gestión con la fuente' },
        { id: 'volcanica', nombre: 'Peligro volcánico', fuente: 'IG-EPN', estado: 'Por cargar' },
        { id: 'tsunami', nombre: 'Inundación por tsunami', fuente: 'INOCAR', estado: 'Por cargar' }] },
    umbrales: [
      { id: 'U-01', nombre: 'Cantón con más del 30 % de la cartera de terremoto', nivel: 'canton', cobertura: 'Terremoto', medida: 'participacion', limite: 30, estado: 'Ejemplo · por definir con reaseguro' }],
    reglas: { valorTotal: 'El valor suma edificio, contenidos y lucro cesante de cada ubicación con la cobertura elegida.', conPunto: ['punto', 'punto_impreciso'], cuantas: 'Una ubicación cuenta una vez aunque tenga varias coberturas.' } };
  // ---------- RG-11b · SQL 236: configuración v4 (reglas de cúmulo, SB 311 y OED) ----------
  if (R11B && W.SIRIUS_CUMULOS && !Array.isArray(W.SIRIUS_CUMULOS.reglas)) { const K = W.SIRIUS_CUMULOS; Object.assign(K, { version: 4, __fecha: '2026-12-19T19:10', notas: K.reglas,
    reglas: [
      { id: 'R-01', nombre: 'Incendio · suma asegurada en un radio', metodo: 'radio', radioMetros: 200, estado: 'Activo', coberturas: ['Incendio y líneas aliadas'] },
      { id: 'R-02', nombre: 'Incendio · edificaciones contiguas', metodo: 'separacion', distanciaMetros: 15, estado: 'Activo', coberturas: ['Incendio y líneas aliadas'] },
      { id: 'R-03', nombre: 'Mismo predio · varias pólizas', metodo: 'predio', estado: 'Activo', coberturas: ['Incendio y líneas aliadas', 'Robo'] },
      { id: 'R-04', nombre: 'Terremoto · por zona sísmica', metodo: 'zona', capa: 'zona_sismica', estado: 'Capa por cargar', coberturas: ['Terremoto'] },
      { id: 'R-05', nombre: 'Terremoto · suma en un radio de 500 m', metodo: 'radio', radioMetros: 500, estado: 'Inactiva', coberturas: ['Terremoto'] }],
    sb311: { nombre: 'SB 311 · cúmulo de terremoto', estado: 'Por confirmar el formato vigente con la SCVS', agregacion: 'zona_sismica', cobertura: 'Terremoto',
      zonas: [{ codigo: 'I', factorZ: 0.15, amenaza: 'Intermedia' }, { codigo: 'II', factorZ: 0.25, amenaza: 'Alta' }, { codigo: 'III', factorZ: 0.30, amenaza: 'Alta' }, { codigo: 'IV', factorZ: 0.35, amenaza: 'Alta' }, { codigo: 'V', factorZ: 0.40, amenaza: 'Alta' }, { codigo: 'VI', factorZ: 0.50, amenaza: 'Muy alta' }] },
    oed: { nombre: 'Open Exposure Data (OED) · archivo de ubicaciones', campos: { PortNumber: 'ASUR-RG', AccNumber: 'caso', LocNumber: 'ubicacion', LocName: 'asegurado', CountryCode: 'EC', AreaCode: 'canton_codigo', GeogName1: 'cresta',
      Latitude: 'lat_mapa', Longitude: 'lng_mapa', LocPerilsCovered: 'coberturas', OccupancyCode: 'tipo_riesgo', NumberOfBuildings: 'estructuras', NumberOfStoreys: 'pisos', FloorArea: 'area', BuildingTIV: 'valor_edificio', ContentsTIV: 'valor_contenidos', BITIV: 'valor_lucro', LocCurrency: 'USD' } } }); }
  // ---------- RG-13a · SQL 238 y 239: configuración v7 (bienes, reglas con bienes, amenaza sísmica NEC-15 como capa geojson) ----------
  if (R13 && W.SIRIUS_CUMULOS && !W.SIRIUS_CUMULOS.bienes) { const K = W.SIRIUS_CUMULOS; Object.assign(K, { version: 7, __fecha: '2026-12-19T20:00',
    filtros: Object.assign({}, K.filtros, { cobertura: '' }),
    bienes: [{ composicion: 'Ubicación', nombre: 'Ubicaciones', incluir: true, marcador: 'circulo', textoLugar: 'Punto del predio' }, { composicion: 'Vehículo', nombre: 'Vehículos', incluir: true, marcador: 'cuadrado', textoLugar: 'Lugar de la inspección' }, { composicion: 'Equipo', nombre: 'Equipo y maquinaria', incluir: true, marcador: 'triangulo', textoLugar: 'Lugar de trabajo' }] });
    K.agregacion = K.agregacion.map((a) => (a.id === 'zona_sismica' ? Object.assign({}, a, { nombre: 'Zona sísmica NEC-15', sinZona: 'Sin zona NEC' }) : a));
    K.reglas.forEach((r) => { if (r.metodo === 'zona' && r.capa === 'zona_sismica') r.estado = 'Activo'; /* SQL 238: la capa ya está */ r.bienes = r.metodo === 'predio' ? ['Ubicación'] : r.coberturas.indexOf('Terremoto') >= 0 ? ['Ubicación', 'Vehículo', 'Equipo'] : ['Ubicación', 'Equipo']; });
    K.capasMapa = Object.assign({}, K.capasMapa, { amenazas: [{ id: 'nec_sismica', nombre: 'Amenaza sísmica · NEC-15', fuente: 'NEC-SE-DS 2015', atribucion: 'NEC-SE-DS 2015', estado: 'Activo', tipo: 'geojson', rpc: 'cumulos_zonas_geojson', capa: 'nec_sismica', colorPor: 'zona', opacidad: 0.45 }].concat(K.capasMapa.amenazas.filter((a) => a.id !== 'sismica')) });
    K.oed.campos = Object.assign({}, K.oed.campos, { LocUserDef1: 'tipo_bien' }); }
  // ---------- RG-13b · SQL 240: lugares, textos en palabras simples, nombres cortos y colores de la capa sísmica ----------
  if (R13B && W.SIRIUS_CUMULOS && !W.SIRIUS_CUMULOS.lugares) { const K = W.SIRIUS_CUMULOS; Object.assign(K, { version: 8, __fecha: '2026-12-19T20:50',
    lugares: [{ id: 'predio', nombre: 'Predio', geo: ['punto', 'punto_impreciso'], composicion: ['Ubicación'], color: '--blue-900' }, { id: 'fotos', nombre: 'GPS de fotos', geo: ['punto', 'punto_impreciso'], color: '--cyan-500' },
      { id: 'canton', nombre: 'Solo cantón', geo: ['canton'], color: '--neutral-400' }, { id: 'sin', nombre: 'Sin lugar', geo: ['sin'], color: '--gold-500', ubicar: true, ayuda: 'sin lugar en el mapa: corrige la dirección o la ciudad del caso' }],
    metodosLlano: { radio: '{bienes} a menos de {radioMetros} m entre sí', separacion: 'Edificaciones a menos de {distanciaMetros} m una de otra', predio: '{bienes} en el mismo predio', zona: '{bienes} en la misma {capa}' } });
    K.bienes = K.bienes.map((b) => Object.assign({}, b, { nombreCorto: b.composicion === 'Equipo' ? 'Equipos' : b.nombre }));
    K.capasMapa = Object.assign({}, K.capasMapa, { amenazas: K.capasMapa.amenazas.map((a) => (a.id === 'nec_sismica' ? Object.assign({}, a, { nombreCorto: 'Sísmica NEC-15', colores: ['#F3EAD3', '#EFD9A7', '#E9BC7C', '#E29A63', '#D6744A', '#BB4A2E'] }) : a)) }); }
  if (R13B && W.SIRIUS_EJEMPLO && Array.isArray(W.SIRIUS_EJEMPLO.casos) && !W.SIRIUS_EJEMPLO.casos.some((c) => c.id === '60007')) W.SIRIUS_EJEMPLO.casos.push({ id: '60007', orden: 'OE-2026-11407', ramo: 'Vehículos', broker: 'Broker Pacífico', asegurado: 'Ferretería El Tornillo', ident: '1090000007001', placa: 'PCH7492', bien: 'Placa PCH7492, KIA SPORTAGE', fecha: '2026-12-10', sucursal: 'Ibarra', backoffice: 'Verónica Lema', estado: 'Emitida', responsable: 'Marco Tapia', comercial: 'Santiago Ortiz' }); /* RG-13b */
  // ---------- RG-13c · SQL 244: capa de huellas (v10) y R-05 por confirmar ----------
  if (R13C && W.SIRIUS_CUMULOS && !(W.SIRIUS_CUMULOS.capasMapa || {}).huellas) { const K = W.SIRIUS_CUMULOS; K.version = 10; K.__fecha = '2026-12-19T22:00';
    K.capasMapa = Object.assign({}, K.capasMapa, { huellas: { nombre: 'Huellas de las edificaciones', desdeZoom: 16, max: 800, relleno: '#0B2E59', borde: '#0B2E59', bordeSel: '--gold-500', opacidad: 0.4, nota: 'Acerca el mapa para ver las edificaciones' } });
    K.reglas.forEach((r) => { if (r.id === 'R-05') r.estado = 'Por confirmar con reaseguro'; }); }
  // ---------- RG-13d · SQL 246: configuración v11 (umbrales con un formato, catálogo, «Marcado» y bienes con su lugar) ----------
  if (R13D && W.SIRIUS_CUMULOS && !W.SIRIUS_CUMULOS.umbralesCatalogo) { const K = W.SIRIUS_CUMULOS; K.version = 11; K.__fecha = '2026-12-19T23:40';
    K.umbrales = []; K.umbralesCatalogo = { tipos: [{ id: 'participacion', nombre: 'Participación', unidad: '%' }, { id: 'valor', nombre: 'Valor expuesto', unidad: 'USD' }], estados: ['Activo', 'Por confirmar con reaseguro', 'Inactivo'], activo: 'Activo', nota: 'Solo los límites «Activo» marcan zonas; los demás se muestran como «Por confirmar».' };
    K.lugares = [{ id: 'marcado', nombre: 'Marcado', origen: 'Punto marcado', color: '--purple-500' }].concat((K.lugares || []).map((l) => Object.assign({}, l, l.id === 'fotos' || l.id === 'canton' ? { marcable: true } : {})));
    K.bienes = K.bienes.map((b) => Object.assign({}, b, b.composicion === 'Ubicación' ? { lugar: ['predio'], mapaPredio: true } : { lugar: ['predio', 'fotos'] })); K.historial = []; }
  if (R13C && W.SIRIUS_EJEMPLO && Array.isArray(W.SIRIUS_EJEMPLO.casos) && !W.SIRIUS_EJEMPLO.casos.some((c) => c.id === '60060')) W.SIRIUS_EJEMPLO.casos.push({ id: '60060', orden: 'OE-2026-11460', ramo: 'Incendio y líneas aliadas', broker: 'Broker Pacífico', asegurado: 'Bodegas del Norte de prueba S.A.', ident: '1790000060001', placa: '', bien: 'Galpón y oficinas, Quito', fecha: '2026-11-18', sucursal: 'Quito', backoffice: 'Verónica Lema', estado: 'Emitida', responsable: 'Marco Tapia', comercial: 'Santiago Ortiz' }); /* RG-13c */
  // ---------- Ubicaciones de las maquetas (cantón INEC · ubicaciones · valor total) ----------
  const EJ = { corte: '2026-12-19T17:30', cantones: [
    ['1701', 412, 2420000], ['0901', 286, 1640000], ['0101', 118, 610000], ['1308', 72, 405000], ['0916', 38, 300000], ['1705', 46, 260000], ['1801', 44, 210000],
    ['0601', 26, 200000], ['2301', 40, 190000], ['1301', 36, 170000], ['0701', 34, 165000], ['1101', 26, 120000], ['0907', 22, 110000], ['1001', 24, 105000], ['', 24, 95000]],
    tipos: ['Comercial', 'Comercial', 'Oficinas', 'Industrial', 'Casa habitación', 'Casa habitación', 'HORECA', 'Educación', 'Servicios'],
    nombres: [['Distribuidora', 'Ferretería', 'Inmobiliaria', 'Panificadora', 'Bodegas', 'Farmacia', 'Hostal', 'Unidad Educativa', 'Taller', 'Textiles', 'Comercial', 'Importadora'],
      ['del Valle', 'Andina', 'del Pacífico', 'Central', 'La Sierra', 'Austral', 'del Norte', 'del Sur', 'Los Andes', 'El Bosque', 'San Pedro', 'La Costa']],
    coberturas: { base: ['Incendio y líneas aliadas', 'Terremoto'], extra: [['Robo', 0.35], ['Equipo electrónico', 0.15]] }, nec: null /* el SQL 234 todavía no carga la zona sísmica */ };
  W.SIRIUS_CUMULOS_EJEMPLO = EJ;
  // ---------- Base simulada ----------
  let zonasP = null;
  const cargarZonas = () => zonasP || (zonasP = W.SIRIUS_ZONAS_EC ? Promise.resolve(W.SIRIUS_ZONAS_EC) : new Promise((ok) => { const s = document.createElement('script'); s.src = 'datos-zonas-ecuador.js'; s.onload = () => ok(W.SIRIUS_ZONAS_EC || null); s.onerror = () => ok(null); document.head.appendChild(s); }));
  const semilla = (n) => { let x = n >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; };
  const anillos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
  const dentro = (pt, g) => anillos(g).some((pol) => { let c = false; const r = pol[0]; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if (((a[1] > pt[1]) !== (b[1] > pt[1])) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; });
  const caja = (g) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; anillos(g).forEach((p) => p[0].forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })); return [x0, y0, x1, y1]; };
  const C = W.SIRIUS_CUMULOS, NT = Array.isArray(C.reglas) ? (C.notas || {}) : C.reglas /* RG-11b */, crestaDe = (prov) => { const Z = C.cresta.zonas, z = Z.find((x) => (x.provincias || []).indexOf(prov) >= 0) || Z.find((x) => x.resto); return z || null; };
  let filasP = null;
  const filas = () => filasP || (filasP = cargarZonas().then((Z) => { if (!Z) return null; const FC = {}, FP = {}; Z.canton.features.forEach((f) => { FC[f.properties.codigo] = f; }); Z.provincia.features.forEach((f) => { FP[f.properties.codigo] = f; });
    const rnd = semilla(20261219), out = []; let caso = 70001;
    EJ.cantones.forEach(([cod, n, total]) => { const f = FC[cod], prov = cod ? FP[cod.slice(0, 2)] : null, cr = cod ? crestaDe(cod.slice(0, 2)) : null, bx = f ? caja(f.geometry) : null;
      // un centro del cantón que caiga dentro: el promedio de unos puntos internos
      const interior = () => { for (let k = 0; k < 400; k++) { const p = [bx[0] + rnd() * (bx[2] - bx[0]), bx[1] + rnd() * (bx[3] - bx[1])]; if (dentro(p, f.geometry)) return p; } return [(bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2]; };
      const centro = f ? (() => { let sx = 0, sy = 0; const P = []; for (let k = 0; k < 12; k++) P.push(interior()); P.forEach(([x, y]) => { sx += x; sy += y; }); const m = [sx / P.length, sy / P.length]; return dentro(m, f.geometry) ? m : P[0]; })() : null;
      const sig = f ? Math.max(0.015, Math.min(0.07, (bx[2] - bx[0]) / 10)) : 0, gauss = () => { const u = Math.max(1e-9, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
      const nucleo = f ? (() => { for (let k = 0; k < 200; k++) { const p = [centro[0] + gauss() * sig, centro[1] + gauss() * sig * 1.3]; if (dentro(p, f.geometry)) return p; } return centro; }) : null; /* alrededor del centro urbano, dentro del cantón */
      const pesos = []; for (let i = 0; i < n; i++) pesos.push(Math.pow(rnd(), 2.2) + 0.05); const sp = pesos.reduce((a, b) => a + b, 0); let resto = total;
      for (let i = 0; i < n; i++) { const t = i === n - 1 ? resto : Math.round(total * pesos[i] / sp); resto -= t; const ed = Math.round(t * (0.55 + rnd() * 0.2)), co = Math.round((t - ed) * (0.7 + rnd() * 0.25)), lu = t - ed - co;
        const r0 = rnd(), geo = !f ? 'sin' : r0 < 0.79 ? 'punto' : r0 < 0.86 ? 'punto_impreciso' : 'canton', pt = geo === 'punto' || geo === 'punto_impreciso' ? nucleo() : geo === 'canton' ? centro : null;
        const cob = EJ.coberturas.base.slice(); EJ.coberturas.extra.forEach(([c, p]) => { if (rnd() < p) cob.push(c); });
        const tipo = EJ.tipos[Math.floor(rnd() * EJ.tipos.length)], nom = tipo === 'Casa habitación' ? 'Vivienda ' + caso : EJ.nombres[0][Math.floor(rnd() * 12)] + ' ' + EJ.nombres[1][Math.floor(rnd() * 12)] + ' S.A.';
        out.push({ caso: String(caso), ubicacion: 'U-' + (caso++) + '-1' /* RG-11b */, asegurado: nom, tipo_riesgo: tipo, coberturas: cob, valor_edificio: ed, valor_contenidos: co, valor_lucro: lu, valor_total: t,
          provincia: prov ? prov.properties.nombre : null, provincia_codigo: prov ? prov.properties.codigo : null, canton: f ? f.properties.nombre : null, canton_codigo: f ? cod : null,
          cresta: cr ? cr.codigo : null, cresta_nombre: cr ? cr.nombre : null, zona_sismica: EJ.nec, georreferencia: geo, precision: geo === 'punto' ? Math.round(5 + rnd() * 60) : geo === 'punto_impreciso' ? Math.round(120 + rnd() * 400) : null,
          estructuras: 1 + Math.floor(rnd() * 3), area: Math.round(150 + rnd() * 2400), pisos: 1 + Math.floor(rnd() * 6),
          lat_mapa: pt ? Math.round(pt[1] * 1e6) / 1e6 : null, lng_mapa: pt ? Math.round(pt[0] * 1e6) / 1e6 : null, lugar_mapa: geo === 'canton' ? 'canton' : pt ? 'punto' : null, ciudad_informada: f ? '' : 'Sin ciudad en la solicitud' }); } });
    if (R11B) acercar(out); if (R13) conBienes(out); if (R13B) conFicha(out); if (R13D) sinLugar(out); if (R13C) conHuellas(out); return out; }));
  // RG-13a: cada fila con composicion, tipo_bien, bien, direccion, origen_lugar y la zona NEC de ejemplo; más 14 vehículos (en el lugar de su inspección) y 2 equipos (por cantón).
  function conBienes(L) { const N = W.SIRIUS_NEC_EJEMPLO, rnd = semilla(1303), zon = (u) => { const zz = N && u.canton_codigo ? N.zonaDe(u.canton_codigo) : null; u.zona_sismica = zz; u.factor_z = zz ? N.z(zz) : null; u.zona_sismica_fuente = zz ? N.fuente(u.canton) : null; };
    L.forEach((u) => { Object.assign(u, { composicion: 'Ubicación', tipo_bien: u.tipo_riesgo, bien: u.asegurado + (u.canton ? ' · ' + u.canton : ''), direccion: u.canton ? 'Dirección de la solicitud, ' + u.canton : '', origen_lugar: u.georreferencia === 'punto' || u.georreferencia === 'punto_impreciso' ? 'Punto del predio (GPS de la inspección)' : u.georreferencia === 'canton' ? 'Centro del cantón (sin punto)' : 'Sin ubicación' }); zon(u); });
    const ref = (cod) => L.find((u) => u.canton_codigo === cod && u.lat_mapa != null && u.georreferencia === 'punto') || L.find((u) => u.canton_codigo === cod);
    const VEH = [['1701', 'PCH7492', 'KIA', 'SPORTAGE', 32500], ['1701', 'PBX1123', 'TOYOTA', 'FORTUNER', 48900], ['1701', 'PDA5510', 'CHEVROLET', 'D-MAX', 36400], ['1701', 'PCQ0871', 'HYUNDAI', 'TUCSON', 34100], ['0901', 'GSC7810', 'MAZDA', 'BT-50', 31800], ['0901', 'GTA2044', 'NISSAN', 'FRONTIER', 35600],
      ['0901', 'GBP3398', 'TOYOTA', 'HILUX', 41200], ['1801', 'TBC4410', 'KIA', 'SORENTO', 39700], ['1801', 'TAA9035', 'CHEVROLET', 'SAIL', 15900], ['0101', 'ABH6620', 'VOLKSWAGEN', 'AMAROK', 44800], ['0101', 'AAC1180', 'RENAULT', 'DUSTER', 21900], ['1308', 'MBD2209', 'FORD', 'RANGER', 37300], ['1801', 'TCD5521', 'TOYOTA', 'RAV4', 38900], ['1705', 'PCN3307', 'SUZUKI', 'GRAND VITARA', 23600]];
    let caso = 72001; VEH.forEach(([cod, placa, marca, modelo, v]) => { const r = ref(cod); if (!r) return; const d = 300 + rnd() * 2200, a = rnd() * 2 * Math.PI, la = r.lat_mapa + Math.sin(a) * d / 110574, ln = r.lng_mapa + Math.cos(a) * d / (111320 * Math.cos(r.lat_mapa * Math.PI / 180));
      const u = { caso: String(caso), ubicacion: 'V-' + caso++ + '-1', asegurado: r.asegurado, tipo_riesgo: 'Vehículo liviano', coberturas: ['Todo riesgo vehicular', 'Terremoto'], valor_edificio: 0, valor_contenidos: 0, valor_lucro: 0, valor_total: v, provincia: r.provincia, provincia_codigo: r.provincia_codigo, canton: r.canton, canton_codigo: cod,
        cresta: r.cresta, cresta_nombre: r.cresta_nombre, georreferencia: 'punto', precision: Math.round(4 + rnd() * 20), estructuras: null, area: null, pisos: null, lat_mapa: Math.round(la * 1e6) / 1e6, lng_mapa: Math.round(ln * 1e6) / 1e6, lugar_mapa: 'punto', ciudad_informada: '',
        composicion: 'Vehículo', tipo_bien: 'Vehículo liviano', bien: placa + ' · ' + marca + ' · ' + modelo, direccion: 'Lugar de la inspección, ' + r.canton, origen_lugar: 'Lugar de la inspección (GPS de las fotos)' }; zon(u); L.push(u); });
    [['2104', 'Cargadora frontal', 'CATERPILLAR 950GC · serie CAT0950GCX01', 186000], ['2201', 'Excavadora', 'CATERPILLAR 320 GX · serie CAT0320GXK11', 164000]].forEach(([cod, tipo, bien, v]) => { const Z0 = W.SIRIUS_ZONAS_EC, f = Z0 && Z0.canton.features.find((x) => x.properties.codigo === cod), p = Z0 && Z0.provincia.features.find((x) => x.properties.codigo === cod.slice(0, 2)), cr = crestaDe(cod.slice(0, 2)), ctr = f ? (() => { const b = caja(f.geometry); return [(b[1] + b[3]) / 2, (b[0] + b[2]) / 2]; })() : null;
      const u = { caso: String(caso), ubicacion: 'E-' + caso++ + '-1', asegurado: cod === '2104' ? 'Constructora Oriental de prueba S.A.' : 'Servicios Petroleros de prueba S.A.', tipo_riesgo: tipo, coberturas: ['Equipo y maquinaria', 'Terremoto'], valor_edificio: 0, valor_contenidos: 0, valor_lucro: 0, valor_total: v, provincia: p ? p.properties.nombre : null, provincia_codigo: cod.slice(0, 2), canton: f ? f.properties.nombre : null, canton_codigo: cod,
        cresta: cr ? cr.codigo : null, cresta_nombre: cr ? cr.nombre : null, georreferencia: 'canton', precision: null, estructuras: null, area: null, pisos: null, lat_mapa: ctr ? Math.round(ctr[0] * 1e6) / 1e6 : null, lng_mapa: ctr ? Math.round(ctr[1] * 1e6) / 1e6 : null, lugar_mapa: 'canton', ciudad_informada: '',
        composicion: 'Equipo', tipo_bien: tipo, bien, direccion: 'Lugar de trabajo: ' + (f ? f.properties.nombre : ''), origen_lugar: 'Cantón del lugar de trabajo (sin GPS)' }; zon(u); L.push(u); }); }
  // RG-13b · SQL 240: el vehículo del caso 60007 en Ibarra (el asegurado como objeto), 7 ubicaciones de Ibarra a menos de 200 m y, en cada fila, asegurado_id, estado_caso y fecha_lugar.
  function conFicha(L) { const rnd = semilla(1313), ids = {}; let k = 4400; const M_LAT = 110574, mLng = (la) => 111320 * Math.cos(la * Math.PI / 180);
    const ref = L.find((u) => u.canton_codigo === '1001' && u.georreferencia === 'punto' && u.composicion === 'Ubicación');
    if (ref) { L.filter((u) => u.canton_codigo === '1001' && u.georreferencia === 'punto' && u !== ref).slice(0, 7).forEach((u, i) => { const d = 30 + i * 22, a = rnd() * 2 * Math.PI; u.lat_mapa = Math.round((ref.lat_mapa + Math.sin(a) * d / M_LAT) * 1e6) / 1e6; u.lng_mapa = Math.round((ref.lng_mapa + Math.cos(a) * d / mLng(ref.lat_mapa)) * 1e6) / 1e6; });
      const u = { caso: '60007', ubicacion: 'V-60007-1', asegurado: { nombre: 'Ferretería El Tornillo', id: 'CLI-60007' }, tipo_riesgo: 'Vehículo liviano', coberturas: ['Todo riesgo', 'Terremoto', 'Robo'], valor_edificio: 0, valor_contenidos: 0, valor_lucro: 0, valor_total: 17000, provincia: ref.provincia, provincia_codigo: ref.provincia_codigo, canton: ref.canton, canton_codigo: '1001',
        cresta: ref.cresta, cresta_nombre: ref.cresta_nombre, georreferencia: 'punto', precision: 100, estructuras: null, area: null, pisos: null, lat_mapa: Math.round((ref.lat_mapa + 60 / M_LAT) * 1e6) / 1e6, lng_mapa: ref.lng_mapa, lugar_mapa: 'punto', ciudad_informada: '',
        composicion: 'Vehículo', tipo_bien: 'Vehículo', bien: 'PCH7492 · KIA · SPORTAGE', direccion: 'Lugar de la inspección, Ibarra', origen_lugar: 'Lugar de la inspección (GPS de las fotos)', fecha_lugar: '2026-12-14', estado_caso: 'Emitido',
        zona_sismica: ref.zona_sismica, factor_z: ref.factor_z, zona_sismica_fuente: ref.zona_sismica_fuente }; L.push(u); }
    L.forEach((u, i) => { const n = typeof u.asegurado === 'object' ? u.asegurado.nombre : u.asegurado; if (!ids[n]) ids[n] = 'CLI-' + (k++); u.asegurado_id = u.asegurado_id || (typeof u.asegurado === 'object' ? u.asegurado.id : ids[n]); u.estado_caso = u.estado_caso || (i % 23 === 7 ? 'En renovación' : 'Emitido');
      if (!u.fecha_lugar && u.lat_mapa != null && u.georreferencia !== 'canton') u.fecha_lugar = '2026-' + String(9 + (i % 4)).padStart(2, '0') + '-' + String(1 + (i * 7) % 28).padStart(2, '0'); }); }
  // RG-13d: 3 vehículos de Quito sin lugar (la inspección no trajo GPS de las fotos), para «Ubicar» › «Marcar lugar».
  function sinLugar(L) { const N = W.SIRIUS_NEC_EJEMPLO, q = L.find((u) => u.canton_codigo === '1701') || {}; [['72101', 'PDF1234 · CHEVROLET · SPARK GT', 'Comercial Andina de prueba S.A.', 14900], ['72102', 'PCK5521 · HYUNDAI · ACCENT', 'Distribuidora del Norte de prueba S.A.', 18200], ['72103', 'PBA8890 · KIA · RIO', 'Panificadora Central de prueba S.A.', 16400]].forEach(([c, bien, ase, v]) => {
      const zz = N ? N.zonaDe('1701') : null; L.push({ caso: c, ubicacion: 'V-' + c + '-1', asegurado: ase, tipo_riesgo: 'Vehículo liviano', coberturas: ['Todo riesgo vehicular', 'Terremoto'], valor_edificio: 0, valor_contenidos: 0, valor_lucro: 0, valor_total: v, provincia: q.provincia, provincia_codigo: '17', canton: q.canton, canton_codigo: '1701', cresta: q.cresta, cresta_nombre: q.cresta_nombre,
        georreferencia: 'sin', precision: null, estructuras: null, area: null, pisos: null, lat_mapa: null, lng_mapa: null, lugar_mapa: '', ciudad_informada: 'Quito', composicion: 'Vehículo', tipo_bien: 'Vehículo liviano', bien, direccion: '', origen_lugar: 'Sin ubicación (la inspección no trajo el GPS de las fotos)', estado_caso: 'Emitido', zona_sismica: zz, factor_z: zz && N ? N.z(zz) : null, zona_sismica_fuente: N ? N.fuente('Quito') : null }); }); }
  // RG-13c · SQL 244: el caso 60060 (predio en Quito con dos edificaciones), 1 a 3 huellas por ubicación con punto, «huellas» en cada bien y el riesgo como uuid.
  let HUELLAS = [];
  function conHuellas(L) { const rnd = semilla(1344), M_LAT = 110574, mLng = (la) => 111320 * Math.cos(la * Math.PI / 180), N = W.SIRIUS_NEC_EJEMPLO;
    const uuid = (t) => { let a = 0x811c9dc5, b = 0x12345678; const out = []; for (let k = 0; k < 4; k++) { for (let i = 0; i < t.length; i++) { a = Math.imul(a ^ t.charCodeAt(i), 16777619) >>> 0; b = Math.imul(b + t.charCodeAt(i) + k, 2246822519) >>> 0; } out.push(((a ^ b) >>> 0).toString(16).padStart(8, '0')); a = (a + 0x9e3779b9) >>> 0; } const x = out.join(''); return x.slice(0, 8) + '-' + x.slice(8, 12) + '-4' + x.slice(13, 16) + '-a' + x.slice(17, 20) + '-' + x.slice(20, 32); };
    const ref = L.find((u) => u.canton_codigo === '1701') || {};
    L.push({ caso: '60060', ubicacion: 'U-60060-1', asegurado: 'Bodegas del Norte de prueba S.A.', tipo_riesgo: 'Industrial', coberturas: ['Incendio y líneas aliadas', 'Terremoto'], valor_edificio: 300000, valor_contenidos: 100000, valor_lucro: 20000, valor_total: 420000, provincia: ref.provincia, provincia_codigo: '17', canton: ref.canton, canton_codigo: '1701', cresta: ref.cresta, cresta_nombre: ref.cresta_nombre,
      georreferencia: 'punto', precision: 8, estructuras: 2, area: 610, pisos: 2, lat_mapa: -0.21234, lng_mapa: -78.49876, lugar_mapa: 'punto', ciudad_informada: '', predio: 'PRD-0060060', composicion: 'Ubicación', tipo_bien: 'Industrial', bien: 'Galpón y oficinas · Quito', direccion: 'Dirección de la solicitud, Quito', origen_lugar: 'Punto del predio (GPS de la inspección)', fecha_lugar: '2026-11-20', estado_caso: 'Emitido', asegurado_id: 'CLI-60060',
      zona_sismica: N ? N.zonaDe('1701') : null, factor_z: N ? N.z(N.zonaDe('1701')) : null, zona_sismica_fuente: N ? N.fuente('Quito') : null });
    L.filter((u) => u.canton_codigo === '1701' && u.georreferencia === 'punto' && u.composicion === 'Ubicación' && !u.predio).slice(40, 43).forEach((u, i) => { const d = 260 + i * 80, an = 0.7 + i * 2.1; u.lat_mapa = Math.round((-0.21234 + Math.sin(an) * d / M_LAT) * 1e6) / 1e6; u.lng_mapa = Math.round((-78.49876 + Math.cos(an) * d / mLng(-0.21234)) * 1e6) / 1e6; }); /* vecinos a 260–420 m: cúmulo de la regla por confirmar (500 m), fuera de la de 200 m */
    const rect = (la, ln, w, h, ang, dx, dy) => { const c = Math.cos(ang), s0 = Math.sin(ang), P = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]].map(([x, y]) => { const X = x * c - y * s0 + dx, Y = x * s0 + y * c + dy; return [Math.round((ln + X / mLng(la)) * 1e7) / 1e7, Math.round((la + Y / M_LAT) * 1e7) / 1e7]; }); return { type: 'Polygon', coordinates: [P] }; };
    const NOM = { Industrial: ['Galpón 1', 'Bodega', 'Oficinas'], Comercial: ['Local comercial', 'Bodega', 'Parqueadero cubierto'], Oficinas: ['Edificio de oficinas', 'Anexo', 'Garita'], HORECA: ['Edificio principal', 'Cocina', 'Bodega'], 'Casa habitación': ['Casa', 'Garaje', 'Bodega'], Educación: ['Bloque de aulas', 'Coliseo', 'Administración'], Servicios: ['Edificio principal', 'Taller', 'Bodega'] };
    HUELLAS = []; L.forEach((u) => { u.riesgo = uuid('riesgo-' + u.ubicacion); u.ubicacion = u.riesgo; const conP = (u.georreferencia === 'punto' || u.georreferencia === 'punto_impreciso') && u.lat_mapa != null && u.composicion === 'Ubicación'; u.huellas = 0; if (!conP) return;
      const ase = typeof u.asegurado === 'object' ? u.asegurado.nombre : u.asegurado, add = (i, nombre, tipo, w, h, ang, dx, dy, pisos) => { HUELLAS.push({ type: 'Feature', geometry: rect(u.lat_mapa, u.lng_mapa, w, h, ang, dx, dy), properties: { id: uuid('huella-' + u.riesgo + '-' + i), riesgo: u.riesgo, caso: u.caso, asegurado: ase, tipo_bien: u.tipo_bien, bien: u.bien, nombre, tipo, area_m2: Math.round(w * h), pisos, altura_m: Math.round(pisos * 3.2 * 10) / 10 } }); u.huellas++; };
      if (u.caso === '60060') { add(1, 'Galpón 1', 'Edificación principal', 24, 20.5, 0, 0, 0, 1); add(2, 'Oficinas', 'Anexo', 11.8, 10, 0, 22, -4, 2); return; }
      const n = 1 + Math.floor(rnd() * 2.6), ang = rnd() * Math.PI, nm = NOM[u.tipo_riesgo] || NOM.Servicios; let dx = 0;
      for (let i = 0; i < n; i++) { const a = 60 + rnd() * (i ? 220 : 560), w = Math.sqrt(a * (1 + rnd())), h0 = a / w; add(i + 1, nm[i] || 'Anexo ' + i, i ? 'Anexo' : 'Edificación principal', w, h0, ang, dx * Math.cos(ang), dx * Math.sin(ang), 1 + Math.floor(rnd() * (i ? 2 : 4))); dx += w / 2 + 6 + rnd() * 6 + Math.sqrt(140); } }); }
  const enCaja = (f, q) => { const r = f.geometry.coordinates[0]; let x = 0, y = 0; r.slice(0, -1).forEach(([a, b]) => { x += a; y += b; }); x /= r.length - 1; y /= r.length - 1; return x >= q.p_oeste && x <= q.p_este && y >= q.p_sur && y <= q.p_norte; };
  const huellasDe = (q) => { const topeQ = Number(new URLSearchParams(W.location.search).get('htope')) || Number((((C.capasMapa || {}).huellas) || {}).max) || 800; let F = Array.isArray(q.p_riesgos) && q.p_riesgos.length ? HUELLAS.filter((f) => q.p_riesgos.indexOf(f.properties.riesgo) >= 0) : HUELLAS.filter((f) => enCaja(f, q)); const tope = Array.isArray(q.p_riesgos) && q.p_riesgos.length ? null : topeQ; if (tope && F.length > tope) F = F.slice(0, tope); return { type: 'FeatureCollection', tope, features: F }; };
  // RG-11b: en las escenas rg11b se acercan algunas ubicaciones con punto (grupos de 3 a 5 a menos de 170 m; en algunos, dos a menos de 12 m y dos en el mismo predio)
  // para que las reglas por radio, separación y predio tengan cúmulos; 12 ubicaciones quedan sin coberturas informadas.
  function acercar(L) { const rnd = semilla(311), usado = {}, M_LAT = 110574, mLng = (la) => 111320 * Math.cos(la * Math.PI / 180);
    const libres = (cod) => L.filter((u) => u.canton_codigo === cod && u.georreferencia === 'punto' && !usado[u.caso]);
    const mover = (u, base, dist) => { const ang = rnd() * 2 * Math.PI; u.lat_mapa = Math.round((base.lat_mapa + Math.sin(ang) * dist / M_LAT) * 1e6) / 1e6; u.lng_mapa = Math.round((base.lng_mapa + Math.cos(ang) * dist / mLng(base.lat_mapa)) * 1e6) / 1e6; };
    [['1701', 5, 'sep', 'pre'], ['1701', 4, 'sep'], ['1701', 3], ['1701', 3, 'pre'], ['0901', 4, 'sep', 'pre'], ['0901', 3], ['0901', 3, 'sep'], ['0101', 3]].forEach(([cod, n, ...op], gi) => { const P = libres(cod); if (P.length < n) return;
      const k0 = Math.floor(rnd() * (P.length - n)), G = P.slice(k0, k0 + n), base = G[0]; G.forEach((u) => { usado[u.caso] = 1; });
      G.slice(1).forEach((u, i) => { if (i === 0 && op.indexOf('sep') >= 0) mover(u, base, 6 + rnd() * 6); else mover(u, base, 25 + rnd() * 145); });
      if (op.indexOf('pre') >= 0) { const u = G[G.length - 1]; u.lat_mapa = base.lat_mapa; u.lng_mapa = base.lng_mapa; base.predio = u.predio = 'PRD-00' + base.caso; } });
    L.filter((u, i) => u.canton_codigo && i % 97 === 13).slice(0, 12).forEach((u) => { u.coberturas = []; }); }
  const tiene = (u, cob) => !cob || (u.coberturas || []).indexOf(cob) >= 0;
  const delBien = (u, b) => { if (!b) return true; const B = (C.bienes || []).find((x) => x.composicion === b || x.nombre === b); return (u.composicion || 'Ubicación') === (B ? B.composicion : b); }; /* RG-13a: p_bien = composición o nombre del bien */
  const claveDe = { provincia: (u) => [u.provincia_codigo, u.provincia], canton: (u) => [u.canton_codigo, u.canton], cresta: (u) => [u.cresta, u.cresta_nombre], zona_sismica: (u) => [u.zona_sismica, u.zona_sismica ? 'Zona ' + u.zona_sismica : null] };
  const resumen = (L, nivel, cob, bien) => { const k = claveDe[nivel] || claveDe.canton, G = {}, F = L.filter((u) => tiene(u, cob) && delBien(u, bien)), tot = F.reduce((a, u) => a + u.valor_total, 0);
    F.forEach((u) => { const [c, n] = k(u), id = c || ''; const g = G[id] || (G[id] = { codigo: c || '' /* SQL 236: la fila sin zona con codigo vacío */, nombre: n || null, ubicaciones: 0, con_punto: 0, valor_total: 0, edificio: 0, contenidos: 0, lucro: 0, mayor_ubicacion: 0, mayor_caso: null });
      g.ubicaciones++; if ((NT.conPunto || []).indexOf(u.georreferencia) >= 0) g.con_punto++; g.valor_total += u.valor_total; g.edificio += u.valor_edificio; g.contenidos += u.valor_contenidos; g.lucro += u.valor_lucro; if (u.valor_total > g.mayor_ubicacion) { g.mayor_ubicacion = u.valor_total; g.mayor_caso = u.caso; } });
    return Object.keys(G).map((id) => Object.assign(G[id], { participacion_pct: tot ? Math.round(G[id].valor_total / tot * 10000) / 100 : 0 /* SQL 236: en % */ })).sort((a, b) => b.valor_total - a.valor_total); };
  const geojson = (capa) => cargarZonas().then((Z) => { if (!Z) return null; if (capa === 'provincia' || capa === 'canton') return Z[capa];
    if (capa === 'cresta') return { type: 'FeatureCollection', features: C.cresta.zonas.map((z) => { const P = Z.provincia.features.filter((f) => (z.resto ? !C.cresta.zonas.some((o) => (o.provincias || []).indexOf(f.properties.codigo) >= 0) : (z.provincias || []).indexOf(f.properties.codigo) >= 0));
      return { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: [].concat(...P.map((f) => anillos(f.geometry))) }, properties: { codigo: z.codigo, nombre: z.nombre } }; }) };
    if ((capa === 'nec_sismica' || capa === 'nec_sismica_canton') && W.SIRIUS_NEC_EJEMPLO) { const N = W.SIRIUS_NEC_EJEMPLO; return { type: 'FeatureCollection', features: Z.canton.features.map((f) => { const zz = N.zonaDe(f.properties.codigo); return zz ? { type: 'Feature', geometry: f.geometry, properties: { codigo: f.properties.codigo, nombre: f.properties.nombre, zona: zz, z: N.z(zz), fuente: N.fuente(f.properties.nombre) } } : null; }).filter(Boolean) }; } /* RG-13a: de ejemplo, sobre los cantones (la base la entrega por parroquia) */
    return null; });
  // RG-11b · SQL 236: cumulos_por_regla(p_regla) sobre las ubicaciones con punto que tienen alguna cobertura de la regla (o ninguna informada: entran en todas).
  const distM = (a, b) => { const R = 6371008.8, r = Math.PI / 180, dLa = (b.lat_mapa - a.lat_mapa) * r, dLo = (b.lng_mapa - a.lng_mapa) * r, x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat_mapa * r) * Math.cos(b.lat_mapa * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  function porRegla(L, id) { const R = (Array.isArray(C.reglas) ? C.reglas : []).find((x) => x.id === id), sinCob = L.filter((u) => !(u.coberturas || []).length).length;
    if (!R) return { ok: false, mensaje: 'La regla ' + id + ' no existe' };
    const base = { ok: true, regla: R.id, estado: R.estado, cumulos: [], total: 0, mayor: 0, sinCoberturas: sinCob };
    if (R.estado === 'Inactiva') return Object.assign(base, { mensaje: 'La regla está inactiva: no se calcula. Actívala en la configuración de cúmulos para ver sus cúmulos.' });
    if (R.metodo === 'zona' && R13 && R.capa === 'zona_sismica') { /* RG-13a: con la zona NEC de cada ubicación */ const G = {}; L.filter((u) => u.zona_sismica && (!Array.isArray(R.bienes) || R.bienes.indexOf(u.composicion || 'Ubicación') >= 0) && (!(u.coberturas || []).length || (R.coberturas || []).some((c) => u.coberturas.indexOf(c) >= 0))).forEach((u) => { (G[u.zona_sismica] = G[u.zona_sismica] || []).push(u); });
      const cz = Object.keys(G).map((z) => { const m = G[z].filter((u) => u.lat_mapa != null); return { ubicaciones: G[z].length, casos: G[z].map((u) => u.caso).filter((x, i, a) => a.indexOf(x) === i), valor_total: G[z].reduce((a, u) => a + u.valor_total, 0), lat: m.length ? Math.round(m.reduce((a, u) => a + u.lat_mapa, 0) / m.length * 1e6) / 1e6 : null, lng: m.length ? Math.round(m.reduce((a, u) => a + u.lng_mapa, 0) / m.length * 1e6) / 1e6 : null, riesgos: G[z].map((u) => u.ubicacion), zona: 'Zona ' + z, nombre: 'Zona ' + z }; }).sort((a, b) => b.valor_total - a.valor_total).map((x, i) => Object.assign({ n: i + 1 }, x));
      return Object.assign(base, { estado: 'Activo', cumulos: cz, total: cz.length, mayor: cz.length ? cz[0].valor_total : 0 }); }
    if (R.metodo === 'zona') return Object.assign(base, { estado: 'Capa por cargar', mensaje: 'La capa «' + R.capa + '» todavía no está cargada en la base: la regla se calcula cuando cada ubicación tenga su zona.' });
    const P = L.filter((u) => (NT.conPunto || []).indexOf(u.georreferencia) >= 0 && u.lat_mapa != null && (!Array.isArray(R.bienes) || R.bienes.indexOf(u.composicion || 'Ubicación') >= 0) /* RG-13a */ && (!(u.coberturas || []).length || (R.coberturas || []).some((c) => u.coberturas.indexOf(c) >= 0)));
    let grupos = [];
    if (R.metodo === 'radio') { const lib = P.slice().sort((a, b) => b.valor_total - a.valor_total), hecho = {}; lib.forEach((u) => { if (hecho[u.ubicacion]) return; const M = lib.filter((v) => !hecho[v.ubicacion] && distM(u, v) <= R.radioMetros); if (M.length < 2) return; M.forEach((v) => { hecho[v.ubicacion] = 1; }); grupos.push({ m: M, c: u }); }); }
    else if (R.metodo === 'separacion') { const pa = P.map((u, i) => i), raiz = (i) => (pa[i] === i ? i : (pa[i] = raiz(pa[i]))); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (Math.abs(P[i].lat_mapa - P[j].lat_mapa) < 0.001 && distM(P[i], P[j]) <= R.distanciaMetros) pa[raiz(i)] = raiz(j);
      const G = {}; P.forEach((u, i) => { (G[raiz(i)] = G[raiz(i)] || []).push(u); }); grupos = Object.keys(G).map((k) => G[k]).filter((m) => m.length > 1).map((m) => ({ m, c: null })); }
    else if (R.metodo === 'predio') { const G = {}; P.forEach((u) => { if (u.predio) (G[u.predio] = G[u.predio] || []).push(u); }); grupos = Object.keys(G).filter((k) => G[k].length > 1).map((k) => ({ m: G[k], c: G[k][0], predio: k })); }
    const cum = grupos.map((g) => { const v = g.m.reduce((a, u) => a + u.valor_total, 0), c = g.c || { lat_mapa: g.m.reduce((a, u) => a + u.lat_mapa, 0) / g.m.length, lng_mapa: g.m.reduce((a, u) => a + u.lng_mapa, 0) / g.m.length }, u0 = g.m[0];
      return { ubicaciones: g.m.length, casos: g.m.map((u) => u.caso).filter((x, i, a) => a.indexOf(x) === i), valor_total: v, lat: Math.round(c.lat_mapa * 1e6) / 1e6, lng: Math.round(c.lng_mapa * 1e6) / 1e6, riesgos: g.m.map((u) => u.ubicacion), predio: g.predio || null, zona: u0.canton, nombre: u0.canton }; })
      .sort((a, b) => b.valor_total - a.valor_total).map((x, i) => Object.assign({ n: i + 1 }, x));
    return Object.assign(base, { cumulos: cum, total: cum.length, mayor: cum.length ? cum[0].valor_total : 0 }); }
  const tarde = (x, ms) => new Promise((ok) => setTimeout(() => ok(x), ms || 60));
  W.SIRIUS_CX_CUMULOS = { simulada: true, corte: EJ.corte, llamadas: [],
    rpc(n, p) { this.llamadas.push({ rpc: n, p: JSON.parse(JSON.stringify(p || {})) }); const q = p || {};
      if (n === 'cumulos_ubicaciones') return filas().then((L) => tarde({ data: L ? L.filter((u) => tiene(u, q.p_cobertura) && delBien(u, q.p_bien)) : [], error: null }));
      if (n === 'cumulos_resumen') return filas().then((L) => tarde({ data: L ? resumen(L, q.p_nivel, q.p_cobertura, q.p_bien) : [], error: null }));
      if (n === 'cumulos_por_regla') return filas().then((L) => tarde({ data: L ? porRegla(L, q.p_regla) : { ok: false, mensaje: 'Sin ubicaciones' }, error: null })); /* RG-11b */
      if (n === 'cumulos_fijar_lugar') return filas().then((L) => { const P = (q && q.p) || {}, ctx = (W.SiriusPublicar && W.SiriusPublicar.ctx) || {}, rol = esc0() === 'rg13d-inspector' ? 'Inspector' : ctx.rol ? ctx.rol() : 'Administrador';
        if (/^(Inspector|Cliente|Broker)/.test(String(rol))) return tarde({ data: { ok: false, mensaje: 'Tu rol no puede ubicar bienes' }, error: null }); /* SQL 246: solo los roles internos */
        const u = (L || []).find((x) => x.ubicacion === P.riesgo || x.riesgo === P.riesgo); if (!u) return tarde({ data: { ok: false, mensaje: 'El bien no está en un caso visible para ti' }, error: null });
        const pt = Array.isArray(P.punto) && P.punto.length === 2 ? [+P.punto[0], +P.punto[1]] : null; if (!pt || !isFinite(pt[0]) || !isFinite(pt[1]) || Math.abs(pt[0]) > 90 || Math.abs(pt[1]) > 180) return tarde({ data: { ok: false, mensaje: 'El punto no es válido' }, error: null });
        const prec = P.precision_m != null && isFinite(+P.precision_m) ? Math.round(+P.precision_m * 10) / 10 : null, fte = P.metodo === 'gps' ? 'GPS' : 'Manual';
        Object.assign(u, { lat_mapa: Math.round(pt[0] * 1e6) / 1e6, lng_mapa: Math.round(pt[1] * 1e6) / 1e6, georreferencia: 'punto', lugar_mapa: 'punto', precision: prec, origen_lugar: 'Punto marcado en el Back-office', fecha_lugar: '2026-12-20', marcado_por: ctx.usuario ? ctx.usuario() : 'Back-office', direccion: (P.detalle && P.detalle.resultado) || u.direccion });
        (W.SIRIUS_CX_CUMULOS.fijados = W.SIRIUS_CX_CUMULOS.fijados || []).push(JSON.parse(JSON.stringify(P)));
        return tarde({ data: { ok: true, id: 'PM-' + W.SIRIUS_CX_CUMULOS.fijados.length, fuente: fte, precision_m: prec }, error: null }); }); /* RG-13d · SQL 246 */
      if (n === 'cumulos_huellas') return filas().then(() => tarde({ data: huellasDe(q), error: null })); /* RG-13c · SQL 244 */
      if (n === 'cumulos_zonas_geojson') return geojson(q.p_capa).then((g) => tarde({ data: g, error: g ? null : { message: 'Sin límites para la capa ' + q.p_capa } }));
      return tarde({ data: null, error: { message: 'La base simulada no tiene ' + n } }); } };
})();
