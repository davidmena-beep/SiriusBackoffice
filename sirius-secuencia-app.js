// SIRIUS · «Quién lo llena» y «Secuencia de la app» de una versión del formulario (v1.0 · etapa RG-8a · SQL 227 · 18/12/2026).
// · Quién lo llena (SiriusQuienLlena): sale de «En campo» de Presencial (campo.P) y del origen del campo:
//     clave → «Inspector · obligatorio» · opcional → «Inspector · opcional» · criterio → «Criterio del inspector» ·
//     sin valor → «Back-office (redacción con IA)» si el origen es IA, «Automático (solicitud | cálculo | fuente externa | mapa)» si se llena solo,
//     y «Back-office» si lo completa quien completa el informe. Los del mapa son los de versión.predio (camposPunto y áreas) o, sin ella, los de la configuración general.
// · Secuencia de la app (SiriusSecuenciaApp): versión.pasosApp = [{ n, id, nombre, tipo: secciones | mapa | linderos | cierre }] y sección.paso = n.
//   La base la entrega a la app con inspector_plantilla (SQL 227); la app V8.7 arma con ella la barra de pasos y el índice.
//   revisar(): lo que no deja publicar (un solo paso «mapa» y uno «linderos», el último «cierre», cada sección en un paso que exista y ningún paso «secciones» vacío).
//   cambios(): lo que entra en «Comparar versiones» y en el resumen de la publicación.
// · Componentes: SiriusQuienLlenaSelector (lista), SiriusSecuenciaAppTab (la pestaña, con la vista previa de la app a la derecha).
// Nada de esto tiene pasos, secciones ni campos escritos aquí: todo sale de la versión del formulario.
(function () {
  'use strict';
  const W = window; if (W.SiriusSecuenciaApp && W.SiriusSecuenciaApp.__v >= 1) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const clave = (x) => (x && (x.key || x.k)) || '', tipo = (x) => (x && (x.type || x.t)) || '', pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // ---------- Quién lo llena ----------
  const CATS = [{ k: 'clave', l: 'Inspector · obligatorio' }, { k: 'opcional', l: 'Inspector · opcional' }, { k: 'criterio', l: 'Criterio del inspector' }, { k: 'bo', l: 'Back-office' }, { k: 'auto', l: 'Automático' }];
  const catL = (k) => (CATS.find((c) => c.k === k) || {}).l || '';
  const rawP = (x) => (x && x.campo && typeof x.campo === 'object' ? x.campo.P || null : null);
  // Campos que llena el mapa: los de la versión (versión.predio) o, si no los trae, los de la configuración general.
  function mapaCampos(v) { const g = (W.SIRIUS_PREDIO_REGLAS || ((W.SIRIUS_CONEXION || {}).configuracion || {}).SIRIUS_PREDIO_REGLAS || {}).app || {}, p = (v && v.predio && typeof v.predio === 'object') ? v.predio : {};
    const cp = p.camposPunto || g.camposPunto || {}, ar = p.areas || g.areas || {}, out = [];
    Object.keys(cp).forEach((k) => { if (cp[k]) out.push(String(cp[k])); });
    if (ar.terreno && ar.terreno.campo) out.push(String(ar.terreno.campo)); if (ar.estructuras && ar.estructuras.area) out.push(String(ar.estructuras.area));
    return out; }
  const esMapa = (x, v) => mapaCampos(v).indexOf(clave(x)) >= 0;
  // Lo que no pide la app: su origen dice quién lo llena.
  function sinApp(x, v) { const o = String((x && x.origen) || ''), t = tipo(x);
    if (esMapa(x, v)) return { k: 'auto', l: 'Automático (mapa)' };
    if (o === 'IA' || (x && x.ia === true && o !== 'Inspector')) return { k: 'bo', l: 'Back-office (redacción con IA)' };
    if (o === 'Solicitud') return { k: 'auto', l: 'Automático (solicitud)' };
    if (o === 'Contexto externo') return { k: 'auto', l: 'Automático (fuente externa)' };
    if (t === 'Cálculo' || t === 'Espejo' || o === 'Sistema') return { k: 'auto', l: 'Automático (cálculo)' };
    return { k: 'bo', l: 'Back-office' }; }
  function quien(x, v) { const P = rawP(x), m = esMapa(x, v);
    if (P === 'clave' || P === 'opcional' || P === 'criterio') return { k: P, l: catL(P), sub: m ? 'Se llena en el mapa del predio' : '', valor: P };
    const s = sinApp(x, v); return { k: s.k, l: s.l, sub: '', valor: '' }; }
  // Lo que admite cada tipo (Presencial). Un cálculo o un espejo se llena solo; una foto solo es obligatoria o no; una grilla de averías la registra el Back-office.
  function opciones(x, v) { const t = tipo(x), s = sinApp(x, v), ops = [];
    if (t === 'Cálculo' || t === 'Espejo') return [{ v: '', l: s.l }];
    if (t === 'Grilla' && /averia/i.test(clave(x))) return [{ v: '', l: s.l }];
    ops.push({ v: 'clave', l: catL('clave') }); if (t !== 'Foto') ops.push({ v: 'opcional', l: catL('opcional') });
    if (t !== 'Foto' && t !== 'Grilla') ops.push({ v: 'criterio', l: catL('criterio') });
    ops.push({ v: '', l: s.l }); return ops; }
  const fijo = (x, v) => opciones(x, v).length === 1;
  const porQueFijo = (x, v) => (fijo(x, v) ? (tipo(x) === 'Grilla' ? 'Las averías las registra quien completa el informe.' : 'Se calcula solo: no lo llena nadie.') : '');
  // campo con el nuevo valor de Presencial; Virtual guiada y Autoinspección no cambian.
  function poner(x, val) { const c = x && x.campo && typeof x.campo === 'object' ? x.campo : {}; return { P: val || null, V: c.V == null ? null : c.V, A: c.A == null ? null : c.A }; }
  function cuenta(campos, v) { const o = { total: 0 }; CATS.forEach((c) => { o[c.k] = 0; }); (campos || []).forEach((x) => { o.total++; o[quien(x, v).k]++; }); return o; }
  const cumple = (x, v, filtro) => !filtro || quien(x, v).k === filtro;

  // ---------- Secuencia de la app ----------
  const TIPOS = [{ v: 'secciones', l: 'Secciones' }, { v: 'mapa', l: 'Mapa' }, { v: 'linderos', l: 'Linderos' }, { v: 'cierre', l: 'Cierre' }];
  const tipoL = (t) => (TIPOS.find((x) => x.v === t) || { l: t || 'Sin tipo' }).l;
  const tiene = (v) => !!(v && Array.isArray(v.pasosApp));
  const pasos = (v) => (tiene(v) ? v.pasosApp : []);
  const pasoDe = (v, s) => pasos(v).find((p) => Number(p.n) === Number(s && s.paso)) || null;
  const nomPaso = (p) => (p ? p.n + ' · ' + (p.nombre || 'Sin nombre') : 'Sin paso');
  // Secciones de cada paso, en el orden de la versión; al final, las que no tienen un paso que exista.
  function grupos(v) { const P = pasos(v), G = P.map((p) => ({ p, secs: [] })), sin = [];
    ((v && v.secs) || []).forEach((s) => { const g = G.find((x) => Number(x.p.n) === Number(s.paso)); if (g) g.secs.push(s); else sin.push(s); });
    return { G, sin }; }
  const camposDe = (secs) => [].concat.apply([], (secs || []).map((s) => s.fields || []));
  const fotosDe = (secs) => (secs || []).reduce((t, s) => t + (s.evidencias || []).filter(Boolean).length, 0); /* las fotos que pide cada sección */
  function conteo(v, secs) { const c = cuenta(camposDe(secs), v); return { clave: c.clave, opcional: c.opcional, criterio: c.criterio, fotos: fotosDe(secs) }; }
  // Lo que no deja publicar (vacío si la versión no tiene secuencia).
  function revisar(f, v) { if (!tiene(v)) return []; const P = pasos(v), out = [], pre = 'Secuencia de la app: ';
    if (!P.length) { out.push(pre + 'no tiene pasos.'); return out; }
    ['mapa', 'linderos'].forEach((t) => { const n = P.filter((p) => p.tipo === t).length; if (!n) out.push(pre + 'falta el paso de tipo ' + t + '.'); else if (n > 1) out.push(pre + 'hay ' + n + ' pasos de tipo ' + t + '; debe haber uno.'); });
    if (P[P.length - 1].tipo !== 'cierre') out.push(pre + 'el último paso debe ser de tipo cierre (hoy es «' + nomPaso(P[P.length - 1]) + '», de tipo ' + tipoL(P[P.length - 1].tipo).toLowerCase() + ').');
    const g = grupos(v); g.sin.forEach((s) => out.push(pre + 'la sección «' + (s.label || s.id) + '» no tiene un paso que exista' + (s.paso != null ? ' (paso ' + s.paso + ')' : '') + '.'));
    g.G.forEach((x) => { if (x.p.tipo === 'secciones' && !x.secs.length) out.push(pre + 'el paso «' + nomPaso(x.p) + '» no tiene secciones.'); });
    P.forEach((p) => { if (!String(p.nombre || '').trim()) out.push(pre + 'el paso ' + p.n + ' no tiene nombre.'); });
    return out; }
  // Cambios entre dos versiones (Comparar versiones y resumen de la publicación).
  function cambios(a, b) { const out = [], K = 'Secuencia de la app', W0 = 'Secuencia de la app';
    if (!tiene(a) && !tiene(b)) return out;
    if (!tiene(a) && tiene(b)) { const g = grupos(b); out.push({ kind: K, name: pl(pasos(b).length, 'paso', 'pasos'), where: W0, detail: g.G.map((x) => nomPaso(x.p) + ' (' + tipoL(x.p.tipo).toLowerCase() + (x.secs.length ? ': ' + x.secs.map((s) => s.label).join(', ') : '') + ')').join(' · ') }); return out; }
    if (tiene(a) && !tiene(b)) { out.push({ kind: K, name: 'Sin secuencia', where: W0, detail: 'Se quitaron los ' + pasos(a).length + ' pasos de la app' }); return out; }
    const PA = pasos(a), PB = pasos(b), id = (p) => p.id || ('n' + p.n);
    PB.forEach((p) => { const o = PA.find((q) => id(q) === id(p)); if (!o) { out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: 'Agregado · tipo ' + tipoL(p.tipo).toLowerCase() }); return; }
      const ch = []; if (Number(o.n) !== Number(p.n)) ch.push('orden ' + o.n + ' → ' + p.n); if ((o.nombre || '') !== (p.nombre || '')) ch.push('nombre «' + o.nombre + '» → «' + p.nombre + '»'); if (o.tipo !== p.tipo) ch.push('tipo ' + tipoL(o.tipo).toLowerCase() + ' → ' + tipoL(p.tipo).toLowerCase());
      if (ch.length) out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: ch.join(' · ') }); });
    PA.forEach((p) => { if (!PB.some((q) => id(q) === id(p))) out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: 'Quitado' }); });
    const SA = {}; (a.secs || []).forEach((s) => { SA[s.id] = s; });
    (b.secs || []).forEach((s) => { const o = SA[s.id]; if (!o) return; const pa = pasoDe(a, o), pb = pasoDe(b, s); const ka = pa ? id(pa) : '', kb = pb ? id(pb) : '';
      if (ka !== kb) out.push({ kind: 'Sección', name: s.label, where: W0, detail: 'Paso de la app: ' + nomPaso(pa) + ' → ' + nomPaso(pb) }); });
    return out; }
  // Renumera los pasos (1…n) y cambia el paso de las secciones según el mapa viejo → nuevo; las secciones de un paso quitado quedan sin paso.
  function renumerar(vv, nuevos) { const mapa = {}; nuevos.forEach((p, i) => { mapa[p.n] = i + 1; }); (vv.secs || []).forEach((s) => { s.paso = s.paso != null && mapa[s.paso] != null ? mapa[s.paso] : null; });
    vv.pasosApp = nuevos.map((p, i) => Object.assign({}, p, { n: i + 1 })); }

  // ---------- Componentes ----------
  const selSt = (dis) => ({ width: '100%', minWidth: 0, height: 34, padding: '0 6px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF',
    fontFamily: 'var(--font-brand)', fontSize: 13, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer' });
  // Lista «Quién lo llena» de un campo. Props: campo, version, ro, roWhy, onCambio(clave, valor | ''), id, conAyuda.
  function Selector(p) { const x = p.campo || {}, v = p.version, ops = opciones(x, v), q = quien(x, v), fx = fijo(x, v), dis = !!p.ro || fx, why = p.ro ? (p.roWhy || 'Solo lectura') : fx ? porQueFijo(x, v) : undefined;
    const cur = ops.some((o) => o.v === q.valor) ? q.valor : '';
    return h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } },
      h('select', { id: p.id, 'aria-label': p.id ? undefined : 'Quién lo llena · ' + (x.label || clave(x)), 'data-quien': clave(x), value: cur, disabled: dis, title: why, 'aria-describedby': p.describedBy,
        onChange: (e) => { if (!dis && p.onCambio) p.onCambio(clave(x), e.target.value || ''); }, onClick: (e) => e.stopPropagation(), style: selSt(dis) }, ops.map((o) => h('option', { key: o.v || 'no', value: o.v }, o.l))),
      q.sub ? h('span', { style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)' } }, q.sub) : null,
      p.conAyuda ? h('span', { style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)' } }, ayuda(q.k)) : null); }
  function ayuda(k) { return ({ clave: 'Lo pide la app al inspector y no puede enviar sin él.', opcional: 'Lo pide la app al inspector; si lo deja vacío, lo completa quien completa el informe.',
    criterio: 'Lo decide el inspector en el sitio (su criterio); la app lo pide al cierre.', bo: 'No lo pide la app: lo completa el Back-office al completar el informe.', auto: 'No lo pide la app: se llena solo.' })[k] || ''; }

  // Pestaña «Secuencia de la app». Props: version, ro, roTexto, puedeCrear, onCrear, onCambio(fn(vv), registro, prefijoParaJuntar), formulario.
  function Tab(p) { const React = R(), v = p.version || {}, ro = !!p.ro, N = NS(), Btn = N.Button, Alert = N.Alert, Badge = N.Badge;
    const [vista, setVista] = React.useState({ paso: 1, indice: false }), [drag, setDrag] = React.useState(null), [over, setOver] = React.useState(null), [vivo, setVivo] = React.useState('');
    const P = pasos(v), g = grupos(v), probs = revisar(p.formulario, v), cambiar = (fn, what, pref) => { if (!ro && p.onCambio) p.onCambio(fn, what, pref); };
    const B = (label, on, o) => (Btn ? h(Btn, Object.assign({ key: label, variant: 'ghost', size: 'sm', onClick: on, unavailableReason: ro ? p.roTexto : undefined }, o || {}), label) : h('button', { type: 'button', onClick: on }, label));
    const mover = (sid, n, como) => { const s = (v.secs || []).find((x) => x.id === sid); if (!s || Number(s.paso) === Number(n)) return; const a = pasoDe(v, s), b = P.find((x) => Number(x.n) === Number(n));
      cambiar((vv) => { const t = (vv.secs || []).find((x) => x.id === sid); if (t) t.paso = Number(n); }, 'Secuencia de la app: «' + s.label + '» pasó del paso ' + nomPaso(a) + ' al paso ' + nomPaso(b) + (como ? ' (' + como + ')' : ''));
      setVivo('«' + s.label + '» ahora está en el paso ' + nomPaso(b) + '.'); };
    const subir = (i, d) => { const j = i + d; if (j < 0 || j >= P.length) return; const L = P.slice(); const t = L[i]; L[i] = L[j]; L[j] = t;
      cambiar((vv) => renumerar(vv, L), 'Secuencia de la app: «' + P[i].nombre + '» pasó a ser el paso ' + (j + 1)); setVivo('«' + P[i].nombre + '» ahora es el paso ' + (j + 1) + '.'); };
    const quitar = (i) => { const q = P[i], n = g.G[i].secs.length; cambiar((vv) => renumerar(vv, P.filter((x, k) => k !== i)), 'Secuencia de la app: quitó el paso ' + nomPaso(q) + (n ? ' (' + pl(n, 'sección quedó', 'secciones quedaron') + ' sin paso)' : ''));
      setVivo('Paso «' + q.nombre + '» quitado.'); };
    const agregar = () => { const n = P.length + 1, idn = 'paso' + Date.now().toString(36); const nuevo = { n, id: idn, nombre: 'Paso ' + n, tipo: 'secciones' };
      const L = P.slice(); const ult = L.length && L[L.length - 1].tipo === 'cierre' ? L.pop() : null; L.push(nuevo); if (ult) L.push(ult);
      cambiar((vv) => { const pos = L.indexOf(nuevo); renumerar(vv, L); vv.pasosApp[pos] = Object.assign({}, vv.pasosApp[pos], { nombre: 'Paso ' + (pos + 1) }); }, 'Secuencia de la app: agregó un paso de secciones' + (ult ? ' antes del cierre' : ''));
      setVivo('Paso agregado.'); };
    const renombrar = (i, val) => cambiar((vv) => { vv.pasosApp = vv.pasosApp.map((x, k) => (k === i ? Object.assign({}, x, { nombre: val }) : x)); }, 'Secuencia de la app: el paso ' + P[i].n + ' se llama «' + val + '» (antes «' + P[i].nombre + '»)', 'Secuencia de la app: el paso ' + P[i].n + ' se llama');
    const retipar = (i, t) => cambiar((vv) => { vv.pasosApp = vv.pasosApp.map((x, k) => (k === i ? Object.assign({}, x, { tipo: t }) : x)); }, 'Secuencia de la app: el paso ' + nomPaso(P[i]) + ' pasa a tipo ' + tipoL(t).toLowerCase() + ' (antes ' + tipoL(P[i].tipo).toLowerCase() + ')');
    const th = (t, w, al) => h('th', { scope: 'col', style: { padding: '8px', textAlign: al || 'left', fontWeight: 700, color: 'var(--text-strong)', fontSize: 13, whiteSpace: 'nowrap', width: w, verticalAlign: 'bottom' } }, t);
    const td = (c, o) => h('td', Object.assign({ style: { padding: '8px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)' } }, o || {}), c);
    const num = (n) => h('span', { style: { fontVariantNumeric: 'tabular-nums', color: n ? 'var(--text-strong)' : 'var(--text-muted)' } }, String(n));
    const chip = (s, i) => { const k = i >= 0 ? i : -1; return h('button', { key: s.id, type: 'button', draggable: !ro, 'data-sec-chip': s.id, 'aria-label': (s.label || s.id) + (ro ? '' : ' · arrástrala a otro paso o usa Alt + ↑ / ↓'),
      'aria-disabled': ro ? 'true' : undefined, title: ro ? p.roTexto : 'Arrástrala a otro paso (o Alt + ↑ / ↓)',
      onDragStart: (e) => { if (ro) { e.preventDefault(); return; } e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', s.id); } catch (er) { /* */ } setDrag(s.id); }, onDragEnd: () => { setDrag(null); setOver(null); },
      onKeyDown: (e) => { if (ro || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault(); const j = k < 0 ? (e.key === 'ArrowUp' ? P.length - 1 : 0) : k + (e.key === 'ArrowUp' ? -1 : 1); if (j >= 0 && j < P.length) { mover(s.id, P[j].n, 'con el teclado'); setTimeout(() => { const el = document.querySelector('[data-sec-chip="' + s.id + '"]'); if (el) el.focus(); }, 60); } },
      style: { display: 'inline-flex', alignItems: 'center', gap: 4, maxWidth: '100%', minHeight: 28, padding: '3px 10px', border: '1.5px solid ' + (drag === s.id ? 'var(--color-brand)' : 'var(--border-default)'), borderRadius: 'var(--radius-pill)', background: drag === s.id ? 'var(--color-brand-wash)' : '#FFFFFF',
        fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', cursor: ro ? 'default' : 'grab', textAlign: 'left', whiteSpace: 'normal', overflowWrap: 'anywhere' } },
      ro ? null : h('svg', { width: 12, height: 12, viewBox: '0 0 24 24', fill: 'var(--neutral-400)', 'aria-hidden': 'true', style: { flex: 'none' } }, h('path', { d: 'M9 5h2v2H9zM13 5h2v2h-2zM9 11h2v2H9zM13 11h2v2h-2zM9 17h2v2H9zM13 17h2v2h-2z' })), s.label || s.id); };
    const zona = (n, kids, k) => ({ 'data-paso-secciones': String(n), onDragOver: (e) => { if (ro || !drag) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; if (over !== n) setOver(n); },
      onDragLeave: () => { if (over === n) setOver(null); }, onDrop: (e) => { if (ro) return; e.preventDefault(); let sid = drag; try { sid = e.dataTransfer.getData('text/plain') || drag; } catch (er) { /* */ } setDrag(null); setOver(null); if (sid && n != null) mover(sid, n, 'arrastrada'); },
      style: { padding: '8px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)', background: over === n ? 'var(--color-brand-wash)' : undefined, boxShadow: over === n ? 'inset 0 0 0 2px var(--color-brand)' : undefined, minWidth: 220 } });
    const filas = g.G.map((x, i) => { const c = conteo(v, x.secs), q = x.p;
      return h('tr', { key: q.id || q.n, 'data-paso': String(q.n), 'data-paso-tipo': q.tipo },
        td(h('span', { style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 26, height: 26, borderRadius: '50%', background: 'var(--color-brand)', color: '#FFFFFF', fontWeight: 700, fontSize: 13 } }, String(q.n))),
        td(h('input', { type: 'text', value: q.nombre || '', 'aria-label': 'Nombre del paso ' + q.n, disabled: ro, onChange: (e) => renombrar(i, e.target.value), style: { width: '100%', minWidth: 180, height: 34, padding: '0 8px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: ro ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)' } })),
        td(h('select', { value: q.tipo || 'secciones', 'aria-label': 'Tipo del paso ' + q.n, disabled: ro, onChange: (e) => retipar(i, e.target.value), style: Object.assign(selSt(ro), { minWidth: 110 }) }, TIPOS.map((t) => h('option', { key: t.v, value: t.v }, t.l)))),
        h('td', zona(q.n), h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, x.secs.length ? x.secs.map((s) => chip(s, i)) : h('span', { style: { fontSize: 13, color: q.tipo === 'secciones' ? 'var(--color-danger)' : 'var(--text-muted)' } }, q.tipo === 'secciones' ? 'Sin secciones' : '—'))),
        td(num(c.clave), { 'data-paso-clave': String(c.clave), style: { padding: '8px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }),
        td(num(c.opcional), { 'data-paso-opcionales': String(c.opcional), style: { padding: '8px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }),
        td(num(c.fotos), { 'data-paso-fotos': String(c.fotos), style: { padding: '8px', verticalAlign: 'top', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }),
        td(h('div', { style: { display: 'flex', flexWrap: 'nowrap', gap: 2, justifyContent: 'flex-end' } },
          B('Subir', () => subir(i, -1), { 'aria-label': 'Subir el paso ' + q.n, unavailableReason: ro ? p.roTexto : i === 0 ? 'Ya es el primer paso.' : undefined }),
          B('Bajar', () => subir(i, 1), { 'aria-label': 'Bajar el paso ' + q.n, unavailableReason: ro ? p.roTexto : i === P.length - 1 ? 'Ya es el último paso.' : undefined }),
          B('Quitar', () => quitar(i), { 'aria-label': 'Quitar el paso ' + q.n }))));
    });
    if (g.sin.length) filas.push(h('tr', { key: '__sin', 'data-paso': 'sin' }, td(h('span', { style: { fontWeight: 700, color: 'var(--color-danger)' } }, '—')), td(h('span', { style: { fontWeight: 700, color: 'var(--color-danger)' } }, 'Sin paso')), td(h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Arrástralas a un paso')),
      h('td', zona(null), h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, g.sin.map((s) => chip(s, -1)))), td(num(conteo(v, g.sin).clave), { style: { padding: '8px', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }), td(num(conteo(v, g.sin).opcional), { style: { padding: '8px', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }), td(num(conteo(v, g.sin).fotos), { style: { padding: '8px', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' } }), td(null)));
    const tot = conteo(v, v.secs || []);
    const tabla = h('div', { style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } },
      h('table', { 'data-secuencia-tabla': '', 'aria-label': 'Pasos de la app', style: { width: '100%', minWidth: 920, borderCollapse: 'collapse', fontSize: 14, color: 'var(--text-body)' } },
        h('thead', null, h('tr', { style: { background: 'var(--table-row-hover)' } }, th('N.º', 48), th('Nombre', 220), th('Tipo', 130), th('Secciones'), th('Campos clave', 70, 'right'), th('Opcionales', 70, 'right'), th('Fotos', 56, 'right'), th(h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acciones'), 240))),
        h('tbody', null, filas),
        h('tfoot', null, h('tr', null, h('td', { colSpan: 4, style: { padding: '8px', borderTop: '1.5px solid var(--border-default)', fontWeight: 700, color: 'var(--text-strong)' } }, 'Total · ' + pl(P.length, 'paso', 'pasos') + ' · ' + pl((v.secs || []).length, 'sección', 'secciones')),
          h('td', { 'data-total-clave': String(tot.clave), style: { padding: '8px', borderTop: '1.5px solid var(--border-default)', textAlign: 'right', fontWeight: 700 } }, String(tot.clave)), h('td', { style: { padding: '8px', borderTop: '1.5px solid var(--border-default)', textAlign: 'right', fontWeight: 700 } }, String(tot.opcional)),
          h('td', { style: { padding: '8px', borderTop: '1.5px solid var(--border-default)', textAlign: 'right', fontWeight: 700 } }, String(tot.fotos)), h('td', { style: { borderTop: '1.5px solid var(--border-default)' } })))));
    const cab = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('h2', { id: 'sq-t', style: { margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--text-strong)' } }, 'Secuencia de la app'),
      h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text-body)', maxWidth: 900, textWrap: 'pretty' } }, 'Los pasos que sigue el inspector en la app y qué secciones van en cada uno. El orden es el recomendado: desde el índice el inspector puede avanzar en cualquier orden. La app recibe estos pasos con la versión del formulario; quién llena cada campo se define en Campos («Quién lo llena»).'));
    const roBox = ro ? h('div', { 'data-secuencia-ro': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, minWidth: 0 } }, h('div', { style: { flex: '1 1 420px', minWidth: 0 } }, Alert ? h(Alert, { tone: 'info', size: 'sm' }, p.roTexto) : h('p', null, p.roTexto)),
      p.puedeCrear && Btn ? h(Btn, { variant: 'primary', size: 'md', onClick: p.onCrear }, 'Crear nueva versión') : null) : null;
    if (!tiene(v)) return h('section', { 'data-secuencia-app': 'vacia', 'aria-labelledby': 'sq-t', style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, fontFamily: 'var(--font-brand)', color: 'var(--text-body)' } }, cab, roBox,
      h('div', { role: 'status', 'data-secuencia-vacia': '', style: { padding: 16, border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 } },
        (v.secs || []).length ? 'Esta versión no tiene secuencia de la app: la app muestra las secciones en su orden.' : 'Esta versión no tiene secuencia de la app: es una plantilla por módulos y la app sigue el orden de los módulos. La secuencia se configura en una versión con secciones.'));
    const avisos = !ro && probs.length ? h('div', { 'data-secuencia-problemas': String(probs.length) }, Alert ? h(Alert, { tone: 'warning', size: 'sm' }, h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('strong', null, 'No se puede publicar mientras:'), probs.map((t, i) => h('span', { key: i }, '· ' + t.replace(/^Secuencia de la app: /, ''))))) : null) : null;
    return h('section', { 'data-secuencia-app': '1', 'aria-labelledby': 'sq-t', style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, fontFamily: 'var(--font-brand)', color: 'var(--text-body)' } }, cab, roBox, avisos,
      h('p', { 'aria-live': 'polite', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0 } }, vivo),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start', minWidth: 0 } },
        h('div', { style: { flex: '1 1 640px', display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 } },
          h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, ro ? 'Solo lectura.' : 'Arrastra las secciones entre pasos (o Alt + ↑ / ↓ sobre cada una). Los conteos salen de «Quién lo llena» de cada campo y de las fotos de la sección.'),
          tabla, ro ? null : h('div', null, Btn ? h(Btn, { variant: 'secondary', size: 'sm', onClick: agregar }, 'Agregar paso') : null)),
        h(Previa, { version: v, vista, setVista })));
  }
  // Vista previa: la barra de pasos y el índice como los verá el inspector (maqueta v2).
  function Previa(p) { const v = p.version, P = pasos(v), g = grupos(v), vi = p.vista, cur = Math.min(Math.max(1, vi.paso), Math.max(1, P.length)), q = P[cur - 1] || null, gx = g.G[cur - 1] || { secs: [] }, N = NS(), Badge = N.Badge;
    const navy = '#0B1E3A', btn = (t, on, dis, pressed) => h('button', { type: 'button', onClick: on, disabled: dis, 'aria-pressed': pressed, style: { height: 32, padding: '0 12px', border: '1.5px solid var(--color-brand)', borderRadius: 'var(--radius-pill)', background: pressed === 'true' ? 'var(--color-brand)' : '#FFFFFF', color: pressed === 'true' ? '#FFFFFF' : 'var(--color-brand)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: dis ? 'not-allowed' : 'pointer', opacity: dis ? 0.5 : 1 } }, t);
    const ramos = (s) => { const r = (s.incluye && s.incluye.tipo === 'condicion' && Array.isArray(s.incluye.ramos)) ? s.incluye.ramos : []; return r.length ? r[0] : ''; };
    const barra = h('div', { 'aria-hidden': 'true', style: { display: 'flex', gap: 4, padding: '10px 14px 4px' } }, P.map((x, i) => h('span', { key: i, style: { flex: '1 1 0', height: 4, borderRadius: 2, background: i + 1 < cur ? '#1F9D55' : i + 1 === cur ? 'var(--color-brand)' : 'var(--neutral-200)' } })));
    const eyebrow = h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6, padding: '2px 14px 8px', fontSize: 10.5, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--text-muted)' } },
      h('span', { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, vi.indice ? 'Índice' : 'Paso ' + cur + ' de ' + P.length + ' · ' + (q ? q.nombre : '')), h('span', { style: { color: 'var(--color-brand)', flex: 'none' } }, 'Índice ▾'));
    const tarjeta = (kids, k) => h('div', { key: k, style: { margin: '0 10px 8px', padding: '10px 12px', background: '#FFFFFF', borderRadius: 12, boxShadow: '0 1px 2px rgba(11,46,89,.08)' } }, kids);
    let cuerpo;
    if (vi.indice) { const items = []; g.G.forEach((x) => { const t = x.p.tipo, n = x.p.n; if (t === 'secciones' && x.secs.length > 1 && n !== 1 && n !== 2) x.secs.forEach((s) => items.push({ n, t: s.label, r: ramos(s) })); else items.push({ n, t: x.p.nombre + (t === 'mapa' ? ' · lote y huellas' : t === 'linderos' ? ' · por lado' : x.secs.length > 1 ? ' · ' + pl(x.secs.length, 'sección', 'secciones') : ''), r: '' }); });
      cuerpo = tarjeta([h('div', { key: 't', style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Índice de la inspección'), h('div', { key: 's', style: { fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 6 } }, 'Recomendado en este orden; puedes adelantar cualquier sección'),
        h('ol', { key: 'l', 'data-previa-indice': String(items.length), style: { listStyle: 'none', margin: 0, padding: 0 } }, items.map((it, i) => h('li', { key: i, style: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderTop: i ? '1px solid var(--border-subtle)' : 0, fontSize: 12.5, color: 'var(--text-strong)' } },
          h('span', { 'aria-hidden': 'true', style: { flex: 'none', width: 18, height: 18, borderRadius: '50%', border: '1.5px solid var(--neutral-300)' } }), h('span', { style: { flex: 1, minWidth: 0, fontWeight: 600 } }, it.n + ' · ' + it.t), it.r ? h('span', { style: { flex: 'none', fontSize: 10.5, fontWeight: 700, padding: '1px 6px', borderRadius: 6, background: 'var(--surface-subtle)', color: 'var(--text-body)' } }, it.r) : null)))], 'i'); }
    else if (!q) cuerpo = tarjeta(h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Sin pasos'), 'v');
    else { const T = q.tipo, ls = gx.secs.map((s) => { const c = conteo(v, [s]); return h('li', { key: s.id, style: { display: 'flex', flexDirection: 'column', gap: 2, padding: '7px 0', borderTop: '1px solid var(--border-subtle)' } },
        h('span', { style: { display: 'flex', justifyContent: 'space-between', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, h('span', { style: { minWidth: 0 } }, s.label), ramos(s) ? h('span', { style: { flex: 'none', fontSize: 10.5, fontWeight: 700, padding: '1px 6px', borderRadius: 6, background: 'var(--surface-subtle)' } }, ramos(s)) : null),
        h('span', { style: { fontSize: 11.5, color: 'var(--text-muted)' } }, c.clave + ' clave · ' + pl(c.opcional, 'opcional', 'opcionales') + ' · ' + pl(c.fotos, 'foto', 'fotos'))); });
      const nota = T === 'mapa' ? 'El mapa pide el lote y la huella de cada estructura descrita, en su orden.' : T === 'linderos' ? '«Siguiente lindero» lleva hasta el último; solo después aparece «Siguiente sección».' : T === 'cierre' ? 'Al final, el cierre con lo obligatorio que falta y «Enviar».' : 'Cada sección con sus fotos dentro; se avanza sección por sección o se salta desde el índice.';
      const sig = cur < P.length ? (T === 'linderos' ? 'Siguiente lindero' : 'Siguiente: ' + P[cur].nombre) : 'Enviar';
      cuerpo = tarjeta([h('div', { key: 't', style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, q.nombre), h('div', { key: 'n', style: { fontSize: 11.5, lineHeight: 1.4, color: 'var(--text-muted)', margin: '2px 0 4px' } }, nota),
        h('ul', { key: 'l', 'data-previa-secciones': String(gx.secs.length), style: { listStyle: 'none', margin: 0, padding: 0 } }, ls),
        h('div', { key: 'b', style: { marginTop: 8, padding: '9px 10px', borderRadius: 10, background: 'var(--color-brand)', color: '#FFFFFF', fontSize: 13, fontWeight: 700, textAlign: 'center' } }, sig)], 'v'); }
    const tel = h('div', { 'data-previa-app': String(cur), role: 'img', 'aria-label': 'Vista previa de la app · ' + (vi.indice ? 'índice' : 'paso ' + cur + ' de ' + P.length + (q ? ', ' + q.nombre : '')), style: { width: 320, maxWidth: '100%', padding: 9, borderRadius: 34, background: '#111827', boxShadow: '0 8px 24px rgba(11,46,89,.18)' } },
      h('div', { style: { borderRadius: 26, overflow: 'hidden', background: 'var(--surface-subtle, #F3F6FA)', minHeight: 520 } },
        h('div', { style: { padding: '14px 14px 10px', background: navy, color: '#FFFFFF' } }, h('div', { style: { fontSize: 15, fontWeight: 700 } }, vi.indice ? 'Índice' : (q ? q.nombre : 'Inspección')), h('div', { style: { fontSize: 11.5, opacity: 0.85 } }, vi.indice ? 'Inspección del predio' : 'Paso ' + cur + ' · ' + (q ? (q.tipo === 'secciones' ? pl(gx.secs.length, 'sección', 'secciones') : tipoL(q.tipo)) : ''))),
        h('div', { style: { padding: '4px 14px', background: '#E7F6EC', color: '#14733C', fontSize: 11, fontWeight: 700 } }, '● En línea · todo guardado'), barra, eyebrow, cuerpo));
    return h('aside', { 'aria-label': 'Vista previa en la app', 'data-secuencia-previa': '', style: { flex: '0 0 340px', maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', minWidth: 0 } },
      h('h3', { style: { margin: 0, alignSelf: 'stretch', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'Así lo verá el inspector'), tel,
      h('div', { role: 'group', 'aria-label': 'Navegar la vista previa', style: { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' } },
        btn('Paso anterior', () => p.setVista({ paso: cur - 1, indice: false }), vi.indice || cur <= 1), btn('Paso siguiente', () => p.setVista({ paso: cur + 1, indice: false }), vi.indice || cur >= P.length), btn('Índice', () => p.setVista({ paso: cur, indice: !vi.indice }), false, vi.indice ? 'true' : 'false'))); }

  W.SiriusQuienLlena = { CATS, catL, quien, opciones, fijo, porQueFijo, poner, cuenta, cumple, mapaCampos, ayuda };
  W.SiriusSecuenciaApp = { __v: 1, TIPOS, tipoL, tiene, pasos, pasoDe, nomPaso, grupos, conteo, revisar, cambios, renumerar };
  W.SiriusQuienLlenaSelector = Selector; W.SiriusSecuenciaAppTab = Tab;
})();
