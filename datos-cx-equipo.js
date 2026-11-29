// SIRIUS · Informe conectado de Equipo y maquinaria con la conexión simulada (v1.4 · provisional · etapas L-7, LP-0b, EQ-2, AS-1 y AS-1b · 28/11/2026)
// En la base, el informe del caso trae plantillaClave «Equipo y maquinaria · Autoinspección» y su versión; el formulario (secciones, campos y pasos) sale de lo publicado
// en Formularios (SIRIUS_FORMULARIOS: pasos sin «sec», con los campos que alimentan en feeds). Esta base simulada solo sirve a las escenas de pantallas:
//   infequipo (caso 50075 · Informe por completar: secciones reales, procedencia, fotos por sección y avance) · infequipobandeja (la Bandeja › Informes por completar; al abrir el caso va a Informe).
// El formulario «Equipo y maquinaria» v3 se arma con la plantilla del prototipo (sirius-equipos.js) en la forma que publica Formularios; las respuestas y las fotos son de demostración,
// no las de la base real (allí: 11 secciones y 67 campos).
// LP-0b · DEC-307: el formulario trae los dos pasos de la matrícula (con su «lectura» de demostración) y los 9 campos nuevos (propietario, avalúo, especie, marca del motor, potencia…);
// el 50075 los muestra vacíos: la lectura con IA de la base es la que los llenará.
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return;
  // EQ-2 · DEC-314: infequipocalc (caso 50078: VRN 150.000, suma 100.000, fabricado en 2020, horómetro 952; una avería registrada y otra desde una foto) e infequipoimpl (caso 50079: la solicitud trae 2 implementos).
  const ESC = { infequipo: ['50075', 'interno', 'ejecutivo'], infequipobandeja: ['50075', 'interno', 'ejecutivo'], infequipocalc: ['50078', 'interno', 'ejecutivo'], infequipoimpl: ['50079', 'interno', 'ejecutivo'],
    // AS-1b · DEC-315: la sección Asegurabilidad usa las claves y opciones de la base (SQL 114); estas escenas no cambian.
    // AS-1 · DEC-315: aseequipo (50080 · suma 100.000, sin GPS, con infraseguro y un control abierto; lo completa el Ejecutivo de inspecciones), aseequipolimite (50081 · suma 180.000)
    // y aseequipoexterno (50082 · Presencial de Luis Andrade, inspector externo, en su propia vista).
    aseequipo: ['50080', 'interno', 'ejecutivo'], aseequipolimite: ['50081', 'interno', 'ejecutivo'], aseequipoexterno: ['50082', 'independiente', 'independiente'] };
  const AS1 = { aseequipo: { suma: 100000, vrn: '150000' }, aseequipolimite: { suma: 180000, vrn: '195000' }, aseequipoexterno: { suma: 100000, vrn: '150000' } };
  Object.keys(ESC).forEach((k) => { A.cxEscenas[k] = ESC[k]; });
  const esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } };
  const ID = '50075', RID = '50075-E1', CLAVE = 'Equipo y maquinaria · Autoinspección', VER = 3;
  // La plantilla del prototipo sin tocar los datos de ejemplo: SiriusEquipos.construir() sobre un SIRIUS_EJEMPLO de paso (el caso 20204 ya «existe» y no se agrega).
  const tplEM = () => { const SE = window.SiriusEquipos; if (!SE || !SE.construir) return null; const real = window.SIRIUS_EJEMPLO, stub = { plantillas: {}, casos: [{ id: '20204' }] }; let T = null;
    try { window.SIRIUS_EJEMPLO = stub; SE.construir(); T = stub.plantillas['Equipo y maquinaria v1'] || null; } catch (e) { T = null; } finally { window.SIRIUS_EJEMPLO = real; } return T; };
  // Versión publicada (forma de Formularios): en Autoinspección se piden los mismos campos que en Presencial; los pasos no traen «sec».
  // Propiedad «lectura» de los pasos de la matrícula tal como la deja la base (aquí, valores de ejemplo); el informe conectado no la usa, solo debe respetarla.
  const LEC = { eq_doc_matricula: { lector: 'matricula_propietario', mapeo: { numero: 'em_numero_matricula', propietario: 'em_propietario' } }, eq_doc_matricula_maquina: { lector: 'matricula_maquina', mapeo: { serie: 'em_serie_chasis', motor: 'em_numero_motor' } } };
  // EQ-2 · DEC-314: las fórmulas como las dejó la base (SQL 113).
  const FORM = { em_valor_real: '{em_vrn} × (1 − DEPRECIACION_EQUIPO({em_anio_servicio}, {em_anio_fabricacion}, {em_horometro}) / 100)', em_relacion_sa_vrn: '{em_suma_asegurada} / {em_vrn} × 100', em_valor_implementos: 'SUMA({em_implementos}.valor)' };
  const version = (T) => { const C = T.campos || {};
    const secs = (T.secciones || []).map((sc) => ({ id: sc[0], label: sc[1], fields: (C[sc[0]] || []).map((f) => { const r = f.req || '', p = r.indexOf('P') >= 0;
      return { key: f.k, label: f.l, type: f.t, req: { P: p, V: r.indexOf('V') >= 0, A: p && ['Grilla', 'Cálculo', 'Foto'].indexOf(f.t) < 0 && !f.locked, D: r.indexOf('D') >= 0 }, by: { P: 'Inspector', V: 'Inspector', A: 'Cliente', D: 'Back-office' },
        src: f.src || [], help: f.help || '', fmt: f.fmt || 'Ninguno', opts: f.opts || [], vis: f.vis || null, cols: f.cols || [], rows: f.rows || [], locked: !!f.locked, formula: FORM[f.k] || f.f || '', alertas: f.alertas || [], preex: !!f.preex /* EQ-2 */, ...(f.catalogo ? { catalogo: f.catalogo } : {}), ...(f.dependeDe ? { dependeDe: f.dependeDe } : {}) /* CT-1 · DEC-308 */ }; }) }));
    const steps = (T.pasos || []).map((s) => { const o = Object.assign({}, s, { req: Object.assign({}, s.req, { A: true }), feeds: (s.sec || []).map((sid) => ((C[sid] || [])[0] || {}).k).filter(Boolean) }); delete o.sec; if (LEC[o.id]) o.lectura = JSON.parse(JSON.stringify(LEC[o.id])); return o; });
    return { n: VER, estado: 'Vigente', desde: '2026-11-20', vigenteDesde: '2026-11-20', by: 'Andrea Salazar', motivo: 'Autoinspección de equipos', secs, steps, ordenA: steps.map((s) => s.id) }; };
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (!r || !ESC[esc0()]) return r; const T = tplEM(); if (!T) return r;
    r.formularios.push({ id: 'f5', name: 'Equipo y maquinaria', tipo: 'Ramos Generales', alcance: 'Equipo y maquinaria', tipoObjeto: 'Equipo móvil', versions: [version(T)] }); r.vigentes.f5 = VER; return r; };
  const svg = (t, c) => 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="' + c + '"/><text x="200" y="158" text-anchor="middle" font-family="Arial" font-size="22" fill="#fff">' + t + '</text></svg>');
  const R = (valor, org, conf) => Object.assign({ valor: valor, org: org }, conf ? { conf: conf } : {});
  const baseSim = A.cxSim.bind(A);
  A.cxSim = function (escena) { if (!ESC[escena]) return baseSim(escena);
    const X = baseSim('autoporseccion'), T = tplEM(); if (!X || !T) return X; const c = X.casos[0], viejo = c.id, inf = (X.informes[viejo] || [])[0], ID = ESC[escena][0], RID = ID + '-E1';
    Object.assign(c, { id: ID, orden: 'EMI-2026-119075', ramo: 'Equipo y maquinaria', tipoRiesgo: 'Ramos Generales', asegurado: 'Logística Norte Andina S.A.', ident: '1792233814001', placa: '', placas: [],
      bien: 'Montacargas Toyota 8FGCU25 · serie 8FGCU25-41872', fecha: '2026-11-24', registrado: '2026-11-24T09:10', vence: '2026-11-28T16:20', formularios: ['Equipo y maquinaria'], solicitud: { formularios: ['Equipo y maquinaria'] },
      contacto: { nombre: 'Marcelo Ortiz', cel: '0991230075' },
      riesgos: [{ id: RID, label: 'Montacargas Toyota 8FGCU25', detalle: 'Montacargas · 2021', cobertura: 'Todo riesgo', estado: 'Informe por completar' }],
      riesgosBase: [{ id: RID, descripcion: 'Montacargas Toyota 8FGCU25 · serie 8FGCU25-41872', composicion: 'Equipo móvil', suma: 42000, datos: { tipo: 'Montacargas', marca: 'Toyota', modelo: '8FGCU25', anio: 2021, serie: '8FGCU25-41872' } }] });
    c.visita = Object.assign({}, c.visita, { modalidad: 'Autoinspección', fin: '2026-11-25T16:20' });
    Object.assign(inf, { riesgo: RID, riesgoId: RID, plantilla: CLAVE, plantillaClave: CLAVE, plantillaVersion: VER, enviadoEn: '2026-11-25T16:20', enviadoPor: 'Marcelo Ortiz', canal: 'Autoinspección' });
    // Lo que dejó el cliente y la lectura de la placa del fabricante; el resto queda por completar (el avance cuenta lo que falta).
    inf.respuestas = { em_categoria: R('Manipulación de carga', 'Cliente'), em_tipo: R('Montacargas', 'Cliente'), em_marca: R('Toyota', 'foto:eq_placa_fabricante', 0.96), em_modelo: R('8FGCU25', 'foto:eq_placa_fabricante', 0.91),
      em_anio_fabricacion: R('2021', 'foto:eq_placa_fabricante', 0.88), em_serie_chasis: R('8FGCU25-41872', 'foto:eq_placa_fabricante', 0.83), em_horometro: R('3480', 'foto:eq_tablero', 0.9), em_color: R('Amarillo', 'Cliente'),
      em_uso: R('Propio', 'Cliente'), em_actividad: R('Industrial', 'Cliente'), em_pernocta: R('Patio cerrado', 'Cliente'), em_extintor: R('Sí', 'Cliente'), em_gps: R('No', 'Cliente'), em_suma_asegurada: R('42000', 'solicitud') };
    // EQ-2 · DEC-314: 50078 (cálculos y averías) y 50079 (implementos de la solicitud): excavadora con VRN 150.000, suma asegurada 100.000, fabricada en 2020 y 952 h.
    if (escena === 'infequipocalc' || escena === 'infequipoimpl' || AS1[escena]) { const imp = escena === 'infequipoimpl', bien = 'Excavadora Caterpillar 320 GX · serie CAT0320GXK2004417';
      Object.assign(c, { orden: imp ? 'EMI-2026-119079' : 'EMI-2026-119078', asegurado: 'Constructora Vial Andes S.A.', ident: '1791884720001', bien, contacto: { nombre: 'Paola Jácome', cel: '0991230078' },
        riesgos: [{ id: RID, label: 'Excavadora Caterpillar 320 GX', detalle: 'Excavadora · 2020', cobertura: 'Todo riesgo', estado: 'Informe por completar' }],
        riesgosBase: [{ id: RID, descripcion: bien, composicion: 'Equipo móvil', suma: AS1[escena] ? AS1[escena].suma : 100000, datos: { tipoEquipo: 'Excavadora', categoria: 'Construcción y minería', marca: 'CATERPILLAR', modelo: '320 GX', anio: '2020', serie: 'CAT0320GXK2004417', motor: '', referenciaEquipo: '', formulario: 'Equipo y maquinaria',
          implementos: imp ? [{ descripcion: 'Martillo hidráulico', marca: 'Stanley', serie: 'MBX-11872', valor: 18500 }, { descripcion: 'Balde de zanja 24"', marca: 'CATERPILLAR', serie: '', valor: 6500 }] : [] } }] });
      inf.respuestas = { em_categoria: R('Construcción y minería', 'Cliente'), em_tipo: R('Excavadora', 'Cliente'), em_marca: R('CATERPILLAR', 'foto:eq_placa_fabricante', 0.95), em_modelo: R('320 GX', 'foto:eq_placa_fabricante', 0.92),
        em_anio_fabricacion: R('2020', 'foto:eq_placa_fabricante', 0.93), em_serie_chasis: R('CAT0320GXK2004417', 'foto:eq_placa_fabricante', 0.9), em_horometro: R('952', 'foto:eq_tablero', 0.94), em_color: R('Amarillo', 'Cliente'),
        em_uso: R('Propio', 'Cliente'), em_actividad: R('Construcción', 'Cliente'), em_suma_asegurada: R('100000', 'solicitud'), em_vrn: R('150000', 'Campo'), em_vrn_fuente: R('Cotización', 'Campo') };
      if (AS1[escena]) { const a = AS1[escena]; c.orden = 'EMI-2026-1190' + ID.slice(-2); Object.assign(inf.respuestas, { em_suma_asegurada: R(String(a.suma), 'solicitud'), em_vrn: R(a.vrn, 'Campo'), em_matricula: R('Sí', 'Cliente'), em_bitacora: R('Sí', 'Cliente'), em_preventivo: R('Sí', 'Cliente'),
          em_extintor: R('Sí', 'Cliente'), em_gps: R(escena === 'aseequipolimite' ? 'Sí' : 'No', 'Cliente'), em_siniestros: R('No', 'Cliente') }); }
      if (!imp) inf.respuestas.em_averias = { valor: [{ Pieza: 'Neumáticos u orugas', 'Tipo de daño': 'Rayón', Gravedad: 'Baja', Foto: '', origen: 'Campo' }], org: 'Campo' }; /* una avería que ya trae el informe */ }
    const ev = (T.pasos || []).filter((s) => s.id !== 'eq_danos').map((s, i) => ({ id: 'eq-' + (i + 1), paso: s.id, pasoNombre: s.name, url: svg(s.name, ['#3E6FA8', '#2B7A5F', '#8A5A1F', '#5B3F8C', '#356B72'][i % 5]), hora: '25/11/26 · 16:' + String(2 + i).padStart(2, '0'),
      canal: 'Autoinspección', tipoArchivo: /^eq_doc/.test(s.id) ? 'documento' : 'foto', validacion: { vertical: true, encuadre: true, luz: true, nitidez: true, reflejo: true }, gps: [-0.2153, -78.5008], precision: 12 }));
    const hist = [{ hora: '2026-11-25T16:20', accion: 'Autoinspección recibida', detalle: ev.length + ' evidencias · Montacargas Toyota 8FGCU25', actor: 'Marcelo Ortiz', rol: 'Cliente' }, { hora: '2026-11-24T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
    const out = { usuario: X.usuario, casos: [c], detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {} };
    out.eventos[ID] = hist; out.evidencias[ID] = ev; out.controles[ID] = escena === 'aseequipo' ? [{ id: 'ctl-eq-1', tipo: 'Lectura: número de serie de la placa del fabricante con confianza baja (78 %)', severidad: 'Media', detalle: { paso: 'eq_placa_fabricante' }, estado: 'Pendiente', comentario: '', hora: '2026-11-25T16:30' }] : [];
    if (escena === 'aseequipoexterno') { /* AS-1 · DEC-143: Presencial de un inspector externo; lo completa él en su vista (sin responsable de autoinspección) */ const CP = window.SIRIUS_COMPLETADO, U = CP && CP.cxSim ? CP.cxSim('recibida', 'independiente', 'independiente') : null;
      if (U) out.usuario = U.usuario; c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: 'Luis Andrade', origen: 'Coordinación', inicio: '2026-11-25T10:05', llegada: '2026-11-25T10:05', fin: '2026-11-25T11:20', quienRecibe: 'Paola Jácome' });
      Object.assign(c, { modalidad: 'Presencial', subestado: 'Informe recibido de la app', inspector: { nombre: 'Luis Andrade', tipo: 'Externo', agencia: '' }, criterioInspector: { valor: 'Enviar a calificación', comentario: 'Equipo con infraseguro; lo decide calificación.', por: 'Luis Andrade', hora: '25/11/26 · 11:20' } }); Object.keys(inf.respuestas).forEach((k) => { const r = inf.respuestas[k]; if (r && r.org === 'Cliente') r.org = 'Campo'; });
      delete inf.responsable; Object.assign(inf, { canal: 'Presencial', enviadoPor: 'Luis Andrade', enviadoEn: '2026-11-25T11:20' }); out.eventos[ID] = [{ hora: '2026-11-25T11:20', accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · Excavadora Caterpillar 320 GX', actor: 'Luis Andrade', rol: 'Inspector' }].concat(hist.slice(1)); } out.informes[ID] = [inf]; out.calificaciones[ID] = []; out.equipo = { escena: escena }; const evD = ev.find((x) => x.paso === 'eq_implemento') || ev[0]; if (A.cxEquipo && evD) A.cxEquipo.evidenciaDano = evD.id; /* EQ-2: la foto con un daño agregado en el visor (escena infequipocalc) */ return out; };
  A.cxEquipo = { escenas: Object.keys(ESC), caso: ID, plantillaClave: CLAVE, version: VER, casos: { infequipocalc: '50078', infequipoimpl: '50079', aseequipo: '50080', aseequipolimite: '50081', aseequipoexterno: '50082' }, evidenciaDano: '' };
})();
