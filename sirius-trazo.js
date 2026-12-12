// SIRIUS · SiriusTrazo: un ícono de trazo (v1.0 · etapa HF-2 · 11/12/2026).
// Pinta <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={d}/></svg> con el trazo que le llega (d) de los mismos
// datos de siempre (markD, d…): las plantillas .dc.html ya no escriben <path d="{{ … }}">, que el navegador lee antes de enlazar y reporta «attribute d: Expected number».
// Props (atributos del x-import): d, size (px, 18 por defecto), stroke-width (2), color (currentColor) y css (el style del <svg> de antes, como texto). Sin d, no pinta nada.
// Como los demás módulos (HF-1), no toca React al cargar: lo lee al pintar.
(function () {
  const W = window;
  const camel = (k) => k.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
  const estilo = (t) => { const o = {}; String(t || '').split(';').forEach((p) => { const i = p.indexOf(':'); if (i < 0) return; const k = p.slice(0, i).trim(), v = p.slice(i + 1).trim(); if (k && v) o[camel(k)] = v; }); return Object.keys(o).length ? o : undefined; };
  const sinPlantilla = (v) => (v == null || /\{\{/.test(String(v)) ? '' : String(v));
  function SiriusTrazo(p) { const R = W.React, d = sinPlantilla(p && p.d); if (!R || !d) return null; const n = Number(p.size) || 18, sw = Number(p.strokeWidth) || 2;
    return R.createElement('svg', { width: n, height: n, viewBox: '0 0 24 24', fill: 'none', stroke: sinPlantilla(p.color) || 'currentColor', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', 'data-trazo': '1' /* para las pruebas */, style: estilo(p.css) },
      R.createElement('path', { d })); }
  W.SiriusTrazo = SiriusTrazo;
})();
