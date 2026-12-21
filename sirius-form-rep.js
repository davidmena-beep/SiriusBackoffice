// SIRIUS · Formularios: secciones que se repiten, «Se incluye», Grupo, «No se repite» y «Datos para la calificación» (v1.0 · etapa RG-2a · DEC-240 a DEC-244 · SQL 194 · maqueta A;
//   v1.1 · RG-2p · SQL 199: SiriusFormDatoSolicitud, «Dato de la solicitud» de «Cómo se llena» = Solicitud; v1.2 · RG-15a · SQL 247: «Norma que respalda el campo»).
// Tres piezas que Formularios pinta con x-import; todo llega en «datos» y los cambios vuelven por datos.on (Formularios los guarda en la versión abierta con su historial):
//   · SiriusFormSecRep (Propiedades de la sección): «Se repite» No · Filas fijas · Libre y «Se incluye» Siempre · Con condición.
//       Filas fijas: chips que se agregan, renombran (el código se crea al agregar y no cambia), quitan y ordenan (arrastre y Alt+↑/↓); «Nombre de cada fila» (etiqueta).
//       Libre: «Nombre de la fila» (por), «Texto del botón» (agregar), «Mínimo de filas», «Máximo de filas» (vacío = sin máximo) y «Campo que nombra cada fila» (titulo).
//       Pasar a «No» con campos marcados «No se repite» pide confirmar (se quita la marca). Con condición: ramos del caso y campos («es uno de» o «incluye»), unidos por «o»;
//       el texto (incluye.texto) se genera.
//   · SiriusFormCampoRep (Propiedades del campo › General): «Grupo» con sugerencias, «No se repite» (solo en una sección que se repite) y, en un Espejo, «Lee de» con enlace.
//   · SiriusFormCalif (bloque «Datos para la calificación»): na y aplica, pol, factor, alias, ia, unidad, origen y fuente.
//       v1.2 · RG-15a · SQL 247: con origen «Contexto externo», «Norma que respalda el campo» (d.normas: { id, label, texto } de SIRIUS_NORMAS, más «Ninguna»)
//       guarda el id de la norma en «fuente» y muestra su texto como la ayuda que verá el informe; con otro origen sigue el texto libre «Fuente».
// Ninguna regla por nombre de formulario, sección ni campo. Componentes del sistema de diseño: Badge, Button, Switch y Checkbox. No toca React al cargar (HF-1).
(function () {
  const W = window;
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const R = () => W.React;
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const LBL = { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' };
  const AYU = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' };
  const H4 = { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' };
  const inp = (dis) => ({ width: '100%', minWidth: 0, height: 40, padding: '0 10px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', boxSizing: 'border-box' });
  const foco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--color-brand)'; s.boxShadow = '0 0 0 3px var(--cyan-100)'; s.outline = 'none'; };
  const sinFoco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--input-outlined-border)'; s.boxShadow = 'none'; };
  const anillo = (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; };
  const sinAnillo = (e) => { e.currentTarget.style.outline = 'none'; };
  const slug = (s) => String(s || '').toLowerCase().replace(/ñ/g, 'ni').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const unir = (L, y) => L.length <= 1 ? L.join('') : L.slice(0, -1).join(', ') + ' ' + (y || 'o') + ' ' + L[L.length - 1];
  const plural = (s) => { const CI = W.SiriusCxInforme; return CI && CI.plural ? CI.plural(s) : String(s || '') + 's'; };
  const icono = (d, n) => h('svg', { width: n || 14, height: n || 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', style: { flex: '0 0 auto' } }, h('path', { d }));
  let uid = 0; const useId = (p) => { const r = R().useRef(null); if (!r.current) r.current = p + '-' + (++uid); return r.current; };
  const campo = (id, label, ctl, ayuda) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } }, h('label', { htmlFor: id, style: LBL }, label), ctl, ayuda ? h('span', { style: AYU }, ayuda) : null);
  // Control segmentado accesible (radiogroup con flechas), como «Tarjetas | Tabla» de la vista central.
  function Segmento(p) { const L = p.opciones || [], i0 = Math.max(0, L.findIndex((o) => o.v === p.valor)), refs = R().useRef([]);
    const ir = (j) => { const o = L[(j + L.length) % L.length]; if (!o || p.dis) return; p.onCambio(o.v); setTimeout(() => { const b = refs.current[(j + L.length) % L.length]; if (b) b.focus(); }, 0); };
    return h('div', { role: 'radiogroup', 'aria-labelledby': p.labelId, 'data-seg': p.nombre || '', style: { display: 'inline-flex', flexWrap: 'wrap', alignSelf: 'flex-start', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' } },
      L.map((o, j) => { const on = j === i0; return h('button', { key: o.v, type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', tabIndex: on ? 0 : -1, ref: (el) => { refs.current[j] = el; }, disabled: !!p.dis, title: p.dis ? p.disWhy : undefined, onClick: () => { if (!on) p.onCambio(o.v); },
        onKeyDown: (e) => { const k = e.key; if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); ir(j + 1); } else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); ir(j - 1); } }, onFocus: anillo, onBlur: sinAnillo, 'data-seg-op': o.v,
        style: { height: 34, padding: '0 14px', border: 'none', borderLeft: j ? '1.5px solid var(--border-default)' : 'none', background: on ? 'var(--color-brand)' : '#FFFFFF', color: on ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: p.dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', opacity: p.dis && !on ? 0.6 : 1 } }, o.l); })); }
  // Botón pequeño con el motivo en la ayuda cuando no está disponible (Button del sistema de diseño).
  const boton = (txt, o) => { const DS = NS(); return DS.Button ? h(DS.Button, Object.assign({ variant: 'ghost', size: 'sm' }, o), txt) : h('button', { type: 'button', onClick: o.onClick, disabled: !!o.unavailableReason }, txt); };

  // ---------- Filas fijas: chips ----------
  function Chips(p) { const items = p.items || [], ro = p.ro, [edita, setEdita] = R().useState(null), [txt, setTxt] = R().useState(''), [nueva, setNueva] = R().useState(null), [arr, setArr] = R().useState(null), base = useId('chip');
    const cambia = (L) => p.onCambio(L);
    const mover = (i, d) => { const j = i + d; if (j < 0 || j >= items.length) return; const L = items.slice(); const t = L[i]; L[i] = L[j]; L[j] = t; cambia(L); setTimeout(() => { const b = document.getElementById(base + '-' + L[j].cod); if (b) b.focus(); }, 0); };
    const renombra = (i) => { const t = String(txt).trim(); setEdita(null); if (!t || t === items[i].label) return; cambia(items.map((x, k) => k === i ? Object.assign({}, x, { label: t }) : x)); /* el código no cambia al renombrar */ };
    const agrega = () => { const t = String(nueva || '').trim(); setNueva(null); if (!t) return; const usados = items.map((x) => x.cod); let c = slug(t) || 'fila', n = 2; const c0 = c; while (usados.indexOf(c) >= 0) c = c0 + '_' + (n++); cambia(items.concat({ cod: c, label: t })); };
    const quitarWhy = items.length <= 1 ? 'Deja al menos una fila' : '';
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
      h('ul', { 'aria-label': p.aria, 'data-rep-chips': '', style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 } },
        items.map((x, i) => h('li', { key: x.cod, draggable: !ro && edita !== i, 'data-chip': x.cod, onDragStart: (e) => { setArr(i); try { e.dataTransfer.setData('text/plain', x.cod); e.dataTransfer.effectAllowed = 'move'; } catch (er) { /* nada */ } },
          onDragOver: (e) => { if (arr != null && arr !== i) e.preventDefault(); }, onDrop: (e) => { e.preventDefault(); if (arr == null || arr === i) return; const L = items.slice(), m = L.splice(arr, 1)[0]; L.splice(i, 0, m); setArr(null); cambia(L); }, onDragEnd: () => setArr(null),
          style: { display: 'inline-flex', alignItems: 'center', gap: 2, maxWidth: '100%', minHeight: 32, padding: '0 4px 0 12px', border: '1.5px solid ' + (arr === i ? 'var(--color-brand)' : 'var(--border-default)'), borderRadius: 'var(--radius-pill, 999px)', background: '#FFFFFF', cursor: ro ? 'default' : 'grab' } },
          edita === i ? h('input', { 'aria-label': 'Nombre de la fila ' + x.label, value: txt, autoFocus: true, onChange: (e) => setTxt(e.target.value), onBlur: () => renombra(i), onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); renombra(i); } else if (e.key === 'Escape') { e.preventDefault(); setEdita(null); } },
              style: { width: Math.max(6, String(txt).length + 1) + 'ch', maxWidth: 220, height: 26, border: 'none', outline: 'none', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', background: 'transparent' } })
            : h('button', { type: 'button', id: base + '-' + x.cod, 'data-chip-cod': x.cod, title: 'Código: ' + x.cod + (ro ? '' : ' · Enter para renombrar · Alt+↑/↓ para ordenar'), 'aria-label': x.label + ' (código ' + x.cod + ')' + (ro ? '' : '. Enter para renombrar; Alt más flechas para ordenar'), disabled: false,
                onClick: () => { if (ro) return; setTxt(x.label); setEdita(i); }, onKeyDown: (e) => { if (ro) return; if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) { e.preventDefault(); mover(i, -1); } else if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) { e.preventDefault(); mover(i, 1); } },
                onFocus: anillo, onBlur: sinAnillo, style: { padding: 0, border: 'none', background: 'transparent', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', cursor: ro ? 'default' : 'text', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 200 } }, x.label),
          ro ? h('span', { style: { width: 8 } }) : h('button', { type: 'button', 'aria-label': 'Quitar la fila ' + x.label + (quitarWhy ? ' (no disponible: ' + quitarWhy + ')' : ''), 'aria-disabled': quitarWhy ? 'true' : undefined, title: quitarWhy || 'Quitar la fila ' + x.label, 'data-chip-quitar': x.cod,
              onClick: () => { if (quitarWhy) return; cambia(items.filter((_, k) => k !== i)); }, onFocus: anillo, onBlur: sinAnillo,
              style: { width: 24, height: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 0, border: 'none', borderRadius: '50%', background: 'transparent', color: quitarWhy ? 'var(--neutral-400)' : 'var(--text-strong)', cursor: quitarWhy ? 'not-allowed' : 'pointer' } }, icono('M6 6l12 12 M18 6 6 18', 13)))),
        ro ? null : h('li', { key: '+' }, nueva != null ? h('input', { 'aria-label': 'Nombre de la fila nueva', value: nueva, autoFocus: true, placeholder: 'Nombre de la fila', onChange: (e) => setNueva(e.target.value), onBlur: agrega, onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); agrega(); } else if (e.key === 'Escape') { e.preventDefault(); setNueva(null); } },
            style: { width: 160, height: 32, padding: '0 12px', border: '1.5px solid var(--color-brand)', borderRadius: 'var(--radius-pill, 999px)', fontFamily: 'var(--font-brand)', fontSize: 13, outline: 'none' } })
          : h('button', { type: 'button', 'data-chip-agregar': '', onClick: () => setNueva(''), onFocus: anillo, onBlur: sinAnillo, style: { display: 'inline-flex', alignItems: 'center', gap: 4, height: 32, padding: '0 12px', border: '1.5px dashed var(--border-default)', borderRadius: 'var(--radius-pill, 999px)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, color: 'var(--text-link)', cursor: 'pointer' } }, icono('M12 5v14 M5 12h14', 13), 'Agregar fila'))),
      ro ? null : h('span', { style: AYU }, 'Toca una fila para renombrarla (su código no cambia); arrástrala o usa Alt+↑/↓ para ordenarla.')); }

  // Texto de «Se incluye» a partir de sus reglas (incluye.texto).
  function textoIncluye(inc, etq) { if (!inc || inc.tipo !== 'condicion') return 'Siempre'; const P = []; if ((inc.ramos || []).length) P.push('el caso incluye ' + unir(inc.ramos, 'o'));
    (inc.campos || []).forEach((c) => { if (!c || !c.k) return; P.push((etq(c.k) || c.k) + (c.op === 'incluye' ? ' incluye ' : ' es uno de ') + ((c.vals || []).length ? c.vals.join(', ') : '…')); });
    return P.length ? 'Solo si ' + P.join(' o ') : 'Sin condiciones: la sección no se incluye en ningún caso'; }

  // ---------- Propiedades de la sección ----------
  function SiriusFormSecRep(p) { if (!R()) return null; const [pide, setPide] = R().useState(false), memo = R().useRef({}), idR = useId('sp-rep'), idI = useId('sp-inc'); /* los hooks, antes de cualquier salida */
    const d = p && p.datos; if (!d || typeof d !== 'object' || !d.on) return null; const DS = NS(), ro = !!d.ro, rep = d.rep && (d.rep.tipo === 'fijo' || d.rep.tipo === 'libre') ? d.rep : null, modo = rep ? rep.tipo : 'no';
    if (rep) memo.current[rep.tipo] = rep;
    const tcampos = d.camposTexto || [], CC = d.camposCond || [], etq = (k) => (CC.find((c) => c.k === k) || {}).l;
    const nuevoRep = (t) => { if (memo.current[t]) return memo.current[t]; const por = String(d.porSugerido || 'fila'); return t === 'fijo' ? { tipo: 'fijo', items: [{ cod: 'fila_1', label: 'Fila 1' }], etiqueta: '' } : { tipo: 'libre', por, prefijo: slug(por).slice(0, 4) || 'fila', agregar: 'Agregar ' + por, min: 1, max: null, titulo: '' }; };
    const pon = (t) => { if (t === modo) return; if (t === 'no') { if (d.nNoRepite > 0) { setPide(true); return; } d.on.rep(null, false); return; } setPide(false); d.on.rep(nuevoRep(t), false); };
    const setR = (patch) => d.on.rep(Object.assign({}, rep, patch), false);
    let cuerpoRep = null;
    if (modo === 'fijo') cuerpoRep = h('div', { 'data-sp-fijas': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      h('span', { style: AYU }, 'Filas fijas: siempre las mismas, en este orden. Libre: quien completa agrega las que necesite (por ejemplo, edificaciones).'),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('span', { style: LBL }, 'Filas'), h(Chips, { items: rep.items || [], ro, aria: 'Filas de ' + (d.label || 'la sección'), onCambio: (L) => setR({ items: L }) })),
      campo(idR + '-etq', 'Nombre de cada fila', h('input', { id: idR + '-etq', value: rep.etiqueta || '', disabled: ro, placeholder: 'Ej. Lindero', onChange: (e) => setR({ etiqueta: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) }), 'Se antepone al nombre de la fila en los pendientes: «' + ((rep.etiqueta || 'Fila') + ' ' + (((rep.items || [])[0] || {}).label || '')).trim() + ' › …».'));
    if (modo === 'libre') { const mx = rep.max == null || rep.max === '' ? '' : String(rep.max);
      cuerpoRep = h('div', { 'data-sp-libre': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
        h('span', { style: AYU }, 'Libre: quien completa agrega las filas que necesite, con el botón de abajo.'),
        campo(idR + '-por', 'Nombre de la fila', h('input', { id: idR + '-por', value: rep.por || '', disabled: ro, placeholder: 'Ej. edificación', onChange: (e) => { const v = e.target.value, auto = !rep.agregar || rep.agregar === 'Agregar ' + (rep.por || ''); setR(Object.assign({ por: v }, auto ? { agregar: 'Agregar ' + v } : {})); }, onFocus: foco, onBlur: sinFoco, style: inp(ro) })),
        campo(idR + '-btn', 'Texto del botón', h('input', { id: idR + '-btn', value: rep.agregar || '', disabled: ro, onChange: (e) => setR({ agregar: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) })),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10 } },
          campo(idR + '-min', 'Mínimo de filas', h('input', { id: idR + '-min', type: 'number', min: 0, inputMode: 'numeric', value: String(rep.min == null ? 0 : rep.min), disabled: ro, onChange: (e) => { const n = Math.max(0, parseInt(e.target.value, 10) || 0); setR({ min: n }); }, onFocus: foco, onBlur: sinFoco, style: inp(ro) })),
          campo(idR + '-max', 'Máximo de filas', h('input', { id: idR + '-max', type: 'number', min: 1, inputMode: 'numeric', value: mx, placeholder: 'Sin máximo', disabled: ro, onChange: (e) => { const t = String(e.target.value).trim(), n = parseInt(t, 10); setR({ max: t === '' || !(n > 0) ? null : n }); }, onFocus: foco, onBlur: sinFoco, style: inp(ro) }))),
        rep.max != null && rep.max !== '' && Number(rep.max) < Number(rep.min || 0) ? h('span', { role: 'alert', style: { fontSize: 13, color: 'var(--color-danger)' } }, 'El máximo no puede ser menor que el mínimo.') : null,
        campo(idR + '-tit', 'Campo que nombra cada fila', h('select', { id: idR + '-tit', value: rep.titulo || '', disabled: ro, onChange: (e) => setR({ titulo: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) },
          [h('option', { key: '', value: '' }, 'Ninguno')].concat(tcampos.map((c) => h('option', { key: c.k, value: c.k }, c.l)))), rep.titulo ? 'Cada fila toma el valor de este campo como título.' : 'Las filas se llaman «' + (rep.por ? rep.por.charAt(0).toUpperCase() + rep.por.slice(1) : 'Fila') + ' 1», «… 2»…')); }
    const confirma = pide ? h('div', { role: 'alertdialog', 'aria-labelledby': idR + '-q', 'data-sp-confirmar': '', style: { display: 'flex', flexDirection: 'column', gap: 10, padding: '12px 14px', borderRadius: 'var(--radius-sm)', background: 'var(--alert-warning-bg, #FDF3DC)' } },
      h('span', { id: idR + '-q', style: { fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' } }, '¿Dejar de repetir la sección? ' + (d.nNoRepite === 1 ? '1 campo tiene' : d.nNoRepite + ' campos tienen') + ' «No se repite»: se les quita la marca.'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, DS.Button ? h(DS.Button, { variant: 'primary', size: 'sm', onClick: () => { setPide(false); d.on.rep(null, true); }, 'data-sp-si': '' }, 'Dejar de repetir') : null, DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => setPide(false) }, 'Cancelar') : null)) : null;
    // «Se incluye»
    const inc = d.incluye && d.incluye.tipo === 'condicion' ? d.incluye : null, setI = (patch) => { const n = Object.assign({ tipo: 'condicion', ramos: [], campos: [] }, inc || {}, patch); n.texto = textoIncluye(n, etq); d.on.incluye(n); };
    const RAM = d.ramos || [], campos = inc ? (inc.campos || []) : [], setC = (i, patch) => setI({ campos: campos.map((c, j) => j === i ? Object.assign({}, c, patch) : c) });
    const cuerpoInc = inc ? h('div', { 'data-sp-cond': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      h('fieldset', { style: { margin: 0, padding: 0, border: 'none', display: 'flex', flexDirection: 'column', gap: 6 } }, h('legend', { style: Object.assign({ padding: 0, marginBottom: 6 }, LBL) }, 'Ramos del caso'),
        h('div', { 'data-sp-ramos': '', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '6px 12px' } }, RAM.map((r) => { const on = (inc.ramos || []).indexOf(r) >= 0;
          return DS.Checkbox ? h('span', { key: r, 'data-sp-ramo': r, 'data-on': on ? '1' : '0' }, h(DS.Checkbox, { checked: on, label: r, unavailableReason: ro ? d.roWhy : undefined, onChange: (v) => { if (ro) return; const L = RAM.filter((z) => z === r ? v : (inc.ramos || []).indexOf(z) >= 0); setI({ ramos: L }); } })) : null; }))),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('span', { style: LBL }, 'Campos'),
        campos.length ? null : h('span', { style: AYU }, 'Sin condiciones de campo.'),
        campos.map((c, i) => { const cf = CC.find((z) => z.k === c.k), ops = cf && cf.t === 'Opción múltiple' ? [['incluye', 'incluye'], ['es uno de', 'es uno de']] : [['es uno de', 'es uno de']], vals = c.vals || [];
          return h('div', { key: i, role: 'group', 'aria-label': 'Condición de campo ' + (i + 1), 'data-sp-campo': c.k || '', style: { display: 'flex', flexDirection: 'column', gap: 8, padding: 10, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
            i ? h('span', { style: Object.assign({}, AYU, { fontWeight: 700 }) }, 'o') : null,
            h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)', gap: 8 } },
              h('select', { 'aria-label': 'Campo de la condición', value: c.k || '', disabled: ro, onChange: (e) => { const nf = CC.find((z) => z.k === e.target.value); setC(i, { k: e.target.value, op: nf && nf.t === 'Opción múltiple' ? 'incluye' : 'es uno de', vals: [] }); }, onFocus: foco, onBlur: sinFoco, style: inp(ro) },
                [h('option', { key: '', value: '' }, 'Elige un campo')].concat(CC.map((z) => h('option', { key: z.k, value: z.k }, z.l)))),
              h('select', { 'aria-label': 'Operador', value: c.op || 'es uno de', disabled: ro, onChange: (e) => setC(i, { op: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) }, ops.map(([v, l]) => h('option', { key: v, value: v }, l)))),
            cf ? h('div', { role: 'group', 'aria-label': 'Valores', style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, (cf.opts || []).map((o) => { const on = vals.indexOf(o) >= 0;
              return h('button', { key: o, type: 'button', 'aria-pressed': on ? 'true' : 'false', disabled: ro, onClick: () => setC(i, { vals: (cf.opts || []).filter((z) => z === o ? !on : vals.indexOf(z) >= 0) }), onFocus: anillo, onBlur: sinAnillo,
                style: { minHeight: 30, padding: '3px 10px', border: '1.5px solid ' + (on ? 'var(--color-brand)' : 'var(--border-default)'), borderRadius: 'var(--radius-pill, 999px)', background: on ? 'var(--color-brand-wash)' : '#FFFFFF', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 12, fontWeight: on ? 700 : 500, cursor: ro ? 'not-allowed' : 'pointer' } }, o); })) : null,
            ro ? null : h('span', { style: { display: 'flex' } }, boton('Quitar condición', { onClick: () => setI({ campos: campos.filter((_, j) => j !== i) }) }))); }),
        ro || !CC.length ? null : h('span', { style: { display: 'flex' } }, boton('Agregar condición de campo', { variant: 'secondary', onClick: () => setI({ campos: campos.concat({ k: '', op: 'es uno de', vals: [] }) }), iconLeft: icono('M12 5v14 M5 12h14') }))),
      h('div', { 'data-sp-inc-texto': '', role: 'note', style: { padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)' } }, textoIncluye(inc, etq))) : null;
    return h('div', { 'data-sp-rep': d.sid || '', style: { display: 'flex', flexDirection: 'column', gap: 18 } },
      h('section', { 'aria-labelledby': idR, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, h('span', { id: idR, style: LBL }, 'Se repite')),
        h(Segmento, { labelId: idR, nombre: 'rep', valor: modo, dis: ro, disWhy: d.roWhy, opciones: [{ v: 'no', l: 'No' }, { v: 'fijo', l: 'Filas fijas' }, { v: 'libre', l: 'Libre' }], onCambio: pon }),
        confirma, cuerpoRep,
        rep && d.noRepiteTxt ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('span', { style: LBL }, 'Campos que no se repiten'), h('span', { 'data-sp-norep': '', style: { fontSize: 14, color: 'var(--text-body)' } }, d.noRepiteTxt)) : null,
        rep && d.evidTxt ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('span', { style: LBL }, 'Evidencia por fila'), h('span', { style: { fontSize: 14, color: 'var(--text-body)' } }, d.evidTxt)) : null,
        rep ? h('div', { role: 'note', style: { display: 'flex', gap: 10, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--alert-warning-bg, #FDF3DC)', fontSize: 13, lineHeight: 1.45, color: 'var(--text-strong)' } }, h('span', { 'aria-hidden': 'true', style: { width: 8, height: 8, marginTop: 6, flex: '0 0 auto', borderRadius: '50%', background: 'var(--color-warning)' } }), 'Cambiar las filas de una sección con informes guardados no borra respuestas: una fila quitada queda en el historial del informe.') : null),
      h('section', { 'aria-labelledby': idI, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h('span', { id: idI, style: LBL }, 'Se incluye'),
        h(Segmento, { labelId: idI, nombre: 'inc', valor: inc ? 'condicion' : 'siempre', dis: ro, disWhy: d.roWhy, opciones: [{ v: 'siempre', l: 'Siempre' }, { v: 'condicion', l: 'Con condición' }], onCambio: (v) => { if (v === 'siempre') d.on.incluye({ tipo: 'siempre', ramos: [], campos: [], texto: 'Siempre' }); else setI({}); } }),
        inc ? null : h('span', { style: AYU }, 'La sección se pide en todos los casos.'), cuerpoInc)); }

  // ---------- Propiedades del campo › General: Grupo, «No se repite» y Espejo ----------
  function SiriusFormCampoRep(p) { if (!R()) return null; const id = useId('fp-grupo'), d = p && p.datos; if (!d || typeof d !== 'object' || !d.on) return null; const DS = NS(), ro = !!d.ro;
    return h('div', { 'data-fp-rep': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      d.esEsp ? h('div', { 'data-fp-espejo': '', style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)' } },
        h('span', { style: LBL }, 'Lee de'),
        d.lee ? h('button', { type: 'button', 'data-fp-lee': d.lee.k, onClick: () => d.on.irLee && d.on.irLee(), onFocus: anillo, onBlur: sinAnillo, style: { alignSelf: 'flex-start', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: 'var(--text-link)', textDecoration: 'underline', textUnderlineOffset: 3 } }, d.lee.l + (d.lee.sec ? ' · ' + d.lee.sec : ''), h('span', { style: { marginLeft: 6, fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 12, fontWeight: 400, color: 'var(--text-muted)', textDecoration: 'none' } }, d.lee.k))
          : h('span', { style: { fontSize: 14, color: 'var(--text-body)' } }, d.leeK ? d.leeK + ' (no está en esta versión)' : 'Sin campo de origen'),
        h('span', { style: AYU }, 'Un espejo muestra el valor del campo original: no tiene valor propio, no es obligatorio ni elegible para IA, y su tipo no se cambia.')) : null,
      campo(id, 'Grupo', h('div', null, h('input', { id, list: id + '-l', value: d.grupo || '', disabled: ro, placeholder: 'Sin grupo', onChange: (e) => d.on.grupo(e.target.value), onFocus: foco, onBlur: sinFoco, style: inp(ro) }),
        h('datalist', { id: id + '-l' }, (d.grupos || []).map((g) => h('option', { key: g, value: g })))), 'Subtítulo con el que se agrupa en la sección' + ((d.grupos || []).length ? ': ' + (d.grupos || []).join(' · ') + '.' : '.')),
      d.enRep && DS.Switch ? h('div', { 'data-fp-norep': d.noRepite ? '1' : '0', style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h(DS.Switch, { checked: !!d.noRepite, label: 'No se repite', unavailableReason: ro ? d.roWhy : undefined, onChange: (v) => { if (!ro) d.on.noRepite(!!v); } }),
        h('span', { style: AYU }, d.noRepite ? 'Se pide una vez para toda la sección (fuera de las filas).' : 'Se pide en cada fila de ' + (d.secLabel || 'la sección') + '.')) : null); }

  // ---------- Datos para la calificación ----------
  function SiriusFormCalif(p) { if (!R()) return null; const id = useId('fp-cal'), d = p && p.datos; if (!d || typeof d !== 'object' || !d.on) return null; const DS = NS(), ro = !!d.ro, set = (pt) => { if (!ro) d.on.set(pt); };
    const sw = (k, label, extra) => DS.Switch ? h('div', { 'data-fp-cal': k, style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h(DS.Switch, Object.assign({ checked: !!d[k], label, unavailableReason: ro ? d.roWhy : undefined, onChange: (v) => set({ [k]: !!v }) }, extra || {}))) : null;
    const txt = (k, label, o) => campo(id + '-' + k, label, h('input', Object.assign({ id: id + '-' + k, value: d[k] == null ? '' : String(d[k]), disabled: ro, onChange: (e) => set({ [k]: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) }, o || {})));
    const polV = d.pol === '+' ? 'si' : d.pol === '-' ? 'no' : 'sin', polId = id + '-pol';
    return h('section', { 'aria-labelledby': id, 'data-fp-calif': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      h('h4', { id, style: H4 }, 'Datos para la calificación'),
      sw('na', 'Admite No aplica'),
      d.na ? campo(id + '-aplica', 'Cuándo no aplica', h('textarea', { id: id + '-aplica', rows: 2, value: d.aplica || '', disabled: ro, placeholder: 'Ej. No aplica si el lindero es vía pública', onChange: (e) => set({ aplica: e.target.value }), onFocus: foco, onBlur: sinFoco, style: Object.assign(inp(ro), { height: 'auto', padding: '8px 10px', lineHeight: 1.45, resize: 'vertical' }) })) : null,
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('span', { id: polId, style: LBL }, 'Respuesta favorable'),
        h(Segmento, { labelId: polId, nombre: 'pol', valor: polV, dis: ro, disWhy: d.roWhy, opciones: [{ v: 'si', l: 'Sí' }, { v: 'no', l: 'No' }, { v: 'sin', l: 'Sin polaridad' }], onCambio: (v) => set({ pol: v === 'si' ? '+' : v === 'no' ? '-' : '' }) }),
        h('span', { style: AYU }, 'Qué respuesta favorece al riesgo en la calificación.')),
      h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10 } }, txt('factor', 'Factor', { inputMode: 'decimal', placeholder: 'Sin factor' }), txt('unidad', 'Unidad', { placeholder: 'Ej. m² o extintor|extintores' })),
      h('span', { style: AYU, 'data-fp-unidad-ayuda': '' }, 'Para singular y plural, escribe «singular|plural» (p. ej. «edificación|edificaciones»): con 1 se usa la primera y con otro valor la segunda.'), /* RG-3f */
      txt('alias', 'Alias para motores', { spellCheck: false, placeholder: 'Sin alias', style: Object.assign(inp(ro), { fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 13 }) }),
      d.esEsp ? h('div', { 'data-fp-cal': 'ia' }, DS.Switch ? h(DS.Switch, { checked: false, label: 'Elegible para IA', unavailableReason: 'Un espejo no tiene valor propio', onChange: () => {} }) : null) : sw('ia', 'Elegible para IA'),
      d.iaAyuda && !d.esEsp ? h('span', { style: Object.assign({}, AYU, { marginTop: -6 }) }, d.iaAyuda) : null,
      (() => { const org = campo(id + '-org', 'Origen', h('select', { id: id + '-org', value: d.origen || '', disabled: ro, onChange: (e) => set({ origen: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) },
          [h('option', { key: '', value: '' }, 'Sin origen')].concat((d.origenes || []).concat(d.origen && (d.origenes || []).indexOf(d.origen) < 0 ? [d.origen] : []).map((o) => h('option', { key: o, value: o }, o)))));
        if (d.origen !== (d.origenExterno || 'Contexto externo')) return h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10 } }, org, txt('fuente', 'Fuente', { placeholder: 'Sin fuente' }));
        /* RG-15a: la norma que respalda el campo (SIRIUS_NORMAS) en lugar del texto libre */
        const L = Array.isArray(d.normas) ? d.normas : [], cur = d.fuente == null ? '' : String(d.fuente), n = L.find((x) => x && x.id === cur), otra = cur && !n, nId = id + '-norma';
        return h('div', { 'data-fp-norma-bloque': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } }, org,
          campo(nId, 'Norma que respalda el campo', h('select', { id: nId, value: cur, disabled: ro, 'data-fp-norma': cur, onChange: (e) => set({ fuente: e.target.value }), onFocus: foco, onBlur: sinFoco, style: inp(ro) },
            [h('option', { key: '', value: '' }, 'Ninguna')].concat(L.map((x) => h('option', { key: x.id, value: x.id }, x.label || x.id))).concat(otra ? [h('option', { key: '__otra', value: cur }, cur + ' (texto anterior, no es una norma)')] : [])),
            L.length ? 'Guarda la norma en la fuente del campo; las versiones se cargan en Administración › Normas y amenazas.' : 'No hay normas cargadas en Administración › Normas y amenazas.'),
          n ? h('div', { 'data-fp-norma-texto': '', style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle, #F7F9FC)' } },
            h('span', { style: Object.assign({}, AYU, { fontWeight: 700 }) }, 'Ayuda que verá el informe'), h('span', { style: { fontSize: 14, lineHeight: 1.45, color: 'var(--text-body)', overflowWrap: 'anywhere' } }, n.texto || n.label || n.id)) : null); })()); }

  // ---------- RG-2p · SQL 199: «Dato de la solicitud» (llenado.dato) en «Cómo se llena» = Solicitud ----------
  // datos: { lista: ['caso.asegurado.provincia', …], prefijos, nota, sinDato, sugerencias, ro, roWhy, on(lista) }. Se agrega con el texto (prefijo + dato), se quita y se ordena (↑ ↓ o Alt+↑/↓).
  function SiriusFormDatoSolicitud(p) { const d = p && p.datos; if (!R() || !d || typeof d !== 'object') return null; return h(DatoSol, { d }); }
  function DatoSol(p) { const d = p.d, React = R(), L = Array.isArray(d.lista) ? d.lista : [], ro = !!d.ro, P = Array.isArray(d.prefijos) && d.prefijos.length ? d.prefijos : ['caso.asegurado.', 'caso.datos.', 'riesgo.'];
    const [txt, setTxt] = React.useState(''), [err, setErr] = React.useState(''), id = useId('fp-dsol'), lista = React.useRef(null);
    const forma = unir(P.map((x) => x + '<dato>'), 'o'), valido = (t) => P.some((x) => t.indexOf(x) === 0 && /^[A-Za-z0-9_]+(\.[A-Za-z0-9_]+)*$/.test(t.slice(x.length)));
    const foc = (sel) => setTimeout(() => { const el = lista.current && lista.current.querySelector(sel); if (el) el.focus(); }, 40);
    const mover = (i, dd) => { const j = i + dd; if (ro || j < 0 || j >= L.length) return; const n = L.slice(); const x = n[i]; n[i] = n[j]; n[j] = x; d.on(n); foc('[data-dsol-fila="' + j + '"] [data-dsol="' + (dd < 0 ? 'up' : 'down') + '"]'); };
    const quitar = (i) => { if (ro) return; d.on(L.filter((_, j) => j !== i)); foc(L.length > 1 ? '[data-dsol-fila="' + Math.max(0, i - 1) + '"] [data-dsol="rm"]' : 'input'); };
    const agregar = () => { if (ro) return; const t = txt.trim(); if (!t) { setErr('Escribe el dato'); return; } if (!valido(t)) { setErr('Usa ' + forma); return; } if (L.indexOf(t) >= 0) { setErr('Ya está en la lista'); return; } d.on(L.concat([t])); setTxt(''); setErr(''); };
    const ico = (dd) => h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: dd }));
    const bt = (k, aria, why, dd, on) => h('button', { type: 'button', 'data-dsol': k, 'aria-label': aria, 'aria-disabled': why ? 'true' : undefined, 'data-motivo': why || undefined, onClick: why ? undefined : on, onFocus: anillo, onBlur: sinAnillo,
      style: { width: 28, height: 28, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: 'var(--radius-sm)', background: 'transparent', color: why ? 'var(--neutral-400, #A3ADBA)' : 'var(--neutral-600)', cursor: why ? 'not-allowed' : 'pointer', padding: 0 } }, ico(dd));
    return h('div', { 'data-fp-dato-sol': '1', ref: lista, style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      h('span', { id: id + '-l', style: LBL }, 'Dato de la solicitud'),
      L.length ? h('ol', { 'aria-labelledby': id + '-l', style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 4 } }, L.map((t, i) => h('li', { key: t, 'data-dsol-fila': i, onKeyDown: (e) => { if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); mover(i, e.key === 'ArrowUp' ? -1 : 1); } },
        style: { display: 'flex', alignItems: 'center', gap: 8, minHeight: 36, padding: '0 4px 0 8px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', fontSize: 14, color: 'var(--text-body)' } },
        h('span', { 'aria-hidden': 'true', style: { width: 20, height: 20, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'var(--surface-subtle)', fontSize: 12, fontWeight: 700, color: 'var(--text-strong)' } }, String(i + 1)),
        h('span', { style: { flex: 1, minWidth: 0, fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 13, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, (i + 1) + '. '), t),
        bt('up', 'Subir ' + t, ro ? d.roWhy : i === 0 ? 'Ya es el primero' : '', 'm18 15-6-6-6 6', () => mover(i, -1)),
        bt('down', 'Bajar ' + t, ro ? d.roWhy : i === L.length - 1 ? 'Ya es el último' : '', 'm6 9 6 6 6-6', () => mover(i, 1)),
        bt('rm', 'Quitar ' + t, ro ? d.roWhy : '', 'M18 6 6 18 M6 6l12 12', () => quitar(i)))))
        : h('span', { 'data-dsol-vacio': '1', style: { fontSize: 14, color: 'var(--text-body)' } }, d.sinDato || 'Sin dato configurado'),
      ro ? null : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
        h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
          h('input', { id: id + '-in', type: 'text', value: txt, list: id + '-sug', spellCheck: false, 'aria-label': 'Agregar dato de la solicitud', 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': err ? id + '-err' : id + '-ayu', placeholder: P[0] + '<dato>',
            onChange: (e) => { setTxt(e.target.value); if (err) setErr(''); }, onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); agregar(); } }, onFocus: foco, onBlur: sinFoco, style: Object.assign(inp(false), { flex: 1, height: 36, fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 13 }, err ? { borderColor: 'var(--color-danger)' } : {}) }),
          h('datalist', { id: id + '-sug' }, (d.sugerencias || []).filter((s) => L.indexOf(s) < 0).map((s) => h('option', { key: s, value: s }))),
          boton('Agregar', { variant: 'secondary', size: 'sm', onClick: agregar, 'data-dsol-agregar': '1' })),
        err ? h('span', { id: id + '-err', role: 'alert', style: { fontSize: 12, color: 'var(--color-danger)' } }, err) : h('span', { id: id + '-ayu', style: AYU }, 'Forma: ' + forma)),
      h('span', { style: AYU }, d.nota || 'Se usa el primero con valor; el informe lo trae con origen Solicitud')); }

  W.SiriusFormSecRep = SiriusFormSecRep; W.SiriusFormCampoRep = SiriusFormCampoRep; W.SiriusFormCalif = SiriusFormCalif; W.SiriusFormRepTexto = textoIncluye; W.SiriusFormDatoSolicitud = SiriusFormDatoSolicitud;
})();
