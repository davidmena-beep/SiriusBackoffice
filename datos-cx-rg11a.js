// SIRIUS · Datos de ejemplo de Cúmulos para las escenas sin conexión (v1.1 · etapa RG-11b · SQL 236 · DEC-425 a DEC-430 · 19/12/2026: también en rg11b-reglas, rg11b-sb311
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
  const ESC = ['rg11a-mapa', 'rg11a-zona', 'rg11a-cresta', 'rg11b-reglas', 'rg11b-sb311', 'rg11b-oed' /* RG-11b */]; if (ESC.indexOf(esc0()) < 0) return;
  const R11B = esc0().indexOf('rg11b-') === 0;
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
    if (R11B) acercar(out); return out; }));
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
  const claveDe = { provincia: (u) => [u.provincia_codigo, u.provincia], canton: (u) => [u.canton_codigo, u.canton], cresta: (u) => [u.cresta, u.cresta_nombre], zona_sismica: (u) => [u.zona_sismica, u.zona_sismica] };
  const resumen = (L, nivel, cob) => { const k = claveDe[nivel] || claveDe.canton, G = {}, F = L.filter((u) => tiene(u, cob)), tot = F.reduce((a, u) => a + u.valor_total, 0);
    F.forEach((u) => { const [c, n] = k(u), id = c || ''; const g = G[id] || (G[id] = { codigo: c || '' /* SQL 236: la fila sin zona con codigo vacío */, nombre: n || null, ubicaciones: 0, con_punto: 0, valor_total: 0, edificio: 0, contenidos: 0, lucro: 0, mayor_ubicacion: 0, mayor_caso: null });
      g.ubicaciones++; if ((NT.conPunto || []).indexOf(u.georreferencia) >= 0) g.con_punto++; g.valor_total += u.valor_total; g.edificio += u.valor_edificio; g.contenidos += u.valor_contenidos; g.lucro += u.valor_lucro; if (u.valor_total > g.mayor_ubicacion) { g.mayor_ubicacion = u.valor_total; g.mayor_caso = u.caso; } });
    return Object.keys(G).map((id) => Object.assign(G[id], { participacion_pct: tot ? Math.round(G[id].valor_total / tot * 10000) / 100 : 0 /* SQL 236: en % */ })).sort((a, b) => b.valor_total - a.valor_total); };
  const geojson = (capa) => cargarZonas().then((Z) => { if (!Z) return null; if (capa === 'provincia' || capa === 'canton') return Z[capa];
    if (capa === 'cresta') return { type: 'FeatureCollection', features: C.cresta.zonas.map((z) => { const P = Z.provincia.features.filter((f) => (z.resto ? !C.cresta.zonas.some((o) => (o.provincias || []).indexOf(f.properties.codigo) >= 0) : (z.provincias || []).indexOf(f.properties.codigo) >= 0));
      return { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: [].concat(...P.map((f) => anillos(f.geometry))) }, properties: { codigo: z.codigo, nombre: z.nombre } }; }) };
    return null; });
  // RG-11b · SQL 236: cumulos_por_regla(p_regla) sobre las ubicaciones con punto que tienen alguna cobertura de la regla (o ninguna informada: entran en todas).
  const distM = (a, b) => { const R = 6371008.8, r = Math.PI / 180, dLa = (b.lat_mapa - a.lat_mapa) * r, dLo = (b.lng_mapa - a.lng_mapa) * r, x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat_mapa * r) * Math.cos(b.lat_mapa * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  function porRegla(L, id) { const R = (Array.isArray(C.reglas) ? C.reglas : []).find((x) => x.id === id), sinCob = L.filter((u) => !(u.coberturas || []).length).length;
    if (!R) return { ok: false, mensaje: 'La regla ' + id + ' no existe' };
    const base = { ok: true, regla: R.id, estado: R.estado, cumulos: [], total: 0, mayor: 0, sinCoberturas: sinCob };
    if (R.estado === 'Inactiva') return Object.assign(base, { mensaje: 'La regla está inactiva: no se calcula. Actívala en la configuración de cúmulos para ver sus cúmulos.' });
    if (R.metodo === 'zona') return Object.assign(base, { estado: 'Capa por cargar', mensaje: 'La capa «' + R.capa + '» todavía no está cargada en la base: la regla se calcula cuando cada ubicación tenga su zona.' });
    const P = L.filter((u) => (NT.conPunto || []).indexOf(u.georreferencia) >= 0 && u.lat_mapa != null && (!(u.coberturas || []).length || (R.coberturas || []).some((c) => u.coberturas.indexOf(c) >= 0)));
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
      if (n === 'cumulos_ubicaciones') return filas().then((L) => tarde({ data: L ? L.filter((u) => tiene(u, q.p_cobertura)) : [], error: null }));
      if (n === 'cumulos_resumen') return filas().then((L) => tarde({ data: L ? resumen(L, q.p_nivel, q.p_cobertura) : [], error: null }));
      if (n === 'cumulos_por_regla') return filas().then((L) => tarde({ data: L ? porRegla(L, q.p_regla) : { ok: false, mensaje: 'Sin ubicaciones' }, error: null })); /* RG-11b */
      if (n === 'cumulos_zonas_geojson') return geojson(q.p_capa).then((g) => tarde({ data: g, error: g ? null : { message: 'Sin límites para la capa ' + q.p_capa } }));
      return tarde({ data: null, error: { message: 'La base simulada no tiene ' + n } }); } };
})();
