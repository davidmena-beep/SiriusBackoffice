// SIRIUS · Lo que revisó la IA, con o sin controles (v1.0 · provisional · etapa CT-3 · 10/12/2026)
// Base simulada de controles_revisados (SQL 176) para SiriusControlesRevisados (sirius-controles-revisados.js) sin la conexión real:
//   SIRIUS_CX_REVISADOS.rpc('controles_revisados', { p_caso }) → { data: [{ riesgo, descripcion, placa, ok, controles, sinDato, revisiones: [{ regla, estado, texto, control? }] }] }.
// Escenas (parten del caso 50068 de autoinspección de datos-cx-lectura.js, con la placa PDC9853 como el caso real 60002 del 10/12):
//   ctrevisadosok      la IA leyó todo y coincide con la solicitud: sin controles; 7 reglas ok y 2 sin dato (VIN declarado y VIN de la foto).
//   ctrevisadoscontrol el mismo caso con el control «Lectura: matrícula caducada»: la regla «Matrícula vigente» en control, enlazada a ese control.
//   informeorigen      el campo Placa leído de la foto «Placa del frente» (la lectura guarda el id de la evidencia, como la base real).
// Sin escena de la conexión simulada, responde para el caso 30004 de los datos de ejemplo (sus controles de siempre) y, con ?cxok=0, falla (la pieza no muestra nada).
// Los datos son de demostración, no los de la base real.
(function () {
  const W = window, esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } }, falla = () => { try { return new URLSearchParams(location.search).get('cxok') === '0'; } catch (e) { return false; } };
  const ok = (regla, texto) => ({ regla, estado: 'ok', texto }), sd = (regla, texto) => ({ regla, estado: 'sin_dato', texto }), ct = (regla, texto, control) => ({ regla, estado: 'control', texto, control });
  const PLACA = 'PDC9853', ID = '50068', RID = '50068-V1';
  const rev60002 = (conControl) => [ok('Placa', PLACA + ' en la solicitud y en 3 fotos'), ok('Marca', 'KIA en la solicitud y en la matrícula'), ok('Año', '2018 en la solicitud y en la matrícula'),
    sd('VIN declarado', 'La solicitud no declara VIN; la matrícula dice 8LAHD52H3K0395733'), sd('VIN de la foto', 'No se leyó el VIN de la foto del chasis: el grabado no se distingue en la foto'),
    conControl ? ct('Matrícula vigente', 'La matrícula caducó el 22/11/2025', 'ctl-rv-mat') : ok('Matrícula vigente', 'Vigente hasta el 22/11/2026'), ok('Licencia vigente', 'Vigente hasta el 14/03/2029'),
    ok('Propietario', 'ANDRES PAREDES LEMA en la matrícula y en la solicitud'), ok('Ubicación de las fotos', 'Las 22 fotos se tomaron a menos de 150 m entre sí')];
  const veh = (riesgo, descripcion, placa, L) => ({ riesgo, descripcion, placa, ok: L.filter((r) => r.estado === 'ok').length, controles: L.filter((r) => r.estado === 'control').length, sinDato: L.filter((r) => r.estado === 'sin_dato').length, revisiones: L });
  // 30004 (datos de ejemplo, sin la conexión): las reglas con sus controles de siempre (placa, año, foto del VIN y foto lejos de la dirección).
  const rev30004 = [ct('Placa', 'La placa leída en la foto no coincide con la de la solicitud', 'placa'), ok('Marca', 'La marca de la solicitud coincide con la de la matrícula'), ct('Año', 'El año del informe es distinto al de la solicitud', 'anio'),
    ok('VIN declarado', 'El VIN de la solicitud coincide con el de la matrícula'), ct('VIN de la foto', 'La foto del VIN tiene poca luz: no se pudo comparar', 'vin'), ok('Matrícula vigente', 'Vigente según la matrícula'),
    sd('Licencia vigente', 'El caso no tiene foto de la licencia'), ok('Propietario', 'El propietario de la matrícula es el asegurado'), ct('Ubicación de las fotos', 'Una foto se tomó lejos de la dirección de la visita', 'lejos')];
  const POR = { ctrevisadosok: () => [veh(RID, 'Kia Sportage GT 2018 · ' + PLACA, PLACA, rev60002(false))], ctrevisadoscontrol: () => [veh(RID, 'Kia Sportage GT 2018 · ' + PLACA, PLACA, rev60002(true))], informeorigen: () => [veh(RID, 'Kia Sportage GT 2018 · ' + PLACA, PLACA, rev60002(false))] };
  W.SIRIUS_CX_REVISADOS = { escenas: Object.keys(POR),
    rpc(n, p) { const caso = String((p || {}).p_caso || ''), e = esc0(); if (n !== 'controles_revisados') return Promise.resolve({ data: null, error: { message: 'La base simulada no tiene ' + n } });
      if (falla()) return Promise.resolve({ data: null, error: { message: 'controles_revisados no respondió (prueba de la escena)' } });
      const L = POR[e] && caso === ID ? POR[e]() : caso === '30004' ? [veh('30004-V1', 'Vehículo del caso 30004', '', rev30004)] : [];
      return new Promise((res) => setTimeout(() => res({ data: L, error: null }), 150)); } };
  // La conexión simulada de las escenas (como datos-cx-controleslista.js): parte de leccaso (50068) con la placa del caso real.
  const CC = W.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.leccaso) return;
  Object.keys(POR).forEach((k) => { CC.cxEscenas[k] = [ID, 'ninguna']; });
  const MAT = 'documentos_matricula_frontal', GPS = { lat: -0.18065, lng: -78.46783, prec: 6 };
  const aplicar = (X0, esc) => { const X = JSON.parse(JSON.stringify(X0).split('GRZ3276').join(PLACA)); X.controles = X.controles || {}; X.evidencias = X.evidencias || {};
    X.controles[ID] = esc === 'ctrevisadoscontrol' ? [{ id: 'ctl-rv-mat', tipo: 'Lectura: matrícula caducada', severidad: 'Media', detalle: { paso: MAT, leida: '2025-11-22', revisar: 'La matrícula venció antes de la fecha de la inspección: pide la matrícula vigente.', fuente: 'Lectura automática' }, estado: 'Pendiente', comentario: '', hora: '2026-12-10T08:14' }] : [];
    // La lectura guarda el id de la evidencia (como la base real); la evidencia trae su paso y el nombre del paso.
    const ev = (id, paso, nombre, hora) => ({ id, riesgo: RID, paso, pasoNombre: nombre, url: '', fecha: hora, hora, gps: GPS, canal: 'Autoinspección', tipoArchivo: 'foto', estado: 'Confirmada' });
    const EVP = 'ffeab779-4ec4-4d2b-9a51-0c3f7e9d2a10', EVM = '8c1d2e3f-7a6b-4c5d-9e8f-1a2b3c4d5e6f';
    X.evidencias[ID] = [ev(EVP, 'exteriores_placa_frontal', 'Placa del frente', '2026-12-10T08:02'), ev(EVM, MAT, 'Matrícula frontal', '2026-12-10T08:09')];
    (X.informes && X.informes[ID] || []).forEach((inf) => { const L = inf && inf.respuestas && inf.respuestas.__lecturas; if (!L) return; Object.keys(L).forEach((k) => { if (L[k].evidencia === MAT) L[k].evidencia = EVM; });
      if (L.veh_placa) Object.assign(L.veh_placa, { evidencia: EVP, conf: 1 }); });
    X.controlesRevisados = { escena: esc }; return X; };
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return POR[escena] ? aplicar(baseCC('leccaso'), escena) : baseCC(escena); };
})();
