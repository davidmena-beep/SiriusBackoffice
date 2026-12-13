// SIRIUS · Valores de un catálogo vinculado (v1.3 · etapa RG-2q · SQL 200: zonas con padre provincias —los cantones de la provincia elegida—, plural y conservaAlCambiarPadre; v1.2 · etapa RG-2p · SQL 199 · 13/12/2026; v1.1 · provisional · etapa AV-2 · 04/12/2026; v1.0: etapa CAT-1b · 03/12/2026).
// RG-2p · SQL 199: un catálogo con «tablaCalculo» (provincias → provincia_region) sale de las claves de esa tabla de SIRIUS_CATALOGOS_MAESTROS.parametrosCalculo, en su orden
//   (una sola fuente con TABLA("provincia_region", …)); si la tabla no existe o no tiene filas, sigue lo de antes (provinciaRegion). catsDeTabla(clave) dice qué catálogos leen una tabla.
//   usos(id): si la versión vigente de un formulario no tiene secciones (la v1 modular de Ramos Técnicos y Generales), cuenta la última versión no retirada que sí tiene.
// Una sola función, catalogoValores(id), con la misma regla que catalogo_valores(id) de la base (SQL 138): toda lista de un campo («catalogo») o de una
// columna de grilla («Catálogo maestro» con «cat») sale de aquí: informe del Back-office, Nueva solicitud y su Excel, Formularios y su vista previa.
// Si el catálogo viene vacío, quien la usa toma las opciones propias del campo (opcionesDe(id, propias)).
//   · Textos de SIRIUS_CATALOGOS_MAESTROS: tiposVehiculo, clasesVehiculo, combustibles, usosVehiculo, usosEquipo (nuevos, SQL 138), colores y paises.
//   · SIRIUS_CATALOGOS (en el prototipo, SIRIUS_EJEMPLO.catalogos): sucursales y motivosNoAsegurable.
//   · zonas: tabla de cantones (SIRIUS_GEOGRAFIA.ciudades, los ACTIVO) con su nombre común («buscador»: Quito, Guayaquil, Puerto Quito); sin él, el oficial (UI-2 · SQL 138d). · eqcat y eqtipos: SIRIUS_EQUIPOS.categorias. · ciiu: SIRIUS_CATALOGO_CIIU, «código · descripción».
//   · tiposBien: tipos de vehículo de SIRIUS_SILUETAS. · inspectores: usuarios activos con el rol Inspector (de la base con la conexión; si no, SIRIUS_USUARIOS).
//   · piezasVehiculo y piezasEquipo: zonas de las siluetas del grupo + piezas interiores. · tiposDano: SIRIUS_CAPTURA.danos.tipos.
//   · AV-2 · SQL 140: piezasExtVehiculo, piezasIntVehiculo, piezasExtEquipo y piezasIntEquipo (textos editables, grupo «Averías»): las piezas de las averías según la ubicación. Una columna de grilla
//     con catPor { col, valores: { Externa: id, Interna: id } } toma sus opciones de valores[valor de la columna col] y, sin valor en esa columna, de «cat» (catsDeColumna(c) los lista todos).
//   · Los de antes siguen igual: marcas, modelos, versiones, licencias, wmi, extras, marcasMaquinaria, modelosMaquinaria, provincias, coberturas, piezas, danos, gravedad, verif.
// usos(id) lee SIRIUS_FORMULARIOS (versión vigente de cada formulario): los campos y columnas vinculados a ese catálogo («En qué campos se usa» de Catálogos).
(function () {
  'use strict';
  const W = window; if (W.SiriusCatalogoValores && W.SiriusCatalogoValores.__v >= 3) return;
  const CM = () => W.SIRIUS_CATALOGOS_MAESTROS || {}, K = () => ((W.SIRIUS_EJEMPLO || {}).catalogos) || {};
  const nz = (t) => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
  const txt = (x) => typeof x === 'string' ? x : (x && x.estado !== 'Inactivo' && (x.nombre || x.n)) || '';
  const textos = (L) => (Array.isArray(L) ? L : []).map(txt).map((s) => String(s).trim()).filter(Boolean);
  const uniq = (L) => { const v = {}, o = []; L.forEach((s) => { const k = nz(s); if (!k || v[k]) return; v[k] = 1; o.push(s); }); return o; };
  // Piezas interiores que se suman a las zonas de la silueta (las mismas del informe, AV-1b).
  const INTERIORES = { veh: ['Tablero', 'Volante', 'Consola central', 'Asientos delanteros', 'Asientos posteriores', 'Tapicería', 'Techo interior', 'Alfombras', 'Cajuela o balde'], em: ['Cabina', 'Asiento del operador', 'Tablero y mandos', 'Palancas'] };
  // Catálogos que se pueden vincular: id (el de la base), nombre, grupo, admin (catálogo de Administración › Catálogos que lo administra), padre (filtra por otro campo) y fuente.
  const CATS = [
    { id: 'marcas', nombre: 'Marcas', grupo: 'Vehículos', admin: 'marcas', fuente: 'Catálogos maestros · marcas' },
    { id: 'modelos', nombre: 'Modelos', grupo: 'Vehículos', admin: 'marcas', padre: 'marcas', fuente: 'Catálogos maestros · modelos de cada marca' },
    { id: 'versiones', nombre: 'Versiones', grupo: 'Vehículos', admin: 'marcas', padre: 'modelos', fuente: 'Catálogos maestros · versiones de cada modelo' },
    { id: 'tiposVehiculo', nombre: 'Tipos de vehículo', grupo: 'Vehículos', admin: 'tipoveh', nuevo: true, fuente: 'Catálogos maestros · tiposVehiculo' },
    { id: 'clasesVehiculo', nombre: 'Clases de vehículo', grupo: 'Vehículos', admin: 'claseveh', nuevo: true, fuente: 'Catálogos maestros · clasesVehiculo' },
    { id: 'combustibles', nombre: 'Combustibles', grupo: 'Vehículos', admin: 'combustible', nuevo: true, fuente: 'Catálogos maestros · combustibles' },
    { id: 'usosVehiculo', nombre: 'Usos del vehículo', grupo: 'Vehículos', admin: 'usoveh', nuevo: true, fuente: 'Catálogos maestros · usosVehiculo' },
    { id: 'colores', nombre: 'Colores', grupo: 'Vehículos', admin: 'colores', fuente: 'Catálogos maestros · colores' },
    { id: 'licencias', nombre: 'Categorías de licencia', grupo: 'Vehículos', admin: 'licencias', fuente: 'Catálogos maestros · licencias' },
    { id: 'wmi', nombre: 'WMI', grupo: 'Vehículos', admin: 'wmi', fuente: 'Catálogos maestros · wmi' },
    { id: 'extras', nombre: 'Extras de vehículo', grupo: 'Vehículos', admin: 'extras', fuente: 'Catálogos maestros · extras' },
    { id: 'tiposBien', nombre: 'Tipos de bien (siluetas)', grupo: 'Vehículos', admin: 'siluetas', fuente: 'Siluetas y zonas · tipos de vehículo' },
    { id: 'piezasVehiculo', nombre: 'Piezas del vehículo', grupo: 'Vehículos', admin: 'siluetas', fuente: 'Siluetas y zonas · zonas de los vehículos y piezas interiores' },
    { id: 'piezasExtVehiculo', nombre: 'Piezas externas de vehículo', grupo: 'Averías', admin: 'piezaextveh', nuevo: true, fuente: 'Catálogos maestros · piezasExtVehiculo' },
    { id: 'piezasIntVehiculo', nombre: 'Piezas internas de vehículo', grupo: 'Averías', admin: 'piezaintveh', nuevo: true, fuente: 'Catálogos maestros · piezasIntVehiculo' },
    { id: 'piezasExtEquipo', nombre: 'Piezas externas de equipo', grupo: 'Averías', admin: 'piezaexteq', nuevo: true, fuente: 'Catálogos maestros · piezasExtEquipo' },
    { id: 'piezasIntEquipo', nombre: 'Piezas internas de equipo', grupo: 'Averías', admin: 'piezainteq', nuevo: true, fuente: 'Catálogos maestros · piezasIntEquipo' },
    { id: 'tiposDano', nombre: 'Tipos de daño (captura)', grupo: 'Vehículos', admin: null, fuente: 'Captura de daños · tipos' },
    { id: 'usosEquipo', nombre: 'Usos del equipo', grupo: 'Equipo y maquinaria', admin: 'usoeq', nuevo: true, fuente: 'Catálogos maestros · usosEquipo' },
    { id: 'eqcat', nombre: 'Categorías de equipo', grupo: 'Equipo y maquinaria', admin: 'eqcat', fuente: 'Equipos · categorías' },
    { id: 'eqtipos', nombre: 'Tipos de equipo', grupo: 'Equipo y maquinaria', admin: 'eqcat', padre: 'eqcat', fuente: 'Equipos · tipos de cada categoría' },
    { id: 'marcasMaquinaria', nombre: 'Marcas de maquinaria', grupo: 'Equipo y maquinaria', admin: 'eqmarcas', fuente: 'Catálogos maestros · marcasMaquinaria' },
    { id: 'modelosMaquinaria', nombre: 'Modelos de maquinaria', grupo: 'Equipo y maquinaria', admin: 'eqmarcas', padre: 'marcasMaquinaria', fuente: 'Catálogos maestros · modelos de cada marca' },
    { id: 'piezasEquipo', nombre: 'Piezas del equipo', grupo: 'Equipo y maquinaria', admin: 'siluetas', fuente: 'Siluetas y zonas · zonas de la maquinaria y piezas interiores' },
    { id: 'ciiu', nombre: 'Actividades económicas (CIIU)', grupo: 'Ramos Generales', admin: 'ciiu', fuente: 'Catálogo CIIU · código · descripción' },
    { id: 'sucursales', nombre: 'Sucursales', grupo: 'Generales', admin: 'sucursales', fuente: 'SIRIUS_CATALOGOS · sucursales' },
    { id: 'motivosNoAsegurable', nombre: 'Motivos de no asegurable', grupo: 'Generales', admin: 'noaseg', fuente: 'SIRIUS_CATALOGOS · motivosNoAsegurable' },
    { id: 'zonas', nombre: 'Ciudades (cantones)', grupo: 'Generales', admin: 'zonas', padre: 'provincias', plural: 'cantones', conservaAlCambiarPadre: true, fuente: 'Cantones · los activos (con padre, los de la provincia elegida)' }, /* RG-2q · SQL 200 */
    { id: 'paises', nombre: 'Países', grupo: 'Generales', admin: 'paises', fuente: 'Catálogos maestros · paises' },
    { id: 'provincias', nombre: 'Provincias', grupo: 'Generales', admin: 'prov', tablaCalculo: 'provincia_region', fuente: 'Catálogos › Parámetros de cálculo · provincia_region (sin la tabla, Provincia → región)' }, /* RG-2p · SQL 199 */
    { id: 'inspectores', nombre: 'Inspectores activos', grupo: 'Generales', admin: null, usuarios: true, fuente: 'Usuarios activos con el rol Inspector' },
    // De antes (grillas y campos ya vinculados): se siguen resolviendo igual.
    { id: 'coberturas', nombre: 'Coberturas', grupo: 'Vehículos', admin: 'coberturas', fuente: 'SIRIUS_CATALOGOS · coberturas' },
    { id: 'piezas', nombre: 'Piezas', grupo: 'Vehículos', admin: 'piezas', fuente: 'SIRIUS_CATALOGOS · piezas' },
    { id: 'danos', nombre: 'Tipos de daño', grupo: 'Vehículos', admin: 'danos', fuente: 'SIRIUS_CATALOGOS · danos' },
    { id: 'gravedad', nombre: 'Gravedad de avería', grupo: 'Vehículos', admin: 'gravedad', fuente: 'SIRIUS_CATALOGOS · gravedad' },
    { id: 'verif', nombre: 'Resultados de verificación externa', grupo: 'Caso', admin: 'verif', fuente: 'SIRIUS_CATALOGOS · verificacion' }];
  const ALIAS = { noaseg: 'motivosNoAsegurable' }; // ids de antes que ya estaban guardados (eqmarcas de las grillas sigue con su regla en SiriusGrilla)
  const def = (id) => CATS.find((c) => c.id === (ALIAS[id] || id)) || null;
  const modTxt = (o) => [o.modelo].concat((o.versiones || []).map((v) => o.modelo + ' ' + v));
  // RG-2p · SQL 199: claves de una tabla de Parámetros de cálculo (con origen, las del otro catálogo), en su orden; [] si no existe o no tiene filas.
  function clavesTabla(clave) { const PC = CM().parametrosCalculo, T = PC && Array.isArray(PC.tablas) ? PC.tablas.find((t) => t && nz(t.clave) === nz(clave)) : null; if (!T) return [];
    const o = T.origen, L = o && o.configuracion && o.lista ? ((W[o.configuracion] || {})[o.lista] || []) : (T.filas || []), kc = o ? (o.clave || 'clave') : 'clave';
    return uniq((Array.isArray(L) ? L : []).map((r) => String(r && r[kc] != null ? r[kc] : '').trim()).filter(Boolean)); }
  function catsDeTabla(clave) { return CATS.filter((c) => c.tablaCalculo && nz(c.tablaCalculo) === nz(clave)).map((c) => Object.assign({}, c)); }
  function provincias() { const dT = def('provincias'), T = dT && dT.tablaCalculo ? clavesTabla(dT.tablaCalculo) : []; if (T.length) return T; const c = K(), m = c.provinciaRegion; if (m && !Array.isArray(m)) return Object.keys(m); const o = []; (Array.isArray(m) ? m : (c.prov || [])).forEach((r) => { if (r && r.provincia) o.push(r.provincia); }); return o; }
  function siluetas(grupo) { const S = W.SIRIUS_SILUETAS || {}; return (S.carrocerias || []).filter((c) => c && c.grupo === grupo && (c.estado || 'Vigente') === 'Vigente'); }
  function piezas(grupo, int) { const S = W.SIRIUS_SILUETAS || {}, Z = S.zonas || {}, z = [];
    siluetas(grupo).forEach((c) => { const id = S.dibujoDe ? S.dibujoDe(c.id) : (c.silueta || c.id); (Z[id] || []).forEach((x) => { if (x && x.nombre) z.push(x.nombre); }); });
    const L = uniq(z).sort((a, b) => a.localeCompare(b, 'es')); return L.length ? uniq(L.concat(INTERIORES[int])) : []; }
  function usuarios() { const X = W.SIRIUS_CONEXION; if (X && X.activo === true && Array.isArray(X.usuarios) && X.usuarios.length) return X.usuarios; return ((W.SIRIUS_USUARIOS || {}).usuarios) || []; }
  function inspectores() { return uniq(usuarios().filter((u) => u && u.nombre && /^activ/i.test(String(u.estado || '')) && [].concat(u.roles || [], u.rol ? [u.rol] : []).some((r) => r === 'Inspector')).map((u) => String(u.nombre))); }
  function ciiu() { const Z = W.SIRIUS_CATALOGO_CIIU || {}, L = [].concat((Z.actividades || []), (Z.subclases || [])).filter((a) => a && a.codigo && a.estado !== 'Inactivo');
    return L.sort((a, b) => String(a.codigo).localeCompare(String(b.codigo))).map((a) => a.codigo + ' · ' + a.descripcion); }
  // RG-2q · SQL 200: zonas(padre): con padre, solo los cantones de esa provincia (SIRIUS_GEOGRAFIA.provincias por nombre, sin mayúsculas ni tildes → ciudades con ese prov);
  //   una provincia que no está en la geografía da [] (quien la usa ofrece la lista completa). Sin padre, todos los activos.
  function zonas(padre) { const G = W.SIRIUS_GEOGRAFIA; let P = null; if (padre != null && String(padre).trim() !== '' && G && Array.isArray(G.provincias)) { P = G.provincias.find((p) => p && nz(p.nombre) === nz(padre)); if (!P) return []; }
    if (G && Array.isArray(G.ciudades) && G.ciudades.length) return uniq(G.ciudades.filter((c) => c && (!P || String(c.prov) === String(P.cod)) && (c.buscador || c.nombre) && (!c.estado || /^activ/i.test(c.estado))).map((c) => String(c.buscador || c.nombre).trim())); /* UI-2 · SQL 138d: el nombre común (buscador); sin él, el oficial */
    const Zs = W.SiriusZonas; return Zs && Zs.ciudades ? uniq(Zs.ciudades().map((c) => typeof c === 'string' ? c : (c && (c.nombre || c.ciudad)) || '').filter(Boolean)) : []; }
  // catalogoValores(id, padre): los valores vigentes del catálogo, en su orden. Con padre, solo los del valor elegido en el campo del que depende.
  function catalogoValores(id, padre) { const M = CM().marcas || [], tiene = padre != null && padre !== '', i = ALIAS[id] || id;
    switch (i) {
      case 'marcas': return M.map((m) => m.marca);
      case 'modelos': return [].concat(...M.filter((m) => !tiene || nz(m.marca) === nz(padre)).map((m) => [].concat(...(m.modelos || []).map(modTxt))));
      case 'versiones': { const out = []; M.forEach((m) => (m.modelos || []).forEach((o) => { if (!tiene || modTxt(o).some((t) => nz(t) === nz(padre))) (o.versiones || []).forEach((v) => { if (!out.includes(v)) out.push(v); }); })); return out; }
      case 'piezasExtVehiculo': case 'piezasIntVehiculo': case 'piezasExtEquipo': case 'piezasIntEquipo': case 'tiposVehiculo': case 'clasesVehiculo': case 'combustibles': case 'usosVehiculo': case 'usosEquipo': case 'colores': case 'paises': return textos(CM()[i]);
      case 'extras': return textos(CM().extras);
      case 'licencias': return (CM().licencias || []).filter((l) => l && l.estado !== 'Inactivo').map((l) => l.codigo);
      case 'wmi': return (CM().wmi || []).map((x) => x.wmi);
      case 'marcasMaquinaria': return (CM().marcasMaquinaria || []).map((m) => m.marca);
      case 'modelosMaquinaria': return [].concat(...(CM().marcasMaquinaria || []).filter((m) => !tiene || nz(m.marca) === nz(padre)).map((m) => (m.modelos || []).map((o) => typeof o === 'string' ? o : o.modelo)));
      case 'sucursales': return textos(K().sucursales);
      case 'motivosNoAsegurable': return textos(K().motivosNoAsegurable);
      case 'coberturas': case 'piezas': case 'danos': case 'gravedad': return textos(K()[i]);
      case 'verif': return textos(K().verificacion);
      case 'provincias': return provincias();
      case 'zonas': return zonas(tiene ? padre : null);
      case 'eqcat': return ((W.SIRIUS_EQUIPOS || {}).categorias || []).filter((c) => c && c.estado !== 'Inactivo').map((c) => c.nombre);
      case 'eqtipos': return uniq([].concat(...((W.SIRIUS_EQUIPOS || {}).categorias || []).filter((c) => c && c.estado !== 'Inactivo' && (!tiene || nz(c.nombre) === nz(padre) || nz(c.id) === nz(padre))).map((c) => c.tipos || [])));
      case 'ciiu': return ciiu();
      case 'tiposBien': return siluetas('Vehículos').map((c) => c.nombre);
      case 'inspectores': return inspectores();
      case 'piezasVehiculo': return piezas('Vehículos', 'veh');
      case 'piezasEquipo': return piezas('Maquinaria', 'em');
      case 'tiposDano': return textos((((W.SIRIUS_CAPTURA || {}).danos) || {}).tipos);
      default: return []; } }
  // Las opciones de un campo o columna vinculada: las del catálogo; las propias solo si el catálogo viene vacío.
  function opcionesDe(id, propias, padre) { if (!id) return (propias || []).slice(); const f = padre != null && padre !== '' ? catalogoValores(id, padre) : []; const L = f.length ? f : catalogoValores(id); return L.length ? L : (propias || []).slice(); }
  function nombre(id) { const c = def(id); return c ? c.nombre : (id || '—'); }
  function lista() { return CATS.map((c) => Object.assign({}, c)); }
  // Dónde se usa: los campos y columnas de la versión vigente de cada formulario de SIRIUS_FORMULARIOS (sin la base, las plantillas vigentes del prototipo).
  function catDeCampo(f) { return (f && (f.catalogo || (f.llenado && f.llenado.catalogo))) || ''; }
  function vigente(F, vig) { const vs = (F.versions || []).filter(Boolean), n = vig && vig[F.id] != null ? String(vig[F.id]) : null; return (n && vs.find((v) => String(v.n) === n)) || vs.filter((v) => v.estado === 'Vigente').slice(-1)[0] || null; }
  function camposVigentes() { const S = W.SIRIUS_FORMULARIOS, out = [];
    if (S && Array.isArray(S.formularios) && S.formularios.length) { S.formularios.forEach((F) => { if (!F) return; const conSecs = (x) => !!(x && Array.isArray(x.secs) && x.secs.length), v0 = vigente(F, S.vigentes), v = conSecs(v0) ? v0 : (F.versions || []).filter((x) => x && x.estado !== 'Retirada' && conSecs(x)).slice(-1)[0] || v0; if (!v) return; /* RG-2p: la v1 modular no tiene secciones */
      (v.secs || []).forEach((s) => (s.fields || []).forEach((f) => out.push({ fid: F.id, formulario: F.name, version: v.n, seccion: s.label || s.id, sid: s.id, f: { k: f.key, l: f.label, t: f.type, catalogo: catDeCampo(f), colsT: f.colsT || null } }))); }); return out; }
    const E = W.SIRIUS_EJEMPLO || {}, P = E.plantillas || {}; Object.keys(P).forEach((k) => { const T = P[k], m = / v(\d+)$/.exec(k); if (!T || !T.campos) return; if (E.plantillaVigente && T.nombre && E.plantillaVigente(T.nombre) && E.plantillaVigente(T.nombre) !== k) return;
      const SEC = {}; (T.secciones || []).forEach((s) => { SEC[s[0]] = s[1]; }); Object.keys(T.campos).forEach((sid) => (T.campos[sid] || []).forEach((f) => out.push({ fid: k, formulario: T.nombre || k.replace(/ v\d+$/, ''), version: m ? Number(m[1]) : 1, seccion: SEC[sid] || sid, sid, f: { k: f.k, l: f.l, t: f.t, catalogo: catDeCampo(f), colsT: f.colsT || null } }))); });
    return out; }
  // AV-2: todos los catálogos de una columna de grilla: «cat» y, si depende de otra columna (catPor), el de cada valor de esa columna.
  function catsDeColumna(c) { const o = []; if (!c) return o; if (c.cat) o.push(c.cat); const p = c.catPor; if (p && p.valores) Object.keys(p.valores).forEach((k) => { if (p.valores[k] && o.indexOf(p.valores[k]) < 0) o.push(p.valores[k]); }); return o; }
  function usos(id) { const i = ALIAS[id] || id, out = []; camposVigentes().forEach((x) => { const f = x.f;
      if (f.catalogo && (ALIAS[f.catalogo] || f.catalogo) === i) out.push({ formulario: x.formulario, fid: x.fid, version: x.version, seccion: x.seccion, sid: x.sid, campo: f.l, clave: f.k, columna: '', colClave: '', catalogo: i });
      (Array.isArray(f.colsT) ? f.colsT : []).forEach((c) => { if (c && c.t === 'Catálogo maestro' && catsDeColumna(c).some((x) => (ALIAS[x] || x) === i)) out.push({ formulario: x.formulario, fid: x.fid, version: x.version, seccion: x.seccion, sid: x.sid, campo: f.l, clave: f.k, columna: c.l, colClave: c.k, catalogo: i, segun: c.catPor && c.catPor.col ? ((f.colsT.find((y) => y && y.k === c.catPor.col) || {}).l || c.catPor.col) : '' }); }); });
    return out; }
  // Los de un catálogo de Administración › Catálogos (admin): todos los ids que administra.
  function usosAdmin(admin) { return [].concat(...CATS.filter((c) => c.admin === admin).map((c) => usos(c.id))); }
  function idsDeAdmin(admin) { return CATS.filter((c) => c.admin === admin).map((c) => c.id); }
  function texto(u) { return u.formulario + ' v' + u.version + ' › ' + u.seccion + ' › ' + u.campo + (u.columna ? ' › columna «' + u.columna + '»' + (u.segun ? ' (según ' + u.segun + ')' : '') : ''); }
  W.SiriusCatalogoValores = { __v: 3, catalogoValores, clavesTabla, catsDeTabla, catsDeColumna, opcionesDe, nombre, lista, def, usos, usosAdmin, idsDeAdmin, texto, nz, INTERIORES };
  W.catalogoValores = catalogoValores;
})();
