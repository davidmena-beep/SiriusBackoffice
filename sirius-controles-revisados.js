// SIRIUS · Lo que revisó la IA en el caso, aunque no haya diferencias (v1.0 · etapa CT-3 · 10/12/2026)
// SiriusControlesRevisados: «sin observaciones» ya no se ve igual que «no se revisó». La base (SQL 176) responde CX.rpc('controles_revisados', { p_caso }) con una fila por vehículo:
//   { riesgo, descripcion, placa, ok, controles, sinDato, revisiones: [{ regla, estado: 'ok' | 'control' | 'sin_dato', texto, control? }] }
//   (control: el id del control de la lista, si la base lo informa). Las reglas, sus textos y estados vienen de la base: la pantalla no compara datos, solo los muestra y cuenta estados.
// Muestra: «Revisado por la IA · N coinciden · N sin dato · N con control» y la lista (plegada por defecto) con ✓ verde (coincide), ⚠ ámbar (hay control; enlaza a su fila
//   de «Controles del caso» si está en la pantalla) y ○ gris (sin dato, con su motivo). Con varios vehículos, un bloque por vehículo con su placa.
// Fuente: con la conexión activa, CX.rpc (sin rpc o si la función falla, no se muestra nada). Sin la conexión real (escenas y la conexión simulada), la base simulada de
//   SIRIUS_CX_REVISADOS.rpc (datos-cx-revisados.js), con la misma forma.
// Props: caso, riesgo (opcional: solo ese vehículo), titulo (encabezado propio, p. ej. «Controles del caso · Sin observaciones»), abierto (la lista abierta al entrar),
//   modo ('tarjeta' por defecto | 'resumen': una línea con «Ver lo revisado», para «Criterio y decisión» y el panel de evidencias), vacio (lo que se muestra sin datos)
//   y envolver(nodo) (para ponerla dentro de una fila solo cuando hay datos).
(function () {
  'use strict';
  const W = window; if (W.SiriusControlesRevisados && W.SiriusControlesRevisados.__v >= 1) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); };
  // Los mismos tamaños de la lista compacta (SiriusControlesLista) y los colores de los tokens del sistema.
  const T = { strong: 'var(--text-strong)', body: 'var(--text-body)', muted: 'var(--text-muted)', borde: 'var(--border-subtle, #e2e8ef)', soft: 'var(--surface-subtle, #f6f8fb)', link: 'var(--text-link, #0B5CAD)' };
  const EST = {
    ok: { c: 'var(--color-success, #1f7a5c)', bg: 'var(--alert-success-bg, #e7f4ee)', d: 'M20 6 9 17l-5-5', nombre: 'Coincide' },
    control: { c: 'var(--color-warning-strong, #8a5a00)', bg: 'var(--alert-warning-bg, #fdf3dc)', d: 'M12 3 2 20h20L12 3z M12 10v4 M12 17h.01', nombre: 'Hay control' },
    sin_dato: { c: 'var(--text-muted, #5C6470)', bg: 'var(--neutral-100, #F1F4F8)', d: '', nombre: 'Sin dato' } };
  const estDe = (e) => { const s = String(e || '').toLowerCase(); return s === 'ok' || /coincid/.test(s) ? 'ok' : /control/.test(s) ? 'control' : 'sin_dato'; };
  // ---- Fuente (con una caché corta por caso, para que el paso y el panel no pidan dos veces) ----
  const datos = (r) => (r && typeof r === 'object' && !Array.isArray(r) && ('data' in r || 'error' in r) && !('ok' in r) ? (r.error ? { ok: false, mensaje: r.error.message || String(r.error) } : r.data) : r);
  function rpcDe() { const X = W.SIRIUS_CONEXION;
    if (X && X.activo === true && !X.simulada) return typeof X.rpc === 'function' ? (n, p) => X.rpc(n, p) : null; // conexión real: solo CX.rpc
    const S = W.SIRIUS_CX_REVISADOS; return S && typeof S.rpc === 'function' ? (n, p) => S.rpc(n, p) : null; }
  const CACHE = {}, TTL = 20000;
  function leer(caso) { const f = rpcDe(); if (!f || !caso) return Promise.resolve(null); const k = String(caso), c0 = CACHE[k]; if (c0 && Date.now() - c0.t < TTL) return c0.p;
    const p = Promise.resolve().then(() => f('controles_revisados', { p_caso: k })).then((r) => { r = datos(r); if (!r || r.ok === false) { if (r && r.mensaje) { try { console.warn('[SIRIUS controles revisados]', r.mensaje); } catch (e) { /* nada */ } } return null; }
      const L = Array.isArray(r) ? r : Array.isArray(r.vehiculos) ? r.vehiculos : Array.isArray(r.data) ? r.data : null; return L && L.length ? L.filter((x) => x && Array.isArray(x.revisiones)) : null; },
    (e) => { try { console.warn('[SIRIUS controles revisados]', (e && e.message) || e); } catch (er) { /* nada */ } return null; });
    CACHE[k] = { t: Date.now(), p }; return p; }
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const cuenta = (v) => { const L = v.revisiones || [], n = (e) => L.filter((x) => estDe(x.estado) === e).length, num = (x, d) => (isFinite(Number(x)) && x !== null && x !== '' ? Number(x) : d);
    return { ok: num(v.ok, n('ok')), control: num(v.controles, n('control')), sin: num(v.sinDato, n('sin_dato')) }; };
  const resumenTxt = (k) => 'Revisado por la IA · ' + pl(k.ok, 'coincide', 'coinciden') + ' · ' + k.sin + ' sin dato · ' + k.control + ' con control';
  const icono = (e, s) => { const E = EST[e]; s = s || 22; return h('span', { 'aria-hidden': 'true', 'data-ctrev-icono': e, style: { flex: '0 0 auto', width: s, height: s, borderRadius: '50%', display: 'grid', placeItems: 'center', background: E.bg, color: E.c, border: e === 'sin_dato' ? '1.5px solid ' + E.c : 'none', boxSizing: 'border-box' } },
    E.d ? h('svg', { width: s * 0.62, height: s * 0.62, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: E.d })) : null); };
  // Lleva a la fila del control en «Controles del caso» (SiriusControlesLista: data-ctl-id = id del control) y la abre.
  const filaCtl = (id) => { if (!id) return null; const k = String(id).replace(/"/g, ''); return document.querySelector('[data-ctl-id="' + k + '"]') || document.querySelector('[data-ctl-fila="' + k + '"]'); };
  const irCtl = (id) => { const el = filaCtl(id); if (!el) return; try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); } const b = el.querySelector('button') || el; setTimeout(() => { try { b.click(); } catch (e) { /* nada */ } }, 250); };

  function SiriusControlesRevisados(p) {
    const React = R(), s0 = React.useState(null), vs = s0[0], setVs = s0[1], s1 = React.useState({}), ab = s1[0], setAb = s1[1], s2 = React.useState({}), hay = s2[0], setHay = s2[1];
    const resumen = p.modo === 'resumen', inicial = p.abierto === true || p.abierto === 'true';
    React.useEffect(() => { let vivo = true; setVs(null); leer(p.caso).then((L) => { if (vivo) setVs(L || []); }); return () => { vivo = false; }; }, [p.caso]);
    const L = (vs || []).filter((v) => !p.riesgo || String(v.riesgo || '') === String(p.riesgo)), varios = (vs || []).length > 1;
    // ¿Está el control en la pantalla? (para enlazar el ⚠ a su fila)
    React.useEffect(() => { const ids = {}; L.forEach((v) => (v.revisiones || []).forEach((r) => { if (r.control) ids[r.control] = !!filaCtl(r.control); })); if (Object.keys(ids).some((k) => !!ids[k] !== !!hay[k])) setHay(ids); });
    if (!vs) return null; if (!L.length) return p.vacio ? (typeof p.vacio === 'string' ? h('span', { style: { fontSize: resumen ? 12 : 14, color: T.muted } }, p.vacio) : p.vacio) : null;
    const abierto = (k) => (ab[k] != null ? ab[k] : inicial), alternar = (k) => setAb((o) => Object.assign({}, o, { [k]: !abierto(k) }));
    const fs = resumen ? 13 : 14;
    const lista = (v, idL) => h('ul', { id: idL, 'data-ctrev-lista': v.riesgo || '', style: resumen ? { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } : { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))', gap: 6 } }, (v.revisiones || []).map((r, i) => { const e = estDe(r.estado), E = EST[e], ln = e === 'control' && r.control && hay[r.control];
      return h('li', { key: i, 'data-ctrev-regla': r.regla || '', 'data-ctrev-estado': e, title: E.nombre, style: { display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto', gap: resumen ? 8 : 12, alignItems: 'start', padding: resumen ? '4px 0' : '6px 10px', borderRadius: 10, background: resumen ? 'transparent' : e === 'control' ? E.bg : T.soft } },
        icono(e, resumen ? 18 : 22), h('span', { style: { display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 } }, h('strong', { style: { fontSize: fs, fontWeight: 700, color: T.strong } }, r.regla || 'Regla'), r.texto ? h('span', { style: { fontSize: fs - 0.5, lineHeight: 1.4, color: e === 'control' ? E.c : T.body } }, r.texto) : null),
        ln ? h('button', { type: 'button', 'data-ctrev-ir': r.control, onClick: () => irCtl(r.control), style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: fs, fontWeight: 700, color: T.link, textDecoration: 'underline', cursor: 'pointer', whiteSpace: 'nowrap' } }, 'Ver el control') : null); }));
    const bloque = (v, i) => { const k = v.riesgo || String(i), c = cuenta(v), on = abierto(k), idL = 'ctrev-' + String(p.caso || 'x').replace(/[^\w-]/g, '') + '-' + i, placa = varios && v.placa ? v.placa : '';
      const boton = h('button', { type: 'button', 'data-ctrev-ver': k, 'aria-expanded': on ? 'true' : 'false', 'aria-controls': idL, onClick: () => alternar(k), style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: fs, fontWeight: 700, color: T.link, textDecoration: resumen ? 'underline' : 'none', cursor: 'pointer', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 4 } },
        on ? 'Ocultar lo revisado' : 'Ver lo revisado', resumen ? null : h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, 'aria-hidden': 'true', style: { transform: on ? 'rotate(180deg)' : 'none' } }, h('path', { d: 'M6 9l6 6 6-6' })));
      const linea = h('span', { 'data-ctrev-resumen': c.ok + '/' + c.sin + '/' + c.control, style: { fontSize: fs, fontWeight: resumen ? 600 : 700, color: c.control ? EST.control.c : T.strong, lineHeight: 1.4 } }, (placa ? placa + ' · ' : '') + resumenTxt(c));
      if (resumen) return h('div', { key: k, 'data-ctrev': k, style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } }, h('span', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 10px' } }, linea, boton), on ? lista(v, idL) : null);
      return h('section', { key: k, 'data-ctrev': k, 'aria-label': 'Lo que revisó la IA' + (placa ? ' · ' + placa : ''), style: { display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 20px', border: '1px solid ' + T.borde, borderRadius: 14, background: '#FFFFFF', minWidth: 0 } },
        p.titulo && i === 0 ? h('h3', { 'data-ctrev-titulo': '1', style: { margin: 0, fontSize: 16, fontWeight: 800, color: T.strong, lineHeight: 1.25 } }, p.titulo) : null,
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '6px 14px' } }, h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 10, minWidth: 0 } }, icono(c.control ? 'control' : 'ok'), linea), boton),
        on ? lista(v, idL) : null); };
    const out = h('div', { 'data-ctrev-caso': p.caso || '', style: { display: 'flex', flexDirection: 'column', gap: resumen ? 8 : 12, minWidth: 0 } }, L.map(bloque));
    return typeof p.envolver === 'function' ? p.envolver(out) : out; }
  SiriusControlesRevisados.__v = 1; SiriusControlesRevisados.leer = leer; SiriusControlesRevisados.limpiar = (caso) => { if (caso) delete CACHE[String(caso)]; else Object.keys(CACHE).forEach((k) => delete CACHE[k]); };
  W.SiriusControlesRevisados = SiriusControlesRevisados;
})();
