// SIRIUS · Catálogos vinculados con la conexión simulada (v1.0 · provisional · etapa CAT-1b · 03/12/2026)
// La base (SQL 138) vinculó a un catálogo los campos y columnas del adjunto mapa_catalogos_campos.xlsx (propiedad «catalogo» del campo; columnas «Catálogo maestro»
// con «cat») y creó los catálogos tiposVehiculo, clasesVehiculo, combustibles, usosVehiculo y usosEquipo (datos-catalogos-maestros.js). SQL 136 sumó
// SIRIUS_PORTAL_CLIENTE › agenda › redTambien. window.SIRIUS_CATALOGOS_VINCULOS es el mapa del adjunto (lo que se vincula, campo por campo).
// Esta base simulada solo sirve a dos escenas:
//   catalogosvinculados · la base de cxinfaverias (caso 50007 Toyota RAV4 y, con ?bien=equipo, 50087 Excavadora) con la versión nueva de SQL 138: Vehículos livianos 16 y
//     Equipo y maquinaria 6 con los campos y las columnas de averías vinculados. El 50007 pasa a una visita Presencial de Diana Cárdenas (app del inspector): su informe trae
//     combustible, uso, cantón y tipo de vehículo de los catálogos y no trae «Inspector que ejecutó» (la app no lo envió: se propone el de la visita); el del 50087, categoría, tipo y actividad CIIU. El usuario es el Administrador,
//     para poder agregar «GLP» en Catálogos › Combustibles y verlo en el informe y en Nueva solicitud. Nueva solicitud pide el combustible con un campo personalizado
//     del riesgo de tipo «Catálogo maestro» (combustibles): dato solo de esta escena (el formulario de la solicitud no tiene ese campo; cambiar de escena recarga la página).
//   portalredtambien · el Administrador en Formularios › Portal del cliente › Agenda; la base trae agenda.redTambien = true y publica SIRIUS_PORTAL_CLIENTE
//     (accion publicarConfiguracion) con { ok: true } (con ?cxok=0, { ok: false } y no cambia nada). «portalred» ya era una escena del portal del cliente.
window.SIRIUS_CATALOGOS_VINCULOS = {
  nota: 'SQL 138 · mapa_catalogos_campos.xlsx (Observación de David): campos y columnas vinculados a un catálogo',
  campos: {
    'Vehículos livianos': { veh_agencia: 'sucursales', veh_inspector_ejecuto: 'inspectores', veh_marca: 'marcas', veh_modelo: 'modelos', veh_tipo_carroceria: 'tiposVehiculo', veh_tipo_inspeccion: 'tiposBien',
      veh_clase: 'clasesVehiculo', veh_color: 'colores', veh_pais_origen: 'paises', veh_combustible: 'combustibles', veh_gad_matriculacion: 'zonas', veh_uso: 'usosVehiculo', veh_ciudad_circulacion: 'zonas', veh_tipo_licencia: 'licencias' },
    'Equipo y maquinaria': { em_categoria: 'eqcat', em_tipo: 'eqtipos', em_marca: 'marcasMaquinaria', em_modelo: 'modelosMaquinaria', em_color: 'colores', em_pais: 'paises', em_tipo_licencia: 'licencias',
      em_uso: 'usosEquipo', em_actividad: 'ciiu', em_motivos_no_asegurable: 'motivosNoAsegurable' } },
  dependeDe: { veh_modelo: 'veh_marca', em_modelo: 'em_marca', em_tipo: 'em_categoria' },
  columnas: {
    'Vehículos livianos': { veh_extras: { veh_extra: 'extras' }, veh_averias: { veh_av_tipo: 'tiposDano' } }, /* AV-2 · SQL 140: «Pieza o zona» ya no es un catálogo único: toma uno de piezas externas o internas según la ubicación (catPor, datos-cx-averias.js) */
    'Equipo y maquinaria': { em_averias: { em_av_tipo: 'tiposDano' } } }
};
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const ESC = 'catalogosvinculados', V = window.SIRIUS_CATALOGOS_VINCULOS, clon = (x) => JSON.parse(JSON.stringify(x));
  const esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ADM = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] };
  A.cxEscenas[ESC] = ['50007', 'interno', 'ejecutivo'];
  const NUEVAS = [{ nom: 'Vehículos livianos', n0: 15, n: 16 }, { nom: 'Equipo y maquinaria', n0: 5, n: 6 }];
  // SQL 138: la versión vigente pasa a Retirada y la nueva (n + 1) lleva los vínculos del adjunto (campos con «catalogo» y columnas «Catálogo maestro» con «cat»).
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (esc0() !== ESC || !r || !Array.isArray(r.formularios)) return r;
    NUEVAS.forEach((X) => { const f = r.formularios.find((x) => x && x.name === X.nom); if (!f || !Array.isArray(f.versions)) return; const vg = f.versions.find((v) => v && v.n === X.n0) || f.versions[f.versions.length - 1]; if (!vg) return;
      const nv = clon(vg), CF = V.campos[X.nom] || {}, CC = V.columnas[X.nom] || {};
      Object.assign(nv, { n: X.n, estado: 'Vigente', desde: '2026-12-03', vigenteDesde: '2026-12-03', by: 'Asesoría SIRIUS', motivo: 'SQL 138: campos y columnas vinculados a los catálogos (catalogoValores)' });
      (nv.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (CF[x.key]) { x.catalogo = CF[x.key]; if (V.dependeDe[x.key]) x.dependeDe = V.dependeDe[x.key]; }
        if (CC[x.key] && Array.isArray(x.colsT)) x.colsT.forEach((c) => { if (CC[x.key][c.k]) Object.assign(c, { t: 'Catálogo maestro', cat: CC[x.key][c.k] }); }); }));
      f.versions.forEach((v) => { v.estado = 'Retirada'; }); f.versions.push(nv); r.vigentes[f.id] = X.n; });
    return r; };
  const R = (valor, org) => ({ valor: valor, org: org });
  // Campo personalizado del riesgo «Combustible» (Catálogo maestro: combustibles) solo en esta escena, para Nueva solicitud y su Excel.
  const CP = { clave: 'combustible_cat1b', etiqueta: 'Combustible', entidad: 'riesgo', tipo: 'catalogo', catalogo: 'combustibles', opciones: [], estado: 'Activo', aplicaA: ['Vehículos'], momento: 'Opcional', modalidades: ['Presencial', 'Virtual guiada', 'Autoinspección', 'Documental'],
    origen: 'Manual', ver: 'Todos los roles', editar: ['Administrador', 'Coordinador de inspecciones', 'Ejecutivo de inspecciones', 'Ejecutivo comercial'], orden: 99, ayuda: 'Catálogo maestro «Combustibles» (escena catalogosvinculados).', validacion: {} };
  const cpQuitar = () => { const C = window.SIRIUS_CAMPOS; if (C && Array.isArray(C.campos)) { const i = C.campos.findIndex((x) => x && x.clave === CP.clave); if (i >= 0) C.campos.splice(i, 1); } };
  const cpPoner = () => { const C = window.SIRIUS_CAMPOS; if (C && Array.isArray(C.campos) && !C.campos.some((x) => x && x.clave === CP.clave)) C.campos.push(clon(CP)); };
  // Campos personalizados vuelve a cargar datos-campos.js al montarse (window.SIRIUS_CAMPOS nuevo): el campo de la escena se vuelve a poner. Cambiar de escena con la
  // conexión simulada recarga la página, así que el campo no pasa a otra escena (cpQuitar queda para quitarlo a mano en la consola).
  const cpFijar = () => { let cur = window.SIRIUS_CAMPOS; cpPoner(); try { Object.defineProperty(window, 'SIRIUS_CAMPOS', { configurable: true, enumerable: true, get: () => cur, set: (v) => { cur = v; cpPoner(); } }); } catch (e) { /* sin propiedad: queda el de ahora */ } };
  window.__sirCat1bQuitar = cpQuitar;
  const simX = A.cxSim;
  A.cxSim = function (escena) { if (escena !== ESC) return simX(escena);
    const o = A.cxSim('cxinfaverias'); if (!o || !o.casos) return o; o.usuario = clon(ADM);
    const c = o.casos.find((x) => x && x.id === '50007'), inf = c && ((o.informes || {})[c.id] || [])[0];
    if (c) { c.modalidad = 'Presencial'; c.visita = { estado: 'Terminada', modalidad: 'Presencial', agendadoEn: '2026-10-16T09:30', origen: 'Coordinación', inspector: 'Diana Cárdenas', inicio: '2026-10-17T09:40', llegada: '2026-10-17T09:52', fin: '2026-10-17T10:31' }; } /* visita presencial de la app del inspector */
    if (inf) { inf.plantillaVersion = 16; inf.canal = 'App del inspector'; const rs = Object.assign({}, inf.respuestas); delete rs.veh_inspector_ejecuto; /* la app no lo envió: se propone el inspector de la visita */
      inf.respuestas = Object.assign(rs, { veh_combustible: R('GASOLINA', 'Campo'), veh_uso: R('PARTICULAR', 'Campo'), veh_gad_matriculacion: R('Quito', 'Campo'), veh_ciudad_circulacion: R('Quito', 'Campo') /* UI-2: el nombre común del cantón */, veh_tipo_carroceria: R('SUV', 'Campo'), veh_clase: R('JEEP', 'Campo') }); }
    const e = o.casos.find((x) => x && x.id === '50087'), ie = e && ((o.informes || {})[e.id] || [])[0];
    if (ie) { ie.plantillaVersion = 6; ie.respuestas = Object.assign({}, ie.respuestas, { em_categoria: R('Construcción y minería', 'Campo'), em_tipo: R('Excavadora', 'Campo'), em_actividad: R('F4100 · Construcción de edificios', 'Campo'), em_uso: R('Contratista', 'Campo') }); }
    cpFijar(); o.catalogosVinculados = { escena: ESC }; return o; };
  // portalredtambien · la base trae agenda.redTambien = true (SQL 136) y acepta la publicación.
  const CC = window.SIRIUS_CX_COORD;
  if (CC && CC.cxSim && CC.cxEscenas) { CC.cxEscenas.portalredtambien = ['', 'ninguna']; const baseCC = CC.cxSim.bind(CC);
    CC.cxSim = function (escena) { if (escena !== 'portalredtambien') return baseCC(escena);
      /* Formularios vuelve a cargar datos-portal-cliente.js al montarse (objeto nuevo, redTambien false): la base de la escena trae true y se vuelve a poner en el objeto nuevo */
      const base = (PC) => { if (PC && !PC.__cat1b) { PC.agenda = Object.assign({}, PC.agenda, { redTambien: true }); try { Object.defineProperty(PC, '__cat1b', { value: true, enumerable: false }); } catch (e) { /* nada */ } } return PC; };
      let cur = base(window.SIRIUS_PORTAL_CLIENTE); try { Object.defineProperty(window, 'SIRIUS_PORTAL_CLIENTE', { configurable: true, enumerable: true, get: () => cur, set: (v) => { cur = base(v); } }); } catch (e) { /* sin propiedad: queda el de ahora */ }
      return { usuario: clon(ADM), casos: [], detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {}, inspectores: [] }; }; }
})();
