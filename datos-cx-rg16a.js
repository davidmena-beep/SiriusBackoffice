// SIRIUS · Base simulada de la etapa RG-16a (v1.0 · 21/12/2026 · SQL 250): el Back-office usa el motor de flujo de la base.
// Solo en las escenas rg16a-*: arma SIRIUS_CONEXION (conexión simulada, como colacalconsistente) con 9 casos de la base (50066 y 50161 a 50168, ninguno de ejemplo)
// y W.SIRIUS_CX_FLUJO, que responde como el SQL 250 con SIRIUS_FLUJO_MOTOR (los flujos y versiones de la sesión y su tabla «ejecucion», versión 7 del motor):
// · caso_acciones: las transiciones de la versión del caso que salen de su estado, con botón, para el rol del usuario; «sistema» no se devuelve.
// · caso_transicion: valida estado, flujo, rol, motivo (mínimo ejecucion.minimoMotivo), motivo de catálogo, campos y la regla de plazo; «pantalla» responde
//   { ok: false, pantalla, mensaje }. Con ok cambia el estado del caso (y de sus riesgos), el responsable por la asignación del estado destino, casos.sla_vence con el
//   plazo de la etapa (SIRIUS_FLUJO, calendario hábil) y datos.estadoDesde; deja la línea en el historial, la tarea (efecto «tarea») y el aviso al responsable.
//   «delega» cancelarSolicitud cancela las visitas sin terminar del caso.
// · flujo_auditar: casos activos con SLA vencido, sin responsable, con un estado que no está en su versión del flujo o con un responsable sin el rol del estado.
// · accion('publicarConfiguracion', { clave: 'SIRIUS_FLUJO_MOTOR' }) guarda la tabla «ejecucion» publicada y sube la versión del motor.
// Casos: 50066 Ramos Generales «Pendiente calificación» (la escena del envío) · 50161 Vehículos «Pendiente calificación» · 50162 Ramos Generales «En coordinación»
// con una visita ofertada · 50163 «Cancelado» hace 41 días · 50164 Vehículos «Agendado» con el SLA vencido · 50165 Ramos Generales «Pendiente calificación de
// suscripción» vencido · 50166 Vehículos «Enlace caducado» sin responsable · 50167 Ramos Generales «Devuelto al inspector» con un responsable sin el rol del estado
// · 50168 «Cancelado» hace 9 días. Usuario: Andrea Salazar (Administrador); rg16a-inspector: Mauricio Endara (Inspector).
// ?cxok=0 hace que caso_transicion responda { ok: false } (prueba). Datos de ejemplo: nombres, direcciones y fechas inventados.
(function () {
  const W = window, CC = W.SIRIUS_CX_COORD; if (!CC || !CC.cxSim) return;
  const q = (k) => { try { return new URLSearchParams(location.search).get(k) || ''; } catch (e) { return ''; } };
  const ESC = { 'rg16a-caso': '50066', 'rg16a-veh': '50161', 'rg16a-coord': '50162', 'rg16a-reap': '50163', 'rg16a-inspector': '50066', 'rg16a-bandeja': '', 'rg16a-flujo': '', 'rg16a-auditoria': '' };
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = [ESC[k], 'ninguna']; });
  const esc0 = () => q('escena'); if (!ESC.hasOwnProperty(esc0())) return;
  const sd = (x) => String(x == null ? '' : x), z = (n) => String(n).padStart(2, '0'), cl = (o) => JSON.parse(JSON.stringify(o));
  const DR = 'Daniela Ruiz', ME = 'Mauricio Endara', AS = 'Andrea Salazar', RA = 'Ricardo Almeida', CV = 'Carolina Vega';
  const USU = [{ id: 'u-as', nombre: AS, email: 'andrea.salazar@asur.ec', roles: ['Administrador', 'Coordinador de inspecciones'] }, { id: 'u-dr', nombre: DR, email: 'daniela.ruiz@asur.ec', roles: ['Ejecutivo de inspecciones'] },
    { id: 'u-me', nombre: ME, email: 'mauricio.endara@asur.ec', roles: ['Inspector'] }, { id: 'u-ra', nombre: RA, email: 'ricardo.almeida@asur.ec', roles: ['Suscriptor'] }, { id: 'u-cv', nombre: CV, email: 'carolina.vega@asur.ec', roles: ['Ejecutivo comercial'] }];
  const uDe = (nombre) => USU.find((u) => u.nombre === nombre) || null;
  const usuario = () => esc0() === 'rg16a-inspector' ? { nombre: ME, email: 'mauricio.endara@asur.ec', rol: 'Inspector', roles: ['Inspector'] } : { nombre: AS, email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] };
  // ---------- Reloj (el del prototipo: SIRIUS_FLUJO.ahora) ----------
  const F = () => W.SIRIUS_FLUJO || {}, ahora = () => (F().ahora ? F().ahora() : new Date(2026, 9, 18, 20, 30));
  const iso = (d) => d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes());
  const parse = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(sd(s)); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  const fh = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(sd(s)); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) + ' · ' + m[4] + ':' + m[5] : sd(s); };
  const antes = (dias, hora) => { const d = ahora(); const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dias); const p = sd(hora || '10:00').split(':'); x.setHours(+p[0], +p[1]); return iso(x); };
  // ---------- Casos ----------
  const base = (id, estado, extra) => Object.assign({ id, orden: 'EMI-2026-16' + id.slice(-3), origen: 'BPM de Emisión', broker: 'Andes Brokers', ident: '17921' + id + '001', fecha: '2026-10-10', registrado: '2026-10-10T09:00',
    sucursal: 'Quito', backoffice: DR, comercial: CV, estado, flujoVersion: 2, visitasBase: [] }, extra || {});
  const vis = (n, estado, ins, ini, extra) => Object.assign({ n, modalidad: 'Presencial', estado, inicio: ini, fin: ini.slice(0, 11) + z(+ini.slice(11, 13) + 1) + ini.slice(13), agendadoEn: '2026-10-12T08:00', origen: 'Coordinador', inspector: ins, enlace: null, enlaces: [] }, extra || {});
  const rg = (id, estado, aseg, bien, extra) => base(id, estado, Object.assign({ ramo: 'Incendio y líneas aliadas', ramos: ['Incendio y líneas aliadas'], tipoRiesgo: 'Ramos Generales', asegurado: aseg, placa: '', bien,
    solicitud: { formularios: ['Ramos Técnicos y Generales'] }, riesgos: [{ id: id + '-R1', label: bien, detalle: bien, cobertura: 'Incendio y líneas aliadas', estado }] }, extra || {}));
  const veh = (id, estado, aseg, placa, auto, extra) => base(id, estado, Object.assign({ ramo: 'Vehículos', tipoRiesgo: 'Vehículos', asegurado: aseg, placa, placas: [placa], bien: auto + ' · ' + placa,
    solicitud: { formularios: ['Vehículos livianos'] }, riesgos: [{ id: id + '-V1', label: placa, nowrap: true, detalle: auto, cobertura: 'Todo riesgo', total: 21500, estado }] }, extra || {}));
  const resp = (nombre, rol) => ({ responsable: nombre || '', responsable_id: nombre ? (uDe(nombre) || {}).id || null : null, rol_responsable: rol || '' });
  const datosCasos = () => [
    rg('50066', 'Pendiente calificación', 'Textiles del Pichincha S.A.', 'Planta textil · Av. Maldonado S45-120, Quito', Object.assign(resp(DR, 'Ejecutivo de inspecciones'), { sla_vence: '2026-10-20T10:00', datos: { estadoDesde: '2026-10-16T10:00' },
      visitasBase: [vis(1, 'Realizada', ME, '2026-10-15T09:00')] })),
    veh('50161', 'Pendiente calificación', 'Distribuidora La Colina Cía. Ltda.', 'PCR1610', 'Toyota, RAV4, 2022', Object.assign(resp(DR, 'Ejecutivo de inspecciones'), { sla_vence: '2026-10-19T14:00', datos: { estadoDesde: '2026-10-16T16:00' },
      visitasBase: [vis(1, 'Realizada', ME, '2026-10-16T11:00')] })),
    rg('50162', 'En coordinación', 'Panadería San Blas', 'Local comercial · Calle Guayaquil N4-56, Quito', Object.assign(resp(AS, 'Coordinador de inspecciones'), { sla_vence: '2026-10-19T17:00', datos: { estadoDesde: '2026-10-16T17:00' },
      visitasBase: [vis(1, 'Ofertada', '', '2026-10-21T10:00', { origen: 'Red de inspectores', inspector: null })] })),
    rg('50163', 'Cancelado', 'Ferretería Los Andes', 'Bodega · Av. Simón Bolívar km 4, Quito', Object.assign(resp('', ''), { sla_vence: null, datos: { estadoDesde: antes(41, '11:20') }, cancelacion: { motivo: 'Cliente no contesta', detalle: 'Tres intentos sin respuesta.', por: AS, hora: antes(41, '11:20') } })),
    veh('50164', 'Agendado', 'Rosa Elena Tapia', 'PDA2264', 'Kia, Sportage, 2021', Object.assign(resp(ME, 'Inspector'), { sla_vence: '2026-10-16T15:00', datos: { estadoDesde: '2026-10-15T09:00' },
      visitasBase: [vis(1, 'Agendada', ME, '2026-10-16T11:00')] })),
    rg('50165', 'Pendiente calificación de suscripción', 'Hotel Valle del Sol S.A.', 'Hotel · Av. Interoceánica km 12, Cumbayá', Object.assign(resp(RA, 'Suscriptor'), { sla_vence: '2026-10-16T12:00', datos: { estadoDesde: '2026-10-14T12:00' },
      visitasBase: [vis(1, 'Realizada', ME, '2026-10-13T09:00')] })),
    veh('50166', 'Enlace caducado', 'Luis Alberto Mena', 'PBX3366', 'Chevrolet, Onix, 2024', Object.assign(resp('', ''), { sla_vence: '2026-10-19T15:00', datos: { estadoDesde: '2026-10-17T15:00' } })),
    rg('50167', 'Devuelto al inspector', 'Clínica Norte Cía. Ltda.', 'Clínica · Av. de la Prensa N58-20, Quito', Object.assign(resp(AS, 'Administrador'), { sla_vence: '2026-10-21T09:00', datos: { estadoDesde: '2026-10-17T09:00' },
      visitasBase: [vis(1, 'Realizada', ME, '2026-10-15T15:00')] })),
    rg('50168', 'Cancelado', 'Café del Parque', 'Cafetería · Parque La Carolina, Quito', Object.assign(resp('', ''), { sla_vence: null, datos: { estadoDesde: antes(9, '16:00') }, cancelacion: { motivo: 'Cliente no contesta', detalle: 'Tres intentos sin respuesta.', por: AS, hora: antes(9, '16:00') } }))];
  const infRG = (id, desde) => ({ riesgoId: id + '-R1', riesgo: 'Ubicación', estado: 'Completo', plantilla: 'Ramos Técnicos y Generales · Presencial', enviadoEn: desde, enviadoPor: ME, completadoPor: ME, completadoEn: desde, criterio: 'Enviar a calificación', decision: 'enviar',
    respuestas: { rg_gen_asegurado: { valor: 'Asegurado del caso' }, rg_ubi_provincia: { valor: 'Pichincha' } } });
  const infVeh = (id, placa, desde) => ({ riesgoId: id + '-V1', riesgo: placa, estado: 'Completo', plantilla: 'Vehículos livianos · Presencial', plantillaClave: 'Vehículos livianos · Presencial', plantillaVersion: 1, enviadoEn: desde, enviadoPor: ME, completadoPor: ME, completadoEn: desde,
    criterio: 'Enviar a calificación', decision: 'enviar', criterioInspector: { valor: 'Asegurable', comentario: 'Sin daños visibles.', por: ME, hora: desde },
    respuestas: { veh_placa: { valor: placa }, veh_marca: { valor: 'TOYOTA' }, veh_modelo: { valor: 'RAV4' }, veh_color: { valor: 'Gris' }, veh_kilometraje: { valor: 38200 }, veh_motor: { valor: 'M20A-1610' }, veh_chasis: { valor: '9BR3Z3FV0N1610' } } });
  const datos = () => {
    const casos = datosCasos(), X = { usuario: usuario(), casos, detalles: {}, eventos: {}, evidencias: {}, controles: {}, informes: {}, calificaciones: {}, inspectores: [{ nombre: ME, estado: 'Activo' }], notificaciones: [], tareas: [], usuariosFlujo: cl(USU) };
    const inf = { '50066': [infRG('50066', '2026-10-16T10:00')], '50161': [infVeh('50161', 'PCR1610', '2026-10-16T16:00')], '50165': [infRG('50165', '2026-10-14T10:00')], '50167': [infRG('50167', '2026-10-16T09:00')] };
    casos.forEach((c) => { X.eventos[c.id] = [{ hora: c.registrado, accion: 'Solicitud recibida', detalle: 'Desde el BPM de Emisión', actor: 'BPM de Emisión', rol: 'Sistema' }];
      if (c.datos && c.datos.estadoDesde && c.estado !== 'Registrado') X.eventos[c.id].push({ hora: c.datos.estadoDesde, accion: 'Pasó a «' + c.estado + '»', detalle: c.cancelacion ? 'Cancelado por coordinación · ' + c.cancelacion.motivo : '', actor: c.cancelacion ? c.cancelacion.por : 'Sistema', rol: c.cancelacion ? 'Administrador' : 'Sistema' });
      X.evidencias[c.id] = []; X.controles[c.id] = []; X.informes[c.id] = inf[c.id] || []; X.calificaciones[c.id] = []; });
    X.flujoRg16a = true; return X; };
  if (W.SIRIUS_CX_FLUJO && W.SIRIUS_CX_FLUJO.rg16a) return; // el runtime puede cargar el archivo dos veces: una sola base simulada
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { return ESC.hasOwnProperty(escena) ? datos() : baseCC(escena); };
  // ---------- Base simulada del SQL 250 ----------
  const M = () => W.SIRIUS_FLUJO_MOTOR || {}, FMx = () => W.SiriusFlujoMotor;
  const SIM = W.SIRIUS_CX_FLUJO = { simulada: true, rg16a: true, llamadas: [], versionMotor: 7, publicadaMotor: { fecha: '18/10/26 · 08:30', por: 'SQL 250', motivo: 'Motor de flujo en la base (SQL 250)' },
    configuracion: { SIRIUS_FLUJO_MOTOR: { version: 7, ejecucion: cl(M().ejecucion || {}) } } };
  const cfg = () => SIM.configuracion.SIRIUS_FLUJO_MOTOR.ejecucion || {}, minimo = () => Number(cfg().minimoMotivo) || 10;
  const X = () => W.SIRIUS_CONEXION || {}, casoDe = (id) => (X().casos || []).find((c) => c && String(c.id) === String(id)) || null;
  const rolDe = () => sd((X().usuario || {}).rol), quien = () => sd((X().usuario || {}).nombre);
  const versionDe = (c) => { const FM = FMx(); if (!FM) return null; const f = c.flujoId ? FM.flujo(c.flujoId) : FM.resolver(c); return f ? { f, v: FM.version(f.id, c.flujoVersion || 1) } : null; };
  const ejec = (t) => { const x = (cfg().transiciones || {})[t.id]; return x && x.modo ? x : t.boton ? (cfg().porDefecto || { modo: 'motor' }) : { modo: 'sistema' }; };
  const nombreDe = (k, id) => { const x = (cfg()[k] || []).find((y) => y && y.id === id); return x ? x.nombre : id; };
  const rolCorto = (r) => sd(r).split(' (')[0].split(' o ')[0].trim();
  const motivoRq = (t) => t.requisitos && t.requisitos.motivo ? (t.requisitos.motivoTxt || true) : false;
  const accionDe = (t) => { const e = ejec(t); return { id: t.id, boton: t.boton, a: t.a, requisitos: { motivo: motivoRq(t), campos: (t.requisitos && t.requisitos.campos) || false }, condiciones: t.condTexto || '',
    efectos: (t.efectos || []).map((x) => typeof x === 'string' ? x : x.texto).concat(e.tarea ? ['Tarea: ' + e.tarea] : []), modo: e.modo, pantalla: e.modo === 'pantalla' ? e.pantalla : null, accion: e.modo === 'delega' ? e.accion : null, regla: e.regla || null }; };
  const respDe = (c, est) => { const a = (est && est.asignacion) || {}, Fx = F(), rol = rolCorto(est && est.rol);
    if (a.tipo === 'delCaso') return /comercial/i.test(sd(est.rol)) && !/inspecciones/i.test(sd(est.rol)) ? { nombre: c.comercial, rol: 'Ejecutivo comercial' } : { nombre: c.backoffice, rol: 'Ejecutivo de inspecciones' };
    if (a.tipo === 'deLaVisita') { const i = ((X().informes || {})[c.id] || []).find((x) => x && x.enviadoPor), v = (c.visitasBase || []).find((x) => x && x.inspector && x.estado !== 'Cancelada'); return { nombre: (i && i.enviadoPor) || (v && v.inspector) || '', rol: 'Inspector' }; }
    if (a.tipo === 'porRegla') { if (a.criterio === 'Grupo de ramo') return { nombre: (Fx.suscriptorPorGrupo || {})[Fx.grupoDe ? Fx.grupoDe(c) : ''] || '', rol }; return { nombre: (Fx.coordinadorPorSucursal || {})[c.sucursal] || (Fx.coordinadorPorSucursal || {})['*'] || '', rol }; }
    if (a.tipo === 'bandeja') return { nombre: '', rol }; if (a.tipo === 'sistema') return { nombre: 'BPM de Emisión', rol: 'Sistema' }; return { nombre: '', rol: '' }; };
  const slaVence = (c, estado) => { const Fx = F(); if (!Fx.etapaDe || !Fx.sumarHabiles) return null; const et = Fx.etapaDe(estado); if (!et || et.venceCon === 'visita') return null; const hrs = Fx.slaDe(et, c); return hrs == null ? null : iso(Fx.sumarHabiles(ahora(), hrs * 60, c.sucursal)); };
  const etiquetas = () => { const V = W.SIRIUS_RG_V2, out = {}; ((V && V.secs) || []).forEach((s) => (s.fields || []).forEach((f) => { out[f.key] = f.label; })); return out; };
  const ok = (data) => new Promise((r) => setTimeout(() => r({ data, error: null }), 200));
  const falla = (mensaje) => new Promise((r) => setTimeout(() => r({ data: null, error: { message: mensaje } }), 200));
  const final = (c, x) => { const e = x && x.v ? x.v.estados.find((y) => y.nombre === c.estado) : null; return e ? e.tipo === 'final' : ['Emitida', 'No emitida', 'Cancelado'].indexOf(c.estado) >= 0; };
  SIM.rpc = function (n, p) { this.llamadas.push({ rpc: n, p: cl(p || {}) }); p = p || {};
    if (n === 'caso_acciones') { const c = casoDe(p.p_caso); if (!c) return ok({ ok: false, mensaje: 'El caso ' + p.p_caso + ' no existe en la base.' }); const x = versionDe(c), rol = rolDe();
      if (!x || !x.v) return ok({ ok: false, mensaje: 'El caso ' + c.id + ' no tiene flujo.' });
      const L = x.v.transiciones.filter((t) => t.boton && t.de.indexOf(c.estado) >= 0 && t.roles.indexOf(rol) >= 0 && ejec(t).modo !== 'sistema').map(accionDe);
      return ok({ ok: true, caso: c.id, estado: c.estado, flujo: x.f.id, version: x.v.version, rol, responsableId: c.responsable_id || null, responsable: c.responsable || '', rolResponsable: c.rol_responsable || '', slaVence: c.sla_vence || null, acciones: L }); }
    if (n === 'caso_transicion') { const c = casoDe(p.p_caso); if (!c) return ok({ ok: false, mensaje: 'El caso ' + p.p_caso + ' no existe en la base.' });
      if (q('cxok') === '0') return ok({ ok: false, mensaje: 'La base rechazó la transición (prueba).' });
      const x = versionDe(c), rol = rolDe(), t = x && x.v ? x.v.transiciones.find((y) => y.id === p.p_transicion) : null, d = p.p_datos || {}, mot = sd(p.p_motivo).trim();
      if (!t) return ok({ ok: false, mensaje: 'La transición ' + p.p_transicion + ' no está en el flujo «' + (x ? x.f.nombre : '') + '» v' + (c.flujoVersion || 1) + ' del caso.' });
      if (t.de.indexOf(c.estado) < 0) return ok({ ok: false, mensaje: 'El caso está en «' + c.estado + '»: «' + t.boton + '» sale de ' + t.de.map((y) => '«' + y + '»').join(', ') + '. Vuelve a abrir el caso.' });
      if (t.roles.indexOf(rol) < 0) return ok({ ok: false, mensaje: 'Tu rol (' + rol + ') no puede ejecutar «' + t.boton + '».' });
      const e = ejec(t);
      if (e.modo === 'sistema') return ok({ ok: false, mensaje: '«' + t.boton + '» es automática: la ejecuta el sistema.' });
      if (e.modo === 'pantalla') return ok({ ok: false, pantalla: e.pantalla, mensaje: e.pantalla === 'app' ? 'Lo hace el inspector en la app.' : '«' + t.boton + '» se hace en la pantalla «' + nombreDe('pantallas', e.pantalla) + '».' });
      if (t.requisitos && t.requisitos.motivo && /cat[aá]logo/i.test(sd(t.requisitos.motivoTxt)) && !sd(d.motivoCatalogo).trim()) return ok({ ok: false, mensaje: 'Elige el motivo del catálogo (' + ((cfg().catalogoMotivos || {}).nombre || 'Motivos de cancelación') + ').' });
      if (t.requisitos && t.requisitos.motivo && mot.length < minimo()) return ok({ ok: false, mensaje: 'Escribe el motivo (mínimo ' + minimo() + ' caracteres)' });
      if (t.requisitos && t.requisitos.campos && !(Array.isArray(d.campos) && d.campos.length)) return ok({ ok: false, mensaje: 'Señala al menos un campo del informe.' });
      if (e.regla && e.regla.tipo === 'diasDesde') { const desde = c.estado === e.regla.estado ? parse((c.datos || {}).estadoDesde) : null, dias = desde ? Math.floor((ahora() - desde) / 864e5) : null;
        if (dias == null || dias > Number(e.regla.dias)) return ok({ ok: false, mensaje: '«' + t.boton + '» solo se puede hasta ' + e.regla.dias + ' días después de «' + e.regla.estado + '»' + (desde ? ': el caso está en «' + e.regla.estado + '» desde el ' + fh((c.datos || {}).estadoDesde) + ' (hace ' + dias + ' días).' : '.') }); }
      // Aplicar
      const prev = c.estado, est = x.v.estados.find((y) => y.nombre === t.a), r = respDe(c, est), at = iso(ahora()), EV = (X().eventos = X().eventos || {}), ev = (EV[c.id] = EV[c.id] || []), lab = etiquetas();
      c.estado = t.a; (c.riesgos || []).forEach((rr) => { if (rr && rr.estado === prev) rr.estado = t.a; });
      c.responsable = r.nombre || ''; c.responsable_id = r.nombre ? ((uDe(r.nombre) || {}).id || null) : null; c.rol_responsable = r.rol || '';
      c.sla_vence = est && est.tipo === 'final' ? null : slaVence(c, t.a); c.datos = Object.assign({}, c.datos || {}, { estadoDesde: at });
      const campos = (d.campos || []).map((k) => lab[k] || k);
      ev.push({ hora: at, accion: t.boton + ' (' + t.id + ')', detalle: prev + ' → ' + t.a + (d.motivoCatalogo ? ' · Motivo: ' + d.motivoCatalogo : '') + (mot ? (d.motivoCatalogo ? ' · Detalle: ' : ' · Motivo: ') + mot : '') + (campos.length ? ' · Campos señalados: ' + campos.join(', ') : '') + ' · Responsable: ' + (r.nombre || 'sin responsable') + (r.rol ? ' (' + r.rol + ')' : ''), actor: quien(), rol });
      if (e.modo === 'delega' && e.accion === 'cancelarSolicitud') { const vs = (c.visitasBase || []).filter((v) => v && ['Realizada', 'Cancelada'].indexOf(v.estado) < 0); vs.forEach((v) => { v.estado = 'Cancelada'; v.cancelacion = { motivo: d.motivoCatalogo || mot, por: quien(), hora: at }; });
        c.cancelacion = { motivo: d.motivoCatalogo || '', detalle: mot, por: quien(), hora: at }; ev.push({ hora: at, accion: 'Solicitud cancelada (acción «' + nombreDe('acciones', 'cancelarSolicitud') + '»)', detalle: vs.length ? (vs.length === 1 ? '1 visita cancelada' : vs.length + ' visitas canceladas') : 'Sin visitas por cancelar', actor: quien(), rol }); }
      if (e.tarea) { const ta = { id: 'TA-' + c.id + '-' + (X().tareas || []).length, caso: c.id, tarea: e.tarea, para: r.nombre || r.rol, rol: r.rol, desde: at, motivo: mot, campos }; (X().tareas = X().tareas || []).push(ta);
        ev.push({ hora: at, accion: 'Tarea creada: ' + e.tarea, detalle: 'Para ' + (r.nombre || r.rol) + (campos.length ? ' · ' + campos.join(', ') : ''), actor: 'Motor de flujo', rol: 'Sistema' }); }
      if (r.nombre) (X().notificaciones = X().notificaciones || []).push({ id: 'n-' + c.id + '-' + t.id + '-' + ev.length, aud: r.rol, kind: 'flujo', text: quien() + ': «' + t.boton + '» en el caso ' + c.id + ' · ahora está en «' + t.a + '»', caseId: c.id, ts: at, read: false });
      return ok({ ok: true, modo: e.modo, estado: t.a, responsableId: c.responsable_id, responsable: c.responsable, rolResponsable: c.rol_responsable, slaVence: c.sla_vence }); }
    if (n === 'flujo_auditar') { const roles = (cfg().auditoria || {}).roles || []; if (roles.indexOf(rolDe()) < 0) return falla('Solo ' + roles.join(', ') + ' ven la auditoría del flujo.');
      const out = [], now = ahora(); (X().casos || []).forEach((c) => { const x = versionDe(c); if (final(c, x)) return; const est = x && x.v ? x.v.estados.find((y) => y.nombre === c.estado) : null, v = parse(c.sla_vence);
        if (v && v < now) out.push({ caso: c.id, estado: c.estado, problema: 'SLA vencido', detalle: 'Venció el ' + fh(c.sla_vence) + ' · en «' + c.estado + '» desde el ' + fh((c.datos || {}).estadoDesde) });
        if (!est) out.push({ caso: c.id, estado: c.estado, problema: 'Estado que no está en su versión del flujo', detalle: 'Flujo ' + (x ? x.f.nombre + ' v' + (c.flujoVersion || 1) : '—') });
        const tipoA = est && est.asignacion ? est.asignacion.tipo : '';
        if (est && !sd(c.responsable).trim() && ['bandeja', 'sistema', 'ninguno'].indexOf(tipoA) < 0) out.push({ caso: c.id, estado: c.estado, problema: 'Sin responsable', detalle: 'El estado pide ' + rolCorto(est.rol) + ' (' + ((FMx() && FMx().asigTxt) ? FMx().asigTxt(est.asignacion) : tipoA) + ')' });
        else if (est && sd(c.responsable).trim()) { const u = uDe(c.responsable), rq = rolCorto(est.rol); if (u && rq && u.roles.indexOf(rq) < 0 && rq !== 'BPM de Emisión') out.push({ caso: c.id, estado: c.estado, problema: 'Responsable sin el rol del estado', detalle: c.responsable + ' no tiene el rol ' + rq }); } });
      return ok(out); }
    return falla('La base simulada no tiene ' + n); };
  // ---------- Publicar el motor (SIRIUS_FLUJO_MOTOR versión + 1) ----------
  const baseAp = CC.aplicar;
  CC.aplicar = function (Xc, tipo, d) { if (tipo === 'publicarConfiguracion' && d && d.clave === 'SIRIUS_FLUJO_MOTOR' && Xc && Xc.flujoRg16a) { const v = Number(d.version);
      if (!(v > SIM.versionMotor)) return { ok: false, mensaje: 'La versión ' + d.version + ' no es mayor que la vigente en la base (' + SIM.versionMotor + ').' };
      SIM.versionMotor = v; SIM.configuracion.SIRIUS_FLUJO_MOTOR = Object.assign({}, cl(d.datos || {}), { version: v }); if (!SIM.configuracion.SIRIUS_FLUJO_MOTOR.ejecucion) SIM.configuracion.SIRIUS_FLUJO_MOTOR.ejecucion = cl(M().ejecucion || {});
      SIM.publicadaMotor = { fecha: fh(iso(ahora())), por: quien(), motivo: sd(d.motivo) }; return { ok: true, version: v, fecha: fh(iso(ahora())) }; }
    return baseAp ? baseAp.call(this, Xc, tipo, d) : null; };
  CC.cxRg16a = { escenas: Object.keys(ESC), casoDe: (e) => ESC[e] || '' };
})();
