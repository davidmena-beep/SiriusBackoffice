// SIRIUS · Agenda con la rejilla de horas, columnas por inspector y mapa de capacidad (v1.0 · provisional · etapa AG-2 · 11/12/2026). Conexión simulada, reloj fijo:
// jueves 10/12/2026 a las 14:20 (SIRIUS_VIRTUAL.relojes). Siete inspectores con su operación en la Red de la escena (SIRIUS_CONEXION.red: jornada, capacidad del día y
// bloqueos, leídos por SiriusRedFuente) y las visitas de la semana del 07/12 (casos 600xx a mano; 610xx de relleno para la carga de los demás días).
//   agendamisemana: Mi agenda de Cristian Vaca (Inspector), semana del 07/12: el miércoles 4 visitas que se cruzan a las 09:20, el almuerzo bloqueado, 60025 «Por confirmar»
//     y la próxima visita (60024 · Virtual guiada a las 15:00) en el panel; ?fvista=dia: la vista Día del jueves.
//   agendaequipodia: Agenda de inspecciones › Día del 10/12 (Coordinador): choque de Carlos Freire López a las 09:30 (60034 y 60035), huecos libres después de las 14:20,
//     «Por agendar» con 3 visitas y 2 ofertas, 2 enlaces de autoinspección y la ficha de 60024 abierta; ?fhueco=1: «Coordinar visita» en el hueco de Alejandro Mena (15:45).
//   agendaequiposemana: Agenda › Semana del 07/12: mini cintas, fondo por la carga, días llenos (Alexandre Abascal el miércoles, Alejandro Mena el viernes), choques,
//     «Sin asignar», «Capacidad libre del equipo» y la ventanita de Cristian Vaca del jueves abierta.
// La base simulada responde agendarVisita { caso, visita, accion: 'agendar' | 'reagendar', inicio, minutos, inspector, motivo } → { ok, mensaje } con el reloj de la escena.
(function () {
  const W = window, CC = W.SIRIUS_CX_COORD, V = W.SIRIUS_VIRTUAL; if (!CC || !CC.cxSim || !CC.cxEscenas) return;
  const RELOJ = '2026-12-10T14:20', HOY = RELOJ.slice(0, 10), ESC = { agendamisemana: 'Semana', agendaequipodia: 'Día', agendaequiposemana: 'Semana' };
  if (V) { V.relojes = V.relojes || {}; Object.keys(ESC).forEach((k) => { V.relojes[k] = RELOJ; }); }
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = ['60024', 'ninguna']; });
  const qp = (k) => { try { return new URLSearchParams(location.search).get(k) || ''; } catch (e) { return ''; } };
  const D = (dd) => '2026-12-' + String(dd).padStart(2, '0'), Q = '1701', AMB = '1801';
  const COORD = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones', 'Administrador'] };
  const CV = { nombre: 'Cristian Vaca', email: 'cristian.vaca@asur.ec', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Interno' };
  const ZN = { id: 'z1701-1', nombre: 'Norte' }, ZC = { id: 'z1701-2', nombre: 'Centro' }, ZS = { id: 'z1701-3', nombre: 'Sur' }, ZV = { id: 'z1701-5', nombre: 'Valles Cumbayá y Tumbaco' };
  const FC = (nivel, x) => Object.assign({ id: 'rc-ag2-' + nivel + '-' + String((x && (x.zona || x.ciudad)) || 't').replace(/\W/g, ''), nivel, sucursal: '', ciudad: '', zona: '', desde: '2026-01-01', hasta: '', vigente: true, origen: 'Red de inspectores', motivo: 'Cobertura de la escena' }, x || {});
  // nombre, tipo, agencia, capacidad del día, jornada, cobertura, lugar de sus visitas, bloqueos
  const INS = [
    { n: 'Alexandre Abascal', tipo: 'Independiente', cap: 6, j: ['08:00', '18:00'], cob: [FC('zona', { ciudad: Q, zona: ZN.id })], lug: [Q, ZN], bl: [[D(10), '12:30', '13:30', 'Almuerzo']] },
    { n: 'Carlos Freire López', tipo: 'Interno', cap: 8, j: ['08:00', '18:00'], cob: [FC('zona', { ciudad: Q, zona: ZS.id })], lug: [Q, ZS], bl: [] },
    { n: 'Diego Checa', tipo: 'Agencia', ag: 'Eurosurvey', cap: 10, j: ['08:00', '17:30'], cob: [FC('ciudad', { ciudad: AMB })], lug: [AMB, null], bl: [] },
    { n: 'Edwin Cervantes', tipo: 'Interno', cap: 8, j: ['08:00', '18:00'], cob: [FC('zona', { ciudad: Q, zona: ZN.id })], lug: [Q, ZN], bl: [[D(10), '13:00', '17:00', 'Capacitación']] },
    { n: 'Alejandro Mena', tipo: 'Independiente', cap: 6, j: ['08:00', '18:00'], cob: [FC('ciudad', { ciudad: AMB })], lug: [AMB, null], bl: [] },
    { n: 'Cristian Vaca', tipo: 'Interno', cap: 6, j: ['08:00', '18:00'], cob: [FC('zona', { ciudad: Q, zona: ZN.id }), FC('zona', { ciudad: Q, zona: ZC.id })], lug: [Q, ZN], bl: [[D(9), '12:00', '13:00', 'Almuerzo'], [D(10), '12:30', '13:30', 'Almuerzo'], [D(11), '12:00', '13:00', 'Trámite personal']] },
    { n: 'Gabriela Suárez', tipo: 'Independiente', cap: 5, j: ['09:00', '18:00'], cob: [FC('zona', { ciudad: Q, zona: ZV.id })], lug: [Q, ZV], bl: [] },
  ];
  const DIRS = { [Q]: ['Av. Amazonas N36-152 y Naciones Unidas, Quito', [-0.1765, -78.4845]], [AMB]: ['Av. Cevallos 10-25 y Montalvo, Ambato', [-1.2417, -78.6195]] };
  const lugar = (L) => { const d = DIRS[L[0]]; return { provincia: L[0] === AMB ? '18' : '17', ciudad: L[0], direccion: d[0], referencia: '', punto: d[1].slice(), zona: L[1], estadoZona: L[1] ? 'Calculada' : '', lejos: false, origen: 'Búsqueda' }; };
  const fin = (a, min) => { const m = +a.slice(0, 2) * 60 + +a.slice(3) + min; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  // Visitas a mano: [caso, inspector, día, inicio, fin, modalidad (P | V), placa, opciones { conf, riesgos, aseg }]
  const A2 = [
    ['60002', 'Cristian Vaca', 7, '09:00', '09:45', 'P', 'PAI1002'], ['60004', 'Cristian Vaca', 7, '11:00', '11:45', 'V', 'PCQ8812'], ['60006', 'Cristian Vaca', 7, '15:00', '15:45', 'P', 'GBA2201'],
    ['60009', 'Cristian Vaca', 8, '08:30', '09:15', 'P', 'PDE4410'], ['60010', 'Cristian Vaca', 8, '10:00', '10:45', 'P', 'PBB1010'], ['60011', 'Cristian Vaca', 8, '10:15', '11:00', 'P', 'PBB1011'], ['60012', 'Cristian Vaca', 8, '16:00', '16:45', 'P', 'PCC5520'],
    ['60014', 'Cristian Vaca', 9, '08:45', '09:30', 'P', 'PBA7310'], ['60015', 'Cristian Vaca', 9, '09:00', '09:45', 'V', 'PBA7315'], ['60016', 'Cristian Vaca', 9, '09:10', '09:55', 'P', 'PBA7316'], ['60018', 'Cristian Vaca', 9, '09:20', '10:05', 'P', 'PBA7318'],
    ['60019', 'Cristian Vaca', 9, '14:00', '15:30', 'P', 'PFL0019', { riesgos: ['PFL0019', 'PFL0020', 'PFL0021'], aseg: 'Flota Ambato Cía. Ltda.' }],
    ['60017', 'Cristian Vaca', 10, '08:00', '08:45', 'V', 'GRZ3276'], ['60021', 'Cristian Vaca', 10, '11:00', '11:45', 'V', 'GRZ3277'], ['60024', 'Cristian Vaca', 10, '15:00', '15:45', 'V', 'GRZ3278', { aseg: 'David Mena' }], ['60025', 'Cristian Vaca', 10, '16:00', '16:45', 'P', 'PBN3390', { conf: 'Por confirmar' }],
    ['60023', 'Cristian Vaca', 11, '08:00', '08:45', 'P', 'GRZ3280'], ['60026', 'Cristian Vaca', 11, '10:00', '10:45', 'P', 'PBN3391', { conf: 'Por confirmar' }], ['60027', 'Cristian Vaca', 11, '10:30', '11:15', 'V', 'PBN3392'], ['60028', 'Cristian Vaca', 11, '14:30', '15:15', 'P', 'GTR5540'],
    ['60031', 'Alexandre Abascal', 10, '08:30', '09:15', 'P', 'PBA1001'], ['60032', 'Alexandre Abascal', 10, '10:00', '10:45', 'V', 'PBC2202'], ['60033', 'Alexandre Abascal', 10, '13:30', '14:15', 'P', 'PCD3303'],
    ['60034', 'Carlos Freire López', 10, '09:00', '09:45', 'P', 'PBQ3401'], ['60035', 'Carlos Freire López', 10, '09:30', '10:15', 'P', 'PBQ3502'], ['60036', 'Carlos Freire López', 10, '16:00', '16:45', 'V', 'GQC6606', { conf: 'Por confirmar' }],
    ['60037', 'Diego Checa', 10, '08:00', '08:45', 'P', 'TAA7707'], ['60038', 'Diego Checa', 10, '09:00', '09:45', 'P', 'TAB8808'], ['60039', 'Diego Checa', 10, '10:00', '10:45', 'V', 'TAC9909'], ['60040', 'Diego Checa', 10, '11:00', '11:45', 'V', 'TAD1010'],
    ['60041', 'Diego Checa', 10, '14:00', '15:30', 'P', 'TFL0041', { riesgos: ['TFL0041', 'TFL0042', 'TFL0043'], aseg: 'Flota Tungurahua S.A.' }],
    ['60052', 'Edwin Cervantes', 10, '11:00', '11:45', 'V', 'GRZ5276'],
    ['60050', 'Alejandro Mena', 10, '08:00', '08:45', 'P', 'TBA1122'], ['60051', 'Alejandro Mena', 10, '15:00', '15:45', 'V', 'TBC3344'],
    ['60042', 'Gabriela Suárez', 10, '10:00', '10:45', 'P', 'PVA4201'], ['60043', 'Gabriela Suárez', 10, '10:30', '11:15', 'V', 'PVA4302'], ['60044', 'Gabriela Suárez', 10, '10:45', '11:30', 'P', 'PVA4403'],
  ];
  // Relleno de la semana (carga de los demás días): visitas por inspector y día (lunes a viernes) en horas que no se cruzan.
  const CARGA = { 'Alexandre Abascal': [2, 4, 6, 0, 5], 'Carlos Freire López': [6, 0, 7, 0, 6], 'Diego Checa': [7, 7, 3, 0, 0], 'Edwin Cervantes': [4, 3, 3, 0, 7], 'Alejandro Mena': [0, 5, 4, 0, 6], 'Gabriela Suárez': [0, 3, 0, 0, 1] };
  const HORAS = ['08:15', '09:15', '10:15', '11:15', '14:00', '15:00', '16:00', '13:00', '17:00', '12:00'];
  const ASEG = ['Comercial Andina S.A.', 'Rosa Elvira Quishpe', 'Talleres Andinos Cía. Ltda.', 'Ferretería El Sol', 'Panadería La Ronda', 'Mónica Ruiz Andrade', 'Constructora Pichincha S.A.', 'Javier Cueva Ríos', 'Distribuidora del Valle S.A.', 'Pedro Alarcón Vega'];
  function datos(escena) {
    const casos = [], ev = {}, insp = INS.reduce((o, i) => { o[i.n] = i; return o; }, {});
    const caso = (id, aseg, placas, auto, L, suc) => ({ id, orden: 'EMI-2026-1' + id, origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Andes Brokers', asegurado: aseg, ident: '17' + id + '0001', placa: placas[0], bien: auto + ' · ' + placas[0],
      fecha: '2026-12-01', registrado: '2026-12-01T08:00', sucursal: suc || 'Quito', backoffice: 'Daniela Ruiz', estado: 'Agendado', responsable: COORD.nombre, comercial: 'Carolina Vega', flujoVersion: 2,
      riesgos: placas.map((p, k) => ({ id: id + '-V' + (k + 1), label: p, detalle: auto, nowrap: true, cobertura: 'Todo riesgo', estado: 'Agendado' })), solicitud: { formularios: ['Vehículos livianos'] }, formularios: ['Vehículos livianos'],
      contacto: { nombre: aseg, cel: '0993' + id.slice(-5) + '9', correo: '' }, consentimiento: { whatsapp: true, sms: true, correo: false }, dir: (L[0] && L[0].direccion) || '', visitasBase: L });
    const visita = (id, ins, dia, a, b, mod, placas, o) => { o = o || {}; const f = D(dia), hecha = f < HOY || (f === HOY && b <= RELOJ.slice(11)), I = insp[ins], lug = lugar(I.lug), vir = mod === 'V';
      const vb = { id: 'ag2-' + id + '-v1', n: 1, modalidad: vir ? 'Virtual guiada' : 'Presencial', estado: hecha ? 'Realizada' : 'Agendada', inicio: f + 'T' + a, fin: f + 'T' + b, agendadoEn: '2026-12-03T09:00', origen: 'Coordinador', inspector: ins,
        riesgos: placas.map((p, k) => id + '-V' + (k + 1)), direccion: vir ? '' : lug.direccion, lugar: vir ? null : lug, enlace: null, enlaces: [], confirmacion: o.conf || null };
      if (vir) vb.sala = hecha ? { estado: 'Cerrada', consentimiento: null, ampliadoHasta: null, cierre: { hora: f + 'T' + b, por: ins, resultado: 'Asegurable', informe: 'Por completar' } } : { estado: 'Programada', consentimiento: null, ampliadoHasta: null, cierre: null };
      casos.push(caso(id, o.aseg || ASEG[+id.slice(-1)] || ASEG[0], placas, 'Toyota, Corolla, 2023', [vb], I.lug[0] === AMB ? 'Ambato' : 'Quito')); };
    A2.forEach((x) => visita(x[0], x[1], x[2], x[3], x[4], x[5], (x[7] && x[7].riesgos) || [x[6]], x[7]));
    let k = 1001; Object.keys(CARGA).forEach((ins) => CARGA[ins].forEach((n, d) => { if (!n) return; HORAS.slice(0, n).sort().forEach((a, j) => { const id = String(61000 + (k++ - 1000)); visita(id, ins, 7 + d, a, fin(a, 45), (j + d) % 3 === 2 ? 'V' : 'P', ['P' + id.slice(-4) + 'X']); }); }));
    // Sin inspector: tres visitas por agendar, dos ofertas y dos enlaces de autoinspección vigentes.
    const pa = (id, aseg, placas, mod, L, suc) => casos.push(caso(id, aseg, placas, 'Kia, Sportage, 2024', [{ n: 1, modalidad: mod, estado: 'Por agendar', origen: 'Coordinador', inspector: '', enlace: null, enlaces: [], riesgos: placas.map((p, j) => id + '-V' + (j + 1)), lugar: mod === 'Presencial' ? lugar(L) : null, direccion: mod === 'Presencial' ? lugar(L).direccion : '' }], suc));
    pa('60029', 'Lucía Benítez', ['PBQ7712'], 'Presencial', [Q, ZN]); pa('60030', 'Marco Guerrero', ['GTY1201'], 'Virtual guiada', [Q, ZN]); pa('60045', 'Transportes Pelileo', ['TAM4501', 'TAM4502'], 'Presencial', [AMB, null], 'Ambato');
    const of = (id, aseg, placa, L, ins, desde, hasta, vence) => casos.push(caso(id, aseg, [placa], 'Hyundai, Tucson, 2022', [{ n: 1, modalidad: 'Presencial', estado: 'Buscando inspector', origen: 'Coordinador', inspector: '', enlace: null, enlaces: [], riesgos: [id + '-V1'], lugar: lugar(L), direccion: lugar(L).direccion,
      oferta: { inspectores: ins, desde, hasta, minutos: 45, vigenciaHoras: 4, nota: '', vence } }]));
    of('60046', 'Inés Vallejo', 'PVL4601', [Q, ZV], ['Gabriela Suárez'], D(10), D(11), D(10) + 'T17:00'); of('60047', 'Ferretería del Sur', 'PSU4701', [Q, ZS], ['Carlos Freire López', 'Cristian Vaca'], D(10), D(12), D(11) + 'T09:00');
    const ai = (id, aseg, placa, vence) => casos.push(caso(id, aseg, [placa], 'Chevrolet, Onix, 2025', [{ n: 1, modalidad: 'Autoinspección', estado: 'Enlace enviado', origen: 'Coordinador', inspector: '', riesgos: [id + '-V1'], enlace: { tipo: 'Autoinspección', estado: 'Vigente', vence, envio: D(9) + 'T10:00' }, enlaces: [] }]));
    ai('60048', 'Paola Andrade', 'PAU4801', D(12) + 'T18:00'); ai('60049', 'Raúl Chiriboga', 'PAU4901', D(13) + 'T18:00');
    casos.forEach((c) => { ev[c.id] = [{ hora: '2026-12-01T08:00', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }]; });
    const inspectores = INS.map((i) => ({ nombre: i.n, tipo: i.tipo, agencia: i.ag || null, zonas: [i.lug[0] === AMB ? 'Ambato' : 'Quito'], estado: 'Activo', coberturaFilas: JSON.parse(JSON.stringify(i.cob)) }));
    const red = { listo: true, puedeGestionar: true, historial: [], inspectores: INS.map((i) => ({ nombre: i.n, tipo: i.tipo, tipoInspector: i.tipo, agencia: i.ag || '', estado: 'Activo', cuenta: true,
      operacion: { jornada: { dias: [1, 2, 3, 4, 5], desde: i.j[0], hasta: i.j[1] }, capacidadDia: i.cap, modalidades: [], ramos: [], recibeOfertas: 'coord' }, cobertura: JSON.parse(JSON.stringify(i.cob)),
      bloqueos: i.bl.map((b, x) => ({ id: 'blq-ag2-' + x + '-' + i.n.replace(/\W/g, ''), desde: b[0] + 'T' + b[1], hasta: b[0] + 'T' + b[2], motivo: b[3] })), ficha: { zonas: [] } })) };
    const esc = { escena, ag2: true, vista: escena === 'agendamisemana' && qp('fvista') === 'dia' ? 'Día' : ESC[escena], fecha: HOY };
    if (escena === 'agendaequipodia') { if (qp('fhueco')) esc.hueco = 'Alejandro Mena|' + HOY + '|15:45'; else esc.ficha = '60024|V1'; }
    if (escena === 'agendaequiposemana') esc.celda = 'Cristian Vaca|' + HOY;
    const X = { usuario: escena === 'agendamisemana' ? CV : COORD, casos, detalles: {}, eventos: ev, evidencias: {}, controles: {}, informes: {}, calificaciones: {}, inspectores, red, notificaciones: [], agendaEscena: esc };
    casos.forEach((c) => { X.evidencias[c.id] = []; X.controles[c.id] = []; X.informes[c.id] = []; X.calificaciones[c.id] = []; });
    if (W.SiriusCoordEstado) casos.forEach((c) => W.SiriusCoordEstado.aplicarBase(c, COORD.nombre));
    return X; }
  const baseSim = CC.cxSim.bind(CC), baseAp = CC.aplicar.bind(CC);
  CC.cxSim = function (escena) { return ESC[escena] ? datos(escena) : baseSim(escena); };
  // Base simulada: agendar (una visita «Por agendar» u ofertada) o reagendar desde la Agenda, con el reloj de la escena.
  CC.aplicar = function (X, tipo, d) {
    if (tipo !== 'agendarVisita' || !X || !X.agendaEscena || !X.agendaEscena.ag2) return baseAp(X, tipo, d);
    try { W.__sirAgendaUltima = JSON.parse(JSON.stringify({ tipo, datos: d })); } catch (e) { /* nada */ }
    d = d || {}; const c = (X.casos || []).find((x) => x && String(x.id) === String(d.caso)); if (!c) return { ok: false, mensaje: 'El caso no existe en la base' };
    if (!d.inspector || !(X.inspectores || []).some((i) => i.nombre === d.inspector)) return { ok: false, mensaje: 'El inspector ' + (d.inspector || '(vacío)') + ' no existe en la base' };
    const ini = String(d.inicio || '').slice(0, 16); if (!ini || ini < RELOJ) return { ok: false, mensaje: 'La hora elegida ya pasó' };
    if (d.accion !== 'agendar' && String(d.motivo || '').trim().length < 10) return { ok: false, mensaje: 'Falta el motivo del reagendamiento' };
    const v = (c.visitasBase || []).find((x) => x && x.n === d.visita); if (!v) return { ok: false, mensaje: 'La visita V' + d.visita + ' no existe en el caso ' + c.id };
    const antes = v.inicio ? v.inicio.replace('T', ' ') + ' · ' + v.inspector : 'por agendar';
    Object.assign(v, { estado: 'Agendada', inicio: ini, fin: ini.slice(0, 11) + fin(ini.slice(11), d.minutos || 45), inspector: d.inspector, motivo: d.motivo || '' }); delete v.oferta;
    (X.eventos[c.id] = X.eventos[c.id] || []).unshift({ hora: RELOJ, accion: d.accion === 'agendar' ? 'Visita agendada' : 'Visita reagendada', detalle: 'V' + d.visita + ' · de ' + antes + ' a ' + ini.replace('T', ' ') + ' · ' + d.inspector + (d.motivo ? ' · Motivo: ' + d.motivo : '') + ' · desde la Agenda', actor: COORD.nombre, rol: COORD.rol });
    if (W.SiriusCoordEstado) W.SiriusCoordEstado.aplicarBase(c, COORD.nombre);
    return { ok: true, mensaje: d.accion === 'agendar' ? 'Visita agendada en la base' : 'Visita reagendada en la base' }; };
})();
