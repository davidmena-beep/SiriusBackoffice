// SIRIUS · Ramos, formularios y modelo vinculados (v1.0 · etapa RG-6a · SQL 223 · 17/12/2026)
// window.SiriusRamos: las mismas reglas que la base, con los datos cargados en la pantalla:
// · formularioPara(composición, ramos[, forms]) = formulario_para: primero el formulario vigente del tipo de objeto que declara alguno de los ramos del caso
//   (el que más ramos del caso declara; empate por nombre); si ninguno, el de su tipo de objeto (el primero por nombre), como formulario_de_composicion.
// · cobertura([opciones]) = catalogo_cobertura(): por ramo, su formulario, la versión, las secciones que lo incluyen, los módulos del modelo y los avisos.
// · revisarFormulario(form, versión, forms) = los avisos de Formularios al publicar (el de dos formularios bloquea).
// Los ramos salen de SIRIUS_EJEMPLO.ramos (con la conexión, SIRIUS_CATALOGOS.ramos por CX-16); los formularios, de lo publicado (SIRIUS_FORMULARIOS) o de los del prototipo;
// los módulos, de SIRIUS_MODELOS_CALIFICACION (o SIRIUS_EJEMPLO.modelosCalificacion). Qué tipos piden sección y módulos: SIRIUS_EJEMPLO.coberturaRamos (sin listas fijas aquí).
(function () {
  const W = window;
  const E = () => W.SIRIUS_EJEMPLO || {};
  const arr = (x) => (Array.isArray(x) ? x : []);
  const nz = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const cfg = () => Object.assign({ sinSeccionPropia: [], tiposConSeccion: ['Ubicación'], tiposConModulos: ['Ubicación'], tiposSinFormulario: ['Vehículo'] }, E().coberturaRamos || {});
  const R = {};
  R.version = '1.0';
  // Catálogo de ramos (todos, con su estado) y los vigentes.
  R.catalogo = () => arr(E().ramos).filter((r) => r && r.nombre);
  R.vigentes = () => R.catalogo().filter((r) => r.estado !== 'Inactivo');
  R.ramo = (n) => R.catalogo().find((r) => r.nombre === n) || null;
  // Tipo de objeto de un formulario (los de Vehículos del prototipo no lo traen).
  const deVeh = (f) => /^veh_/.test(String(f.prefijo || '')) || arr(f.versions).some((v) => arr(v && v.secs).some((s) => arr(s && s.fields).some((x) => /^veh_/.test(String((x && x.key) || ''))))); /* un formulario de la base sin tipo: sus claves veh_ */
  R.tipoDe = (f) => (f && (f.tipoObjeto || (f.tipo === 'Vehículos' ? 'Vehículo' : '') || (deVeh(f) ? 'Vehículo' : ''))) || '';
  R.declarados = (f) => arr(f && f.ramos).map(String).filter(Boolean);
  R.tieneVigente = (f) => arr(f && f.versions).some((v) => v && v.estado === 'Vigente');
  // Ramos del catálogo que un formulario puede atender: los vigentes de su tipo de objeto que requieren inspección y los que ya declara.
  R.opcionesDe = (f) => { const t = R.tipoDe(f), dec = R.declarados(f); return R.vigentes().filter((r) => r.tipoObjeto === t && (r.inspeccionable || dec.indexOf(r.nombre) >= 0)).map((r) => r.nombre); };
  // Formularios cargados: los de la sesión (Formularios los registra al publicar), lo publicado en la base y, para lo que falte, los del prototipo.
  let sesion = null;
  R.registrar = (forms) => { sesion = arr(forms).map((f) => f); };
  const local = () => { const out = [], D = E(), PL = D.plantillasRG || {}, P = D.plantillas || {};
    Object.keys(PL).map((k) => PL[k]).filter((T) => T && T.nombre).forEach((T) => { if (out.some((x) => x.name === T.nombre)) return; const V2 = W.SIRIUS_RG_V2;
      const vs = [{ n: Number(T.version) || 1, estado: T.estado || 'Vigente', secs: [], modulos: arr(T.modulos) }].concat(V2 && V2.formulario === T.nombre && Array.isArray(V2.secs) ? [{ n: V2.version, estado: V2.estado || 'Borrador', secs: V2.secs }] : []);
      out.push({ id: T.id, name: T.nombre, tipo: T.tipo, tipoObjeto: T.tipoObjeto, ramos: arr(T.ramos).slice(), versions: vs }); });
    const EM = P['Equipo y maquinaria v1']; if (EM) out.push({ id: 'f5', name: EM.nombre, tipo: 'Ramos Generales', tipoObjeto: EM.tipoObjeto || 'Equipo móvil', ramos: arr(EM.ramos).slice(), versions: [{ n: 1, estado: EM.estado || 'Vigente', secs: arr(EM.secciones).map((s) => ({ id: s[0], label: s[1] })) }] });
    ['Vehículos livianos', 'Motos', 'Pesados'].forEach((n, i) => out.push({ id: 'f' + (i + 1), name: n, tipo: 'Vehículos', tipoObjeto: 'Vehículo', versions: [{ n: 1, estado: 'Vigente', secs: [] }] }));
    return out; };
  R.formularios = () => { if (sesion) return sesion; const X = W.SIRIUS_CONEXION, S = W.SIRIUS_FORMULARIOS, base = ((X && X.activo === true) || W.__sirFormBaseSim) && S && Array.isArray(S.formularios) ? S.formularios.filter(Boolean) : [];
    const fuera = arr(S && S.eliminados).map(String), out = base.slice(); local().forEach((f) => { if (!out.some((x) => String(x.id) === String(f.id) || x.name === f.name) && fuera.indexOf(String(f.id)) < 0) out.push(f); }); return out; };
  // formulario_para(compañía, composición, ramos)
  const delTipo = (f, comp) => !!comp && nz(R.tipoDe(f)).indexOf(nz(comp)) === 0;
  R.formularioDeComposicion = (comp, forms) => { const L = arr(forms || R.formularios()).filter((f) => delTipo(f, comp) && R.tieneVigente(f)).sort((a, b) => String(a.name).localeCompare(String(b.name))); return L.length ? L[0].name : null; };
  R.formularioPara = (comp, ramos, forms) => { const rs = arr(ramos).map(String), F = arr(forms || R.formularios()), cuenta = (f) => R.declarados(f).filter((r) => rs.indexOf(r) >= 0).length;
    const L = F.filter((f) => delTipo(f, comp) && R.tieneVigente(f) && cuenta(f) > 0).sort((a, b) => cuenta(b) - cuenta(a) || String(a.name).localeCompare(String(b.name)));
    return L.length ? L[0].name : R.formularioDeComposicion(comp, F); };
  // La versión de la que salen las secciones: la Vigente si tiene secciones; si no, la última con secciones (p. ej., el borrador v2 de Ramos Técnicos y Generales).
  // Una versión modular (sin secciones) las toma de sus módulos: id = prefijo del módulo, etiqueta = nombre del módulo, ramos = los de su regla.
  const secsDe = (v) => { if (!v) return []; if (arr(v.secs).length) return v.secs.map((s) => ({ id: s.id, label: s.label || s.id, ramos: arr(s.incluye && s.incluye.ramos) }));
    const M = arr(E().modulos); return arr(v.modulos).map((x) => { const m = M.find((y) => y.id === x.id) || {}; return { id: String(m.prefijo || x.id || '').replace(/_$/, ''), label: m.nombre || x.id, ramos: arr(x.regla && x.regla.ramos) }; }); };
  R.versionSecciones = (f) => { const vs = arr(f && f.versions).filter((v) => v && (v.estado === 'Vigente' || v.estado === 'Borrador')); const tiene = (v) => (arr(v.secs).length > 0 ? 2 : secsDe(v).length > 0 ? 1 : 0); /* primero las versiones con secciones; una modular, si no hay otra */
    return vs.slice().sort((a, b) => (tiene(b) - tiene(a)) || ((b.estado === 'Vigente') - (a.estado === 'Vigente')) || (Number(b.n) - Number(a.n)))[0] || null; };
  R.secciones = (v) => secsDe(v);
  // Módulos del modelo de calificación por ramo (composicion[].ramo y mods).
  R.modelos = () => { const B = W.SIRIUS_MODELOS_CALIFICACION; return arr(B && Array.isArray(B.modelos) ? B.modelos : E().modelosCalificacion).filter(Boolean); };
  R.modulosDe = (ramo) => R.modelos().map((m) => { const c = arr(m.composicion).find((x) => x && x.ramo === ramo); return c ? { modelo: m.nombre, modulos: arr(c.mods).slice() } : null; }).filter(Boolean);
  // catalogo_cobertura()
  R.CORTO = { sinForm: 'Sin formulario', dos: 'Dos formularios', noDecl: 'Por tipo de objeto', sinSec: 'Sin sección propia', sinMod: 'Sin módulos en el modelo' }; /* etiqueta corta (chips) */
  R.TXT = { sinForm: 'Requiere inspección y no tiene formulario', dos: 'Lo declaran dos o más formularios vigentes', noDecl: 'Ningún formulario lo declara (se elige por tipo de objeto)', sinSec: 'Sin sección propia en el formulario', sinMod: 'Sin módulos en el modelo de calificación' };
  R.cobertura = (o) => { o = o || {}; const C = cfg(), F = arr(o.forms || R.formularios()), RS = arr(o.ramos || R.vigentes());
    const vigentes = F.filter(R.tieneVigente);
    return RS.map((r) => { const tipo = r.tipoObjeto || '', insp = !!r.inspeccionable, sinF = C.tiposSinFormulario.indexOf(tipo) >= 0;
      const nombre = insp && !sinF ? R.formularioPara(tipo, [r.nombre], F) : null, fm = nombre ? F.find((f) => f.name === nombre) : null, vv = fm ? R.versionSecciones(fm) : null;
      const decl = vigentes.filter((f) => R.declarados(f).indexOf(r.nombre) >= 0).map((f) => f.name);
      const secs = vv ? secsDe(vv).filter((s) => s.ramos.indexOf(r.nombre) >= 0).map((s) => ({ id: s.id, seccion: s.label })) : [];
      const mods = R.modulosDe(r.nombre), av = [];
      if (insp && !nombre && !sinF) av.push({ k: 'sinForm', t: R.TXT.sinForm, c: R.CORTO.sinForm, tone: 'danger' });
      if (decl.length > 1) av.push({ k: 'dos', t: R.TXT.dos, c: R.CORTO.dos, tone: 'danger' });
      if (insp && nombre && !decl.length && !sinF) av.push({ k: 'noDecl', t: R.TXT.noDecl, c: R.CORTO.noDecl, tone: 'warning' });
      if (insp && C.tiposConSeccion.indexOf(tipo) >= 0 && !secs.length && C.sinSeccionPropia.indexOf(r.nombre) < 0) av.push({ k: 'sinSec', t: R.TXT.sinSec, c: R.CORTO.sinSec, tone: 'warning' });
      if (insp && C.tiposConModulos.indexOf(tipo) >= 0 && !mods.length) av.push({ k: 'sinMod', t: R.TXT.sinMod, c: R.CORTO.sinMod, tone: 'warning' });
      return { ramo: r.nombre, grupo: r.grupo || '', tipoObjeto: tipo, inspeccionable: insp, formulario: nombre, formularioId: fm ? fm.id : null, version: vv ? vv.n + ' · ' + vv.estado : null,
        declaradoEn: decl, secciones: secs, modulos: mods, avisos: av }; }); };
  // Avisos al publicar una versión de un formulario con sus ramos (los de la versión, o los del formulario): se calcula la cobertura como quedaría publicada.
  // Devuelve [{ e: 'ERROR' | 'AVISO', c, d }]: solo el de dos formularios vigentes es ERROR (bloquea).
  R.revisarFormulario = (f, v, forms) => { if (!f) return []; const C = cfg(), tipo = R.tipoDe(f); if (C.tiposSinFormulario.indexOf(tipo) >= 0) return [];
    const ramos = v && Array.isArray(v.ramos) ? v.ramos.slice() : R.declarados(f), yo = Object.assign({}, f, { ramos, versions: arr(f.versions).map((x) => { const mia = !!(v && x && String(x.n) === String(v.n)); return mia ? Object.assign({}, x, v, { estado: 'Vigente' }) : x && x.estado === 'Vigente' && v ? Object.assign({}, x, { estado: 'Retirada' }) : x; }) }); /* la versión que se publica queda Vigente; la vigente anterior, Retirada */
    const F = arr(forms || R.formularios()).filter((x) => x && String(x.id) !== String(f.id) && x.name !== f.name).concat([yo]), cob = R.cobertura({ forms: F }).filter((x) => x.tipoObjeto === tipo || ramos.indexOf(x.ramo) >= 0) /* los de su tipo y los que declara */, out = [];
    cob.forEach((x) => { const mio = ramos.indexOf(x.ramo) >= 0;
      x.avisos.forEach((a) => {
        if (a.k === 'dos' && mio) out.push({ e: 'ERROR', a: 'A · Ramos', c: x.ramo + ' lo declaran dos formularios vigentes', d: x.declaradoEn.join(' y ') });
        if (a.k === 'sinForm' && x.tipoObjeto === tipo) out.push({ e: 'AVISO', a: 'A · Ramos', c: x.ramo + ': requiere inspección y no tiene formulario', d: 'Ningún formulario vigente de ' + tipo + ' lo atiende' });
        if (a.k === 'sinMod' && mio) out.push({ e: 'AVISO', a: 'A · Ramos', c: x.ramo + ': sin módulos en el modelo de calificación', d: 'Modelos de calificación › Composición' }); });
      if (mio && C.tiposConSeccion.indexOf(tipo) >= 0 && C.sinSeccionPropia.indexOf(x.ramo) < 0 && !secsDe(v || R.versionSecciones(yo)).some((s) => s.ramos.indexOf(x.ramo) >= 0)) out.push({ e: 'AVISO', a: 'A · Ramos', c: x.ramo + ': ninguna sección lo incluye', d: 'Campos › «Se incluye» de una sección' }); });
    return out; };
  W.SiriusRamos = R;
})();
