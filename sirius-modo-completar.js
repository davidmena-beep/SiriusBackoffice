// RG-10b (19/12/2026): «Esta sección» y «Todas» del panel Evidencias no se encogen (flex none, 9 px de relleno): con un contador de dos cifras ya no se recortaban a 1280 px.
// RG-4d (14/12/2026): en «Esta sección», los grupos por fila (g.fila) llevan su subtítulo aunque sea uno solo (las fotos de la app de una sección que se repite).
// RG-2b (13/12/2026): en la lista de secciones, los pendientes por fila de las secciones que se repiten (sx.filasPend: hasta 3 y «y N más»).
// AV-3 (05/12/2026): en «Esta sección» del panel Evidencias, grupos con título cuando el Back-office los da (sección de averías: «Fotos de las averías» y «Fotos exteriores (detección de daños)»).
// VD-1 (04/12/2026): en el panel Evidencias, la vista «Todas» suma al final el grupo «Video de 360°» (el de la autoinspección o el de la app del inspector, con su duración y canal) que abre el visor con el reproductor.
// SIRIUS · Modo completar: el informe como área de trabajo (v1.3 · etapa WS-4 · 02/12/2026 · v1.0 en WS-1 · v1.1 en WS-2 · v1.2 en WS-3 · maqueta aprobada por David).
// WS-4: los tres paneles tienen la misma estructura —cabecera fija y cuerpo con su propio desplazamiento— a toda la altura bajo las franjas; en el panel central la cabecera
// (sección, «sección N de M», «Ir al siguiente pendiente») queda fuera del cuerpo ([data-ws-cuerpo]) y nada pasa por detrás de ella ni de las franjas; el cuerpo vuelve arriba al cambiar
// de sección. Los dos paneles laterales usan una sola función, SiriusWsPanel (botón de ícono en la cabecera, franja de 44 px con etiqueta vertical al contraerse, foco que no se pierde);
// SiriusWsSecciones la usa con la lista de secciones y, contraída, con un punto de estado por sección que lleva a ella; SiriusWsEvidencias la usa con las fotos (y la vista normal de Evidencias también).
// WS-3: el encabezado del panel central («Nombre de la sección completo · sección N de M») ya no lleva «‹ anterior» y «siguiente ›» (queda la navegación de abajo; Alt → y
// Alt ← siguen) y lleva a la derecha «Ir al siguiente pendiente (Alt ↓)», que sale de la segunda franja (en su lugar, solo los tres pasos, el avance y un ícono ⌨ con los atajos).
// WS-2: el menú lateral del sistema queda siempre visible (las franjas empiezan a su derecha y siguen su ancho al contraerlo o expandirlo); una sola función
// entra y sale del modo (SiriusWsModo.entrar / .salir) y al salir —por «Salir del modo», la flecha, la bandeja, otro caso u otra pestaña— quita todo lo que el
// modo cambió (marcas, CSS, alto medido, desplazamiento) y avisa onRestablecer para que el Back-office vuelva a medir la cabecera y las pestañas del caso;
// todas las fotos del panel Evidencias (la grande, las miniaturas de «Esta sección» y las de «Todas») abren el visor con anterior y siguiente dentro de su grupo.
// Al completar un informe, la ficha del caso se resume en dos franjas fijas arriba (92 px en total) y el paso «Informe» ocupa el resto de la ventana con tres paneles,
// cada uno con su propio desplazamiento. No cambia ningún dato ni acción: el Back-office pasa los mismos valores y funciones de la barra inferior y de la cabecera.
// · SiriusWsFranjas: franja 1 (← · Caso N · estado · vehículo, placa y modalidad · responsable · «ⓘ Plantilla vN» · Guardar borrador · Completar el informe ·
//   Salir del modo) y franja 2 (pasos como control segmentado · anillo y «N pendientes · X de Y campos» · «Ir al primer pendiente» · atajos). Pone en <body>
//   data-ws y data-ws-paso (el CSS del modo oculta la barra de la aplicación, la cabecera y las pestañas del caso, la tarjeta de la plantilla,
//   «Ver Formulario / Fotos» y la barra inferior) y mide el alto libre de la grilla del informe ([data-ws-grid]) para que nada quede debajo de la ventana.
//   Atajos: Alt → / Alt ← sección siguiente y anterior, Alt ↓ siguiente pendiente (también mientras se escribe); avisa el ancho de la ventana (onAncho).
// · SiriusWsPlantilla: el panel «ⓘ Plantilla vN» (plantilla y versión, responsable del completado con su regla, honorario y «Reasignar…», origen de los datos).
// · SiriusWsSecCab: encabezado del formulario (nombre de la sección, «sección N de M», «‹ anterior» y «siguiente ›»).
// · SiriusWsEvidencias: panel derecho (Esta sección / Todas; la foto grande sigue al campo o a la fila elegida; tira de miniaturas; pantalla completa con F;
//   «Fijar»; se contrae a una franja de 44 px).
(function () {
  'use strict';
  if (window.SiriusWsFranjas) return;
  const R = () => window.React, h = function () { return R().createElement.apply(null, arguments); };
  const SE = () => window.SiriusEvidencias;
  const escribiendo = (t) => { const tag = (t && t.tagName) || ''; return /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || !!(t && t.isContentEditable); };
  const hayDialogo = () => [...document.querySelectorAll('[role=dialog][aria-modal=true],[role=alertdialog]')].some((d) => d.getClientRects().length && getComputedStyle(d).visibility !== 'hidden' && d.getAttribute('aria-hidden') !== 'true');
  const CSS = 'body[data-ws] header[data-barra-app],body[data-ws] [data-cab],body[data-ws] [data-cab-pestanas],body[data-ws] [data-ws-oculto],body[data-ws] [data-cp-barra-fija],body[data-ws] [data-cx-demo],body[data-ws] [data-ws-gp-tit]{display:none!important}' +
    'body[data-ws] main{padding:96px 16px 12px!important;gap:12px!important}' +
    'html[data-ws-paso="inf"],body[data-ws][data-ws-paso="inf"]{overflow:hidden}' +
    'body[data-ws] [data-ws-grid]{height:var(--ws-h,calc(100vh - 112px));align-items:stretch!important;gap:16px!important}' +
    /* WS-4: cada panel de la grilla ocupa todo el alto y no se desplaza él mismo: lo hace su cuerpo, debajo de su cabecera fija */
    'body[data-ws] footer{display:none!important}' +
    'body[data-ws] [data-ws-grid]>*{min-height:0;height:100%;max-height:none!important;position:relative!important;top:auto!important;align-self:stretch!important;overflow:hidden;box-sizing:border-box}' +
    'body[data-ws] [data-ws-grid] [data-ws-panel]{height:100%!important;max-height:none!important}' +
    'body[data-ws] #inf-form-sec{display:flex!important;flex-direction:column!important;padding:0!important;gap:0!important;min-height:0!important;overflow:hidden!important}' +
    'body[data-ws] [data-ws-sec-cab-wrap]{position:static!important;flex:0 0 auto;margin:0!important;padding:7px 20px!important;border-radius:12px 12px 0 0}' +
    'body[data-ws] [data-ws-cuerpo]{display:flex!important;flex-direction:column;gap:12px;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 20px 16px;box-sizing:border-box}' +
    'body[data-ws] [data-cp-sec-nav]{padding-top:12px!important}';
  const btnSt = (prim, dis) => ({ minHeight: 38, padding: '0 16px', borderRadius: 10, border: prim ? '1.5px solid ' + (dis ? '#d5dde7' : 'var(--color-brand, #00A6E6)') : '1.5px solid #0B5CAD', background: prim ? (dis ? '#eef2f6' : 'var(--color-brand, #00A6E6)') : '#FFFFFF', color: prim ? (dis ? 'var(--text-muted)' : '#FFFFFF') : '#0B5CAD', fontFamily: 'var(--font-brand)', fontSize: 14.5, fontWeight: 800, cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap' });
  const kbd = (t) => h('kbd', { 'aria-hidden': 'true', style: { border: '1px solid #b9c7d6', borderRadius: 4, padding: '0 5px', fontSize: 11, lineHeight: '16px', background: '#FFFFFF', color: 'var(--text-muted)', fontFamily: 'var(--font-brand)', fontWeight: 800 } }, t);

  // ---------- Panel «ⓘ Plantilla vN» ----------
  function SiriusWsPlantilla(p) { const s = R().useState(false), ab = s[0], setAb = s[1], ref = R().useRef(null);
    R().useEffect(() => { if (!ab) return undefined; const f = (e) => { if (ref.current && !ref.current.contains(e.target)) setAb(false); }, k = (e) => { if (e.key === 'Escape') setAb(false); }; document.addEventListener('mousedown', f); document.addEventListener('keydown', k); return () => { document.removeEventListener('mousedown', f); document.removeEventListener('keydown', k); }; }, [ab]);
    const L = window.SiriusCompletado && window.SiriusCompletado.Linea;
    return h('span', { ref, style: { position: 'relative', display: 'inline-flex', flex: 'none' } },
      h('button', { type: 'button', 'data-ws-plantilla': '', 'aria-expanded': ab ? 'true' : 'false', 'aria-haspopup': 'dialog', onClick: () => setAb(!ab), title: 'Plantilla, responsable del completado y origen de los datos', style: { display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 12px', border: 'none', borderRadius: 999, background: 'var(--surface-subtle, #eef2f6)', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' } }, h('span', { 'aria-hidden': 'true', style: { fontSize: 15 } }, 'ⓘ'), p.etiqueta || 'Plantilla'),
      ab ? h('div', { role: 'dialog', 'aria-label': 'Plantilla y origen de los datos', 'data-ws-plantilla-panel': '', style: { position: 'absolute', top: 40, right: 0, zIndex: 60, width: 460, maxWidth: 'calc(100vw - 32px)', display: 'flex', flexDirection: 'column', gap: 12, padding: 16, background: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: '0 12px 32px rgba(11,46,89,.18)' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('span', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, 'Plantilla'), h('strong', { style: { fontSize: 15, color: 'var(--text-strong)' } }, p.plantilla || '—'), p.avance ? h('span', { style: { fontSize: 13, color: 'var(--text-body)' } }, p.avance) : null),
        p.resp && L ? h('div', { 'data-ws-resp': '', style: { paddingTop: 10, borderTop: '1px solid var(--border-subtle)' } }, h(L, Object.assign({ mostrarTarifa: true }, p.resp))) : null,
        (p.leyenda || []).length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' } }, h('strong', { style: { fontSize: 13, color: 'var(--text-strong)' } }, 'Origen de los datos'),
          h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5 } }, p.leyenda.map((lg, i) => h('li', { key: i, style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)' } }, h('span', { style: { padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', background: lg.bg, color: lg.fg } }, lg.l), lg.d)))) : null) : null); }

  // ---------- Entrar y salir del modo: una sola función para cada lado ----------
  // entrar(): marca <body> y pone el CSS del modo. salir(): quita todo lo que el modo cambió (marcas de <body> y <html>, CSS, alto medido de la grilla)
  // y deja la ventana arriba; lo llama la franja al desmontarse, sea cual sea el camino de salida.
  const SiriusWsModo = {
    entrar() { document.body.setAttribute('data-ws', '1'); let st = document.getElementById('ws-css'); if (!st) { st = document.createElement('style'); st.id = 'ws-css'; st.textContent = CSS; document.head.appendChild(st); } },
    salir() { document.body.removeAttribute('data-ws'); document.body.removeAttribute('data-ws-paso'); document.documentElement.removeAttribute('data-ws-paso'); const s2 = document.getElementById('ws-css'); if (s2) s2.remove();
      document.querySelectorAll('[data-ws-grid]').forEach((g) => g.style.removeProperty('--ws-h')); try { window.scrollTo(0, 0); } catch (e) { /* nada */ } },
    activo() { return document.body.hasAttribute('data-ws'); } };
  // Ancho del menú lateral del sistema (las franjas empiezan a su derecha).
  const navAncho = () => { const n = document.querySelector('[data-bo-nav]'); if (!n || !n.getClientRects().length) return 0; const r = n.getBoundingClientRect(); return Math.max(0, Math.round(r.right)); };

  // Ícono ⌨ con la lista de atajos al pasar el cursor o al enfocarlo.
  function Atajos() { const s = R().useState(false), ab = s[0], set = s[1];
    const L = [['Alt →', 'sección siguiente'], ['Alt ←', 'sección anterior'], ['Alt ↓', 'ir al siguiente pendiente'], ['F', 'foto en pantalla completa'], ['Esc', 'cierra el visor']];
    return h('span', { style: { position: 'relative', flex: 'none', display: 'inline-flex' }, onMouseEnter: () => set(true), onMouseLeave: () => set(false) },
      h('button', { type: 'button', 'data-ws-atajos': '', 'aria-label': 'Atajos de teclado: ' + L.map((x) => x[0] + ' ' + x[1]).join(', '), 'aria-expanded': ab ? 'true' : 'false', onFocus: () => set(true), onBlur: () => set(false), style: { width: 32, height: 28, border: 'none', borderRadius: 8, background: 'transparent', color: 'var(--text-muted)', fontSize: 18, lineHeight: 1, cursor: 'help' } }, '⌨'),
      ab ? h('div', { role: 'tooltip', 'data-ws-atajos-lista': '', style: { position: 'absolute', top: 32, right: 0, zIndex: 60, minWidth: 250, display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', background: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: 10, boxShadow: '0 12px 32px rgba(11,46,89,.18)', fontSize: 13.5, color: 'var(--text-body)' } },
        h('strong', { style: { fontSize: 13, color: 'var(--text-strong)' } }, 'Atajos'), L.map((x, i) => h('span', { key: i, style: { display: 'flex', alignItems: 'center', gap: 8 } }, kbd(x[0]), x[1]))) : null); }

  // ---------- Franjas fijas ----------
  function SiriusWsFranjas(p) { const f1 = p.f1 || {}, f2 = p.f2 || {}, ref = R().useRef(null), pr = R().useRef(p); pr.current = p;
    const sl = R().useState(navAncho), izq = sl[0], setIzq = sl[1], sw = R().useState(() => window.innerWidth), vw = sw[0], setVw = sw[1];
    const chico = vw - izq < 1140; /* con el menú expandido o en ventanas angostas: botones y textos más cortos para que todo quepa */
    // Entra al montarse y sale al desmontarse (antes de que el Back-office vuelva a medir su cabecera); al salir avisa onRestablecer.
    R().useLayoutEffect(() => { SiriusWsModo.entrar(); return () => { SiriusWsModo.salir(); const f = pr.current.onRestablecer; if (f) f(); }; }, []);
    // El menú lateral sigue visible: las franjas siguen su ancho (contraído o expandido).
    R().useLayoutEffect(() => { const med = () => { setIzq(navAncho()); setVw(window.innerWidth); }; med(); let ro = null; const n = document.querySelector('[data-bo-nav]'); try { if (n && window.ResizeObserver) { ro = new ResizeObserver(med); ro.observe(n); } } catch (e) { ro = null; } window.addEventListener('resize', med); const t = setTimeout(med, 400); return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', med); clearTimeout(t); }; }, []);
    R().useEffect(() => { document.body.setAttribute('data-ws-paso', f2.paso || ''); document.documentElement.setAttribute('data-ws-paso', f2.paso || ''); if (f2.paso === 'inf' && window.scrollY) window.scrollTo(0, 0); });
    // En el paso Informe la ventana no se desplaza: lo hace cada panel (si algo la mueve, vuelve arriba).
    R().useEffect(() => { const s = () => { if (document.body.getAttribute('data-ws-paso') === 'inf' && window.scrollY) window.scrollTo(0, 0); }; window.addEventListener('scroll', s); return () => window.removeEventListener('scroll', s); }, []);
    // Alto libre de la grilla: del borde superior de la grilla al borde inferior de la ventana.
    R().useEffect(() => { const med = () => { const g = document.querySelector('[data-ws-grid]'); if (!g || !g.getClientRects().length) return; const top = g.getBoundingClientRect().top + (window.scrollY || 0); const v = Math.max(320, Math.floor(window.innerHeight - top - 12)); g.style.setProperty('--ws-h', v + 'px'); };
      med(); const t1 = setTimeout(med, 120), t2 = setTimeout(med, 600); window.addEventListener('resize', med); return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', med); }; });
    // Ancho útil (para contraer los paneles en pantallas chicas): la ventana menos lo que el menú lateral ocupa de más sobre su ancho contraído (116 px);
    // con el menú expandido, los paneles se contraen como en una ventana más angosta.
    R().useEffect(() => { if (p.onAncho) p.onAncho(vw - Math.max(0, izq - 116)); }, [vw, izq]);
    // Atajos con Alt (también mientras se escribe en un campo).
    R().useEffect(() => { const k = (e) => { if (!e.altKey || e.ctrlKey || e.metaKey || hayDialogo()) return; const K = e.key;
        if (K === 'ArrowRight' && p.onSecSig) { e.preventDefault(); p.onSecSig(); } else if (K === 'ArrowLeft' && p.onSecAnt) { e.preventDefault(); p.onSecAnt(); } else if (K === 'ArrowDown' && f2.onSiguiente) { e.preventDefault(); f2.onSiguiente(); } };
      document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); });
    const meta = f1.meta || [], pend = f1.pendientes || 0, tot = f2.total || 0, pct = Math.max(0, Math.min(100, f2.pct || 0)), r0 = 13, cc = 2 * Math.PI * r0;
    const sep = h('span', { 'aria-hidden': 'true', style: { color: '#c6d0db' } }, '·');
    const franja1 = h('div', { 'data-ws-franja': '1', style: { height: 52, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', background: '#FFFFFF', borderBottom: '1px solid var(--border-subtle)', minWidth: 0 } },
      h('button', { type: 'button', onClick: () => p.onVolver && p.onVolver(), 'aria-label': 'Volver a la bandeja', title: 'Volver a la bandeja', style: { width: 34, height: 34, flex: 'none', border: 'none', borderRadius: 8, background: 'transparent', fontSize: 20, cursor: 'pointer', color: 'var(--text-strong)' } }, '←'),
      h('h1', { style: { margin: 0, fontSize: 22, fontWeight: 400, color: 'var(--text-strong)', whiteSpace: 'nowrap' } }, 'Caso ' + (f1.caso || '')),
      f1.estado && !chico ? h('span', { 'data-ws-estado': '', style: { padding: '2px 10px', borderRadius: 999, background: 'var(--alert-warning-bg, #fdf3dc)', color: '#7A4F0E', fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap' } }, f1.estado) : null,
      h('span', { style: { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 14, color: 'var(--text-body)' } }, meta.map((m, i) => h(R().Fragment, { key: i }, i ? h('span', { 'aria-hidden': 'true', style: { color: '#c6d0db' } }, ' · ') : null, h('span', { style: { fontWeight: m[2] ? 800 : m[1] >= 700 ? 600 : 400, color: m[2] || m[1] >= 700 ? 'var(--text-strong)' : 'var(--text-body)' } }, m[0])))),
      h(SiriusWsPlantilla, { etiqueta: f1.plantillaCorta, plantilla: f1.plantilla, avance: f1.avance, resp: f1.resp, leyenda: f1.leyenda }),
      h('button', { type: 'button', 'data-ws-guardar': '', onClick: () => f1.onGuardar && f1.onGuardar(), style: Object.assign(btnSt(false), chico ? { padding: '0 12px' } : {}) }, chico ? 'Guardar' : 'Guardar borrador'),
      h('button', { type: 'button', 'data-ws-completar': '', 'aria-disabled': pend ? 'true' : undefined, title: pend ? (pend === 1 ? (f1.motivoFalta || 'Queda 1 pendiente: usa «Ir al primer pendiente»') : (f1.motivoFalta ? f1.motivoFalta + ' · ' : '') + 'Quedan ' + pend + ' pendientes: usa «Ir al primer pendiente»') : undefined, /* AV-2: el motivo corto de la decisión */ onClick: () => { if (!pend && f1.onEnviar) f1.onEnviar(); }, style: Object.assign(btnSt(true, !!pend), chico ? { padding: '0 12px' } : {}) }, f1.etiqueta || 'Completar el informe'),
      h('button', { type: 'button', 'data-ws-salir': '', onClick: () => p.onSalir && p.onSalir(), title: 'Salir del modo: vuelve a la ficha del caso con sus pestañas', 'aria-label': chico ? 'Salir del modo' : undefined, style: Object.assign(btnSt(false), { borderColor: 'var(--border-default)', color: 'var(--text-strong)' }, chico ? { padding: '0 12px' } : {}) }, chico ? '⤢ Salir' : '⤢ Salir del modo'));
    const pasos = f2.pasos || [];
    const franja2 = h('div', { 'data-ws-franja': '2', style: { height: 40, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', background: '#F4F6F9', borderBottom: '1px solid var(--border-subtle)', minWidth: 0 } },
      h('div', { role: 'tablist', 'aria-label': 'Pasos para completar el informe', style: { display: 'flex', flex: 'none', border: '1px solid var(--border-default)', borderRadius: 8, overflow: 'hidden', background: '#FFFFFF' } },
        pasos.map((x) => { const on = !!x.sel; return h('button', { key: x.id, type: 'button', role: 'tab', id: 'ws-paso-' + x.id, 'data-ws-paso': x.id, 'aria-selected': on ? 'true' : 'false', onClick: () => f2.onPaso && f2.onPaso(x.id),
          style: { height: 30, padding: '0 14px', border: 'none', borderLeft: x === pasos[0] ? 'none' : '1px solid var(--border-default)', background: on ? '#0B5CAD' : '#FFFFFF', color: on ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' } },
          x.ok ? '✓ ' : '', x.label /* WS-3: el paso resuelto lleva ✓ también estando activo */, x.ok ? '' : ' · ' + x.sub); })),
      h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, flex: 'none' } },
        h('svg', { width: 30, height: 30, viewBox: '0 0 32 32', 'aria-hidden': 'true' }, h('circle', { cx: 16, cy: 16, r: r0, fill: 'none', stroke: '#e3e9f0', strokeWidth: 4 }), h('circle', { cx: 16, cy: 16, r: r0, fill: 'none', stroke: tot ? 'var(--color-warning, #d99a00)' : 'var(--color-success, #1f7a5c)', strokeWidth: 4, strokeDasharray: (cc * pct / 100) + ' ' + cc, transform: 'rotate(-90 16 16)', strokeLinecap: 'round' })),
        h('span', { 'data-ws-avance': String(tot), title: f2.desglose || undefined, style: { fontSize: 13.5, lineHeight: 1.2, color: 'var(--text-muted)' } }, h('strong', { style: { color: 'var(--text-strong)' } }, tot ? (tot === 1 ? '1 pendiente' : tot + ' pendientes') : 'Todo listo'), f2.avanceTxt && !chico ? ' · ' + f2.avanceTxt : '')),
      h('span', { style: { flex: '1 1 auto' } }),
      h(Atajos, null));
    return h('div', { ref, role: 'region', 'aria-label': 'Modo completar', 'data-ws-franjas': '', style: { position: 'fixed', top: 0, left: izq, right: 0, zIndex: 40, height: 92, display: 'flex', flexDirection: 'column', boxShadow: '0 2px 8px rgba(11,46,89,.06)' } }, franja1, franja2); }

  // ---------- Encabezado del formulario ----------
  // Nombre de la sección completo (si no cabe en una línea, baja a la siguiente: nunca se recorta), «sección N de M» y, a la derecha, «Ir al siguiente pendiente (Alt ↓)»;
  // sin pendientes: «Sin pendientes ✓» deshabilitado.
  function SiriusWsSecCab(p) { const n = p.pend || 0;
    // WS-4: al cambiar de sección el cuerpo del formulario vuelve arriba (la cabecera no se mueve: está fuera del cuerpo).
    R().useLayoutEffect(() => { const c = document.querySelector('[data-ws-cuerpo]'); if (c) c.scrollTop = 0; }, [p.n, p.titulo]);
    return h('div', { 'data-ws-sec-cab': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 12px', minWidth: 0 } },
      h('h2', { 'data-ws-sec-titulo': '', style: { margin: 0, fontSize: 17, fontWeight: 800, lineHeight: 1.25, color: 'var(--text-strong)', minWidth: 0, flex: '0 1 auto', overflowWrap: 'anywhere' } }, p.titulo || ''),
      p.n ? h('span', { style: { fontSize: 14, color: 'var(--text-muted)', whiteSpace: 'nowrap' } }, 'sección ' + p.n + ' de ' + p.m) : null,
      h('span', { style: { flex: '1 1 auto' } }),
      n ? h('button', { type: 'button', 'data-ws-sigpend': String(n), 'aria-keyshortcuts': 'Alt+ArrowDown', onClick: () => p.onSigPend && p.onSigPend(), title: 'Lleva al siguiente campo obligatorio vacío o por confirmar (Alt ↓)', style: { display: 'inline-flex', alignItems: 'center', gap: 8, height: 32, padding: '0 12px', flex: 'none', border: '1.5px solid #0B5CAD', borderRadius: 8, background: '#FFFFFF', color: '#0B5CAD', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' } }, 'Ir al siguiente pendiente', kbd('Alt ↓'))
        : h('button', { type: 'button', 'data-ws-sigpend': '0', disabled: true, 'aria-disabled': 'true', title: 'No quedan campos obligatorios vacíos ni por confirmar', style: { display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 12px', flex: 'none', border: '1.5px solid var(--border-subtle)', borderRadius: 8, background: '#F4F6F9', color: 'var(--color-success, #1f7a5c)', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: 'not-allowed', whiteSpace: 'nowrap' } }, 'Sin pendientes ✓')); }

  // ---------- Panel lateral contraíble (una sola función para Secciones y Evidencias) ----------
  // Abierto: cabecera fija (título, acciones y botón de ícono para contraer) y cuerpo con su propio desplazamiento. Contraído: franja de 44 px con el botón para abrir, la etiqueta vertical
  // y, si hace falta, algo más debajo (los puntos de estado de Secciones). El botón es un <button> (Enter y espacio), con texto para el lector de pantalla y descripción al pasar el cursor;
  // si tenía el foco al contraer o abrir, el foco pasa al botón nuevo.
  if (!document.getElementById('ws-panel-css')) { const st0 = document.createElement('style'); st0.id = 'ws-panel-css'; st0.textContent = '[data-ws-panel] button:focus-visible,[data-ws-panel] input:focus-visible{outline:2px solid var(--color-brand,#00A6E6);outline-offset:2px}'; document.head.appendChild(st0); }
  const chev = (izq) => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: izq ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6' }));
  function SiriusWsPanel(p) { const ab = p.abierto !== false, lado = p.lado === 'izq' ? 'izq' : 'der', nom = String(p.nombre || ''), nl = nom.toLowerCase(), tag = p.tag || 'aside', foco = R().useRef(false), bt = R().useRef(null);
    R().useLayoutEffect(() => { if (foco.current) { foco.current = false; if (bt.current) try { bt.current.focus({ preventScroll: true }); } catch (e) { /* nada */ } } }, [ab]);
    const alt = () => { foco.current = true; setTimeout(() => { foco.current = false; }, 500); if (p.onToggle) p.onToggle(!ab); };
    /* Contraer: Secciones «‹» y Evidencias «›»; abrir: al revés */
    const boton = h('button', { ref: bt, type: 'button', 'data-ws-toggle': ab ? 'contraer' : 'abrir', onClick: alt, 'aria-expanded': ab ? 'true' : 'false', 'aria-controls': p.idCuerpo || undefined, 'aria-label': (ab ? 'Contraer ' : 'Mostrar ') + nl, title: (ab ? 'Contraer ' : 'Mostrar ') + nl,
      style: { width: 32, height: 32, flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm, 8px)', background: '#FFFFFF', cursor: 'pointer', color: 'var(--text-strong)' } }, chev(lado === 'izq' ? ab : !ab));
    const base = { boxSizing: 'border-box', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md, 12px)', background: '#FFFFFF', minWidth: 0 };
    if (!ab) return h(tag, Object.assign({ 'aria-label': p.ariaLabel || nom, 'data-ws-panel': nl, 'data-ws-panel-estado': 'cerrado' }, p.datosCerrado || {}, { style: Object.assign({}, base, { height: '100%', minHeight: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '10px 0', overflow: 'hidden' }) }), boton,
      h('span', { 'aria-hidden': 'true', style: { flex: '0 0 auto', writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' } }, p.etiqueta || nom),
      p.cerrado ? h('div', { 'data-ws-panel-cerrado': '', style: { flex: '1 1 auto', minHeight: 0, width: '100%', overflowY: 'auto', overscrollBehavior: 'contain', display: 'flex', flexDirection: 'column', alignItems: 'center' } }, p.cerrado) : null);
    return h(tag, Object.assign({ 'aria-label': p.ariaLabel || nom, 'data-ws-panel': nl, 'data-ws-panel-estado': 'abierto' }, p.datos || {}, { style: Object.assign({}, base, { height: '100%', maxHeight: p.maxH || 'none', display: 'flex', flexDirection: 'column', overflow: 'hidden' }) }),
      h('div', Object.assign({ 'data-ws-panel-cab': '' }, p.datosCab || {}, { style: Object.assign({ flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 10, padding: '12px 12px 10px 16px', borderBottom: '1px solid var(--border-subtle)', background: '#FFFFFF' }, p.estiloCab || {}) }),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 10 } }, h('div', { style: { flex: '1 1 auto', minWidth: 0, display: 'flex', alignItems: 'center', gap: 10 } }, p.cab), p.acciones || null, boton), p.cabExtra || null),
      h('div', Object.assign({ id: p.idCuerpo || undefined, 'data-ws-panel-cuerpo': '' }, p.datosCuerpo || {}, { style: Object.assign({ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overscrollBehavior: 'contain' }, p.estiloCuerpo || {}) }), p.children)); }

  // ---------- Secciones ----------
  // RG-2b: en una sección que se repite, los pendientes por fila («Lindero Sur › Distancia al colindante»): hasta 3 y «y N más».
  function filasPend(sx) { const L = Array.isArray(sx.filasPend) ? sx.filasPend : []; if (!L.length) return null; const st = { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)', overflowWrap: 'anywhere' };
    return h('span', { 'data-ws-sec-filas': sx.secId || '', style: { display: 'flex', flexDirection: 'column', gap: 1, marginTop: 2 } }, L.slice(0, 3).map((x, i) => h('span', { key: i, style: st }, x)), L.length > 3 ? h('span', { style: st }, 'y ' + (L.length - 3) + ' más') : null); }
  function SiriusWsSecciones(p) { const S = p.secs || [], ab = p.abierto !== false, solo = String(p.solo) === 'true', I = p.idx || {};
    const cabTit = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, h('span', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Secciones'), h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, p.avance || ''));
    const cabExtra = h(R().Fragment, null,
      h('div', { 'aria-hidden': 'true', style: { height: 6, borderRadius: 'var(--radius-pill, 999px)', background: 'var(--neutral-200)', overflow: 'hidden' } }, h('div', { style: { height: '100%', width: p.pct || '0%', background: 'var(--color-brand)' } })),
      h('button', { type: 'button', role: 'switch', 'aria-checked': solo ? 'true' : 'false', onClick: () => p.onSolo && p.onSolo(), style: { display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', textAlign: 'left' } },
        h('span', { 'aria-hidden': 'true', style: { position: 'relative', flex: '0 0 auto', width: 36, height: 20, borderRadius: 'var(--radius-pill, 999px)', background: solo ? 'var(--color-brand)' : 'var(--neutral-300)' } }, h('span', { style: { position: 'absolute', top: 2, left: solo ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#FFFFFF' } })), 'Solo campos por revisar'));
    // Contraída: un punto de estado por sección; un clic lleva a esa sección.
    const puntos = h('ol', { 'data-ws-puntos': '', style: { listStyle: 'none', margin: 0, padding: '2px 0 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 } }, S.map((sx, i) => { const cur = sx.cur === 'true', et = (sx.label || '') + (sx.status ? ' · ' + sx.status : '');
      return h('li', { key: sx.secId || i }, h('button', { type: 'button', 'data-cp-idx-sec': sx.secId, 'data-ws-punto': sx.secId, 'aria-current': sx.cur, 'aria-label': et, title: et, onClick: () => sx.pick && sx.pick(),
        style: { width: 26, height: 26, padding: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '50%', background: cur ? 'var(--color-brand-wash, #E6F6FD)' : 'transparent', cursor: 'pointer' } },
        h('span', { 'aria-hidden': 'true', 'data-cp-dot': '', style: { width: 12, height: 12, borderRadius: '50%', background: sx.color, boxShadow: cur ? '0 0 0 2px var(--color-brand, #00A6E6)' : 'none' } }))); }));
    const lista = h('ol', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 } }, S.map((sx, i) => h('li', { key: sx.secId || i },
      h('button', { type: 'button', 'aria-current': sx.cur, 'data-cp-idx-sec': sx.secId, onClick: () => sx.pick && sx.pick(), style: { width: '100%', display: 'flex', alignItems: 'flex-start', gap: 8, padding: '7px 8px', border: 'none', borderRadius: 'var(--radius-sm, 8px)', background: sx.bg, cursor: 'pointer', fontFamily: 'var(--font-brand)', textAlign: 'left' } },
        sx.icono ? h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: sx.color, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', style: { flex: '0 0 auto', marginTop: 2 } }, h('path', { d: sx.d })) : null,
        sx.dot ? h('span', { 'aria-hidden': 'true', 'data-cp-dot': '', style: { flex: '0 0 auto', width: 10, height: 10, marginTop: 5, borderRadius: '50%', background: sx.color } }) : null,
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 } }, h('span', { style: { fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: 'var(--text-strong)' } }, sx.label), h('span', { style: { fontSize: 12, lineHeight: 1.35, color: sx.scolor } }, sx.status),
          filasPend(sx),
          sx.dot ? h('span', { 'data-cp-idx-fotos': '', style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)', whiteSpace: 'nowrap' } }, sx.fotosTxt) : null)))));
    const dec = I.show ? h('button', { type: 'button', 'data-cp-idx-dec': '', onClick: () => I.ir && I.ir(), style: { width: '100%', display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, padding: '9px 10px', border: '1.5px solid ' + I.bd, borderRadius: 'var(--radius-sm, 8px)', background: I.bg, cursor: 'pointer', fontFamily: 'var(--font-brand)', textAlign: 'left' } },
      h('span', { 'aria-hidden': 'true', style: { width: 9, height: 9, flex: '0 0 auto', borderRadius: '50%', background: I.dot } }), h('span', { style: { display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 } }, h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Criterio y decisión'), h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, I.estado))) : null;
    const todas = p.verTodasShow ? h('label', { 'data-cp-ver-todas': '', style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', cursor: 'pointer' } },
      h('input', { type: 'checkbox', checked: !!p.verTodasChk, onChange: () => p.onVerTodas && p.onVerTodas(), style: { width: 18, height: 18, margin: 0, accentColor: 'var(--color-brand)' } }), 'Ver todas las secciones seguidas') : null;
    return h(SiriusWsPanel, { tag: 'nav', lado: 'izq', nombre: 'Secciones', ariaLabel: 'Secciones del informe', etiqueta: 'Secciones', abierto: ab, onToggle: p.onToggle, maxH: p.maxH, cab: cabTit, cabExtra, cerrado: puntos,
      datos: { 'data-inf-secciones': 'abierto' }, datosCerrado: { 'data-inf-secciones': 'cerrado' }, datosCab: { 'data-inf-sec-cab': '' }, datosCuerpo: { 'data-inf-sec-lista': '' }, estiloCab: { padding: '16px 12px 10px 16px' }, estiloCuerpo: { padding: '8px 16px 16px', display: 'flex', flexDirection: 'column' } },
      lista, dec, todas); }

  // ---------- Evidencias ----------
  function SiriusWsEvidencias(p) { const S = SE(), st = R().useState(0), set = st[1]; R().useEffect(() => S && S.on ? S.on(() => set((x) => x + 1)) : undefined, []);
    const L = S ? S.lista(p.caso) || [] : [], by = {}; L.forEach((e) => { by[e.id] = e; });
    const ids = (p.ids || []).filter((id) => by[id]), vt = R().useState(p.vista || 'sec'), vista = vt[0], setVista = vt[1];
    const fj = R().useState(false), fijo = fj[0], setFijo = fj[1], cs = R().useState(ids[0] || ''), cur = cs[0], setCur = cs[1];
    const curOk = cur && by[cur] ? cur : (ids[0] || (L.find((e) => e.tipo !== 'video') || {}).id || '');
    // WS-5: «Todas» = las secciones en el orden del informe, «Otras fotos» (las del caso que no están en ninguna sección) y el video; el visor recorre esa lista completa.
    const vidsT = L.filter((e) => e.tipo === 'video'), GT = (p.secciones || []).map((sx) => ({ id: sx.id, titulo: sx.label, ids: (sx.ids || []).filter((id) => by[id]) })).filter((g) => g.ids.length)
      .concat([{ id: '__otras', titulo: 'Otras fotos', ids: (p.otras || []).filter((id) => by[id]) }, { id: '__video', titulo: 'Video de 360°', ids: vidsT.map((e) => e.id) }].filter((g) => g.ids.length));
    const nDist = new Set([].concat.apply([], GT.map((g) => g.ids))).size;
    const abrirT = (id, titulo) => { if (!S) return; if (GT.length) S.abrir(p.caso, id, null, { grupos: GT.map((g) => ({ titulo: g.titulo, ids: g.ids })), seccion: titulo || p.seccion || '' }); else S.abrir(p.caso, id, ids.length ? ids : [id]); };
    // La foto sigue a la fila elegida («Ver foto ›» o abrir una fila de la tabla) y al campo elegido, salvo con «Fijar».
    R().useEffect(() => { if (p.sel && by[p.sel] && !fijo) setCur(p.sel); }, [p.sel, p.selN]);
    R().useEffect(() => { if (!fijo) setCur(p.sel && ids.indexOf(p.sel) >= 0 ? p.sel : (ids[0] || '')); }, [ids.join(',')]); /* otra sección: su primera foto (salvo «Fijar») */
    R().useEffect(() => { const M = p.campoFoto || {}; const f = (e) => { if (fijo) return; const t = e.target; if (!t || !t.closest || !t.closest('#inf-form-sec')) return; let el = t, id = ''; while (el && el !== document.body && !id) { if (el.id && M[el.id]) id = M[el.id]; el = el.parentElement; } if (id && by[id]) setCur(id); };
      document.addEventListener('focusin', f); return () => document.removeEventListener('focusin', f); });
    // F: la foto en pantalla completa (no mientras se escribe).
    R().useEffect(() => { const k = (e) => { if (e.ctrlKey || e.metaKey || e.altKey || escribiendo(e.target) || hayDialogo()) return; if ((e.key === 'f' || e.key === 'F') && curOk && S) { e.preventDefault(); abrirT(curOk, ids.indexOf(curOk) >= 0 ? p.seccion : ''); } };
      document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); });
    if (p.abierto === false) return h(SiriusWsPanel, { lado: 'der', nombre: 'Evidencias', etiqueta: 'Evidencias', abierto: false, onToggle: p.onToggle, datosCerrado: { 'data-ws-ev': 'cerrado' } });
    // Cada miniatura abre el visor a pantalla completa con anterior y siguiente dentro de su grupo (la sección), y deja esa foto como la grande.
    const e0 = by[curOk] || null, mini = (e, on, grupo) => h('button', { key: e.id, type: 'button', 'data-ws-mini': e.id, 'aria-pressed': on ? 'true' : 'false', 'aria-label': 'Abrir en pantalla completa · ' + (e.pasoNombre || e.paso) + (e.alertaRumbo ? ' · ' + e.alertaRumbo : '') /* RG-4h */, title: (e.pasoNombre || e.paso) + (e.alertaRumbo ? ' · ' + e.alertaRumbo : '') + ' · pantalla completa', onClick: () => { setCur(e.id); abrirT(e.id, grupo); } /* WS-5: grupo = título del grupo donde se tocó */,
        style: { position: 'relative', padding: 0, border: on ? '3px solid var(--color-brand, #00A6E6)' : '1px solid var(--border-subtle)', borderRadius: 8, overflow: 'hidden', aspectRatio: '4 / 3', background: '#dfe7ef', cursor: 'zoom-in' } }, S ? S.imagen(e, false) : null);
    const seg = (k, t) => h('button', { type: 'button', 'aria-pressed': vista === k ? 'true' : 'false', 'data-ws-ev-vista': k, onClick: () => setVista(k), style: { flex: 'none', height: 32, padding: '0 9px' /* RG-10b: con 40 o más fotos el contador de dos cifras ya no recorta «Esta sección» y «Todas» a 1280 px */, whiteSpace: 'nowrap', border: 'none', background: vista === k ? '#0B5CAD' : '#FFFFFF', color: vista === k ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, cursor: 'pointer' } }, t);
    const grande = e0 ? h('div', { 'data-ws-foto': e0.id, style: { position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '4 / 3', background: '#1f2a3a' } },
      h('button', { type: 'button', onClick: () => abrirT(e0.id, ids.indexOf(e0.id) >= 0 ? p.seccion : ''), 'aria-label': 'Abrir en pantalla completa · ' + (e0.pasoNombre || e0.paso), style: { display: 'block', width: '100%', height: '100%', padding: 0, border: 'none', background: 'transparent', cursor: 'zoom-in' } }, S ? S.imagen(e0, false) : null),
      h('div', { style: { position: 'absolute', left: 8, right: 8, top: 8, display: 'flex', alignItems: 'center', gap: 6 } },
        h('span', { style: { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: 'rgba(14,27,44,.78)', color: '#FFFFFF', borderRadius: 8, padding: '3px 9px', fontSize: 12.5 } }, [e0.pasoNombre || e0.paso, e0.canal].filter(Boolean).join(' · ')),
        h('button', { type: 'button', 'data-ws-fijar': fijo ? '1' : '0', 'aria-pressed': fijo ? 'true' : 'false', onClick: () => setFijo(!fijo), title: fijo ? 'La foto queda quieta; vuelve a tocar para que siga al campo o a la fila' : 'Deja la foto quieta mientras completas otros campos', style: { flex: 'none', height: 28, padding: '0 10px', border: 'none', borderRadius: 999, background: fijo ? 'var(--color-brand, #00A6E6)' : '#FFFFFF', color: fijo ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 12.5, fontWeight: 800, cursor: 'pointer' } }, fijo ? '📌 Fijada' : '📌 Fijar'),
        h('button', { type: 'button', 'data-ws-completa': '', 'aria-keyshortcuts': 'F', onClick: () => abrirT(e0.id, ids.indexOf(e0.id) >= 0 ? p.seccion : ''), title: 'Pantalla completa (F)', style: { flex: 'none', height: 28, padding: '0 10px', border: 'none', borderRadius: 999, background: '#FFFFFF', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 12.5, fontWeight: 800, cursor: 'pointer' } }, '⤢ Pantalla completa'))) : h('div', { style: { padding: 16, borderRadius: 12, background: 'var(--surface-subtle, #f6f8fb)', fontSize: 14, color: 'var(--text-muted)' } }, 'El caso no tiene fotos.');
    /* AV-3: con grupos (la sección de averías), cada grupo con su título: las fotos de las averías y después las fotos exteriores de la detección de daños */
    const gruposT = (p.grupos || []).map((g) => ({ titulo: g.titulo, fila: g.fila, ids: (g.ids || []).filter((id) => by[id]) })).filter((g) => g.ids.length);
    const tira = gruposT.length > 1 || gruposT.some((g) => g.fila) ? h('div', { 'data-ws-tira': '', style: { display: 'flex', flexDirection: 'column', gap: 10 } }, gruposT.map((g) => h('div', { key: g.titulo, 'data-ws-grupo': g.titulo, style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' } }, h('span', null, g.titulo), h('span', null, String(g.ids.length))), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 } }, g.ids.map((id) => mini(by[id], id === curOk, p.seccion || g.titulo))))))
      : ids.length ? h('div', { 'data-ws-tira': '', style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 } }, ids.map((id) => mini(by[id], id === curOk, p.seccion))) : h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Esta sección no tiene fotos de la plantilla.');
    const todas = GT.filter((g) => g.id !== '__video').map((g) => h('div', { key: g.id, 'data-ws-todas-grupo': g.id === '__otras' ? 'otras' : g.id, style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, h('span', null, g.titulo), h('span', null, String(g.ids.length))), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 } }, g.ids.map((id) => mini(by[id], id === curOk, g.titulo))))); /* WS-5: con «Otras fotos» al final */
    // VD-1: el video 360° (autoinspección o app del inspector) no es de ninguna sección del informe: en «Todas» va aparte, al final, con su duración y su canal; abre el mismo visor con el reproductor.
    const vids = L.filter((e) => e.tipo === 'video'), grupoV = vids.length ? h('div', { key: 'video', 'data-ws-video': '', style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, h('span', null, 'Video de 360°'), h('span', null, String(vids.length))), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 } }, vids.map((e) => mini(e, e.id === curOk, 'Video de 360°'))), h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, vids.map((e) => [e.canal, S && S.videoTxt ? S.videoTxt(e) : ''].filter(Boolean).join(' · ')).join(' | '))) : null, todasV = todas.concat(grupoV ? [grupoV] : []);
    return h(SiriusWsPanel, { lado: 'der', nombre: 'Evidencias', abierto: true, onToggle: p.onToggle, datos: { 'data-ws-ev': 'abierto' },
      cab: h(R().Fragment, null, h('h2', { style: { margin: 0, fontSize: 17, fontWeight: 800, color: 'var(--text-strong)' } }, 'Evidencias'), h('span', { 'data-ws-ev-n': String(nDist), style: { fontSize: 14, color: 'var(--text-muted)' } }, String(GT.length ? nDist : L.length)) /* WS-5: fotos distintas de «Todas» (una foto en dos secciones cuenta una vez) */, h('span', { style: { flex: '1 1 auto' } })),
      acciones: h('div', { role: 'group', 'aria-label': 'Qué evidencias ver', style: { display: 'flex', border: '1px solid var(--border-default)', borderRadius: 8, overflow: 'hidden' } }, seg('sec', 'Esta sección'), seg('todas', 'Todas')),
      estiloCab: { padding: '10px 12px 10px 16px' }, estiloCuerpo: { display: 'flex', flexDirection: 'column', gap: 12, padding: 16 } },
      grande, vista === 'sec' ? tira : null,
      h('span', { style: { fontSize: 13, lineHeight: 1.4, color: 'var(--text-muted)' } }, 'La foto sigue al campo o a la fila elegida. «📌 Fijar» la deja quieta mientras completas otros campos. Toca cualquier foto para verla en pantalla completa.'),
      vista === 'todas' ? (todasV.length ? todasV : h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Sin fotos por sección.')) : null); }

  window.SiriusWsModo = SiriusWsModo; window.SiriusWsFranjas = SiriusWsFranjas; window.SiriusWsPlantilla = SiriusWsPlantilla; window.SiriusWsSecCab = SiriusWsSecCab; window.SiriusWsPanel = SiriusWsPanel; window.SiriusWsSecciones = SiriusWsSecciones; window.SiriusWsEvidencias = SiriusWsEvidencias;
})();
