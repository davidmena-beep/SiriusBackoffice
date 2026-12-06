// SIRIUS · «Mostrar si» con la condición «la grilla tiene filas» en el informe y el PDF con la conexión simulada (v1.1 · provisional · etapa FM-5b · 06/12/2026; v1.0 · etapa FM-5 · 05/12/2026)
// v1.1 (FM-5b): «Observaciones sobre Extras» es «Texto largo» (texto de varias líneas). ?fobs=2 guarda tres líneas; ?fobs=largo, 90 líneas (para ver que el PDF sigue en otra página).
// La base (SQL 148) acepta vis = { k: <clave de la grilla>, op: 'conFilas' } (sin v); la app V7f.5 y la autoinspección V26.6 ya la evalúan.
// Vehículos livianos 16 (simulada) es una copia completa de la vigente con la grilla de extras de la base (SQL 121: Lo tiene, Motivo y Foto) y el campo
// «Observaciones sobre Extras» (veh_observaciones_extras, Texto, obligatorio en P, V y A) en la sección Extras, con vis = { k: 'veh_extras', op: 'conFilas' }:
// solo se muestra y es obligatorio si la grilla de extras tiene al menos una fila que el vehículo tiene («Lo tiene» = Sí o agregada; «No lo tiene» no cuenta).
// Escenas (caso 50007 · Toyota RAV4):
//   visfilaspres  visita Presencial con un extra de la solicitud, «Aros de aleación», que el inspector marcó «Lo tiene»: el campo aparece y es obligatorio;
//                 al marcarlo «No lo tiene» desaparece y deja de contar en los pendientes.
//   visfilasauto  autoinspección con los extras declarados (Aros de aleación «Lo tengo», Neblineros «No lo tengo · Lo retiré» y Barras de techo agregado por el cliente).
//   visfilassin   visita Presencial sin extras: el campo no aparece y el informe se completa sin él.
// ?fobs=1 (en las tres) trae un valor guardado en el campo: con extras se ve y se imprime; sin extras no se muestra, no es obligatorio, no se imprime y no se borra de la base.
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const qs = () => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(''); } };
  const esc0 = () => qs().get('escena') || '', ESCS = ['visfilaspres', 'visfilasauto', 'visfilassin'], esta = () => ESCS.indexOf(esc0()) >= 0;
  ESCS.forEach((e) => { A.cxEscenas[e] = ['50007', 'interno', 'ejecutivo']; });
  const clon = (x) => JSON.parse(JSON.stringify(x));
  const VIS = { k: 'veh_extras', op: 'conFilas' };
  const CAMPO = { key: 'veh_observaciones_extras', label: 'Observaciones sobre Extras', type: 'Texto largo', req: { P: true, V: true, A: true, D: false }, by: { P: 'Inspector', V: 'Inspector', A: 'Cliente', D: 'Back-office' },
    locked: false, src: [], opts: [], help: 'Estado y detalle de los extras que tiene el vehículo.', fmt: 'Ninguno', vis: VIS, cols: [], rows: [], formula: '' };
  // La versión 16 es una copia COMPLETA de la vigente (como la v15 de T-2c-2) para que Formularios abra todas sus pestañas.
  const PRIO = ['Servicio de placas', 'Matrícula', 'Decodificación del VIN', 'Reconocimiento visual'];
  const completa = (v0) => { const v = clon(v0 || {}), no = (x) => !x || typeof x !== 'object' || Array.isArray(x);
    if (no(v.ext)) v.ext = { hi: 90, lo: 60, prio: PRIO.slice() }; else { if (v.ext.hi == null) v.ext.hi = 90; if (v.ext.lo == null) v.ext.lo = 60; if (!Array.isArray(v.ext.prio)) v.ext.prio = PRIO.slice(); }
    if (no(v.auto)) v.auto = { flow: [], sel: [], vig: '', rec: '', ret: '' }; else { ['flow', 'sel'].forEach((k) => { if (!Array.isArray(v.auto[k])) v.auto[k] = []; }); ['vig', 'rec', 'ret'].forEach((k) => { if (v.auto[k] == null) v.auto[k] = ''; }); }
    ['log', 'secs', 'steps'].forEach((k) => { if (!Array.isArray(v[k])) v[k] = []; }); if (v.informes == null) v.informes = 0; if (!v.mod) v.mod = '2026-12-05'; return v; };
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (!esta() || !r || !Array.isArray(r.formularios)) return r;
    const f = r.formularios.find((x) => x && x.name === 'Vehículos livianos'), SG = window.SiriusGrilla, d = SG && SG.DEF_SOLICITUD && SG.DEF_SOLICITUD.veh_extras; if (!f || !d || !Array.isArray(f.versions) || !f.versions.length) return r;
    const v = completa(f.versions[f.versions.length - 1]); let sec = null;
    (v.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (x.key === 'veh_extras') { Object.assign(x, { cols: d.colsT.map((c) => c.l), colsT: clon(d.colsT), filas: clon(d.filas), rows: [] }); sec = s; } if (x.key === 'veh_valor_sugerido_extras') x.formula = 'SUMA({veh_extras}.valor_total)'; }));
    if (!sec) return r; sec.fields = sec.fields.filter((x) => x.key !== CAMPO.key); const i = sec.fields.findIndex((x) => x.key === 'veh_extras'); sec.fields.splice(i + 1, 0, clon(CAMPO));
    Object.assign(v, { n: 16, estado: 'Vigente', desde: '2026-12-05', vigenteDesde: '2026-12-05', by: 'Asesoría SIRIUS', motivo: 'SQL 148: «Observaciones sobre Extras» solo si la grilla de extras tiene filas', informes: 0,
      log: [{ what: 'Agregó «Observaciones sobre Extras» en Extras (Mostrar si Extras tiene al menos una fila)', reason: 'SQL 148: campos que dependen de una grilla', by: 'Asesoría SIRIUS', at: '2026-12-05' }] });
    f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v); r.vigentes[f.id] = 16; return r; };
  if (A.cxEquipo && A.cxEquipo.documentoRegistrar) { const reg0 = A.cxEquipo.documentoRegistrar; A.cxEquipo.escenas = (A.cxEquipo.escenas || []).concat(ESCS);
    A.cxEquipo.documentoRegistrar = function (X, d) { if (!esta()) return reg0(X, d); const cod = String((d || {}).huella || '').slice(0, 8).toUpperCase(), pre = /resumen/.test(String((d || {}).documento)) ? 'RV' : 'IV';
      return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + d.caso + '-V1-' + cod, generadoEn: '2026-12-05T15:30:00Z', por: ((X && X.usuario) || {}).nombre || '', estado: 'Informe por completar', veredicto: null }); }; }
  const R = (valor, org) => ({ valor: valor, org: org });
  // Una fila de extras como la deja la base (SQL 121): la clave de cada columna, su forma simple y los nombres de antes.
  const fila = (o) => { const r = { origen: o.origen }; const put = (k, v) => { if (v == null || v === '') return; r['veh_' + k] = v; r[k] = v; };
    put('extra', o.nombre); put('marca', o.marca); put('cantidad', o.cantidad); put('valor_unitario', o.vu); put('lo_tiene', o.tiene); put('motivo', o.motivo);
    const tot = o.tiene === 'No' ? 0 : Math.round((o.cantidad || 1) * (o.vu || 0) * 100) / 100; r.veh_valor_total = tot; r.valor_total = tot; r.descripcion = o.nombre; r.valor = tot; return r; };
  const presencial = (o) => { const c0 = o.casos[0], L = (o.evidencias || {})[c0.id] || [], i0 = ((o.informes || {})[c0.id] || [])[0];
    c0.modalidad = 'Presencial'; c0.visita = Object.assign({}, c0.visita, { modalidad: 'Presencial', origen: 'Coordinación', inspector: 'Diana Cárdenas' }); L.forEach((e) => { e.canal = 'App del inspector'; e.dispositivo = 'Celular del inspector · App V7f.5'; });
    if (i0) { i0.canal = 'App del inspector'; i0.plantillaClave = 'Vehículos livianos · Presencial'; if (i0.plantilla) i0.plantilla = 'Vehículos livianos · Presencial'; i0.respuestas = Object.assign({}, i0.respuestas, { veh_modalidad_realizada: R('Presencial', 'visita'), veh_inspector_ejecuto: R('Diana Cárdenas', 'app') }); } return o; };
  const solicitud = (c, filas) => { const so = c.solicitud || {}; if (!Array.isArray(c.riesgosBase) || !c.riesgosBase.length) c.riesgosBase = [{ id: c.id + '-V1', descripcion: [so.marca, so.modelo, so.anio].filter(Boolean).join(' ') + ' · ' + (so.placa || c.placa || ''), composicion: 'Vehículo', suma: 31500, datos: { placa: so.placa || c.placa || '', marca: so.marca || '', modelo: so.modelo || '', anio: so.anio || '' } }];
    const rb = c.riesgosBase[0], g = filas.map((x) => { const s = {}; Object.keys(x).forEach((k) => { if (/^veh_/.test(k) && !/lo_tiene|motivo|foto/.test(k)) s[k] = x[k]; }); return s; });
    rb.datos = Object.assign({}, rb.datos, { grillas: g.length ? { veh_extras: { formulario: 'Vehículos livianos', version: 16, filas: g } } : {}, extras: filas.map((x) => x.veh_extra), valorExtras: filas.reduce((a, x) => a + (x.veh_valor_total || 0), 0) });
    if (!g.length) { delete rb.datos.grillas; rb.datos.extras = []; rb.datos.valorExtras = 0; } };
  const simX = A.cxSim;
  A.cxSim = function (escena) { if (ESCS.indexOf(escena) < 0) return simX(escena);
    if (escena === 'visfilasauto') { const out = A.cxSim('cxinfextras'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], inf = (out.informes[c.id] || [])[0];
      if (inf) { inf.plantillaVersion = 16; if (qs().get('fobs')) inf.respuestas = Object.assign({}, inf.respuestas, { veh_observaciones_extras: R('Barras de techo Thule nuevas; aros en buen estado', 'Cliente') }); } ((c.riesgosBase || [])[0] || { datos: {} }).datos.grillas && (c.riesgosBase[0].datos.grillas.veh_extras.version = 16); out.visFilas = { escena }; return out; }
    const out = simX('autoporseccion'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], inf = (out.informes[c.id] || [])[0]; if (!inf) return out;
    presencial(out); inf.plantillaVersion = 16;
    const F = escena === 'visfilaspres' ? [fila({ nombre: 'Aros de aleación', marca: 'Enkei', cantidad: 4, vu: 250, tiene: 'Sí', origen: 'Solicitud' })] : [];
    inf.respuestas = Object.assign({}, inf.respuestas, { veh_extras: R(F, 'Campo') }); solicitud(c, F);
    const fo = qs().get('fobs'), TRES = 'Aros Enkei en buen estado, sin golpes.\nLos cuatro con tapa central original.\nEl cliente conserva la factura de compra.', LARGO = Array.from({ length: 90 }, (_, i) => 'Línea ' + (i + 1) + ' de la observación: detalle del extra revisado en la inspección.').join('\n');
    if (fo) inf.respuestas.veh_observaciones_extras = R(escena === 'visfilassin' ? 'Texto guardado antes de quitar los extras' : fo === '2' ? TRES : fo === 'largo' ? LARGO : 'Aros Enkei en buen estado, sin golpes', 'Campo'); /* ?fobs=1: valor guardado (sin extras, con la condición falsa) */
    out.visFilas = { escena }; return out; };
})();
