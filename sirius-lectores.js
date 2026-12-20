// SIRIUS · Motores de IA › Lectores (etapa LP-3 · F-19 · DEC-304 y DEC-313).
// Un lector define un documento o foto que SIRIUS lee: sus datos (id, nombre, tipo), el motor al que pertenece (IA-02 Extracción visual,
// IA-03 Lectura de documentos y sus variantes), quién lo lee (OCR del navegador con CNX-10, o IA con la función lectura-ia y CNX-01),
// la instrucción para la IA, el análisis con hallazgos, los controles, los umbrales, la prioridad, el estado y la versión.
// · window.SiriusLectoresLista({ lectores, motores, usos, fuente, puede, onAbrir(id), onNuevo() }): lista agrupada por motor.
// · window.SiriusLectorEditor({ lector, nuevo, inicial, lectores, motores, usos, tipos, puede, onGuardar({ lector, motivo, resumen }), onVolver(), estandar }).
//   RG-9b · estandar { soloLectura, reinicio, reporte(r) }: Motores de IA pone la cabecera común (CabeceraVersion), la barra «Cambios sin publicar · N» y la ventana de publicación;
//   el editor no muestra su encabezado ni su motivo, informa { hay, cambios, errores [{ k, t }], verN, guardar(motivo) } y queda de solo lectura con la razón si la versión no es un borrador.
// · window.SiriusLectores = { CARAS…, carasDe, filaDe, llenadores, camposVigentes, validado, motorLectura, grupo, errores, usosDe, VALIDADO }: reglas que usan las dos piezas y las pruebas.
// Reglas (DEC-313): los documentos nuevos se leen con IA. IA-5d (DEC-362 a 365): solo un lector del OCR del navegador queda en solo lectura; los 6 del vehículo
// son de IA y se editan (instrucción, umbrales, prioridad, estado, controles y mapa), con sus datos fijos (los normaliza la base).
// Un lector nuevo siempre es de IA (función lectura-ia, conexión CNX-01). Al guardar un cambio sube la versión.
(function () {
  'use strict';
  if (window.SiriusLectores) return;
  const R = () => window.React, h = (...a) => R().createElement(...a), NS = () => window.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const clone = (o) => JSON.parse(JSON.stringify(o == null ? null : o));
  const USOS = ['Datos', 'Análisis', 'Datos y análisis'], ESTADOS = ['Borrador', 'Vigente', 'Dado de baja'], SEVS = ['Alta', 'Media', 'Baja', 'Informativa'];
  const TIPOS0 = ['codigo', 'texto', 'textoLibre', 'numero', 'moneda', 'fecha', 'catalogo', 'opcion', 'lista', 'licencia'];
  const TIPO_TXT = { codigo: 'Código', texto: 'Texto', textoLibre: 'Texto libre', numero: 'Número', moneda: 'Moneda', fecha: 'Fecha', catalogo: 'Catálogo', opcion: 'Opción', lista: 'Lista', licencia: 'Licencia' };
  // Datos de la solicitud contra los que se compara un control «distinto» (los mismos nombres que usan los controles publicados: serie, marca, anio).
  const CONTRA = [['serie', 'Serie o chasis'], ['marca', 'Marca'], ['modelo', 'Modelo'], ['anio', 'Año'], ['placa', 'Placa'], ['vin', 'VIN'], ['motor', 'Número de motor'], ['identificacion', 'Identificación del asegurado']];
  const COMPARAR = [['igual', 'Igual'], ['parecido', 'Parecido'], ['contiene', 'Contiene']];
  const TONE = { Vigente: 'success', Borrador: 'warning', 'Dado de baja': 'neutral' };
  const VALIDADO = 'Lector validado; sus datos los define el motor';

  // ---------- Reglas ----------
  const validado = (l) => !!l && l.ejecutor === 'OCR'; // IA-5d · DEC-362: solo lectura únicamente para el OCR del navegador (hoy ningún lector vigente)
  const datosFijos = (l) => !!l && !validado(l) && !!l.tipoLectura && l.tipoLectura !== 'ia'; // IA-5d: lectores de IA del vehículo: sus datos los normaliza la base (id, nombre y tipo fijos)
  const AYUDA_MOTOR_FIJO = 'La base usa este lector por su tipo de foto: la función y el motor no se cambian aquí.'; // IA-5e
  const AYUDA_FIJOS = 'Estos datos los normaliza la base (placa, VIN, fechas, testigos): no se cambian aquí.';
  const motorLectura = (l) => l.ejecutor === 'OCR' ? 'OCR del navegador' : 'IA · ' + (l.funcion || 'lectura-ia');
  const base = (cod) => String(cod || '').replace(/-[A-Z]+$/, '');
  const grupo = (cod, motores) => { const b = base(cod), m = (motores || []).find((x) => x.codigo === b); return b + (m ? ' · ' + m.nombre : ''); };
  const conAnalisis = (uso) => /nálisis/.test(uso || '');
  const usosDe = (usos, id) => (usos && usos[id]) || [];
  const listaTxt = (L) => L.length <= 1 ? (L[0] || '') : L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1];
  const RE_ID = /^[A-Z][A-Z0-9-]{2,39}$/, RE_DATO = /^[a-z][a-z0-9_]*$/;
  const sugerirId = (nombre) => { const s = String(nombre || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30); return s ? 'LEC-' + s : ''; };
  // ---------- Etapa IA-5a · SQL 160 · DEC-355 a 358: caras del documento y mapa por defecto ----------
  // lector.caras: 'cadaPaso' | 'conjunto' | 'varios'. lector.mapa: [{ dato, campo, forma, uso ('llena' | 'controles'), prioridad }]; la forma sale del tipo del dato.
  const CARAS = [['cadaPaso', 'Cada paso lee su cara', 'Cada foto es un documento aparte. Cada paso puede tener su propio mapa.', 'Ej.: placa, kilometraje, VIN grabado.'],
    ['conjunto', 'Un documento en varias caras', 'Las fotos de los pasos con este lector son el mismo documento: se leen juntas y comparten el mapa. Cada dato se toma de la cara donde se lee con más confianza.', 'Ej.: matrícula y licencia (frente y reverso).'],
    ['varios', 'Varios documentos', 'Cada foto o PDF puede ser un documento distinto (varias páginas o varios papeles). Para lectores de análisis: extraen el texto para analizarlo.', 'Ej.: lector universal de Ramos Generales.']];
  const CARAS_TXT = { cadaPaso: 'Cada paso lee su cara', conjunto: 'Un documento en varias caras', varios: 'Varios documentos' }, CARAS_CORTO = { cadaPaso: 'Cada paso', conjunto: 'En conjunto', varios: 'Varios' };
  const FORMA = { codigo: 'codigo', catalogo: 'catalogo', numero: 'numero', moneda: 'numero', fecha: 'fecha', texto: 'texto', textoLibre: 'texto', opcion: 'opcion', lista: 'lista', licencia: 'licencia' };
  const carasDe = (l) => (l && CARAS_TXT[l.caras] ? l.caras : 'cadaPaso');
  const formaDe = (tipo) => FORMA[tipo] || 'texto';
  const FORMA_TXT = { parrafo: 'Texto largo (tal cual)' }; // IA-5e · DEC-366: la forma «parrafo» escribe el texto tal cual en un campo Texto largo
  const filaDe = (l, d) => { const m = ((l && l.mapa) || []).find((x) => x && x.dato === d.id); return m ? { dato: d.id, campo: m.campo || null, forma: m.forma || formaDe(d.tipo) /* IA-5e: se conserva la forma de la base (p. ej. «parrafo») */, uso: m.uso === 'llena' && m.campo ? 'llena' : 'controles', prioridad: +m.prioridad || 1, existe: true } : { dato: d.id, campo: null, forma: formaDe(d.tipo), uso: 'controles', prioridad: 1, existe: false }; };
  const llena = (m) => !!m && m.uso === 'llena' && !!m.campo;
  const conTexto = (l) => conAnalisis(l && l.uso) && carasDe(l) === 'varios' && Array.isArray(l && l.salidas); // «Qué entrega» (LEC-TEXTO)
  // Grupo del lector: vehículos (motores -VL y documentos del vehículo), Equipo y maquinaria (LEC-EQ-…) o los demás (todos los formularios).
  const grupoDe = (l) => { const t = String((l && l.id) || '') + ' ' + String((l && l.motor) || ''); return /-VL\b/.test(t) || /^LEC-(VEH|LICENCIA|PLACA|VIN|KM|TABLERO)\b/.test(t) ? 'veh' : /^LEC-EQ-/.test(t) ? 'eq' : 'otros'; };
  const deGrupo = (g, nombre) => { const n = String(nombre || ''); return g === 'veh' ? /veh[ií]cul|moto|pesad/i.test(n) : g === 'eq' ? /equipo|maquinaria/i.test(n) : true; };
  // Campos de los formularios vigentes (SIRIUS_FORMULARIOS de la base; sin ella, las plantillas vigentes del prototipo): [{ k, l, t, formulario }].
  function camposVigentes() { const W = window, S = W.SIRIUS_FORMULARIOS, out = [];
    if (S && Array.isArray(S.formularios) && S.formularios.length) { S.formularios.forEach((F) => { if (!F) return; const vs = (F.versions || F.versiones || []).filter(Boolean), v = vs.filter((x) => x.estado === 'Vigente').slice(-1)[0]; if (!v) return;
      (v.secs || []).forEach((s) => (s.fields || []).forEach((f) => { if (f && f.key) out.push({ k: f.key, l: f.label || f.key, t: f.type || '', formulario: F.name || F.nombre || '' }); })); }); return out; }
    const E = W.SIRIUS_EJEMPLO || {}, P = E.plantillas || {}; Object.keys(P).forEach((k) => { const T = P[k]; if (!T || !T.campos) return; if (T.estado && T.estado !== 'Vigente') return; if (E.plantillaVigente && T.nombre && E.plantillaVigente(T.nombre) && E.plantillaVigente(T.nombre) !== k) return;
      Object.keys(T.campos).forEach((sid) => (T.campos[sid] || []).forEach((f) => { if (f && f.k) out.push({ k: f.k, l: f.l || f.k, t: f.t || '', formulario: T.nombre || k.replace(/ v\d+$/, '') }); })); });
    return out; }
  const camposDe = (g) => { const vis = {}, out = []; camposVigentes().forEach((c) => { if (!deGrupo(g, c.formulario) || vis[c.k]) return; vis[c.k] = 1; out.push(c); }); return out.sort((a, b) => a.l.localeCompare(b.l, 'es')); };
  // Lectores Vigentes (otros que este) que llenan un campo, con su prioridad.
  const llenadores = (lectores, campo, sinId) => (lectores || []).filter((x) => x && x.estado === 'Vigente' && x.id !== sinId).map((x) => ({ l: x, m: (x.mapa || []).find((m) => llena(m) && m.campo === campo) })).filter((x) => x.m);
  const prioTxt = (k, n) => (k === 1 ? 'Manda (1 de ' + n + ')' : 'Llena si falta (' + k + ' de ' + n + ')');
  // Errores al guardar: [{ k: id del control, m: mensaje }]. `todos` = los demás lectores (para el id único).
  function errores(l, o) { o = o || {}; const E = [], add = (k, m) => E.push({ k, m }), todos = o.todos || [], usos = o.usos || [];
    if (o.nuevo) { if (!String(l.id || '').trim()) add('lc-id', 'Escribe el identificador del lector.'); else if (!RE_ID.test(l.id)) add('lc-id', 'El identificador va en MAYÚSCULAS, con letras, números y guiones (por ejemplo, LEC-CERTIFICADO).'); else if (todos.some((x) => x.id === l.id)) add('lc-id', 'Ya existe un lector con el identificador ' + l.id + '.'); }
    if (!String(l.nombre || '').trim()) add('lc-nom', 'Escribe el nombre del lector.');
    if (l.ejecutor !== 'OCR' && !String(l.documento || '').trim()) add('lc-doc', 'Escribe el documento esperado: la IA lo necesita para saber qué lee.');
    if (!(l.acepta || []).length) add('lc-acepta-foto', 'Elige si acepta foto, PDF o los dos.');
    const vistos = {}; (l.datos || []).forEach((d, i) => { const id = String(d.id || '');
      if (!id) add('lc-d-id-' + i, 'Dato ' + (i + 1) + ': escribe el id.'); else if (!RE_DATO.test(id)) add('lc-d-id-' + i, 'Dato ' + (i + 1) + ': el id va en minúsculas, sin espacios ni tildes (letras, números y _).'); else if (vistos[id]) add('lc-d-id-' + i, 'Dato ' + (i + 1) + ': el id «' + id + '» ya está en el dato ' + vistos[id] + '.'); else vistos[id] = i + 1;
      if (!String(d.nombre || '').trim()) add('lc-d-nom-' + i, 'Dato ' + (i + 1) + ': escribe el nombre que se muestra.');
      if (TIPOS0.indexOf(d.tipo) < 0) add('lc-d-tipo-' + i, 'Dato ' + (i + 1) + ': elige el tipo.'); });
    if (l.estado === 'Vigente' && !(l.datos || []).length && !conAnalisis(l.uso)) add('lc-d-add', 'Un lector Vigente necesita al menos un dato o el análisis.');
    if (conAnalisis(l.uso) && !((l.analisis || {}).severidades || []).length) add('lc-sev-Alta', 'Elige al menos una severidad para los hallazgos del análisis.');
    (l.controles || []).forEach((c, i) => { const d = (l.datos || []).find((x) => x.id === c.dato), n = 'Control ' + (i + 1) + ': ';
      if (!d) add('lc-c-dato-' + i, n + 'elige el dato que se controla.'); else if (c.tipo === 'vencido' && d.tipo !== 'fecha') add('lc-c-dato-' + i, n + '«vencido» necesita un dato de tipo fecha.');
      if (c.tipo === 'distinto' && !c.contra) add('lc-c-contra-' + i, n + 'elige el dato de la solicitud contra el que se compara.');
      if (!String(c.titulo || '').trim()) add('lc-c-tit-' + i, n + 'escribe el título del control.'); });
    const U = l.umbrales || {}, ok = (v) => /^\d{1,3}$/.test(String(v)) && +v >= 0 && +v <= 100;
    if (!ok(U.asignar)) add('lc-u-asig', 'El umbral «Asignar» va de 0 a 100.');
    if (!ok(U.porConfirmar)) add('lc-u-pc', 'El umbral «Por confirmar» va de 0 a 100.'); else if (ok(U.asignar) && +U.porConfirmar > +U.asignar) add('lc-u-pc', '«Por confirmar» no puede ser mayor que «Asignar».');
    if (!/^\d$/.test(String(l.prioridad)) || +l.prioridad < 1) add('lc-prio', 'La prioridad va de 1 a 9 (1 manda).');
    // IA-5a: dos datos al mismo campo y dos lectores con la misma prioridad (o.lectores: los lectores con los cambios de esta edición; o.campos: etiquetas).
    const labC = (k) => { const c = (o.campos || []).find((x) => x.k === k); return c ? c.l : k; }, nomD = (id) => { const x = (l.datos || []).find((y) => y.id === id); return x ? (x.nombre || x.id) : id; };
    const filas = (l.datos || []).map((dd) => filaDe(l, dd)), visto = {};
    filas.forEach((f, i) => { if (!llena(f)) return; if (visto[f.campo] != null) add('lc-m-campo-' + i, '“' + nomD(filas[visto[f.campo]].dato) + '” y “' + nomD(f.dato) + '” van al mismo campo “' + labC(f.campo) + '”: elige uno.'); else visto[f.campo] = i; });
    if (o.lectores) filas.forEach((f, i) => { if (!llena(f)) return; const igual = llenadores(o.lectores, f.campo, l.id).filter((x) => (+x.m.prioridad || 1) === (+f.prioridad || 1)); if (igual.length) add('lc-m-prio-' + i, 'En “' + labC(f.campo) + '”, “' + (l.nombre || l.id) + '” y “' + igual.map((x) => x.l.nombre || x.l.id).join('” y “') + '” tienen la misma prioridad.'); });
    if (l.estado === 'Dado de baja' && usos.length) add('lc-est', 'No se puede dar de baja: lo usa ' + listaTxt(usos) + '. Quita el lector de ' + (usos.length === 1 ? 'ese paso' : 'esos pasos') + ' en Formularios.');
    return E; }
  // Lector listo para guardar: sin el análisis si el uso no lo incluye, umbrales y prioridad como números.
  function limpiar(l) { const x = clone(l); x.id = String(x.id || '').trim(); x.nombre = String(x.nombre || '').trim(); x.documento = String(x.documento || '').trim();
    x.datos = (x.datos || []).map((d) => ({ id: String(d.id).trim(), tipo: d.tipo, nombre: String(d.nombre).trim() }));
    if (!conAnalisis(x.uso)) delete x.analisis; x.umbrales = { asignar: +x.umbrales.asignar, porConfirmar: +x.umbrales.porConfirmar }; x.prioridad = +x.prioridad;
    if (x.instrucciones != null && !String(x.instrucciones).trim()) delete x.instrucciones;
    x.caras = carasDe(l); /* IA-5a: el mapa por defecto, en el orden de los datos (una fila que ya estaba o que tiene campo) */
    x.mapa = (l.datos || []).map((dd, i) => { const f = filaDe(l, dd); if (!f.existe && !f.campo) return null; return { dato: x.datos[i].id, campo: f.campo, forma: f.forma, uso: f.uso, prioridad: f.uso === 'llena' ? (+f.prioridad || 1) : 1 }; }).filter(Boolean);
    if (x.maxPaginas != null && x.maxPaginas !== '') x.maxPaginas = +x.maxPaginas; return x; }
  // Partes que cambiaron (para el historial y para subir la versión).
  const PARTES = [['Identidad', ['nombre', 'documento', 'uso', 'motor', 'acepta']], ['caras', ['caras']], ['datos', ['datos']], ['mapa', ['mapa']], ['qué entrega', ['resumenCampo', 'maxPaginas']], ['instrucción para la IA', ['instrucciones']], ['análisis', ['analisis']], ['controles', ['controles']], ['umbrales', ['umbrales']], ['prioridad', ['prioridad']], ['estado', ['estado']]];
  const cambios = (a, b) => PARTES.filter(([, ks]) => ks.some((k) => JSON.stringify(a[k] == null ? null : a[k]) !== JSON.stringify(b[k] == null ? null : b[k]))).map(([n]) => n === 'Identidad' ? 'identidad' : n);
  const nuevoLector = () => ({ id: '', uso: 'Datos', nombre: '', documento: '', datos: [], motor: 'IA-03', acepta: ['foto'], estado: 'Borrador', funcion: 'lectura-ia', version: '1', conexion: 'CNX-01', ejecutor: 'IA', umbrales: { asignar: 90, porConfirmar: 60 }, controles: [], prioridad: 1, tipoLectura: 'ia', instrucciones: '', controlesHeredados: false });

  // ---------- Piezas ----------
  const inS = { height: 40, padding: '0 10px', border: '1.5px solid var(--input-outlined-border, #8a99ab)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', background: '#FFFFFF', boxSizing: 'border-box', minWidth: 0, width: '100%' };
  const roS = { background: 'var(--surface-subtle, #F4F6F8)', color: 'var(--text-body)' };
  const badge = (txt, tone) => { const B = NS().Badge; return B ? h(B, { tone }, h('span', { style: { whiteSpace: 'nowrap' } }, txt)) : h('span', null, txt); };
  const btn = (txt, on, o) => { o = o || {}; const dis = o.motivo || '';
    return h('button', { type: 'button', id: o.id, 'aria-label': o.aria, 'data-motivo': dis || undefined, 'aria-disabled': dis ? 'true' : undefined, onClick: dis ? undefined : on,
      style: Object.assign({ minHeight: o.sm ? 32 : 40, padding: o.sm ? '0 10px' : '0 16px', border: o.primary ? 'none' : '1.5px solid ' + (dis ? 'var(--border-default)' : 'var(--color-brand)'), borderRadius: 'var(--radius-sm)', background: o.primary ? (dis ? 'var(--surface-subtle)' : 'var(--color-brand)') : '#FFFFFF', color: o.primary ? (dis ? 'var(--text-muted)' : 'var(--neutral-900, #011E41)') : dis ? 'var(--text-muted)' : 'var(--color-brand-dark, #00507A)', fontFamily: 'var(--font-brand)', fontSize: o.sm ? 13 : 14, fontWeight: 700, cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap' }, o.style || {}) }, txt); };
  const lab0 = (txt, id, ctl, o) => { o = o || {}; return h('div', { style: Object.assign({ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }, o.style || {}) },
    h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, txt, o.req && !o.ro ? h('span', { 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, ' *') : null), ctl,
    o.ayuda ? h('span', { id: id + '-a', style: { fontSize: 13, color: 'var(--text-muted)' } }, o.ayuda) : null, o.err ? h('span', { id: id + '-e', style: { fontSize: 13, color: 'var(--color-danger)' } }, o.err) : null); };
  const desc = (id, o) => [o.ayuda ? id + '-a' : '', o.err ? id + '-e' : ''].filter(Boolean).join(' ') || undefined;
  let RO_WHY = ''; /* RG-9b: la razón de solo lectura que pone Motores de IA (versión vigente) en cada control */
  const roAttrs = (ro) => ro && RO_WHY ? { 'aria-disabled': 'true', title: RO_WHY, 'data-motivo': RO_WHY } : {};
  const inp = (id, val, on, ro, o) => { o = o || {}; return h('input', Object.assign(roAttrs(ro), { id, value: val == null ? '' : val, readOnly: !!ro, 'aria-invalid': o.err ? 'true' : undefined, 'aria-describedby': desc(id, o), 'aria-label': o.aria, onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, o.style || {}) }, o.extra || {})); };
  const sel = (id, val, opts, on, ro, o) => { o = o || {}; if (ro) { const x = opts.find((op) => op[0] === val); return inp(id, x ? x[1] : (val || '—'), () => {}, true, o); } return h('select', { id, value: val == null ? '' : val, 'aria-disabled': ro ? 'true' : undefined, 'aria-invalid': o.err ? 'true' : undefined, 'aria-describedby': desc(id, o), 'aria-label': o.aria, onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, { cursor: ro ? 'default' : 'pointer' }, o.style || {}) }, opts.map(([v, l]) => h('option', { key: v, value: v }, l))); };
  const area = (id, val, on, ro, o) => { o = o || {}; return h('textarea', Object.assign(roAttrs(ro), { id, value: val == null ? '' : val, readOnly: !!ro, rows: o.rows || 6, 'aria-describedby': desc(id, o), onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, { height: 'auto', padding: '10px 12px', lineHeight: 1.5, resize: 'vertical' }) })); };
  const caja = (id, on, label, change, ro) => h('label', { htmlFor: id, style: { display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 40, fontSize: 14, color: 'var(--text-strong)', cursor: ro ? 'default' : 'pointer' } },
    h('input', { id, type: 'checkbox', checked: !!on, readOnly: !!ro, 'aria-disabled': ro ? 'true' : undefined, onChange: () => { if (!ro) change(!on); }, style: { width: 18, height: 18, accentColor: 'var(--color-brand-dark, #00507A)' } }), label);
  const sec = (id, titulo, sub, ...hijos) => h('section', { 'aria-labelledby': id, style: { display: 'flex', flexDirection: 'column', gap: 12, padding: '20px 0', borderTop: '1px solid var(--border-subtle)' } },
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('h2', { id, style: { margin: 0, fontSize: 20, fontWeight: 500, color: 'var(--text-strong)' } }, titulo), sub ? h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)', maxWidth: 880, textWrap: 'pretty' } }, sub) : null), ...hijos);
  const aviso = (tone, txt, o) => { const A = NS().Alert; return A ? h(A, Object.assign({ tone, size: 'sm' }, o || {}), txt) : h('p', { role: 'status' }, txt); };
  const thS = { padding: '10px 12px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', background: 'var(--neutral-050, #F4F6F8)', whiteSpace: 'nowrap', borderBottom: '1px solid var(--border-subtle)' };
  const tdS = { padding: '12px', fontSize: 14, color: 'var(--text-body)', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)' };

  // ---------- Lista ----------
  function SiriusLectoresLista(p) { const L = p.lectores || [], M = p.motores || [], usos = p.usos || {}, puede = p.puede !== false;
    const grupos = []; L.forEach((l) => { const g = base(l.motor); let G = grupos.find((x) => x.g === g); if (!G) { G = { g, t: grupo(l.motor, M), L: [] }; grupos.push(G); } G.L.push(l); });
    grupos.sort((a, b) => a.g < b.g ? -1 : a.g > b.g ? 1 : 0);
    const cols = ['Nombre', 'Documento', 'Uso', 'Caras', 'Motor', 'Motor de lectura', 'Datos', 'Estado', 'Versión', 'Usado en'];
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, width: '100%' } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
        h('p', { id: 'lc-cuenta', style: { margin: 0, fontSize: 14, color: 'var(--text-body)' } }, L.length + (L.length === 1 ? ' lector' : ' lectores') + ' · ' + L.filter((l) => l.estado === 'Vigente').length + ' vigentes · ' + L.filter((l) => l.estado === 'Borrador').length + ' en borrador'),
        btn('Nuevo lector', () => p.onNuevo && p.onNuevo(), { id: 'lc-nuevo', primary: true, motivo: puede ? '' : 'Solo el Administrador crea lectores' })),
      p.fuente ? h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, p.fuente) : null,
      h('div', { style: { width: '100%', overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } },
        h('table', { 'aria-label': 'Lectores por motor', style: { borderCollapse: 'collapse', width: '100%', minWidth: 960 } }, /* IA-5a: con la columna «Caras» cabe sin desplazamiento a 1280 px */
          h('thead', null, h('tr', null, cols.map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))),
          grupos.map((G) => h('tbody', { key: G.g },
            h('tr', null, h('th', { colSpan: cols.length, scope: 'colgroup', id: 'lc-g-' + G.g, style: { padding: '10px 12px', fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', textAlign: 'left', background: 'var(--color-brand-wash, #E6F4FA)', borderTop: '1px solid var(--border-subtle)' } }, G.t + ' · ' + G.L.length + (G.L.length === 1 ? ' lector' : ' lectores'))),
            G.L.map((l) => { const U = usosDe(usos, l.id), val = validado(l);
              return h('tr', { key: l.id, 'data-lector': l.id },
                h('td', { style: Object.assign({}, tdS, { minWidth: 160 }) }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
                  h('button', { type: 'button', onClick: () => p.onAbrir && p.onAbrir(l.id), 'aria-label': (puede ? 'Editar ' : 'Ver ') + l.nombre, style: { padding: 0, border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: 'var(--text-link)', textDecoration: 'underline', textUnderlineOffset: 3 } }, l.nombre),
                  h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 12, color: 'var(--text-muted)' } }, l.id), val ? h('span', { style: { fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' } }, 'Validado · se editan caras y mapa') : null)),
                h('td', { style: Object.assign({}, tdS, { minWidth: 150 }) }, l.documento || '—'),
                h('td', { style: Object.assign({}, tdS, { minWidth: 70 }) }, l.uso),
                h('td', { 'data-caras': carasDe(l), style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, CARAS_CORTO[carasDe(l)]),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13 } }, l.motor)),
                h('td', { style: Object.assign({}, tdS, { minWidth: 90 }) }, motorLectura(l)),
                h('td', { style: Object.assign({}, tdS, { textAlign: 'right' }) }, String((l.datos || []).length)),
                h('td', { style: tdS }, badge(l.estado, TONE[l.estado] || 'neutral')),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, 'Versión ' + l.version),
                h('td', { style: Object.assign({}, tdS, { minWidth: 170 }) }, U.length ? h('ul', { style: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 } }, U.map((u) => h('li', { key: u }, u))) : h('span', { style: { color: 'var(--text-muted)' } }, 'Ningún paso'))); })))))); }

  // ---------- Editor ----------
  function SiriusLectorEditor(p) { const lab = (t, id, c, o) => lab0(t, id, c, Object.assign({ ro: roG.current }, o || {})), roG = R().useRef(false); const st = R().useState(() => clone(p.lector || p.inicial || nuevoLector())), d = st[0], setD = st[1], tr = R().useState(false), tried = tr[0], setTried = tr[1];
    const mt = R().useState(''), motivo = mt[0], setMotivo = mt[1], idT = R().useState(!!(p.lector || (p.inicial && p.inicial.id))), idTocado = idT[0], setIdT = idT[1], msg = R().useState(''), live = msg[0], setLive = msg[1];
    const ov = R().useState({}), otrosOv = ov[0], setOtrosOv = ov[1]; /* IA-5a: el mapa de otros lectores que cambia al elegir «Manda» */
    const EST = p.estandar || null, estRO = !!(EST && EST.soloLectura); RO_WHY = estRO ? String(EST.soloLectura) : ''; /* RG-9b */
    const orig = p.lector || null, nuevo = !orig, val = validado(orig || d), sinPermiso = p.puede === false, ro = val || sinPermiso || estRO, roM = sinPermiso || estRO; roG.current = ro; const usos = usosDe(p.usos, d.id), tipos = (p.tipos && p.tipos.length ? p.tipos : TIPOS0);
    const campos = camposDe(grupoDe(d)), labC = (k) => { const c = campos.find((x) => x.k === k) || camposVigentes().find((x) => x.k === k); return c ? c.l : k; };
    const efect = (p.lectores || []).filter((x) => !orig || x.id !== orig.id).map((x) => (otrosOv[x.id] ? Object.assign({}, x, { mapa: otrosOv[x.id] }) : x));
    const motores = (p.motores || []).filter((m) => /^IA-0[23](-|$)/.test(m.codigo)), motOpts = motores.map((m) => [m.codigo, m.codigo + ' · ' + m.nombre + (m.variante ? ' (' + m.variante + ')' : '')]);
    if (motOpts.every((x) => x[0] !== d.motor)) motOpts.push([d.motor, d.motor]);
    const upd = (fn) => setD((x) => { const n = clone(x); fn(n); return n; });
    const otros = (p.lectores || []).filter((x) => !orig || x.id !== orig.id), E = errores(d, { nuevo, todos: otros, usos, lectores: efect, campos: campos.concat(camposVigentes()) }), err = (k) => tried ? ((E.find((e) => e.k === k) || {}).m || '') : '';
    const otrosCambio = Object.keys(otrosOv).filter((id) => { const o0 = (p.lectores || []).find((x) => x.id === id); return o0 && JSON.stringify(o0.mapa || []) !== JSON.stringify(otrosOv[id]); });
    const ch0 = orig ? cambios(limpiar(orig), limpiar(d)) : ['nuevo'], ch = ch0.length || !otrosCambio.length ? ch0 : ['mapa'], hay = ch.length > 0, verN = orig ? (hay ? String((parseInt(orig.version, 10) || 1) + 1) : orig.version) : '1';
    // Resumen para el historial (IA-5a): «Caras: Cada paso → Un documento en varias caras» y «Mapa: Placa → manda (1 de 2)».
    const detalle = () => { if (!orig) return []; const out = [], a = carasDe(orig), b = carasDe(d); if (a !== b) out.push('Caras: ' + CARAS_CORTO[a] + ' → ' + CARAS_TXT[b]);
      (d.datos || []).forEach((dd) => { const f1 = filaDe(d, dd), od = (orig.datos || []).find((x) => x.id === dd.id), f0 = od ? filaDe(orig, od) : null; if (f0 && f0.campo === f1.campo && f0.uso === f1.uso && (f0.uso !== 'llena' || f0.prioridad === f1.prioridad)) return; if (!f0 && !f1.campo) return;
        const n = llena(f1) ? llenadores(efect, f1.campo, d.id).length + 1 : 1; out.push('Mapa: ' + (dd.nombre || dd.id) + ' → ' + (!f1.campo ? 'sin campo' : f1.uso !== 'llena' ? labC(f1.campo) + ' (solo controles y visor)' : n > 1 ? (f1.prioridad === 1 ? 'manda' : 'llena si falta') + ' (' + f1.prioridad + ' de ' + n + ')' + (f0 && f0.campo === f1.campo ? '' : ' en ' + labC(f1.campo)) : labC(f1.campo))); });
      if (JSON.stringify(orig.resumenCampo == null ? null : orig.resumenCampo) !== JSON.stringify(d.resumenCampo == null ? null : d.resumenCampo)) out.push('Resumen: ' + (d.resumenCampo ? labC(d.resumenCampo) : 'Ninguno'));
      if (orig.maxPaginas !== d.maxPaginas && d.maxPaginas != null) out.push('Máximo de páginas: ' + (orig.maxPaginas || '—') + ' → ' + d.maxPaginas); return out; };
    const guardar = () => { setTried(true); if (roM) return; if (!hay) { setLive('No hay cambios para guardar.'); return; }
      const E2 = E.slice(); if (!motivo.trim()) E2.push({ k: 'lc-motivo', m: 'Escribe el motivo del cambio.' });
      if (E2.length) { setLive(E2.length === 1 ? 'Falta corregir 1 dato antes de guardar.' : 'Faltan corregir ' + E2.length + ' datos antes de guardar.'); setTimeout(() => { const el = document.getElementById('lc-errores'); if (el) el.focus(); }, 30); return; }
      const out = limpiar(d); out.version = verN; if (nuevo) Object.assign(out, { ejecutor: 'IA', funcion: 'lectura-ia', conexion: 'CNX-01', tipoLectura: 'ia', controlesHeredados: false });
      const det = detalle(), resumen = nuevo ? 'Creó el lector «' + out.nombre + '» (' + out.id + ') en ' + out.estado + ' con ' + out.datos.length + (out.datos.length === 1 ? ' dato' : ' datos') : 'Editó «' + out.nombre + '»: ' + (det.length ? det.join(' · ') : listaTxt(ch)) + ' · versión ' + orig.version + ' → ' + out.version;
      const otrosOut = otrosCambio.map((id) => ({ id, mapa: otrosOv[id] })); /* IA-5a: los lectores que bajan o suben de lugar en un campo; MotoresIA.dc.html los guarda en la misma publicación */
      if (p.onGuardar) p.onGuardar({ lector: out, motivo: motivo.trim(), resumen, nuevo, otros: otrosOut }); };
    // RG-9b: con el estándar de Motores de IA, publicar llama a guardar con el motivo de la ventana; el borrador pasa a Vigente (salvo «Dado de baja»).
    const gRef = R().useRef(null), fRef = R().useRef(''), rIni = R().useRef(EST ? EST.reinicio : 0);
    gRef.current = (mot) => { if (roM || !hay || E.length) return false; const out = limpiar(d); out.version = verN; if (out.estado !== 'Dado de baja') out.estado = 'Vigente'; if (nuevo) Object.assign(out, { ejecutor: 'IA', funcion: 'lectura-ia', conexion: 'CNX-01', tipoLectura: 'ia', controlesHeredados: false });
      const det = detalle(), resumen = nuevo ? 'Creó y publicó el lector «' + out.nombre + '» (' + out.id + ') con ' + out.datos.length + (out.datos.length === 1 ? ' dato' : ' datos') : 'Publicó «' + out.nombre + '»: ' + (det.length ? det.join(' · ') : listaTxt(ch)) + ' · versión ' + orig.version + ' → ' + out.version;
      if (p.onGuardar) p.onGuardar({ lector: out, motivo: String(mot || '').trim(), resumen, nuevo, otros: otrosCambio.map((id) => ({ id, mapa: otrosOv[id] })) }); return true; };
    R().useEffect(() => { if (!EST || !EST.reporte) return; const cam = !hay ? [] : nuevo ? ['Lector nuevo: ' + (d.nombre || 'sin nombre') + ' · ' + (d.datos || []).length + ' datos'] : (detalle().length ? detalle() : ch.map((x) => 'Cambia: ' + x)), r = { hay, cambios: cam, errores: E.map((e) => ({ k: e.k, t: e.m })), verN, guardar: (mot) => gRef.current(mot) };
      const firma = JSON.stringify([r.hay, r.cambios, r.errores, r.verN]); if (firma === fRef.current) return; fRef.current = firma; EST.reporte(r); });
    R().useEffect(() => { if (!EST || EST.reinicio === rIni.current) return; rIni.current = EST.reinicio; setD(clone(orig || p.inicial || nuevoLector())); setOtrosOv({}); setTried(false); setMotivo(''); setLive('Se descartaron los cambios sin publicar.'); }, [EST ? EST.reinicio : 0]);
    const E2 = tried ? E.concat(hay && !motivo.trim() && !roM ? [{ k: 'lc-motivo', m: 'Escribe el motivo del cambio.' }] : []) : [];
    const ir = (k) => { const el = document.getElementById(k); if (el) { el.focus(); try { el.scrollIntoView({ block: 'center' }); } catch (e) { /* nada */ } } };
    const roTxt = EST ? (val && !estRO ? VALIDADO + ' (nombre, identificador y tipo). Las caras del documento y el mapa por defecto se editan aquí.' : '') : sinPermiso ? 'Solo el Administrador edita los lectores' : val ? VALIDADO + ' (nombre, identificador y tipo). Las caras del documento y el mapa por defecto se editan aquí.' : '';
    const datos = d.datos || [], controles = d.controles || [], A = d.analisis || { instruccion: '', severidades: SEVS.slice() };
    const movDato = (i, k) => upd((n) => { const j = i + k; if (j < 0 || j >= n.datos.length) return; const t = n.datos[i]; n.datos[i] = n.datos[j]; n.datos[j] = t; setLive('Dato «' + (t.nombre || t.id) + '» movido al lugar ' + (j + 1) + ' de ' + n.datos.length); });
    const fechas = datos.filter((x) => x.tipo === 'fecha');
    // --- encabezado
    const head = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px', minWidth: 0 } },
        btn('← Lectores', () => p.onVolver && p.onVolver(), { id: 'lc-volver', aria: 'Volver a Lectores', style: { border: 'none', background: 'none' } }),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
          h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 12px' } }, h('h1', { id: 'lc-t', tabIndex: -1, style: { margin: 0, fontWeight: 300, fontSize: 32, lineHeight: 1.1, color: 'var(--text-strong)' } }, nuevo ? (d.nombre ? d.nombre : 'Nuevo lector') : orig.nombre), badge(d.estado, TONE[d.estado] || 'neutral')),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 16px', fontSize: 14, color: 'var(--text-muted)' } }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13 } }, d.id || 'Sin identificador'), h('span', null, 'Versión ' + (orig ? orig.version : '1') + (orig && hay && !roM ? ' · pasa a la ' + verN + ' al guardar' : '')), h('span', null, motorLectura(d) + (d.conexion ? ' · ' + d.conexion : ''))))),
      roM ? null : h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, btn('Descartar cambios', () => { setD(clone(orig || p.inicial || nuevoLector())); setOtrosOv({}); setTried(false); setMotivo(''); setLive('Se descartaron los cambios.'); }, { id: 'lc-descartar', motivo: hay && !nuevo ? '' : nuevo ? '' : 'No hay cambios' }), btn(nuevo ? 'Crear lector' : hay ? 'Guardar · v' + verN : 'Guardar', guardar, { id: 'lc-guardar', primary: true })));
    const resumenErr = E2.length ? h('div', { id: 'lc-errores', tabIndex: -1, role: 'alert', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 16px', border: '1.5px solid var(--color-danger)', borderRadius: 'var(--radius-md)', background: 'var(--color-danger-bg, #FDECEC)' } },
      h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, E2.length === 1 ? 'Corrige 1 dato para guardar' : 'Corrige ' + E2.length + ' datos para guardar'),
      h('ul', { style: { margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 } }, E2.map((e, i) => h('li', { key: i }, h('a', { href: '#' + e.k, onClick: (ev) => { ev.preventDefault(); ir(e.k); }, style: { fontSize: 14, color: 'var(--text-link)', textDecoration: 'underline' } }, e.m))))) : null;
    // --- identidad
    const fijoV = datosFijos(orig || d); /* IA-5e: lector del vehículo: ejecutor, función, conexión, motor y tipo de lectura fijos */
    const ident = sec('lc-s-id', 'Identidad', 'Qué documento o foto lee, para qué y con qué motor.',
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16, maxWidth: 1100 } },
        lab('Identificador', 'lc-id', inp('lc-id', d.id, (v) => { setIdT(true); upd((n) => { n.id = v.toUpperCase().replace(/\s+/g, '-'); }); }, ro || !nuevo, { err: err('lc-id'), ayuda: nuevo ? 'Único. Se propone a partir del nombre.' : 'No cambia después de crearlo.' }), { req: nuevo, err: err('lc-id'), ayuda: nuevo ? 'Único. Se propone a partir del nombre.' : 'No cambia después de crearlo.' }),
        lab('Nombre', 'lc-nom', inp('lc-nom', d.nombre, (v) => upd((n) => { n.nombre = v; if (nuevo && !idTocado) n.id = sugerirId(v); }), ro, { err: err('lc-nom') }), { req: true, err: err('lc-nom') }),
        lab('Documento esperado', 'lc-doc', inp('lc-doc', d.documento, (v) => upd((n) => { n.documento = v; }), ro, { err: err('lc-doc'), ayuda: 'Lo que la persona fotografía o sube; la IA lo usa para saber qué lee.' }), { req: d.ejecutor !== 'OCR', err: err('lc-doc'), ayuda: 'Lo que la persona fotografía o sube; la IA lo usa para saber qué lee.', style: { gridColumn: '1 / -1' } }),
        lab('Uso', 'lc-uso', sel('lc-uso', d.uso, USOS.map((u) => [u, u]), (v) => upd((n) => { n.uso = v; if (conAnalisis(v) && !n.analisis) n.analisis = { instruccion: '', severidades: SEVS.slice() }; }), ro), {}),
        lab('Motor al que pertenece', 'lc-motor', sel('lc-motor', d.motor, motOpts, (v) => upd((n) => { n.motor = v; }), ro || fijoV, fijoV ? { ayuda: AYUDA_MOTOR_FIJO } : undefined), fijoV ? { ayuda: AYUDA_MOTOR_FIJO } : {}),
        conTexto(d) ? null : h('fieldset', { style: { margin: 0, padding: 0, border: 'none', display: 'flex', flexDirection: 'column', gap: 6 } }, h('legend', { style: { padding: 0, marginBottom: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Acepta', ro ? null : h('span', { 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, ' *')),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '0 20px' } }, [['foto', 'Foto'], ['pdf', 'PDF']].map(([k, l]) => h(R().Fragment, { key: k }, caja('lc-acepta-' + k, (d.acepta || []).indexOf(k) >= 0, l, (on) => upd((n) => { const s = new Set(n.acepta || []); if (on) s.add(k); else s.delete(k); n.acepta = ['foto', 'pdf'].filter((x) => s.has(x)); }), ro)))),
          err('lc-acepta-foto') ? h('span', { style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-acepta-foto')) : null),
        lab('Quién lo lee', 'lc-ejec', inp('lc-ejec', d.ejecutor === 'OCR' ? 'OCR del navegador (' + (d.conexion || 'CNX-10') + ')' : 'IA · función ' + (d.funcion || 'lectura-ia') + ' (' + (d.conexion || 'CNX-01') + ')', () => {}, true, { ayuda: d.ejecutor === 'OCR' ? 'OCR validado de vehículos; no se cambia aquí.' : fijoV ? AYUDA_MOTOR_FIJO : 'Un lector nuevo siempre es de IA (DEC-313).' }), { ayuda: d.ejecutor === 'OCR' ? 'OCR validado de vehículos; no se cambia aquí.' : fijoV ? AYUDA_MOTOR_FIJO : 'Un lector nuevo siempre es de IA (DEC-313).' }),
        fijoV ? lab('Tipo de lectura', 'lc-tipolec', inp('lc-tipolec', d.tipoLectura, () => {}, true, { ayuda: 'Ejecutor ' + (d.ejecutor || 'IA') + ' · función ' + (d.funcion || 'lectura-ia') + ' · conexión ' + (d.conexion || 'CNX-01') + '. ' + AYUDA_MOTOR_FIJO }), { ayuda: 'Ejecutor ' + (d.ejecutor || 'IA') + ' · función ' + (d.funcion || 'lectura-ia') + ' · conexión ' + (d.conexion || 'CNX-01') + '. ' + AYUDA_MOTOR_FIJO }) : null /* IA-5e · tipoLectura visible y fijo */));
    // --- datos
    const roD = ro || datosFijos(orig || d); /* IA-5d: datos fijos en los lectores de IA del vehículo */
    const datosEd = [ /* IA-5a: los datos del lector (solo en lectores de IA no validados) quedan dentro de «Datos y mapa por defecto» */
      roD && !ro ? h('p', { 'data-lc-datos-fijos': '1', style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, AYUDA_FIJOS) : null,
      datos.length ? h('div', { 'aria-disabled': roD && !ro ? 'true' : undefined, style: { width: '100%', maxWidth: 1100, overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: roD && !ro ? 'var(--surface-subtle, #F4F6F8)' : undefined /* IA-5d: como un campo deshabilitado */ } }, h('table', { 'aria-label': 'Datos del lector', style: { borderCollapse: 'collapse', width: '100%', minWidth: 720 } },
        h('thead', null, h('tr', null, ['N.°', 'Id', 'Nombre legible', 'Tipo', roD ? null : 'Acciones'].filter(Boolean).map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))),
        h('tbody', null, datos.map((x, i) => h('tr', { key: i, 'data-dato': x.id },
          h('td', { style: Object.assign({}, tdS, { width: 56 }) }, String(i + 1)),
          roD ? h('td', { style: Object.assign({}, tdS, { width: 220 }) }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13, color: 'var(--text-strong)' } }, x.id)) : h('td', { style: Object.assign({}, tdS, { width: 220 }) }, inp('lc-d-id-' + i, x.id, (v) => upd((n) => { n.datos[i].id = v.toLowerCase(); }), roD, { aria: 'Id del dato ' + (i + 1), err: err('lc-d-id-' + i), style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } }), err('lc-d-id-' + i) ? h('span', { id: 'lc-d-id-' + i + '-e', style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-id-' + i)) : null),
          roD ? h('td', { style: tdS }, x.nombre) : h('td', { style: tdS }, inp('lc-d-nom-' + i, x.nombre, (v) => upd((n) => { n.datos[i].nombre = v; }), roD, { aria: 'Nombre del dato ' + (i + 1), err: err('lc-d-nom-' + i) }), err('lc-d-nom-' + i) ? h('span', { id: 'lc-d-nom-' + i + '-e', style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-nom-' + i)) : null),
          roD ? h('td', { style: Object.assign({}, tdS, { width: 200 }) }, x.tipo + ' · ' + (TIPO_TXT[x.tipo] || x.tipo)) : h('td', { style: Object.assign({}, tdS, { width: 200 }) }, sel('lc-d-tipo-' + i, x.tipo, (tipos.indexOf(x.tipo) >= 0 || !x.tipo ? [] : [[x.tipo, x.tipo]]).concat(x.tipo ? [] : [['', 'Elige']]).concat(tipos.map((t) => [t, t + ' · ' + (TIPO_TXT[t] || t)])), (v) => upd((n) => { n.datos[i].tipo = v; }), roD, { aria: 'Tipo del dato ' + (i + 1), err: err('lc-d-tipo-' + i) })),
          roD ? null : h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, h('div', { style: { display: 'flex', gap: 6 } },
            btn('Subir', () => movDato(i, -1), { sm: true, aria: 'Subir ' + (x.nombre || 'dato ' + (i + 1)), motivo: i === 0 ? 'Ya es el primero' : '' }),
            btn('Bajar', () => movDato(i, 1), { sm: true, aria: 'Bajar ' + (x.nombre || 'dato ' + (i + 1)), motivo: i === datos.length - 1 ? 'Ya es el último' : '' }),
            btn('Quitar', () => { const usado = controles.some((c) => c.dato === x.id); upd((n) => { n.datos.splice(i, 1); }); setLive('Se quitó el dato «' + (x.nombre || x.id) + '»' + (usado ? '; revisa los controles que lo usaban' : '')); }, { sm: true, aria: 'Quitar ' + (x.nombre || 'dato ' + (i + 1)) }))))))))
        : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Sin datos. ' + (conAnalisis(d.uso) ? 'Este lector solo analiza.' : 'Agrega al menos uno para publicarlo.')),
      roD ? null : h('div', null, btn('Agregar dato', () => { upd((n) => { n.datos = (n.datos || []).concat([{ id: '', nombre: '', tipo: 'texto' }]); }); setTimeout(() => { const el = document.getElementById('lc-d-id-' + datos.length); if (el) el.focus(); }, 30); }, { id: 'lc-d-add' })),
      err('lc-d-add') ? h('span', { style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-add')) : null];
    // --- IA-5a · caras del documento (editables también en los lectores validados; DEC-355)
    const caras = carasDe(d), selS = { height: 30, padding: '0 4px', border: '1.5px solid var(--input-outlined-border, #8a99ab)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-brand)', fontSize: 13, color: 'var(--text-strong)', background: '#FFFFFF', boxSizing: 'border-box', width: '100%', minWidth: 0, cursor: 'pointer' };
    const selT = (id, val, opts, on, o) => { o = o || {}; return h('select', { id, value: val == null ? '' : val, disabled: !!(o.dis || roM), 'aria-label': o.aria, 'aria-invalid': o.err ? 'true' : undefined, 'aria-describedby': o.err ? id + '-e' : undefined, 'data-motivo': o.motivo || undefined, title: o.motivo || undefined, onChange: (e) => { if (!roM && !o.dis) on(e.target.value); }, style: Object.assign({}, selS, o.dis || roM ? { background: 'var(--surface-subtle, #F4F6F8)', color: 'var(--text-muted)', cursor: 'default' } : {}, o.err ? { borderColor: 'var(--color-danger)' } : {}) }, opts.map(([v, l]) => h('option', { key: v, value: v }, l))); };
    const tCaras = sec('lc-s-caras', 'Caras del documento', 'Cómo se leen las fotos de los pasos que usan este lector. El lado de cada foto lo reconoce la lectura por su contenido (DEC-287).',
      h('div', { role: 'radiogroup', 'aria-labelledby': 'lc-s-caras', style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 } }, CARAS.map(([k, t, tx, ej]) => { const on = caras === k;
        return h('label', { key: k, htmlFor: 'lc-caras-' + k, 'data-caras': k, 'data-elegida': on ? '1' : undefined, style: { display: 'flex', gap: 10, alignItems: 'flex-start', padding: '12px 14px', border: (on ? '1.5px solid var(--color-brand-dark, #00507A)' : '1px solid var(--border-default, #C9D2DC)'), borderRadius: 'var(--radius-md)', background: on ? 'var(--color-brand-wash, #E6F4FA)' : '#FFFFFF', cursor: roM ? 'default' : 'pointer', minWidth: 0 } },
          h('input', { id: 'lc-caras-' + k, type: 'radio', name: 'lc-caras', value: k, checked: on, disabled: roM, onChange: () => { if (!roM) upd((n) => { n.caras = k; }); }, style: { width: 18, height: 18, margin: '2px 0 0', flex: 'none', accentColor: 'var(--color-brand-dark, #00507A)' } }),
          h('span', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, t), h('span', { style: { fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)' } }, tx), h('span', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, ej))); })),
      caras === 'varios' && d.uso === 'Datos' ? h('div', { 'data-lc-aviso-varios': '1' }, aviso('warning', 'Varios documentos es para lectores de análisis: no llenan campos uno por uno.')) : null);
    // --- IA-5a · datos y mapa por defecto (DEC-356 y 357)
    const filas = datos.map((x) => filaDe(d, x)), campoOps = (k) => { const L = campos.map((c) => ({ v: c.k, l: c.l + ' · ' + c.k })); if (k && !campos.some((c) => c.k === k)) L.unshift({ v: k, l: k + ' (no está en ningún formulario vigente)' }); return L; };
    const ponFila = (i, patch) => upd((n) => { const dd = n.datos[i], f = Object.assign({}, filaDe(n, dd), patch); if (!f.campo) f.uso = 'controles'; const nueva = { dato: dd.id, campo: f.campo || null, forma: f.forma || formaDe(dd.tipo), uso: f.uso, prioridad: f.uso === 'llena' ? (+f.prioridad || 1) : 1 };
      n.mapa = n.datos.map((x) => (x.id === dd.id ? nueva : (n.mapa || []).find((m) => m && m.dato === x.id))).filter(Boolean); });
    const otrosDe = (campo) => llenadores(efect, campo, d.id).sort((a, b) => (+a.m.prioridad || 1) - (+b.m.prioridad || 1));
    const ponCampo = (i, v) => { const ot = v ? otrosDe(v) : []; ponFila(i, { campo: v || null, uso: v ? 'llena' : 'controles', prioridad: ot.length + 1 }); };
    const ponUso = (i, v) => { const f = filas[i], ot = f.campo ? otrosDe(f.campo) : []; ponFila(i, { uso: v, prioridad: v === 'llena' ? ot.length + 1 : 1 }); };
    // «Manda» en este lector: los demás lectores de ese campo bajan un lugar (su mapa viaja en onGuardar.otros).
    const ponPrio = (i, k) => { const f = filas[i], ot = otrosDe(f.campo), orden = ot.map((x) => x.l.id); orden.splice(k - 1, 0, '__este'); const nv = Object.assign({}, otrosOv);
      orden.forEach((id, j) => { if (id === '__este') return; const L0 = efect.find((x) => x.id === id); nv[id] = (L0.mapa || []).map((m) => (llena(m) && m.campo === f.campo ? Object.assign({}, m, { prioridad: j + 1 }) : m)); });
      setOtrosOv(nv); ponFila(i, { prioridad: k }); setLive((datos[i].nombre || datos[i].id) + ': ' + prioTxt(k, ot.length + 1).toLowerCase()); };
    const thM = Object.assign({}, thS, { whiteSpace: 'normal', padding: '8px' }), tdM = Object.assign({}, tdS, { padding: '6px 8px', fontSize: 13.5, verticalAlign: 'middle' });
    const tablaMapa = filas.length ? h('div', { style: { width: '100%', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } }, h('table', { 'aria-label': 'Datos y mapa por defecto', 'data-lc-mapa': filas.length, style: { borderCollapse: 'collapse', width: '100%', tableLayout: 'fixed' } },
      h('colgroup', null, h('col', { style: { width: 32 } }), h('col', null), h('col', { style: { width: 76 } }), h('col', null), h('col', { style: { width: 142 } }), h('col', { style: { width: 142 } })),
      h('thead', null, h('tr', null, ['#', 'Dato del documento', 'Tipo', 'Campo del formulario', 'Uso', 'Si otro lector lo lee'].map((c) => h('th', { key: c, scope: 'col', style: thM }, c)))),
      h('tbody', null, filas.map((f, i) => { const x = datos[i], ot = llena(f) ? otrosDe(f.campo) : [], N = ot.length + 1, dos = ot.length > 0, eC = err('lc-m-campo-' + i), eP = err('lc-m-prio-' + i);
        return h('tr', { key: i, 'data-mapa-dato': x.id, 'data-dos-lectores': dos ? '1' : undefined, style: { background: dos ? 'var(--warning-050, #FFF8E6)' : undefined } },
          h('td', { style: Object.assign({}, tdM, { color: 'var(--text-muted)' }) }, String(i + 1)),
          h('td', { style: tdM }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 } }, h('span', { style: { fontWeight: 700, color: 'var(--text-strong)' } }, x.nombre || x.id || '(sin nombre)'), x.id ? h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 11.5, color: 'var(--text-muted)', overflowWrap: 'anywhere' } }, x.id) : null)),
          h('td', { style: tdM, 'data-forma': f.forma }, FORMA_TXT[f.forma] || TIPO_TXT[x.tipo] || x.tipo || '—'),
          h('td', { style: tdM }, (() => { const B = window.SiriusCampoBuscador; const ctl = B && !roM ? h(B, { id: 'lc-m-campo-' + i, valor: f.campo || '', opciones: campoOps(f.campo), onElegir: (v) => ponCampo(i, v), placeholder: 'Sin campo', ariaLabel: 'Campo del formulario de ' + (x.nombre || x.id), height: 30, fontSize: 13, invalid: eC ? 'true' : undefined, ariaDescribedby: eC ? 'lc-m-campo-' + i + '-e' : undefined })
              : selT('lc-m-campo-' + i, f.campo || '', [['', 'Sin campo']].concat(campoOps(f.campo).map((o) => [o.v, o.l])), (v) => ponCampo(i, v), { aria: 'Campo del formulario de ' + (x.nombre || x.id), err: eC });
            return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, ctl, eC ? h('span', { id: 'lc-m-campo-' + i + '-e', style: { fontSize: 12.5, color: 'var(--color-danger)' } }, eC) : null); })()),
          h('td', { style: tdM }, selT('lc-m-uso-' + i, f.uso, [['llena', 'Llena el campo'], ['controles', 'Solo controles y visor']], (v) => ponUso(i, v), { aria: 'Uso de ' + (x.nombre || x.id), dis: !f.campo, motivo: !f.campo ? 'Sin campo: el dato solo se usa en los controles y el visor' : '' })),
          h('td', { style: tdM }, !llena(f) ? h('span', { 'aria-label': 'No aplica', style: { color: 'var(--text-muted)' } }, '—') : dos ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, selT('lc-m-prio-' + i, String(f.prioridad), Array.from({ length: N }, (_, k) => [String(k + 1), prioTxt(k + 1, N)]), (v) => ponPrio(i, +v), { aria: 'Prioridad de ' + (x.nombre || x.id) + ' si otro lector lo lee', err: eP }), eP ? h('span', { id: 'lc-m-prio-' + i + '-e', style: { fontSize: 12.5, color: 'var(--color-danger)' } }, eP) : null)
            : h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Solo este lector'))); })))) : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, conAnalisis(d.uso) ? 'Este lector solo analiza: no tiene datos para el mapa.' : 'Sin datos: agrega al menos uno.');
    const notaMapa = filas.length ? h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'Uso: «Llena el campo» precarga el informe; «Solo controles y visor» se lee para comparar (controles) y se ve en el visor, pero no escribe en el informe.') : null;
    const sub = (t) => h('h3', { style: { margin: '4px 0 0', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, t);
    // «Qué entrega» (lector de análisis con «Varios documentos», p. ej. LEC-TEXTO; DEC-303 b)
    const largos = camposVigentes().filter((c) => /texto largo/i.test(c.t)).filter((c, i, a) => a.findIndex((y) => y.k === c.k) === i);
    const tEntrega = sec('lc-s-datos', 'Qué entrega', 'Un lector de análisis no llena campos dato por dato: extrae el texto para que lo analicen los motores (DEC-303 b).',
      h('div', { style: { width: '100%', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } }, h('table', { 'aria-label': 'Qué entrega', 'data-lc-entrega': '1', style: { borderCollapse: 'collapse', width: '100%', tableLayout: 'fixed' } },
        h('thead', null, h('tr', null, ['Salida', 'Dónde queda', 'Quién la usa'].map((c) => h('th', { key: c, scope: 'col', style: thM }, c)))),
        h('tbody', null,
          h('tr', { 'data-salida': 'texto' }, h('td', { style: tdM }, h('strong', null, 'Texto completo'), ' de cada documento, por página'), h('td', { style: tdM }, 'Con la evidencia (visor › Lectura)'), h('td', { style: tdM }, 'Redactor del informe de RG (IA-05) y el calificador')),
          h('tr', { 'data-salida': 'tipoDocumento' }, h('td', { style: tdM }, h('strong', null, 'Tipo de documento'), ' reconocido (predial, factura, permiso, plano, otro)'), h('td', { style: tdM }, 'Etiqueta de la evidencia'), h('td', { style: tdM }, 'Clasificación de evidencias (IA-01)')),
          h('tr', { 'data-salida': 'resumen' }, h('td', { style: tdM }, h('strong', null, 'Resumen'), ' de 3 a 5 líneas'), h('td', { style: tdM }, h('label', { htmlFor: 'lc-resumen-campo', style: { display: 'block', marginBottom: 4, fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)' } }, 'Campo de texto largo (opcional)'),
            selT('lc-resumen-campo', d.resumenCampo || '', [['', 'Ninguno']].concat(largos.map((c) => [c.k, c.l + ' · ' + c.k])).concat(d.resumenCampo && !largos.some((c) => c.k === d.resumenCampo) ? [[d.resumenCampo, d.resumenCampo + ' (no está en ningún formulario vigente)']] : []), (v) => upd((n) => { n.resumenCampo = v || null; }), { aria: 'Campo de texto largo (opcional) para el resumen' })), h('td', { style: tdM }, 'Quien completa el informe'))))));
    const tMapa = conTexto(d) ? tEntrega : sec('lc-s-datos', 'Datos y mapa por defecto', 'A qué campo del formulario va cada dato que lee la IA. Cada formulario lo hereda; un paso solo lo ajusta. Si un formulario no tiene el campo, el dato no se guarda (la revisión al publicar lo avisa). Solo escribe en campos vacíos o en los que llenó la propia lectura.',
      ro ? null : sub('Datos que lee (' + datos.length + ')'), ...(ro ? [] : datosEd), ro ? null : sub('Mapa por defecto'), tablaMapa, notaMapa);
    // --- IA-5a · columna derecha: quién llena estos campos, límites (Qué entrega) y usado en
    const ctlDe = (L, dato) => ((L && L.controles) || []).filter((c) => c && c.dato === dato);
    const quien = filas.map((f, i) => { if (!llena(f)) return null; const x = datos[i], lista = [{ l: d, m: f, yo: true }].concat(otrosDe(f.campo)).sort((a, b) => (+a.m.prioridad || 1) - (+b.m.prioridad || 1) || (a.yo ? -1 : 1));
      const comp = efect.filter((L) => L.estado === 'Vigente' && grupoDe(L) === grupoDe(d) && !lista.some((y) => y.l.id === L.id) && ctlDe(L, x.id).length && (L.datos || []).some((y) => y.id === x.id));
      if (lista.length + comp.length < 2) return null;
      const linea = (it, k) => { const c = ctlDe(it.l, x.id), sev = c.map((y) => y.severidad).sort((a, b) => SEVS.indexOf(a) - SEVS.indexOf(b))[0]; return (k + 1) + ' · ' + (it.l.nombre || it.l.id) + ' · ' + (k === 0 ? 'llena' : 'llena si falta y compara') + (c.length ? (k === 0 ? ' y compara' : '') + ' (' + (c.length === 1 ? 'control «' + c[0].titulo + '»' : c.length + ' controles') + ', ' + sev + ')' : ''); /* DEC-304: el que no manda valida contra el valor del campo */ };
      return h('li', { key: f.campo, 'data-quien': f.campo, style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } },
        h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, labC(f.campo)), lista.map((it, k) => h('span', { key: it.l.id, style: { fontSize: 13, lineHeight: 1.4, color: it.yo ? 'var(--text-strong)' : 'var(--text-body)', fontWeight: it.yo ? 700 : 400 } }, linea(it, k))),
        comp.map((L) => { const c = ctlDe(L, x.id)[0]; return h('span', { key: L.id, style: { fontSize: 13, lineHeight: 1.4, color: 'var(--text-body)' } }, (L.nombre || L.id) + ' · solo compara (control «' + c.titulo + '», ' + c.severidad + ')'); })); }).filter(Boolean);
    const card = (id, titulo, ...kids) => h('section', { 'aria-labelledby': id, style: { display: 'flex', flexDirection: 'column', gap: 10, padding: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } }, h('h2', { id, style: { margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, titulo), ...kids);
    const porForm = []; usos.forEach((u) => { const [f0, ...r] = String(u).split(' › '), f = r.length ? f0 : 'Pasos', paso = r.length ? r.join(' › ') : f0; let g = porForm.find((x) => x.f === f); if (!g) { g = { f, pasos: [] }; porForm.push(g); } g.pasos.push(paso); });
    const acepta = d.acepta || [], acSel = acepta.length === 2 ? 'dos' : acepta[0] || 'foto', segB = (k, t) => h('button', { key: k, type: 'button', 'aria-pressed': acSel === k ? 'true' : 'false', 'data-acepta': k, disabled: roM, onClick: () => { if (!roM) upd((n) => { n.acepta = k === 'dos' ? ['foto', 'pdf'] : [k]; }); }, style: { height: 32, padding: '0 12px', border: 'none', borderLeft: k === 'foto' ? 'none' : '1px solid var(--border-default)', background: acSel === k ? 'var(--color-brand-dark, #00507A)' : '#FFFFFF', color: acSel === k ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: roM ? 'default' : 'pointer' } }, t);
    const PAGS = [1, 2, 3, 5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100];
    const aside = h('aside', { 'aria-label': 'Resumen del lector', style: { width: '100%', display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, alignSelf: 'flex-start', position: 'sticky', top: 12 } },
      conTexto(d) ? card('lc-lim-t', 'Límites', h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('span', { id: 'lc-lim-acepta', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Acepta'), h('div', { role: 'group', 'aria-labelledby': 'lc-lim-acepta', style: { display: 'inline-flex', alignSelf: 'flex-start', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' } }, segB('foto', 'Foto'), segB('pdf', 'PDF'), segB('dos', 'Los dos'))),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('label', { htmlFor: 'lc-max-pag', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Máximo de páginas por documento'), h('div', { style: { maxWidth: 140 } }, selT('lc-max-pag', String(d.maxPaginas || 30), PAGS.concat(PAGS.indexOf(+d.maxPaginas) < 0 && d.maxPaginas ? [+d.maxPaginas] : []).sort((a, b) => a - b).map((x) => [String(x), String(x)]), (v) => upd((n) => { n.maxPaginas = Math.max(1, Math.min(100, +v)); }), { aria: 'Máximo de páginas por documento' })), h('span', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'De 1 a 100.'))) : null,
      quien.length ? card('lc-quien-t', 'Quién llena estos campos', h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'Cuando dos lectores leen el mismo dato, uno llena el campo y el otro solo valida (DEC-304).'), h('ul', { 'data-lc-quien': quien.length, style: { margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 } }, quien)) : null,
      card('lc-s-uso', 'Usado en (' + usos.length + ')', porForm.length ? h('ul', { style: { margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 } }, porForm.map((g) => h('li', { key: g.f, 'data-uso-form': g.f, style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } },
          h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, g.f), h('span', { style: { fontSize: 13, color: 'var(--text-body)' } }, g.pasos.join(' · ')), h('span', { style: { alignSelf: 'flex-start' } }, badge(CARAS_TXT[caras], 'info')))))
        : h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, 'Ningún paso lo usa todavía.'),
        d.estado === 'Borrador' && usos.length ? aviso('warning', 'En Borrador no se lee: ' + listaTxt(usos) + (usos.length === 1 ? ' tiene' : ' tienen') + ' este lector y sigue' + (usos.length === 1 ? '' : 'n') + ' con la regla anterior hasta que esté Vigente.') : null));
    // --- instrucción
    const tIns = sec('lc-s-ins', 'Instrucción para la IA', d.ejecutor === 'OCR' ? 'Este lector usa el OCR del navegador: no lleva instrucción.' : 'Qué es el documento y cómo leer cada dato. Se envía a la función ' + (d.funcion || 'lectura-ia') + ' con la foto.' /* IA-5d: nombra la función del lector */,
      d.ejecutor === 'OCR' ? null : h('div', { style: { maxWidth: 1100 } }, lab('Instrucción', 'lc-ins', area('lc-ins', d.instrucciones || '', (v) => upd((n) => { n.instrucciones = v; }), ro, { rows: 7 }), {})));
    // --- análisis
    const tAna = conAnalisis(d.uso) ? sec('lc-s-ana', 'Análisis', 'Hallazgos sobre el documento. Los de severidad Alta o Media se registran como controles del caso.',
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 1100 } },
        A.nota ? h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, A.nota) : null,
        lab('Instrucción del análisis', 'lc-ana', area('lc-ana', A.instruccion || '', (v) => upd((n) => { n.analisis = Object.assign({}, n.analisis || {}, { instruccion: v }); if (!n.analisis.severidades) n.analisis.severidades = SEVS.slice(); }), ro, { rows: 4 }), {}),
        h('fieldset', { style: { margin: 0, padding: 0, border: 'none' } }, h('legend', { style: { padding: 0, marginBottom: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Severidades de los hallazgos'),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '0 20px' } }, SEVS.map((s) => h(R().Fragment, { key: s }, caja('lc-sev-' + s, (A.severidades || []).indexOf(s) >= 0, s, (on) => upd((n) => { const a = n.analisis || { instruccion: '' }, S0 = new Set(a.severidades || []); if (on) S0.add(s); else S0.delete(s); a.severidades = SEVS.filter((x) => S0.has(x)); n.analisis = a; }), ro)))),
          err('lc-sev-Alta') ? h('span', { style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-sev-Alta')) : null))) : null;
    // --- controles
    const tCtl = sec('lc-s-ctl', 'Controles (' + controles.length + ')', d.controlesHeredados ? 'Este lector usa los controles del motor (heredados).' : '«Vencido»: un dato de fecha ya pasó. «Distinto»: un dato leído no coincide con uno de la solicitud. Se registran como controles del caso.',
      controles.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 1100 } }, controles.map((c, i) => h('fieldset', { key: i, style: { margin: 0, padding: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 12 } },
        h('legend', { style: { padding: '0 6px', fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Control ' + (i + 1)),
        lab('Tipo', 'lc-c-tipo-' + i, sel('lc-c-tipo-' + i, c.tipo, [['vencido', 'Vencido'], ['distinto', 'Distinto']], (v) => upd((n) => { const x = n.controles[i]; x.tipo = v; if (v === 'vencido') { delete x.contra; delete x.comparar; } else { x.contra = x.contra || 'serie'; x.comparar = x.comparar || 'igual'; } }), ro), {}),
        lab('Dato', 'lc-c-dato-' + i, sel('lc-c-dato-' + i, c.dato || '', [['', 'Elige']].concat((c.tipo === 'vencido' ? fechas : datos).filter((x) => x.id).map((x) => [x.id, (x.nombre || x.id) + ' (' + x.id + ')'])).concat(c.dato && !datos.some((x) => x.id === c.dato) ? [[c.dato, c.dato + ' (no existe)']] : []), (v) => upd((n) => { n.controles[i].dato = v; }), ro, { err: err('lc-c-dato-' + i) }), { err: err('lc-c-dato-' + i) }),
        c.tipo === 'distinto' ? lab('Contra (dato de la solicitud)', 'lc-c-contra-' + i, sel('lc-c-contra-' + i, c.contra || '', [['', 'Elige']].concat(CONTRA).concat(c.contra && !CONTRA.some((x) => x[0] === c.contra) ? [[c.contra, c.contra]] : []), (v) => upd((n) => { n.controles[i].contra = v; }), ro, { err: err('lc-c-contra-' + i) }), { err: err('lc-c-contra-' + i) }) : null,
        c.tipo === 'distinto' ? lab('Comparar', 'lc-c-cmp-' + i, sel('lc-c-cmp-' + i, c.comparar || 'igual', COMPARAR, (v) => upd((n) => { n.controles[i].comparar = v; }), ro), {}) : null,
        lab('Severidad', 'lc-c-sev-' + i, sel('lc-c-sev-' + i, c.severidad || 'Media', SEVS.map((s) => [s, s]), (v) => upd((n) => { n.controles[i].severidad = v; }), ro), {}),
        lab('Título', 'lc-c-tit-' + i, inp('lc-c-tit-' + i, c.titulo, (v) => upd((n) => { n.controles[i].titulo = v; }), ro, { err: err('lc-c-tit-' + i) }), { err: err('lc-c-tit-' + i), style: { gridColumn: '1 / -1' } }),
        ro ? null : h('div', { style: { gridColumn: '1 / -1' } }, btn('Quitar control', () => { upd((n) => { n.controles.splice(i, 1); }); setLive('Se quitó el control ' + (i + 1)); }, { sm: true, aria: 'Quitar el control ' + (i + 1) }))))) : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Sin controles propios.'),
      ro ? null : h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, btn('Agregar control «vencido»', () => upd((n) => { n.controles = (n.controles || []).concat([{ dato: (fechas[0] || {}).id || '', tipo: 'vencido', titulo: '', severidad: 'Media' }]); }), { id: 'lc-c-addv', motivo: fechas.length ? '' : 'Necesita un dato de tipo fecha' }), btn('Agregar control «distinto»', () => upd((n) => { n.controles = (n.controles || []).concat([{ dato: (datos[0] || {}).id || '', tipo: 'distinto', contra: 'serie', comparar: 'igual', titulo: '', severidad: 'Media' }]); }), { id: 'lc-c-addd', motivo: datos.length ? '' : 'Agrega primero un dato' })));
    // --- umbrales, prioridad y estado
    const U = d.umbrales || {};
    const tUmb = sec('lc-s-umb', 'Umbrales, prioridad y estado', 'Confianza ≥ «Asignar»: se precarga. Entre «Por confirmar» y «Asignar»: se precarga «por confirmar». Menor: queda solo en el visor.',
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 16, maxWidth: 1100 } },
        lab('Asignar (0 a 100)', 'lc-u-asig', inp('lc-u-asig', U.asignar, (v) => upd((n) => { n.umbrales = Object.assign({}, n.umbrales, { asignar: v.replace(/\D/g, '').slice(0, 3) }); }), ro, { err: err('lc-u-asig'), extra: { inputMode: 'numeric' } }), { err: err('lc-u-asig') }),
        lab('Por confirmar (0 a 100)', 'lc-u-pc', inp('lc-u-pc', U.porConfirmar, (v) => upd((n) => { n.umbrales = Object.assign({}, n.umbrales, { porConfirmar: v.replace(/\D/g, '').slice(0, 3) }); }), ro, { err: err('lc-u-pc'), extra: { inputMode: 'numeric' } }), { err: err('lc-u-pc') }),
        lab('Prioridad', 'lc-prio', sel('lc-prio', String(d.prioridad), ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((x) => [x, x + (x === '1' ? ' · manda' : '')]), (v) => upd((n) => { n.prioridad = +v; }), ro, { err: err('lc-prio'), ayuda: 'Si dos lectores dan otro valor para el mismo campo, manda el de menor número.' }), { err: err('lc-prio'), ayuda: 'Si dos lectores dan otro valor para el mismo campo, manda el de menor número.' }),
        lab('Estado', 'lc-est', sel('lc-est', d.estado, ESTADOS.map((x) => [x, x]), (v) => upd((n) => { n.estado = v; }), ro, { err: err('lc-est') }), { err: err('lc-est') })),
      d.estado === 'Borrador' && usos.length ? aviso('warning', 'En Borrador no se lee: ' + listaTxt(usos) + (usos.length === 1 ? ' tiene' : ' tienen') + ' este lector y sigue' + (usos.length === 1 ? '' : 'n') + ' con la regla anterior hasta que esté Vigente.') : null,
      d.estado === 'Borrador' && !usos.length ? h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Un lector en Borrador no se lee aunque un paso lo tenga.') : null);
    // --- guardar
    const pie = roM ? null : sec('lc-s-pie', nuevo ? 'Crear el lector' : 'Guardar el cambio', nuevo ? 'Se crea en la versión 1 y se publica en la base con el motivo.' : hay ? 'Cambia: ' + listaTxt(ch) + '. Pasa a la versión ' + verN + ' y se publica en la base con el motivo.' : 'Sin cambios todavía.',
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 12, maxWidth: 1100 } },
        lab('Motivo del cambio', 'lc-motivo', inp('lc-motivo', motivo, setMotivo, false, { err: tried && hay && !motivo.trim() ? 'Escribe el motivo del cambio.' : '' }), { req: true, err: tried && hay && !motivo.trim() ? 'Escribe el motivo del cambio.' : '', style: { flex: '1 1 360px' } }),
        btn(nuevo ? 'Crear lector' : 'Guardar', guardar, { id: 'lc-guardar2', primary: true })));
    return h('section', { 'data-screen-label': 'BO-24 Editor de lector', 'aria-labelledby': 'lc-t', style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0, width: '100%', background: '#FFFFFF' } },
      EST ? null : head, roTxt ? aviso('info', roTxt) : null, EST ? null : resumenErr,
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '0 24px', minWidth: 0 } }, /* IA-5a: columna principal + columna derecha de 300 px */
        h('div', { style: { flex: '1 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column' } }, ident, tCaras, tMapa, tIns, tAna, tCtl, tUmb, EST ? null : pie), h('div', { style: { flex: '0 0 280px', maxWidth: '100%', paddingTop: 20, alignSelf: 'stretch' } }, aside)),
      h('p', { role: 'status', 'aria-live': 'polite', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0 } }, live)); }

  window.SiriusLectoresLista = SiriusLectoresLista;
  window.SiriusLectorEditor = SiriusLectorEditor;
  window.SiriusLectores = { datosFijos, CARAS, CARAS_TXT, CARAS_CORTO, carasDe, filaDe, llenadores, camposVigentes, validado, motorLectura, grupo, errores, limpiar, cambios, usosDe, sugerirId, nuevoLector, VALIDADO };
})();
