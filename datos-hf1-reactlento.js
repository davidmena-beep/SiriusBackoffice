// SIRIUS · Escena informereactlento (v1.0 · etapa HF-1 · 11/12/2026): React tardío para sirius-completar.js y sirius-completado.js.
// Se carga justo antes de esos dos módulos. Durante REACT_LENTO_MS, window.React no existe para el código de esos archivos (como cuando el CDN todavía no
// lo entregó: support.js lo carga de forma asíncrona); el resto de la página lo ve igual. A los REACT_LENTO_MS se devuelve para todos y queda la marca
// window.__sirReactLento { devueltoMs }. Sin la escena, no hace nada.
(function () {
  let esc = ''; try { esc = new URLSearchParams(location.search).get('escena') || ''; } catch (e) { /* sin URL */ }
  if (esc !== 'informereactlento') return;
  const REACT_LENTO_MS = 2000, MODULOS = /sirius-completa(r|do)\.js/, t0 = Date.now(); let real = window.React;
  const oculto = () => Date.now() - t0 < REACT_LENTO_MS && MODULOS.test(String(new Error().stack || ''));
  Object.defineProperty(window, 'React', { configurable: true, enumerable: true, get() { return oculto() ? undefined : real; }, set(v) { real = v; } });
  window.__sirReactLento = { desde: t0, devueltoMs: null };
  setTimeout(() => { const r = real; delete window.React; if (r) window.React = r; window.__sirReactLento.devueltoMs = Date.now() - t0; }, REACT_LENTO_MS);
})();
