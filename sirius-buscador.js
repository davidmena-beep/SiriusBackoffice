// SIRIUS · Campo con buscador para catálogos y opciones largas (v1.0 · etapa UX-2 · 05/12/2026).
// Un campo de tipo Catálogo u Opción única con más de SiriusCampoBuscador.LIMITE (15) opciones se muestra con este control en vez de un <select>
// (como el buscador de la app del inspector V7f.6): al escribir filtra la lista sin importar mayúsculas ni tildes («sucua» encuentra «Sucúa»;
// primero las que empiezan con lo escrito), se elige con clic o con ↑ ↓ y Enter, y Esc cierra. Solo se guarda un valor de la lista:
// si se escribe otra cosa y se sale, vuelve al valor anterior (si lo escrito coincide con una opción, se elige esa; vacío deja el campo sin valor).
// Un valor guardado que no está en la lista se sigue viendo con el aviso «Fuera del catálogo · por confirmar».
// Accesible: input con role="combobox", aria-expanded, aria-controls, aria-autocomplete="list" y aria-activedescendant sobre la lista (role="listbox"),
// cada opción con role="option" y aria-selected; foco visible en el campo y la opción activa resaltada.
// Props: id, valor, opciones (textos o { v, l }), onElegir(v), disabled, invalid ('true'), req, ariaDescribedby, ariaLabel, placeholder, height, fontSize.
// SiriusCampoBuscador.usar(n) → true si una lista de n opciones va con buscador. SiriusCampoBuscador.norm(texto) → minúsculas sin tildes.
(function () {
  'use strict';
  if (window.SiriusCampoBuscador && window.SiriusCampoBuscador.__v) return;
  const LIMITE = 15;
  const norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const opc = (o) => (o && typeof o === 'object' ? { v: String(o.v), l: String(o.l != null ? o.l : o.v) } : { v: String(o), l: String(o) });
  let seq = 0;
  function Buscador(p) {
    const R = window.React, h = R.createElement;
    const ops = R.useMemo(() => (p.opciones || []).map(opc).filter((o) => o.v !== ''), [p.opciones]);
    const valor = p.valor == null ? '' : String(p.valor), actual = ops.find((o) => o.v === valor), fuera = valor !== '' && !actual;
    const etiqueta = actual ? actual.l : valor;
    const [txt, setTxt] = R.useState(etiqueta), [abierto, setAbierto] = R.useState(false), [act, setAct] = R.useState(-1), [escribio, setEscribio] = R.useState(false);
    const base = R.useRef(null); if (!base.current) base.current = (p.id || 'sb') + '-' + (++seq);
    const listId = base.current + '-lista', inp = R.useRef(null), lista = R.useRef(null);
    R.useEffect(() => { if (!abierto) setTxt(etiqueta); }, [etiqueta]);
    const q = escribio ? norm(txt) : '';
    const fil = R.useMemo(() => { if (!q) return ops; const a = [], b = []; ops.forEach((o) => { const n = norm(o.l); if (n.indexOf(q) === 0) a.push(o); else if (n.indexOf(q) >= 0) b.push(o); }); return a.concat(b); }, [ops, q]);
    R.useEffect(() => { if (!abierto || act < 0 || !lista.current) return; const el = lista.current.querySelector('[data-i="' + act + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }, [act, abierto]);
    const abrir = () => { if (p.disabled || abierto) return; setAbierto(true); setEscribio(false); const i = fil.findIndex((o) => o.v === valor); setAct(i >= 0 ? i : 0); };
    const cerrar = (restaurar) => { setAbierto(false); setEscribio(false); setAct(-1); if (restaurar) setTxt(etiqueta); };
    const elegir = (o) => { setAbierto(false); setEscribio(false); setAct(-1); setTxt(o ? o.l : ''); const nv = o ? o.v : ''; if (nv !== valor && p.onElegir) p.onElegir(nv); };
    const salir = () => { if (!abierto && !escribio) return; const t = norm(txt); if (!escribio) { cerrar(true); return; }
      if (t === '') { elegir(null); return; } const ex = ops.find((o) => norm(o.l) === t || norm(o.v) === t); if (ex) elegir(ex); else cerrar(true); /* otra cosa: vuelve al valor anterior */ };
    const onKey = (e) => { if (p.disabled) return; const n = fil.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!abierto) { abrir(); return; } setAct((i) => n ? (i + 1) % n : -1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (!abierto) { abrir(); return; } setAct((i) => n ? (i <= 0 ? n - 1 : i - 1) : -1); }
      else if (e.key === 'Enter') { if (abierto) { e.preventDefault(); if (act >= 0 && fil[act]) elegir(fil[act]); else if (!escribio) cerrar(true); } }
      else if (e.key === 'Escape') { if (abierto || escribio) { e.preventDefault(); e.stopPropagation(); cerrar(true); } }
 };
    const onChange = (e) => { const t = e.target.value; setTxt(t); setEscribio(true); setAbierto(true); setAct(norm(t) ? 0 : -1); };
    const actId = abierto && act >= 0 && fil[act] ? base.current + '-o-' + act : undefined;
    const alto = p.height || 40, fs = p.fontSize || 14, borde = p.invalid === 'true' ? 'var(--color-danger)' : 'var(--input-outlined-border)';
    const input = h('input', { ref: inp, id: p.id, type: 'text', role: 'combobox', autoComplete: 'off', spellCheck: false, value: txt, disabled: !!p.disabled,
      placeholder: p.placeholder || 'Escribe para buscar', 'aria-label': p.ariaLabel, 'aria-expanded': abierto ? 'true' : 'false', 'aria-controls': listId, 'aria-autocomplete': 'list',
      'aria-activedescendant': actId, 'aria-invalid': p.invalid === 'true' ? 'true' : undefined, 'aria-required': p.req ? 'true' : undefined, 'aria-describedby': [p.ariaDescribedby, fuera ? base.current + '-fuera' : ''].filter(Boolean).join(' ') || undefined,
      'data-sirius-buscador': '', onChange, onKeyDown: onKey, onFocus: () => { try { inp.current && inp.current.select(); } catch (e) { /* sin selección */ } }, onClick: abrir, onBlur: () => setTimeout(salir, 0),
      className: 'sb-in', style: { width: '100%', height: alto, padding: '0 34px 0 10px', border: '1.5px solid ' + borde, borderRadius: 'var(--radius-sm)', background: p.disabled ? 'var(--surface-subtle)' : '#FFFFFF',
        fontFamily: 'var(--font-brand)', fontSize: fs, color: 'var(--text-strong)', boxSizing: 'border-box' } });
    const flecha = h('button', { type: 'button', tabIndex: -1, 'aria-hidden': 'true', disabled: !!p.disabled, onMouseDown: (e) => { e.preventDefault(); if (abierto) cerrar(true); else { abrir(); inp.current && inp.current.focus(); } },
      style: { position: 'absolute', right: 2, top: 2, bottom: 2, width: 30, border: 0, background: 'transparent', cursor: p.disabled ? 'default' : 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
      h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: abierto ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6' })));
    const items = fil.map((o, i) => h('li', { key: o.v, id: base.current + '-o-' + i, 'data-i': i, role: 'option', 'aria-selected': o.v === valor ? 'true' : 'false', onMouseDown: (e) => { e.preventDefault(); elegir(o); }, onMouseMove: () => { if (act !== i) setAct(i); },
      style: { padding: '8px 10px', fontSize: fs, cursor: 'pointer', color: 'var(--text-strong)', background: i === act ? 'var(--color-brand-wash, #E6F6FC)' : 'transparent', boxShadow: i === act ? 'inset 3px 0 0 var(--color-brand)' : 'none', fontWeight: o.v === valor ? 700 : 400 } }, o.l));
    const panel = abierto ? h('ul', { ref: lista, id: listId, role: 'listbox', 'aria-label': p.ariaLabel ? p.ariaLabel + ' · opciones' : 'Opciones', 'data-sirius-buscador-lista': '',
      style: { position: 'absolute', left: 0, right: 0, top: alto + 4, zIndex: 60, maxHeight: 280, overflowY: 'auto', margin: 0, padding: '4px 0', listStyle: 'none', background: '#FFFFFF', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', boxShadow: '0 8px 24px rgba(15,23,42,.16)' } },
      items.length ? items : h('li', { role: 'option', 'aria-disabled': 'true', 'aria-selected': 'false', style: { padding: '8px 10px', fontSize: 13, color: 'var(--text-muted)' } }, 'Sin coincidencias: elige un valor de la lista')) : h('ul', { id: listId, role: 'listbox', hidden: true, 'aria-label': 'Opciones' });
    const vivo = h('span', { 'aria-live': 'polite', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } }, abierto && escribio ? (fil.length === 1 ? '1 opción' : fil.length + ' opciones') : '');
    const aviso = fuera ? h('span', { id: base.current + '-fuera', 'data-sirius-buscador-fuera': '', style: { alignSelf: 'flex-start', padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: 'var(--warning-100, #FFF4D6)', color: 'var(--warning-800, #7A5200)' } }, 'Fuera del catálogo · por confirmar') : null;
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      h('style', null, '.sb-in:focus{border-color:var(--color-brand)!important;outline:none;box-shadow:0 0 0 3px var(--cyan-100)}'),
      h('div', { style: { position: 'relative', minWidth: 0 } }, input, flecha, panel, vivo), aviso);
  }
  Buscador.LIMITE = LIMITE; Buscador.usar = (n) => Number(n) > LIMITE; Buscador.norm = norm; Buscador.__v = '1.0';
  window.SiriusCampoBuscador = Buscador;
})();
