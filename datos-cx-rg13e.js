// SIRIUS · Base simulada de la etapa RG-13e (v1.0 · 20/12/2026 · SQL 248): PML por terremoto y SIRIUS_PML versión 1.
// Solo en las escenas rg13e-reportes (Administrador) y rg13e-lectura (Suscriptor): Cúmulos › Reportes con los datos de rg13d (datos-cx-rg11a.js).
// Con la conexión real, rpc('cumulos_pml', { p_escenario, p_cobertura, p_bien }) y configuracion.SIRIUS_PML salen de la base (SQL 248) y este archivo no se usa.
// · W.SIRIUS_PML v1 «Referencia de la asesoría · por validar con reaseguro»: escenarios 475 (principal) y 2.500 años, intensidad (Z × curva × Fa, suelo D por
//   defecto, 120 km a la curva), 8 clases con sus puntos PGA → daño, asignación (texto del informe → clase, año de corte 2001, variantes antiguas, clase por tipo de
//   bien), componentes, condiciones (deducible 2 % del valor, mínimo USD 1.000, coaseguro 20 %), evento por provincia y su historial.
// · La base simulada (como la base del SQL 248): para cada bien con la cobertura (o sin coberturas informadas) toma Z de su zona sísmica, la curva de la ciudad
//   más cercana (curvas de ejemplo de 14 ciudades: el factor de 475 años es 1 y el de 2.500, el cociente de la curva), Fa de la tabla 3 de la NEC-SE-DS según el suelo,
//   y la estructura y el año del informe (de ejemplo: se reparten con una semilla por caso; algunos sin estructura). Clase, daño, pérdida bruta, deducible,
//   coaseguro y el resumen por zona salen de W.SiriusPml.motor con la configuración vigente (los mismos pasos que la vista previa).
// · Sin intensidad: sin zona sísmica (sin cantón), sin lugar en el mapa o más lejos de la distancia máxima a la curva (los equipos de Shushufindi y El Coca).
// Datos de ejemplo: las curvas, la estructura y el año no son los de la norma ni los de los informes reales.
(function () {
  const W = window;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  if (['rg13e-reportes', 'rg13e-lectura'].indexOf(esc0()) < 0) return;
  // ---------- Configuración (SQL 248 · configuracion.SIRIUS_PML v1) ----------
  W.SIRIUS_PML = W.SIRIUS_PML || { version: 1, __fecha: '20/12/2026 · 18:10', __por: 'SQL 248', estado: 'Referencia de la asesoría · por validar con reaseguro',
    escenarios: [{ id: '475', nombre: 'Sismo de diseño · 475 años', periodo: 475, principal: true }, { id: '2500', nombre: 'Sismo máximo · 2.500 años', periodo: 2500, principal: false }],
    intensidad: { metodo: 'Z × curva de peligro de la ciudad más cercana × Fa del suelo', fuente: 'NEC-SE-DS 2015 · curvas de peligro por ciudad (sección 10.2) y factor Fa (tabla 3)', ordenada: 'PGA en g', usarSuelo: true, sueloPorDefecto: 'D', distanciaMaxCurvaKm: 120 },
    clases: [
      { id: 'HA', nombre: 'Hormigón armado', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.02, 0.06, 0.11, 0.17, 0.22, 0.33, 0.48] },
      { id: 'HA-A', nombre: 'Hormigón armado antiguo', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.03, 0.09, 0.16, 0.24, 0.31, 0.44, 0.6] },
      { id: 'MC', nombre: 'Mampostería confinada', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.03, 0.09, 0.17, 0.25, 0.32, 0.45, 0.6] },
      { id: 'MS', nombre: 'Mampostería simple o antigua', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.05, 0.14, 0.25, 0.35, 0.44, 0.58, 0.72] },
      { id: 'AC', nombre: 'Estructura metálica', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.01, 0.03, 0.06, 0.1, 0.14, 0.22, 0.34] },
      { id: 'MA', nombre: 'Madera', pga: [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0], dano: [0.01, 0.04, 0.08, 0.12, 0.17, 0.25, 0.36] },
      { id: 'VEH', nombre: 'Vehículos', pga: [0.2, 0.4, 0.7, 1.0], dano: [0.005, 0.02, 0.05, 0.08] },
      { id: 'EQ', nombre: 'Equipo y maquinaria', pga: [0.1, 0.3, 0.5, 0.7, 1.0], dano: [0.005, 0.02, 0.06, 0.1, 0.16] }],
    asignacion: { campoEstructura: 'rg_con_tipo_estructura', campoAnio: 'rg_con_anio_construccion', campoArea: 'rg_con_area', datoRiesgo: 'estructura principal del riesgo (la de mayor área)', anioCorte: 2001,
      antigua: { HA: 'HA-A', MC: 'MS' }, valores: { 'Hormigón armado': 'HA', 'Mampostería confinada': 'MC', 'Mampostería simple': 'MS', 'Estructura metálica': 'AC', 'Madera': 'MA', 'Mixta': 'MC' },
      porBien: { 'Vehículo': 'VEH', 'Equipo': 'EQ' }, defecto: 'MC', nota: 'Sin estructura en el informe, o con un texto sin clase, se usa la clase por defecto.' },
    componentes: { edificio: 1, contenidos: 0.6, lucro: 0.4 },
    condiciones: { deduciblePct: 2, deducibleBase: 'valor', deducibleMinUSD: 1000, coaseguroPct: 20, nota: 'Deducible sobre el valor asegurado del bien, con su mínimo; el coaseguro se aplica a la pérdida después del deducible.' },
    evento: { agregacion: 'provincia', nota: 'Un sismo afecta una provincia a la vez: la PML es la de la provincia con más pérdida.' },
    historial: [{ version: 1, fecha: '20/12/2026 · 18:10', por: 'SQL 248', motivo: 'Configuración inicial: referencia de la asesoría, por validar con reaseguro', cambios: [] }] };
  const S = W.SIRIUS_CX_CUMULOS; if (!S || typeof S.rpc !== 'function') return;
  // ---------- Datos de la base (ejemplo): curvas por ciudad, Fa y estructura del informe ----------
  const CURVAS = [['Quito', -0.2200, -78.5125, 1.55], ['Guayaquil', -2.1894, -79.8891, 1.60], ['Cuenca', -2.9001, -79.0059, 1.70], ['Manta', -0.9677, -80.7089, 1.45], ['Portoviejo', -1.0546, -80.4544, 1.50],
    ['Ambato', -1.2491, -78.6168, 1.60], ['Riobamba', -1.6636, -78.6546, 1.65], ['Ibarra', 0.3517, -78.1223, 1.55], ['Loja', -3.9931, -79.2042, 1.80], ['Machala', -3.2581, -79.9554, 1.70],
    ['Esmeraldas', 0.9592, -79.6539, 1.45], ['Santo Domingo', -0.2530, -79.1754, 1.60], ['Babahoyo', -1.8022, -79.5344, 1.65], ['Latacunga', -0.9352, -78.6155, 1.60]].map(([ciudad, lat, lng, f2500]) => ({ ciudad, lat, lng, f2500 }));
  const ZS = [0.15, 0.25, 0.30, 0.35, 0.40, 0.50], FA = { A: [0.9, 0.9, 0.9, 0.9, 0.9, 0.9], B: [1, 1, 1, 1, 1, 1], C: [1.4, 1.3, 1.25, 1.23, 1.2, 1.18], D: [1.6, 1.4, 1.3, 1.25, 1.2, 1.12], E: [1.8, 1.4, 1.25, 1.1, 1.0, 0.85] };
  const faDe = (suelo, z) => { const T = FA[suelo] || FA.D; let i = 0; ZS.forEach((v, k) => { if (z >= v - 1e-9) i = k; }); return T[i]; };
  const factorCurva = (c, T) => { const t = Number(T) || 475; if (Math.abs(t - 475) < 1e-9) return 1; const f = 1 + (c.f2500 - 1) * Math.log(t / 475) / Math.log(2500 / 475); return Math.round(Math.max(0.3, f) * 1000) / 1000; };
  const km = (a, b, c, d) => { const R0 = 6371, r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.sqrt(x * x + y * y) * R0; };
  const hash = (s) => { let x = 2166136261; String(s).split('').forEach((ch) => { x = Math.imul(x ^ ch.charCodeAt(0), 16777619) >>> 0; }); return x / 4294967296; };
  const ESTR = [['Hormigón armado', 0.45], ['Mampostería confinada', 0.19], ['Mampostería simple', 0.07], ['Estructura metálica', 0.12], ['Madera', 0.03], ['Mixta', 0.04], ['Adobe', 0.02], ['', 0.08]];
  const estructuraDe = (u) => { if ((u.composicion || 'Ubicación') !== 'Ubicación') return { estructura: '', anio: null }; let r = hash('e' + u.ubicacion), t = ''; for (const [n, p] of ESTR) { if (r < p) { t = n; break; } r -= p; }
    return { estructura: t, anio: t ? 1955 + Math.floor(hash('a' + u.ubicacion) * 70) : null }; };
  const nom = (a) => (a && typeof a === 'object' ? String(a.nombre || '') : String(a || ''));
  const orig = S.rpc;
  S.rpc = function (n, p) { if (n !== 'cumulos_pml') return orig.call(this, n, p); const q = p || {}, self = this; self.llamadas.push({ rpc: n, p: JSON.parse(JSON.stringify(q)) });
    return orig.call(self, 'cumulos_ubicaciones', { p_cobertura: null }).then((r) => { const L0 = (r && r.data) || [], C = W.SIRIUS_PML, M = W.SiriusPml && W.SiriusPml.motor; if (!C || !M) return { data: { ok: false, mensaje: 'La base no tiene SIRIUS_PML' }, error: null };
      const ES = C.escenarios || [], E = ES.find((e) => String(e.id) === String(q.p_escenario || '')) || ES.find((e) => e.principal) || ES[0]; if (!E) return { data: { ok: false, mensaje: 'SIRIUS_PML no tiene escenarios' }, error: null };
      const I = C.intensidad || {}, ag = String((C.evento || {}).agregacion || 'provincia'), cob = q.p_cobertura || 'Terremoto', AGL = ((W.SIRIUS_CUMULOS || {}).agregacion) || [], maxK = Number(I.distanciaMaxCurvaKm) || 0;
      const L = L0.filter((u) => (!(u.coberturas || []).length || u.coberturas.indexOf(cob) >= 0) && (!q.p_bien || (u.composicion || 'Ubicación') === q.p_bien)).map((u) => {
        const ex = estructuraDe(u), z = u.factor_z != null ? Number(u.factor_z) : null, zs = u.zona_sismica || null, lat = u.lat_mapa, lng = u.lng_mapa;
        const zonas = { provincia: { codigo: u.provincia_codigo || '', nombre: u.provincia || '' }, canton: { codigo: u.canton_codigo || '', nombre: u.canton || '' }, cresta: { codigo: u.cresta || '', nombre: u.cresta_nombre || '' }, zona_sismica: { codigo: zs || '', nombre: zs ? 'Zona ' + zs : '' } };
        let c = null, d = null, motivo = ''; if (!zs || z == null) motivo = 'Sin zona sísmica: el bien no tiene cantón (corrige la ciudad del caso)'; else if (lat == null || lng == null) motivo = 'Sin lugar en el mapa: no se puede elegir la curva de peligro';
        else { CURVAS.forEach((x) => { const k0 = km(lat, lng, x.lat, x.lng); if (d == null || k0 < d) { d = k0; c = x; } }); if (maxK && d > maxK) motivo = 'A ' + Math.round(d) + ' km de la curva más cercana (' + c.ciudad + '); el máximo es ' + maxK + ' km'; }
        const suelo = I.usarSuelo && u.suelo ? u.suelo : (I.sueloPorDefecto || 'D'), fa = z != null ? faDe(suelo, z) : null, cf = c ? factorCurva(c, E.periodo) : null, pga = !motivo ? Math.round(z * cf * fa * 1000) / 1000 : null;
        return { riesgo: u.ubicacion, caso: u.caso, asegurado: nom(u.asegurado), tipo_bien: u.tipo_bien || u.tipo_riesgo || '', bien: u.bien || '', composicion: u.composicion || 'Ubicación', zona: (zonas[ag] || {}).codigo || '', zona_sismica: zs, z, curva: c ? c.ciudad : null, distanciaCurvaKm: d != null ? Math.round(d * 10) / 10 : null, curvaFactor: cf, fa, suelo, pga,
          estructura: ex.estructura, anio: ex.anio, valor: Number(u.valor_total) || 0, valor_edificio: u.valor_edificio, valor_contenidos: u.valor_contenidos, valor_lucro: u.valor_lucro, zonas, motivoSinIntensidad: motivo || null }; })
        .map((b) => { const x = M.calcBien(b, C); return Object.assign(x, { clase: x.clase, claseOrigen: x.claseOrigen }); });
      const Rz = M.resumir(L, C, (b) => [(b.zonas[ag] || {}).codigo, (b.zonas[ag] || {}).nombre]), agN = (AGL.find((a) => a.id === ag) || {}).nombre || ag;
      const out = Object.assign({ ok: true, escenario: { id: E.id, nombre: E.nombre, periodo: E.periodo }, agregacion: { id: ag, nombre: agN }, estadoConfig: C.estado, version: C.version }, Rz,
        { porZona: Rz.porZona.map((z) => ({ zona: z.zona, nombre: z.nombre, bienes: z.bienes, valor: z.valor, perdidaBruta: z.perdidaBruta, perdida: z.perdida, pct: z.pct })), bienes: L, supuestos: JSON.parse(JSON.stringify(C)) });
      return new Promise((ok) => setTimeout(() => ok({ data: out, error: null }), 220)); }); };
})();
