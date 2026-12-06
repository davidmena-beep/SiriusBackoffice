// SIRIUS · Campo «Texto largo» (texto de varias líneas) del informe (v1.0 · etapa FM-5b · 05/12/2026).
// Formularios guarda type = 'Texto largo' (como la app del inspector V7f.6 y la base, SQL 148). En el informe es un área de texto de 3 líneas que crece con el
// contenido hasta unas 10 y luego muestra barra; ocupa todo el ancho de la sección. Guarda el texto tal cual, con sus saltos de línea.
// SiriusTextoLargo.vacio(v) → true si no hay texto o solo espacios (así cuenta como «lleno» cualquier texto que no sean solo espacios).
// Props: id, valor, onCambio(texto), onBlur, disabled, invalid ('true'), req, ariaDescribedby, ariaLabel, placeholder, minFilas (3), maxFilas (10).
(function () {
  'use strict';
  if (window.SiriusTextoLargo && window.SiriusTextoLargo.__v) return;
  const LH = 20, PAD = 8, BORDE = 1.5;
  function TextoLargo(p) {
    const R = window.React, h = R.createElement, ref = R.useRef(null), min = p.minFilas || 3, max = p.maxFilas || 10;
    const valor = p.valor == null ? '' : String(p.valor), dis = !!p.disabled;
    const ajustar = () => { const el = ref.current; if (!el) return; const hMin = min * LH + PAD * 2 + BORDE * 2, hMax = max * LH + PAD * 2 + BORDE * 2;
      el.style.height = 'auto'; const sh = el.scrollHeight + BORDE * 2, hh = Math.max(hMin, Math.min(sh, hMax)); el.style.height = hh + 'px'; el.style.overflowY = sh > hMax ? 'auto' : 'hidden'; };
    R.useLayoutEffect(ajustar, [valor]);
    R.useEffect(() => { const f = () => ajustar(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
    return h(R.Fragment, null,
      h('style', null, '.stl-area:focus{border-color:var(--color-brand)!important;outline:none;box-shadow:0 0 0 3px var(--cyan-100)}'),
      h('textarea', { ref, id: p.id, value: valor, rows: min, disabled: dis, placeholder: p.placeholder || '', spellCheck: true, 'data-sirius-texto-largo': '',
        'aria-label': p.ariaLabel, 'aria-required': p.req ? 'true' : undefined, 'aria-invalid': p.invalid === 'true' ? 'true' : undefined, 'aria-describedby': p.ariaDescribedby || undefined, 'aria-multiline': 'true',
        onChange: (e) => { if (p.onCambio) p.onCambio(e.target.value); }, onBlur: (e) => { if (p.onBlur) p.onBlur(e); }, className: 'stl-area',
        style: { display: 'block', width: '100%', minHeight: min * LH + PAD * 2 + BORDE * 2, padding: PAD + 'px 10px', lineHeight: LH + 'px', resize: 'vertical', boxSizing: 'border-box',
          border: BORDE + 'px solid ' + (p.invalid === 'true' ? 'var(--color-danger)' : 'var(--input-outlined-border)'), borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF',
          fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' } }));
  }
  TextoLargo.vacio = (v) => v == null || String(v).trim() === '';
  TextoLargo.__v = '1.0';
  window.SiriusTextoLargo = TextoLargo;
})();
