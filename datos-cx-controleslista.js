// SIRIUS · Controles del caso en una sola lista (v1.0 · provisional · etapa CT-1 · 02/12/2026)
// Base simulada solo para la escena controleslista: parte del caso 50068 (GRZ3276, autoinspección) de datos-cx-lectura.js y le agrega 3 controles:
//   el VIN de la foto no coincide con la matrícula (con foto del chasis) · licencia de conducir vencida (con foto de la licencia) · placa con otro caso abierto (sin foto, ya revisado).
// Los datos son de demostración, no los de la base real. La lista los muestra con SiriusCxControles → SiriusControlesLista (sirius-controles-lista.js).
// WS-2: la primera vez que se guarda la decisión de la licencia, la base simulada no responde (para ver «No se guardó: reintentar»); al reintentar se guarda.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.leccaso) return;
  const ESC = { controleslista: '50068', modocompletarvex: '50068', etapasinforme: '50068' }; /* WS-4: modocompletarvex abre el mismo caso en el paso Informe, sección «Verificaciones externas» (sección larga) para ver la cabecera fija y los paneles */
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = [ESC[k], 'ninguna']; });
  const VIN = 'identificacion_chasis_en_relieve', LIC = 'documentos_licencia_frontal', GPS = { lat: -0.18065, lng: -78.46783, prec: 6 };
  const aplicar = (X, esc) => {
    const id = '50068';
    X.evidencias[id] = [
      { id: '50068-ev-vin', riesgo: '50068-V1', paso: VIN, pasoNombre: 'Chasis/VIN grabado', url: '', fecha: '2026-12-02T07:31', hora: '2026-12-02T07:31', gps: GPS, canal: 'Autoinspección', tipoArchivo: 'foto', estado: 'Confirmada' },
      { id: '50068-ev-lic', riesgo: '50068-V1', paso: LIC, pasoNombre: 'Licencia de conducir (frente)', url: '', fecha: '2026-12-02T07:35', hora: '2026-12-02T07:35', gps: GPS, canal: 'Autoinspección', tipoArchivo: 'foto', estado: 'Confirmada' }];
    X.controles[id] = [
      { id: 'ctl-cl-placa', tipo: 'Placa con otro caso abierto', severidad: 'Media', detalle: { casos: 'GRZ3276 ya está en los casos 50070, 50086, 50090 y 50093' }, estado: 'Conforme', revisadoPor: 'David Alejandro Mena', comentario: '', hora: '2026-12-02T07:42' },
      { id: 'ctl-cl-vin', tipo: 'Lectura: el VIN de la foto no coincide con la matrícula', severidad: 'Media', detalle: { paso: VIN, leido: '5XYZK4A8R5G54600', matricula: '3FADP0L36AR386160', revisar: 'La lectura del grabado puede fallar: compara la foto con la matrícula.', fuente: 'Lectura automática' }, estado: 'Pendiente', comentario: '', hora: '2026-12-02T07:32' },
      { id: 'ctl-cl-lic', tipo: 'Lectura: licencia de conducir vencida', severidad: 'Media', detalle: { paso: LIC, leida: '2020-12-27', revisar: 'La licencia venció antes de la fecha de la inspección.', fuente: 'Lectura automática' }, estado: 'Pendiente', comentario: '', hora: '2026-12-02T07:36' }];
    if (esc === 'etapasinforme') { /* ST-1: el caso llega con flujo_version = 1 (como en la base real) y, con ?festado=…, con otro estado (p. ej. «Prueba sin etapa») para ver la línea de etapas */
      const c0 = (X.casos || []).find((x) => String(x.id) === id); if (c0) { c0.flujoVersion = 1; try { const fe = new URLSearchParams(location.search).get('festado'); if (fe) c0.estado = fe; } catch (er) { /* sin URL */ } } }
    X.controlesLista = { escena: esc || 'controleslista' }; return X; };
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return ESC[escena] ? aplicar(baseCC('leccaso'), escena) : baseCC(escena); };
  const baseAp = CC.aplicar; let fallo = false;
  CC.aplicar = function (X, tipo, d) { if (tipo === 'revisarControl' && X && X.controlesLista && X.controlesLista.escena === 'controleslista' && String((d || {}).id) === 'ctl-cl-lic' && !fallo) { fallo = true; return { ok: false, mensaje: 'La base no respondió (prueba de la escena).' }; }
    return baseAp ? baseAp.apply(this, arguments) : null; };
  CC.cxControlesLista = { escenas: Object.keys(ESC) };
})();
