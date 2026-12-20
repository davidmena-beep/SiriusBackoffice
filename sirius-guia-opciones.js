// SIRIUS · Guía de opciones de un campo (v1.0 · etapa RG-10a · 19/12/2026 · SQL 230 · app V8.9).
// La base guarda en el campo de Formularios field.optsAyuda = { "<opción>": "<texto>", "_nota": "<texto>" } con la explicación de cada opción y una nota general.
// La app la muestra con un «?» junto al nombre del campo y bajo la opción elegida; el Back-office hace lo mismo al completar el informe.
// · SiriusGuiaOpciones = { MAX, tiene(ayuda), texto(ayuda, valor), nota(ayuda), filas(ayuda, opciones), limpiar(ayuda, opciones) }
//     filas: una por opción vigente (con su texto o vacío) y, al final, las claves de opciones que ya no existen pero tienen texto («Opción retirada»).
//     limpiar: deja solo los textos no vacíos (recortados a MAX), conserva las retiradas solo si tienen texto y devuelve undefined si todo queda vacío (se borra la clave).
// · SiriusGuiaBoton { id, etiqueta, ayuda }: el «?» junto al nombre del campo (abre y cierra la guía completa; aria-expanded y aria-controls).
// · SiriusGuiaTexto { id, ayuda, valor, opciones }: bajo la opción elegida, su descripción; con la guía abierta, todas las opciones y la nota general.
(function () {
  const W = window; if (W.SiriusGuiaOpciones) return;
  const h = function () { return W.React.createElement.apply(null, arguments); }, R = () => W.React;
  const sd = (x) => String(x == null ? '' : x), MAX = 300;
  const G = { MAX };
  G.tiene = (a) => !!a && typeof a === 'object' && Object.keys(a).some((k) => sd(a[k]).trim() !== '');
  G.texto = (a, v) => { if (!a || v == null || v === '') return ''; const L = Array.isArray(v) ? v : [v]; return L.map((x) => sd(a[sd(x)]).trim()).filter(Boolean).join(' · '); };
  G.nota = (a) => (a ? sd(a._nota).trim() : '');
  G.filas = (a, opts) => { const A = a || {}, O = (opts || []).map(sd); return O.map((o) => ({ op: o, t: sd(A[o]), retirada: false })).concat(Object.keys(A).filter((k) => k !== '_nota' && O.indexOf(k) < 0 && sd(A[k]).trim() !== '').map((k) => ({ op: k, t: sd(A[k]), retirada: true }))); };
  G.limpiar = (a, opts) => { const A = a || {}, O = (opts || []).map(sd), out = {}; Object.keys(A).forEach((k) => { const t = sd(A[k]).slice(0, MAX); if (t.trim() === '') return; out[k] = t; /* opción vigente, nota o retirada con texto */ }); void O; return Object.keys(out).length ? out : undefined; };
  // Estado abierto/cerrado de cada guía (compartido entre el «?» y el texto bajo la opción).
  const ABIERTA = {}, OY = [], avisar = () => OY.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } });
  const usar = () => { const s = R().useState(0), set = s[1]; R().useEffect(() => { const f = () => set((x) => x + 1); OY.push(f); return () => { const i = OY.indexOf(f); if (i >= 0) OY.splice(i, 1); }; }, []); };
  G.abrir = (id, on) => { ABIERTA[id] = on == null ? !ABIERTA[id] : !!on; avisar(); };
  function Boton(p) { usar(); if (!G.tiene(p.ayuda)) return null; const id = sd(p.id), on = !!ABIERTA[id];
    return h('button', { type: 'button', 'data-guia-boton': id, 'aria-expanded': on ? 'true' : 'false', 'aria-controls': 'guia-' + id, 'aria-label': (on ? 'Ocultar' : 'Ver') + ' la guía de opciones de ' + sd(p.etiqueta), title: 'Guía de opciones', onClick: () => G.abrir(id),
      style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, padding: 0, border: '1.5px solid var(--color-brand)', borderRadius: 10, background: on ? 'var(--color-brand)' : '#FFFFFF', color: on ? '#FFFFFF' : 'var(--color-brand)', fontFamily: 'var(--font-brand)', fontSize: 12, fontWeight: 700, lineHeight: 1, cursor: 'pointer', flex: 'none' } }, '?'); }
  function Texto(p) { usar(); const a = p.ayuda; if (!G.tiene(a)) return null; const id = sd(p.id), on = !!ABIERTA[id], t = G.texto(a, p.valor), F = G.filas(a, p.opciones || Object.keys(a).filter((k) => k !== '_nota')).filter((x) => x.t.trim() || !x.retirada), nota = G.nota(a), sel = (Array.isArray(p.valor) ? p.valor : [p.valor]).map(sd);
    return h('div', { 'data-guia-texto': id, style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      t ? h('span', { 'data-guia-elegida': '', role: 'note', style: { fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)', padding: '6px 10px', borderLeft: '3px solid var(--color-brand)', background: 'var(--color-brand-wash, #EAF7FC)', borderRadius: 'var(--radius-sm)', textWrap: 'pretty' } }, t) : null,
      on ? h('div', { id: 'guia-' + id, 'data-guia-lista': '', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF' } },
        h('strong', { style: { fontSize: 13, color: 'var(--text-strong)' } }, 'Guía de opciones'),
        h('dl', { style: { margin: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, F.filter((x) => x.t.trim()).map((x) => h('div', { key: x.op, style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('dt', { style: { fontSize: 13, fontWeight: 700, color: sel.indexOf(x.op) >= 0 ? 'var(--color-brand)' : 'var(--text-strong)' } }, x.op + (sel.indexOf(x.op) >= 0 ? ' · elegida' : '')), h('dd', { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)', textWrap: 'pretty' } }, x.t)))),
        nota ? h('p', { 'data-guia-nota': '', style: { margin: 0, fontSize: 12, lineHeight: 1.45, color: 'var(--text-muted)', textWrap: 'pretty' } }, nota) : null) : null); }
  W.SiriusGuiaOpciones = G; W.SiriusGuiaBoton = Boton; W.SiriusGuiaTexto = Texto;
})();
