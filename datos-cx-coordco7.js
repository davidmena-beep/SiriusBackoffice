// SIRIUS · Coordinar visita › Inspector y horario a tamaño real (v1.0 · provisional · etapa CO-7 · 11/12/2026). Conexión simulada sobre coordvirtual (datos-cx-fases.js):
// el caso 60023 (DAVID A. MENA PAVÓN, GRZ3276, sucursal Quito) con la V1 por coordinar, once inspectores habilitados para Virtual guiada con su operación en la Red de la escena
// (jornada, capacidad y bloqueos) y sus visitas de la semana, y el reloj fijo de Coordinación (X.relojFijo):
//   coordbandasugerencias  hoy jueves 10/12 a las 14:20, Virtual guiada: «Opciones para el cliente» (Mejor: Carlos Freire López 15:00), la oferta como cuarta tarjeta, horas
//                          pasadas contraídas, huecos libres, la visita fantasma en Carlos Freire 15:00, «★ Mejor», «⚠ Fuera de zona» (Alejandro Mena) y el pie en verde.
//   coordbandaexpandida    la misma con la cinta completa (07:00 a 19:00) y «⇥ Contraer pasadas».
//   coordbandaoferta       visita nueva Presencial en Ambato: la cuarta tarjeta con el panel de la oferta abierto y los 3 que cubren la ciudad marcados.
//   coordbandapasada       hoy a las 20:26: las opciones pasan a mañana y hoy 15:00 deja el pie en «! La hora ya pasó: hoy son las 20:26».
// Los datos son de demostración, no los de la base real.
(function () {
  const W = window, CC = W.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.coordvirtual) return;
  const ESC = { coordbandasugerencias: { reloj: '14:20' }, coordbandaexpandida: { reloj: '14:20', expandida: true }, coordbandaoferta: { reloj: '14:20', presencial: true }, coordbandapasada: { reloj: '20:26' } };
  Object.keys(ESC).forEach((k) => { const b = CC.cxEscenas.coordvirtual.slice(); b[0] = '60023'; CC.cxEscenas[k] = b; });
  const HOY = '2026-12-10', D = (k) => { const d = new Date(HOY + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + k); return d.toISOString().slice(0, 10); };
  const Q = '1701', AMB = '1801';
  const FC = (nivel, x) => Object.assign({ id: 'rc-co7-' + nivel + '-' + String((x && (x.zona || x.ciudad)) || 't').replace(/\W/g, ''), nivel, sucursal: '', ciudad: '', zona: '', desde: '2026-01-01', hasta: '', vigente: true, origen: 'Red de inspectores', motivo: 'Cobertura de la escena' }, x || {});
  const Z = (z) => FC('zona', { ciudad: Q, zona: z }), CIU = (c) => FC('ciudad', { ciudad: c });
  // nombre, tipo, agencia, capacidad, jornada [días 1 a 7, desde, hasta], cobertura, bloqueos [día, desde, hasta, motivo]
  const INS = [
    { n: 'Carlos Freire López', tipo: 'Interno', cap: 8, j: [[1, 2, 3, 4, 5], '08:00', '18:00'], cob: [Z('z1701-3')], bl: [[0, '14:00', '15:00', 'Trámite en la oficina']] },
    { n: 'Edwin Cervantes', tipo: 'Interno', cap: 6, j: [[1, 2, 3, 4, 5], '08:00', '18:00'], cob: [Z('z1701-1')], bl: [] },
    { n: 'Alexandre Abascal', tipo: 'Independiente', cap: 6, j: [[1, 2, 3, 4, 5], '08:00', '18:00'], cob: [Z('z1701-1')], bl: [] },
    { n: 'Alejandro Mena', tipo: 'Independiente', cap: 6, j: [[1, 2, 3, 4, 5], '08:00', '19:00'], cob: [CIU(AMB)], bl: [] },
    { n: 'Diego Checa', tipo: 'Agencia', ag: 'Eurosurvey', cap: 10, j: [[1, 2, 3, 4, 5], '08:00', '17:30'], cob: [CIU(AMB), CIU(Q)], bl: [] },
    { n: 'Gabriela Suárez', tipo: 'Independiente', cap: 5, j: [[1, 2, 3, 4, 5, 6], '08:00', '17:00'], cob: [Z('z1701-5')], bl: [] },
    { n: 'María Villacís', tipo: 'Interno', cap: 8, j: [[1, 2, 3, 4, 5], '08:00', '18:00'], cob: [Z('z1701-1')], bl: [] },
    { n: 'Jorge Ruiz', tipo: 'Independiente', cap: 6, j: [[1, 2, 3, 4, 5], '08:00', '18:00'], cob: [Z('z1701-3')], bl: [] },
    { n: 'Patricia Andrade', tipo: 'Interno', cap: 4, j: [[1, 2, 3, 4, 5], '08:00', '17:00'], cob: [Z('z1701-2')], bl: [] },
    { n: 'Luis Andrade', tipo: 'Independiente', cap: 5, j: [[1, 2, 3, 4, 5, 6], '09:00', '18:00'], cob: [CIU(AMB)], bl: [[0, '00:00', '23:59', 'Vacaciones']] },
    { n: 'Marco Tapia', tipo: 'Interno', cap: 6, j: [[1, 2, 3, 5], '08:00', '17:00'], cob: [Z('z1701-2')], bl: [] },
  ];
  // Visitas de hoy (caso, inspector, desde, hasta) y una por día hábil para los demás (Gabriela Suárez queda libre mañana: «Más libre»).
  const HOYV = [['60034', 'Carlos Freire López', '09:00', '09:45'], ['60021', 'Edwin Cervantes', '11:00', '11:45'], ['60031', 'Alexandre Abascal', '08:30', '09:15'], ['60032', 'Alexandre Abascal', '10:00', '10:45'], ['60033', 'Alexandre Abascal', '13:30', '14:15'],
    ['60024', 'Alejandro Mena', '15:00', '15:45'], ['60037', 'Diego Checa', '08:00', '08:45'], ['60038', 'Diego Checa', '09:00', '09:45'], ['60039', 'Diego Checa', '10:00', '10:45'], ['60040', 'Diego Checa', '11:00', '11:45'], ['60041', 'Diego Checa', '14:00', '15:30'],
    ['60042', 'Gabriela Suárez', '10:00', '10:45'], ['60043', 'Gabriela Suárez', '10:30', '11:15'], ['60044', 'Gabriela Suárez', '10:45', '11:30'],
    ['60052', 'María Villacís', '08:00', '08:45'], ['60053', 'María Villacís', '09:00', '09:45'], ['60054', 'María Villacís', '13:00', '13:45'], ['60055', 'María Villacís', '14:00', '14:45'],
    ['60056', 'Jorge Ruiz', '10:00', '10:45'], ['60057', 'Jorge Ruiz', '16:30', '17:30'],
    ['60060', 'Patricia Andrade', '08:00', '08:45'], ['60061', 'Patricia Andrade', '09:30', '10:15'], ['60062', 'Patricia Andrade', '11:00', '11:45'], ['60063', 'Patricia Andrade', '15:00', '15:45']];
  const lugar = (ciudad) => (ciudad === AMB ? { provincia: '18', ciudad: AMB, direccion: 'Av. Cevallos 10-25 y Montalvo, Ambato', referencia: 'Frente al parque Cevallos', punto: [-1.2417, -78.6195], zona: null, estadoZona: '', lejos: false, origen: 'Búsqueda' }
    : { provincia: '17', ciudad: Q, direccion: 'Av. Amazonas N36-152 y Naciones Unidas, Quito', referencia: '', punto: [-0.1765, -78.4845], zona: { id: 'z1701-1', nombre: 'Norte' }, estadoZona: 'Calculada', lejos: false, origen: 'Búsqueda' });
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { const E = ESC[escena]; if (!E) return baseCC(escena); const X = baseCC('coordvirtual'); if (!X || !X.casos) return X;
    const c = X.casos.find((x) => x && String(x.id) === '50012'); if (!c) return X;
    // El caso 60023 a partir del 50012 de coordvirtual: un vehículo, sin visitas.
    const viejo = c.id; Object.assign(c, { id: '60023', orden: 'EMI-2026-160023', asegurado: 'DAVID A. MENA PAVÓN', ident: '1712345680', placa: 'GRZ3276', bien: 'Toyota, Corolla, 2023 · GRZ3276', sucursal: E.presencial ? 'Ambato' : 'Quito', estado: 'En coordinación', fecha: D(-1), registrado: D(-1) + 'T09:00',
      contacto: { nombre: 'David Mena', cel: '0993951399', correo: 'david.mena@correo.ec' }, dir: lugar(E.presencial ? AMB : Q).direccion, visitasBase: [], intentos: [{ fecha: HOY + 'T13:55', medio: 'Llamada', resultado: 'Contestó', obs: 'Prefiere la tarde', by: 'Andrea Salazar', destino: { tipo: 'coordinacion', nombre: 'David Mena', numero: '0993951399', relacion: '' }, duracionSeg: 95 }] });
    ['riesgos', 'formularios', 'sumaAsegurada', 'anios', 'placas', 'riesgosBase'].forEach((k) => { if (Array.isArray(c[k])) c[k] = c[k].slice(0, 1); });
    c.riesgos[0] = Object.assign({}, c.riesgos[0], { id: '60023-V1', label: 'GRZ3276', detalle: 'Toyota, Corolla, 2023', estado: 'En coordinación', visita: null, dir: c.dir }); c.placas = ['GRZ3276']; c.sumaAsegurada = [21500]; c.anios = [2023];
    if (c.riesgosBase && c.riesgosBase[0]) c.riesgosBase[0] = Object.assign({}, c.riesgosBase[0], { descripcion: 'Toyota, Corolla, 2023 · GRZ3276', suma: 21500, datos: { placa: 'GRZ3276', marca: 'Toyota', modelo: 'Corolla', anio: 2023 } });
    // La agenda de los inspectores: hoy (HOYV) y una visita por día hábil de la semana para todos menos Gabriela Suárez mañana.
    const otros = []; let k = 0; const vb = (ins, f, a, b) => ({ n: 1, modalidad: 'Presencial', estado: 'Agendada', inicio: f + 'T' + a, fin: f + 'T' + b, agendadoEn: D(-2) + 'T10:00', origen: 'Coordinador', inspector: ins, enlace: null, enlaces: [], riesgos: [] });
    const caso = (id, L) => ({ id, orden: 'EMI-2026-1' + id, origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Andes Brokers', asegurado: 'Cliente ' + id, ident: '17' + id + '01', placa: 'P' + id, bien: 'Vehículo · P' + id, fecha: D(-3), registrado: D(-3) + 'T09:00', sucursal: 'Quito', backoffice: 'Andrea Salazar', estado: 'Agendado', responsable: 'Andrea Salazar', comercial: 'Carolina Vega', flujoVersion: 2, riesgos: [{ id: id + '-V1', label: 'P' + id, detalle: 'Vehículo', estado: 'Agendado' }], formularios: ['Vehículos livianos'], visitasBase: L });
    HOYV.forEach((v) => otros.push(caso(v[0], [vb(v[1], HOY, v[2], v[3])])));
    [1, 2, 4, 5].forEach((d) => INS.forEach((i) => { const f = D(d); if (d === 1 && i.n === 'Gabriela Suárez') return; if (i.j[0].indexOf(((new Date(f + 'T12:00:00Z').getUTCDay() + 6) % 7) + 1) < 0) return; otros.push(caso('61' + String(100 + (k++)), [vb(i.n, f, '08:00', '08:45')])); }));
    X.casos = [c].concat(otros);
    const ev = X.eventos[viejo] || []; delete X.eventos[viejo]; X.eventos = {}; X.evidencias = {}; X.controles = {}; X.informes = {}; X.calificaciones = {};
    X.casos.forEach((cc) => { X.eventos[cc.id] = [{ hora: D(-1) + 'T09:00', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }]; X.evidencias[cc.id] = []; X.controles[cc.id] = []; X.informes[cc.id] = []; X.calificaciones[cc.id] = []; });
    if (ev.length) X.eventos['60023'] = [{ hora: HOY + 'T13:55', accion: 'Intento de contacto', detalle: 'Llamada · Contestó · a David Mena · 0993951399 · 1:35 · «Prefiere la tarde»', actor: 'Andrea Salazar', rol: 'Coordinador de inspecciones' }].concat(X.eventos['60023']);
    // Inspectores de la base y su operación en la Red de la escena.
    X.inspectores = INS.map((i) => ({ nombre: i.n, tipo: i.tipo, agencia: i.ag || null, zonas: [], estado: 'Activo', coberturaFilas: JSON.parse(JSON.stringify(i.cob)) }));
    X.red = { listo: true, puedeGestionar: true, historial: [], inspectores: INS.map((i) => ({ nombre: i.n, tipo: i.tipo, tipoInspector: i.tipo, agencia: i.ag || '', estado: 'Activo', cuenta: true,
      operacion: { jornada: { dias: i.j[0], desde: i.j[1], hasta: i.j[2] }, capacidadDia: i.cap, modalidades: [], ramos: [], recibeOfertas: 'coord' }, cobertura: JSON.parse(JSON.stringify(i.cob)),
      bloqueos: i.bl.map((b, x) => ({ id: 'blq-co7-' + x + '-' + i.n.replace(/\W/g, ''), desde: D(b[0]) + 'T' + b[1], hasta: D(b[0]) + 'T' + b[2], motivo: b[3] })), ficha: { zonas: [] } })) };
    X.relojFijo = HOY + 'T' + E.reloj;
    const cfg = E.presencial ? { fase: 'horario', mod: 'Presencial', riesgos: ['GRZ3276'], lugar: lugar(AMB), panelOferta: true, diaVista: 0 }
      : { fase: 'horario', mod: 'Virtual guiada', riesgos: ['GRZ3276'], fecha: 0, hIni: '15:00', hFin: '15:45', inspector: 'Carlos Freire López' };
    X.coordEscena = Object.assign({}, X.coordEscena, { fases: cfg }); X.coordCo7 = { escena };
    // «Pasadas contraídas» de la escena (dura la sesión): contraída, salvo coordbandaexpandida.
    try { W.sessionStorage.setItem('sirius.cinta.contraer', E.expandida ? '0' : '1'); W.sessionStorage.removeItem('sirius.cinta.ampliado'); } catch (e) { /* nada */ } if (W.SiriusCinta) { W.SiriusCinta.ctr = undefined; W.SiriusCinta.amp = null; }
    if (W.SiriusCoordEstado) X.casos.forEach((cc) => W.SiriusCoordEstado.aplicarBase(cc, 'Andrea Salazar'));
    return X; };
})();
