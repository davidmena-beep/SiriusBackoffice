// SIRIUS · Pestañas accesibles (v1.0 · etapa RG-6e · 17/12/2026).
// Envoltura común del Tabs del sistema de diseño (AseguradoraDelSurDesignSystem_4fbf29.Tabs): todas las pantallas que lo usan la heredan sin cambiar nada,
// ni en su código ni en lo visual. El Tabs del sistema de diseño dibuja botones sin rol; la envoltura agrega, sobre lo que dibuja:
//   · role="tablist" al contenedor (con aria-label si la pantalla lo pasa: ariaLabel) y role="tab", aria-selected, id y aria-controls a cada pestaña;
//   · tabindex móvil (solo la pestaña elegida entra con Tab) y flechas izquierda/derecha, Inicio y Fin para cambiar de pestaña, con el foco en la nueva;
//   · role="tabpanel" y aria-labelledby en el panel: el que la pantalla indique (controls: un id o un id por pestaña) o, si no indica nada,
//     el primer bloque visible que sigue a las pestañas (se omiten los avisos aria-live). Un panel con rol propio conserva su rol y su etiqueta.
// Funciona aunque se cargue antes o después del sistema de diseño, y aunque el sistema de diseño vuelva a asignar Tabs.
(function () {
  const W = window, NSN = 'AseguradoraDelSurDesignSystem_4fbf29', ns = W[NSN] = W[NSN] || {};
  if (ns.__siriusTabs) return;
  let Orig = ns.Tabs, n = 0;
  const salta = (e) => e && (e.getAttribute('aria-live') || e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || (getComputedStyle(e).display !== 'contents' && e.getClientRects().length === 0));
  const panelDe = (wrap) => { let base = wrap, k = 0; while (base && !base.nextElementSibling && k++ < 4) base = base.parentElement; /* el Tabs puede venir envuelto (x-import) */ let e = base && base.nextElementSibling; while (e && salta(e)) e = e.nextElementSibling; return e; };
  function SiriusTabs(props) {
    const R = W.React, ref = R.useRef(null), id = R.useRef(null); if (!id.current) id.current = 'stab-' + (++n);
    const act = props.active || 0, total = (props.tabs || []).length;
    const ir = (i) => { if (i === act || !props.onChange) return; props.onChange(i); setTimeout(() => { const b = ref.current && ref.current.querySelectorAll('[role="tab"]')[i]; if (b) b.focus(); }, 30); };
    const onKey = (e) => { const t = e.target; if (!t || t.getAttribute('role') !== 'tab' || !total) return; let i = null;
      if (e.key === 'ArrowRight') i = (act + 1) % total; else if (e.key === 'ArrowLeft') i = (act - 1 + total) % total; else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = total - 1;
      if (i == null) return; e.preventDefault(); ir(i); };
    R.useLayoutEffect(() => { const w = ref.current, list = w && w.firstElementChild; if (!list) return;
      list.setAttribute('role', 'tablist'); if (props.ariaLabel) list.setAttribute('aria-label', props.ariaLabel);
      const C = props.controls, pid = typeof C === 'string' ? C : null, btns = Array.from(list.children).filter(b => b.tagName === 'BUTTON');
      let panel = null; if (!C) { panel = panelDe(w); if (panel && !panel.id) { panel.id = id.current + '-panel'; } }
      btns.forEach((b, i) => { const on = i === act; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; if (!b.id) b.id = id.current + '-t' + i;
        const ctl = Array.isArray(C) ? C[i] : pid || (panel && panel.id); if (ctl) b.setAttribute('aria-controls', ctl); else b.removeAttribute('aria-controls'); });
      const target = Array.isArray(C) ? document.getElementById(C[act]) : pid ? document.getElementById(pid) : panel;
      if (target && btns[act]) { if (!target.hasAttribute('role')) { target.setAttribute('role', 'tabpanel'); target.dataset.stabRol = '1'; } if (target.dataset.stabRol) target.setAttribute('aria-labelledby', btns[act].id); } }); /* solo se toca el panel que no tenía rol propio */
    const pass = Object.assign({}, props); delete pass.ariaLabel; delete pass.controls;
    return R.createElement('div', { ref, onKeyDown: onKey, 'data-sirius-tabs': '1', style: { display: 'contents' } }, Orig ? R.createElement(Orig, pass) : null);
  }
  Object.defineProperty(ns, 'Tabs', { configurable: true, enumerable: true, get() { return Orig ? SiriusTabs : undefined; }, set(v) { if (v && v !== SiriusTabs) Orig = v; } });
  ns.__siriusTabs = true; W.SiriusTabs = SiriusTabs;
})();
