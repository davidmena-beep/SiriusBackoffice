// SIRIUS · Base simulada del predio (v1.5 · etapa RG-4h · 14/12/2026: REGLAS.app.linderos (la guía de linderos de la app V8.4: sección rg_lin, lados norte/este/sur/oeste → N/E/S/O,
//   alertaGrados 45, colores y nombres de cada lado; el Back-office nombra las fotos por su rumbo, avisa «Mira al …» y marca los lados del lote); v1.4 · etapa RG-4g · 14/12/2026: esri-imagen con zoomMin 1 (el nivel mínimo al que baja el mapa si faltan teselas); v1.3 · etapa RG-4e · 14/12/2026: Feature 'coordinacion' del bien (SQL 210: riesgo, origen, direccion, referencia, fecha; a 60 m del punto)
//   en el 60081 y el 60082; V11 «Punto de la inspección frente al de Coordinación» (Aviso, distanciaMax 150 m); rg4e-sininsp: el 60081 solo con el punto de Coordinación; v1.2 · etapa RG-4d · 14/12/2026: el campo del tipo de estructura es rg_con_tipo (SQL 207); rg4d-app: el 60082 con lote, 2 huellas y la clave
//   «0101020300401200» del comprobante predial (comprobante: la foto ev_comprobante_predial, sección '__predio'); V07 acepta claves de 16 o 19 dígitos; v1.1 · etapa RG-4c · 14/12/2026: huellas con estructura, largo, ancho, perímetro, pisos, altura y color (SQL 207 y 208);
//   REGLAS con coloresEstructura (14 tipos), huellas con la forma de la base y V10; con motivo, el evento queda en la base (evento: true); v1.0 · etapa RG-4b · 14/12/2026). Datos de demostración, no los de la base real.
// En producción manda la conexión (no se toca desde aquí):
//   · CX.funcion('sirius-mapas', { uso }) → { ok, capas: [{ id, nombre, tipo ('xyz'|'wms'), url (con la llave si la necesita), tamano, zoomMax, superpuesta, atribucion, uso, orden }] }.
//   · CX.rpc('predio_de_caso', { p_caso }) → GeoJSON FeatureCollection: 'punto' (precision, fuente, nivel, validaciones, predio), 'lote' (predio, area, clave, claveEstado, nivel)
//     y 'huella' (seccion, fila, nombre, area) (SQL 206, PostGIS).
//   · CX.rpc('predio_guardar_ubicacion', { p }) → { ok, predio, nivel, validaciones: [{ codigo, nombre, gravedad, estado, detalle }], huellas } | { ok: false, mensaje }.
//   · configuracion: SIRIUS_PREDIO_REGLAS (niveles A–E y validaciones V01–V09) y SIRIUS_MAPAS_BASE.
// Aquí, SIRIUS_CX_PREDIO responde lo mismo para el caso 60081 en las escenas rg4b-mapa (lote y 2 huellas, nivel A), rg4b-sinlote (solo el punto, nivel C, V01 No cumple),
// rg4b-editar (lote y la huella de la fila 1; el editor abre en la huella de la fila 2) y rg3c-tec (lote y 2 huellas para el Informe técnico). Con ?mapas=0 no responde
// (prueba «sin conexión»). predio_guardar_ubicacion recalcula el nivel y las validaciones con reglas de demostración (las reales son las de la base, SQL 206).
(function () {
  const W = window, esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } }, sinRed = () => { try { return new URLSearchParams(W.location.search).get('mapas') === '0'; } catch (e) { return false; } };
  const ESC = ['rg4b-mapa', 'rg4b-sinlote', 'rg4b-editar', 'rg3c-tec', 'rg4d-app', 'rg4e-sininsp'], APP = esc0() === 'rg4d-app', CASO = APP ? '60082' : '60081', LAT = APP ? -0.1205 : -0.0921, LNG = APP ? -78.4762 : -78.4495; /* RG-4d: rg4d-app, el 60082 */
  if (ESC.indexOf(esc0()) < 0) return;
  // ---------- Configuración (como la entrega la conexión desde configuracion) ----------
  const REGLAS = {
    version: 1, nota: 'Demostración: los niveles y las validaciones reales están en configuracion.SIRIUS_PREDIO_REGLAS (SQL 206).',
    niveles: [{ id: 'A', nombre: 'Lote y huellas sobre imagen', descripcion: 'Punto dentro del lote, lote dibujado y una huella por edificación.' },
      { id: 'B', nombre: 'Lote sin todas las huellas', descripcion: 'Lote dibujado; faltan huellas de edificaciones.' },
      { id: 'C', nombre: 'Solo el punto', descripcion: 'Punto con precisión aceptable, sin lote.' },
      { id: 'D', nombre: 'Punto aproximado', descripcion: 'Punto con precisión baja o ingresado a mano sin lote.' },
      { id: 'E', nombre: 'Sin ubicación', descripcion: 'El informe no tiene un punto válido.' }],
    validaciones: [{ codigo: 'V01', nombre: 'Lote del predio', gravedad: 'Aviso' }, { codigo: 'V02', nombre: 'Punto dentro del lote', gravedad: 'Error' }, { codigo: 'V03', nombre: 'Precisión del punto (30 m o menos)', gravedad: 'Aviso', umbral: 30 },
      { codigo: 'V04', nombre: 'Huellas dentro del lote', gravedad: 'Error' }, { codigo: 'V05', nombre: 'Una huella por edificación', gravedad: 'Aviso' }, { codigo: 'V06', nombre: 'Área de las huellas y área declarada (±20 %)', gravedad: 'Aviso', umbral: 20 },
      { codigo: 'V07', nombre: 'Clave catastral con formato válido', gravedad: 'Aviso', formato: '^\\d{16}(\\d{3})?$' }, { codigo: 'V08', nombre: 'Fotos a 150 m del punto o menos', gravedad: 'Aviso', umbral: 150 },
      { codigo: 'V09', nombre: 'Imagen de 3 años o menos', gravedad: 'Aviso', umbral: 3 }, { codigo: 'V10', nombre: 'Área dibujada de cada estructura frente a la declarada', gravedad: 'Aviso', umbral: 10 },
      { codigo: 'V11', nombre: 'Punto de la inspección frente al de Coordinación', gravedad: 'Aviso', distanciaMax: 150 }],
    editan: ['Administrador', 'Ejecutivo de inspecciones', 'Suscriptor', 'Coordinador de inspecciones', 'Calificador'],
    comprobante: { etiqueta: 'ev_comprobante_predial', seccion: '__predio', seccionNombre: 'Predio y huellas' } /* RG-4d: la foto del comprobante predial que manda la app */,
    huellas: { seccion: 'rg_con', rg_con: { campos: { nombre: 'rg_con_nombre', tipo: 'rg_con_tipo', pisos: 'rg_con_pisos', altura: 'rg_con_altura_m', area: 'rg_con_area' } } },
    coloresEstructura: { 'Galpón o nave industrial': '#C2410C', 'Bodega': '#A16207', 'Oficinas': '#6D28D9', 'Local comercial': '#BE185D', 'Vivienda': '#15803D', 'Edificio de varios pisos': '#1D4ED8', 'Planta de producción': '#B91C1C',
      'Cámara frigorífica': '#0E7490', 'Taller': '#4D7C0F', 'Cubierta o tinglado': '#CA8A04', 'Garita o guardianía': '#475569', 'Cuarto de máquinas': '#9D174D', 'Tanque o cisterna': '#0369A1', 'Otra estructura': '#78716C' },
    /* RG-4h: la guía de linderos de la app del inspector (V8.4): la fila de cada lindero (lados: fila → letra), cuántos grados puede alejarse el rumbo de la foto del lado de su fila
       antes del aviso, el color de cada lado (texto blanco encima, contraste AA) y su nombre; alerta: el texto del aviso ({lado} = nombre del lado al que mira la foto). */
    app: { linderos: { seccion: 'rg_lin', lados: { norte: 'N', este: 'E', sur: 'S', oeste: 'O' }, alertaGrados: 45, colores: { N: '#1E3A8A', E: '#047857', S: '#B4470E', O: '#7C3AED' }, nombres: { N: 'Norte', E: 'Este', S: 'Sur', O: 'Oeste' }, alerta: 'Mira al {lado}' } } };
  W.SIRIUS_PREDIO_REGLAS = W.SIRIUS_PREDIO_REGLAS || REGLAS;
  W.SIRIUS_MAPAS_BASE = W.SIRIUS_MAPAS_BASE || { usoInforme: 'informe', capaPdf: 'esri-imagen' };
  const CAPAS = [{ id: 'esri-imagen', nombre: 'Imagen satelital', tipo: 'xyz', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=SIM-LLAVE-DEMO-0000', tamano: 256, zoomMax: 19, zoomMin: 1, superpuesta: false, atribucion: 'Imagen © Esri, Maxar, Earthstar Geographics', uso: ['informe', 'pdf'], orden: 1, fechaImagen: '2025-08-14' },
    { id: 'esri-etiquetas', nombre: 'Nombres de lugares', tipo: 'xyz', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}?token=SIM-LLAVE-DEMO-0000', tamano: 512, zoomMax: 19, superpuesta: true, atribucion: 'Nombres © Esri', uso: ['informe', 'pdf'], orden: 2 },
    { id: 'osm-calles', nombre: 'Calles', tipo: 'xyz', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', tamano: 256, zoomMax: 19, superpuesta: false, atribucion: '© OpenStreetMap', uso: ['informe'], orden: 3 }];
  // ---------- Geometría (metros alrededor del punto) ----------
  const M_LAT = 110574, M_LNG = 111320 * Math.cos(LAT * Math.PI / 180), pt = (x, y) => [Math.round((LNG + x / M_LNG) * 1e9) / 1e9, Math.round((LAT + y / M_LAT) * 1e9) / 1e9];
  const rect = (x0, y0, x1, y1) => ({ type: 'Polygon', coordinates: [[pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1), pt(x0, y0)]] });
  const LOTE = rect(-52.5, -40, 52.5, 40), H1 = rect(-45, -30, 15, 10), H2 = rect(22, -10, 48, 10); /* RG-4c: Oficinas dibujada con 520 m² (declarados 450): V10 No cumple */
  const area = (g) => { if (!g || g.type !== 'Polygon') return 0; const r = g.coordinates[0]; let a = 0; for (let i = 0; i < r.length - 1; i++) { const x1 = (r[i][0] - LNG) * M_LNG, y1 = (r[i][1] - LAT) * M_LAT, x2 = (r[i + 1][0] - LNG) * M_LNG, y2 = (r[i + 1][1] - LAT) * M_LAT; a += x1 * y2 - x2 * y1; } return Math.round(Math.abs(a) / 2); };
  const dentro = (p, g) => { const r = g.coordinates[0]; let ins = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1]; if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) ins = !ins; } return ins; };
  const borde = (p, g) => { const r = g.coordinates[0], X = (q) => (q[0] - LNG) * M_LNG, Y = (q) => (q[1] - LAT) * M_LAT, px = X(p), py = Y(p); for (let i = 0; i < r.length - 1; i++) { const ax = X(r[i]), ay = Y(r[i]), bx = X(r[i + 1]), by = Y(r[i + 1]), dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L2)) : 0; if (Math.hypot(px - ax - t * dx, py - ay - t * dy) <= 0.5) return true; } return false; }; /* un vértice pegado al borde del lote (Geoman lo ajusta al dibujar) cuenta como dentro */
  const ESTADO_CLAVE = (c) => { if (!c) return ''; const v = REGLAS.validaciones.find((x) => x.codigo === 'V07'); return new RegExp(v.formato).test(String(c).replace(/[\s.-]/g, '')) ? 'Formato válido' : 'Formato no válido'; };
  // ---------- Estado de la base simulada (por escena) ----------
  const FILAS = { edif1: 'Galpón 1', edif2: 'Oficinas' };
  // RG-4e: el punto que confirmó Coordinación al agendar (visitas.lugar.punto), a 60 m del de la inspección.
  const COORD = { punto: pt(36, 48), origen: 'Búsqueda', direccion: APP ? 'Av. Galo Plaza Lasso N64-120 y Sebastián Moreno, Quito' : 'Panamericana Norte km 12, Carapungo, Quito', referencia: APP ? 'Junto al concesionario de vehículos' : 'Frente a la estación de servicio', fecha: APP ? '2026-12-10T11:30' : '2026-12-09T15:20', riesgo: CASO + '-U1' };
  // RG-4c: lo que la base guarda de cada estructura (SQL 207 y 208): tipo, pisos y altura del informe, área declarada y color (Oficinas sin color: lo pone coloresEstructura).
  const ESTR = { edif1: { estructura: 'Galpón o nave industrial', pisos: '1–3', altura: 9, declarada: 2400, color: '#C2410C' }, edif2: { estructura: 'Oficinas', pisos: '1–3', altura: 6, declarada: 450, color: null } };
  const medidas = (g) => { const r = g.coordinates[0].map((q) => [(q[0] - LNG) * M_LNG, (q[1] - LAT) * M_LAT]); let per = 0; for (let i = 0; i < r.length - 1; i++) per += Math.hypot(r[i + 1][0] - r[i][0], r[i + 1][1] - r[i][1]);
    const xs = r.map((q) => q[0]), ys = r.map((q) => q[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), r1 = (x) => Math.round(x * 10) / 10; return { largo: r1(Math.max(w, h)), ancho: r1(Math.min(w, h)), perimetro: r1(per) }; }; /* demostración: rectángulo alineado */
  const inicial = (e) => { const p = { punto: { lat: LAT, lng: LNG }, precision: 8, fuente: 'GPS de la app', predio: 'PRD-0060081', lote: LOTE, metodoLote: 'Dibujado sobre imagen', capaBase: 'esri-imagen', fechaImagen: '2025-08-14', clave: '1801500101012001000', claveFuente: 'Comprobante predial', huellas: [{ seccion: 'rg_con', fila: 'edif1', nombre: FILAS.edif1, geojson: H1 }, { seccion: 'rg_con', fila: 'edif2', nombre: FILAS.edif2, geojson: H2 }] };
    if (e === 'rg4b-sinlote') Object.assign(p, { precision: 25, lote: null, metodoLote: '', huellas: [], clave: '', claveFuente: '' });
    if (e === 'rg4b-editar') p.huellas = p.huellas.slice(0, 1);
    if (e === 'rg4e-sininsp') Object.assign(p, { punto: null, precision: null, fuente: '', predio: '', lote: null, metodoLote: '', huellas: [], clave: '', claveFuente: '' }); /* RG-4e: aún sin inspección */
    if (e === 'rg4d-app') Object.assign(p, { predio: 'PRD-0060082', precision: 6, fuente: 'GPS de la app', fechaImagen: '2025-11-02', clave: '0101020300401200', claveFuente: 'Comprobante predial' }); /* RG-4d: como llega con predio_guardar_ubicacion después del informe */
    return p; };
  let EST = null; const est = () => EST || (EST = inicial(esc0()));
  function evaluar(p) { const V = [], vd = (codigo, estado, detalle) => { const r = REGLAS.validaciones.find((x) => x.codigo === codigo); V.push({ codigo, nombre: r.nombre, gravedad: r.gravedad, estado, detalle }); };
    const P = p.punto ? [p.punto.lng, p.punto.lat] : null, nH = (p.huellas || []).length, nE = Object.keys(FILAS).length, aH = (p.huellas || []).reduce((a, h) => a + area(h.geojson), 0);
    vd('V01', p.lote ? 'Cumple' : 'No cumple', p.lote ? 'Lote de ' + area(p.lote).toLocaleString('es-EC') + ' m²' : 'El predio no tiene lote dibujado');
    vd('V02', !p.lote || !P ? 'No aplica' : dentro(P, p.lote) ? 'Cumple' : 'No cumple', !p.lote ? 'Sin lote' : dentro(P, p.lote) ? 'El punto está dentro del lote' : 'El punto queda fuera del lote');
    vd('V03', p.precision != null && p.precision <= 30 ? 'Cumple' : 'No cumple', 'Precisión ' + (p.precision != null ? p.precision + ' m' : 'sin dato') + ' · ' + (p.fuente || ''));
    const fuera = (p.huellas || []).filter((h) => p.lote && !h.geojson.coordinates[0].every((c) => dentro(c, p.lote) || borde(c, p.lote)));
    vd('V04', !p.lote || !nH ? 'No aplica' : fuera.length ? 'No cumple' : 'Cumple', !p.lote || !nH ? 'Sin lote o sin huellas' : fuera.length ? fuera.map((h) => h.nombre).join(', ') + ' sale del lote' : nH + ' huellas dentro del lote');
    vd('V05', nH >= nE ? 'Cumple' : 'No cumple', nH + ' de ' + nE + ' edificaciones con huella');
    vd('V06', !nH ? 'No aplica' : Math.abs(aH - 2850) / 2850 * 100 <= 20 ? 'Cumple' : 'No cumple', !nH ? 'Sin huellas' : 'Huellas ' + aH.toLocaleString('es-EC') + ' m² · declarado 2.850 m²');
    vd('V07', !p.clave ? 'No aplica' : ESTADO_CLAVE(p.clave) === 'Formato válido' ? 'Cumple' : 'No cumple', p.clave ? 'Clave ' + p.clave : 'Sin clave catastral');
    vd('V08', 'Cumple', 'Las fotos están a menos de 150 m del punto');
    vd('V09', p.fechaImagen && p.fechaImagen >= '2023-12-14' ? 'Cumple' : 'No aplica', p.fechaImagen ? 'Imagen del ' + p.fechaImagen.split('-').reverse().join('/') : 'Sin fecha de la imagen');
    const V10 = (p.huellas || []).map((h) => { const e = ESTR[h.fila] || {}, a = area(h.geojson), dif = e.declarada ? (a - e.declarada) / e.declarada * 100 : null; return { h, a, e, dif }; }).filter((x) => x.dif != null), u10 = REGLAS.validaciones.find((x) => x.codigo === 'V10').umbral, mal = V10.filter((x) => Math.abs(x.dif) > u10);
    vd('V10', !V10.length ? 'No aplica' : mal.length ? 'No cumple' : 'Cumple', !V10.length ? 'Sin huellas con área declarada' : mal.length ? mal.map((x) => x.h.nombre + ': ' + x.a.toLocaleString('es-EC') + ' m² dibujados · ' + x.e.declarada.toLocaleString('es-EC') + ' m² declarados (' + (x.dif > 0 ? '+' : '') + Math.round(x.dif) + ' %)').join('; ') : V10.length + ' estructuras dentro de ±' + u10 + ' %');
    const v11 = REGLAS.validaciones.find((x) => x.codigo === 'V11'), dK = P ? Math.round(Math.hypot((P[0] - COORD.punto[0]) * M_LNG, (P[1] - COORD.punto[1]) * M_LAT)) : null;
    vd('V11', dK == null ? 'No aplica' : dK <= v11.distanciaMax ? 'Cumple' : 'No cumple', dK == null ? 'Sin punto de la inspección' : 'A ' + dK.toLocaleString('es-EC') + ' m del punto de Coordinación (' + COORD.origen + ')');
    const err = V.some((v) => v.gravedad === 'Error' && v.estado === 'No cumple'), nivel = !P ? 'E' : p.lote && nH >= nE && !err ? 'A' : p.lote ? 'B' : p.precision != null && p.precision <= 30 && p.fuente !== 'Manual' ? 'C' : 'D';
    return { nivel, validaciones: V }; }
  function coleccion() { const p = est(), ev = evaluar(p), F = [];
    if (p.punto) F.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [p.punto.lng, p.punto.lat] }, properties: { tipo: 'punto', precision: p.precision, fuente: p.fuente, nivel: ev.nivel, validaciones: ev.validaciones, predio: p.predio } });
    if (p.lote) F.push({ type: 'Feature', geometry: p.lote, properties: { tipo: 'lote', predio: p.predio, area: area(p.lote), clave: p.clave || null, claveEstado: p.clave ? ESTADO_CLAVE(p.clave) : (p.claveFuente ? 'Declarada' : null), claveFuente: p.claveFuente || null, nivel: ev.nivel, metodo: p.metodoLote, capaBase: p.capaBase, fechaImagen: p.fechaImagen } });
    else if (p.clave) F.push({ type: 'Feature', geometry: null, properties: { tipo: 'lote', predio: p.predio, area: null, clave: p.clave, claveEstado: ESTADO_CLAVE(p.clave), claveFuente: p.claveFuente || null, nivel: ev.nivel } });
    (p.huellas || []).forEach((h) => { const e = ESTR[h.fila] || {}; F.push({ type: 'Feature', geometry: h.geojson, properties: Object.assign({ tipo: 'huella', seccion: h.seccion, fila: h.fila, nombre: h.nombre, area: area(h.geojson), estructura: e.estructura || null, pisos: e.pisos || null, altura: e.altura != null ? e.altura : null, color: e.color || null }, medidas(h.geojson)) }); });
    F.push({ type: 'Feature', geometry: { type: 'Point', coordinates: COORD.punto }, properties: { tipo: 'coordinacion', riesgo: COORD.riesgo, origen: COORD.origen, direccion: COORD.direccion, referencia: COORD.referencia, fecha: COORD.fecha } }); /* RG-4e */
    return { type: 'FeatureCollection', features: F }; }
  const tarde = (x, ms) => new Promise((res) => setTimeout(() => res(x), ms || 120));
  W.SIRIUS_CX_PREDIO = { escenas: ESC, llamadas: [], reglas: REGLAS,
    inicio() { return esc0() === 'rg4b-editar' ? { editar: true, objetivo: 'huella', fila: 'edif2' } : null; },
    funcion(n, b) { this.llamadas.push({ funcion: n, cuerpo: b }); if (sinRed()) return tarde({ data: null, error: { message: 'sirius-mapas no respondió (prueba sin conexión)' } }); if (n !== 'sirius-mapas') return tarde({ data: null, error: { message: 'La base simulada no tiene ' + n } });
      const uso = (b || {}).uso; return tarde({ data: { ok: true, capas: CAPAS.filter((c) => !uso || (c.uso || []).indexOf(uso) >= 0).map((c) => Object.assign({}, c)) }, error: null }); },
    rpc(n, p) { this.llamadas.push({ rpc: n, p: JSON.parse(JSON.stringify(p || {})) }); if (sinRed()) return tarde({ data: null, error: { message: n + ' no respondió (prueba sin conexión)' } });
      if (n === 'predio_de_caso') return tarde({ data: String((p || {}).p_caso) === CASO ? coleccion() : { type: 'FeatureCollection', features: [] }, error: null });
      if (n === 'predio_guardar_ubicacion') { const q = (p || {}).p || {}; if (String(q.caso) !== CASO) return tarde({ data: { ok: false, mensaje: 'La base no encontró el predio del caso ' + q.caso }, error: null });
        if (!q.punto || q.punto.lat == null || q.punto.lng == null) return tarde({ data: { ok: false, mensaje: 'Falta el punto del predio' }, error: null });
        const s = est(); Object.assign(s, { punto: { lat: Number(q.punto.lat), lng: Number(q.punto.lng) }, precision: q.precision != null ? Number(q.precision) : s.precision, fuente: q.fuente || s.fuente, lote: q.lote || null, metodoLote: q.metodoLote || s.metodoLote, capaBase: q.capaBase || s.capaBase, fechaImagen: q.fechaImagen || s.fechaImagen, clave: q.claveCatastral || '', claveFuente: q.claveFuente || '', huellas: (q.huellas || []).filter((h) => h && h.geojson) });
        const ev = evaluar(s), mot = String(q.motivo || '').trim(), X = W.SIRIUS_CONEXION; let evento = false;
        if (mot && X) { const u = X.usuario || {}, a = (W.SIRIUS_EJEMPLO && W.SIRIUS_EJEMPLO.ahora) ? W.SIRIUS_EJEMPLO.ahora() : new Date(), z = (n0) => String(n0).padStart(2, '0'); X.eventos = X.eventos || {}; X.eventos[CASO] = [{ hora: a.getFullYear() + '-' + z(a.getMonth() + 1) + '-' + z(a.getDate()) + 'T' + z(a.getHours()) + ':' + z(a.getMinutes()), accion: 'Ubicación del predio corregida en el mapa', detalle: s.predio + ' · nivel ' + ev.nivel + ' · Motivo: ' + mot, actor: u.nombre || '', rol: u.rol || '' }].concat(X.eventos[CASO] || []); evento = true; } /* RG-4c: el evento lo deja la base */
        return tarde({ data: { ok: true, evento, predio: s.predio, nivel: ev.nivel, validaciones: ev.validaciones, huellas: s.huellas.map((h) => Object.assign({ seccion: h.seccion, fila: h.fila, nombre: h.nombre, area: area(h.geojson) }, (ESTR[h.fila] || {}).estructura ? { estructura: ESTR[h.fila].estructura } : {}, medidas(h.geojson))), claveEstado: s.clave ? ESTADO_CLAVE(s.clave) : s.claveFuente ? 'Declarada' : null }, error: null }, 300); }
      return tarde({ data: null, error: { message: 'La base simulada no tiene ' + n } }); } };
})();
