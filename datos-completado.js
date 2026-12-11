// SIRIUS · Completado del informe por responsable (v1.1 · etapa RC-1 · DEC-353; v1.0 · provisional · etapa P-6e-2 · 18/10/2026)
// RC-1 · DEC-353 (aprobado por David): ningún inspector completa en el celular; todo informe se completa en el back-office. SQL 147: cada regla acepta
//   tipoInspector ('agencia' | 'independiente' | 'interno'; sin él o 'Cualquiera' = cualquiera) y los destinos 'suAgencia' (Control de calidad de la agencia
//   del inspector) y 'mismoInspector', además de 'interno', 'agencia' (+ agencia) e 'independiente' (+ inspector). Reglas iniciales: 1 agencia → suAgencia ·
//   2 interno → mismoInspector · 3 independiente → interno; luego las que hubiera; por defecto, interno. En la base, 'suAgencia' queda como agencia = la del
//   inspector y 'mismoInspector' como independiente = el mismo inspector (informes[].responsable). Su agencia y el mismo inspector no cobran el completado.
// Decisión DEC-207: quién completa el informe cuando no hay inspector en sitio (autoinspección y, después, otras modalidades).
//   · Presencial no cambia: completa quien inspeccionó (DEC-180, DEC-198).
//   · Interno (por defecto): el calificador (Ejecutivo de inspecciones o Administrador) completa y califica en un solo paso; sin honorario.
//   · Agencia: su Control de calidad completa con «Ya los vi» (DEC-198); el caso pasa a «Pendiente calificación»; honorario «Completado de informe» con la tarifa de esa agencia.
//   · Inspector independiente: completa él; pasa a «Pendiente calificación»; honorario «Completado de informe» con su tarifa.
// Aquí viven: las reglas iniciales (orden, criterios y destino), el destino por defecto, los textos de la pantalla y la conexión simulada de las escenas
// autorecibida, autointerno, autotercero y reasignar. La versión publicada con motivo sale de Administración › Flujo › «Completado del informe» y se
// entrega a la base como SIRIUS_COMPLETADO = { version, reglas, porDefecto }. Las tarifas «Completado de informe» viven en SIRIUS_HONORARIOS
// (cambios.completado de cada tarifario de agencia o de inspector independiente) y se publican en SIRIUS_HONORARIOS.completadoInforme.
// Con la conexión, cada informe trae responsable = { tipo: 'interno'|'agencia'|'independiente', agencia, usuario, regla, asignadoEn }.
window.SIRIUS_COMPLETADO = {
  version: 1, vigencia: 'Provisional',
  // Criterios en blanco (null) = cualquiera. sumaMax: la regla aplica si la suma asegurada es igual o menor (null = sin tope).
  reglas: [
    { tipoInspector: 'agencia', ramo: null, modalidad: null, sucursal: null, sumaMax: null, destino: 'suAgencia', agencia: null, inspector: null, plazoHoras: 24 }, // RC-1 · DEC-353
    { tipoInspector: 'interno', ramo: null, modalidad: null, sucursal: null, sumaMax: null, destino: 'mismoInspector', agencia: null, inspector: null, plazoHoras: 24 },
    { tipoInspector: 'independiente', ramo: null, modalidad: null, sucursal: null, sumaMax: null, destino: 'interno', agencia: null, inspector: null, plazoHoras: 24 },
    { ramo: null, modalidad: 'Autoinspección', sucursal: 'Guayaquil', sumaMax: null, destino: 'independiente', agencia: null, inspector: 'Luis Andrade', plazoHoras: 24 },
    { ramo: null, modalidad: 'Autoinspección', sucursal: 'Cuenca', sumaMax: 60000, destino: 'agencia', agencia: 'eurosurvey', inspector: null, plazoHoras: 24 },
  ],
  porDefecto: { destino: 'interno', plazoHoras: 24 },
  // ---------- Textos y catálogos de la pantalla ----------
  // RC-1 · DEC-353: los cinco destinos (orden de la pantalla). suAgencia y mismoInspector no generan honorario.
  destinos: [
    { id: 'interno', nombre: 'Ejecutivo de inspecciones (interno)', corto: 'Ejecutivo de inspecciones', desc: 'Lo completa el equipo de Ejecutivos de inspecciones (y el Administrador). Sin honorario.' },
    { id: 'suAgencia', nombre: 'Su agencia', corto: 'Su agencia', desc: 'Lo completa el Control de calidad de la agencia del inspector que hizo la visita. Sin honorario.', delInspector: true },
    { id: 'mismoInspector', nombre: 'El mismo inspector', corto: 'El mismo inspector', desc: 'Lo completa en el back-office el inspector que hizo la visita. Sin honorario.', delInspector: true },
    { id: 'agencia', nombre: 'Una agencia', corto: 'Una agencia', desc: 'Lo completa el Control de calidad de la agencia que elijas. Se paga su tarifa «Completado de informe».' },
    { id: 'independiente', nombre: 'Un inspector', corto: 'Un inspector', desc: 'Lo completa el inspector que elijas. Se paga su tarifa «Completado de informe».' },
  ],
  // RC-1: condición «Tipo de inspector» (el de la visita). En autoinspección no hay inspector.
  tiposInspector: [{ id: '', nombre: 'Cualquiera' }, { id: 'agencia', nombre: 'De agencia' }, { id: 'independiente', nombre: 'Independiente' }, { id: 'interno', nombre: 'Interno' }],
  // Modalidades que se pueden poner en una regla y las que no tienen inspector en sitio (donde «Su agencia» y «El mismo inspector» no aplican).
  modalidades: ['Presencial', 'Virtual guiada', 'Autoinspección'],
  sinInspector: ['Autoinspección'],
  intro: 'Define quién completa el informe en el back-office (DEC-353: ningún inspector completa en el celular). Las reglas se revisan de arriba abajo y gana la primera que coincide; la última es el destino por defecto.',
  avisoSinInspector: 'En autoinspección no hay inspector: esta regla no aplica y sigue la siguiente',
  notaHonorario: 'Su agencia y el mismo inspector no generan honorario de completado; una agencia o un inspector asignados sí (tarifa de Honorarios)',
  // Campos que solo usa la pantalla: no viajan a la base al publicar (lo demás que traiga SIRIUS_COMPLETADO se conserva).
  soloPantalla: ['destinos', 'tiposInspector', 'modalidades', 'sinInspector', 'intro', 'avisoSinInspector', 'notaHonorario', 'soloPantalla', 'probador', 'horasNota', 'motivoEjemplo', 'cxEscenas', 'cxSim', 'cxTipos', 'vigencia'],
  probador: { ramo: 'Vehículos', modalidad: 'Autoinspección', sucursal: 'Guayaquil', suma: 18500, tipoInspector: '' },
  horasNota: 'El plazo corre en horas hábiles desde que llega el informe (fin de la visita o envío de la autoinspección).',
  motivoEjemplo: 'Ej. Las autoinspecciones de Guayaquil las completa un independiente para bajar la carga interna',
  // ---------- Conexión simulada de las escenas (el caso 30010 de autoinspección) ----------
  // Escena → [momento del caso, responsable, usuario]. Se arma como lo entrega la conexión: casos (estado y subestado de la base), eventos, evidencias
  // (con tipoArchivo y canal «Autoinspección») e informes con responsable. Momentos: enlace · curso · recibida · completado · calificado.
  cxEscenas: { autorecibida: ['recibida', 'interno', 'ejecutivo'], autointerno: ['recibida', 'interno', 'ejecutivo'], autotercero: ['recibida', 'agencia', 'cc'], reasignar: ['recibida', 'interno', 'coordinador'],
    // RC-1 · DEC-353: [momento, —, usuario, 'tipos'] → tres casos presenciales en «Informe por completar», uno por tipo de inspector, con su responsable de la base.
    rcbandeja: ['recibida', '', 'admin', 'tipos'], rcindep: ['recibida', '', 'ejecutivo', 'tipos'], rcagencia: ['recibida', '', 'coordinador', 'tipos'], rcinterno: ['recibida', '', 'interno', 'tipos'],
    // HF-1 · informereactlento: como rcinterno (Cristian Vaca, inspector interno, completa su 30013) o, con ?fcomo=interno, como rcindep (Daniela Ruiz, interna, completa 30012).
    informereactlento: ['recibida', '', (function () { try { return new URLSearchParams(location.search).get('fcomo') === 'interno' ? 'ejecutivo' : 'interno'; } catch (e) { return 'interno'; } })(), 'tipos'] },
  cxSim: function (momento, quien, rol, tipos) {
    if (tipos === 'tipos') return this.cxTipos(rol);
    momento = momento || 'recibida'; quien = quien || 'interno'; rol = rol || 'ejecutivo';
    var enc = function (s) { return 'data:image/svg+xml;utf8,' + encodeURIComponent(s); };
    var foto = function (t, c1, c2) { return enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="158" text-anchor="middle" font-family="Arial" font-size="22" fill="#fff">' + t + '</text></svg>'); };
    var doc = function (t) { return enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#F4F6FA"/><rect x="60" y="24" width="280" height="252" rx="6" fill="#fff" stroke="#B8C2D4"/><rect x="84" y="52" width="150" height="10" fill="#9AA8C0"/><rect x="84" y="78" width="232" height="6" fill="#D4DBE8"/><rect x="84" y="94" width="232" height="6" fill="#D4DBE8"/><rect x="84" y="110" width="190" height="6" fill="#D4DBE8"/><text x="200" y="230" text-anchor="middle" font-family="Arial" font-size="18" fill="#52617D">' + t + '</text></svg>'); };
    var hora = function (m) { return '16/10/26 · 17:' + (m < 10 ? '0' + m : m); };
    var ev = function (id, paso, t, c1, c2, m, extra) { return Object.assign({ id: id, paso: paso, url: foto(t, c1, c2), hora: hora(m), canal: 'Autoinspección', tipoArchivo: 'foto', validacion: { vertical: true, encuadre: true, luz: true, nitidez: true, reflejo: true }, gps: [-0.1807, -78.4678], precision: 12, dispositivo: 'Celular del cliente · navegador' }, extra || {}); };
    var todas = [
      ev('au-01', 'exteriores_frontal', 'Frontal', '#3E6FA8', '#1E3A5F', 10), ev('au-02', 'exteriores_posterior', 'Posterior', '#4A7FB8', '#25476F', 12), ev('au-03', 'exteriores_lateral_izquierdo', 'Lateral izquierdo', '#5B8EC4', '#2B5280', 14),
      ev('au-04', 'exteriores_lateral_derecho', 'Lateral derecho', '#3E6FA8', '#1E3A5F', 16), ev('au-05', 'interiores_kilometraje', 'Kilometraje', '#6A7F96', '#34465C', 20, { lecturas: { km: { valor: '8420', conf: 0.93 } } }),
      Object.assign(ev('au-06', 'documentos_matricula_frontal', 'Matrícula', '#fff', '#fff', 24), { url: doc('Matrícula'), tipoArchivo: 'documento' }),
      Object.assign(ev('au-07', 'documentos_cedula_frontal', 'Cédula', '#fff', '#fff', 26), { url: doc('Cédula del titular'), tipoArchivo: 'documento' }),
      { id: 'au-08', tipo: 'video', tipoArchivo: 'video', paso: 'video_360', url: '', hora: hora(34), canal: 'Autoinspección', grados: 352, umbral: 300, duracion: 41, tamano: 18400000, dispositivo: 'Celular del cliente · navegador', gps: [-0.1807, -78.4678], precision: 12, validacion: {} },
    ];
    var recibida = { recibida: 1, completado: 1, calificado: 1 }[momento] === 1;
    var evidencias = momento === 'enlace' ? [] : momento === 'curso' ? todas.slice(0, 3) : todas;
    var resp = quien === 'agencia' ? { tipo: 'agencia', agencia: 'Eurosurvey S.A.', usuario: 'Patricia Andrade', regla: 'Regla 5 · Autoinspección · en Cuenca · hasta USD 60.000', asignadoEn: '2026-10-16T17:46' }
      : quien === 'independiente' ? { tipo: 'independiente', agencia: '', usuario: 'Luis Andrade', regla: 'Regla 4 · Autoinspección · en Guayaquil', asignadoEn: '2026-10-16T17:46' }
      : { tipo: 'interno', agencia: '', usuario: '', regla: 'Por defecto', asignadoEn: '2026-10-16T17:46' };
    var usuario = rol === 'cc' ? { nombre: 'Patricia Andrade', email: 'patricia.andrade@eurosurvey.com.ec', rol: 'Control de calidad (agencia)', roles: ['Control de calidad (agencia)'], tipoInspector: 'Agencia', agencia: 'Eurosurvey S.A.' }
      : rol === 'independiente' ? { nombre: 'Luis Andrade', email: 'luis.andrade@correo.com', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Externo', agencia: '' }
      : rol === 'coordinador' ? { nombre: 'Carolina Vega', email: 'carolina.vega@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones'] }
      : { nombre: 'Daniela Ruiz', email: 'daniela.ruiz@asur.ec', rol: 'Ejecutivo de inspecciones', roles: ['Ejecutivo de inspecciones'] };
    var terminal = momento === 'completado' ? (quien === 'interno' ? 'Inspeccionado' : 'Pendiente calificación') : momento === 'calificado' ? 'Inspeccionado' : '';
    var estado = momento === 'enlace' ? 'Agendada' : momento === 'curso' ? 'En curso' : terminal || 'Informe por completar';
    var sub = momento === 'enlace' ? 'Enlace enviado' : momento === 'curso' ? 'Autoinspección en curso' : momento === 'calificado' ? 'Calificado' : momento === 'completado' ? 'Informe completado' : 'Autoinspección recibida';
    var vis = { estado: momento === 'enlace' ? 'Agendada' : momento === 'curso' ? 'En curso' : 'Terminada', modalidad: 'Autoinspección', agendadoEn: '2026-10-16T09:30', origen: 'Cliente', inspector: '' };
    if (recibida) vis.fin = '2026-10-16T17:42';
    var caso = { id: '30010', orden: 'EMI-2026-118471', origen: 'BPM de Emisión', ramo: 'Vehículos', broker: 'Asesores Andinos', asegurado: 'Gabriela Salazar Ortiz', ident: '1712345678', placa: 'GSB4417', bien: 'Placa GSB4417, 2023', fecha: '2026-10-16', registrado: '2026-10-16T09:20', sucursal: quien === 'agencia' ? 'Cuenca' : quien === 'independiente' ? 'Guayaquil' : 'Quito', backoffice: 'Daniela Ruiz', estado: estado, subestado: sub, responsable: 'Daniela Ruiz', comercial: 'Carolina Vega', flujoVersion: 2, modalidad: 'Autoinspección',
      solicitud: { marca: 'Kia', modelo: 'Sportage', anio: 2023, placa: 'GSB4417' }, campos: { canal_venta: 'Bróker' }, contacto: { nombre: 'Gabriela Salazar', cel: '0991230045' }, dir: 'Av. República del Salvador N34-183, Quito', gps: [-0.1807, -78.4678], visita: vis };
    if (recibida && momento !== 'calificado') caso.vence = '2026-10-19T17:42';
    if (momento === 'calificado') Object.assign(caso, { aseg: 'Asegurable', cobertura: 'Todo riesgo' });
    var resp_txt = resp.tipo === 'agencia' ? 'Control de calidad de Eurosurvey' : resp.tipo === 'independiente' ? 'Luis Andrade (independiente)' : 'Interno · Ejecutivos de inspecciones';
    var hist = [{ hora: '2026-10-16T09:30', accion: 'Enlace de autoinspección enviado', detalle: 'Por WhatsApp al 0991230045', actor: 'Carolina Vega', rol: 'Coordinador de inspecciones' }];
    if (momento !== 'enlace') hist.push({ hora: '2026-10-16T17:05', accion: 'Autoinspección iniciada', detalle: 'El cliente abrió el enlace', actor: 'Gabriela Salazar', rol: 'Cliente' });
    if (recibida) hist.push({ hora: '2026-10-16T17:42', accion: 'Autoinspección enviada', detalle: '8 evidencias: 5 fotos, 2 documentos y 1 video de 360°', actor: 'Gabriela Salazar', rol: 'Cliente' }, { hora: '2026-10-16T17:46', accion: 'Responsable del completado asignado', detalle: resp_txt + ' · ' + resp.regla, actor: 'SIRIUS', rol: 'Sistema' });
    if (terminal) hist.push({ hora: '2026-10-18T19:10', accion: 'Informe completado', detalle: quien === 'interno' ? 'Completado y calificado en un paso · Asegurable · Todo riesgo' : 'Completado con «Ya los vi» · pasa a calificación', actor: quien === 'interno' ? 'Daniela Ruiz' : 'Patricia Andrade', rol: quien === 'interno' ? 'Ejecutivo de inspecciones' : 'Control de calidad (agencia)' });
    var inf = momento === 'enlace' || momento === 'curso' ? [] : [{ riesgo: '30010-V1', plantilla: 'Vehículos livianos · Autoinspección', plantillaClave: 'Vehículos livianos · Autoinspección', plantillaVersion: 1, estado: terminal ? 'Completo' : 'Datos de campo', enviadoEn: '2026-10-16T17:42', enviadoPor: 'Gabriela Salazar', canal: 'Autoinspección', responsable: resp,
      respuestas: { placa: { valor: 'GSB4417', org: 'foto:identificacion_placa_trasera', conf: 0.96 }, anio: { valor: '2023', org: 'solicitud' }, km: { valor: '8420', org: 'foto:interiores_kilometraje', conf: 0.93 }, veh_valor_asegurado_casco: { valor: '21900', org: 'solicitud' }, veh_valor_asegurado_extras: { valor: '0', org: 'solicitud' } } }];
    var cal = momento === 'calificado' || (momento === 'completado' && quien === 'interno') ? [{ riesgo: '30010-V1', nivel: 1, veredicto: 'Asegurable', cobertura: 'Todo riesgo', resultado: 'Aprobado', observacion: 'Completado y calificado en un solo paso.', por: 'Daniela Ruiz', rol: 'Ejecutivo de inspecciones', hora: '2026-10-18T19:10' }] : [];
    return { usuario: usuario, casos: [caso], detalles: {}, eventos: { '30010': hist }, evidencias: { '30010': evidencias }, controles: { '30010': [] }, informes: { '30010': inf }, calificaciones: { '30010': cal } };
  },
  // RC-1 · DEC-353: conexión simulada con un caso presencial por tipo de inspector, en «Informe por completar», y el responsable que asignó la base con las reglas iniciales:
  // 30011 Mauricio Endara (Eurosurvey) → regla 1, su agencia (agencia = Eurosurvey S.A.); 30012 Luis Andrade (independiente) → regla 3, Ejecutivo de inspecciones (interno);
  // 30013 Cristian Vaca (interno) → regla 2, el mismo inspector (independiente = Cristian Vaca). Usuario: admin, ejecutivo, coordinador, cc, independiente o interno.
  cxTipos: function (rol) {
    var enc = function (t, c1) { return 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="' + c1 + '"/><text x="200" y="158" text-anchor="middle" font-family="Arial" font-size="22" fill="#fff">' + t + '</text></svg>'); };
    var U = {
      admin: { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] },
      ejecutivo: { nombre: 'Daniela Ruiz', email: 'daniela.ruiz@asur.ec', rol: 'Ejecutivo de inspecciones', roles: ['Ejecutivo de inspecciones'] },
      coordinador: { nombre: 'Carolina Vega', email: 'carolina.vega@asur.ec', rol: 'Coordinador de inspecciones', roles: ['Coordinador de inspecciones'] },
      cc: { nombre: 'Patricia Andrade', email: 'patricia.andrade@eurosurvey.com.ec', rol: 'Control de calidad (agencia)', roles: ['Control de calidad (agencia)'], tipoInspector: 'Agencia', agencia: 'Eurosurvey S.A.' },
      independiente: { nombre: 'Luis Andrade', email: 'luis.andrade.inspecciones@gmail.com', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Externo', agencia: '' },
      interno: { nombre: 'Cristian Vaca', email: 'cristian.vaca@asur.ec', rol: 'Inspector', roles: ['Inspector'], tipoInspector: 'Interno', agencia: '' } };
    var T = [
      { id: '30011', ins: { nombre: 'Mauricio Endara', tipo: 'Agencia', agencia: 'Eurosurvey S.A.' }, resp: { tipo: 'agencia', agencia: 'Eurosurvey S.A.', usuario: '', regla: 'Regla 1 · Inspector de agencia', asignadoEn: '2026-10-16T11:52' }, aseg: 'Andrés Cevallos Mora', placa: 'PDE3011', marca: 'Chevrolet', modelo: 'Onix', anio: 2024, suma: 18900, crit: 'Asegurable', com: 'Vehículo en buen estado; sin daños visibles.' },
      { id: '30012', ins: { nombre: 'Luis Andrade', tipo: 'Externo', agencia: '' }, resp: { tipo: 'interno', agencia: '', usuario: '', regla: 'Regla 3 · Inspector independiente', asignadoEn: '2026-10-16T12:20' }, aseg: 'Lucía Benítez Ortega', placa: 'PDE3012', marca: 'Hyundai', modelo: 'Tucson', anio: 2022, suma: 27400, crit: 'Asegurable', com: 'Rayón leve en la puerta trasera derecha.' },
      { id: '30013', ins: { nombre: 'Cristian Vaca', tipo: 'Interno', agencia: '' }, resp: { tipo: 'independiente', agencia: '', usuario: 'Cristian Vaca', regla: 'Regla 2 · Inspector interno', asignadoEn: '2026-10-16T12:48' }, aseg: 'Pablo Ríos Andrade', placa: 'PDE3013', marca: 'Toyota', modelo: 'Yaris', anio: 2021, suma: 15200, crit: 'Asegurable', com: 'Kilometraje acorde al año; llantas al 70 %.' }];
    var casos = [], eventos = {}, evidencias = {}, informes = {}, controles = {}, calificaciones = {};
    T.forEach(function (t, k) { var fin = '2026-10-16T1' + (1 + k) + ':4' + (5 + k), asig = t.resp.asignadoEn, rTxt = t.resp.tipo === 'agencia' ? 'Control de calidad de Eurosurvey (su agencia)' : t.resp.tipo === 'independiente' ? t.resp.usuario + ' (el mismo inspector)' : 'Ejecutivo de inspecciones';
      casos.push({ id: t.id, orden: 'EMI-2026-1190' + t.id.slice(-2), origen: 'BPM de Emisión', ramo: 'Vehículos', tipoRiesgo: 'Vehículos', broker: 'Asesores Andinos', asegurado: t.aseg, ident: '17' + t.id + '0101', placa: t.placa, bien: 'Placa ' + t.placa + ', ' + t.anio, fecha: '2026-10-15', registrado: '2026-10-15T09:10', sucursal: 'Quito', backoffice: 'Daniela Ruiz', estado: 'Informe por completar', subestado: 'Visita terminada', responsable: t.resp.tipo === 'agencia' ? 'Patricia Andrade' : t.resp.tipo === 'independiente' ? t.resp.usuario : 'Daniela Ruiz', comercial: 'Carolina Vega', flujoVersion: 2, modalidad: 'Presencial',
        solicitud: { marca: t.marca, modelo: t.modelo, anio: t.anio, placa: t.placa, sumaAsegurada: t.suma, formularios: ['Vehículos livianos'] }, riesgosBase: [{ descripcion: t.marca + ' ' + t.modelo + ' · ' + t.placa, composicion: 'Vehículo', suma: t.suma, datos: { placa: t.placa, marca: t.marca, modelo: t.modelo, anio: t.anio } }],
        contacto: { nombre: t.aseg, cel: '09900' + t.id.slice(-5) }, dir: 'Av. 6 de Diciembre N34-120, Quito', inspector: t.ins, vence: '2026-10-19T' + (11 + k) + ':45', criterioInspector: { valor: t.crit, comentario: t.com, por: t.ins.nombre, hora: '16/10/26 · 1' + (1 + k) + ':4' + (5 + k) },
        visita: { estado: 'Terminada', modalidad: 'Presencial', agendadoEn: '2026-10-15T10:00', origen: 'Coordinador', inspector: t.ins.nombre, inicio: '2026-10-16T1' + (1 + k) + ':00', fin: fin } });
      eventos[t.id] = [{ hora: asig, accion: 'Responsable del completado asignado', detalle: rTxt + ' · ' + t.resp.regla, actor: 'SIRIUS', rol: 'Sistema' }, { hora: fin, accion: 'Visita terminada en la app', detalle: 'Informe enviado por ' + t.ins.nombre + ' · criterio ' + t.crit, actor: t.ins.nombre, rol: 'Inspector' }, { hora: '2026-10-15T09:10', accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
      evidencias[t.id] = [{ id: t.id + '-ev-1', paso: 'exteriores_frontal', url: enc('Frontal', '#3E6FA8'), hora: fin, canal: 'App del inspector', tipoArchivo: 'foto', dispositivo: 'Samsung Galaxy A54 · App del inspector 3.2' }, { id: t.id + '-ev-2', paso: 'exteriores_posterior', url: enc('Posterior', '#25476F'), hora: fin, canal: 'App del inspector', tipoArchivo: 'foto', dispositivo: 'Samsung Galaxy A54 · App del inspector 3.2' }];
      informes[t.id] = [{ riesgo: t.id + '-V1', plantilla: 'Vehículos livianos · Presencial', plantillaClave: 'Vehículos livianos · Presencial', plantillaVersion: 1, estado: 'Datos de campo', enviadoEn: fin, enviadoPor: t.ins.nombre, canal: 'App del inspector', responsable: t.resp,
        criterioInspector: { valor: t.crit, comentario: t.com, por: t.ins.nombre, hora: fin }, respuestas: { veh_placa: { valor: t.placa, org: 'foto:identificacion_placa_trasera', conf: 0.95 }, veh_marca: { valor: t.marca, org: 'solicitud' }, veh_modelo: { valor: t.modelo, org: 'solicitud' }, veh_anio_modelo: { valor: String(t.anio), org: 'solicitud' }, veh_valor_asegurado_casco: { valor: String(t.suma), org: 'solicitud' } } }];
      controles[t.id] = []; calificaciones[t.id] = []; });
    return { usuario: U[rol] || U.admin, casos: casos, detalles: {}, eventos: eventos, evidencias: evidencias, controles: controles, informes: informes, calificaciones: calificaciones, rcTipos: true };
  },
};
