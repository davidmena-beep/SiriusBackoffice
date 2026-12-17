// SIRIUS · Informe conectado de Equipo y maquinaria con la conexión simulada (v1.8 · provisional · etapas L-7, LP-0b, EQ-2, AS-1, AS-1b, UB-1, PE-2b, PE-2c y EQ-3 · 30/11/2026)
// RG-6a · SQL 223: en las escenas rg6a, rg6a-cob y rg6a-ns la base simulada también trae «Equipo y maquinaria» (con los ramos que atiende).
// AV-1b (02/12/2026): la escena cxinfaverias también trae el formulario de Equipo (ESC); el caso y la versión nueva los arma datos-cx-averias.js.
// EQ-3 · DEC-327: cxinfeqflota (caso 50085 con 3 equipos «Caterpilar 250 · n de 3»: un informe por bien; el 1 en «Datos de campo», el 2 y el 3 con el enlace enviado).
// PE-2b · DEC-310: pdfeqcx, pdfeqcxfinal y pdfeqcxflota (casos 50084 y 50085) para el PDF de Equipo con la conexión; documentoRegistrar simulado en cxEquipo.
// PE-2c · DEC-310 · DEC-320: pdfeqcxbase (caso 50086): formulario publicado v4 con nombres de la base y sin condiciones; determinación sin facultad conocida.
// UB-1 · DEC-319: ubiequipo, ubiequipomodal, ubiequipoguardado y ubiequipoeditado (caso 50083 · fotos en El Coca): em_ubicacion_inspeccion arranca con la mediana del GPS de las fotos
// (origen «Fotos», sin dirección) y la conexión simulada responde direccionDe y buscarDireccion con direcciones de ejemplo de El Coca (cxUbicacion).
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
    aseequipo: ['50080', 'interno', 'ejecutivo'], aseequipolimite: ['50081', 'interno', 'ejecutivo'], aseequipoexterno: ['50082', 'independiente', 'independiente'],
    // UB-1 · DEC-319: campo «Ubicación de la inspección» (caso 50083, fotos tomadas en El Coca).
    ubiequipo: ['50083', 'interno', 'ejecutivo'], ubiequipomodal: ['50083', 'interno', 'ejecutivo'], ubiequipoguardado: ['50083', 'interno', 'ejecutivo'], ubiequipoeditado: ['50083', 'interno', 'ejecutivo'],
    // PE-2b · DEC-310: PDF de Equipo con la conexión (BORRADOR, final con código y un caso con dos equipos).
    pdfeqcx: ['50084', 'interno', 'ejecutivo'], pdfeqcxfinal: ['50084', 'interno', 'ejecutivo'], pdfeqcxflota: ['50085', 'interno', 'ejecutivo'],
    // PE-2c · DEC-310 · DEC-320: PDF de Equipo con la versión publicada del formulario (nombres, tipos y opciones) y una determinación sin facultad conocida.
    pdfeqcxbase: ['50086', 'interno', 'ejecutivo'],
    // EQ-3 · DEC-327: un informe por bien con varios equipos (caso 50085 · 3 equipos «Caterpilar 250 · n de 3»; el 1 con su informe en «Datos de campo»).
    cxinfeqflota: ['50085', 'interno', 'ejecutivo'],
    // EX-0c · DEC-323: cxinfimpl (caso 50087, la versión nueva con la grilla de implementos; lo arma datos-cx-extras.js).
    cxinfimpl: ['50087', 'interno', 'ejecutivo'],
    // WS-1: modocompletar (el mismo caso 50087 en el modo completar; lo arma datos-cx-extras.js sobre cxinfimpl).
    modocompletar: ['50087', 'interno', 'ejecutivo'],
    // AV-1b: cxinfaverias (el formulario de Equipo también en esa escena; el caso 50087 con 2 averías lo arma datos-cx-averias.js).
    cxinfaverias: ['50087', 'interno', 'ejecutivo'],
    // BX-1: versionretirada y parterota (los mismos casos que cxinfaverias).
    versionretirada: ['50087', 'interno', 'ejecutivo'], parterota: ['50087', 'interno', 'ejecutivo'],
    // CAT-1b: catalogosvinculados (el formulario de Equipo también en esa escena; datos-cx-catalogos.js arma la versión 6 con SQL 138 y abre el 50007 por defecto).
    catalogosvinculados: ['50087', 'interno', 'ejecutivo'],
    // AV-2: pdfhoraec (el PDF del 50007 con la base en UTC; el registro de documentos de la escena lo arma datos-cx-averias.js).
    pdfhoraec: ['50087', 'interno', 'ejecutivo'],
    // PDF-1: pdffirma (el PDF del 50007 con la firma de quien atiende; como pdfhoraec, para registrar el documento en la escena).
    pdffirma: ['50087', 'interno', 'ejecutivo'] };
  const AS1 = { aseequipo: { suma: 100000, vrn: '150000' }, aseequipolimite: { suma: 180000, vrn: '195000' }, aseequipoexterno: { suma: 100000, vrn: '150000' }, ubiequipo: { suma: 100000, vrn: '150000' }, ubiequipomodal: { suma: 100000, vrn: '150000' }, ubiequipoguardado: { suma: 100000, vrn: '150000' }, ubiequipoeditado: { suma: 100000, vrn: '150000' }, pdfeqcx: { suma: 100000, vrn: '150000' }, pdfeqcxfinal: { suma: 100000, vrn: '150000' }, pdfeqcxflota: { suma: 100000, vrn: '150000' } };
  const UB = ['ubiequipo', 'ubiequipomodal', 'ubiequipoguardado', 'ubiequipoeditado'];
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
      return { key: f.k, label: f.l, type: f.t, req: { P: p, V: r.indexOf('V') >= 0, A: p && ['Grilla', 'Cálculo', 'Foto', 'Ubicación'].indexOf(f.t) < 0 && !f.locked /* PE-2a: la ubicación es obligatoria solo en Presencial */, D: r.indexOf('D') >= 0 }, by: { P: 'Inspector', V: 'Inspector', A: 'Cliente', D: 'Back-office' },
        src: f.src || [], help: f.help || '', fmt: f.fmt || 'Ninguno', opts: f.opts || [], vis: f.vis || null, cols: f.cols || [], rows: f.rows || [], locked: !!f.locked, formula: FORM[f.k] || f.f || '', alertas: f.alertas || [], preex: !!f.preex /* EQ-2 */, ...(f.catalogo ? { catalogo: f.catalogo } : {}), ...(f.dependeDe ? { dependeDe: f.dependeDe } : {}) /* CT-1 · DEC-308 */ }; }) }));
    const steps = (T.pasos || []).map((s) => { const o = Object.assign({}, s, { req: Object.assign({}, s.req, { A: true }), feeds: (s.sec || []).map((sid) => ((C[sid] || [])[0] || {}).k).filter(Boolean) }); delete o.sec; if (LEC[o.id]) o.lectura = JSON.parse(JSON.stringify(LEC[o.id])); return o; });
    const ordenA = steps.map((s) => s.id), VD = (window.SIRIUS_PRESENCIAL || {}).video360; if (VD && (VD.formularios || []).indexOf('f5') >= 0 && !steps.some((q) => q.id === VD.id)) { const pv = Object.assign({}, VD); delete pv.formularios; steps.push(JSON.parse(JSON.stringify(pv))); } /* VD-1 · SQL 141: el paso «Video 360°» (fuera del recorrido ordenA) */
    return { n: VER, estado: 'Vigente', desde: '2026-11-20', vigenteDesde: '2026-11-20', by: 'Andrea Salazar', motivo: 'Autoinspección de equipos', secs, steps, ordenA }; };
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (!r || !(ESC[esc0()] || (esc0() === 'valoresreglas' && /[?&]fvista=equipo\b/.test(location.search)) /* VR-1: la vista de equipo de la escena valoresreglas */ || /^rg6a/.test(esc0()) /* RG-6a: Equipo y maquinaria en la base simulada (Ramos que atiende y la cobertura) */)) return r; const T = tplEM(); if (!T) return r;
    r.formularios.push({ id: 'f5', name: 'Equipo y maquinaria', tipo: 'Ramos Generales', alcance: 'Equipo y maquinaria', tipoObjeto: 'Equipo móvil', ramos: (Array.isArray(T.ramos) ? T.ramos : ['Equipo y maquinaria']).slice() /* RG-6a · SQL 223 */, versions: [version(T)] }); r.vigentes.f5 = VER; return r; };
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
    if (UB.indexOf(escena) >= 0) { /* UB-1 · DEC-319: fotos con GPS en El Coca (vía Auca); la base crea el valor con su mediana, origen «Fotos» y sin dirección */
      ev.forEach((e, i) => { e.gps = [+(-0.4786 + ((i % 3) - 1) * 0.0004).toFixed(6), +(-76.9806 + ((i % 4) - 1.5) * 0.0003).toFixed(6)]; e.precision = 8 + (i % 5); });
      const fotos = ev.filter((e) => e.tipoArchivo === 'foto'), mdn = (a) => { const s = a.slice().sort((x, y) => x - y), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }, med = [+mdn(fotos.map((e) => e.gps[0])).toFixed(6), +mdn(fotos.map((e) => e.gps[1])).toFixed(6)];
      inf.respuestas.em_ubicacion_inspeccion = { valor: { punto: med, direccion: '', ciudad: '', canton: '', provincia: '', precision: 10, origen: 'Fotos', fotos: fotos.length, porConfirmar: false }, org: 'Sistema' };
      if (escena === 'ubiequipoeditado') { /* ya se guardó una ubicación y una persona escribió el lugar de trabajo */
        inf.respuestas.em_ubicacion_inspeccion = { valor: { punto: [-0.4628, -76.9866], direccion: 'Av. 9 de Octubre y Alejandro Labaka, El Coca', ciudad: '2201', canton: 'Francisco de Orellana', provincia: 'Orellana', precision: null, origen: 'Búsqueda', fotos: fotos.length, porConfirmar: false }, org: 'Back-office' };
        inf.respuestas.em_lugar_trabajo = R('Campamento Vía Auca, bodega 2', 'Back-office'); } }
    const hist = [{ hora: '2026-11-25T16:20', accion: 'Autoinspección recibida', detalle: ev.length + ' evidencias · Montacargas Toyota 8FGCU25', actor: 'Marcelo Ortiz', rol: 'Cliente' }, { hora: '2026-11-24T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
    const out = { usuario: X.usuario, casos: [c], detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {} };
    out.eventos[ID] = hist; out.evidencias[ID] = ev; out.controles[ID] = escena === 'aseequipo' ? [{ id: 'ctl-eq-1', tipo: 'Lectura: número de serie de la placa del fabricante con confianza baja (78 %)', severidad: 'Media', detalle: { paso: 'eq_placa_fabricante' }, estado: 'Pendiente', comentario: '', hora: '2026-11-25T16:30' }] : [];
    if (escena === 'aseequipoexterno') { /* AS-1 · DEC-143: Presencial de un inspector externo; lo completa él en su vista (sin responsable de autoinspección) */ const CP = window.SIRIUS_COMPLETADO, U = CP && CP.cxSim ? CP.cxSim('recibida', 'independiente', 'independiente') : null;
      if (U) out.usuario = U.usuario; c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: 'Luis Andrade', origen: 'Coordinación', inicio: '2026-11-25T10:05', llegada: '2026-11-25T10:05', fin: '2026-11-25T11:20', quienRecibe: 'Paola Jácome' });
      Object.assign(c, { modalidad: 'Presencial', subestado: 'Informe recibido de la app', inspector: { nombre: 'Luis Andrade', tipo: 'Externo', agencia: '' }, criterioInspector: { valor: 'Enviar a calificación', comentario: 'Equipo con infraseguro; lo decide calificación.', por: 'Luis Andrade', hora: '25/11/26 · 11:20' } }); Object.keys(inf.respuestas).forEach((k) => { const r = inf.respuestas[k]; if (r && r.org === 'Cliente') r.org = 'Campo'; });
      delete inf.responsable; Object.assign(inf, { canal: 'Presencial', enviadoPor: 'Luis Andrade', enviadoEn: '2026-11-25T11:20' }); out.eventos[ID] = [{ hora: '2026-11-25T11:20', accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · Excavadora Caterpillar 320 GX', actor: 'Luis Andrade', rol: 'Inspector' }].concat(hist.slice(1)); } out.informes[ID] = [inf]; out.calificaciones[ID] = []; out.equipo = { escena: escena }; const evD = ev.find((x) => x.paso === 'eq_implemento') || ev[0]; if (A.cxEquipo && evD) A.cxEquipo.evidenciaDano = evD.id; /* EQ-2: la foto con un daño agregado en el visor (escena infequipocalc) */ return out; };
  // UB-1 · DEC-319: lo que responde la conexión simulada para la ubicación (direccionDe y buscarDireccion); la real usa OpenStreetMap.
  const DIR = [
    { texto: 'Vía Auca km 2, sector Unión Imbabureña, El Coca', ciudad: '2201', punto: [-0.4789, -76.9805] },
    { texto: 'Av. 9 de Octubre y Alejandro Labaka, El Coca', ciudad: '2201', punto: [-0.4628, -76.9866] },
    { texto: 'Av. Napo y Rocafuerte, El Coca', ciudad: '2201', punto: [-0.4598, -76.9885] },
    { texto: 'Vía Auca km 4, junto a la estación de servicio, El Coca', ciudad: '2201', punto: [-0.4921, -76.9741] },
    { texto: 'Vía a Lago Agrio km 5, El Coca', ciudad: '2201', punto: [-0.4330, -76.9940] },
    { texto: 'Parque industrial, vía a Loreto km 4, El Coca', ciudad: '2201', punto: [-0.4660, -76.9560] }];
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const nrm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  A.cxUbicacion = { escenas: Object.keys(ESC), direcciones: DIR,
    direccionDe: function (lat, lng) { const p = [+lat, +lng]; let m = null; DIR.forEach((d) => { const k = km(p, d.punto); if (!m || k < m.k) m = { d, k }; }); const G = window.SIRIUS_GEOGRAFIA || {};
      if (m && m.k <= 1.5) return { texto: m.d.texto, ciudad: '2201', canton: 'FRANCISCO DE ORELLANA', provincia: 'ORELLANA', codProvincia: '22', punto: p, fuente: 'OpenStreetMap (simulado)', porConfirmar: m.k > 0.35 };
      const SUc = window.SiriusUbicacionCampo, cc = SUc ? SUc.cantonCercano(p) : null; return { texto: '', ciudad: cc ? cc.ciudad : '', canton: cc ? cc.canton : '', provincia: cc ? cc.provincia : '', codProvincia: cc ? cc.codProvincia : '', punto: p, fuente: 'OpenStreetMap (simulado)', porConfirmar: true }; },
    buscarDireccion: function (texto, cod) { const n = nrm(texto), pal = n.split(/[\s,;]+/).filter((w) => w.length > 2); if (n.length < 3) return [];
      const SU = window.SiriusUbicacion, todas = DIR.concat(SU && SU.DIRECCIONES ? SU.DIRECCIONES : []);
      return todas.filter((d) => { const t = nrm(d.texto); return t.includes(n) || (pal.length && pal.every((w) => t.includes(w))); }).slice(0, 6).map((d) => ({ texto: d.texto, ciudad: d.ciudad, punto: d.punto ? d.punto.slice() : null })); } };
  // PE-2b · DEC-310: PDF de Equipo con la conexión. pdfeqcx (caso 50084 · Presencial de Mauricio Endara, informe completado y enviado a calificación: el PDF sale en BORRADOR),
  // pdfeqcxfinal (el mismo caso calificado Asegurable por Daniela Ruiz: PDF final con el código que registra la base) y pdfeqcxflota (caso 50085 con dos equipos: «Equipo 1 de 2»).
  const PDFE = { pdfeqcx: '50084', pdfeqcxfinal: '50084', pdfeqcxflota: '50085', pdfeqcxbase: '50086' };
  const simEq = A.cxSim;
  A.cxSim = function (escena) { const out = simEq(escena); if (!PDFE[escena] || !out || !out.casos || !out.casos[0]) return out;
    const c = out.casos[0], ID = c.id, RID = ID + '-E1', inf = (out.informes[ID] || [])[0], ev = out.evidencias[ID] || [], fin = escena === 'pdfeqcxfinal', DR = 'Daniela Ruiz', INS = 'Mauricio Endara';
    ev.forEach((e, i) => { e.gps = [+(-0.4786 + ((i % 3) - 1) * 0.0004).toFixed(6), +(-76.9806 + ((i % 4) - 1.5) * 0.0003).toFixed(6)]; e.precision = 8 + (i % 5); e.canal = 'App del inspector'; e.dispositivo = 'App del inspector · Samsung A54'; });
    const fotos = ev.filter((e) => e.tipoArchivo === 'foto').length;
    Object.assign(c, { orden: 'EMI-2026-1190' + ID.slice(-2), modalidad: 'Presencial', subestado: '', ciudad: 'Francisco de Orellana', sucursal: 'Quito', estado: fin ? 'Inspeccionado' : 'Pendiente calificación' });
    c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', inspector: INS, origen: 'Coordinación', inicio: '2026-11-25T10:05', llegada: '2026-11-25T10:05', fin: '2026-11-25T11:20', quienRecibe: 'Paola Jácome', lugar: { direccion: 'Vía Auca km 2, sector Unión Imbabureña', ciudad: 'Francisco de Orellana' } });
    const reE = (f) => f ? { estado: 'Inspeccionado', corta: 'Inspeccionado', badge: 'success', fase: 5, veredicto: 'Asegurable' } : { estado: 'Pendiente calificación', corta: 'Por calificar', badge: 'warning', fase: 4, veredicto: null };
    c.riesgos = [Object.assign({}, c.riesgos[0], { estado: reE(fin).estado, riesgo_estado: reE(fin), visita: { n: 1, estado: 'Realizada', inicio: '2026-11-25T10:05', inspector: INS } }, fin ? { aseg: 'Asegurable' } : {})];
    const R = (valor, org) => ({ valor: valor, org: org || 'Campo' });
    Object.assign(inf, { estado: 'Completo', canal: 'Presencial', enviadoPor: INS, enviadoEn: '2026-11-25T11:20', completadoPor: DR, completadoEn: '2026-11-26T10:15',
      decision: { tipo: 'enviar', criterio: 'Enviar a calificación', motivo: 'Infraseguro: asegurado al 67 % del VRN', por: DR, rol: 'Ejecutivo de inspecciones', hora: '2026-11-26T10:15' } }); delete inf.responsable;
    Object.assign(inf.respuestas, { em_uso: R('Propio'), em_actividad: R('Construcción'), em_horas_dia: R('8'), em_operador: R('Propio'), em_pernocta: R('Patio cerrado'), em_lugar_trabajo: R('Vía Auca km 2, sector Unión Imbabureña, El Coca'),
      em_matricula: R('Sí'), em_numero_matricula: R('ORE-EQ-2020-0417'), em_licencia: R('Sí'), em_tipo_licencia: R('E'), em_vigencia_licencia: R('15/06/2028'), em_bitacora: R('Sí'), em_preventivo: R('Sí'), em_frecuencia: R('250'), em_ultimo_mantenimiento: R('02/10/2026'),
      em_extintor: R('Sí'), em_vigencia_extintor: R('20/03/2027'), em_gps: R('No'), em_alarma_retroceso: R('Sí'), em_rops: R('Sí'), em_vrn_fuente: R('Cotización'), em_vrn_evidencia: R('Cotización Ferreyros 14/11/2026'),
      em_componentes: R([{ Componente: 'Motor', Estado: 'Bueno', 'Observación': '' }, { Componente: 'Sistema hidráulico', Estado: 'Regular', 'Observación': 'Fuga leve en el cilindro del brazo' }, { Componente: 'Neumáticos u orugas', Estado: 'Bueno', 'Observación': '' }, { Componente: 'Cabina y vidrios', Estado: 'Bueno', 'Observación': '' }, { Componente: 'Implemento', Estado: 'Bueno', 'Observación': '' }, { Componente: 'Estructura y chasis', Estado: 'Bueno', 'Observación': '' }, { Componente: 'Sistema eléctrico', Estado: 'Bueno', 'Observación': '' }]),
      em_decision_inspector: R('Enviar a calificación'), em_cobertura: R('Todo riesgo de equipo y maquinaria'), em_motivos_envio_calificacion: R('Infraseguro mayor a 10 %, Criterio del inspector'), em_motivo_envio_detalle: R('Asegurado al 67 % del VRN; el cliente evalúa subir la suma asegurada.'),
      em_condiciones: R('Instalar dispositivo de rastreo GPS, Actualizar la suma asegurada al VRN'), em_condiciones_plazo: R('30'), em_observacion_general: R('Equipo en buen estado general; fuga leve en el sistema hidráulico.'),
      em_ubicacion_inspeccion: { valor: { punto: [-0.4786, -76.9806], direccion: 'Vía Auca km 2, sector Unión Imbabureña, El Coca', ciudad: '2201', canton: 'Francisco de Orellana', provincia: 'Orellana', precision: 10, origen: 'Fotos', fotos: fotos, porConfirmar: false }, org: 'Sistema' } });
    delete inf.respuestas.em_suma_asegurada; inf.respuestas.em_suma_asegurada = R('100000', 'solicitud');
    out.eventos[ID] = [{ hora: '2026-11-26T10:15', accion: 'Informe completado', detalle: 'Enviado a calificación · Excavadora Caterpillar 320 GX', actor: DR, rol: 'Ejecutivo de inspecciones' }, { hora: '2026-11-25T11:20', accion: 'Informe de inspección enviado desde la app', detalle: 'Presencial · Excavadora Caterpillar 320 GX', actor: INS, rol: 'Inspector' },
      { hora: '2026-11-25T10:05', accion: 'Visita iniciada', detalle: 'Presencial · Excavadora Caterpillar 320 GX', actor: INS, rol: 'Inspector' }, { hora: '2026-11-24T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
    out.calificaciones[ID] = [];
    if (fin) { out.calificaciones[ID] = [{ riesgo: RID, nivel: 1, veredicto: 'Asegurable', cobertura: 'Todo riesgo de equipo y maquinaria', resultado: 'Inspeccionado', observacion: 'Asegurable con las condiciones del informe.', por: DR, rol: 'Ejecutivo de inspecciones', hora: '2026-11-27T09:40' }];
      out.eventos[ID].unshift({ hora: '2026-11-27T09:40', accion: 'Calificación registrada', detalle: 'Asegurable · Excavadora Caterpillar 320 GX', actor: DR, rol: 'Ejecutivo de inspecciones' }); }
    if (escena === 'pdfeqcxflota') { /* dos equipos: la excavadora (E1) y una cargadora frontal (E2), un informe y sus fotos por equipo */ const RID2 = ID + '-E2', bien2 = 'Cargadora frontal Komatsu WA320 · serie KMTWA320C61847';
      c.bien = 'Excavadora Caterpillar 320 GX y Cargadora frontal Komatsu WA320'; c.riesgos[0] = Object.assign({}, c.riesgos[0], { label: 'Excavadora Caterpillar 320 GX' });
      c.riesgos.push(Object.assign({}, c.riesgos[0], { id: RID2, label: 'Cargadora frontal Komatsu WA320', detalle: 'Cargadora frontal · 2019' }));
      c.riesgosBase = [Object.assign({}, c.riesgosBase[0], { id: RID }), { id: RID2, descripcion: bien2, composicion: 'Equipo móvil', suma: 80000, datos: { tipoEquipo: 'Cargadora frontal', categoria: 'Construcción y minería', marca: 'KOMATSU', modelo: 'WA320', anio: '2019', serie: 'KMTWA320C61847', formulario: 'Equipo y maquinaria', implementos: [] } }];
      inf.riesgo = RID; inf.riesgoId = RID; const inf2 = JSON.parse(JSON.stringify(inf)); Object.assign(inf2, { riesgo: RID2, riesgoId: RID2 });
      Object.assign(inf2.respuestas, { em_tipo: R('Cargadora frontal', 'Cliente'), em_marca: R('KOMATSU', 'foto:eq_placa_fabricante'), em_modelo: R('WA320', 'foto:eq_placa_fabricante'), em_anio_fabricacion: R('2019', 'foto:eq_placa_fabricante'), em_serie_chasis: R('KMTWA320C61847', 'foto:eq_placa_fabricante'),
        em_horometro: R('6100', 'foto:eq_tablero'), em_suma_asegurada: R('80000', 'solicitud'), em_vrn: R('120000'), em_gps: R('Sí'), em_gps_proveedor: R('Hunter'), em_motivos_envio_calificacion: R('Infraseguro mayor a 10 %'), em_motivo_envio_detalle: R(''), em_condiciones: R('Actualizar la suma asegurada al VRN'), em_averias: R([]) });
      out.informes[ID] = [inf, inf2];
      const ev2 = ev.map((e, i) => Object.assign({}, e, { id: 'eq2-' + (i + 1), riesgo: RID2, gps: [+(-0.4801 + ((i % 3) - 1) * 0.0003).toFixed(6), +(-76.9789 + ((i % 4) - 1.5) * 0.0003).toFixed(6)] })); ev.forEach((e) => { e.riesgo = RID; }); out.evidencias[ID] = ev.concat(ev2);
      inf2.respuestas.em_ubicacion_inspeccion = { valor: { punto: [-0.4801, -76.9789], direccion: 'Vía Auca km 2, sector Unión Imbabureña, El Coca', ciudad: '2201', canton: 'Francisco de Orellana', provincia: 'Orellana', precision: 9, origen: 'Fotos', fotos: fotos, porConfirmar: true }, org: 'Sistema' }; }
    return out; };
  // PE-2c · DEC-310 · DEC-320: pdfeqcxbase (caso 50086, como el 50078 de la base): Formularios publica «Equipo y maquinaria» v4 con nombres propios de la base
  // y sin «Condiciones y recomendaciones» (SQL 119); el informe se tomó con esa versión y todavía guarda condiciones de antes (no se imprimen); el avalúo llega como
  // «291755.66»; lo determinó al completar un Administrador sin facultad ni responsable conocidos (la base manda «Sin facultad» de «Sin responsable»).
  const BASE = 'pdfeqcxbase', VERB = 4, NOMB = { em_horas_dia: 'Horas de trabajo por día', em_vigilancia: 'Vigilancia donde pernocta' };
  const formB = A.formularios;
  A.formularios = function (E) { const r = formB(E); if (esc0() !== BASE || !r || !Array.isArray(r.formularios)) return r; const f = r.formularios.find((x) => x.id === 'f5'); if (!f || !f.versions || !f.versions.length) return r;
    const v = JSON.parse(JSON.stringify(f.versions[f.versions.length - 1])); Object.assign(v, { n: VERB, desde: '2026-11-28', vigenteDesde: '2026-11-28', motivo: 'SQL 119: Asegurabilidad sin «Condiciones y recomendaciones»' });
    (v.secs || []).forEach((s) => { s.fields = (s.fields || []).filter((x) => !/^em_condiciones/.test(x.key)); s.fields.forEach((x) => { if (NOMB[x.key]) x.label = NOMB[x.key]; }); });
    f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v); r.vigentes.f5 = VERB; return r; };
  const simB = A.cxSim;
  A.cxSim = function (escena) { const out = simB(escena); if (escena !== BASE || !out || !out.casos || !out.casos[0]) return out;
    const c = out.casos[0], ID = c.id, inf = (out.informes[ID] || [])[0], AD = 'David Alejandro Mena', R = (valor, org) => ({ valor: valor, org: org || 'Campo' }); if (!inf) return out;
    Object.assign(c, { asegurado: 'Velastegui Astudillo Edison', ident: '1709402125001', bien: 'Montacargas KOMATSU D65PX-16 · serie 81716', estado: 'Inspeccionado', ciudad: 'Ambato' });
    c.riesgos = [Object.assign({}, c.riesgos[0], { label: 'Montacargas KOMATSU D65PX-16', detalle: 'Montacargas · 2014', estado: 'Inspeccionado', riesgo_estado: { estado: 'Inspeccionado', corta: 'Inspeccionado', badge: 'success', fase: 5, veredicto: 'Asegurable' }, aseg: 'Asegurable' })];
    c.riesgosBase = [Object.assign({}, c.riesgosBase[0], { descripcion: 'Montacargas KOMATSU D65PX-16 · serie 81716', suma: 15000, datos: { tipoEquipo: 'Montacargas', categoria: 'Construcción y minería', marca: 'KOMATSU', modelo: 'D65PX-16', anio: '2014', serie: '81716', formulario: 'Equipo y maquinaria', implementos: [] } })];
    Object.assign(inf, { plantillaVersion: VERB, completadoPor: AD, completadoEn: '2026-11-29T07:21', responsable: 'Sin responsable',
      decision: { tipo: 'determinar', criterio: 'Determinar como asegurable', motivo: '', por: AD, rol: '', hora: '2026-11-29T07:21', facultad: { dentro: false, fac: 'Sin facultad', origen: 'Sin responsable' } } });
    Object.assign(inf.respuestas, { em_tipo: R('Montacargas', 'Cliente'), em_categoria: R('Construcción y minería', 'Cliente'), em_marca: R('KOMATSU'), em_modelo: R('D65PX-16'), em_anio_fabricacion: R('2014'), em_anio_servicio: R('2014'), em_serie_chasis: R('81716'), em_color: R('VERDE'), em_horometro: R('952'),
      em_suma_asegurada: R('15000', 'solicitud'), em_vrn: R('25000'), em_vrn_fuente: R('Factura de equipo nuevo'), em_vrn_evidencia: R(''),
      em_matricula: R('Sí'), em_numero_matricula: R('TAB-2014-0952'), em_anio_matricula: R('2026'), em_propietario: R('VELASTEGUI ASTUDILLO EDISON'), em_identificacion_propietario: R('1709402125001'), em_avaluo_matricula: R('291755.66'),
      em_uso: R('Propio'), em_actividad: R('Construcción'), em_lugar_trabajo: R('Construcción en Ambato'), em_pernocta: R('Patio cerrado'), em_traslados: R('Cama baja'), em_horas_dia: R('4'), em_turnos: R('2'), em_operador: R('Propio'), em_experiencia_operador: R('5'), em_vigilancia: R('Guardia'),
      em_bitacora: R('Sí'), em_preventivo: R('Sí'), em_frecuencia: R('200'), em_ultimo_mantenimiento: R('01/11/2026'), em_mantenimiento_quien: R('Personal propio'), em_chequeo_previo: R('Sí'), em_extintor: R('No'), em_gps: R('No'), em_alarma_retroceso: R('No'), em_rops: R('Sí'),
      em_licencia: R('Sí'), em_tipo_licencia: R('B'), em_vigencia_licencia: R('27/12/2026'), em_permiso_operacion: R('Sí'), em_ficha_tecnica: R('No'),
      em_decision_inspector: R('Determinar como asegurable'), em_cobertura: R('Todo riesgo de equipo y maquinaria'),
      /* respuestas de antes de SQL 119: el formulario v4 ya no tiene estos campos y el PDF no los imprime */
      em_condiciones: R('Instalar dispositivo de rastreo GPS, Recargar o instalar extintor vigente'), em_condiciones_plazo: R('30'), em_condiciones_detalle: R('5') });
    delete inf.respuestas.em_motivos_envio_calificacion; delete inf.respuestas.em_motivo_envio_detalle; delete inf.respuestas.em_vigencia_extintor;
    out.calificaciones[ID] = [];
    out.eventos[ID] = [{ hora: '2026-11-29T07:21', accion: 'Informe completado', detalle: 'Determinado como Asegurable · Montacargas KOMATSU D65PX-16', actor: AD, rol: 'Administrador' }].concat((out.eventos[ID] || []).slice(1));
    return out; };
  // EQ-3 · DEC-327: cxinfeqflota. La solicitud «Caterpilar 250» con cantidad 3 creó 3 bienes (SQL 109); con la autoinspección V25.1 cada equipo se envía por separado
  // y la base guarda un informe por equipo con su riesgo y sus fotos unidas a ese bien. El 1 envió su autoinspección (informe «Datos de campo», con campos de la lectura
  // de la placa del fabricante y del tablero); el 2 y el 3 tienen el enlace enviado (el 2 ya subió 2 fotos sin enviar: no son del equipo 1). Las acciones del informe
  // y de la calificación llevan riesgo («50085-E1») y la base guarda solo el informe de ese equipo (r0b).
  const FLOTA = 'cxinfeqflota';
  const simF = A.cxSim;
  A.cxSim = function (escena) { const out = simF(escena); if (escena !== FLOTA || !out || !out.casos || !out.casos[0]) return out;
    const c = out.casos[0], ID = c.id, inf = (out.informes[ID] || [])[0], ev = out.evidencias[ID] || [], N = 3, REF = 'Caterpilar 250', nom = (k) => REF + ' · ' + k + ' de ' + N, rid = (k) => ID + '-E' + k, R = (valor, org, conf) => Object.assign({ valor: valor, org: org }, conf ? { conf: conf } : {}); if (!inf) return out;
    Object.assign(c, { orden: 'EMI-2026-119085', asegurado: 'Constructora Vial Andes S.A.', ident: '1791884720001', contacto: { nombre: 'Paola Jácome', cel: '0991230078' }, estado: 'En coordinación', subestado: '',
      bien: [1, 2, 3].map(nom).join(', ') });
    c.visita = Object.assign({}, c.visita, { modalidad: 'Autoinspección', fin: '2026-11-25T16:20' });
    c.riesgos = [1, 2, 3].map((k) => ({ id: rid(k), label: nom(k), detalle: 'Excavadora · CATERPILLAR 250', cobertura: 'Todo riesgo', estado: k === 1 ? 'Informe por completar' : 'Enlace enviado',
      visita: k === 1 ? { n: 1, estado: 'Realizada', modalidad: 'Autoinspección', inicio: '2026-11-25T15:58' } : { n: k, estado: 'Enlace enviado', modalidad: 'Autoinspección', inicio: null } }));
    c.visitasBase = [1, 2, 3].map((k) => ({ n: k, modalidad: 'Autoinspección', estado: k === 1 ? 'Realizada' : 'Enlace enviado', riesgos: [rid(k)], inicio: k === 1 ? '2026-11-25T15:58' : null, fin: k === 1 ? '2026-11-25T16:20' : null,
      enlace: { estado: k === 1 ? 'Usado' : 'Vigente', enviadoEn: '2026-11-24T11:02', destino: '0991230078' } })); /* una autoinspección (un enlace) por equipo */
    c.riesgosBase = [1, 2, 3].map((k) => ({ id: rid(k), descripcion: nom(k), composicion: 'Equipo móvil', suma: 85000, datos: { tipoEquipo: 'Excavadora', categoria: 'Construcción y minería', marca: 'CATERPILLAR', modelo: '250', anio: '', serie: '', motor: '', referenciaEquipo: nom(k), cantidad: 1, formulario: 'Equipo y maquinaria', implementos: [] } }));
    Object.assign(inf, { riesgo: rid(1), riesgoId: rid(1), estado: 'Datos de campo', enviadoPor: 'Paola Jácome', enviadoEn: '2026-11-25T16:20', canal: 'Autoinspección' });
    inf.respuestas = { em_categoria: R('Construcción y minería', 'Cliente'), em_tipo: R('Excavadora', 'Cliente'), em_marca: R('CATERPILLAR', 'foto:eq_placa_fabricante', 0.95), em_modelo: R('250', 'foto:eq_placa_fabricante', 0.9),
      em_anio_fabricacion: R('2021', 'foto:eq_placa_fabricante', 0.88), em_serie_chasis: R('CAT0250DKX1007731', 'foto:eq_placa_fabricante', 0.84), em_horometro: R('1840', 'foto:eq_tablero', 0.92), em_color: R('AMARILLO', 'Cliente'),
      em_uso: R('Propio', 'Cliente'), em_actividad: R('Construcción', 'Cliente'), em_pernocta: R('Patio cerrado', 'Cliente'), em_suma_asegurada: R('85000', 'solicitud') };
    ev.forEach((e) => { e.riesgo = rid(1); });
    const ev2 = ev.filter((e) => /eq_placa_fabricante|eq_frontal|eq_lateral/.test(String(e.paso))).slice(0, 2).map((e, i) => Object.assign({}, e, { id: 'eq2-' + (i + 1), riesgo: rid(2), hora: '26/11/26 · 09:1' + i, url: svg('Equipo 2 · ' + (e.pasoNombre || e.paso), '#6B4E2E') }));
    out.evidencias[ID] = ev.concat(ev2.length ? ev2 : ev.slice(0, 2).map((e, i) => Object.assign({}, e, { id: 'eq2-' + (i + 1), riesgo: rid(2), url: svg('Equipo 2', '#6B4E2E') })));
    out.informes[ID] = [inf]; out.calificaciones[ID] = []; out.r0b = true;
    out.eventos[ID] = [{ hora: '2026-11-26T09:11', accion: 'Fotos recibidas (sin enviar)', detalle: '2 fotos · ' + nom(2), actor: 'Paola Jácome', rol: 'Cliente' }, { hora: '2026-11-25T16:20', accion: 'Autoinspección recibida', detalle: ev.length + ' evidencias · ' + nom(1), actor: 'Paola Jácome', rol: 'Cliente' },
      { hora: '2026-11-24T11:02', accion: 'Enlace de autoinspección enviado', detalle: 'Un enlace por equipo · ' + [1, 2, 3].map(nom).join(', '), actor: 'Andrea Salazar', rol: 'Coordinador de inspecciones' }, { hora: '2026-11-24T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión · 1 equipo con cantidad 3', actor: 'BPM de Emisión', rol: 'Sistema' }];
    return out; };
  // EQ-3: en cxinfeqflota la base simulada guarda el informe, la decisión y la calificación del equipo que viene en riesgo (la misma regla r0b de varios vehículos).
  A.aplicar = function (X, tipo, d) { const CC = window.SIRIUS_CX_COORD; if (!X || !X.r0b || !X.equipo || X.equipo.escena !== FLOTA || !CC || !CC.aplicar) return null;
    return ['completarInforme', 'guardarInforme', 'devolverCoordinacion', 'calificar'].indexOf(tipo) >= 0 ? CC.aplicar(X, tipo, d) : null; };
  // documentoRegistrar de la base simulada para estos casos: código de 8 caracteres de la huella, con el estado y el veredicto de riesgo_estado del equipo.
  const regEq = function (X, d) { const c = ((X && X.casos) || []).find((k) => String(k.id) === String((d || {}).caso)), r = c ? (c.riesgos || []).find((x) => String(x.id) === String((d || {}).riesgo)) : null;
    if (!c || !r) return Promise.resolve({ ok: false, mensaje: 'La base no encontró el equipo del documento.' }); const re = r.riesgo_estado || {}, cod = String(d.huella || '').slice(0, 8).toUpperCase(), pre = /resumen/.test(String(d.documento)) ? 'RV' : 'IV', eq = String(d.riesgo).slice(String(c.id).length + 1);
    return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + c.id + '-' + eq + '-' + cod, generadoEn: '2026-11-28T10:30', por: ((X.usuario || {}).nombre) || '', estado: re.estado || r.estado || '', veredicto: re.veredicto || null }); };
  A.cxEquipo = { documentoRegistrar: regEq, escenas: Object.keys(ESC), caso: ID, plantillaClave: CLAVE, version: VER, casos: { infequipocalc: '50078', infequipoimpl: '50079', aseequipo: '50080', aseequipolimite: '50081', aseequipoexterno: '50082', ubiequipo: '50083', ubiequipomodal: '50083', ubiequipoguardado: '50083', ubiequipoeditado: '50083', pdfeqcx: '50084', pdfeqcxfinal: '50084', pdfeqcxflota: '50085', pdfeqcxbase: '50086', cxinfeqflota: '50085', cxinfimpl: '50087' }, evidenciaDano: '' };
})();
