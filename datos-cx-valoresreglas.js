// SIRIUS · Escena «valoresreglas» con la conexión simulada (v1.0 · provisional · etapa VR-1 · DEC-324 · 06/12/2026).
// Cada regla que compara un monto elige qué compara: «Solo casco» ('casco') o «Casco más extras» ('cascoExtras'; en Equipo, «Solo el equipo» o «Equipo más
// implementos»). La suma de cada bien va sin adicionales (riesgosBase[i].suma) y los adicionales en riesgosBase[i].datos.valorExtras / valorImplementos (SQL 121).
// Vistas (?fvista=): coordinar (por defecto · caso 50012 de un vehículo, PRB1212, casco 29.500 + extras 650; plantilla con «Suma asegurada máxima» 30.000; la arma
//   datos-cx-fases.js) · formularios, niveles y completado (las mismas pantallas de Administración con esa base) · completar (caso 50009 en «Informe por completar» a
//   cargo del Control de calidad de Eurosurvey, casco 39.500 + extras 1.000; Eurosurvey tiene tope USD 40.000) · equipo (caso 50081, equipo 149.000 + implementos 2.000).
// ?fvr=casco arranca con todas las reglas en «Solo casco»; el botón de la escena las alterna (SIRIUS Back-office › vrAplicar).
(function () {
  const CC = window.SIRIUS_CX_COORD, A = window.SIRIUS_CX_AUTO; if (!CC || !A || !A.cxSim) return;
  const qp = (k) => { try { return new URLSearchParams(location.search).get(k) || ''; } catch (e) { return ''; } };
  const ESC = 'valoresreglas', vista = () => qp('fvista') || 'coordinar', AUTO = { completar: 'facultadtope', equipo: 'aseequipolimite' };
  // La vista completar o equipo usa la base del informe (SIRIUS_CX_AUTO); las demás, la de Coordinación (datos-cx-fases.js).
  if (qp('escena') === ESC && AUTO[vista()] && A.cxEscenas[AUTO[vista()]]) { if (CC.cxEscenas) delete CC.cxEscenas[ESC]; A.cxEscenas[ESC] = A.cxEscenas[AUTO[vista()]].slice(); }
  const R = (valor, org) => ({ valor: String(valor), org: org || 'solicitud' });
  const base = A.cxSim.bind(A);
  A.cxSim = function (escena) { if (escena !== ESC) return base(escena); const v = AUTO[vista()]; if (!v) return null;
    const X = base(v); if (!X || !X.casos || !X.casos[0]) return X; const c = X.casos[0], rb = (c.riesgosBase || [])[0], inf = ((X.informes || {})[c.id] || [])[0];
    if (vista() === 'completar' && rb) { /* casco 39.500 + extras 1.000 = 40.500: con «Casco más extras» supera el tope de Eurosurvey (40.000); con «Solo casco», no */
      rb.suma = 39500; rb.datos = Object.assign({}, rb.datos, { extras: ['Maletas laterales de aluminio', 'Protector de motor'], valorExtras: 1000 });
      if (inf) Object.assign(inf.respuestas || (inf.respuestas = {}), { veh_valor_asegurado_casco: R(39500), veh_valor_asegurado_extras: R(1000) }); }
    if (vista() === 'equipo' && rb) { /* equipo 149.000 + implementos 2.000 = 151.000: con «Equipo más implementos» supera el límite de determinación (150.000) */
      rb.suma = 149000; rb.datos = Object.assign({}, rb.datos, { implementos: [{ descripcion: 'Martillo hidráulico', marca: 'Stanley', modelo: 'MBX11', serie: 'MBX11872', cantidad: 1, valor_unitario: 2000, valor: 2000 }], valorImplementos: 2000 });
      if (inf) Object.assign(inf.respuestas || (inf.respuestas = {}), { em_suma_asegurada: R(149000), em_vrn: R(160000, 'Campo') }); }
    X.valoresReglas = { vista: vista() }; return X; };
  // completarInforme en la vista completar, como completar_informe_caso en la base (SQL 158): la decisión guarda facultad { fac, dentro, agencia, tope, suma, sumaValor };
  // dentro de la facultad (tipo y suma comparada hasta el tope), el vehículo queda «Inspeccionado» con su veredicto; si no, «Pendiente calificación».
  const baseAp = A.aplicar;
  A.aplicar = function (X, tipo, d) { if (!X || !X.valoresReglas || X.valoresReglas.vista !== 'completar' || tipo !== 'completarInforme') return baseAp ? baseAp(X, tipo, d) : null;
    const c = (X.casos || []).find((k) => String(k.id) === String((d || {}).caso)); if (!c) return { ok: false, mensaje: 'El caso no existe en la base' }; const inf = ((X.informes || {})[c.id] || [])[0], rb = (c.riesgosBase || [])[0] || {}, r = (c.riesgos || [])[0];
    if (!inf) return { ok: false, mensaje: 'El caso no tiene informe todavía' }; const U = X.usuario || {}, H = '2026-11-17T15:40', SU = window.SiriusUsuarios, VR = window.SiriusValorRegla;
    inf.respuestas = Object.assign(inf.respuestas || {}, d.respuestas || {});
    if (d.decision === 'devolver') { inf.estado = 'Devuelto'; inf.decision = { tipo: 'devolver', motivo: d.motivo || '', por: U.nombre, hora: H }; return { ok: true, local: false, mensaje: 'Informe devuelto' }; }
    const Fv = (SU && SU.facVeh && SU.facVeh()) || {}, hoy = '2026-10-18', exc = (Fv.exc || []).find((e) => e.level === 'agencia' && /eurosurvey/i.test(e.name) && e.desde <= hoy && (!e.hasta || e.hasta >= hoy)), tp = SU && SU.topeDe ? SU.topeDe([exc], Fv) : { tope: null, valor: 'cascoExtras' };
    const fac = exc ? exc.fac : (Fv.fac || 'Sin facultad'), cr = String(d.criterio || ''), ver = /^(Asegurable|No asegurable)$/.test(cr) ? cr : '', suma = VR ? VR.valor(rb.suma, rb.datos, tp.valor) : rb.suma;
    const permite = ver === 'Asegurable' ? /Asegurable/.test(fac) && fac !== 'Sin facultad' : ver === 'No asegurable' ? /No asegurable/.test(fac) : false, dentro = permite && (tp.tope == null || suma == null || suma <= tp.tope);
    Object.assign(inf, { estado: 'Completo', completadoPor: U.nombre, completadoEn: H, decision: { tipo: d.decision || 'determinar', criterio: cr, motivo: d.motivo || '', por: U.nombre, rol: U.rol, hora: H, facultad: { fac, dentro, agencia: 'Eurosurvey', tope: tp.tope, suma, sumaValor: tp.valor || 'cascoExtras' } } });
    if (r) { if (dentro) { r.estado = 'Inspeccionado'; r.aseg = ver; (X.calificaciones[c.id] = X.calificaciones[c.id] || []).push({ riesgo: r.id, nivel: 0, veredicto: ver, cobertura: ver === 'Asegurable' ? 'Todo riesgo' : '', observacion: d.motivo || '', resultado: 'Inspeccionado', por: U.nombre, rol: U.rol, hora: H }); } else r.estado = 'Pendiente calificación'; }
    c.estado = dentro ? 'Inspeccionado' : 'Pendiente calificación';
    (X.eventos[c.id] = X.eventos[c.id] || []).unshift({ hora: H, accion: 'Informe completado', detalle: (ver || d.decision) + ' · ' + (dentro ? 'dentro de la facultad' : 'fuera de la facultad') + ' · suma comparada ' + suma + ' (' + (tp.valor === 'casco' ? 'solo casco' : 'casco más extras') + ')', actor: U.nombre, rol: U.rol });
    return { ok: true, local: false, mensaje: 'Informe completado · ' + (dentro ? 'Inspeccionado' : 'pasa a calificación') }; };
  CC.cxValoresReglas = { escena: ESC, vistas: ['coordinar', 'formularios', 'niveles', 'completado', 'completar', 'equipo'], auto: AUTO };
})();
