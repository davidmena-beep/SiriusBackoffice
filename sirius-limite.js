// SIRIUS · Límite de error común (v1.0 · etapa BX-1 · 02/12/2026)
// Una parte que falla (de la ficha del caso o una pantalla de Administración) no deja la pantalla en blanco: en su lugar se ve
// «No se pudo mostrar esta parte · <motivo corto> · Reintentar» y el resto sigue funcionando. El límite no oculta la falla: la avisa en su lugar
// y registra el detalle en la consola con la parte, el caso y la versión del formulario.
// Lógica (renderVals y sus partes):
//   SiriusLimite.intentar(parte, ctx, fn) → { ok: true, v } o { ok: false, info: { parte, motivo, caso, version } } (ctx: { caso, version }).
//   SiriusLimite.vals(logic, parte, fn) → los valores de fn más { bxOk: true }; si falla, { bxOk: false, bxErr: { parte, motivo, reintentar } }
//     (la pantalla muestra solo el aviso; «Reintentar» la vuelve a dibujar).
//   SiriusLimite.registrar({ parte, caso, version, error }) · SiriusLimite.corto(error).
// Vista (componente de React): <x-import component-from-global-scope="SiriusLimite" from="./sirius-limite.js" parte="Informe" caso="…" version="…"
//   error="{{ … }}" clave="{{ … }}" probar-falla="{{ … }}">…</x-import>: con error (de la lógica) muestra el aviso; si no, dibuja lo de adentro y, si eso falla al dibujarse,
//   muestra el aviso en su lugar. «Reintentar» vuelve a dibujar lo de adentro; al cambiar «clave» (p. ej. la pestaña), el límite se reinicia.
(function () {
  if (window.SiriusLimite) return;
  const corto = (e) => { let m = String((e && e.message) || e || 'Error desconocido').split('\n')[0].trim(); if (m.length > 140) m = m.slice(0, 137) + '…'; return m || 'Error desconocido'; };
  // Cada falla se registra una vez (parte, caso, versión y motivo) hasta que alguien pide «Reintentar» (olvidar): la ficha se vuelve a dibujar muchas veces.
  let vistos = {}; const olvidar = () => { vistos = {}; };
  const registrar = (o) => { const k = [o.parte, o.caso, o.version, corto(o.error)].join('|'); if (vistos[k]) return; vistos[k] = true; try { console.error('[SIRIUS] No se pudo mostrar «' + (o.parte || 'una parte') + '»' + (o.caso ? ' · caso ' + o.caso : '') + (o.version ? ' · versión ' + o.version : '') + ' · ' + corto(o.error), o.error); } catch (er) { /* la consola no está disponible */ } };
  const intentar = (parte, ctx, fn) => { try { return { ok: true, v: fn() }; } catch (e) { const x = ctx || {}; registrar({ parte, caso: x.caso, version: x.version, error: e }); return { ok: false, v: null, info: { parte, motivo: corto(e), caso: x.caso || '', version: x.version || '' } }; } };
  const vals = (logic, parte, fn) => { const r = intentar(parte, null, fn); if (r.ok) return Object.assign({}, r.v || {}, { bxOk: true, bxErr: null });
    return { bxOk: false, bxErr: Object.assign(r.info, { reintentar: () => { olvidar(); try { logic.setState((s) => ({ __bxN: ((s && s.__bxN) || 0) + 1 })); } catch (er) { /* sin estado */ } } }) }; };
  // El aviso: tarjeta de aviso del sistema de diseño (DEC-317) con «Reintentar».
  function Aviso(p) { const R = window.React, h = R.createElement, NS = window.AseguradoraDelSurDesignSystem_4fbf29 || {};
    const btn = NS.Button ? h(NS.Button, { variant: 'secondary', size: 'sm', onClick: p.onReintentar, 'data-bx-reintentar': p.parte || '' }, 'Reintentar')
      : h('button', { type: 'button', onClick: p.onReintentar, 'data-bx-reintentar': p.parte || '', style: { minHeight: 36, padding: '0 14px', border: '1.5px solid #0B5CAD', borderRadius: 10, background: '#FFFFFF', color: '#0B5CAD', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, cursor: 'pointer' } }, 'Reintentar');
    return h('div', { role: 'alert', 'data-bx-aviso': p.parte || '', 'aria-label': 'No se pudo mostrar ' + (p.parte ? '«' + p.parte + '»' : 'esta parte'), style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 16px', margin: '8px 0', padding: '14px 16px', borderRadius: 'var(--radius-sm, 10px)', border: '1px solid var(--gold-300, #F2D58A)', borderLeft: '4px solid var(--color-warning, #C99A06)', background: 'var(--alert-warning-bg, #FDF3DC)', fontFamily: 'var(--font-brand)', color: 'var(--text-strong, #011E41)', minWidth: 0 } },
      h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--color-warning, #C99A06)', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', style: { flex: 'none' } }, h('path', { d: 'M12 9v4 M12 17h.01 M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z' })),
      h('span', { style: { flex: '1 1 260px', minWidth: 0, fontSize: 14, lineHeight: 1.45 } }, h('strong', null, 'No se pudo mostrar esta parte'), p.parte ? ' («' + p.parte + '»)' : '', ' · ', h('span', { 'data-bx-motivo': '', style: { color: 'var(--text-body, #44516A)' } }, p.motivo || 'Error desconocido')),
      btn); }
  // probarFalla (solo escenas de prueba): un hijo que falla al dibujarse, una vez; «Reintentar» lo quita.
  function Rota(p) { throw new Error('Falla de prueba al dibujar «' + (p.parte || 'la parte') + '»'); }
  let Clase = null;
  const clase = () => { if (Clase) return Clase; const R = window.React;
    Clase = class SiriusLimiteBorde extends R.Component {
      constructor(p) { super(p); this.state = { err: null, n: 0, clave: p.clave, probada: false }; }
      static getDerivedStateFromError(e) { return { err: e }; }
      static getDerivedStateFromProps(p, s) { return p.clave !== s.clave ? { clave: p.clave, err: null, n: s.n + 1 } : null; }
      componentDidCatch(e) { registrar({ parte: this.props.parte, caso: this.props.caso, version: this.props.version, error: e }); }
      render() { const p = this.props, h = R.createElement, le = p.error;
        if (le) return h(Aviso, { parte: (le && le.parte) || p.parte, motivo: (le && le.motivo) || String(le), onReintentar: () => { olvidar(); if (le && typeof le.reintentar === 'function') le.reintentar(); else if (typeof p.onReintentar === 'function') p.onReintentar(); this.setState((s) => ({ n: s.n + 1 })); } });
        if (this.state.err) return h(Aviso, { parte: p.parte, motivo: corto(this.state.err), onReintentar: () => { olvidar(); if (typeof p.onReintentar === 'function') p.onReintentar(); this.setState((s) => ({ err: null, n: s.n + 1, probada: true })); } });
        return h(R.Fragment, { key: this.state.n }, p.children, p.probarFalla && !this.state.probada ? h(Rota, { parte: p.parte }) : null); } };
    return Clase; };
  function SiriusLimite(props) { return window.React.createElement(clase(), props); }
  SiriusLimite.intentar = intentar; SiriusLimite.olvidar = olvidar; SiriusLimite.vals = vals; SiriusLimite.registrar = registrar; SiriusLimite.corto = corto; SiriusLimite.Aviso = Aviso; SiriusLimite.version = '1.0';
  window.SiriusLimite = SiriusLimite;
})();
