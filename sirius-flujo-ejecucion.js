// SIRIUS · El motor de flujo de la base en el back-office (v1.0 · etapa RG-16a · SQL 250 · 21/12/2026).
// La base ejecuta las transiciones de SIRIUS_FLUJO_MOTOR con su tabla «ejecucion» (datos-flujo-motor.js v1.4):
// · rpc('caso_acciones', { p_caso }) → { ok, caso, estado, flujo, version, rol, responsableId, rolResponsable, slaVence, acciones: [{ id, boton, a,
//   requisitos: { motivo, campos }, condiciones, efectos, modo ('motor' | 'delega' | 'pantalla'), pantalla, regla }] }: los botones del caso para el rol.
// · rpc('caso_transicion', { p_caso, p_transicion, p_motivo, p_datos: { campos, motivoCatalogo } }) → { ok, modo, estado, responsableId, rolResponsable, slaVence }
//   o { ok: false, mensaje } o { ok: false, pantalla, mensaje }. Valida estado, flujo, rol, motivo (mínimo ejecucion.minimoMotivo), campos y reglas.
// · rpc('flujo_auditar') → [{ caso, estado, problema }] (Administrador, Coordinador de inspecciones o Ejecutivo de inspecciones).
// Con la conexión real usa SIRIUS_CONEXION.rpc; en las escenas rg16a, la base simulada W.SIRIUS_CX_FLUJO (datos-cx-rg16a.js). Sin ninguna de las dos,
// activo() es false y el back-office sigue con sus botones de siempre.
// Piezas: API (acciones, transicion, auditar), textos («Cómo se ejecuta», regla, responsable), principal(), sla() (Badge con casos.sla_vence y las reglas de
// SIRIUS_FLUJO), Dialogo (motivo, catálogo, campos a señalar, «Antes de continuar» y «Qué pasará») y Auditoria (agrupada por problema, con «Abrir caso»).
// Nada quemado: modos, pantallas, acciones delegadas, mínimo del motivo, regla de plazo, botón principal y roles de la auditoría salen de SIRIUS_FLUJO_MOTOR.ejecucion.
(function () {
  'use strict';
  const W = window; if (W.SiriusFlujoEjec) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const sd = (x) => String(x == null ? '' : x), z = (n) => String(n).padStart(2, '0');
  const C = { strong: 'var(--text-strong)', body: 'var(--text-body)', muted: 'var(--text-muted)', borde: 'var(--border-subtle)', danger: 'var(--color-danger, #b42318)', link: 'var(--text-link, #0B5CAD)' };
  const inp = { width: '100%', minWidth: 0, height: 38, padding: '0 10px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: C.strong };
  const llano = (s) => sd(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // ---------- Conexión ----------
  const CX = () => { const X = W.SIRIUS_CONEXION; if (X && X.activo === true && !X.simulada && typeof X.rpc === 'function') return X; const S = W.SIRIUS_CX_FLUJO; return S && typeof S.rpc === 'function' ? S : null; };
  const datos = (r) => r && typeof r === 'object' && !Array.isArray(r) && ('data' in r || 'error' in r) ? (r.error ? { ok: false, mensaje: sd(r.error.message || r.error) } : r.data) : r;
  const llamar = (n, p) => { const cx = CX(); if (!cx) return Promise.resolve({ ok: false, mensaje: 'Sin conexión con la base' });
    return Promise.resolve().then(() => cx.rpc(n, p)).then(datos, (e) => ({ ok: false, mensaje: sd((e && e.message) || e) })); };
  const FE = { __v: 1 };
  FE.activo = () => !!CX();
  FE.simulada = () => { const cx = CX(); return !!cx && cx === W.SIRIUS_CX_FLUJO; };
  FE.acciones = (caso) => llamar('caso_acciones', { p_caso: String(caso) });
  FE.transicion = (caso, t, motivo, d) => llamar('caso_transicion', { p_caso: String(caso), p_transicion: String(t), p_motivo: sd(motivo), p_datos: d || {} });
  FE.auditar = () => llamar('flujo_auditar', {});

  // ---------- Configuración (SIRIUS_FLUJO_MOTOR.ejecucion) ----------
  const motorBase = () => { const cx = CX(), X = W.SIRIUS_CONEXION || {}; return (cx && cx.configuracion && cx.configuracion.SIRIUS_FLUJO_MOTOR) || ((X.configuracion || {}).SIRIUS_FLUJO_MOTOR) || null; };
  FE.config = () => { const b = motorBase(); return (b && b.ejecucion) || (W.SIRIUS_FLUJO_MOTOR || {}).ejecucion || { transiciones: {}, porDefecto: { modo: 'motor' }, minimoMotivo: 10 }; };
  // Versión del motor que ejecuta la base: la de la base simulada, la anotada al publicar (SiriusPublicar) o la de la configuración de la conexión.
  FE.versionMotor = () => { const cx = CX(), b = motorBase(), SP = W.SiriusPublicar, u = SP && SP.ultima ? SP.ultima('SIRIUS_FLUJO_MOTOR') : null;
    const L = [cx && cx.versionMotor, u && u.version, b && b.__version, b && Number.isInteger(b.version) ? b.version : null].map(Number).filter((n) => isFinite(n) && n > 0); return L.length ? Math.max.apply(null, L) : null; };
  FE.publicadaMotor = () => { const cx = CX(); return cx && cx.publicadaMotor ? cx.publicadaMotor : null; };
  FE.minimo = () => { const n = Number(FE.config().minimoMotivo); return isFinite(n) && n > 0 ? n : 10; };
  const lista = (k) => FE.config()[k] || [];
  FE.modos = () => lista('modos');
  FE.pantallas = () => lista('pantallas');
  FE.accionesDelegables = () => lista('acciones');
  FE.nombre = (k, id) => { const x = lista(k).find((y) => y && y.id === id); return x ? x.nombre : sd(id); };
  // Cómo se ejecuta una transición: lo editado en el borrador (t.ejecucion), la tabla de la base o el valor por defecto (sin botón: «sistema»).
  FE.ejecDe = (t) => { if (!t) return { modo: 'sistema' }; if (t.ejecucion && t.ejecucion.modo) return t.ejecucion; const c = FE.config(), x = (c.transiciones || {})[t.id]; if (x && x.modo) return x; return t.boton ? (c.porDefecto || { modo: 'motor' }) : { modo: 'sistema' }; };
  FE.reglaTxt = (r) => r && r.tipo === 'diasDesde' && r.dias ? 'Hasta ' + r.dias + (Number(r.dias) === 1 ? ' día' : ' días') + ' después de «' + sd(r.estado) + '»' : '';
  FE.modoTxt = (e) => { e = e || {}; if (e.modo === 'delega') return 'Delega en «' + FE.nombre('acciones', e.accion) + '»'; if (e.modo === 'pantalla') return 'Pantalla «' + FE.nombre('pantallas', e.pantalla) + '»'; if (e.modo === 'sistema') return 'Sistema'; return 'Motor'; };
  FE.ejecTxt = (e) => [FE.modoTxt(e), FE.reglaTxt((e || {}).regla)].filter(Boolean).join(' · ');
  FE.esApp = (a) => !!a && a.modo === 'pantalla' && a.pantalla === 'app';
  FE.appTxt = () => { const p = FE.pantallas().find((x) => x.id === 'app'); return (p && p.nota) || 'Lo hace el inspector en la app'; };
  // Botón principal: la primera acción que avanza el flujo (tipoDe(nombre) → tipo del estado destino en la versión del caso).
  FE.avanza = (a, tipoDe) => { const P = ((FE.config().principal || {}).noAvanzan) || {}, tp = tipoDe ? tipoDe(a.a) : '';
    if ((P.tiposDestino || []).indexOf(tp) >= 0) return false; if ((P.destinos || []).indexOf(a.a) >= 0) return false; if (P.conMotivo && a.requisitos && a.requisitos.motivo) return false; return true; };
  FE.principal = (L, tipoDe) => (L || []).findIndex((a) => FE.avanza(a, tipoDe));
  FE.pideCatalogo = (a) => { const m = a && a.requisitos ? a.requisitos.motivo : null; return !!m && (typeof m === 'object' ? !!m.catalogo : /cat[aá]logo/i.test(sd(m))); };
  FE.motivosCatalogo = () => { const k = (FE.config().catalogoMotivos || {}).clave || 'motivosCancelacion', L = (((W.SIRIUS_EJEMPLO || {}).catalogos || {})[k] || []); return L.map((x) => typeof x === 'string' ? x : (x && (x.nombre || x.n)) || '').filter(Boolean); };

  // ---------- Responsable y SLA ----------
  FE.respTxt = (nombre, rol) => 'Responsable: ' + (sd(nombre) || 'Sin responsable') + (rol ? ' · ' + rol : '');
  // Fechas de la base: con zona (timestamptz) se pasan a la hora de Ecuador (UTC−5), como el resto del back-office.
  const local = (t) => { const s = sd(t).trim(); if (/(Z|[+-]\d{2}:?\d{2})$/i.test(s)) { const ms = Date.parse(s.replace(' ', 'T')); if (!isNaN(ms)) return new Date(ms - 5 * 3600e3).toISOString().slice(0, 16); } return s.replace(' ', 'T').slice(0, 16); };
  const fecha = (t) => { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(local(t)); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  FE.fh = (t) => { const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(local(t)); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) + (m[4] ? ' · ' + m[4] + ':' + m[5] : '') : sd(t); };
  // Badge del SLA con casos.sla_vence: undefined si el caso no trae el dato (se usa el cálculo de siempre); null si no tiene plazo (cerrado).
  FE.sla = (c) => { if (!c || !Object.prototype.hasOwnProperty.call(c, 'sla_vence')) return undefined; const F = W.SIRIUS_FLUJO, v = c.sla_vence ? fecha(c.sla_vence) : null; if (!v || !F || !F.minutosHabiles || !F.formato) return null;
    const now = F.ahora(), suc = c.sucursal, m = v >= now ? F.minutosHabiles(now, v, suc) : Math.min(-1, -F.minutosHabiles(v, now, suc)) /* vencido fuera del horario hábil: igual está vencido */, r = Object.assign({ horas: m / 60, vence: v, base: true }, F.formato(m / 60, v));
    const d = (c.datos || {}).estadoDesde; if (d) { r.desde = d; r.titulo = r.titulo + ' · En este estado desde ' + FE.fh(d); } return r; };

  // ---------- Campos del informe (para «campos a señalar») ----------
  // Acepta secciones con campos ({ secs: [{ label|title|titulo, fields: [{ key, label }] }] }) o campos sueltos; devuelve [{ clave, etiqueta, grupo }].
  FE.camposDe = (fuente) => { const out = [], vis = {}; const add = (k, l, g) => { k = sd(k); if (!k || vis[k]) return; vis[k] = true; out.push({ clave: k, etiqueta: sd(l) || k, grupo: sd(g) }); };
    const secs = fuente && (fuente.secs || fuente.secciones); if (Array.isArray(secs)) secs.forEach((s) => (s && (s.fields || s.campos) || []).forEach((f) => f && add(f.key || f.clave, f.label || f.etiqueta, s.label || s.title || s.titulo || s.nombre)));
    const fl = fuente && (fuente.fields || fuente.campos); if (Array.isArray(fl)) fl.forEach((f) => f && add(f.key || f.clave, f.label || f.etiqueta, f.grupo || f.seccion || ''));
    return out; };

  // ---------- Diálogo de la transición ----------
  const Btn = (variant, txt, onClick, extra) => { const B = NS().Button; return B ? h(B, Object.assign({ variant, size: 'md', onClick }, extra || {}), txt) : h('button', Object.assign({ type: 'button', onClick }, extra || {}), txt); };
  const alerta = (tone, title, cuerpo, extra) => { const A = NS().Alert; return h('div', Object.assign({}, extra || {}), A ? h(A, { tone, size: 'sm', title }, cuerpo) : h('div', { role: /danger|warning/.test(tone) ? 'alert' : 'status' }, title ? h('strong', null, title + ' ') : null, cuerpo)); };
  const lbl = (id, t, req) => h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: C.strong } }, t, req ? h('span', { 'aria-hidden': 'true', style: { color: C.danger } }, ' *') : null);
  function Dialogo(p) {
    const a = p.accion || {}, rq = a.requisitos || {}, min = p.minimo || FE.minimo(), conCat = FE.pideCatalogo(a), motivos = p.motivos || FE.motivosCatalogo(), campos = p.campos || [];
    const u = (v) => R().useState(v); const [mot, setMot] = u(p.motivo || ''), [cat, setCat] = u(p.catalogo || ''), [sel, setSel] = u(p.sel || []), [q, setQ] = u(''), [env, setEnv] = u(false), [err, setErr] = u('');
    const vivo = R().useRef(true); R().useEffect(() => () => { vivo.current = false; }, []);
    const enviar = () => { if (env) return; setEnv(true); setErr(''); const d = {}; if (rq.campos) d.campos = sel.slice(); if (conCat) d.motivoCatalogo = cat;
      Promise.resolve(p.onConfirmar(mot.trim(), d)).then((r) => { if (!vivo.current) return; setEnv(false); if (!r || r.ok === false) { setErr(sd((r && r.mensaje) || 'La base no respondió.')); setTimeout(() => { const el = document.getElementById('fe-dlg-err'); if (el) el.focus(); }, 40); } }, (e) => { if (!vivo.current) return; setEnv(false); setErr(sd((e && e.message) || e)); }); };
    const ql = llano(q), vis = campos.filter((f) => !ql || llano(f.etiqueta + ' ' + f.grupo + ' ' + f.clave).indexOf(ql) >= 0), grupos = [];
    vis.forEach((f) => { let g = grupos.find((x) => x.g === f.grupo); if (!g) grupos.push(g = { g: f.grupo, L: [] }); g.L.push(f); });
    const tog = (k) => { setSel(sel.indexOf(k) >= 0 ? sel.filter((x) => x !== k) : sel.concat([k])); setErr(''); }, etq = (k) => (campos.find((f) => f.clave === k) || {}).etiqueta || k;
    const efectos = (a.efectos || []).map((e) => typeof e === 'string' ? e : (e && (e.texto ? (e.tipo && e.tipo !== 'Otro' ? e.tipo + ': ' : '') + e.texto : '')) || '').filter(Boolean);
    const antes = [sd(a.condiciones), FE.reglaTxt(a.regla)].filter(Boolean);
    const Mo = W.SiriusModal; if (!Mo) return null;
    const cuerpo = h('div', { 'data-fe-dialogo': a.id || '', style: { display: 'flex', flexDirection: 'column', gap: 14 } },
      h('p', { style: { margin: 0, fontSize: 13, color: C.muted } }, [a.id, p.flujo ? 'Flujo ' + p.flujo + (p.version ? ' v' + p.version : '') : '', a.modo === 'delega' ? FE.modoTxt(a) : ''].filter(Boolean).join(' · ')),
      antes.length ? alerta('info', 'Antes de continuar:', h('span', { 'data-fe-antes': '1', style: { fontSize: 13 } }, antes.join(' · '))) : null,
      conCat ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, lbl('fe-dlg-cat', 'Motivo del catálogo', true),
        h('select', { id: 'fe-dlg-cat', value: cat, onChange: (e) => { setCat(e.target.value); setErr(''); }, style: inp }, h('option', { value: '' }, 'Elige el motivo'), motivos.map((m) => h('option', { key: m, value: m }, m))),
        h('span', { style: { fontSize: 12, color: C.muted } }, 'Catálogos › ' + ((FE.config().catalogoMotivos || {}).nombre || 'Motivos de cancelación'))) : null,
      rq.motivo ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, lbl('fe-dlg-motivo', conCat ? 'Detalle del motivo' : 'Motivo', true),
        h('textarea', { id: 'fe-dlg-motivo', rows: 3, value: mot, onChange: (e) => { setMot(e.target.value); setErr(''); }, 'aria-describedby': 'fe-dlg-motivo-h', placeholder: p.placeholder || 'Ej. Faltan fotos del tablero eléctrico', style: Object.assign({}, inp, { height: 'auto', padding: '8px 10px', lineHeight: 1.45 }) }),
        h('span', { id: 'fe-dlg-motivo-h', style: { display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12, color: C.muted } }, h('span', null, 'Mínimo ' + min + ' caracteres · queda en el historial del caso' + (typeof rq.motivo === 'string' && !conCat ? ' · ' + rq.motivo : '')), h('span', { 'aria-hidden': 'true', style: { whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' } }, mot.trim().length + (mot.trim().length === 1 ? ' carácter' : ' caracteres')))) : null,
      rq.campos ? h('fieldset', { 'data-fe-campos': '1', style: { border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
        h('legend', { style: { padding: 0, marginBottom: 4, fontSize: 13, fontWeight: 700, color: C.strong } }, (typeof rq.campos === 'string' ? rq.campos : 'Campos señalados') + ' del informe', h('span', { 'aria-hidden': 'true', style: { color: C.danger } }, ' *')),
        h('input', { id: 'fe-dlg-buscar', type: 'search', value: q, onChange: (e) => setQ(e.target.value), placeholder: 'Buscar campo o sección', 'aria-label': 'Buscar campo del informe', style: inp }),
        h('div', { role: 'group', 'aria-label': 'Campos del informe', tabIndex: -1, style: { maxHeight: 220, overflowY: 'auto', border: '1px solid ' + C.borde, borderRadius: 'var(--radius-sm)', padding: '4px 0' } },
          grupos.length ? grupos.map((g) => h('div', { key: g.g || '-', role: 'group', 'aria-label': g.g || 'Campos' }, g.g ? h('p', { style: { margin: '6px 10px 2px', fontSize: 11.5, fontWeight: 800, letterSpacing: '.04em', textTransform: 'uppercase', color: C.muted } }, g.g) : null,
            g.L.map((f) => { const id = 'fe-dlg-c-' + f.clave.replace(/[^\w-]/g, '_'); return h('label', { key: f.clave, htmlFor: id, style: { display: 'flex', alignItems: 'flex-start', gap: 8, padding: '5px 10px', fontSize: 14, color: C.strong, cursor: 'pointer' } },
              h('input', { id, type: 'checkbox', checked: sel.indexOf(f.clave) >= 0, onChange: () => tog(f.clave), 'data-fe-campo': f.clave, style: { marginTop: 3, flex: 'none' } }), h('span', { style: { minWidth: 0, overflowWrap: 'anywhere' } }, f.etiqueta)); })))
            : h('p', { role: 'status', style: { margin: '8px 10px', fontSize: 13, color: C.muted } }, campos.length ? 'Ningún campo coincide con la búsqueda.' : 'El informe no tiene campos para señalar.')),
        h('div', { 'aria-live': 'polite', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 12.5, color: C.muted } }, sel.length ? (sel.length === 1 ? '1 campo señalado:' : sel.length + ' campos señalados:') : 'Ningún campo señalado.',
          sel.map((k) => h('button', { key: k, type: 'button', onClick: () => tog(k), 'aria-label': 'Quitar ' + etq(k), style: { display: 'inline-flex', alignItems: 'center', gap: 4, minHeight: 26, padding: '0 8px', border: '1px solid ' + C.borde, borderRadius: 999, background: '#eef5fd', fontFamily: 'var(--font-brand)', fontSize: 12.5, fontWeight: 700, color: C.strong, cursor: 'pointer' } }, etq(k), h('span', { 'aria-hidden': 'true' }, '×'))))) : null,
      efectos.length ? h('div', { 'data-fe-efectos': '1', style: { padding: '10px 12px', borderRadius: 10, background: '#F3F7FB', fontSize: 13, color: C.body } }, h('strong', { style: { display: 'block', marginBottom: 4, color: C.strong } }, 'Qué pasará:'), h('ul', { style: { margin: 0, paddingLeft: 18 } }, efectos.map((x, i) => h('li', { key: i }, x)))) : null,
      err ? alerta('danger', 'La base respondió:', h('span', { id: 'fe-dlg-err', tabIndex: -1, 'data-fe-error': '1', style: { fontSize: 13 } }, err), { style: { outline: 'none' } }) : null);
    return h(Mo, { open: true, size: 'md', align: 'left', onClose: p.onCerrar, title: (a.boton || 'Transición') + ' · caso ' + p.caso, description: 'El caso pasa de «' + sd(p.estado) + '» a «' + sd(a.a) + '».',
      footer: h(R().Fragment, null, Btn('ghost', 'Cancelar', p.onCerrar, { id: 'fe-dlg-cancelar' }), Btn('primary', env ? 'Enviando…' : 'Confirmar', enviar, Object.assign({ id: 'fe-dlg-ok' }, env ? { unavailableReason: 'Esperando la respuesta de la base' } : {}))) }, cuerpo);
  }
  FE.Dialogo = Dialogo;

  // ---------- Auditoría (Administración › Flujo y SLA › Auditoría) ----------
  function Auditoria(p) {
    const u = (v) => R().useState(v); const [st, setSt] = u({ cargando: true, L: [], err: '', at: '' }), [n, setN] = u(0);
    R().useEffect(() => { let vivo = true; setSt((s) => Object.assign({}, s, { cargando: true, err: '' }));
      FE.auditar().then((r) => { if (!vivo) return; const F = W.SIRIUS_FLUJO, d = F && F.ahora ? F.ahora() : new Date(), at = z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + String(d.getFullYear()).slice(2) + ' · ' + z(d.getHours()) + ':' + z(d.getMinutes());
        if (Array.isArray(r)) setSt({ cargando: false, L: r.filter(Boolean), err: '', at }); else setSt({ cargando: false, L: [], err: sd((r && r.mensaje) || 'La base no respondió.'), at }); }); return () => { vivo = false; }; }, [n]);
    const cfg = FE.config().auditoria || {}, grupos = []; st.L.forEach((x) => { const k = sd(x.problema) || 'Sin descripción'; let g = grupos.find((y) => y.k === k); if (!g) grupos.push(g = { k, L: [] }); g.L.push(x); });
    const B = NS().Badge, badge = (tone, t) => B ? h(B, { tone }, h('span', { style: { whiteSpace: 'nowrap' } }, t)) : h('span', null, t);
    const th = { textAlign: 'left', padding: '8px 12px', fontSize: 12.5, fontWeight: 700, color: C.strong, borderBottom: '1px solid ' + C.borde, background: 'var(--table-row-hover, #f5f8fb)', whiteSpace: 'nowrap' }, td = { padding: '8px 12px', fontSize: 14, color: C.body, borderBottom: '1px solid ' + C.borde, verticalAlign: 'middle' };
    return h('section', { 'data-fe-auditoria': '1', 'aria-labelledby': 'fe-aud-t', style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px' } },
        h('div', { style: { flex: '1 1 360px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 } }, h('h2', { id: 'fe-aud-t', style: { margin: 0, fontSize: 20, fontWeight: 700, color: C.strong } }, 'Auditoría del flujo'),
          h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: C.body, textWrap: 'pretty' } }, cfg.nota || 'Casos activos que la base marca con un problema del flujo.')),
        h('span', { role: 'status', style: { fontSize: 13, color: C.muted, whiteSpace: 'nowrap' } }, st.cargando ? 'Consultando la base…' : st.at ? 'Revisado: ' + st.at : ''),
        Btn('secondary', 'Volver a revisar', () => setN(n + 1), Object.assign({ id: 'fe-aud-actualizar', size: 'sm' }, st.cargando ? { unavailableReason: 'Consultando la base' } : {}))),
      st.err ? alerta('danger', 'La base respondió:', h('span', { 'data-fe-aud-error': '1', style: { fontSize: 13 } }, st.err)) : null,
      !st.cargando && !st.err && !st.L.length ? alerta('success', 'Sin problemas:', h('span', { style: { fontSize: 13 } }, 'todos los casos activos cumplen su flujo y su SLA.')) : null,
      !st.err && st.L.length ? h('p', { style: { margin: 0, fontSize: 14, color: C.strong } }, st.L.length + (st.L.length === 1 ? ' caso' : ' casos') + ' en ' + grupos.length + (grupos.length === 1 ? ' problema' : ' problemas') + '.') : null,
      grupos.map((g, gi) => h('section', { key: g.k, 'data-fe-problema': g.k, 'aria-labelledby': 'fe-aud-g' + gi, style: { display: 'flex', flexDirection: 'column', gap: 8, border: '1px solid ' + C.borde, borderRadius: 'var(--radius-md)', background: '#FFFFFF', padding: '12px 14px', minWidth: 0 } },
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, h('h3', { id: 'fe-aud-g' + gi, style: { margin: 0, fontSize: 16, fontWeight: 700, color: C.strong } }, g.k), badge(/venc/i.test(g.k) ? 'danger' : 'warning', g.L.length + (g.L.length === 1 ? ' caso' : ' casos'))),
        h('div', { style: { overflowX: 'auto' } }, h('table', { style: { width: '100%', minWidth: 520, borderCollapse: 'collapse' } }, h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, g.k),
          h('thead', null, h('tr', null, h('th', { scope: 'col', style: th }, 'Caso'), h('th', { scope: 'col', style: th }, 'Estado'), h('th', { scope: 'col', style: Object.assign({}, th, { width: '100%' }) }, 'Detalle'), h('th', { scope: 'col', style: th }, h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acción')))),
          h('tbody', null, g.L.map((x) => h('tr', { key: g.k + '|' + x.caso, 'data-fe-aud-caso': sd(x.caso) }, h('th', { scope: 'row', style: Object.assign({}, td, { fontWeight: 700, color: C.strong, whiteSpace: 'nowrap', textAlign: 'left' }) }, sd(x.caso)), h('td', { style: Object.assign({}, td, { whiteSpace: 'nowrap' }) }, sd(x.estado)),
            h('td', { style: Object.assign({}, td, { color: C.muted, overflowWrap: 'anywhere' }) }, sd(x.detalle) || '—'),
            h('td', { style: Object.assign({}, td, { whiteSpace: 'nowrap', textAlign: 'right' }) }, Btn('secondary', 'Abrir caso', () => { if (p.onAbrir) p.onAbrir(sd(x.caso)); }, { size: 'sm', 'aria-label': 'Abrir caso ' + sd(x.caso) }))))))))));
  }
  FE.Auditoria = Auditoria;

  // ---------- «Cómo se ejecuta» en el editor del flujo (borrador) ----------
  // p: { t, estados, ro, onChange(ejecucion, desc) }. El dato depende del modo: pantalla o acción delegada; la regla de plazo es opcional (motor y delega).
  function EjecCampo(p) {
    const t = p.t || {}, e = FE.ejecDe(t), id = 'fe-ej-' + sd(t.id), set = (patch, desc) => { const n = Object.assign({}, e, patch); Object.keys(n).forEach((k) => { if (n[k] == null || n[k] === '') delete n[k]; }); p.onChange(n, desc); };
    const sel = (sid, v, opts, on, label) => h('select', { id: sid, value: v || '', onChange: (ev) => on(ev.target.value), 'aria-label': label, style: Object.assign({}, inp, { height: 36, fontSize: 13 }) }, opts.map((o) => h('option', { key: o[0], value: o[0] }, o[1])));
    const nota = h('span', { style: { fontSize: 12, color: C.muted } }, 'Vale para ' + sd(t.id) + ' en todos los flujos que la usan; se publica con este flujo (versión nueva del motor).');
    if (p.ro) return h('div', { 'data-fe-ejec': sd(t.id), style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('span', { style: { fontSize: 12, fontWeight: 800, color: C.muted } }, 'Cómo se ejecuta'), h('span', { style: { fontSize: 14, color: C.strong } }, FE.ejecTxt(e)));
    const modos = FE.modos().filter((m) => t.boton ? m.id !== 'sistema' : m.id === 'sistema'), cR = !!e.regla, ests = p.estados || [];
    return h('fieldset', { 'data-fe-ejec': sd(t.id), style: { border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      h('legend', { style: { padding: 0, marginBottom: 4, fontSize: 12, fontWeight: 800, color: C.muted } }, 'Cómo se ejecuta'),
      sel(id + '-modo', e.modo, modos.map((m) => [m.id, m.nombre]), (v) => set({ modo: v, pantalla: v === 'pantalla' ? (e.pantalla || (FE.pantallas()[0] || {}).id) : null, accion: v === 'delega' ? (e.accion || (FE.accionesDelegables()[0] || {}).id) : null, regla: v === 'pantalla' || v === 'sistema' ? null : e.regla }, 'Cómo se ejecuta ' + t.id + ': ' + FE.modoTxt({ modo: v, pantalla: e.pantalla || (FE.pantallas()[0] || {}).id, accion: e.accion || (FE.accionesDelegables()[0] || {}).id })), 'Modo de ' + t.id),
      e.modo === 'pantalla' ? sel(id + '-pantalla', e.pantalla, FE.pantallas().map((x) => [x.id, x.nombre]), (v) => set({ pantalla: v }, 'Cómo se ejecuta ' + t.id + ': ' + FE.modoTxt({ modo: 'pantalla', pantalla: v })), 'Pantalla de ' + t.id) : null,
      e.modo === 'delega' ? sel(id + '-accion', e.accion, FE.accionesDelegables().map((x) => [x.id, x.nombre]), (v) => set({ accion: v }, 'Cómo se ejecuta ' + t.id + ': ' + FE.modoTxt({ modo: 'delega', accion: v })), 'Acción delegada de ' + t.id) : null,
      e.modo === 'motor' || e.modo === 'delega' ? h('label', { htmlFor: id + '-regla', style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: C.strong } }, h('input', { id: id + '-regla', type: 'checkbox', checked: cR, onChange: (ev) => set({ regla: ev.target.checked ? { tipo: 'diasDesde', dias: 30, estado: (t.de || [])[0] || (ests[0] || '') } : null }, 'Regla de ' + t.id + ': ' + (ev.target.checked ? FE.reglaTxt({ tipo: 'diasDesde', dias: 30, estado: (t.de || [])[0] || (ests[0] || '') }) : 'sin regla de plazo')) }), 'Con plazo: hasta N días después de un estado') : null,
      cR ? h('div', { style: { display: 'grid', gridTemplateColumns: '84px minmax(0,1fr)', gap: 6, alignItems: 'center' } },
        h('input', { id: id + '-dias', type: 'number', min: 1, max: 365, step: 1, key: id + '-dias|' + e.regla.dias, defaultValue: e.regla.dias, 'aria-label': 'Días de la regla de ' + t.id, onBlur: (ev) => { const n = Math.round(Number(ev.target.value)); if (n >= 1 && n <= 365 && n !== Number(e.regla.dias)) set({ regla: Object.assign({}, e.regla, { dias: n }) }, 'Regla de ' + t.id + ': ' + FE.reglaTxt(Object.assign({}, e.regla, { dias: n }))); }, style: Object.assign({}, inp, { height: 36, fontSize: 13 }) }),
        sel(id + '-estado', e.regla.estado, ests.map((x) => [x, 'días después de «' + x + '»']), (v) => set({ regla: Object.assign({}, e.regla, { estado: v }) }, 'Regla de ' + t.id + ': ' + FE.reglaTxt(Object.assign({}, e.regla, { estado: v }))), 'Estado de la regla de ' + t.id)) : null,
      h('span', { style: { fontSize: 12.5, color: C.body } }, FE.ejecTxt(e) + ((FE.modos().find((m) => m.id === e.modo) || {}).nota ? ' · ' + FE.modos().find((m) => m.id === e.modo).nota : '')), nota);
  }
  FE.EjecCampo = EjecCampo;

  // ---------- Publicar con el flujo: la tabla «ejecucion» con lo editado en el borrador ----------
  FE.ejecucionCon = (transiciones) => { const c = JSON.parse(JSON.stringify(FE.config())), cam = []; c.transiciones = c.transiciones || {};
    (transiciones || []).forEach((t) => { if (!t || !t.ejecucion || !t.ejecucion.modo) return; const a = JSON.stringify(c.transiciones[t.id] || null), b = JSON.stringify(t.ejecucion); if (a !== b) { c.transiciones[t.id] = JSON.parse(b); cam.push(t.id + ': ' + FE.ejecTxt(t.ejecucion)); } });
    return { ejecucion: c, cambios: cam }; };
  // Al publicar, la tabla de la sesión (SIRIUS_FLUJO_MOTOR.ejecucion) queda como la nueva vigente; la base guarda la suya con la publicación.
  FE.aplicarLocal = (ej) => { if (!ej) return; const M = W.SIRIUS_FLUJO_MOTOR; if (M) M.ejecucion = JSON.parse(JSON.stringify(ej)); };

  W.SiriusFlujoEjec = FE;
})();
