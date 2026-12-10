// SIRIUS · Visitas devueltas por el inspector con la conexión simulada (v1.0 · provisional · etapa N-b · SQL 172 · app V7g · 09/12/2026)
// La app del inspector devuelve una visita de dos formas (SIRIUS_APP_INSPECTOR.devolucion): «No llegaré» (antes de la cita, con un motivo de motivosNoLlegare) y
// «El cliente no se presentó» (en el lugar, tras esperar minutosEspera, con llamadasMinimas llamadas, la nota y la foto del lugar). La base cierra la visita
// (Cancelada o Cerrada sin inspección), guarda visitasBase[].devolucion y deja el caso en Coordinación.
//   devolucion { tipo: 'noAsistire', motivo, detalle, en, por } | { tipo: 'clienteAusente', llegada, esperaMin, llamadas [{ hora, resultado }], nota, foto { evidencia, ruta }, lat, lng, en, por }
// Escenas (reloj 09/12/2026 16:10): parahoydevueltas (Inicio de Andrea Salazar, Coordinador: 50077 «Inspector no asistirá: Vehículo o transporte» → Reasignar y 50076
// «Cliente no se presentó» → Reagendar) y coorddevuelta (Coordinación de 50076 con el aviso y «Ver foto del lugar»).
// CX.firmar(rutas) → { ruta: url }: aquí devuelve una imagen de ejemplo (SVG); con la conexión firma la ruta en el almacenamiento.
// Los datos son de demostración, no los de la base real.
(function () {
  const W = window, CC = W.SIRIUS_CX_COORD, V = W.SIRIUS_VIRTUAL; if (!CC || !CC.cxSim || !CC.cxFases) return;
  const D = '2026-12-09', T = (hm) => D + 'T' + hm, AS = 'Andrea Salazar', DC = 'Diana Cárdenas', ME = 'Mauricio Endara';
  const ESC = ['parahoydevueltas', 'coorddevuelta'], RELOJ = T('16:10');
  ESC.forEach((k) => { CC.cxEscenas[k] = ['50076', 'ninguna']; if (V) { V.relojes = V.relojes || {}; V.relojes[k] = RELOJ; } });
  const lugar = (dir, punto, zona) => ({ provincia: '17', ciudad: '1701', direccion: dir, referencia: '', punto, zona, estadoZona: 'Calculada', lejos: false, origen: 'Búsqueda' });
  const caso = (id, aseg, placa, auto, L, cel) => ({ id, orden: 'EMI-2026-1' + id, origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Andes Brokers', asegurado: aseg, ident: '17' + id + '0001', placa, bien: auto + ' · ' + placa,
    fecha: '2026-12-08', registrado: '2026-12-08T09:10', sucursal: 'Quito', backoffice: 'Daniela Ruiz', estado: 'En coordinación', responsable: AS, comercial: 'Santiago Ortiz', flujoVersion: 2,
    riesgos: [{ id: id + '-V1', label: placa, detalle: auto, nowrap: true, cobertura: 'Todo riesgo', estado: 'En coordinación' }], solicitud: { formularios: ['Vehículos livianos'] }, formularios: ['Vehículos livianos'],
    contacto: { nombre: aseg, cel, correo: '' }, consentimiento: { whatsapp: true, sms: true, correo: false }, dir: (L[0] && L[0].direccion) || '', visitasBase: L });
  const vis = (id, est, hIni, hFin, ins, dir, punto, zona, dev) => ({ id: 'd0e1f2a3-0000-4000-8000-' + id + '00001', n: 1, modalidad: 'Presencial', estado: est, inicio: T(hIni), fin: T(hFin), agendadoEn: '2026-12-08T11:00', origen: 'Coordinador', inspector: ins,
    riesgos: [id + '-V1'], direccion: dir, lugar: lugar(dir, punto, zona), enlace: null, enlaces: [], devolucion: dev });
  // La foto del lugar de ejemplo: el portón cerrado de la dirección, dibujado (no hay fotos reales en el prototipo).
  const FOTO = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><rect width="640" height="400" fill="#BFD7EA"/><rect y="290" width="640" height="110" fill="#9AA5AE"/>'
    + '<rect x="60" y="110" width="520" height="180" fill="#E8E1D4"/><rect x="200" y="150" width="240" height="140" fill="#5B6770"/>' + Array.from({ length: 11 }, (_, i) => '<rect x="' + (208 + i * 21.5) + '" y="150" width="6" height="140" fill="#3E474E"/>').join('')
    + '<rect x="90" y="150" width="70" height="60" fill="#8FB3CC"/><rect x="480" y="150" width="70" height="60" fill="#8FB3CC"/><text x="320" y="135" font-family="Arial" font-size="18" text-anchor="middle" fill="#3E474E">N36-152</text>'
    + '<rect x="12" y="360" width="300" height="28" rx="4" fill="rgba(0,0,0,.55)"/><text x="22" y="379" font-family="Arial" font-size="14" fill="#FFFFFF">09/12/2026 15:16 · -0.1765, -78.4845</text></svg>');
  const RUTA = 'devoluciones/50076/V1/lugar.jpg';
  CC.firmar = function (X, rutas) { const m = {}; (Array.isArray(rutas) ? rutas : [rutas]).forEach((r) => { if (r) m[r] = FOTO; }); return new Promise((ok) => setTimeout(() => ok(m), 250)); };
  function datos(escena) {
    const AUS = { tipo: 'clienteAusente', llegada: T('15:02'), esperaMin: 15, llamadas: [{ hora: T('15:05'), resultado: 'No contesta' }, { hora: T('15:12'), resultado: 'No contesta' }], nota: 'Portón cerrado',
      foto: { evidencia: 'ev-50076-v1-lugar', ruta: RUTA }, lat: -0.1765, lng: -78.4845, en: T('15:17'), por: DC };
    const NOL = { tipo: 'noAsistire', motivo: 'Vehículo o transporte', detalle: 'Se dañó el vehículo de la agencia camino a la visita.', en: T('15:40'), por: ME };
    const casos = [caso('50076', 'Gabriela Torres Mena', 'PDC7612', 'Nissan, Kicks, 2023', [vis('50076', 'Cerrada sin inspección', '15:00', '15:45', DC, 'Av. Amazonas N36-152 y Naciones Unidas, Quito', [-0.1765, -78.4845], { id: 'z1701-1', nombre: 'Norte' }, AUS)], '0991122334'),
      caso('50077', 'Comercial Andina S.A.', 'PDC7701', 'Toyota, Fortuner, 2022', [vis('50077', 'Cancelada', '17:00', '17:45', ME, 'Av. 6 de Diciembre N24-253 y Wilson, Quito', [-0.2031, -78.4892], { id: 'z1701-2', nombre: 'Centro' }, NOL)], '0987766554')];
    const ag = (id, ins, hIni) => ({ hora: '2026-12-08T11:00', accion: 'Visita agendada', detalle: 'V1 · Presencial · 09/12 ' + hIni + ' · ' + ins, actor: AS, rol: 'Coordinador de inspecciones' });
    const sol = { hora: '2026-12-08T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' };
    const eventos = {
      '50076': [{ hora: T('15:17'), accion: 'El cliente no se presentó', detalle: 'V1 · llegó 15:02 · esperó 15 min · 2 llamadas sin respuesta · «Portón cerrado» · con foto del lugar', actor: DC, rol: 'Inspector' },
        { hora: T('15:17'), accion: 'Visita devuelta a Coordinación', detalle: 'V1 · Cerrada sin inspección · el caso vuelve a Coordinación para reagendar', actor: 'Sistema', rol: 'Sistema' }, ag('50076', DC, '15:00'), sol],
      '50077': [{ hora: T('15:40'), accion: 'Visita devuelta por el inspector', detalle: 'V1 · No llegaré · Vehículo o transporte · «Se dañó el vehículo de la agencia camino a la visita.»', actor: ME, rol: 'Inspector' },
        { hora: T('15:40'), accion: 'Visita devuelta a Coordinación', detalle: 'V1 · Cancelada · el caso vuelve a Coordinación para asignar otro inspector', actor: 'Sistema', rol: 'Sistema' }, ag('50077', ME, '17:00'), sol] };
    const usuario = { nombre: AS, email: 'andrea.salazar@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones'] };
    const X = { usuario, casos, detalles: {}, eventos, evidencias: {}, controles: {}, informes: {}, calificaciones: {}, inspectores: JSON.parse(JSON.stringify(CC.cxFases.inspectores)), notificaciones: [], devolucionEscena: { escena, reloj: RELOJ } };
    casos.forEach((c) => { X.evidencias[c.id] = []; X.controles[c.id] = []; X.informes[c.id] = []; X.calificaciones[c.id] = []; });
    if (W.SiriusCoordEstado) casos.forEach((c) => W.SiriusCoordEstado.aplicarBase(c, AS));
    return X; }
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return ESC.indexOf(escena) >= 0 ? datos(escena) : baseCC(escena); };
  CC.cxDevoluciones = { escenas: ESC.slice(), reloj: RELOJ };
})();
