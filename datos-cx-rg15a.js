// SIRIUS · Base simulada de la etapa RG-15a (v1.0 · 20/12/2026 · SQL 247): «Normas y amenazas» (cargar, revisar y publicar una versión de la NEC).
// Con la conexión real, las cuatro rpc salen de la base (SQL 247) y este archivo no se usa:
//   normas_versiones() · normas_validar({ p }) · normas_publicar({ p_carga, p_motivo }) · normas_filas({ p_fuente, p_version }).
// Solo en las escenas rg15a-normas (Administrador), rg15a-lectura (Suscriptor, solo lectura) y rg15a-formulario (Formularios como Administrador: Ramos Técnicos y
// Generales con la v2 vigente y la v3 en borrador, con «Zona sísmica (NEC-15)» sin norma elegida).
// · Datos de ejemplo: las parroquias se arman con los cantones del INEC (SIRIUS_GEOGRAFIA): la cabecera (COD_CANTON + 50) y parroquias rurales de ejemplo
//   (COD_CANTON + 51…) con nombres genéricos; la zona y el factor Z por provincia salen de SIRIUS_NEC_EJEMPLO (datos-cx-rg13a.js) y la tabla de factores
//   permitidos, de SIRIUS_NORMAS.fuentes[].zonas. No es la tabla 16 de la norma.
// · La versión 2015 (vigente, cargada por SQL 238 y 240): 515 filas de la tabla y 16 lecturas del mapa; al publicar, 1.040 parroquias con zona.
// · normas_validar cruza cada fila con las parroquias (por COD_PARROQUIA o por nombre de parroquia, cantón y provincia), revisa el factor contra la tabla de
//   zonas, marca duplicados y compara con la vigente; no cambia nada (solo deja la carga «Validada»). normas_publicar exige el motivo (10 caracteres o más) y una
//   carga publicable; la nueva queda vigente y la anterior histórica; las demás cargas validadas sin publicar quedan «Descartada».
// · Solo el Administrador valida y publica (el rol sale de SiriusPublicar.ctx, como en las demás pantallas); los demás roles internos consultan.
(function () {
  const W = window;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const E = esc0(); if (['rg15a-normas', 'rg15a-lectura', 'rg15a-formulario'].indexOf(E) < 0) return;
  // rg15a-formulario se abre como Administrador (como las demás escenas de Formularios con la conexión simulada).
  const A = W.SIRIUS_CX_AUTO;
  if (E === 'rg15a-formulario' && A && A.cxSim) { const bs = A.cxSim; A.cxSim = function (escena) { const X = bs.call(this, escena); if (X && esc0() === 'rg15a-formulario') X.usuario = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] }; return X; }; }
  // rg15a-formulario: las versiones como en la base (v1 Histórica, v2 Vigente desde el 13/12/2026 y v3 Borrador, copia de la v2), para que la revisión de la
  // versión liste el cambio de la norma frente a la vigente.
  if (E === 'rg15a-formulario' && A && A.formularios) { const base = A.formularios;
    A.formularios = function (Ex) { const r = base.call(this, Ex); if (!r || !Array.isArray(r.formularios)) return r; const V2 = W.SIRIUS_RG_V2 || {}, F = r.formularios.find((f) => f && f.name === V2.formulario); if (!F || F.__rg15a) return r; F.__rg15a = true;
      const v1 = F.versions.find((v) => String(v.n) === '1'), v2 = F.versions.find((v) => String(v.n) === '2'); if (!v2) return r;
      const v3 = Object.assign(JSON.parse(JSON.stringify(v2)), { n: 3, estado: 'Borrador', desde: '', vigenteDesde: '', mod: '2026-12-20', informes: 0, log: [] });
      if (v1) v1.estado = 'Histórica'; Object.assign(v2, { estado: 'Vigente', desde: '2026-12-13', vigenteDesde: '2026-12-13' }); F.versions = F.versions.filter((v) => Number(v.n) <= 2).concat([v3]); r.vigentes[F.id] = 2; return r; }; }
  if (E === 'rg15a-formulario') return;
  const G = W.SIRIUS_GEOGRAFIA || {}, NEC = W.SIRIUS_NEC_EJEMPLO, NORMAS = W.SIRIUS_NORMAS; if (!NEC || !NORMAS) return;
  const FU = (NORMAS.fuentes || []).find((x) => x && x.id === 'NEC-SE-DS'); if (!FU) return;
  const cl = (x) => JSON.parse(JSON.stringify(x));
  const llano = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, ' ').trim();
  const nz = (x) => { const n = typeof x === 'number' ? x : Number(String(x == null ? '' : x).replace(',', '.')); return isFinite(n) ? Math.round(n * 1000) / 1000 : null; };
  const HOY = '2026-12-20';
  // ---------- Parroquias de ejemplo (1.040) ----------
  const PROV = {}; (G.provincias || []).forEach((p) => { PROV[p.cod] = p.nombre; });
  const CANT = (G.ciudades || []).filter((c) => c && c.estado === 'ACTIVO' && /^\d{4}$/.test(c.cod) && PROV[c.prov]);
  const NOMBRES = ['SAN JOSÉ', 'SANTA ROSA', 'EL CARMEN', 'SAN ANTONIO', 'LA UNIÓN', 'SAN PEDRO', 'SAN JUAN', 'SANTA ANA'];
  const TOTAL = 1040, FILAS = 515, MAPA = 16, extra = TOTAL - CANT.length;
  const PARR = [];
  CANT.forEach((c, i) => { const zona = NEC.zonaDe(c.cod), z = NEC.z(zona);
    PARR.push({ cod_parroquia: c.cod + '50', parroquia: c.nombre, poblacion: c.nombre, canton: c.nombre, cod_canton: c.cod, provincia: PROV[c.prov], z, cab: true });
    const nR = Math.floor(extra / CANT.length) + (i < extra % CANT.length ? 1 : 0);
    for (let k = 0; k < nR; k++) PARR.push({ cod_parroquia: c.cod + String(51 + k), parroquia: NOMBRES[(i + k) % NOMBRES.length], poblacion: NOMBRES[(i + k) % NOMBRES.length], canton: c.nombre, cod_canton: c.cod, provincia: PROV[c.prov], z, k }); });
  // La tabla: las cabeceras y las primeras rurales hasta 515 filas; el mapa: 16 rurales que no están en la tabla.
  const enTabla = PARR.filter((p) => p.cab).concat(PARR.filter((p) => p.k === 0)).concat(PARR.filter((p) => p.k === 1)).slice(0, FILAS);
  const ST = new Set(enTabla.map((p) => p.cod_parroquia)), MAPA_L = PARR.filter((p) => !ST.has(p.cod_parroquia) && p.k === 2).slice(0, MAPA);
  const fila = (p) => ({ poblacion: p.poblacion, parroquia: p.parroquia, canton: p.canton, provincia: p.provincia, z: p.z, cod_canton: p.cod_canton, cod_parroquia: p.cod_parroquia, origen: 'Tabla 16', confianza: 'Alta' });
  const PORCOD = {}, PORNOM = {}, PORCANT = {}; PARR.forEach((p) => { PORCOD[p.cod_parroquia] = p; PORNOM[llano(p.parroquia) + '|' + llano(p.canton) + '|' + llano(p.provincia)] = p; PORCANT[llano(p.canton) + '|' + llano(p.provincia)] = p.cod_canton; });
  // ---------- Estado de la base simulada ----------
  const BD = { versiones: { 2015: { filas: enTabla.map(fila), mapa: MAPA_L.length } }, cargas: [], n: 0,
    fuente: { fuente: 'NEC-SE-DS', nombre: 'NEC-SE-DS · Cargas sísmicas · Diseño sismo resistente', vigente: FU.vigente || '2015', amenaza: FU.amenaza || 'sismica', texto: FU.texto || '',
      versiones: [{ version: '2015', filas: enTabla.length + MAPA_L.length, tabla: enTabla.length, mapa: MAPA_L.length, estado: 'Vigente' }] } };
  BD.cargas.push({ carga: 'NC-0001', version: '2015', estado: 'Publicada', archivo: 'NEC-SE-DS-2015-tabla-16.csv', creado: '2026-12-18', publicado: '2026-12-18', motivo: 'Carga inicial de la tabla 16 (SQL 238 y 240)', informe: { filas: enTabla.length, parroquia: enTabla.length, soloCanton: 0, sinCruce: 0, factorFueraDeTabla: 0, duplicados: 0, publicable: true } });
  if (FU.vigente && FU.vigente !== '2015') { BD.versiones[FU.vigente] = { filas: cl(BD.versiones[2015].filas), mapa: MAPA_L.length }; BD.fuente.versiones[0].estado = 'Histórica'; BD.fuente.versiones.unshift({ version: FU.vigente, filas: enTabla.length + MAPA_L.length, tabla: enTabla.length, mapa: MAPA_L.length, estado: 'Vigente' }); }
  const rol = () => { const c = (W.SiriusPublicar && W.SiriusPublicar.ctx) || {}; return E === 'rg15a-lectura' ? 'Suscriptor' : c.rol ? c.rol() : 'Administrador'; };
  const soloAdmin = () => rol() === 'Administrador' ? null : { ok: false, mensaje: 'Solo el Administrador valida y publica versiones de una norma.' };
  const zOk = (z) => (FU.zonas || []).some((x) => Math.abs(Number(x.z) - z) < 0.0005);
  // ---------- normas_validar ----------
  const validar = (P) => { const filas = Array.isArray(P.filas) ? P.filas : [], ver = String(P.version || '').trim();
    if (P.fuente !== BD.fuente.fuente) return { ok: false, mensaje: 'La fuente ' + (P.fuente || '(vacía)') + ' no está en la base.' };
    if (!ver) return { ok: false, mensaje: 'Escribe el nombre de la versión.' };
    if (BD.fuente.versiones.some((v) => v.version === ver)) return { ok: false, mensaje: 'La versión ' + ver + ' ya está publicada; usa otro nombre.' };
    if (!filas.length) return { ok: false, mensaje: 'El archivo no tiene filas.' };
    const vista = {}, nueva = {}, probs = []; let parroquia = 0, soloCanton = 0, sinCruce = 0, fuera = 0, dup = 0;
    filas.forEach((r, i) => { const z = nz(r.z); let p = r.cod_parroquia ? PORCOD[String(r.cod_parroquia).trim()] : null; if (!p) p = PORNOM[llano(r.parroquia) + '|' + llano(r.canton) + '|' + llano(r.provincia)] || null;
      const cc = p ? p.cod_canton : (r.cod_canton && CANT.some((c) => c.cod === String(r.cod_canton).trim()) ? String(r.cod_canton).trim() : PORCANT[llano(r.canton) + '|' + llano(r.provincia)] || null);
      const cruce = p ? 'parroquia' : cc ? 'canton' : 'ninguno', ok = z != null && zOk(z), clave = p ? p.cod_parroquia : null, dupl = !!(clave && vista[clave]);
      if (clave) vista[clave] = true; if (cruce === 'parroquia') parroquia++; else if (cruce === 'canton') soloCanton++; else sinCruce++; if (!ok) fuera++; if (dupl) dup++;
      if (p && ok && !dupl) nueva[clave] = { z, p };
      if (cruce !== 'parroquia' || !ok || dupl) probs.push(Object.assign({ fila: r.fila || i + 2 }, r, { cruce, z_ok: ok, duplicada: dupl, texto: r.texto || [r.poblacion, r.parroquia, r.canton, r.provincia].filter(Boolean).join(' · ') })); });
    const vig = BD.fuente.vigente, ant = {}; ((BD.versiones[vig] || {}).filas || []).forEach((r) => { ant[r.cod_parroquia] = r; });
    const cambios = []; let suben = 0, bajan = 0, nuevas = 0, sinFila = 0;
    Object.keys(nueva).forEach((k) => { const a = ant[k], d = nueva[k]; if (!a) { nuevas++; cambios.push({ cod_parroquia: k, parroquia: d.p.parroquia, canton: d.p.canton, antes: null, despues: d.z }); return; }
      if (Math.abs(Number(a.z) - d.z) > 0.0005) { if (d.z > Number(a.z)) suben++; else bajan++; cambios.push({ cod_parroquia: k, parroquia: d.p.parroquia, canton: d.p.canton, antes: Number(a.z), despues: d.z }); } });
    Object.keys(ant).forEach((k) => { if (!nueva[k] && !vista[k]) { sinFila++; cambios.push({ cod_parroquia: k, parroquia: ant[k].parroquia, canton: ant[k].canton, antes: Number(ant[k].z), despues: null }); } });
    const informe = { filas: filas.length, parroquia, soloCanton, sinCruce, factorFueraDeTabla: fuera, duplicados: dup, parroquias: Object.keys(nueva).length, frenteA: vig, suben, bajan, nuevas, sinFila, cambios, problemas: probs, publicable: sinCruce === 0 && fuera === 0 && dup === 0 };
    const carga = 'NC-' + String(++BD.n + 1).padStart(4, '0');
    BD.cargas.unshift({ carga, version: ver, estado: 'Validada', archivo: String(P.archivo || ''), creado: HOY, publicado: '', motivo: '', informe, _filas: filas.map((r) => Object.assign({}, r)) });
    return { ok: true, carga, informe }; };
  // ---------- normas_publicar ----------
  const publicar = (idc, motivo) => { const c = BD.cargas.find((x) => x.carga === idc); if (!c) return { ok: false, mensaje: 'La carga ' + idc + ' no existe.' };
    if (String(motivo || '').trim().length < 10) return { ok: false, mensaje: 'El motivo debe tener 10 caracteres o más.' };
    if (c.estado !== 'Validada') return { ok: false, mensaje: 'La carga ' + idc + ' está ' + String(c.estado).toLowerCase() + '.' };
    if (!c.informe.publicable) return { ok: false, mensaje: 'La carga tiene problemas que impiden publicarla.' };
    const filas = c._filas.map((r) => { const p = (r.cod_parroquia && PORCOD[String(r.cod_parroquia).trim()]) || PORNOM[llano(r.parroquia) + '|' + llano(r.canton) + '|' + llano(r.provincia)];
      return { poblacion: r.poblacion, parroquia: p ? p.parroquia : r.parroquia, canton: p ? p.canton : r.canton, provincia: p ? p.provincia : r.provincia, z: nz(r.z), cod_canton: p ? p.cod_canton : r.cod_canton || '', cod_parroquia: p ? p.cod_parroquia : r.cod_parroquia || '', origen: 'Tabla 16', confianza: p ? 'Alta' : 'Media' }; });
    const enT = new Set(filas.map((r) => r.cod_parroquia)), hered = MAPA_L.filter((p) => !enT.has(p.cod_parroquia)).length, porCanton = PARR.length - filas.length - hered;
    BD.fuente.versiones.forEach((v) => { if (v.estado === 'Vigente') v.estado = 'Histórica'; }); BD.fuente.versiones.unshift({ version: c.version, filas: filas.length + hered, tabla: filas.length, mapa: hered, estado: 'Vigente' });
    BD.versiones[c.version] = { filas, mapa: hered }; const antes = BD.fuente.vigente; BD.fuente.vigente = c.version;
    Object.assign(c, { estado: 'Publicada', publicado: HOY, motivo: String(motivo).trim() }); delete c._filas;
    BD.cargas.forEach((x) => { if (x !== c && x.estado === 'Validada') { x.estado = 'Descartada'; delete x._filas; } }); /* las demás validadas sin publicar quedan descartadas */
    Object.assign(FU, { vigente: c.version, nombre: String(FU.nombre || '').replace(antes, c.version), texto: String(FU.texto || '').replace(antes, c.version) }); BD.fuente.texto = FU.texto;
    return { ok: true, version: c.version, filas: filas.length, heredadasDelMapa: hered, aplicada: { parroquias: PARR.length, porOrigen: { tabla: filas.length, mapa: hered, canton: porCanton }, sinZona: 0, cantones: CANT.length } }; };
  const lista = () => [Object.assign(cl(BD.fuente), { cargas: BD.cargas.map((c) => { const o = Object.assign({}, c); delete o._filas; return cl(o); }) })];
  W.SIRIUS_CX_NORMAS = { simulada: true, llamadas: [], parroquias: PARR.length, rpc(n, q) { this.llamadas.push({ rpc: n, q: n === 'normas_validar' ? { p: Object.assign({}, (q || {}).p, { filas: (((q || {}).p || {}).filas || []).length + ' filas' }) } : cl(q || {}) });
    let out; const P = (q && q.p) || {};
    if (n === 'normas_versiones') out = lista();
    else if (n === 'normas_filas') { const v = BD.versiones[String((q || {}).p_version || '')]; out = (q || {}).p_fuente === BD.fuente.fuente && v ? cl(v.filas) : []; }
    else if (n === 'normas_validar') out = soloAdmin() || validar(P);
    else if (n === 'normas_publicar') out = soloAdmin() || publicar((q || {}).p_carga, (q || {}).p_motivo);
    else return Promise.resolve({ data: null, error: { message: 'La base simulada no tiene ' + n } });
    return new Promise((ok) => setTimeout(() => ok({ data: out, error: null }), n === 'normas_versiones' ? 150 : 350)); } };
})();
