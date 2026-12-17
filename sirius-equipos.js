// SIRIUS · Equipo y maquinaria (etapa 8a · DEC-141, DEC-142 y DEC-143). Lee SIRIUS_EQUIPOS (datos-equipo-maquinaria.js) y arma, una sola vez:
//   · la plantilla «Equipo y maquinaria v1» en SIRIUS_EJEMPLO.plantillas (secciones, campos y los 21 pasos de foto; Formularios y el informe leen de aquí),
//   · el caso de ejemplo 20204 (fila del caso con un riesgo por equipo, visita, detalle e historial) y SIRIUS_EJEMPLO.equipos (un informe por equipo),
//   · las fotos de cada equipo en SIRIUS_EJEMPLO.evidencias (pasos exigidos en Presencial).
// Cálculos (window.SiriusEquipos): valor real con la depreciación de valores.depreciacion, relación suma asegurada / VRN con sus alertas,
// número de serie o chasis (identificacion.pin, sin formato fijo), sugerencias de VRN (catálogo de referencias y motor de contexto externo simulado),
// hallazgos y reglas de envío. Nada se guarda aquí: los cambios de la sesión los guarda cada pantalla.
// PE-2c · DEC-320: Asegurabilidad ya no tiene «Condiciones y recomendaciones» (em_condiciones, em_condiciones_plazo, em_condiciones_detalle; la base los retiró en SQL 119):
// las condiciones con plazo son garantías y se definen al calificar con Garantías y políticas.
(function () {
  if (window.SiriusEquipos) return;
  var D = function () { return window.SIRIUS_EQUIPOS || {}; }, E = function () { return window.SIRIUS_EJEMPLO || {}; };
  var PL = 'Equipo y maquinaria v1', RAMO = 'Equipo y maquinaria';
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var fecha = function (iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) : (iso || ''); };
  var SE = { PLANTILLA: PL, RAMO: RAMO };

  // ---------- Cálculos ----------
  SE.anioActual = function () { var e = E(); return e.ahora ? e.ahora().getFullYear() : 2026; };
  // Depreciación por antigüedad (años desde la puesta en servicio) + ajuste por horas sobre lo esperado; nunca menos del piso.
  SE.depreciacion = function (anios, horometro) {
    var V = (D().valores || {}).depreciacion || {}, T = V.porAntiguedad || [], base = 0;
    for (var i = 0; i < T.length; i++) { if (T[i][0] == null || anios <= T[i][0]) { base = T[i][1]; break; } }
    var esperadas = (V.horasEsperadasPorAnio || 1500) * Math.max(anios, 0), exceso = (Number(horometro) || 0) - esperadas, ajuste = exceso > 0 ? Math.min(15, 5 * Math.floor(exceso / 2000)) : 0;
    var piso = V.piso == null ? 30 : V.piso, total = Math.min(base + ajuste, 100 - piso);
    return { base: base, ajuste: ajuste, total: total, piso: piso, esperadas: esperadas, exceso: exceso };
  };
  // Valores de un equipo. o: { vrn, fuente, evidencia } de la sesión (si el informe está en borrador).
  SE.valores = function (eq, o) {
    o = o || {}; var sa = Number(eq.sumaAsegurada) || 0, vrn = o.vrn !== undefined ? o.vrn : eq.vrn, ev = o.evidencia !== undefined ? o.evidencia : (eq.vrnEvidencia !== undefined ? eq.vrnEvidencia : eq.vrnFuente || '');
    var anios = Math.max(0, SE.anioActual() - (Number(eq.anioServicio) || SE.anioActual())), hAnio = anios ? Math.round((Number(eq.horometro) || 0) / anios) : null;
    var dp = SE.depreciacion(anios, eq.horometro), real = vrn ? Math.max(Math.round(vrn * (1 - dp.total / 100)), Math.round(vrn * dp.piso / 100)) : null;
    var rel = vrn ? sa / vrn * 100 : null, relR = rel == null ? null : Math.round(rel), alerta = null, A = (D().valores || {}).alertas || [];
    if (rel != null && rel < 90) { var a = A.find(function (x) { return x.id === 'infraseguro'; }) || { texto: 'Infraseguro: asegurado al {pct} % del VRN' }; alerta = { id: 'infraseguro', tono: 'warning', texto: a.texto.replace('{pct}', relR) }; }
    if (rel != null && rel > 110) { var b = A.find(function (x) { return x.id === 'sobreseguro'; }) || { texto: 'Sobreseguro: {pct} % sobre el VRN' }; alerta = { id: 'sobreseguro', tono: 'warning', texto: b.texto.replace('{pct}', Math.round(rel - 100)) }; }
    var impl = (eq.implementos || []).reduce(function (s, x) { return s + (Number(x[3]) || 0); }, 0);
    return { sa: sa, vrn: vrn == null ? null : Number(vrn), fuente: o.fuente !== undefined ? o.fuente : SE.fuenteDe(eq.vrnFuente), evidencia: ev, porConfirmar: !vrn || !String(ev || '').trim(), anios: anios, hAnio: hAnio, dep: dp, real: real, rel: rel, relR: relR, alerta: alerta, implementos: impl };
  };
  SE.fuenteDe = function (txt) { var t = String(txt || ''), F = ['Cotización', 'Lista de precios', 'Factura de equipo nuevo', 'Catálogo de referencias']; for (var i = 0; i < F.length; i++) if (t.indexOf(F[i]) === 0 || (i === 0 && /^Cotizaci/.test(t))) return F[i]; return t ? 'Cotización' : ''; };
  // Sugerencia del catálogo de referencias (tipo, marca y modelo; si no hay del modelo, la del tipo y la marca).
  SE.referencia = function (eq, refs) { var R = refs || ((D().valores || {}).referencias || []);
    return R.find(function (r) { return r.tipo === eq.tipo && r.marca === eq.marca && r.modelo === eq.modelo; }) || R.find(function (r) { return r.tipo === eq.tipo && r.marca === eq.marca; }) || null; };
  // Motor de contexto externo (simulado): solo con la simulación activa; siempre lo confirma el inspector con evidencia.
  SE.sugerenciaIA = function (eq, sim) { if (!sim) return null; var r = SE.referencia(eq); if (!r) return null;
    return { vrn: Math.round(r.vrn * 1.02 / 500) * 500, fuente: 'Motor de contexto externo (simulado) · precio publicado del distribuidor para ' + r.marca + ' ' + r.modelo + ' (' + r.capacidad + ')', fecha: '2026-10-14' }; };
  // Hallazgos del informe (SIRIUS_EQUIPOS.hallazgos) y reglas de envío a calificación (calificacion.reglasEnvio).
  SE.hallazgos = function (eq, val) { var H = D().hallazgos || [], out = [], hoy = E().ahora ? E().ahora() : new Date(2026, 9, 18), iso = hoy.getFullYear() + '-' + pad(hoy.getMonth() + 1) + '-' + pad(hoy.getDate());
    var add = function (id, rep) { var h = H.find(function (x) { return x.id === id; }); if (!h) return; var t = h.texto; Object.keys(rep || {}).forEach(function (k) { t = t.replace('{' + k + '}', rep[k]); }); out.push({ id: id, texto: t, severidad: h.severidad }); };
    var doc = eq.documentacion || {}, man = eq.mantenimiento || {}, seg = eq.seguridad || {}, uso = eq.uso || {}, comp = eq.componentes || {};
    if (val.alerta && val.alerta.id === 'infraseguro') add('infraseguro', { pct: val.relR });
    if (doc.matricula === 'No' || doc.matricula === 'En trámite') add('sinMatricula');
    if (val.hAnio != null && (val.hAnio > 3000 || (val.hAnio < 100 && uso.uso))) add('horometro', { hAnio: val.hAnio.toLocaleString('es-EC') });
    var hace12 = (hoy.getFullYear() - 1) + '-' + pad(hoy.getMonth() + 1) + '-' + pad(hoy.getDate());
    if (man.bitacora === 'No' && (!man.ultimo || man.ultimo < hace12)) add('sinMantenimiento');
    if (seg.gps === 'No' && val.sa > 80000) add('sinGps');
    if (doc.licencia === 'No' || (doc.vigenciaLicencia && doc.vigenciaLicencia < iso)) add('licencia');
    if (seg.extintor === 'No' || (seg.vigenciaExtintor && seg.vigenciaExtintor < iso)) add('extintor');
    if (comp['Sistema hidráulico'] === 'Malo') add('hidraulico');
    if (uso.pernocta === 'Vía pública' || uso.vigilancia === 'Ninguna') add('pernocta');
    if (val.anios > 15) add('antiguedad', { anios: val.anios });
    if (val.alerta && val.alerta.id === 'sobreseguro') add('sobreseguro', { pct: Math.round(val.rel - 100) });
    return out; };
  SE.reglas = function (eq, val) { var out = [], doc = eq.documentacion || {};
    var saL = SE.valorLimite ? SE.valorLimite(val.sa, val.datos) : val.sa; /* VR-1 */ if (saL > 150000) out.push({ regla: SE.sumaLimiteTxt(val.datos).replace(/^La s/, 'S') + ' mayor a 150.000', pct: window.SIRIUS_COMPANIA ? window.SIRIUS_COMPANIA.formatoMonto(saL, { decimales: 0 }) : String(saL), nivel2: true });
    if (val.alerta && val.alerta.id === 'infraseguro') out.push({ regla: 'Infraseguro mayor a 10 %', pct: val.relR + ' % del VRN' });
    if (doc.matricula === 'No' || doc.matricula === 'En trámite') out.push({ regla: 'Sin matrícula o en trámite', pct: doc.matricula });
    if (val.anios > 15) out.push({ regla: 'Antigüedad mayor a 15 años', pct: val.anios + ' años' });
    if (val.hAnio != null && val.hAnio > 3000) out.push({ regla: 'Horómetro inconsistente', pct: val.hAnio + ' h/año' });
    return out; };
  // Composición del ramo (tipo de objeto de SIRIUS_EJEMPLO.ramos).
  // RG-4m: ¿admite «Extras»? Primero la composición, luego el grupo (DEC-141); sin dato, sí.
  SE.admiteExtras = function (grupo, compo) { var Q = window.SIRIUS_EQUIPOS || {}, c = (Q.composiciones || []).find(function (x) { return x.tipoObjeto === compo; }), g = (Q.grupos || []).find(function (x) { return x.nombre === grupo; });
    if (c && typeof c.admiteExtras === 'boolean') return c.admiteExtras; if (g && typeof g.admiteExtras === 'boolean') return g.admiteExtras; return true; };
  SE.composicionDe = function (ramo) { var r = (E().ramos || []).find(function (x) { return x.nombre === ramo; }); return r ? r.tipoObjeto : ''; };
  SE.equipo = function (rid) { return (E().equipos || []).find(function (x) { return x.riesgo === rid; }) || null; };
  SE.delCaso = function (id) { return (E().equipos || []).filter(function (x) { return x.caso === id; }); };

  // ---------- Asegurabilidad: quién puede determinar y «Puntos a considerar» (etapa AS-1 · DEC-315 · DEC-143 · DEC-215 · 28/11/2026) ----------
  // Determinar como asegurable o no asegurable solo quien completa el informe siendo usuario interno con facultad para el caso (la misma regla de Vehículos, DEC-215)
  // y con suma asegurada hasta calificacion.limiteDeterminacion. El inspector en campo (Presencial o Virtual guiada) no determina (DEC-143) y un tercero
  // (agencia o independiente) tampoco: solo «Enviar a calificación», con el motivo. Los puntos son de solo lectura; las sugerencias se marcan solo si el campo no se tocó.
// AS-1b · DEC-315: claves, opciones y reglas EXACTAS de la base (SQL 114). SE.OPC es solo la copia con que arma la plantilla del prototipo; el informe lee las opciones del campo
// publicado (ctx.opts) y cada regla marca su opción por este texto: si la opción ya no existe en el campo publicado, esa sugerencia se omite sin error.
  SE.DECISIONES = ['Determinar como asegurable', 'Determinar como no asegurable', 'Enviar a calificación'];
  SE.CRITERIO = { 'Determinar como asegurable': 'Asegurable', 'Determinar como no asegurable': 'No asegurable', 'Enviar a calificación': 'Enviar a calificación' };
  SE.OPC = {
    cobertura: ['Todo riesgo de equipo y maquinaria', 'Incendio y robo', 'Pérdida total', 'Responsabilidad civil'],
    noAsegurable: ['Equipo en mal estado', 'Sin documento de propiedad', 'Serie o chasis no coincide o adulterado', 'Uso no asegurable', 'Siniestro previo sin reparar', 'Otro'],
    envio: ['Suma asegurada sobre el límite (USD 150.000)', 'Diferencias de datos (controles de lectura)', 'Falta documentación', 'Infraseguro mayor a 10 %', 'Sin matrícula o en trámite', 'Antigüedad mayor a 15 años', 'Horómetro inconsistente', 'Sin mantenimiento registrado', 'Criterio del inspector'],
    condiciones: ['Instalar dispositivo de rastreo GPS', 'Recargar o instalar extintor vigente', 'Mantenimiento al día (bitácora)', 'Operador con licencia tipo E o G', 'Resguardo nocturno en lugar seguro', 'Reparar las averías registradas', 'Matrícula actualizada del equipo', 'Actualizar la suma asegurada al VRN'] };
  // Regla → opción de «Motivos de envío a calificación»; hallazgo → opción de «Condiciones y recomendaciones» (el texto exacto de la base).
  SE.MOTIVO_REGLA = { suma: 'Suma asegurada sobre el límite (USD 150.000)', controles: 'Diferencias de datos (controles de lectura)', infraseguro: 'Infraseguro mayor a 10 %', matricula: 'Sin matrícula o en trámite', antiguedad: 'Antigüedad mayor a 15 años', horometro: 'Horómetro inconsistente', mantenimiento: 'Sin mantenimiento registrado' };
  SE.COND_HALLAZGO = { sinGps: 'Instalar dispositivo de rastreo GPS', extintor: 'Recargar o instalar extintor vigente', sinMatricula: 'Matrícula actualizada del equipo', infraseguro: 'Actualizar la suma asegurada al VRN', averias: 'Reparar las averías registradas' };
  var cal = function () { return D().calificacion || {}; };
  SE.limiteDeterminacion = function () { var l = cal().limiteDeterminacion; return l == null ? 150000 : Number(l); };
  // VR-1 · DEC-324: qué compara el límite (calificacion.limiteValor; sin valor, «Equipo más implementos») y el valor comparado (SiriusValorRegla).
  SE.limiteValor = function () { return cal().limiteValor === 'casco' ? 'casco' : 'cascoExtras'; };
  SE.valorLimite = function (suma, datos) { var V = window.SiriusValorRegla; return V ? V.valor(suma, datos, SE.limiteValor()) : (suma == null ? null : Number(suma)); };
  SE.sumaLimiteTxt = function (datos) { var V = window.SiriusValorRegla; return V ? V.motivo(SE.limiteValor(), 'Equipo', V.adicionales(datos) > 0) : 'La suma asegurada'; };
  // Texto con que se muestra cada regla en «Puntos a considerar».
  var REGLA = { suma: 'Suma asegurada mayor a 150.000', infraseguro: 'Infraseguro mayor a 10 %', matricula: 'Sin matrícula o en trámite', antiguedad: 'Antigüedad mayor a 15 años', horometro: 'Horómetro inconsistente', mantenimiento: 'Sin mantenimiento registrado' };
  // Id de la regla a partir del texto de SE.reglas / calificacion.reglasEnvio (por su inicio) y opción de motivo que le toca.
  SE.idRegla = function (t) { t = String(t || ''); var h = [['suma', 'Suma asegurada'], ['infraseguro', 'Infraseguro'], ['matricula', 'Sin matrícula'], ['antiguedad', 'Antigüedad'], ['horometro', 'Horómetro'], ['mantenimiento', 'Sin mantenimiento']].find(function (x) { return t.indexOf(x[1]) === 0; }); return h ? h[0] : ''; };
  SE.motivosDeReglas = function (envio) { return (envio || []).map(function (r) { return SE.MOTIVO_REGLA[SE.idRegla(r.regla || r)] || ''; }).filter(Boolean); };
  var N = function (s) { if (s == null || s === '') return null; if (typeof s === 'number') return s; var t = String(s).trim(); if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(',', '.'); var x = Number(t.replace(/[^\d.\-]/g, '')); return t === '' || isNaN(x) ? null : x; };
  var monto = function (n) { var C = window.SIRIUS_COMPANIA; return C && C.formatoMonto ? C.formatoMonto(n, { decimales: 0 }) : 'USD ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var lista = function (v) { return Array.isArray(v) ? v.slice() : String(v == null ? '' : v).split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
  var celda = function (o, nombres) { if (!o) return ''; for (var i = 0; i < nombres.length; i++) { if (o[nombres[i]] != null && o[nombres[i]] !== '') return String(o[nombres[i]]); } return ''; };
  // ctx: { val: { clave: valor del informe }, suma, quien: { tipo: 'completa'|'inspector'|'tercero', interno, facultad, externo, modalidad, nombre },
  //        controles: [{ texto, origen }] (abiertos), componentes: [filas], averias: [filas], anio, opts: { decision, envio, condiciones } (opciones del campo publicado) }
  SE.asegurabilidad = function (ctx) {
    ctx = ctx || {}; var v = ctx.val || {}, q = ctx.quien || {}, lim = SE.limiteDeterminacion(), anio = ctx.anio || SE.anioActual();
    var suma = ctx.suma != null ? Number(ctx.suma) : N(v.em_suma_asegurada), vrn = N(v.em_vrn), reglas = [], puntos = [];
    var sumaL = suma != null ? SE.valorLimite(suma, ctx.datos) : null, sTx = SE.sumaLimiteTxt(ctx.datos), conImp = sTx !== 'La suma asegurada'; /* VR-1 · DEC-324: el límite compara el valor de calificacion.limiteValor (con implementos, si el equipo los tiene) */
    var OP = ctx.opts || {}, enOpc = function (L, t) { return !!t && (!L || L.indexOf(t) >= 0); } /* AS-1b: si el campo publicado ya no trae la opción, se omite */;
    var regla = function (id, det, origen) { reglas.push({ id: id, texto: SE.MOTIVO_REGLA[id], detalle: det }); puntos.push({ id: id, texto: REGLA[id] + ': ' + det, origen: 'Regla de envío · ' + origen, tono: 'warning' }); };
    if (sumaL != null && sumaL > lim) { regla('suma', (conImp ? 'con implementos ' : '') + monto(sumaL) + ' (límite ' + monto(lim) + ')', 'Solicitud'); if (conImp) puntos[puntos.length - 1].texto = sTx.replace(/^La s/, 'S') + ' mayor a ' + String(lim).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ': ' + monto(sumaL) + ' (límite ' + monto(lim) + ')'; }
    var rel = suma != null && vrn ? suma / vrn * 100 : null; if (rel != null && rel < 90) regla('infraseguro', 'asegurado al ' + Math.round(rel) + ' % del VRN (' + monto(suma) + ' de ' + monto(vrn) + ')', 'Valores');
    if (v.em_matricula === 'No' || v.em_matricula === 'En trámite') regla('matricula', 'matrícula «' + v.em_matricula + '»', 'Documentación');
    var fab = N(v.em_anio_fabricacion), serv = N(v.em_anio_servicio), base = serv || fab, edad = fab ? anio - fab : null;
    if (edad != null && edad > 15) regla('antiguedad', edad + ' años desde la fabricación (' + fab + ')', 'Identificación');
    var hor = N(v.em_horometro), horU = N(v.em_horometro_ultimo), anios = base ? Math.max(1, anio - base) : null, hAnio = hor != null && anios ? Math.round(hor / anios) : null, inc = [];
    if (hor != null && horU != null && hor < horU) inc.push('horómetro ' + hor + ' h menor que el del último mantenimiento (' + horU + ' h)');
    if (hAnio != null && hAnio > 3000) inc.push(hAnio + ' h/año (más de 3.000)');
    if (inc.length) regla('horometro', inc.join(' · '), 'Identificación y mantenimiento');
    var sinM = []; if (v.em_bitacora === 'No') sinM.push('bitácora «No»'); if (v.em_preventivo === 'No') sinM.push('mantenimiento preventivo «No»');
    if (sinM.length) regla('mantenimiento', sinM.join(' · '), 'Mantenimiento');
    (ctx.controles || []).forEach(function (c) { puntos.push({ id: 'control', texto: 'Control abierto: ' + (c.texto || 'sin descripción'), origen: c.origen || 'Controles del caso', tono: 'info' }); });
    if (v.em_siniestros === 'Sí') puntos.push({ id: 'siniestros', texto: 'Siniestros en los últimos 3 años: Sí' + (v.em_siniestros_detalle ? ' · ' + v.em_siniestros_detalle : ''), origen: 'Historial', tono: 'info' });
    (ctx.componentes || []).forEach(function (r) { var est = celda(r, ['Estado', 'estado']); if (est === 'Malo') puntos.push({ id: 'componente', texto: 'Componente en mal estado: ' + (celda(r, ['Componente', 'componente']) || '—') + (celda(r, ['Observación', 'obs']) ? ' · ' + celda(r, ['Observación', 'obs']) : ''), origen: 'Estado por componentes', tono: 'info' }); });
    (ctx.averias || []).forEach(function (r) { var g = celda(r, ['Gravedad', 'grav', 'gravedad']); if (g === 'Alta') puntos.push({ id: 'averia', texto: 'Avería de gravedad alta: ' + (celda(r, ['Pieza', 'pieza']) || '—') + (celda(r, ['Tipo de daño', 'tipo']) ? ' · ' + celda(r, ['Tipo de daño', 'tipo']) : ''), origen: 'Averías', tono: 'info' }); });
    // Quién puede determinar.
    var motivos = [];
    if (q.tipo === 'inspector') motivos.push(q.externo ? 'Inspector externo en ' + (q.modalidad || 'Presencial') + ': el inspector en campo no determina; solo envía a calificación' : 'El inspector en campo no determina en Equipo y maquinaria: solo envía a calificación');
    else if (q.tipo === 'tercero') motivos.push('Lo completa ' + (q.nombre || 'un tercero') + ' (externo): solo puede enviar a calificación');
    else if (!q.interno || !q.facultad || !cal().determinacionCompletado) motivos.push('Sin facultad para determinar este caso: solo puedes enviar a calificación');
    if (sumaL != null && sumaL > lim) motivos.unshift(sTx.replace(/^La s/, 'S') + ' mayor a ' + monto(lim) + ': derivación obligatoria a calificación'); /* VR-1 */
    var puede = !motivos.length, opciones = (puede ? SE.DECISIONES.slice() : ['Enviar a calificación']).filter(function (x) { return enOpc(OP.decision, x); });
    // Sugerencias: motivos de las reglas que se cumplen (PE-2c · DEC-320: sin condiciones; los hallazgos siguen en «Puntos a considerar»).
    var sugMotivos = reglas.map(function (r) { return r.texto; }), H = {};
    if ((ctx.controles || []).length) sugMotivos.push(SE.MOTIVO_REGLA.controles); /* controles abiertos → «Diferencias de datos (controles de lectura)» */
    sugMotivos = sugMotivos.filter(function (t) { return enOpc(OP.envio, t); });
    if (v.em_gps === 'No') H.sinGps = true;
    if (v.em_extintor === 'No') H.extintor = true; else if (v.em_extintor === 'Sí' && v.em_vigencia_extintor) { var m = /^(\d{2})\/(\d{2})\/(\d{2,4})$/.exec(v.em_vigencia_extintor), hoy = (window.SIRIUS_EJEMPLO && window.SIRIUS_EJEMPLO.ahora) ? window.SIRIUS_EJEMPLO.ahora() : new Date(); if (m) { var y = Number(m[3]) < 100 ? 2000 + Number(m[3]) : Number(m[3]); if (new Date(y, Number(m[2]) - 1, Number(m[1])) < hoy) H.extintor = true; } }
    if (v.em_matricula === 'No' || v.em_matricula === 'En trámite') H.sinMatricula = true;
    if (rel != null && rel < 90) H.infraseguro = true;
    if ((ctx.averias || []).some(function (r) { return celda(r, ['Gravedad', 'grav', 'gravedad']) === 'Alta'; })) H.averias = true;
    var sugCond = []; /* PE-2c · DEC-320: ya no se sugieren condiciones (son garantías que se definen al calificar) */
    var sumaTxt = suma != null ? monto(suma) : 'sin dato';
    return { puede: puede, motivos: motivos, motivo: motivos[0] || '', opciones: opciones, limite: lim, suma: suma, reglas: reglas, puntos: puntos, sugMotivos: sugMotivos, sugCond: sugCond, hallazgos: H,
      aviso: puede ? 'Puedes determinar: completas como usuario interno con facultad y la suma asegurada (' + sumaTxt + ') no supera ' + monto(lim) + '.' : 'Solo «Enviar a calificación» · ' + motivos.join(' · ') + '.' };
  };
  // Aplica las sugerencias al valor del informe sin pisar lo que quien completa ya cambió: devuelve { decision, motivosEnvio, marcados } (PE-2c: sin condiciones).
  SE.sugerirAsegurabilidad = function (A, v, tocados) {
    tocados = tocados || {}; var out = { marcados: {} }, dec = v.em_decision_inspector || '';
    if (dec && A.opciones.indexOf(dec) < 0) dec = ''; if (!dec && A.opciones.length === 1 && !tocados.em_decision_inspector) { dec = A.opciones[0]; out.marcados.em_decision_inspector = true; }
    out.decision = dec;
    if (dec === 'Enviar a calificación' && !tocados.em_motivos_envio_calificacion) { var cur = lista(v.em_motivos_envio_calificacion), nv = cur.concat(A.sugMotivos.filter(function (x) { return cur.indexOf(x) < 0; })); out.motivosEnvio = nv.join(', '); if (nv.length > cur.length) out.marcados.em_motivos_envio_calificacion = A.sugMotivos.slice(); }
    return out; };
  SE.listaValores = lista;
  // «Puntos a considerar» (solo lectura) y quién puede determinar, arriba de la decisión del informe. datos: lo que devuelve SE.asegurabilidad.
  window.SiriusEquipoPuntos = function (p) {
    var R = window.React, h = R.createElement, A = p.datos || {}, P = A.puntos || [];
    var chip = function (t, tono) { return h('span', { style: { padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', background: tono === 'warning' ? 'var(--alert-warning-bg, #FDF3DC)' : 'var(--surface-subtle, #F4F6FA)', color: tono === 'warning' ? '#8A5A00' : 'var(--text-muted)' } }, t); };
    return h('div', { 'data-em-puntos': '', style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 } },
      h('section', { 'aria-labelledby': 'em-puntos-t', style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 14px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm, 8px)', background: 'var(--surface-subtle, #F7F9FC)' } },
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 10px' } }, h('h4', { id: 'em-puntos-t', style: { margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Puntos a considerar'),
          h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Solo lectura · lo que aplica a este equipo y de dónde sale')),
        P.length ? h('ul', { style: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 } }, P.map(function (x, i) {
          return h('li', { key: i, 'data-em-punto': x.id, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '4px 12px', padding: '6px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' } },
            h('span', { style: { fontSize: 14, lineHeight: 1.45, color: 'var(--text-strong)', minWidth: 0, flex: '1 1 260px' } }, x.texto), chip(x.origen, x.tono)); }))
          : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Nada que considerar: no se cumple ninguna regla de envío y no hay controles abiertos, siniestros, componentes en mal estado ni averías graves.')),
      h('div', { role: 'status', 'data-em-quien': A.puede ? 'puede' : 'enviar', style: { display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', borderRadius: 'var(--radius-sm, 8px)', background: A.puede ? 'var(--alert-info-bg, #E8F6FC)' : 'var(--alert-warning-bg, #FDF3DC)', fontSize: 14, lineHeight: 1.45, color: 'var(--text-strong)' } },
        h('strong', { style: { whiteSpace: 'nowrap' } }, 'Quién determina:'), h('span', null, A.aviso || '')));
  };

  // ---------- Plantilla «Equipo y maquinaria v1» ----------
  function plantilla() {
    var Q = D(), C = Q.categorias || [], MM = Q.marcasModelos || [], SINO = ['Sí', 'No'], VM = { k: 'em_matricula', v: 'Sí' };
    var F = function (k, l, t, o) { return Object.assign({ k: k, l: l, t: t }, o || {}); };
    var tipos = [].concat.apply([], C.map(function (c) { return c.tipos; }));
    // CAT-1b (SQL 138): también Categoría (eqcat), Tipo (eqtipos, según la categoría), Tipo de licencia (licencias), Uso (usosEquipo), Actividad (ciiu) y Motivos de no asegurable.
    // Etapa CT-1 · DEC-308: Marca, Modelo, Color y País de origen salen de los catálogos maestros (catalogo y dependeDe en el propio campo); las opciones son su copia, en MAYÚSCULAS.
    var CMq = window.SIRIUS_CATALOGOS_MAESTROS || {}, MQ = (CMq.marcasMaquinaria && CMq.marcasMaquinaria.length) ? CMq.marcasMaquinaria : MM.map(function (m) { return { marca: String(m.marca).toUpperCase(), modelos: (m.modelos || []).map(function (x) { return { modelo: String(x).toUpperCase() }; }) }; });
    var marcas = MQ.map(function (m) { return m.marca; }), modelos = [].concat.apply([], MQ.map(function (m) { return (m.modelos || []).map(function (x) { return typeof x === 'string' ? x : x.modelo; }); }));
    var campos = {
      eqi: [F('em_categoria', 'Categoría', 'Catálogo', { catalogo: 'eqcat', req: 'PV', opts: C.map(function (c) { return c.nombre; }), help: 'Catálogos maestros › Categorías y tipos de equipo.' }),
        F('em_tipo', 'Tipo', 'Catálogo', { catalogo: 'eqtipos', dependeDe: 'em_categoria', req: 'PV', opts: tipos, help: 'Lista según la categoría elegida.' }),
        F('em_tipo_descripcion', 'Descripción del equipo', 'Texto', { req: 'PV', vis: { k: 'em_tipo', v: 'Otro (describir)' }, minLen: 5, help: 'Obligatoria si el tipo es «Otro (describir)»: mínimo 5 caracteres. El PDF muestra esta descripción y el caso queda en Conflictos como «Valor fuera de catálogo».' }),
        F('em_marca', 'Marca', 'Catálogo', { req: 'PV', opts: marcas, catalogo: 'marcasMaquinaria', src: ['Extracción automática'], help: 'Catálogos maestros › Marcas y modelos de equipo.' }),
        F('em_modelo', 'Modelo', 'Catálogo', { req: 'PV', opts: modelos, catalogo: 'modelosMaquinaria', dependeDe: 'em_marca', src: ['Extracción automática'], help: 'Catálogo según la marca elegida.' }),
        F('em_color', 'Color', 'Catálogo', { opts: (CMq.colores || []).slice(), catalogo: 'colores' }), F('em_anio_fabricacion', 'Año de fabricación', 'Número', { req: 'PV', src: ['Extracción automática'], help: 'Placa del fabricante.' }),
        F('em_anio_servicio', 'Año de puesta en servicio', 'Número', { req: 'PV', help: (Q.identificacion || {}).anios || '' }), F('em_pais', 'País de origen', 'Catálogo', { opts: (CMq.paises || []).slice(), catalogo: 'paises' }),
        F('em_serie_chasis', 'Número de serie o chasis', 'Texto', { req: 'PV', src: ['Extracción automática'], help: 'Número de serie o de chasis de la máquina, tal como figura en la placa del fabricante, grabado en el bastidor o en la matrícula. Sin formato fijo: se escribe en mayúsculas, sin espacios.' }),
        F('em_numero_motor', 'Número de motor', 'Texto'), F('em_marca_motor', 'Marca del motor', 'Texto', { src: ['Extracción automática'] }), F('em_potencia', 'Potencia (HP)', 'Número', { src: ['Extracción automática'] }), F('em_capacidad', 'Capacidad', 'Texto', { help: 'Valor y unidad: t, kg, kW o m³.' }), F('em_peso_operativo', 'Peso operativo (kg)', 'Número', { src: ['Extracción automática'] }),
        F('em_horometro', 'Horómetro (h)', 'Número', { req: 'PV', src: ['Extracción automática'], help: (Q.identificacion || {}).horometro || '' }),
        F('em_horas_anio', 'Horas por año', 'Cálculo', { f: '{em_horometro} ÷ años desde la puesta en servicio' })],
      eqd: [F('em_matricula', 'Matrícula o registro', 'Opción única', { req: 'PV', opts: ['Sí', 'No', 'En trámite'] }), F('em_numero_matricula', 'Número de matrícula', 'Texto', { req: 'PV', vis: { k: 'em_matricula', v: 'Sí' } }),
        F('em_fecha_tramite', 'Fecha del trámite', 'Fecha', { req: 'PV', vis: { k: 'em_matricula', v: 'En trámite' } }),
        F('em_anio_matricula', 'Año de la matrícula', 'Número', { src: ['Extracción automática'], vis: Object.assign({}, VM) }), F('em_vigencia_matricula', 'Caducidad de la matrícula', 'Fecha', { src: ['Extracción automática'], vis: Object.assign({}, VM) }), F('em_especie_matricula', 'Número de especie', 'Texto', { src: ['Extracción automática'], vis: Object.assign({}, VM) }),
        F('em_propietario', 'Propietario según la matrícula', 'Texto', { src: ['Extracción automática'], vis: Object.assign({}, VM) }), F('em_identificacion_propietario', 'Cédula o RUC del propietario', 'Texto', { src: ['Extracción automática'], vis: Object.assign({}, VM) }), F('em_avaluo_matricula', 'Avalúo según la matrícula', 'Moneda', { src: ['Extracción automática'], vis: Object.assign({}, VM) }),
        F('em_condicion_matricula', 'Condición de la matrícula', 'Texto', { src: ['Extracción automática'], vis: VM, help: 'Por ejemplo: RESERVA DE DOMINIO.' }), F('em_documento_propiedad', 'Documento de propiedad', 'Opción única', { opts: ['Factura', 'Contrato'] }),
        F('em_licencia', 'Licencia del operador', 'Sí/No', { req: 'PV', opts: SINO }), F('em_tipo_licencia', 'Tipo de licencia', 'Catálogo', { catalogo: 'licencias', opts: ['E', 'G'], vis: { k: 'em_licencia', v: 'Sí' }, src: ['Extracción automática'] }),
        F('em_vigencia_licencia', 'Vigencia de la licencia', 'Fecha', { vis: { k: 'em_licencia', v: 'Sí' }, src: ['Extracción automática'] }), F('em_permiso_operacion', 'Permiso de operación', 'Opción única', { opts: ['Sí', 'No', 'No aplica'] }),
        F('em_ficha_tecnica', 'Ficha técnica o catálogo', 'Sí/No', { opts: SINO }), F('em_contrato_arrendamiento', 'Contrato de arrendamiento', 'Sí/No', { opts: SINO, vis: { k: 'em_uso', v: 'Alquiler a terceros' } })],
      equ: [F('em_uso', 'Uso', 'Opción única', { catalogo: 'usosEquipo', req: 'PV', opts: ['Propio', 'Alquiler a terceros', 'Contratista'] }), F('em_actividad', 'Actividad', 'Catálogo', { catalogo: 'ciiu', req: 'PV', opts: ['Construcción', 'Minería', 'Petrolera', 'Agrícola', 'Portuaria', 'Industrial', 'Otra'] }),
        F('em_horas_dia', 'Horas promedio por día', 'Número'), F('em_turnos', 'Turnos por día', 'Número'), F('em_operador', 'Operador', 'Opción única', { opts: ['Propio', 'Tercero'] }), F('em_experiencia_operador', 'Experiencia del operador (años)', 'Número'),
        F('em_fecha_nac_operador', 'Fecha de nacimiento del operador', 'Fecha', { help: 'Con ella se calcula la edad del operador a la fecha de la inspección.', llenado: {"como": "captura", "donde": "Ambos", "captura": "Fecha", "obligatorio": "no"} }), /* FO-1 · DEC-333: como en la base (SQL 129) */
        F('em_edad_operador', 'Edad del operador', 'Cálculo', { f: 'EDAD({em_fecha_nac_operador})', locked: true, help: 'Años cumplidos a la fecha de la inspección del informe, con la fecha de nacimiento del operador.', llenado: {"como": "auto", "donde": "Oficina", "fuente": "Cálculo de la plantilla", "obligatorio": "no"} }),
        F('em_ubicacion_inspeccion', 'Ubicación de la inspección', 'Ubicación', { req: 'P' }), /* UB-1 · DEC-319: como en la base (SQL 118): mapa con el punto, la dirección, cantón y provincia; arranca con la mediana del GPS de las fotos. PE-2a: obligatorio en Presencial */
        F('em_lugar_trabajo', 'Lugar de trabajo actual', 'Texto'), F('em_pernocta', 'Lugar donde pasa la noche', 'Opción única', { req: 'PV', opts: ['Patio cerrado', 'Obra', 'Vía pública'] }),
        F('em_traslados', 'Traslados entre obras', 'Opción única', { opts: ['Cama baja', 'Por sus medios', 'No se traslada'] })],
      eqm: [F('em_bitacora', 'Bitácora', 'Sí/No', { req: 'PV', opts: SINO }), F('em_preventivo', 'Mantenimiento preventivo', 'Sí/No', { req: 'PV', opts: SINO }), F('em_frecuencia', 'Frecuencia (cada N horas)', 'Número', { vis: { k: 'em_preventivo', v: 'Sí' } }),
        F('em_correctivo', 'Mantenimiento correctivo', 'Sí/No', { opts: SINO }), F('em_ultimo_mantenimiento', 'Último mantenimiento', 'Fecha'), F('em_horometro_ultimo', 'Horómetro en el último mantenimiento', 'Número'),
        F('em_mantenimiento_quien', 'Quién lo realiza', 'Opción única', { opts: ['Personal propio', 'Concesionario', 'Taller externo'] }), F('em_chequeo_previo', 'Chequeo antes del uso por el operador', 'Sí/No', { opts: SINO })],
      eqs: [F('em_extintor', 'Extintor', 'Sí/No', { req: 'PV', opts: SINO }), F('em_vigencia_extintor', 'Vigencia del extintor', 'Fecha', { vis: { k: 'em_extintor', v: 'Sí' } }), F('em_gps', 'GPS o rastreo', 'Sí/No', { req: 'PV', opts: SINO }),
        F('em_gps_proveedor', 'Proveedor del rastreo', 'Texto', { vis: { k: 'em_gps', v: 'Sí' } }), F('em_inmovilizador', 'Inmovilizador', 'Sí/No', { opts: SINO }), F('em_alarma_retroceso', 'Alarma de retroceso', 'Sí/No', { opts: SINO }),
        F('em_rops', 'Cabina con estructura antivuelco (ROPS/FOPS)', 'Opción única', { opts: ['Sí', 'No', 'No aplica'] }), F('em_balizas', 'Balizas y luces', 'Sí/No', { opts: SINO }),
        F('em_vigilancia', 'Vigilancia del lugar de pernocta', 'Opción única', { opts: ['Guardia', 'Cámaras', 'Ninguna'] })],
      eqc: [F('em_componentes', 'Estado por componentes', 'Grilla', { req: 'PV', cols: ['Componente', 'Estado', 'Observación', 'Foto'], rows: ['Motor', 'Sistema hidráulico', 'Neumáticos u orugas', 'Cabina y vidrios', 'Implemento', 'Estructura y chasis', 'Sistema eléctrico'], help: 'Estado: Bueno, Regular o Malo.' })],
      eqa: [F('em_averias', 'Averías', 'Grilla', { cols: ['Pieza', 'Tipo de daño', 'Gravedad', 'Foto'], preex: true, help: 'Preexistencias del equipo; mismo modelo que Vehículos.' })],
      eqx: [F('em_implementos', 'Implementos y accesorios', 'Grilla', { cols: ['Descripción', 'Marca', 'Serie', 'Valor'], help: 'Se suman como extras.' })],
      eqv: [F('em_suma_asegurada', 'Suma asegurada', 'Moneda', { locked: true, src: ['Solicitud'], help: 'De la solicitud; no se edita en el informe.' }),
        F('em_vrn', 'VRN de referencia', 'Moneda', { req: 'PV', min: 0, help: (Q.valores || {}).vrn || '' }),
        F('em_vrn_fuente', 'Fuente del VRN', 'Catálogo', { req: 'PV', opts: ['Cotización', 'Lista de precios', 'Factura de equipo nuevo', 'Catálogo de referencias'] }),
        F('em_vrn_evidencia', 'Evidencia del VRN', 'Texto', { req: 'PV', help: (Q.valores || {}).sinEvidencia || '' }), F('em_modelo_equivalente', 'Modelo equivalente', 'Texto', { help: 'Si el original ya no se fabrica.' }),
        F('em_valor_real', 'Valor real', 'Cálculo', { f: '{em_vrn} × (1 − DEPRECIACION_EQUIPO({em_anio_servicio}, {em_anio_fabricacion}, {em_horometro}) / 100)' /* EQ-2 · DEC-314: la fórmula de la base (SQL 113) */, help: ((Q.valores || {}).depreciacion || {}).nota || '' }),
        F('em_relacion_sa_vrn', 'Relación suma asegurada / VRN', 'Cálculo', { f: '{em_suma_asegurada} / {em_vrn} × 100', alertas: [{ op: 'menor', a: 90, txt: 'Infraseguro' }, { op: 'mayor', a: 110, txt: 'Sobreseguro' }] }),
        F('em_valor_implementos', 'Valor de implementos', 'Cálculo', { f: 'SUMA({em_implementos}.valor)' })],
      eqh: [F('em_siniestros', 'Siniestros en los últimos 3 años', 'Sí/No', { opts: SINO }), F('em_siniestros_detalle', 'Detalle', 'Texto', { vis: { k: 'em_siniestros', v: 'Sí' } })],
      // AS-1 · DEC-315 · DEC-143 · DEC-215: la sección «Asegurabilidad» como la publicó la base (SQL 114). Determinar solo quien completa siendo interno con facultad
      // y con suma asegurada hasta calificacion.limiteDeterminacion; el informe filtra las opciones (SiriusEquipos.asegurabilidad).
      eqr: [F('em_decision_inspector', 'Decisión del inspector', 'Opción única', { req: 'PVD', opts: SE.DECISIONES.slice() }),
        F('em_cobertura', 'Cobertura sugerida', 'Opción única', { req: 'PVD', opts: SE.OPC.cobertura.slice() }),
        F('em_motivos_no_asegurable', 'Motivos de no asegurable', 'Opción múltiple', { catalogo: 'motivosNoAsegurable', req: 'PVD', opts: SE.OPC.noAsegurable.slice(), vis: { k: 'em_decision_inspector', v: 'Determinar como no asegurable' } }),
        F('em_motivo_no_asegurable_detalle', 'Detalle del motivo', 'Texto', { vis: { k: 'em_decision_inspector', v: 'Determinar como no asegurable' }, help: 'Obligatorio solo si eliges «Otro».' }),
        F('em_motivos_envio_calificacion', 'Motivos de envío a calificación', 'Opción múltiple', { req: 'PVD', opts: SE.OPC.envio.slice(), vis: { k: 'em_decision_inspector', v: 'Enviar a calificación' } }),
        F('em_motivo_envio_detalle', 'Detalle del envío', 'Texto', { vis: { k: 'em_decision_inspector', v: 'Enviar a calificación' } }),
        F('em_observacion_general', 'Observación general', 'Texto'), F('em_firma_atiende', 'Firma de quien atiende', 'Foto', { req: 'P' })] };
    var secciones = (Q.formulario || {}).secciones.map(function (s) { return [s.id, s.titulo]; });
    var EX = { eq_placa_fabricante: ['Placa del fabricante'], eq_tablero: ['Horómetro'], eq_doc_licencia_f: ['Licencia del operador'], eq_doc_matricula: ['Matrícula del equipo'] };
    // DEC-307: los dos pasos de la matrícula y los campos que cada uno alimenta (la lectura con IA los llena; el mapeo de «lectura» lo trae la base).
    var FX = { eq_doc_matricula: ['em_matricula', 'em_numero_matricula', 'em_fecha_tramite', 'em_anio_matricula', 'em_vigencia_matricula', 'em_propietario', 'em_identificacion_propietario', 'em_avaluo_matricula', 'em_condicion_matricula'],
      eq_doc_matricula_maquina: ['em_especie_matricula', 'em_tipo', 'em_marca', 'em_modelo', 'em_serie_chasis', 'em_anio_fabricacion', 'em_marca_motor', 'em_numero_motor', 'em_potencia'] };
    var SEC = { Exteriores: ['eqc', 'eqa'], Cabina: ['eqc'], Identificación: ['eqi'], Equipamiento: ['eqc'], Seguridad: ['eqs'], Daños: ['eqa'], Documentos: ['eqd'] };
    var pasos = (Q.pasosFoto || []).map(function (p) { var rep = p[0] === 'eq_danos';
      return { id: p[0], group: p[2], name: p[1], req: { P: !!p[3], V: !!p[4], A: false, D: false }, min: p[3] || p[4] ? 1 : 0, max: rep ? 30 : 1, rep: rep, ex: EX[p[0]] || [], feedsX: (FX[p[0]] || []).slice(), link: rep ? 'em_averias' : '',
        guide: 'Marco de encuadre · ' + p[1].toLowerCase(), sec: p[0] === 'eq_tablero' ? ['eqi', 'eqc'] : p[0] === 'eq_doc_matricula_maquina' ? ['eqd', 'eqi'] : (SEC[p[2]] || []), doc: p[0] === 'eq_doc_matricula' ? 'Matrícula del equipo' : p[0] === 'eq_doc_matricula_maquina' ? 'Matrícula de la máquina' : p[0] === 'eq_doc_licencia_f' ? 'Licencia del operador' : p[0] === 'eq_placa_fabricante' ? 'Placa del fabricante' : '',
        pd: /licencia/.test(p[0]), vis: p[0] === 'eq_gps' ? { k: 'em_gps', v: 'Sí' } : null }; });
    var F0 = Q.formulario || {};
    return { nombre: F0.ramo || RAMO, version: F0.version || 1, estado: F0.estado || 'Vigente', desde: '2026-10-14', mod: '2026-10-13', by: 'Andrea Salazar', composicion: F0.composicion || 'Equipo móvil', tipoObjeto: 'Equipo móvil', ramos: (Array.isArray(F0.ramos) ? F0.ramos : [F0.ramo || RAMO]).slice() /* RG-6a · SQL 223 */,
      sinAutoinspeccion: true, extraccion: (Q.extraccion || []).slice(), pasos: pasos, campos: campos, secciones: secciones };
  }

  // ---------- Caso de ejemplo 20204 ----------
  // PE-2a · DEC-310: datos de ejemplo que también capturó la inspección del caso 20204 (FICTICIOS): marca del motor, potencia y peso, matrícula y propietario
  // (E2, con matrícula), lugar de trabajo, traslados, turnos y experiencia, cobertura y observación (PE-2c: sin condiciones), y la ubicación de la inspección
  // (E1 desde las fotos; E2 elegida en el mapa y por confirmar; E3 sin ubicación). E2 trae una serie larga (24 caracteres) para la tarjeta del PDF.
  var UB_COCA = { direccion: 'Vía Coca–Lago Agrio km 4, patio de maquinaria', ciudad: '2201', canton: 'Francisco de Orellana', provincia: 'Orellana' };
  var EXTRA_PE2A = {
    '20204-E1': { em_marca_motor: 'Caterpillar', em_potencia: 188, em_peso_operativo: 18500, em_lugar_trabajo: 'Obra vía El Coca – Loreto, km 12', em_traslados: 'Cama baja', em_turnos: 1, em_experiencia_operador: 8, em_permiso_operacion: 'Sí', em_ficha_tecnica: 'Sí',
      em_cobertura: 'Todo riesgo de equipo y maquinaria', em_observacion_general: 'Equipo en operación normal; se recomienda instalar rastreo GPS antes de emitir.',
      em_ubicacion_inspeccion: Object.assign({ punto: [-0.4634, -76.9842], precision: 6, origen: 'Fotos', fotos: 19, porConfirmar: false }, UB_COCA) },
    '20204-E2': { em_serie_chasis: 'KMTPC210LC11A55101488-EC', em_marca_motor: 'Komatsu', em_potencia: 165, em_peso_operativo: 22100, em_anio_matricula: 2026, em_vigencia_matricula: '31/12/2026', em_especie_matricula: 'B-0000001', em_documento_propiedad: 'Factura',
      em_propietario: 'CONSTRUCTORA AMAZONÍA SACHA S.A.', em_identificacion_propietario: '1791234567001', em_avaluo_matricula: 82090, em_condicion_matricula: 'RESERVA DE DOMINIO', em_lugar_trabajo: 'Bloque 61, plataforma Auca Sur', em_traslados: 'Cama baja', em_turnos: 2, em_experiencia_operador: 12,
      em_cobertura: 'Todo riesgo de equipo y maquinaria', em_ubicacion_inspeccion: Object.assign({ punto: [-0.4651, -76.9861], precision: null, origen: 'Mapa', fotos: 17, porConfirmar: true }, UB_COCA) },
    '20204-E3': { em_marca_motor: 'Toyota', em_potencia: 60, em_peso_operativo: 4200, em_lugar_trabajo: 'Bodega de repuestos, El Coca', em_traslados: 'No se traslada', em_turnos: 1, em_experiencia_operador: 5, em_cobertura: 'Incendio y robo' } };
  function construir() {
    var e = E(), Q = D(), X = Q.ejemplo; if (!e || !X || !Q.formulario) return;
    e.plantillas = e.plantillas || {}; if (!e.plantillas[PL]) e.plantillas[PL] = plantilla();
    if ((e.casos || []).some(function (c) { return c.id === X.caso; })) return;
    var GPS = [-0.4634, -76.9842], insp = ['14/10/26 · 09:40', '14/10/26 · 10:35', '14/10/26 · 11:25'], carga = '15/10/26 · 15:50';
    e.equipos = e.equipos || []; e.evidencias = e.evidencias || {};
    var riesgos = X.equipos.map(function (q, i) {
      var val = SE.valores(q), envio = SE.reglas(q, val), doc = q.documentacion || {}, uso = q.uso || {}, man = q.mantenimiento || {}, seg = q.seguridad || {};
      var cm = {
        em_categoria: q.categoria, em_tipo: q.tipo, em_tipo_descripcion: q.descripcion, em_marca: q.marca, em_modelo: q.modelo, em_color: q.color, em_anio_fabricacion: q.anioFab, em_anio_servicio: q.anioServicio, em_pais: q.pais, em_serie_chasis: q.pin, em_numero_motor: q.motor, em_capacidad: q.capacidad, em_horometro: q.horometro,
        em_matricula: doc.matricula, em_numero_matricula: doc.numero || '', em_fecha_tramite: doc.tramite ? fecha(doc.tramite) : '', em_licencia: doc.licencia, em_tipo_licencia: doc.tipoLicencia || '', em_vigencia_licencia: doc.vigenciaLicencia ? fecha(doc.vigenciaLicencia) : '',
        em_uso: uso.uso, em_actividad: uso.actividad, em_horas_dia: uso.horasDia, em_operador: uso.operador, em_pernocta: uso.pernocta,
        em_bitacora: man.bitacora, em_preventivo: man.preventivo, em_frecuencia: man.frecuencia, em_ultimo_mantenimiento: man.ultimo ? fecha(man.ultimo) : '', em_mantenimiento_quien: man.quien, em_chequeo_previo: man.chequeo,
        em_extintor: seg.extintor, em_vigencia_extintor: seg.vigenciaExtintor ? fecha(seg.vigenciaExtintor) : '', em_gps: seg.gps, em_gps_proveedor: seg.proveedor || '', em_alarma_retroceso: seg.alarmaRetroceso, em_rops: seg.rops, em_vigilancia: uso.vigilancia,
        em_suma_asegurada: q.sumaAsegurada, em_vrn: q.vrn, em_vrn_fuente: SE.fuenteDe(q.vrnFuente), em_vrn_evidencia: q.vrnFuente, em_decision_inspector: 'Enviar a calificación', em_motivos_envio_calificacion: SE.motivosDeReglas(envio).join(', ') /* AS-1: los motivos de las reglas que se cumplieron */ };
      var campos = {}; Object.keys(cm).forEach(function (k) { if (cm[k] !== undefined && cm[k] !== '') campos[k] = { v: cm[k] }; });
      var ex = EXTRA_PE2A[q.id] || {}; Object.keys(ex).forEach(function (k) { campos[k] = { v: ex[k] }; }); /* PE-2a · DEC-310: lo que también capturó la inspección (motor, matrícula, uso, asegurabilidad y la ubicación) */
      var grillas = { em_componentes: Object.keys(q.componentes || {}).map(function (k) { return { componente: k, estado: q.componentes[k], obs: '', foto: q.componentes[k] !== 'No aplica' }; }), em_averias: (q.averias || []).map(function (a) { return { pieza: a.pieza, desc: a.descripcion || '', tipo: a.tipo, grav: a.gravedad, sup: a.superficie != null ? String(a.superficie).replace('.', ',') : '', prof: a.profundidad || '', foto: a.foto || '', estado: 'aceptada', by: X.visita.inspector, at: insp[i] || carga }; }),   // etapa 12a-b
        em_implementos: (q.implementos || []).map(function (x) { return { desc: x[0], marca: x[1], serie: x[2], valor: x[3] }; }) };
      var label = q.marca + ' ' + q.modelo, ev = [['15/10/26 · 16:00', envio.length ? 'Enviado a calificación por regla: ' + envio.map(function (r) { return r.regla + (r.pct ? ' (' + r.pct + ')' : ''); }).join(', ') : 'Enviado a calificación', 'Sistema'], [carga, 'Informe de inspección registrado · ' + label, X.visita.inspector]];
      e.equipos.push({ caso: X.caso, riesgo: q.id, label: label, placa: '', marca: q.marca, modelo: q.modelo, anio: q.anioFab, tipo: q.tipo, categoria: q.categoria, modalidad: X.visita.modalidad, inspector: X.visita.inspector, fechaInspeccion: fecha(X.visita.fecha), formulario: PL,
        informe: { estado: 'Enviado', visita: 'V1', canal: 'App del inspector', registradoPor: X.visita.inspector, inspeccion: insp[i], carga: carga, campos: campos, grillas: grillas }, sucursal: X.sucursal, lugar: X.ciudad, resultado: 'regla', envio: envio, eventos: ev, eq: q });
      // Fotos de los pasos exigidos en Presencial (con hora, GPS del patio y el dispositivo de la app del inspector).
      var T = e.plantillas[PL], fotos = {}, j = 0, m = /(\d\d)\/(\d\d)\/(\d\d) · (\d\d):(\d\d)/.exec(insp[i]);
      T.pasos.forEach(function (s) { if (!s.req.P) return; var t = new Date(2000 + Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5]) + Math.floor(j * 1.4)), k = j++;
        fotos[s.id] = [{ id: q.id + '-' + s.id + '-1', at: pad(t.getDate()) + '/' + pad(t.getMonth() + 1) + '/' + String(t.getFullYear()).slice(2) + ' · ' + pad(t.getHours()) + ':' + pad(t.getMinutes()),
          gps: { lat: +(GPS[0] + i * 0.00018 + ((k * 7) % 11 - 5) * 0.00001).toFixed(5), lng: +(GPS[1] + i * 0.00021 + ((k * 5) % 9 - 4) * 0.00001).toFixed(5), prec: 4 + (k % 5) }, disp: 'Samsung Galaxy A54 · App del inspector 3.2', canal: 'App del inspector', marca: '' }]; });
      e.evidencias[q.id] = { fotos: fotos };
      return { id: q.id, label: label, nowrap: true, detalle: q.tipo + ' · ' + q.anioFab, cobertura: 'Todo riesgo', total: q.sumaAsegurada, estado: 'Pendiente calificación', envio: envio };
    });
    var V = X.visita, ct = X.contacto || {};
    e.casos.push({ id: X.caso, orden: 'OE-2026-09040', origen: X.origen, ramo: RAMO, ramos: [RAMO], broker: X.broker, asegurado: X.asegurado, ident: X.ruc, placa: '', bien: X.equipos.length + ' equipos · ' + X.ciudad.replace(/ \(.*\)$/, ''), fecha: '2026-10-13', sucursal: X.sucursal, ciudad: X.ciudad.replace(/ \(.*\)$/, ''),
      prov: 'Orellana', canton: 'Francisco de Orellana', dir: X.direccion, tel: ct.celular, correo: ct.correo, backoffice: X.backoffice, estado: X.estado, responsable: X.backoffice, comercial: X.comercial, tipoRiesgo: RAMO, composicion: 'Equipo móvil', riesgos: riesgos });
    e.visitas = e.visitas || {}; e.visitas[X.caso] = [{ id: 'V1', mod: V.modalidad, inspector: V.inspector, fecha: V.fecha, hIni: V.franja[0], hFin: V.franja[1], dir: X.direccion, inter: '', ref: 'Patio de maquinaria', riesgos: X.equipos.map(function (q) { return q.id; }), estado: 'Realizada', cName: ct.nombre, cCel: ct.celular, cMail: ct.correo }];
    e.detallesCasos = e.detallesCasos || {};
    e.detallesCasos[X.caso] = { same: true, sol: { nombre: X.asegurado, ident: X.ruc, correo: ct.correo, tel: ct.celular, prov: 'Orellana', canton: 'Francisco de Orellana', dir: X.direccion }, objTitle: 'Equipos', obj: [], values: [],
      contacto: { nombre: ct.nombre + ' (' + ct.cargo + ')', cel: ct.celular, correo: ct.correo }, rec: { score: 46, nivel: 'Riesgo medio', alertas: [], modalidad: 'Presencial', motivo: 'Tres equipos en un mismo patio; fuera de la ciudad base del inspector.' },
      aps: '—', linea: 'Corporativos', tipo: 'Emisión nueva', califs: [{ title: 'Calificación', estado: 'Pendiente', obs: 'Cada equipo se califica con su propio informe.', user: '—', fecha: '—' }], seg: null,
      insp: { modalidad: V.modalidad, inspector: V.inspector, realizada: fecha(V.fecha) + ' · ' + V.franja[0], lugarLabel: 'Dirección', lugar: X.direccion + ', ' + X.ciudad },
      events: [['15/10/26 · 16:00', 'Informes de los ' + X.equipos.length + ' equipos enviados · pasa a calificación', 'Sistema'], [carga, 'Informes de inspección registrados · ' + X.equipos.length + ' equipos', V.inspector], [fecha(V.fecha) + ' · ' + V.franja[0], 'Visita presencial realizada · ' + V.inspector + ' (Eurosurvey) · ' + (V.nota || ''), V.inspector], ['13/10/26 · 10:20', 'Solicitud registrada · ' + X.equipos.length + ' equipos', 'Andrea Salazar']] };
  }
  SE.construir = construir;
  // PE-2a: si datos-ejemplo.js se volvió a cargar (un SIRIUS_EJEMPLO nuevo, sin el caso 20204), se vuelve a armar.
  SE.asegurar = function () { var e = E(); if (SE.listo() && e && e.plantillas && !e.plantillas[PL]) construir(); };
  window.SiriusEquipos = SE;
  // Los scripts pueden cargar en cualquier orden: se arma cuando SIRIUS_EJEMPLO y SIRIUS_EQUIPOS ya existen (las pantallas llaman también a construir()).
  SE.listo = function () { return !!(window.SIRIUS_EJEMPLO && window.SIRIUS_EJEMPLO.casos && window.SIRIUS_EQUIPOS && window.SIRIUS_EQUIPOS.ejemplo); };
  if (SE.listo()) construir(); else { var t0 = setInterval(function () { if (SE.listo()) { clearInterval(t0); construir(); } }, 20); }
})();
