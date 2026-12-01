// SIRIUS · «Mostrar si … es uno de» en el informe y el PDF con la conexión simulada (v1.2 · provisional · etapa T-2c-2 · DEC-328 · 01/12/2026)
// v1.2 (T-2c-2): Vehículos livianos 15 es una copia completa de la vigente de la base simulada (con ext, auto, log, informes y mod) más sus cambios; Formularios la abre sin errores.
// v1.1 (T-2c-1): la escena mostrarsilista trae arriba del informe la barra «Simular el tipo del bien (solo en esta escena)» (control segmentado con A.simTiposT2c y la casilla
//   «Con valor en «Número de ejes»»); la dibuja el Back-office solo en esa escena y cambia las respuestas del informe simulado. ?ftipo y ?fejes quedan como respaldo.
// Vehículos livianos 15 (simulada) trae el campo de sistema «Tipo de vehículo inspeccionado» (veh_tipo_inspeccion, SQL 123: lo llena la base) y «Número de ejes»
// (veh_numero_ejes, obligatorio en P, V y A) con vis = { k: 'veh_tipo_inspeccion', v: ['Motocicleta', 'Camión o pesado'] } (vis.v con lista).
// Escena mostrarsilista: caso 50007 con el tipo inspeccionado «Sedán» (el campo no aparece ni es obligatorio); ?ftipo=Motocicleta (o «Camión o pesado») lo muestra y es obligatorio;
// ?fejes=2 guarda «Número de ejes» = 2 (para ver que el PDF lo imprime solo si se cumple la condición).
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const qs = () => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(''); } };
  const esc0 = () => qs().get('escena') || '', tipoQ = () => qs().get('ftipo') || 'Sedán';
  A.cxEscenas.mostrarsilista = ['50007', 'interno', 'ejecutivo'];
  A.simTiposT2c = ['Sedán', 'Motocicleta', 'Camión o pesado']; /* T-2c-1: opciones de la barra de prueba de la escena */
  // T-2c-2: la versión 15 es una copia COMPLETA de la vigente del formulario (la que trae la base simulada) más sus cambios: lo que la base simulada no manda (ext, auto, log,
  // informes, modalidades…) se completa con lo de siempre, para que Formularios abra todas sus pestañas (Mapa, Pasos de foto, Historial de cambios, Validaciones y Extracción).
  const PRIO = ['Servicio de placas', 'Matrícula', 'Decodificación del VIN', 'Reconocimiento visual'];
  const completa = (v0) => { const v = JSON.parse(JSON.stringify(v0 || {})), no = (x) => !x || typeof x !== 'object' || Array.isArray(x);
    if (no(v.ext)) v.ext = { hi: 90, lo: 60, prio: PRIO.slice() }; else { if (v.ext.hi == null) v.ext.hi = 90; if (v.ext.lo == null) v.ext.lo = 60; if (!Array.isArray(v.ext.prio)) v.ext.prio = PRIO.slice(); }
    if (no(v.auto)) v.auto = { flow: [], sel: [], vig: '', rec: '', ret: '' }; else { ['flow', 'sel'].forEach((k) => { if (!Array.isArray(v.auto[k])) v.auto[k] = []; }); ['vig', 'rec', 'ret'].forEach((k) => { if (v.auto[k] == null) v.auto[k] = ''; }); }
    ['log', 'secs', 'steps'].forEach((k) => { if (!Array.isArray(v[k])) v[k] = []; }); if (v.informes == null) v.informes = 0; if (!v.mod) v.mod = '2026-12-01'; return v; };
  const VIS = { k: 'veh_tipo_inspeccion', v: ['Motocicleta', 'Camión o pesado'] };
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (esc0() !== 'mostrarsilista' || !r || !Array.isArray(r.formularios)) return r;
    const f = r.formularios.find((x) => x && x.name === 'Vehículos livianos'), TF = window.SIRIUS_TIPOS_FORMULARIO; if (!f || !TF || !Array.isArray(f.versions) || !f.versions.length) return r;
    const v = completa(f.versions[f.versions.length - 1]), sec = (v.secs || []).find((s) => (s.fields || []).some((x) => x.key === 'veh_tipo_carroceria')) || (v.secs || [])[0]; if (!sec) return r;
    Object.assign(v, { n: 15, estado: 'Vigente', desde: '2026-12-01', vigenteDesde: '2026-12-01', by: 'Asesoría SIRIUS', motivo: 'SQL 123: tipo de vehículo inspeccionado y «Número de ejes» solo para motos y camiones', tipos: ['sedan', 'suv', 'camioneta', 'camion'], informes: 0, log: [{ what: 'Agregó el campo de sistema «Tipo de vehículo inspeccionado» y «Número de ejes» (Mostrar si … es uno de Motocicleta, Camión o pesado)', reason: 'SQL 123: tipo de vehículo inspeccionado y «Número de ejes» solo para motos y camiones', by: 'Asesoría SIRIUS', at: '2026-12-01' }] });
    const i = sec.fields.findIndex((x) => x.key === 'veh_tipo_carroceria'), cs = JSON.parse(JSON.stringify(TF.campoSistema));
    const ejes = { key: 'veh_numero_ejes', label: 'Número de ejes', type: 'Número', req: { P: true, V: true, A: true, D: false }, by: { P: 'Inspector', V: 'Inspector', A: 'Cliente', D: 'Back-office' }, locked: false, src: [], min: 1, max: 9, help: 'Ejes del vehículo, incluido el delantero.', vis: VIS };
    sec.fields.splice(i >= 0 ? i + 1 : sec.fields.length, 0, cs, ejes);
    f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v); r.vigentes[f.id] = 15; return r; };
  const R = (valor, org) => ({ valor: valor, org: org });
  if (A.cxEquipo && A.cxEquipo.documentoRegistrar) { const reg0 = A.cxEquipo.documentoRegistrar; A.cxEquipo.escenas = (A.cxEquipo.escenas || []).concat(['mostrarsilista']);
    A.cxEquipo.documentoRegistrar = function (X, d) { if (esc0() !== 'mostrarsilista') return reg0(X, d); const cod = String((d || {}).huella || '').slice(0, 8).toUpperCase(), pre = /resumen/.test(String((d || {}).documento)) ? 'RV' : 'IV';
      return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + d.caso + '-V1-' + cod, generadoEn: '2026-12-01T10:30', por: ((X && X.usuario) || {}).nombre || '', estado: 'Informe por completar', veredicto: null }); }; }
  const simX = A.cxSim;
  A.cxSim = function (escena) { if (escena !== 'mostrarsilista') return simX(escena);
    const out = simX('autoporseccion'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], inf = (out.informes[c.id] || [])[0]; if (!inf) return out;
    Object.assign(inf, { plantillaVersion: 15 }); inf.respuestas = Object.assign({}, inf.respuestas, { veh_tipo_inspeccion: R(tipoQ(), 'Base') }); if (qs().get('fejes')) inf.respuestas.veh_numero_ejes = R(qs().get('fejes'), 'Campo'); /* ?fejes=2: con un valor guardado (el PDF lo imprime solo si se cumple «Mostrar si») */
    if (!Array.isArray(c.riesgosBase) || !c.riesgosBase.length) { const so = c.solicitud || {}; c.riesgosBase = [{ id: c.id + '-V1', descripcion: [so.marca, so.modelo, so.anio].filter(Boolean).join(' ') + ' · ' + (so.placa || c.placa || ''), composicion: 'Vehículo', suma: 31500, datos: { placa: so.placa || c.placa || '', marca: so.marca || '', modelo: so.modelo || '', anio: so.anio || '' } }]; }
    out.tiposT2c = { escena, tipo: tipoQ(), opciones: A.simTiposT2c.slice() }; return out; };
})();
