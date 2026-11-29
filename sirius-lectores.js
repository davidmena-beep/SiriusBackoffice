// SIRIUS · Motores de IA › Lectores (etapa LP-3 · F-19 · DEC-304 y DEC-313).
// Un lector define un documento o foto que SIRIUS lee: sus datos (id, nombre, tipo), el motor al que pertenece (IA-02 Extracción visual,
// IA-03 Lectura de documentos y sus variantes), quién lo lee (OCR del navegador con CNX-10, o IA con la función lectura-ia y CNX-01),
// la instrucción para la IA, el análisis con hallazgos, los controles, los umbrales, la prioridad, el estado y la versión.
// · window.SiriusLectoresLista({ lectores, motores, usos, fuente, puede, onAbrir(id), onNuevo() }): lista agrupada por motor.
// · window.SiriusLectorEditor({ lector, nuevo, inicial, lectores, motores, usos, tipos, puede, onGuardar({ lector, motivo, resumen }), onVolver() }).
// · window.SiriusLectores = { validado, motorLectura, grupo, errores, usosDe, VALIDADO }: reglas que usan las dos piezas y las pruebas.
// Reglas (DEC-313): los documentos nuevos se leen con IA; los lectores de vehículos (OCR validado y el tablero) se muestran en solo lectura.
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
  const validado = (l) => !!l && !!l.tipoLectura && l.tipoLectura !== 'ia'; // los 5 OCR de vehículos y el tablero (lectura-tablero)
  const motorLectura = (l) => l.ejecutor === 'OCR' ? 'OCR del navegador' : 'IA · ' + (l.funcion || 'lectura-ia');
  const base = (cod) => String(cod || '').replace(/-[A-Z]+$/, '');
  const grupo = (cod, motores) => { const b = base(cod), m = (motores || []).find((x) => x.codigo === b); return b + (m ? ' · ' + m.nombre : ''); };
  const conAnalisis = (uso) => /nálisis/.test(uso || '');
  const usosDe = (usos, id) => (usos && usos[id]) || [];
  const listaTxt = (L) => L.length <= 1 ? (L[0] || '') : L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1];
  const RE_ID = /^[A-Z][A-Z0-9-]{2,39}$/, RE_DATO = /^[a-z][a-z0-9_]*$/;
  const sugerirId = (nombre) => { const s = String(nombre || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30); return s ? 'LEC-' + s : ''; };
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
    if (l.estado === 'Dado de baja' && usos.length) add('lc-est', 'No se puede dar de baja: lo usa ' + listaTxt(usos) + '. Quita el lector de ' + (usos.length === 1 ? 'ese paso' : 'esos pasos') + ' en Formularios.');
    return E; }
  // Lector listo para guardar: sin el análisis si el uso no lo incluye, umbrales y prioridad como números.
  function limpiar(l) { const x = clone(l); x.id = String(x.id || '').trim(); x.nombre = String(x.nombre || '').trim(); x.documento = String(x.documento || '').trim();
    x.datos = (x.datos || []).map((d) => ({ id: String(d.id).trim(), tipo: d.tipo, nombre: String(d.nombre).trim() }));
    if (!conAnalisis(x.uso)) delete x.analisis; x.umbrales = { asignar: +x.umbrales.asignar, porConfirmar: +x.umbrales.porConfirmar }; x.prioridad = +x.prioridad;
    if (x.instrucciones != null && !String(x.instrucciones).trim()) delete x.instrucciones; return x; }
  // Partes que cambiaron (para el historial y para subir la versión).
  const PARTES = [['Identidad', ['nombre', 'documento', 'uso', 'motor', 'acepta']], ['datos', ['datos']], ['instrucción para la IA', ['instrucciones']], ['análisis', ['analisis']], ['controles', ['controles']], ['umbrales', ['umbrales']], ['prioridad', ['prioridad']], ['estado', ['estado']]];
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
  const inp = (id, val, on, ro, o) => { o = o || {}; return h('input', Object.assign({ id, value: val == null ? '' : val, readOnly: !!ro, 'aria-invalid': o.err ? 'true' : undefined, 'aria-describedby': desc(id, o), 'aria-label': o.aria, onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, o.style || {}) }, o.extra || {})); };
  const sel = (id, val, opts, on, ro, o) => { o = o || {}; if (ro) { const x = opts.find((op) => op[0] === val); return inp(id, x ? x[1] : (val || '—'), () => {}, true, o); } return h('select', { id, value: val == null ? '' : val, 'aria-disabled': ro ? 'true' : undefined, 'aria-invalid': o.err ? 'true' : undefined, 'aria-describedby': desc(id, o), 'aria-label': o.aria, onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, { cursor: ro ? 'default' : 'pointer' }, o.style || {}) }, opts.map(([v, l]) => h('option', { key: v, value: v }, l))); };
  const area = (id, val, on, ro, o) => { o = o || {}; return h('textarea', { id, value: val == null ? '' : val, readOnly: !!ro, rows: o.rows || 6, 'aria-describedby': desc(id, o), onChange: (e) => { if (!ro) on(e.target.value); }, style: Object.assign({}, inS, ro ? roS : {}, { height: 'auto', padding: '10px 12px', lineHeight: 1.5, resize: 'vertical' }) }); };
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
    const cols = ['Nombre', 'Documento', 'Uso', 'Motor', 'Motor de lectura', 'Datos', 'Estado', 'Versión', 'Usado en'];
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, width: '100%' } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
        h('p', { id: 'lc-cuenta', style: { margin: 0, fontSize: 14, color: 'var(--text-body)' } }, L.length + (L.length === 1 ? ' lector' : ' lectores') + ' · ' + L.filter((l) => l.estado === 'Vigente').length + ' vigentes · ' + L.filter((l) => l.estado === 'Borrador').length + ' en borrador'),
        btn('Nuevo lector', () => p.onNuevo && p.onNuevo(), { id: 'lc-nuevo', primary: true, motivo: puede ? '' : 'Solo el Administrador crea lectores' })),
      p.fuente ? h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, p.fuente) : null,
      h('div', { style: { width: '100%', overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } },
        h('table', { 'aria-label': 'Lectores por motor', style: { borderCollapse: 'collapse', width: '100%', minWidth: 1100 } },
          h('thead', null, h('tr', null, cols.map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))),
          grupos.map((G) => h('tbody', { key: G.g },
            h('tr', null, h('th', { colSpan: cols.length, scope: 'colgroup', id: 'lc-g-' + G.g, style: { padding: '10px 12px', fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', textAlign: 'left', background: 'var(--color-brand-wash, #E6F4FA)', borderTop: '1px solid var(--border-subtle)' } }, G.t + ' · ' + G.L.length + (G.L.length === 1 ? ' lector' : ' lectores'))),
            G.L.map((l) => { const U = usosDe(usos, l.id), val = validado(l);
              return h('tr', { key: l.id, 'data-lector': l.id },
                h('td', { style: Object.assign({}, tdS, { minWidth: 190 }) }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
                  h('button', { type: 'button', onClick: () => p.onAbrir && p.onAbrir(l.id), 'aria-label': (val ? 'Ver ' : 'Editar ') + l.nombre, style: { padding: 0, border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: 'var(--text-link)', textDecoration: 'underline', textUnderlineOffset: 3 } }, l.nombre),
                  h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 12, color: 'var(--text-muted)' } }, l.id), val ? h('span', { style: { fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' } }, 'Validado · solo lectura') : null)),
                h('td', { style: Object.assign({}, tdS, { minWidth: 180 }) }, l.documento || '—'),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, l.uso),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13 } }, l.motor)),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, motorLectura(l)),
                h('td', { style: Object.assign({}, tdS, { textAlign: 'right' }) }, String((l.datos || []).length)),
                h('td', { style: tdS }, badge(l.estado, TONE[l.estado] || 'neutral')),
                h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, 'Versión ' + l.version),
                h('td', { style: Object.assign({}, tdS, { minWidth: 220 }) }, U.length ? h('ul', { style: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 } }, U.map((u) => h('li', { key: u }, u))) : h('span', { style: { color: 'var(--text-muted)' } }, 'Ningún paso'))); })))))); }

  // ---------- Editor ----------
  function SiriusLectorEditor(p) { const lab = (t, id, c, o) => lab0(t, id, c, Object.assign({ ro: roG.current }, o || {})), roG = R().useRef(false); const st = R().useState(() => clone(p.lector || p.inicial || nuevoLector())), d = st[0], setD = st[1], tr = R().useState(false), tried = tr[0], setTried = tr[1];
    const mt = R().useState(''), motivo = mt[0], setMotivo = mt[1], idT = R().useState(!!(p.lector || (p.inicial && p.inicial.id))), idTocado = idT[0], setIdT = idT[1], msg = R().useState(''), live = msg[0], setLive = msg[1];
    const orig = p.lector || null, nuevo = !orig, val = validado(orig || d), ro = val || p.puede === false; roG.current = ro; const usos = usosDe(p.usos, d.id), tipos = (p.tipos && p.tipos.length ? p.tipos : TIPOS0);
    const motores = (p.motores || []).filter((m) => /^IA-0[23](-|$)/.test(m.codigo)), motOpts = motores.map((m) => [m.codigo, m.codigo + ' · ' + m.nombre + (m.variante ? ' (' + m.variante + ')' : '')]);
    if (motOpts.every((x) => x[0] !== d.motor)) motOpts.push([d.motor, d.motor]);
    const upd = (fn) => setD((x) => { const n = clone(x); fn(n); return n; });
    const otros = (p.lectores || []).filter((x) => !orig || x.id !== orig.id), E = errores(d, { nuevo, todos: otros, usos }), err = (k) => tried ? ((E.find((e) => e.k === k) || {}).m || '') : '';
    const ch = orig ? cambios(orig, limpiar(d)) : ['nuevo'], hay = ch.length > 0, verN = orig ? (hay ? String((parseInt(orig.version, 10) || 1) + 1) : orig.version) : '1';
    const guardar = () => { setTried(true); if (ro) return; if (!hay) { setLive('No hay cambios para guardar.'); return; }
      const E2 = E.slice(); if (!motivo.trim()) E2.push({ k: 'lc-motivo', m: 'Escribe el motivo del cambio.' });
      if (E2.length) { setLive(E2.length === 1 ? 'Falta corregir 1 dato antes de guardar.' : 'Faltan corregir ' + E2.length + ' datos antes de guardar.'); setTimeout(() => { const el = document.getElementById('lc-errores'); if (el) el.focus(); }, 30); return; }
      const out = limpiar(d); out.version = verN; if (nuevo) Object.assign(out, { ejecutor: 'IA', funcion: 'lectura-ia', conexion: 'CNX-01', tipoLectura: 'ia', controlesHeredados: false });
      const resumen = nuevo ? 'Creó el lector «' + out.nombre + '» (' + out.id + ') en ' + out.estado + ' con ' + out.datos.length + (out.datos.length === 1 ? ' dato' : ' datos') : 'Editó «' + out.nombre + '»: ' + listaTxt(ch) + ' · versión ' + orig.version + ' → ' + out.version;
      if (p.onGuardar) p.onGuardar({ lector: out, motivo: motivo.trim(), resumen, nuevo }); };
    const E2 = tried ? E.concat(hay && !motivo.trim() && !ro ? [{ k: 'lc-motivo', m: 'Escribe el motivo del cambio.' }] : []) : [];
    const ir = (k) => { const el = document.getElementById(k); if (el) { el.focus(); try { el.scrollIntoView({ block: 'center' }); } catch (e) { /* nada */ } } };
    const roTxt = val ? VALIDADO : 'Solo el Administrador edita los lectores';
    const datos = d.datos || [], controles = d.controles || [], A = d.analisis || { instruccion: '', severidades: SEVS.slice() };
    const movDato = (i, k) => upd((n) => { const j = i + k; if (j < 0 || j >= n.datos.length) return; const t = n.datos[i]; n.datos[i] = n.datos[j]; n.datos[j] = t; setLive('Dato «' + (t.nombre || t.id) + '» movido al lugar ' + (j + 1) + ' de ' + n.datos.length); });
    const fechas = datos.filter((x) => x.tipo === 'fecha');
    // --- encabezado
    const head = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px', minWidth: 0 } },
        btn('← Lectores', () => p.onVolver && p.onVolver(), { id: 'lc-volver', aria: 'Volver a Lectores', style: { border: 'none', background: 'none' } }),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
          h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 12px' } }, h('h1', { id: 'lc-t', tabIndex: -1, style: { margin: 0, fontWeight: 300, fontSize: 32, lineHeight: 1.1, color: 'var(--text-strong)' } }, nuevo ? (d.nombre ? d.nombre : 'Nuevo lector') : orig.nombre), badge(d.estado, TONE[d.estado] || 'neutral')),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 16px', fontSize: 14, color: 'var(--text-muted)' } }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13 } }, d.id || 'Sin identificador'), h('span', null, 'Versión ' + (orig ? orig.version : '1') + (orig && hay && !ro ? ' · pasa a la ' + verN + ' al guardar' : '')), h('span', null, motorLectura(d) + (d.conexion ? ' · ' + d.conexion : ''))))),
      ro ? null : h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, btn('Descartar cambios', () => { setD(clone(orig || p.inicial || nuevoLector())); setTried(false); setMotivo(''); setLive('Se descartaron los cambios.'); }, { id: 'lc-descartar', motivo: hay && !nuevo ? '' : nuevo ? '' : 'No hay cambios' }), btn(nuevo ? 'Crear lector' : 'Guardar', guardar, { id: 'lc-guardar', primary: true })));
    const resumenErr = E2.length ? h('div', { id: 'lc-errores', tabIndex: -1, role: 'alert', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 16px', border: '1.5px solid var(--color-danger)', borderRadius: 'var(--radius-md)', background: 'var(--color-danger-bg, #FDECEC)' } },
      h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, E2.length === 1 ? 'Corrige 1 dato para guardar' : 'Corrige ' + E2.length + ' datos para guardar'),
      h('ul', { style: { margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 } }, E2.map((e, i) => h('li', { key: i }, h('a', { href: '#' + e.k, onClick: (ev) => { ev.preventDefault(); ir(e.k); }, style: { fontSize: 14, color: 'var(--text-link)', textDecoration: 'underline' } }, e.m))))) : null;
    // --- identidad
    const ident = sec('lc-s-id', 'Identidad', 'Qué documento o foto lee, para qué y con qué motor.',
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16, maxWidth: 1100 } },
        lab('Identificador', 'lc-id', inp('lc-id', d.id, (v) => { setIdT(true); upd((n) => { n.id = v.toUpperCase().replace(/\s+/g, '-'); }); }, ro || !nuevo, { err: err('lc-id'), ayuda: nuevo ? 'Único. Se propone a partir del nombre.' : 'No cambia después de crearlo.' }), { req: nuevo, err: err('lc-id'), ayuda: nuevo ? 'Único. Se propone a partir del nombre.' : 'No cambia después de crearlo.' }),
        lab('Nombre', 'lc-nom', inp('lc-nom', d.nombre, (v) => upd((n) => { n.nombre = v; if (nuevo && !idTocado) n.id = sugerirId(v); }), ro, { err: err('lc-nom') }), { req: true, err: err('lc-nom') }),
        lab('Documento esperado', 'lc-doc', inp('lc-doc', d.documento, (v) => upd((n) => { n.documento = v; }), ro, { err: err('lc-doc'), ayuda: 'Lo que la persona fotografía o sube; la IA lo usa para saber qué lee.' }), { req: d.ejecutor !== 'OCR', err: err('lc-doc'), ayuda: 'Lo que la persona fotografía o sube; la IA lo usa para saber qué lee.', style: { gridColumn: '1 / -1' } }),
        lab('Uso', 'lc-uso', sel('lc-uso', d.uso, USOS.map((u) => [u, u]), (v) => upd((n) => { n.uso = v; if (conAnalisis(v) && !n.analisis) n.analisis = { instruccion: '', severidades: SEVS.slice() }; }), ro), {}),
        lab('Motor al que pertenece', 'lc-motor', sel('lc-motor', d.motor, motOpts, (v) => upd((n) => { n.motor = v; }), ro), {}),
        h('fieldset', { style: { margin: 0, padding: 0, border: 'none', display: 'flex', flexDirection: 'column', gap: 6 } }, h('legend', { style: { padding: 0, marginBottom: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Acepta', ro ? null : h('span', { 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, ' *')),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '0 20px' } }, [['foto', 'Foto'], ['pdf', 'PDF']].map(([k, l]) => h(R().Fragment, { key: k }, caja('lc-acepta-' + k, (d.acepta || []).indexOf(k) >= 0, l, (on) => upd((n) => { const s = new Set(n.acepta || []); if (on) s.add(k); else s.delete(k); n.acepta = ['foto', 'pdf'].filter((x) => s.has(x)); }), ro)))),
          err('lc-acepta-foto') ? h('span', { style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-acepta-foto')) : null),
        lab('Quién lo lee', 'lc-ejec', inp('lc-ejec', d.ejecutor === 'OCR' ? 'OCR del navegador (' + (d.conexion || 'CNX-10') + ')' : 'IA · función ' + (d.funcion || 'lectura-ia') + ' (' + (d.conexion || 'CNX-01') + ')', () => {}, true, { ayuda: d.ejecutor === 'OCR' ? 'OCR validado de vehículos; no se cambia aquí.' : 'Un lector nuevo siempre es de IA (DEC-313).' }), { ayuda: d.ejecutor === 'OCR' ? 'OCR validado de vehículos; no se cambia aquí.' : 'Un lector nuevo siempre es de IA (DEC-313).' })));
    // --- datos
    const tDatos = sec('lc-s-datos', 'Datos (' + datos.length + ')', 'Lo que devuelve la lectura. Cada paso elige a qué campo va cada dato (Formularios › Pasos de foto › Lectura).',
      datos.length ? h('div', { style: { width: '100%', maxWidth: 1100, overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } }, h('table', { 'aria-label': 'Datos del lector', style: { borderCollapse: 'collapse', width: '100%', minWidth: 720 } },
        h('thead', null, h('tr', null, ['N.°', 'Id', 'Nombre legible', 'Tipo', ro ? null : 'Acciones'].filter(Boolean).map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))),
        h('tbody', null, datos.map((x, i) => h('tr', { key: i, 'data-dato': x.id },
          h('td', { style: Object.assign({}, tdS, { width: 56 }) }, String(i + 1)),
          ro ? h('td', { style: Object.assign({}, tdS, { width: 220 }) }, h('code', { style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 13, color: 'var(--text-strong)' } }, x.id)) : h('td', { style: Object.assign({}, tdS, { width: 220 }) }, inp('lc-d-id-' + i, x.id, (v) => upd((n) => { n.datos[i].id = v.toLowerCase(); }), ro, { aria: 'Id del dato ' + (i + 1), err: err('lc-d-id-' + i), style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } }), err('lc-d-id-' + i) ? h('span', { id: 'lc-d-id-' + i + '-e', style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-id-' + i)) : null),
          ro ? h('td', { style: tdS }, x.nombre) : h('td', { style: tdS }, inp('lc-d-nom-' + i, x.nombre, (v) => upd((n) => { n.datos[i].nombre = v; }), ro, { aria: 'Nombre del dato ' + (i + 1), err: err('lc-d-nom-' + i) }), err('lc-d-nom-' + i) ? h('span', { id: 'lc-d-nom-' + i + '-e', style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-nom-' + i)) : null),
          ro ? h('td', { style: Object.assign({}, tdS, { width: 200 }) }, x.tipo + ' · ' + (TIPO_TXT[x.tipo] || x.tipo)) : h('td', { style: Object.assign({}, tdS, { width: 200 }) }, sel('lc-d-tipo-' + i, x.tipo, (tipos.indexOf(x.tipo) >= 0 || !x.tipo ? [] : [[x.tipo, x.tipo]]).concat(x.tipo ? [] : [['', 'Elige']]).concat(tipos.map((t) => [t, t + ' · ' + (TIPO_TXT[t] || t)])), (v) => upd((n) => { n.datos[i].tipo = v; }), ro, { aria: 'Tipo del dato ' + (i + 1), err: err('lc-d-tipo-' + i) })),
          ro ? null : h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, h('div', { style: { display: 'flex', gap: 6 } },
            btn('Subir', () => movDato(i, -1), { sm: true, aria: 'Subir ' + (x.nombre || 'dato ' + (i + 1)), motivo: i === 0 ? 'Ya es el primero' : '' }),
            btn('Bajar', () => movDato(i, 1), { sm: true, aria: 'Bajar ' + (x.nombre || 'dato ' + (i + 1)), motivo: i === datos.length - 1 ? 'Ya es el último' : '' }),
            btn('Quitar', () => { const usado = controles.some((c) => c.dato === x.id); upd((n) => { n.datos.splice(i, 1); }); setLive('Se quitó el dato «' + (x.nombre || x.id) + '»' + (usado ? '; revisa los controles que lo usaban' : '')); }, { sm: true, aria: 'Quitar ' + (x.nombre || 'dato ' + (i + 1)) }))))))))
        : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Sin datos. ' + (conAnalisis(d.uso) ? 'Este lector solo analiza.' : 'Agrega al menos uno para publicarlo.')),
      ro ? null : h('div', null, btn('Agregar dato', () => { upd((n) => { n.datos = (n.datos || []).concat([{ id: '', nombre: '', tipo: 'texto' }]); }); setTimeout(() => { const el = document.getElementById('lc-d-id-' + datos.length); if (el) el.focus(); }, 30); }, { id: 'lc-d-add' })),
      err('lc-d-add') ? h('span', { style: { fontSize: 13, color: 'var(--color-danger)' } }, err('lc-d-add')) : null);
    // --- instrucción
    const tIns = sec('lc-s-ins', 'Instrucción para la IA', d.ejecutor === 'OCR' ? 'Este lector usa el OCR del navegador: no lleva instrucción.' : 'Qué es el documento y cómo leer cada dato. Se envía a la función ' + (d.funcion || 'lectura-ia') + ' con la foto.',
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
    // --- usado en
    const tUso = sec('lc-s-uso', 'Usado en (' + usos.length + ')', 'Los pasos de foto o documento que eligen este lector en Formularios.',
      usos.length ? h('ul', { style: { margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, color: 'var(--text-body)' } }, usos.map((u) => h('li', { key: u }, u))) : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Ningún paso lo usa todavía.'));
    // --- guardar
    const pie = ro ? null : sec('lc-s-pie', nuevo ? 'Crear el lector' : 'Guardar el cambio', nuevo ? 'Se crea en la versión 1 y se publica en la base con el motivo.' : hay ? 'Cambia: ' + listaTxt(ch) + '. Pasa a la versión ' + verN + ' y se publica en la base con el motivo.' : 'Sin cambios todavía.',
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 12, maxWidth: 1100 } },
        lab('Motivo del cambio', 'lc-motivo', inp('lc-motivo', motivo, setMotivo, false, { err: tried && hay && !motivo.trim() ? 'Escribe el motivo del cambio.' : '' }), { req: true, err: tried && hay && !motivo.trim() ? 'Escribe el motivo del cambio.' : '', style: { flex: '1 1 360px' } }),
        btn(nuevo ? 'Crear lector' : 'Guardar', guardar, { id: 'lc-guardar2', primary: true })));
    return h('section', { 'data-screen-label': 'BO-24 Editor de lector', 'aria-labelledby': 'lc-t', style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0, width: '100%', background: '#FFFFFF' } },
      head, ro ? aviso('info', roTxt) : null, resumenErr, ident, tDatos, tIns, tAna, tCtl, tUmb, tUso, pie,
      h('p', { role: 'status', 'aria-live': 'polite', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0 } }, live)); }

  window.SiriusLectoresLista = SiriusLectoresLista;
  window.SiriusLectorEditor = SiriusLectorEditor;
  window.SiriusLectores = { validado, motorLectura, grupo, errores, limpiar, cambios, usosDe, sugerirId, nuevoLector, VALIDADO };
})();
