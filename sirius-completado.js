// SIRIUS · Completado del informe por responsable (etapa P-6e-2 · DEC-207). HF-1 (11/12/2026): no toca React al cargar; Vista, Linea y Reasignar se crean en crear()
// cuando llega React; SCo.* (reglas, responsable, reasignación, publicación) no depende de React.
// Lee SIRIUS_COMPLETADO (datos-completado.js), SIRIUS_HONORARIOS (tarifa «Completado de informe»), SiriusUsuarios (agencias e independientes) y SiriusPublicar.
// · window.SiriusCompletado: reglas ordenadas (ramo, modalidad, sucursal, suma hasta → destino), el destino por defecto, el probador, el responsable de
//   cada caso (reglas, reasignación o lo que trae la base en informes[].responsable), la reasignación con motivo, la publicación y el honorario «Completado de informe».
// · Componentes: SiriusCompletado.Vista (Administración › Flujo › «Completado del informe»), SiriusCompletado.Linea (línea «Responsable del completado»
//   con «Reasignar…» en el caso) y SiriusCompletado.Reasignar (diálogo con destino, agencia o inspector y motivo obligatorio).
// RC-1 · DEC-353 (aprobado por David): condición «Tipo de inspector» (agencia, independiente, interno; vacío = cualquiera) y los destinos «Su agencia» (suAgencia) y
//   «El mismo inspector» (mismoInspector) junto a interno, una agencia e un inspector. Con la conexión, el responsable de cualquier informe sale de
//   informes[].responsable { tipo, agencia, usuario, regla, asignadoEn } (también en Presencial y Virtual guiada) y se marca «· su agencia» o «· el mismo
//   inspector» si coincide con el inspector de la visita; sin responsable (informes anteriores al SQL 147), como antes. Su agencia y el mismo inspector no cobran.
// Los cambios viven en memoria (al cambiar de escena vuelve lo del archivo con reset()). Con la conexión, la versión se publica con
// SiriusPublicar como SIRIUS_COMPLETADO = { version, reglas, porDefecto } y la reasignación va con accion('reasignarCompletado').
(function () {
  if (window.SiriusCompletado) return;
  const W = window, R = () => W.React, h = (...a) => R().createElement(...a), NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const D = () => W.SIRIUS_COMPLETADO || { reglas: [], porDefecto: { destino: 'interno', plazoHoras: 24 }, destinos: [], modalidades: [] };
  // RC-1: textos de la pantalla con respaldo (si la base entrega SIRIUS_COMPLETADO sin ellos, la pantalla sigue igual).
  const DEST0 = [{ id: 'interno', nombre: 'Ejecutivo de inspecciones (interno)', corto: 'Ejecutivo de inspecciones' }, { id: 'suAgencia', nombre: 'Su agencia', corto: 'Su agencia', delInspector: true }, { id: 'mismoInspector', nombre: 'El mismo inspector', corto: 'El mismo inspector', delInspector: true }, { id: 'agencia', nombre: 'Una agencia', corto: 'Una agencia' }, { id: 'independiente', nombre: 'Un inspector', corto: 'Un inspector' }];
  const TIP0 = [{ id: '', nombre: 'Cualquiera' }, { id: 'agencia', nombre: 'De agencia' }, { id: 'independiente', nombre: 'Independiente' }, { id: 'interno', nombre: 'Interno' }];
  const TIPO_TXT = { agencia: 'de agencia', independiente: 'independiente', interno: 'interno' };
  const clon = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x));
  const pad = (n) => String(n).padStart(2, '0');
  const SU = () => W.SiriusUsuarios || null, HN = () => W.SiriusHonorarios || null;
  const ahoraIso = () => { const E = W.SIRIUS_EJEMPLO || {}, d = E.ahora ? E.ahora() : new Date(2026, 9, 18, 20, 30); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const fmt = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)/.exec(s || ''); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) + ' · ' + m[4] + ':' + m[5] : String(s || ''); };
  const nuevo = () => { const d = D(); return { reglas: clon(d.reglas || []), porDefecto: clon(d.porDefecto || { destino: 'interno', plazoHoras: 24 }), ver: d.version || 1, hist: [], reasig: {}, pub: null }; };
  let S = nuevo(), ON = [];
  const SCo = { ctx: { informe: () => null } };
  SCo.on = (f) => { ON.push(f); return () => { ON = ON.filter((x) => x !== f); }; };
  const avisar = () => ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } });
  SCo.avisar = avisar;
  SCo.reset = () => { S = nuevo(); avisar(); };
  SCo.snap = () => clon(S);
  SCo.restore = (x) => { S = x || nuevo(); avisar(); };
  SCo.datos = D;
  SCo.version = () => S.ver;
  SCo.reglas = () => clon(S.reglas);
  SCo.porDefecto = () => clon(S.porDefecto);
  SCo.hist = () => S.hist.slice();
  SCo.fmt = fmt;
  SCo.ahora = ahoraIso;

  // ---------- Catálogos de los selectores (todo sale de los datos del sistema) ----------
  SCo.ramos = () => { const E = W.SIRIUS_EJEMPLO || {}, n = ['Vehículos'].concat((E.ramos || []).map((r) => r.nombre)); return n.filter((x, i) => x && n.indexOf(x) === i); };
  SCo.sucursales = () => (((W.SIRIUS_EJEMPLO || {}).catalogos || {}).sucursales || []).map((x) => typeof x === 'string' ? x : x.nombre || x.n).filter(Boolean);
  SCo.modalidades = () => (D().modalidades || ['Presencial', 'Virtual guiada', 'Autoinspección']).slice();
  SCo.sinInspectorMods = () => (D().sinInspector || ['Autoinspección']).slice();
  SCo.tiposInspector = () => (D().tiposInspector || TIP0).slice();
  // RC-1: tipo de inspector de una regla ('' = cualquiera; también 'Cualquiera' o null de la base).
  SCo.tipoRegla = (r) => { const t = String((r && r.tipoInspector) || '').toLowerCase(); return t === 'agencia' || t === 'independiente' || t === 'interno' ? t : ''; };
  // Tipo de inspector desde el tipo de usuario (Agencia, Externo, Interno) o desde el texto de la base.
  SCo.tipoDeUsuario = (t) => { const x = String(t || '').toLowerCase(); return /agencia/.test(x) ? 'agencia' : /extern|independ/.test(x) ? 'independiente' : /intern/.test(x) ? 'interno' : ''; };
  SCo.agencias = () => { const U = W.SIRIUS_USUARIOS || {}; return (U.agencias || []).filter((a) => a.estado !== 'Inactiva').map((a) => ({ id: a.id, nombre: SCo.corta(a.nombre) })); };
  // P-6f-b · DEC-214: la regla guarda la identificación del inspector independiente y muestra su nombre actual (las reglas anteriores, por nombre, se siguen leyendo).
  const MX = () => W.SiriusMaestros || null; SCo.nomI = (n) => (n && MX() ? MX().nombre(n) : n || ''); SCo.claveI = (n) => (n && MX() ? MX().clave(n) : n || '');
  // RC-1: inspectores de un tipo (para el probador): agencia, independiente o interno.
  SCo.inspectoresDeTipo = (t) => { const U = W.SIRIUS_USUARIOS || {}; return (U.usuarios || []).filter((u) => (u.roles || []).some((r) => /^Inspector/.test(r)) && u.estado !== 'Inactivo' && SCo.tipoDeUsuario(u.tipo) === t).map((u) => u.nombre); };
  SCo.independientes = () => { const U = W.SIRIUS_USUARIOS || {}; return (U.usuarios || []).filter((u) => u.tipo === 'Externo' && (u.roles || []).some((r) => /Inspector/.test(r))).map((u) => u.nombre); };
  SCo.corta = (x) => String(x || '').replace(/\s+(S\.A\.|Cía\. Ltda\.|C\.A\.)$/i, '');
  SCo.agenciaId = (x) => { const a = SCo.agencias().find((y) => y.id === x || y.nombre === SCo.corta(x)); return a ? a.id : ''; };
  SCo.agenciaNombre = (x) => { const a = SCo.agencias().find((y) => y.id === x || y.nombre === SCo.corta(x)); return a ? a.nombre : SCo.corta(x); };
  SCo.destinos = () => { const L = D().destinos || []; return (L.length && L.some((x) => x.id === 'suAgencia') ? L : DEST0).slice(); };
  SCo.destinoNombre = (id) => (SCo.destinos().find((x) => x.id === id) || {}).nombre || id || '';
  SCo.destinoCorto = (id) => { const d = SCo.destinos().find((x) => x.id === id) || {}; return d.corto || d.nombre || id || ''; };
  SCo.delInspector = (id) => id === 'suAgencia' || id === 'mismoInspector';
  const usd = (n) => (W.SIRIUS_COMPANIA && W.SIRIUS_COMPANIA.formatoMonto ? W.SIRIUS_COMPANIA.formatoMonto(n) : 'USD ' + Number(n).toFixed(2));
  SCo.usd = usd;

  // ---------- Reglas ----------
  SCo.coincide = (r, k) => { const m = [], ti = SCo.tipoRegla(r), sinIns = !k.tipoInspector || SCo.sinInspectorMods().indexOf(k.modalidad) >= 0;
    if (ti && sinIns) m.push('en ' + (k.modalidad || 'autoinspección').toLowerCase() + ' no hay inspector'); else if (ti && ti !== k.tipoInspector) m.push('el inspector es ' + (TIPO_TXT[k.tipoInspector] || 'de otro tipo')); // RC-1
    if (!ti && SCo.delInspector(r.destino) && sinIns) m.push('en ' + (k.modalidad || 'autoinspección').toLowerCase() + ' no hay inspector');
    else if (r.destino === 'suAgencia' && !sinIns && k.tipoInspector !== 'agencia') m.push('el inspector no es de agencia');
    if (r.ramo && r.ramo !== k.ramo) m.push('el ramo es ' + (k.ramo || 'otro'));
    if (r.modalidad && r.modalidad !== k.modalidad) m.push('la modalidad es ' + (k.modalidad || 'otra'));
    if (r.sucursal && r.sucursal !== k.sucursal) m.push('la sucursal es ' + (k.sucursal || 'otra'));
    if (r.sumaMax != null) { const sv = SCo.sumaRegla(r, k); if (!(sv != null && sv !== '' && Number(sv) <= Number(r.sumaMax))) m.push(SCo.sumaTxtRegla(r, k) + ' ' + (sv != null && sv !== '' ? usd(Number(sv)) : '(sin dato)') + ' supera ' + usd(Number(r.sumaMax))); } // VR-1 · DEC-324: compara el valor que dice la regla
    return m; };
  // Etapa VR-1 · DEC-324: cada regla con suma elige qué compara (sumaValor 'casco' | 'cascoExtras'; sin valor, «Casco más extras»). La llave del caso trae suma (solo casco)
  // y sumaExtras (casco más extras o equipo más implementos), como completado_destino en la base.
  const VRo = () => W.SiriusValorRegla;
  SCo.modoRegla = (r) => (r && r.sumaValor === 'casco' ? 'casco' : 'cascoExtras');
  SCo.sumaRegla = (r, k) => { if (SCo.modoRegla(r) === 'casco') return k.suma; return k.sumaExtras != null && k.sumaExtras !== '' ? k.sumaExtras : k.suma; };
  SCo.sumaTxtRegla = (r, k) => { const V = VRo(), ad = k.sumaExtras != null && k.suma != null && Number(k.sumaExtras) > Number(k.suma); return V ? V.motivo(SCo.modoRegla(r), /equipo|maquinaria/i.test(String(k.ramo || r.ramo || '')) ? 'Equipo' : 'Vehículo', ad).replace(/^La /, 'la ') : 'la suma asegurada'; };
  SCo.valorTxt = (r) => { const V = VRo(); return V ? V.corto(SCo.modoRegla(r), /equipo|maquinaria/i.test(String(r.ramo || '')) ? 'Equipo' : 'Vehículos') : (SCo.modoRegla(r) === 'casco' ? 'solo casco' : 'casco más extras'); };
  // RC-1: cada regla en una línea: «Si el inspector es independiente → Ejecutivo de inspecciones».
  SCo.destinoTxt = (r) => r.destino === 'agencia' ? 'Una agencia: ' + (SCo.agenciaNombre(r.agencia) || 'por elegir') : r.destino === 'independiente' ? 'Un inspector: ' + (SCo.nomI(r.inspector) || 'por elegir') : SCo.destinoCorto(r.destino);
  SCo.condTxt = (r) => { const c = [], ti = SCo.tipoRegla(r); if (ti) c.push('el inspector es ' + TIPO_TXT[ti]); if (r.modalidad) c.push('la modalidad es ' + r.modalidad); if (r.ramo) c.push('el ramo es ' + r.ramo); if (r.sucursal) c.push('la sucursal es ' + r.sucursal); if (r.sumaMax != null) c.push('la suma asegurada (' + SCo.valorTxt(r) + ') es hasta ' + usd(Number(r.sumaMax))); return c.length ? 'Si ' + c.join(' y ') : 'En cualquier caso'; };
  SCo.reglaLinea = (r) => SCo.condTxt(r) + ' → ' + SCo.destinoTxt(r);
  SCo.reglaTxt = (r, i) => { const c = [], ti = SCo.tipoRegla(r); if (ti) c.push('Inspector ' + TIPO_TXT[ti]); if (r.modalidad) c.push(r.modalidad); if (r.ramo) c.push(r.ramo); if (r.sucursal) c.push('en ' + r.sucursal); if (r.sumaMax != null) c.push('hasta ' + usd(Number(r.sumaMax)) + ' (' + SCo.valorTxt(r) + ')'); return 'Regla ' + (i + 1) + ' · ' + (c.length ? c.join(' · ') : 'Cualquier caso'); };
  SCo.resolver = (k, reglas, pd) => { reglas = reglas || S.reglas; pd = pd || S.porDefecto;
    for (let i = 0; i < reglas.length; i++) { const r = reglas[i]; if (!SCo.coincide(r, k).length) { /* RC-1: «Su agencia» y «El mismo inspector» se resuelven con el inspector de la visita */
        if (r.destino === 'suAgencia') return { destino: 'agencia', agencia: k.agenciaInspector || '', inspector: '', su: true, plazoHoras: r.plazoHoras || 24, n: i, regla: SCo.reglaTxt(r, i), origen: 'suAgencia' };
        if (r.destino === 'mismoInspector') return { destino: 'independiente', agencia: '', inspector: k.inspector || '', mismo: true, plazoHoras: r.plazoHoras || 24, n: i, regla: SCo.reglaTxt(r, i), origen: 'mismoInspector' };
        return { destino: r.destino, agencia: r.agencia || '', inspector: r.inspector || '', plazoHoras: r.plazoHoras || 24, n: i, regla: SCo.reglaTxt(r, i), origen: r.destino }; } }
    return { destino: pd.destino || 'interno', agencia: '', inspector: '', plazoHoras: pd.plazoHoras || 24, n: null, regla: 'Por defecto' }; };
  SCo.trazas = (k, reglas) => (reglas || S.reglas).map((r, i) => ({ n: i, txt: SCo.reglaTxt(r, i), motivos: SCo.coincide(r, k) }));
  // Una regla no se aplica nunca si otra anterior ya la cubre (mismos criterios o más amplios).
  SCo.cubierta = (reglas, j) => { const b = reglas[j]; for (let i = 0; i < j; i++) { const a = reglas[i]; if (SCo.delInspector(a.destino) && !SCo.delInspector(b.destino) && !SCo.tipoRegla(a)) continue; /* RC-1: la que va al inspector no cubre la autoinspección */ const ok = (!SCo.tipoRegla(a) || SCo.tipoRegla(a) === SCo.tipoRegla(b)) && (!a.ramo || a.ramo === b.ramo) && (!a.modalidad || a.modalidad === b.modalidad) && (!a.sucursal || a.sucursal === b.sucursal) && (a.sumaMax == null || (b.sumaMax != null && Number(a.sumaMax) >= Number(b.sumaMax))); if (ok) return i; } return -1; };
  SCo.errorRegla = (r) => { if (!r.destino) return 'Elige el destino'; if (r.destino === 'suAgencia' && SCo.tipoRegla(r) && SCo.tipoRegla(r) !== 'agencia') return '«Su agencia» solo aplica a inspectores de agencia'; if (SCo.delInspector(r.destino) && r.modalidad && SCo.sinInspectorMods().indexOf(r.modalidad) >= 0) return 'En ' + r.modalidad.toLowerCase() + ' no hay inspector: elige otro destino'; if (r.destino === 'agencia' && !r.agencia) return 'Elige la agencia'; if (r.destino === 'independiente' && !r.inspector) return 'Elige el inspector independiente'; if (!(Number(r.plazoHoras) >= 1)) return 'El plazo es de al menos 1 hora hábil'; return ''; };
  SCo.cambios = (reglas, pd) => { const out = [], a = S.reglas, b = reglas, f = (r) => SCo.reglaLinea(r) + ' · ' + r.plazoHoras + ' h hábiles';
    const n = Math.max(a.length, b.length); for (let i = 0; i < n; i++) { if (!a[i]) out.push('Regla ' + (i + 1) + ' nueva: ' + f(b[i])); else if (!b[i]) out.push('Regla ' + (i + 1) + ' eliminada: ' + f(a[i])); else if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) out.push('Regla ' + (i + 1) + ': ' + f(a[i]) + ' ⇒ ' + f(b[i])); }
    if (JSON.stringify(pd) !== JSON.stringify(S.porDefecto)) out.push('Por defecto: ' + S.porDefecto.plazoHoras + ' h ⇒ ' + pd.plazoHoras + ' h hábiles'); return out; };
  // Publica una versión nueva con motivo; con la conexión va a la base como SIRIUS_COMPLETADO y, con { ok: false }, vuelve a la versión anterior.
  // RC-1: lo que va a la base: todo SIRIUS_COMPLETADO salvo los textos y escenas de la pantalla (así se conservan nota y lo que la pantalla no edita),
  // con las reglas tal como están (cada regla conserva tipoInspector y sus demás campos) y la versión nueva.
  SCo.datosBase = (ver) => { const d = D() || {}, fuera = d.soloPantalla || ['destinos', 'tiposInspector', 'modalidades', 'sinInspector', 'intro', 'avisoSinInspector', 'notaHonorario', 'soloPantalla', 'probador', 'horasNota', 'motivoEjemplo', 'cxEscenas', 'cxSim', 'cxTipos', 'vigencia'], out = {};
    Object.keys(d).forEach((k) => { if (fuera.indexOf(k) >= 0 || /^__/.test(k) || typeof d[k] === 'function') return; out[k] = clon(d[k]); });
    return Object.assign(out, { version: ver, reglas: clon(S.reglas), porDefecto: clon(S.porDefecto) }); };
  SCo.publicar = (reglas, pd, motivo, por) => { const SP0 = W.SiriusPublicar, prev = clon(S), ver = SP0 && SP0.versionDe ? Math.max(S.ver + 1, SP0.versionDe('SIRIUS_COMPLETADO', S.ver)) : S.ver + 1 /* VR-1 · DEC-262: por encima de la versión de la base y de lo ya publicado */, cambios = SCo.cambios(reglas, pd);
    S.reglas = clon(reglas); S.porDefecto = clon(pd); S.ver = ver; S.hist.unshift({ fecha: ahoraIso(), por: por || '', version: ver, motivo, cambios }); avisar();
    const SP = W.SiriusPublicar; if (SP && SP.activo()) SP.publicar({ clave: 'SIRIUS_COMPLETADO', version: ver, datos: SCo.datosBase(ver), motivo, pantalla: 'Flujo › Completado del informe',
      revertir: () => { S = prev; avisar(); }, alPublicar: (i) => { S.hist.unshift({ fecha: ahoraIso(), por: por || '', version: ver, motivo, cambios: ['Publicada en la base: versión ' + ver] }); avisar(); } });
    return { version: ver, cambios }; };

  // ---------- Responsable del completado de un caso ----------
  // Sin la base, solo hay responsable cuando no hay inspector en sitio (la autoinspección): presencial sigue como antes (completa quien inspeccionó).
  // RC-1 · DEC-353: con la conexión, el responsable de cualquier informe sale de informes[].responsable (también Presencial y Virtual guiada).
  SCo.esSinInspector = (c) => { if (!c) return false; const i = SCo.ctx.informe(c.id) || {}, v = c.visita && typeof c.visita === 'object' ? c.visita : {}, SI = SCo.sinInspectorMods(); return [c.modalidad, v.modalidad, i.canal, (c.visitaMod || '')].some((x) => SI.indexOf(x) >= 0); };
  // Inspector de la visita: { nombre, tipo ('agencia' | 'independiente' | 'interno' | ''), agencia (id o nombre) }; vacío en autoinspección.
  SCo.inspVisita = (c) => { if (!c || SCo.esSinInspector(c)) return { nombre: '', tipo: '', agencia: '' }; const o = c.inspector && typeof c.inspector === 'object' ? c.inspector : null, i = SCo.ctx.informe(c.id) || {}, v = c.visita && typeof c.visita === 'object' ? c.visita : {};
    const n = (o && o.nombre) || (SCo.ctx.inspector ? SCo.ctx.inspector(c) : '') || v.inspector || c.inspectorVisita || (i.canal !== 'Autoinspección' ? i.enviadoPor : '') || ''; const u = n && SU() ? SU().usuario(n) : null;
    const tipo = SCo.tipoDeUsuario((o && o.tipo) || (u && u.tipo) || ''), ag = (o && o.agencia) || (u && u.agencia) || ''; return { nombre: SCo.nomI(n) || n, tipo, agencia: ag }; };
  const suma = (c) => { const i = SCo.ctx.informe(c.id) || {}, r = i.respuestas || {}, x = r.veh_valor_asegurado_casco; const v = x && typeof x === 'object' ? x.valor : x; const n = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return v != null && v !== '' && !isNaN(n) ? n : (c.suma != null ? Number(c.suma) : null); };
  // VR-1: adicionales del caso (extras e implementos de todos sus bienes: riesgosBase[].datos; si no, el informe o el vehículo de ejemplo).
  const adicCaso = (c) => { const V = VRo(), RB = Array.isArray(c.riesgosBase) ? c.riesgosBase : []; if (V && RB.some((r) => r && r.datos && V.adicionales(r.datos) > 0)) return RB.reduce((t, r) => t + (r && r.datos ? V.adicionales(r.datos) : 0), 0);
    const i = SCo.ctx.informe(c.id) || {}, x = (i.respuestas || {}).veh_valor_asegurado_extras, xv = x && typeof x === 'object' ? x.valor : x, n = Number(String(xv == null ? '' : xv).replace(/[^\d.-]/g, '')); if (xv != null && xv !== '' && !isNaN(n) && n > 0) return n;
    const E = W.SIRIUS_EJEMPLO || {}; return (E.vehiculos || []).filter((v) => v.caso === c.id).reduce((t, v) => t + (Array.isArray(v.extras) ? v.extras : []).reduce((a, e) => a + (e && typeof e === 'object' && !Array.isArray(e) && isFinite(Number(e.valor)) ? Number(e.valor) : 0), 0), 0); };
  SCo.llave = (c) => { const iv = SCo.inspVisita(c), v = c.visita && typeof c.visita === 'object' ? c.visita : {}, s0 = suma(c), ad = adicCaso(c); return { ramo: c.ramo, modalidad: SCo.esSinInspector(c) ? 'Autoinspección' : (v.modalidad || c.modalidad || 'Presencial'), sucursal: c.sucursal, suma: s0, sumaExtras: s0 != null ? s0 + ad : (ad || null), tipoInspector: iv.tipo, inspector: iv.nombre, agenciaInspector: SCo.agenciaId(iv.agencia) || iv.agencia }; };
  // RC-1: textos del responsable: agencia → «Control de calidad de <agencia>» (+ «· su agencia»); independiente → «<nombre>» (+ «· el mismo inspector»); interno → «Ejecutivo de inspecciones».
  const armar = (x, fuente, iv) => { const tipo = x.destino || x.tipo, ag = tipo === 'agencia' ? SCo.agenciaId(x.agencia) || x.agencia || '' : '', nom = tipo === 'independiente' ? SCo.nomI(x.inspector || x.usuario || '') : tipo === 'agencia' ? SCo.agenciaNombre(ag) : '';
    iv = iv || { nombre: '', tipo: '', agencia: '' }; const ivAg = SCo.agenciaId(iv.agencia) || iv.agencia || '';
    const su = tipo === 'agencia' && (!!x.su || (!!ivAg && iv.tipo === 'agencia' && (ivAg === ag || SCo.agenciaNombre(ivAg) === nom))), mismo = tipo === 'independiente' && (!!x.mismo || (!!iv.nombre && SCo.nomI(iv.nombre) === nom));
    const base = tipo === 'agencia' ? 'Control de calidad de ' + nom : tipo === 'independiente' ? nom : 'Ejecutivo de inspecciones', texto = base + (su ? ' · su agencia' : mismo ? ' · el mismo inspector' : '');
    return { tipo, agencia: ag, nombre: nom, usuario: x.usuario || '', regla: x.regla || '', asignadoEn: x.asignadoEn || '', fuente, texto, base, su, mismo, plazoHoras: x.plazoHoras || 24, inspectorVisita: iv }; };
  SCo.armar = armar;
  SCo.responsable = (c) => { if (!c) return null; const sinIns = SCo.esSinInspector(c), iv = SCo.inspVisita(c), rs = S.reasig[c.id], i = SCo.ctx.informe(c.id) || {}, b = i.responsable, mk = (r) => r ? Object.assign(r, { sinInspector: sinIns }) : r;
    if (rs) return mk(armar(rs, 'reasignado', iv));
    if (b && b.tipo) return mk(armar({ tipo: b.tipo, agencia: b.agencia, usuario: b.usuario, inspector: b.tipo === 'independiente' ? b.usuario : '', regla: b.regla || 'Por defecto', asignadoEn: b.asignadoEn }, 'base', iv));
    if (!sinIns) return null; const r = SCo.resolver(SCo.llave(c)); return mk(armar(Object.assign({}, r, { asignadoEn: '' }), 'reglas', iv)); };
  SCo.linea = (r) => r ? 'Responsable del completado: ' + r.texto + ' · ' + (r.fuente === 'reasignado' ? r.regla : r.regla && r.regla !== 'Por defecto' ? 'por la ' + r.regla.charAt(0).toLowerCase() + r.regla.slice(1) : 'por defecto') : '';
  SCo.reasignable = (rolBase) => rolBase === 'Coordinador de inspecciones' || rolBase === 'Administrador';
  // RC-1: «Su agencia» y «El mismo inspector» son atajos: envían la agencia o el inspector de la visita (la acción reasignarCompletado no cambia).
  SCo.reasignar = (c, d) => { const mot = String(d.motivo || '').trim(); if (!c || mot.length < 10) return false; const ant = SCo.responsable(c), iv = SCo.inspVisita(c);
    if (d.destino === 'suAgencia') d = Object.assign({}, d, { destino: 'agencia', agencia: SCo.agenciaId(iv.agencia) || iv.agencia, su: true });
    if (d.destino === 'mismoInspector') d = Object.assign({}, d, { destino: 'independiente', inspector: iv.nombre, mismo: true });
    S.reasig[c.id] = { destino: d.destino, agencia: d.destino === 'agencia' ? d.agencia : '', inspector: d.destino === 'independiente' ? d.inspector : '', usuario: d.destino === 'independiente' ? d.inspector : '', su: !!d.su, mismo: !!d.mismo, regla: 'Reasignado por ' + (d.por || '—') + (mot ? ' · ' + mot : ''), asignadoEn: ahoraIso(), plazoHoras: (ant && ant.plazoHoras) || 24 };
    avisar(); return true; };

  // ---------- Honorario «Completado de informe» ----------
  // RC-1: solo una agencia u otro inspector asignados cobran; su agencia o el mismo inspector, no.
  SCo.cobra = (r) => !!r && r.tipo !== 'interno' && !r.su && !r.mismo;
  SCo.tarifa = (r) => { const H = HN(); return H && H.tarifaCompletado && SCo.cobra(r) ? H.tarifaCompletado(r.tipo, r.tipo === 'agencia' ? r.agencia : r.nombre) : null; };
  SCo.honorario = (c, r) => { const H = HN(); if (!H || !H.agregarCompletado || !SCo.cobra(r)) return null; return H.agregarCompletado({ caso: c.id, ramo: c.ramo, sucursal: c.sucursal, tipo: r.tipo, nombre: r.nombre, agencia: r.agencia, estadoCaso: c.estado, por: r.nombre }); };

  W.SiriusCompletado = SCo;

  // HF-1 · support.js (dc-runtime) carga React desde el CDN de forma asíncrona mientras el navegador ejecuta los scripts del Back-office: este módulo no toca React al cargar.
  // La lógica queda completa arriba; los componentes se crean en crear(), una sola vez, en cuanto existe W.React. Si todavía no llegó, se revisa cada
  // ESPERA_REACT.cadaMs durante ESPERA_REACT.maxMs como máximo, igual que el runtime espera los globales de x-import (que esperan a que el componente exista).
  const ESPERA_REACT = { cadaMs: 30, maxMs: 30000 };
  const cuandoReact = (fn, nombre) => { if (W.React) { fn(); return; } const t0 = Date.now(), iv = setInterval(() => { if (W.React) { clearInterval(iv); fn(); } else if (Date.now() - t0 >= ESPERA_REACT.maxMs) { clearInterval(iv); try { console.error('SIRIUS · ' + nombre + ': React no llegó en ' + (ESPERA_REACT.maxMs / 1000) + ' s; los componentes no se crearon.'); } catch (e) { /* nada */ } } }, ESPERA_REACT.cadaMs); };

  // HF-1: los componentes (Vista, Linea y Reasignar), al llegar React (ver cuandoReact).
  let creado = false;
  const crear = () => { if (creado) return; creado = true;
  // ---------- Piezas visuales ----------
  const T = { strong: 'var(--text-strong)', body: 'var(--text-body)', muted: 'var(--text-muted)', borde: 'var(--border-subtle)', bordeD: 'var(--border-default)', brand: 'var(--color-brand)' };
  const inS = { height: 40, boxSizing: 'border-box', padding: '0 8px', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: T.strong, width: '100%', minWidth: 0 };
  const chip = (txt, tone) => { const B = NS().Badge; const sp = h('span', { style: { whiteSpace: 'nowrap' } }, txt); return B ? h(B, { tone }, sp) : sp; };
  const card = (id, kids, extra) => h('section', Object.assign({ 'data-comp-card': id, style: { display: 'flex', flexDirection: 'column', gap: 12, padding: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } }, extra || {}), kids);
  const campo = (id, label, kid, nota) => h('div', { key: id, style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: T.strong } }, label), kid, nota ? h('span', { style: { fontSize: 12, color: T.muted } }, nota) : null);
  const sel = (id, v, opts, on, extra) => h('select', Object.assign({ id, value: v == null ? '' : v, onChange: (e) => on(e.target.value), style: inS }, extra || {}), opts.map((o) => h('option', { key: o[0], value: o[0] }, o[1])));
  const Btn = (p) => { const B = NS().Button; return B ? h(B, Object.assign({ size: 'md' }, p), p.children) : h('button', { type: 'button', onClick: p.onClick }, p.children); };
  const link = (txt, on, o) => h('button', Object.assign({ type: 'button', onClick: on, style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: 'var(--text-link, var(--color-brand))', textDecoration: 'underline', cursor: 'pointer', whiteSpace: 'nowrap' } }, o || {}), txt);

  // Línea «Responsable del completado: … · por …» con «Reasignar…» (Resumen del caso y cabecera del informe).
  function Linea(p) { const r = p.responsable; if (!r) return null; const tar = SCo.tarifa(r);
    return h('div', { 'data-comp-linea': r.tipo, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 12px', minWidth: 0, fontSize: 14, color: T.body } },
      h('span', { style: { minWidth: 0 } }, 'Responsable del completado: ', h('strong', { style: { color: T.strong } }, r.texto), ' · ', h('span', null, r.fuente === 'reasignado' ? r.regla : r.regla && r.regla !== 'Por defecto' ? 'por la ' + r.regla.charAt(0).toLowerCase() + r.regla.slice(1) : 'por defecto')),
      r.tipo !== 'interno' && p.mostrarTarifa ? h('span', { style: { fontSize: 13, color: T.muted } }, !SCo.cobra(r) ? 'Sin honorario de completado' : tar != null ? 'Honorario «Completado de informe»: ' + usd(tar) : 'Honorario «Completado de informe»: tarifa por definir') : null,
      p.puedeReasignar ? link('Reasignar…', p.onReasignar, { 'data-comp-reasignar': '', 'aria-label': 'Reasignar el completado del informe del caso ' + (p.caso || '') }) : null); }

  // Diálogo de reasignación: destino, agencia o inspector y motivo obligatorio (mínimo 10 caracteres).
  function Reasignar(p) { const M = W.SiriusModal, a = p.actual || {}, [v, setV] = R().useState({ destino: a.su ? 'suAgencia' : a.mismo ? 'mismoInspector' : a.tipo || 'interno', agencia: a.agencia || '', inspector: a.tipo === 'independiente' ? a.nombre : '', motivo: '' }), [tried, setTried] = R().useState(false);
    R().useEffect(() => { if (p.open) { setV({ destino: a.su ? 'suAgencia' : a.mismo ? 'mismoInspector' : a.tipo || 'interno', agencia: a.agencia || '', inspector: a.tipo === 'independiente' ? a.nombre : '', motivo: '' }); setTried(false); } }, [p.open, p.caso]);
    if (!M) return null; const iv = a.inspectorVisita || (p.casoObj ? SCo.inspVisita(p.casoObj) : { nombre: '', tipo: '', agencia: '' }), ivAg = SCo.agenciaId(iv.agencia) || iv.agencia || ''; /* RC-1: atajos con el inspector de la visita */
    const vd = v.destino === 'suAgencia' ? { destino: 'agencia', agencia: ivAg, inspector: '' } : v.destino === 'mismoInspector' ? { destino: 'independiente', agencia: '', inspector: iv.nombre } : v;
    const mot = String(v.motivo || '').trim(), eMot = mot.length < 10, eDest = (vd.destino === 'agencia' && !vd.agencia) || (vd.destino === 'independiente' && !vd.inspector), mismo = vd.destino === a.tipo && (vd.destino === 'interno' || (vd.destino === 'agencia' && vd.agencia === a.agencia) || (vd.destino === 'independiente' && SCo.nomI(vd.inspector) === a.nombre));
    const err = mismo ? 'Elige un destino distinto del actual' : eDest ? (v.destino === 'agencia' ? 'Elige la agencia' : v.destino === 'independiente' ? 'Elige el inspector' : 'La visita no tiene ' + (v.destino === 'suAgencia' ? 'agencia' : 'inspector')) : eMot ? 'Escribe el motivo (al menos 10 caracteres)' : '';
    const ok = () => { if (err) { setTried(true); return; } p.onConfirmar({ destino: vd.destino, agencia: vd.agencia, inspector: vd.inspector, motivo: mot, su: v.destino === 'suAgencia', mismo: v.destino === 'mismoInspector' }); };
    const dn = SCo.destinos().filter((o) => o.id === 'suAgencia' ? iv.tipo === 'agencia' && !!ivAg : o.id === 'mismoInspector' ? !!iv.nombre : true).map((o) => o.id === 'suAgencia' ? Object.assign({}, o, { desc: 'Control de calidad de ' + SCo.agenciaNombre(ivAg) + ', la agencia de ' + iv.nombre + ' (inspector de la visita). Sin honorario.' }) : o.id === 'mismoInspector' ? Object.assign({}, o, { desc: iv.nombre + ', el inspector de la visita, lo completa en el back-office. Sin honorario.' }) : o);
    return h(M, { open: !!p.open, onClose: p.onClose, size: 'md', title: 'Reasignar el completado del informe', description: 'Caso ' + (p.caso || '') + ' · hoy lo completa ' + (a.texto || '—') + '. El plazo no se reinicia.',
      footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: p.onClose }, 'Cancelar'), h(Btn, { key: 'o', variant: 'primary', onClick: ok, 'data-comp-confirmar': '', unavailableReason: tried && err ? err : undefined }, 'Reasignar')] },
      h('div', { 'data-comp-dialogo': '', style: { display: 'flex', flexDirection: 'column', gap: 14 } },
        h('div', { role: 'radiogroup', 'aria-label': 'Destino', style: { display: 'flex', flexDirection: 'column', gap: 6 } }, dn.map((o) => h('label', { key: o.id, htmlFor: 'comp-ra-' + o.id, style: { display: 'grid', gridTemplateColumns: '20px minmax(0,1fr)', gap: '2px 10px', padding: '9px 12px', border: '1.5px solid ' + (v.destino === o.id ? 'var(--color-brand)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-sm)', background: v.destino === o.id ? 'var(--cyan-50, #F0FAFE)' : '#FFFFFF', cursor: 'pointer' } },
          h('input', { type: 'radio', id: 'comp-ra-' + o.id, name: 'comp-ra', checked: v.destino === o.id, onChange: () => setV(Object.assign({}, v, { destino: o.id })), style: { width: 18, height: 18, margin: '2px 0 0', accentColor: 'var(--color-brand)' } }), h('span', { style: { fontSize: 15, fontWeight: 700, color: T.strong } }, o.nombre), h('span', { style: { gridColumn: 2, fontSize: 13, lineHeight: 1.4, color: T.muted } }, o.desc)))),
        v.destino === 'agencia' ? campo('comp-ra-ag', 'Agencia', sel('comp-ra-ag', v.agencia, [['', 'Elige la agencia…']].concat(SCo.agencias().map((x) => [x.id, x.nombre])), (x) => setV(Object.assign({}, v, { agencia: x })), { 'aria-invalid': tried && eDest ? 'true' : 'false' }), 'Lo completa el Control de calidad de esa agencia.') : null,
        v.destino === 'independiente' ? campo('comp-ra-in', 'Inspector independiente', sel('comp-ra-in', SCo.claveI(v.inspector), [['', 'Elige el inspector…']].concat(SCo.independientes().map((x) => [SCo.claveI(x), x])), (x) => setV(Object.assign({}, v, { inspector: x })), { 'aria-invalid': tried && eDest ? 'true' : 'false' })) : null,
        campo('comp-ra-mot', 'Motivo ', h('textarea', { id: 'comp-ra-mot', rows: 3, value: v.motivo, onChange: (e) => setV(Object.assign({}, v, { motivo: e.target.value })), 'aria-invalid': tried && eMot ? 'true' : 'false', placeholder: 'Ej. La agencia no tiene cupo esta semana', style: Object.assign({}, inS, { height: 'auto', padding: '8px 10px', lineHeight: 1.45, resize: 'vertical' }) }), 'Obligatorio · queda en el Historial del caso.'),
        tried && err ? h('p', { role: 'alert', style: { margin: 0, fontSize: 13, color: 'var(--color-danger)' } }, err + '.') : null)); }

  // Administración › Flujo › «Completado del informe».
  class Vista extends R().Component {
    constructor(p) { super(p); const e = p.escena || ''; const d = D(); this.state = { reglas: clon(S.reglas), pd: clon(S.porDefecto), motivo: '', modal: e === 'complpublicar', tried: false, aviso: '', pr: Object.assign({}, d.probador || {}) };
      if (e === 'complprobar') this.state.pr = { ramo: 'Vehículos', modalidad: 'Autoinspección', sucursal: 'Guayaquil', suma: 18500 }; }
    componentDidMount() { this._off = SCo.on(() => { const dirty = JSON.stringify(this.state.reglas) !== JSON.stringify(this._ult || S.reglas); if (!dirty) this.setState({ reglas: clon(S.reglas), pd: clon(S.porDefecto) }); else this.forceUpdate(); }); this._ult = clon(S.reglas); }
    componentWillUnmount() { if (this._off) this._off(); }
    set(i, o) { this.setState((s) => ({ reglas: s.reglas.map((r, k) => k === i ? Object.assign({}, r, o) : r) })); }
    mover(i, d) { this.setState((s) => { const L = s.reglas.slice(), j = i + d; if (j < 0 || j >= L.length) return null; const t = L[i]; L[i] = L[j]; L[j] = t; return { reglas: L }; }); }
    quitar(i) { this.setState((s) => ({ reglas: s.reglas.filter((r, k) => k !== i) })); }
    agregar() { this.setState((s) => ({ reglas: s.reglas.concat([{ tipoInspector: null, ramo: null, modalidad: null, sucursal: null, sumaMax: null, sumaValor: 'cascoExtras' /* VR-1 */, destino: 'agencia', agencia: '', inspector: null, plazoHoras: 24 }]) }), () => { const el = document.getElementById('comp-r' + (this.state.reglas.length - 1) + '-tipo'); if (el) el.focus(); }); }
    render() { const p = this.props, s = this.state, ed = p.puedeEditar !== false, dn = SCo.destinos(), mods = SCo.modalidades(), rs = s.reglas, pd = s.pd, B = NS().Button;
      const cambios = SCo.cambios(rs, pd), errs = rs.map((r) => SCo.errorRegla(r)), hayErr = errs.some(Boolean), dirty = cambios.length > 0;
      const pr = s.pr, setPr = (o) => this.setState({ pr: Object.assign({}, pr, o) }), M = W.SiriusMonto; /* RC-1: el probador suma el tipo y el inspector de la visita */
      const sinInsP = SCo.sinInspectorMods().indexOf(pr.modalidad) >= 0, insL = SCo.inspectoresDeTipo(pr.tipoInspector), insP = sinInsP ? '' : (insL.indexOf(pr.inspector) >= 0 ? pr.inspector : insL[0] || ''), uP = insP && SU() ? SU().usuario(insP) : null;
      const kP = Object.assign({}, pr, { tipoInspector: sinInsP ? '' : pr.tipoInspector || '', inspector: insP, agenciaInspector: uP && uP.agencia ? uP.agencia : '', sumaExtras: pr.suma == null || pr.suma === '' ? null : Number(pr.suma) + (Number(pr.extras) || 0) /* VR-1 */ });
      const probado = SCo.resolver(kP, rs, pd), trazas = SCo.trazas(kP, rs);
      const respProbado = armar(Object.assign({}, probado, { usuario: probado.inspector, asignadoEn: '' }), 'reglas', { nombre: kP.inspector, tipo: kP.tipoInspector, agencia: kP.agenciaInspector });
      const opt = (arr, vacio) => [['', vacio]].concat(arr.map((x) => [x, x]));
      const regla = (r, i) => { const pre = 'comp-r' + i, cub = SCo.cubierta(rs, i), tar = r.destino === 'interno' ? null : SCo.tarifa(armar({ destino: r.destino, agencia: r.agencia, inspector: r.inspector }, 'reglas'));
        return h('li', { key: i, 'data-comp-regla': i + 1, style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, padding: 16, border: '1px solid ' + (errs[i] ? 'var(--color-danger)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } },
          h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
            h('h3', { style: { margin: 0, fontSize: 16, fontWeight: 700, color: T.strong } }, 'Regla ' + (i + 1), cub >= 0 ? h('span', { style: { marginLeft: 8 } }, chip('Nunca se aplica: la cubre la regla ' + (cub + 1), 'warning')) : null, h('span', { 'data-comp-linea-regla': '', style: { display: 'block', marginTop: 4, fontSize: 14, fontWeight: 600, color: T.body } }, SCo.reglaLinea(r))), /* RC-1: la regla en una línea */
            ed ? h('div', { style: { display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' } }, link('Subir', () => this.mover(i, -1), { 'aria-label': 'Subir la regla ' + (i + 1), 'data-motivo': i === 0 ? 'Ya es la primera regla' : undefined, 'aria-disabled': i === 0 ? 'true' : undefined, style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: i === 0 ? 'var(--text-muted)' : 'var(--text-link, var(--color-brand))', textDecoration: 'underline', cursor: i === 0 ? 'default' : 'pointer' } }),
              link('Bajar', () => this.mover(i, 1), { 'aria-label': 'Bajar la regla ' + (i + 1), 'data-motivo': i === rs.length - 1 ? 'Ya es la última regla (la de por defecto va después)' : undefined, 'aria-disabled': i === rs.length - 1 ? 'true' : undefined, style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: i === rs.length - 1 ? 'var(--text-muted)' : 'var(--text-link, var(--color-brand))', textDecoration: 'underline', cursor: i === rs.length - 1 ? 'default' : 'pointer' } }),
              link('Eliminar', () => this.quitar(i), { 'aria-label': 'Eliminar la regla ' + (i + 1), style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: 'var(--color-danger)', textDecoration: 'underline', cursor: 'pointer' } })) : null),
          h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 } },
            campo(pre + '-tipo', 'Tipo de inspector', sel(pre + '-tipo', SCo.tipoRegla(r), SCo.tiposInspector().map((t) => [t.id, t.nombre]), (x) => this.set(i, { tipoInspector: x || null }), { disabled: !ed })), // RC-1 · DEC-353
            campo(pre + '-ramo', 'Ramo', sel(pre + '-ramo', r.ramo || '', opt(SCo.ramos(), 'Cualquier ramo'), (x) => this.set(i, { ramo: x || null }), { disabled: !ed })),
            campo(pre + '-mod', 'Modalidad', sel(pre + '-mod', r.modalidad || '', opt(mods, 'Cualquiera'), (x) => this.set(i, { modalidad: x || null }), { disabled: !ed })),
            campo(pre + '-suc', 'Sucursal', sel(pre + '-suc', r.sucursal || '', opt(SCo.sucursales(), 'Cualquier sucursal'), (x) => this.set(i, { sucursal: x || null }), { disabled: !ed })),
            campo(pre + '-suma', 'Suma asegurada hasta', M ? h(M, { id: pre + '-suma', value: r.sumaMax == null ? null : r.sumaMax, disabled: !ed, ancho: '100%', placeholder: 'Sin tope', onChange: (n) => this.set(i, { sumaMax: n == null || n === '' ? null : n }) }) : null),
            campo(pre + '-suma-valor', 'Compara', r.sumaMax == null ? sel(pre + '-suma-valor', '', [['', 'Sin tope']], () => {}, { disabled: true, 'data-comp-suma-valor': '' }) /* VR-1: sin suma, deshabilitado */
              : sel(pre + '-suma-valor', SCo.modoRegla(r), (VRo() ? VRo().opciones(r.ramo || '') : [['casco', 'Solo casco'], ['cascoExtras', 'Casco más extras']]), (x) => this.set(i, { sumaValor: x }), { disabled: !ed, 'data-comp-suma-valor': SCo.modoRegla(r), 'aria-describedby': pre + '-suma-valor-ayuda' }),
              r.sumaMax == null ? 'Sin tope' : h('span', { id: pre + '-suma-valor-ayuda' }, 'Qué valor se compara con este monto'))),
          h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, alignItems: 'start' } },
            campo(pre + '-dest', 'Destino', sel(pre + '-dest', r.destino, dn.map((o) => [o.id, o.nombre]), (x) => this.set(i, { destino: x, agencia: x === 'agencia' ? r.agencia || '' : null, inspector: x === 'independiente' ? r.inspector || '' : null }), { disabled: !ed })),
            r.destino === 'agencia' ? campo(pre + '-ag', 'Agencia', sel(pre + '-ag', r.agencia || '', [['', 'Elige la agencia…']].concat(SCo.agencias().map((x) => [x.id, x.nombre])), (x) => this.set(i, { agencia: x }), { disabled: !ed, 'aria-invalid': errs[i] && !r.agencia ? 'true' : 'false' }), tar != null ? 'Tarifa «Completado de informe»: ' + usd(tar) : 'Sin tarifa propia: defínela en Honorarios › Tarifarios') : null,
            r.destino === 'independiente' ? campo(pre + '-in', 'Inspector independiente', sel(pre + '-in', SCo.claveI(r.inspector) || '', [['', 'Elige el inspector…']].concat(SCo.independientes().map((x) => [SCo.claveI(x), x])), (x) => this.set(i, { inspector: x }), { disabled: !ed, 'aria-invalid': errs[i] && !r.inspector ? 'true' : 'false' }), tar != null ? 'Tarifa «Completado de informe»: ' + usd(tar) : 'Sin tarifa propia: defínela en Honorarios › Tarifarios') : null,
            r.destino === 'interno' ? campo(pre + '-int', 'Quién', h('span', { style: { display: 'flex', alignItems: 'center', minHeight: 40, fontSize: 14, color: T.body } }, 'Ejecutivos de inspecciones y Administrador'), 'Sin honorario.') : null,
            r.destino === 'suAgencia' ? campo(pre + '-su', 'Quién', h('span', { style: { display: 'flex', alignItems: 'center', minHeight: 40, fontSize: 14, color: T.body } }, 'Control de calidad de la agencia del inspector de la visita'), 'Sin honorario.') : null,
            r.destino === 'mismoInspector' ? campo(pre + '-mi', 'Quién', h('span', { style: { display: 'flex', alignItems: 'center', minHeight: 40, fontSize: 14, color: T.body } }, 'El inspector que hizo la visita, en el back-office'), 'Sin honorario.') : null,
            campo(pre + '-plazo', 'Plazo (horas hábiles)', h('input', { id: pre + '-plazo', type: 'number', min: 1, step: 1, value: r.plazoHoras == null ? '' : r.plazoHoras, disabled: !ed, onChange: (e) => this.set(i, { plazoHoras: e.target.value === '' ? '' : Math.max(0, Math.round(Number(e.target.value))) }), 'aria-invalid': errs[i] && !(Number(r.plazoHoras) >= 1) ? 'true' : 'false', style: Object.assign({}, inS, { width: 120, textAlign: 'right' }) }))),
          SCo.delInspector(r.destino) ? h('p', { 'data-comp-aviso-auto': '', role: 'note', style: { margin: 0, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--gold-100, #FDF3DC)', fontSize: 13, lineHeight: 1.4, color: T.strong } }, (D().avisoSinInspector || 'En autoinspección no hay inspector: esta regla no aplica y sigue la siguiente') + '.') : null, // RC-1
          errs[i] ? h('p', { role: 'alert', style: { margin: 0, fontSize: 13, color: 'var(--color-danger)' } }, errs[i] + '.') : null); };
      const porDefecto = h('li', { key: 'pd', 'data-comp-regla': 'defecto', style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, padding: 16, border: '1.5px dashed var(--border-default)', borderRadius: 'var(--radius-md)', background: 'var(--surface-subtle, #F6F8FB)', minWidth: 0 } },
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, h('h3', { style: { margin: 0, fontSize: 16, fontWeight: 700, color: T.strong } }, 'Por defecto'), chip('Siempre al final', 'neutral')),
        h('p', { style: { margin: 0, fontSize: 14, color: T.body } }, 'Si ninguna regla coincide, lo completa ', h('strong', null, 'Ejecutivo de inspecciones (interno)'), ', sin honorario. Esta regla no se puede quitar ni cambiar de destino.'),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 12 } }, campo('comp-pd-plazo', 'Plazo (horas hábiles)', h('input', { id: 'comp-pd-plazo', type: 'number', min: 1, step: 1, value: pd.plazoHoras == null ? '' : pd.plazoHoras, disabled: !ed, onChange: (e) => this.setState({ pd: Object.assign({}, pd, { plazoHoras: e.target.value === '' ? '' : Math.max(0, Math.round(Number(e.target.value))) }) }), 'aria-invalid': !(Number(pd.plazoHoras) >= 1) ? 'true' : 'false', style: Object.assign({}, inS, { width: 120, textAlign: 'right' }) }))));
      const errPd = !(Number(pd.plazoHoras) >= 1) ? 'El plazo por defecto es de al menos 1 hora hábil' : '', motivoPub = hayErr ? 'Corrige las reglas con aviso' : errPd || ''; /* RC-1: también se puede volver a publicar sin cambios (la base recibe las reglas completas) */
      const trz = h('ul', { 'data-comp-trazas': '', style: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 } }, trazas.map((t) => h('li', { key: t.n, 'data-comp-traza': t.n + 1, style: { fontSize: 13, lineHeight: 1.4, color: t.motivos.length ? T.muted : T.strong } }, h('strong', null, t.txt), t.motivos.length ? ': no aplica, ' + t.motivos.join(' y ') + '.' : ': coincide' + (probado.n === t.n ? ' y es la que gana.' : ', pero gana una anterior.'))), h('li', { key: 'd', style: { fontSize: 13, color: T.muted } }, h('strong', null, 'Por defecto'), probado.n == null ? ': gana, ninguna regla coincidió.' : ': no se usa.'));
      const probador = card('probar', [h('h2', { key: 't', style: { margin: 0, fontSize: 18, fontWeight: 700, color: T.strong } }, 'Probar con un caso'),
        h('div', { key: 'f', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 } },
          campo('comp-p-ramo', 'Ramo', sel('comp-p-ramo', pr.ramo || '', SCo.ramos().map((x) => [x, x]), (x) => setPr({ ramo: x }))), campo('comp-p-mod', 'Modalidad', sel('comp-p-mod', pr.modalidad || '', mods.map((x) => [x, x]), (x) => setPr({ modalidad: x }))),
          campo('comp-p-tipo', 'Tipo de inspector', sel('comp-p-tipo', sinInsP ? '' : pr.tipoInspector || '', sinInsP ? [['', 'Sin inspector (autoinspección)']] : [['', 'Elige…']].concat(SCo.tiposInspector().filter((t) => t.id).map((t) => [t.id, t.nombre])), (x) => setPr({ tipoInspector: x, inspector: '' }), { disabled: sinInsP })),
          !sinInsP && pr.tipoInspector ? campo('comp-p-ins', 'Inspector de la visita', sel('comp-p-ins', insP, insL.map((x) => [x, x]), (x) => setPr({ inspector: x })), uP && uP.agencia ? 'Agencia: ' + SCo.agenciaNombre(uP.agencia) : '') : null,
          campo('comp-p-suc', 'Sucursal', sel('comp-p-suc', pr.sucursal || '', SCo.sucursales().map((x) => [x, x]), (x) => setPr({ sucursal: x }))), campo('comp-p-suma', 'Suma asegurada', M ? h(M, { id: 'comp-p-suma', value: pr.suma == null ? null : pr.suma, ancho: '100%', onChange: (n) => setPr({ suma: n == null || n === '' ? null : n }) }) : null),
          campo('comp-p-extras', 'Extras o implementos (USD)', M ? h(M, { id: 'comp-p-extras', value: pr.extras == null ? null : pr.extras, ancho: '100%', placeholder: '0', onChange: (n) => setPr({ extras: n == null || n === '' ? null : n }) }) : null, 'Para probar «Solo casco» y «Casco más extras»')), /* VR-1 */
        h('div', { key: 'r', 'data-comp-resultado': probado.destino, role: 'status', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--cyan-50, #F0FAFE)', border: '1px solid var(--cyan-200, #99E1F7)' } },
          h('strong', { style: { fontSize: 15, color: T.strong } }, 'Lo completa: ' + respProbado.texto), h('span', { style: { fontSize: 13, color: T.body } }, 'Gana: ' + probado.regla + ' · plazo de ' + probado.plazoHoras + ' h hábiles' + (!SCo.cobra(respProbado) ? ' · sin honorario' : SCo.tarifa(respProbado) != null ? ' · honorario ' + usd(SCo.tarifa(respProbado)) : ' · tarifa «Completado de informe» por definir'))),
        h('div', { key: 'z' }, h('strong', { style: { fontSize: 13, color: T.strong } }, 'Cómo se revisó'), trz)], { 'data-comp-probar': '' });
      const asi = card('asi', [h('h2', { key: 't', style: { margin: 0, fontSize: 18, fontWeight: 700, color: T.strong } }, 'Así se ve en el caso'), h('p', { key: 'p', style: { margin: 0, fontSize: 13, color: T.muted } }, 'Línea del Resumen y de la cabecera del informe cuando llega el informe (fin de la visita o envío de la autoinspección).'),
        h('div', { key: 'l', style: { padding: '10px 12px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle, #F6F8FB)' } }, h(Linea, { responsable: Object.assign({}, respProbado, { regla: probado.regla }), caso: 'de ejemplo', puedeReasignar: false, mostrarTarifa: true })),
        h('p', { key: 'b', style: { margin: 0, fontSize: 13, color: T.muted } }, respProbado.tipo === 'interno' ? 'Aparece en «Informes por completar» de los Ejecutivos de inspecciones y del Administrador.' : respProbado.tipo === 'agencia' ? 'Aparece en «Informes por completar» del Control de calidad de la agencia.' : 'Aparece en «Informes por completar» de ese inspector.'),
        h('p', { key: 'c', style: { margin: 0, fontSize: 13, color: T.muted } }, 'El Coordinador y el Administrador pueden reasignar mientras el informe no se envíe.')], { 'data-comp-asi': '' });
      const histo = S.hist.length ? card('hist', [h('h2', { key: 't', style: { margin: 0, fontSize: 18, fontWeight: 700, color: T.strong } }, 'Historial de versiones'), S.hist.map((x, k) => h('p', { key: k, style: { margin: 0, fontSize: 14, color: T.body } }, h('strong', null, 'Versión ' + x.version), ' · ' + fmt(x.fecha) + ' · ' + x.por + ' · Motivo: ' + x.motivo + ' · ' + x.cambios.join('; ')))]) : null;
      const mot = String(s.motivo || '').trim(), M2 = W.SiriusModal, eMot = mot.length < 10;
      const publicar = () => { if (eMot) { this.setState({ tried: true }); return; } const r = SCo.publicar(rs, pd, mot, p.usuario || ''); this._ult = clon(S.reglas); this.setState({ modal: false, motivo: '', tried: false, aviso: 'Versión ' + r.version + ' publicada: aplica a los casos que lleguen desde ahora.' }); };
      return h('div', { 'data-comp-vista': '', style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 } },
        h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: T.body, maxWidth: 1000, textWrap: 'pretty' } }, D().intro),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, chip('Versión ' + S.ver + ' vigente', 'brand'), dirty ? chip(cambios.length + (cambios.length === 1 ? ' cambio sin publicar' : ' cambios sin publicar'), 'warning') : null,
          s.aviso ? h('span', { role: 'status', style: { fontSize: 14, color: 'var(--color-success)', fontWeight: 700 } }, s.aviso) : null),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: 20, alignItems: 'start', minWidth: 0 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 } },
            h('ol', { 'data-comp-reglas': rs.length, 'aria-label': 'Reglas de completado, en orden', style: { margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 } }, rs.map(regla).concat([porDefecto])),
            h('p', { 'data-comp-nota-honorario': '', role: 'note', style: { margin: 0, padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--surface-subtle, #F6F8FB)', fontSize: 13.5, lineHeight: 1.45, color: T.body } }, (D().notaHonorario || 'Su agencia y el mismo inspector no generan honorario de completado; una agencia o un inspector asignados sí (tarifa de Honorarios)') + '.'), // RC-1
            ed ? h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } }, B ? h(B, { variant: 'secondary', size: 'md', onClick: () => this.agregar(), 'data-comp-agregar': '' }, '+ Agregar regla') : null,
              B ? h(B, { variant: 'primary', size: 'md', onClick: motivoPub ? undefined : () => this.setState({ modal: true, tried: false }), unavailableReason: motivoPub || undefined, 'data-comp-publicar': '' }, 'Publicar versión ' + (S.ver + 1) + '…') : null,
              dirty && B ? h(B, { variant: 'ghost', size: 'md', onClick: () => this.setState({ reglas: clon(S.reglas), pd: clon(S.porDefecto) }) }, 'Descartar') : null) : null,
            histo),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 } }, probador, asi)),
        M2 ? h(M2, { open: !!s.modal, onClose: () => this.setState({ modal: false, tried: false }), size: 'md', title: 'Publicar versión ' + (S.ver + 1), description: 'Aplica a los casos que lleguen desde ahora; los que ya tienen responsable no cambian.',
          footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: () => this.setState({ modal: false, tried: false }) }, 'Cancelar'), h(Btn, { key: 'p', variant: 'primary', onClick: publicar, 'data-comp-confirmar-pub': '', unavailableReason: s.tried && eMot ? 'Escribe el motivo (al menos 10 caracteres)' : undefined }, 'Publicar')] },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
            h('div', { 'data-comp-cambios': '', style: { padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--gold-100, #FDF3DC)', display: 'flex', flexDirection: 'column', gap: 4 } }, h('strong', { style: { fontSize: 14, color: T.strong } }, 'Qué cambia'), cambios.length ? cambios.map((x, k) => h('span', { key: k, style: { fontSize: 14, color: T.strong } }, x)) : h('span', { style: { fontSize: 14 } }, 'Sin cambios en las reglas: la base recibe las mismas reglas, con su tipo de inspector y sus demás datos.')),
            campo('comp-motivo', 'Motivo del cambio ', h('textarea', { id: 'comp-motivo', rows: 3, value: s.motivo, onChange: (e) => this.setState({ motivo: e.target.value }), 'aria-invalid': s.tried && eMot ? 'true' : 'false', placeholder: D().motivoEjemplo, style: Object.assign({}, inS, { height: 'auto', padding: '8px 10px', lineHeight: 1.45, resize: 'vertical' }) }), s.tried && eMot ? 'Escribe el motivo (al menos 10 caracteres).' : 'Obligatorio · queda en el historial de versiones.'))) : null); }
  }
  SCo.Vista = Vista; SCo.Linea = Linea; SCo.Reasignar = Reasignar;
  };
  cuandoReact(crear, 'sirius-completado.js');
})();
