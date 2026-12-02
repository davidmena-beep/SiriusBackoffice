// SIRIUS · Fecha y orden de los «Historial de cambios» (v1.0 · etapa UX-1 · 01/12/2026).
// Una sola función para todos los historiales del sistema (Formularios, Catálogos, Configuración, Motores de IA, Flujo y SLA, Niveles, Usuarios, Campos,
// Notificaciones, Modelos, Garantías y políticas, Documento PDF y los controles del catálogo).
//   SiriusHistorial.leer(texto)   → { ts, y, m, d, hh, mm, hora, resto } o null. Acepta «DD/MM/AA», «DD/MM/AAAA», «DD/MM/AAAA · HH:MM» (también con coma o espacio),
//                                    «AAAA-MM-DD», fecha ISO («AAAA-MM-DDTHH:MM[:SS][Z|±HH:MM]»; con zona se pasa a la hora local) y un objeto Date o un número (ms).
//                                    El año de 2 cifras es 20AA. «resto» es el texto que seguía a la fecha (por ejemplo « · Andrea Salazar»).
//   SiriusHistorial.texto(texto)  → «DD/MM/AAAA · HH:MM» (sin hora si no la trae) más el resto del texto; si no se puede leer, el texto tal cual.
//   SiriusHistorial.ordenar(lista, fechaDe, masRecientes) → copia ordenada; las entradas sin fecha van al final, en su orden; con la misma fecha, el orden de llegada.
//   SiriusHistorial.lista(lista, clave, opciones) → copia ordenada con orden global y la fecha de «clave» ya formateada (lo que usan las pantallas).
//   SiriusHistorial.masRecientes() / alternar() / suscribir(fn): el orden elegido (por omisión, lo más reciente arriba); vale para todos los historiales de la sesión.
//   SiriusHistorialOrden (componente): el botón «Más recientes primero / Más antiguos primero» junto al título del historial; on-change avisa a la pantalla.
(function () {
  'use strict';
  const W = window; if (W.SiriusHistorial && W.SiriusHistorial.__v >= 1) return;
  const two = (n) => (n < 10 ? '0' : '') + n;
  function valida(y, m, d, hh, mm) { if (!(y >= 1900 && m >= 1 && m <= 12 && d >= 1)) return false; if (d > new Date(y, m, 0).getDate()) return false; if (hh != null && (hh > 23 || mm > 59)) return false; return true; }
  function armar(y, m, d, hh, mm, resto) { if (!valida(y, m, d, hh, mm)) return null; const hora = hh != null; return { y, m, d, hh: hora ? hh : 0, mm: hora ? mm : 0, hora, resto: resto || '', ts: new Date(y, m - 1, d, hora ? hh : 0, hora ? mm : 0).getTime() }; }
  function deDate(x, hora) { return isNaN(x) ? null : armar(x.getFullYear(), x.getMonth() + 1, x.getDate(), hora === false ? null : x.getHours(), hora === false ? null : x.getMinutes(), ''); }
  function leer(t) {
    if (t == null || t === '') return null; if (t instanceof Date) return deDate(t); if (typeof t === 'number') return isFinite(t) ? deDate(new Date(t)) : null;
    const s = String(t).trim(); let m;
    // ISO / AAAA-MM-DD, con hora opcional y zona opcional
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?(Z|[+-]\d{2}:?\d{2})?/.exec(s))) {
      if (m[6] && m[4] != null) { const r = deDate(new Date(s.slice(0, m[0].length).replace(' ', 'T'))); if (r) r.resto = s.slice(m[0].length); return r; }
      return armar(+m[1], +m[2], +m[3], m[4] != null ? +m[4] : null, m[5] != null ? +m[5] : null, s.slice(m[0].length)); }
    // DD/MM/AA o DD/MM/AAAA, con hora opcional después de «·», «,», «-» o un espacio
    if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})(?:\s*(?:·|,|-|a las)?\s*(\d{1,2}):(\d{2})(?::\d{2})?)?/.exec(s))) {
      const y = m[3].length === 2 ? 2000 + +m[3] : +m[3]; return armar(y, +m[2], +m[1], m[4] != null ? +m[4] : null, m[5] != null ? +m[5] : null, s.slice(m[0].length)); }
    return null; }
  function formato(f) { return two(f.d) + '/' + two(f.m) + '/' + f.y + (f.hora ? ' · ' + two(f.hh) + ':' + two(f.mm) : ''); }
  function texto(t) { const f = leer(t); return f ? formato(f) + f.resto : (t == null ? '' : String(t)); }
  function ordenar(lista, fechaDe, masRecientes) { const fd = typeof fechaDe === 'function' ? fechaDe : (x) => (x ? x[fechaDe || 'when'] : null), desc = masRecientes !== false;
    const L = (lista || []).map((x, i) => { const f = leer(fd(x)); return { x, i, ts: f ? f.ts : null }; });
    L.sort((a, b) => { if (a.ts == null && b.ts == null) return a.i - b.i; if (a.ts == null) return 1; if (b.ts == null) return -1; if (a.ts !== b.ts) return desc ? b.ts - a.ts : a.ts - b.ts; return a.i - b.i; });
    return L.map((o) => o.x); }
  // Orden elegido: uno para toda la sesión (lo recuerda mientras la página está abierta y, si se puede, en sessionStorage).
  let desc = true; try { const g = W.sessionStorage && W.sessionStorage.getItem('siriusHistorialOrden'); if (g === 'antiguos') desc = false; } catch (e) { /* sin almacenamiento */ }
  const subs = [];
  function masRecientes() { return desc; }
  function fijar(v) { desc = !!v; try { W.sessionStorage && W.sessionStorage.setItem('siriusHistorialOrden', desc ? 'recientes' : 'antiguos'); } catch (e) { /* nada */ } subs.slice().forEach((fn) => { try { fn(desc); } catch (e) { /* nada */ } }); }
  function alternar() { fijar(!desc); return desc; }
  function suscribir(fn) { subs.push(fn); return () => { const i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }; }
  function etiqueta(v) { return (v == null ? desc : v) ? 'Más recientes primero' : 'Más antiguos primero'; }
  // Lista lista para mostrar: ordenada con el orden elegido y con la fecha de «clave» formateada (las demás propiedades no cambian).
  function lista(L, clave, o) { const k = clave || 'when', opt = o || {}, src = opt.fechaDe || k, out = ordenar(L, src, opt.masRecientes != null ? opt.masRecientes : desc);
    return out.map((x) => { if (!x || typeof x !== 'object') return x; const y = Object.assign({}, x); if (k in y) y[k] = texto(y[k]); return y; }); }
  // Botón de orden: control secundario pequeño (DEC-317). Props: on-change (función sin argumentos), id (opcional).
  function SiriusHistorialOrden(p) { const R = W.React, h = R.createElement, [, re] = R.useState(0);
    R.useEffect(() => suscribir(() => re((n) => n + 1)), []);
    const v = desc, lbl = etiqueta(v), otro = etiqueta(!v);
    return h('button', { type: 'button', id: p.id, 'data-hist-orden': v ? 'recientes' : 'antiguos', 'aria-label': 'Orden del historial: ' + lbl + '. Cambiar a ' + otro.toLowerCase(), title: 'Cambiar a ' + otro.toLowerCase(),
      onClick: () => { alternar(); if (typeof p.onChange === 'function') p.onChange(desc); },
      style: { display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 10px', flex: '0 0 auto', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' } },
      h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M7 4v16 M3 8l4-4 4 4 M17 20V4 M13 16l4 4 4-4' })), lbl); }
  W.SiriusHistorial = { __v: 1, leer, texto, formato, ordenar, lista, masRecientes, alternar, fijar, suscribir, etiqueta };
  W.SiriusHistorialOrden = SiriusHistorialOrden;
})();
