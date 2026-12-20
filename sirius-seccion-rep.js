// SIRIUS · Secciones del informe que se repiten (v1.7 · RG-10a: un campo con fd.ayuda (field.optsAyuda, SQL 230) muestra «?» junto al nombre y la descripción de la opción elegida bajo el control; v1.6 · RG-9a: d.extra(fila, campo) también puede traer nodo(pon), la propuesta de IA-08 de una nota de voz junto al campo de la fila, pintada en su pie; v1.5 · RG-4i: d.extra(fila, campo) → { notas: [{ t, tono ('ok'|'aviso'|''), clave }], ro } agrega notas de origen bajo el campo
//   (p. ej. «Huella × 2 plantas · medida en el mapa», «Huella dibujada: 1.593 m²») y lo deja de solo lectura si es un dato derivado (el rango de pisos por el número de plantas); v1.4 · RG-4f2: los campos de cada fila se alinean como en el resto del informe (AV-1b): la grilla lleva data-inf-campos y el ancho
//   mínimo de columna del Back-office (d.gridMin), y cada campo, data-inf-campo con [data-inf-cab] (etiqueta e insignias), [data-inf-ctl] (control) y [data-inf-pie] (error, avisos,
//   nota del catálogo y ayuda); el CSS de subgrid y su respaldo son los del Back-office; v1.3 · RG-4d: en la tarjeta o pestaña de cada fila, «n fotos» con las fotos de la app de esa fila (d.fotos[fila] = { n, txt, abrir }) abre el visor en las suyas; v1.2 · RG-2q · SQL 200: Número y Moneda con el formato de Ecuador —se escribe con punto de miles y coma decimal, se guarda el número y al salir se ve con formato; «Revisa: el punto se leyó como decimal»— y las opciones de un campo de catálogo que depende de otro (d.opciones); v1.1 · RG-2c · 13/12/2026: un cálculo de texto se muestra tal cual, sin unidad; v1.0 · etapa RG-2b · DEC-240 a DEC-244 · 13/12/2026 · maquetas B y C aprobadas por David).
// SiriusSeccionRep pinta las filas de una sección con rep (SiriusCxInforme.repDe):
//   · fija (rep.tipo 'fijo', maqueta B): una pestaña por fila con un punto de estado (completa, pendiente o con error); las flechas ← → (e Inicio y Fin) cambian de pestaña;
//     desde la segunda, «Copiar de <fila anterior>» copia solo lo que está vacío en la fila.
//   · libre (rep.tipo 'libre', maqueta C): tarjetas que se contraen, con el título de la fila (el campo que la nombra o «<Nombre> N»), «Duplicar» y «Quitar» (pide confirmar si la fila
//     tiene datos), subtítulos por Grupo y el botón de agregar (rep.agregar). El mínimo y el máximo se respetan y el motivo sale en la ayuda del botón.
// Los campos con noRepite no pasan por aquí: el Back-office los pinta una vez, debajo.
// Todo llega del Back-office en «datos» (x-import datos="{{ gp.rep }}"): { sid, tipo, idBase, etiqueta, can, por, porPl, agregarTxt, min, max, campos, filas, activa, abiertas,
//   confirmar, faltaMin, on: { cambio(fila, clave, valor), activar(fila), abrir(fila, abierta), copiar(fila), agregar(), duplicar(fila), quitar(fila, confirmado), cancelar() } }.
//   filas = SiriusCxInforme.repVista(…) (título, nombre, valores, cálculos, visibles, obligatorios, pendientes, errores y estado de cada fila).
// Para «Ir al siguiente pendiente»: los obligatorios vacíos llevan data-inf-pend (como el resto del informe); una tarjeta cerrada con pendientes lleva en su botón
// data-inf-pend y data-rep-abrir="<sección>:<fila>" (una pestaña, una marca oculta después del panel, ver marcasPend), y su contenido abierto, data-rep-panel con el mismo valor.
// Como los demás módulos (HF-1), no toca React al cargar: lo lee al pintar. Componentes del sistema de diseño: Button y Badge.
(function () {
  const uniTxt = (u, n) => { const F = window.SiriusFormula; return F && F.unidad ? F.unidad(u, n) : String(u || ''); }; /* RG-3f: unidad «singular|plural» */
  const W = window;
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const vacio = (v) => v == null || (Array.isArray(v) ? !v.length : String(v).trim() === '');
  const SR = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' };
  const COLOR = { completa: 'var(--color-success)', pendiente: 'var(--color-warning)', error: 'var(--color-danger)' };
  const ESTADO = { completa: 'Completa', pendiente: 'Pendiente', error: 'Con error' };
  const TONO = { completa: 'success', pendiente: 'warning', error: 'danger' };
  const FOCO = 'border-color:var(--color-brand);outline:none;box-shadow:0 0 0 3px var(--cyan-100)';
  const ctlBase = (inv, dis) => ({ width: '100%', minWidth: 0, height: 40, padding: '0 10px', border: '1.5px solid ' + (inv ? 'var(--color-danger)' : 'var(--border-default)'), borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', boxSizing: 'border-box' });
  const foco = (e) => { const s = e.currentTarget.style; s.borderColor = 'var(--color-brand)'; s.boxShadow = '0 0 0 3px var(--cyan-100)'; s.outline = 'none'; };
  const sinFoco = (inv) => (e) => { const s = e.currentTarget.style; s.borderColor = inv ? 'var(--color-danger)' : 'var(--border-default)'; s.boxShadow = 'none'; };
  const anillo = (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; };
  const sinAnillo = (e) => { e.currentTarget.style.outline = 'none'; };
  const icono = (d, n, color) => h('svg', { width: n || 16, height: n || 16, viewBox: '0 0 24 24', fill: 'none', stroke: color || 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', style: { flex: '0 0 auto' } }, h('path', { d }));
  // Pestañas con pendientes que no están abiertas: marcas ocultas DESPUÉS del panel (las siguientes y luego las anteriores) para que «Ir al siguiente pendiente», que sigue
  // el orden de la página, termine la fila abierta y pase a la siguiente antes de saltar de sección. Al recibir el foco (o el clic) abren su pestaña y van a su primer pendiente.
  function marcasPend(d, F, act) { const ia = F.indexOf(act), orden = F.slice(ia + 1).concat(F.slice(0, ia)).filter((v) => v.estado !== 'completa');
    const abrir = (v) => { if (d.activa !== v._fila) d.on.activar(v._fila); let n = 0; const esp = () => { const t = document.querySelector('[data-rep-panel="' + d.sid + ':' + v._fila + '"] [data-inf-pend]'), box = t && t.closest('[data-rep-campo]'), c = box && box.querySelector('input,select,textarea,button'); if (c) { enfocar(c); return; } if (++n < 12) setTimeout(esp, 50); }; setTimeout(esp, 30); };
    return orden.length ? h('div', { 'data-rep-marcas': d.sid, style: SR }, orden.map((v) => h('button', { key: v._fila, type: 'button', tabIndex: -1, 'aria-hidden': 'true', 'data-inf-pend': '1', 'data-rep-abrir': d.sid + ':' + v._fila, onClick: () => abrir(v), onFocus: () => abrir(v) }, 'Ir a ' + v.nombre))) : null; }
  // Foco sin mover la ventana: en el modo completar se desplaza solo el cuerpo del panel ([data-ws-cuerpo]), como «Ir al siguiente pendiente».
  function enfocar(el) { if (!el) return; try { el.focus({ preventScroll: true }); } catch (e) { /* nada */ } const cu = el.closest && el.closest('[data-ws-cuerpo]');
    if (cu) { const cr = cu.getBoundingClientRect(), tr = el.getBoundingClientRect(); if (tr.top < cr.top + 8 || tr.bottom > cr.bottom - 8) cu.scrollTop = Math.max(0, Math.round(cu.scrollTop + tr.top - cr.top - Math.max(16, (cr.height - tr.height) / 2))); } else try { el.scrollIntoView({ block: 'nearest' }); } catch (e) { /* nada */ } }
  W.SiriusSeccionRepFoco = enfocar;
  const pendTxt = (n) => n === 1 ? '1 obligatorio pendiente' : n + ' obligatorios pendientes';
  const badgeEstado = (v) => { const DS = NS(), t = v.estado === 'pendiente' ? pendTxt(v.pend.length) : ESTADO[v.estado]; return DS.Badge ? h(DS.Badge, { tone: TONO[v.estado] || 'neutral' }, h('span', { style: { whiteSpace: 'nowrap' } }, t)) : h('span', null, t); };

  // ---------- Un campo de la fila ----------
  const DUDOSO = {}; /* RG-2q: «el punto se leyó como decimal» por campo de fila, mientras la página está abierta */
  const CNum = () => W.SIRIUS_COMPANIA && W.SIRIUS_COMPANIA.leerNumero ? W.SIRIUS_COMPANIA : null;
  function Campo(p) { const d = p.d, v = p.v, fd = p.fd, DS = NS(), stTxt = W.React.useState(null), txt = stTxt[0], setTxt = stTxt[1]; if (v.vis[fd.k] === false) return null;
    const id = d.idBase + '-' + v._fila + '-' + fd.k, calc = fd.t === 'Cálculo', valor = calc ? v.calc[fd.k] : v.vals[fd.k], req = !!v.req[fd.k], pend = v.pend.indexOf(fd.k) >= 0, err = v.err[fd.k] || '';
    const ex = d.extra ? d.extra(v, fd) : null; /* RG-4i */
    const dis = !d.can || calc || !!fd.ro || !!(ex && ex.ro), errId = id + '-err', ayId = id + '-ay', desc = [err ? errId : '', fd.help ? ayId : ''].filter(Boolean).join(' ') || undefined;
    const pon = (x) => d.on && d.on.cambio && d.on.cambio(v._fila, fd.k, x);
    let ctl, avisoCat = '', notaCat = '', avisoNum = '';
    if (calc) ctl = h('output', { id, 'aria-describedby': desc, title: fd.f ? 'Se calcula: ' + fd.f : 'Se calcula', style: { display: 'flex', alignItems: 'center', height: 40, padding: '0 10px', border: '1.5px dashed var(--border-default)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 14, color: 'var(--text-strong)' } }, vacio(valor) ? '—' : numCalc(valor) != null ? fmtCalc(numCalc(valor)) + (fd.unidad ? ' ' + uniTxt(fd.unidad, numCalc(valor)) : '') /* RG-3f: singular|plural */ : String(valor)); /* RG-2c: un número con coma decimal y su unidad; un cálculo de texto, tal cual y sin unidad */
    else if (['Catálogo', 'Opción única', 'Sí/No'].indexOf(fd.t) >= 0) { const oc = d.opciones ? d.opciones(fd, v.vals) : null; /* RG-2q: catálogo que depende de otro campo (de la fila o de la sección) */ const ops = (oc && oc.opts ? oc.opts : fd.opts && fd.opts.length ? fd.opts : fd.t === 'Sí/No' ? ['Sí', 'No'] : []).slice(), x = vacio(valor) ? '' : String(valor); if (x && ops.indexOf(x) < 0) ops.unshift(x); if (oc) { avisoCat = oc.fuera && x ? oc.fuera : ''; notaCat = oc.nota || ''; }
      ctl = h('select', { id, value: x, disabled: dis, 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': desc, 'aria-required': req ? 'true' : undefined, onChange: (e) => pon(e.target.value), onFocus: foco, onBlur: sinFoco(!!err), style: ctlBase(!!err, dis) }, [h('option', { key: '', value: '' }, 'Selecciona')].concat(ops.map((o) => h('option', { key: o, value: o }, o)))); }
    else if (fd.t === 'Opción múltiple') { const L = Array.isArray(valor) ? valor.map(String) : vacio(valor) ? [] : String(valor).split(/\s*[;·]\s*/);
      ctl = h('div', { id, role: 'group', 'aria-labelledby': id + '-lb', 'aria-describedby': desc, style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, (fd.opts || []).map((o) => { const on = L.indexOf(o) >= 0;
        return h('button', { key: o, type: 'button', 'aria-pressed': on ? 'true' : 'false', disabled: dis, onClick: () => pon(on ? L.filter((z) => z !== o) : L.concat(o)), onFocus: anillo, onBlur: sinAnillo, style: { minHeight: 32, padding: '4px 12px', border: '1.5px solid ' + (on ? 'var(--color-brand)' : 'var(--border-default)'), borderRadius: 'var(--radius-pill, 999px)', background: on ? 'var(--color-brand-wash)' : '#FFFFFF', color: 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: on ? 700 : 500, cursor: dis ? 'not-allowed' : 'pointer' } }, o); })); }
    else if (fd.t === 'Texto largo') ctl = h('textarea', { id, rows: 3, value: vacio(valor) ? '' : String(valor), disabled: dis, 'aria-describedby': desc, 'aria-required': req ? 'true' : undefined, onChange: (e) => pon(e.target.value), onFocus: foco, onBlur: sinFoco(false), style: Object.assign(ctlBase(false, dis), { height: 'auto', minHeight: 76, padding: '8px 10px', lineHeight: 1.45, resize: 'vertical' }) });
    else { const num = ['Número', 'Moneda', 'Porcentaje', 'Decimal', 'Entero'].indexOf(fd.t) >= 0, ec = num && !dis && (fd.t === 'Número' || fd.t === 'Moneda') ? CNum() : null;
      /* RG-2q · SQL 200: se guarda el número sin formato; mientras se escribe se ve lo escrito y, al salir, el número con formato (miles con unidad o en Moneda) */
      const mostrar = () => { if (txt != null) return txt; if (vacio(valor)) return ''; if (!ec) return String(valor); const r = ec.leerNumero(valor); return r.n == null ? String(valor) : ec.formatoNumero(r.n, { miles: fd.t === 'Moneda' || !!fd.unidad, decimales: fd.t === 'Moneda' ? 2 : 6 }); };
      const cambia = ec ? (e) => { const t = e.target.value, r = ec.leerNumero(t); setTxt(t); DUDOSO[id] = !!r.dudoso; pon(r.n == null ? t : String(r.n)); } : (e) => pon(e.target.value);
      if (ec && DUDOSO[id] && !err) avisoNum = 'Revisa: el punto se leyó como decimal';
      const inp = h('input', { id, type: 'text', inputMode: num ? 'decimal' : undefined, placeholder: fd.t === 'Fecha' ? 'dd/mm/aaaa' : undefined, value: mostrar(), disabled: dis, 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': desc, 'aria-required': req ? 'true' : undefined, onChange: cambia, onFocus: foco, onBlur: (e) => { if (ec) setTxt(null); sinFoco(!!err)(e); }, style: Object.assign(ctlBase(!!err, dis), fd.unidad ? { paddingRight: 44 } : {}) });
      ctl = fd.unidad ? h('div', { style: { position: 'relative', minWidth: 0 } }, inp, h('span', { 'aria-hidden': 'true', style: { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: 'var(--text-muted)', pointerEvents: 'none' } }, fd.unidad)) : inp; }
    const ancho = fd.t === 'Texto largo' || fd.t === 'Opción múltiple' ? '1 / -1' : 'auto';
    return h('div', { 'data-rep-campo': fd.k, 'data-inf-campo': '', style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, gridColumn: ancho } },
      h('div', { 'data-inf-cab': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 } },
        h(fd.t === 'Opción múltiple' ? 'span' : 'label', Object.assign({ id: id + '-lb', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, fd.t === 'Opción múltiple' ? {} : { htmlFor: id }), fd.l, fd.unidad && !calc ? h('span', { style: SR }, ' (' + uniTxt(fd.unidad) + ')') : null, req ? h('span', { 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, ' *') : null),
        fd.ayuda && W.SiriusGuiaBoton ? h(W.SiriusGuiaBoton, { id, etiqueta: fd.l, ayuda: fd.ayuda }) : null /* RG-10a */,
        pend ? h('span', { 'data-inf-pend': '1', style: { display: 'inline-flex' } }, DS.Badge ? h(DS.Badge, { tone: 'danger' }, h('span', { style: { whiteSpace: 'nowrap' } }, 'Obligatorio pendiente')) : 'Obligatorio pendiente') : null),
      h('div', { 'data-inf-ctl': '', style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } }, ctl),
      h('div', { 'data-inf-pie': '', style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      err ? h('span', { id: errId, style: { fontSize: 13, color: 'var(--color-danger)' } }, err) : null,
      [avisoCat, avisoNum].filter(Boolean).map((t) => h('span', { key: t, 'data-rep-aviso': '1', role: 'status', style: { display: 'flex' } }, DS.Badge ? h(DS.Badge, { tone: 'warning' }, h('span', { style: { whiteSpace: 'normal', textAlign: 'left' } }, t)) : t)),
      fd.ayuda && W.SiriusGuiaTexto ? h(W.SiriusGuiaTexto, { id, ayuda: fd.ayuda, valor, opciones: fd.opts }) : null /* RG-10a: la descripción de la opción elegida */,
      notaCat ? h('span', { style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, notaCat) : null,
      ((ex && ex.notas) || []).map((n, i) => n.tono ? h('span', { key: 'x' + i, 'data-rep-nota': n.clave || '', 'data-tono': n.tono, style: { alignSelf: 'flex-start', padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: n.tono === 'ok' ? 'var(--color-success-bg, #E7F6EE)' : 'var(--alert-warning-bg, #FDF3DC)', color: n.tono === 'ok' ? 'var(--color-success, #1f7a5c)' : '#8A5A00' } }, n.t)
        : h('span', { key: 'x' + i, 'data-rep-nota': n.clave || '', style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, n.t)), /* RG-4i: el origen del área y el dato derivado */
      fd.help ? h('span', { id: ayId, style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, fd.help) : null,
      ex && typeof ex.nodo === 'function' ? ex.nodo(pon) : null /* RG-9a: la propuesta de IA-08 */)); } /* RG-4f2: cabecera, control y pie, como [data-inf-campo] del informe */

  // Campos de una fila: con más de un Grupo, cada uno con su subtítulo (en el orden de la versión).
  function Campos(p) { const d = p.d, v = p.v, C = (d.campos || []).filter((fd) => v.vis[fd.k] !== false), G = []; C.forEach((fd) => { const g = fd.grupo || ''; let x = G.find((y) => y.g === g); if (!x) { x = { g, L: [] }; G.push(x); } x.L.push(fd); });
    const grilla = (L) => h('div', { 'data-inf-campos': '', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(' + (d.gridMin || '220px') + ',1fr))', gap: 20, minWidth: 0 } }, L.map((fd) => h(Campo, { key: fd.k, d, v, fd }))); /* RG-4f2: la grilla del informe (data-inf-campos y gridMin del Back-office) */
    if (G.length <= 1) return grilla(C);
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 18 } }, G.map((x, i) => h('div', { key: x.g || i, role: 'group', 'aria-labelledby': d.idBase + '-' + v._fila + '-g' + i, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      h('h5', { id: d.idBase + '-' + v._fila + '-g' + i, style: { margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '.02em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, x.g || 'Otros datos'), grilla(x.L)))); }

  // RG-4d: «n fotos» de una fila (las de la app del inspector con «@fila»); abre el visor solo con las suyas.
  const fotosBtn = (d, v) => { const f = d.fotos && d.fotos[v._fila]; if (!f || !f.n) return null;
    return h('button', { type: 'button', 'data-rep-fotos': v._fila, onClick: f.abrir, onFocus: anillo, onBlur: sinAnillo, 'aria-label': f.txt + ' de ' + v.titulo + ' · abrir en el visor', title: 'Ver ' + f.txt + ' de ' + v.titulo,
      style: { display: 'inline-flex', alignItems: 'center', gap: 6, flex: '0 0 auto', height: 28, padding: '0 10px', border: '1px solid var(--border-default)', borderRadius: 999, background: '#FFFFFF', color: 'var(--text-link, var(--color-brand))', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: 'zoom-in', whiteSpace: 'nowrap' } },
      h('span', { 'aria-hidden': 'true', style: { display: 'inline-flex' } }, icono('M4 8h3l2-3h6l2 3h3v11H4z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 16)), f.txt); };
  // ---------- Fija: pestañas ----------
  function Pestanas(p) { const d = p.d, F = d.filas || [], DS = NS(), act = F.find((v) => v._fila === d.activa) || F[0]; if (!act) return null; const ia = F.indexOf(act), prev = ia > 0 ? F[ia - 1] : null;
    const ir = (j) => { const v = F[(j + F.length) % F.length]; if (!v) return; d.on.activar(v._fila); setTimeout(() => enfocar(document.getElementById(d.idBase + '-tab-' + v._fila)), 0); };
    const tecla = (e, i) => { const k = e.key, j = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? F.length - 1 : null; if (j == null) return; e.preventDefault(); ir(j); };
    const tabs = h('div', { role: 'tablist', 'aria-label': d.etiqueta, style: { display: 'flex', flexWrap: 'wrap', gap: '0 4px', borderBottom: '1px solid var(--border-default)' } }, F.map((v, i) => { const on = v === act, abrir = !on && v.estado !== 'completa';
      return h('button', Object.assign({ key: v._fila, type: 'button', role: 'tab', id: d.idBase + '-tab-' + v._fila, 'aria-selected': on ? 'true' : 'false', 'aria-controls': d.idBase + '-panel-' + v._fila, tabIndex: on ? 0 : -1,
        onClick: () => d.on.activar(v._fila), onKeyDown: (e) => tecla(e, i), onFocus: anillo, onBlur: sinAnillo, 'data-rep-tab': v._fila, 'data-rep-estado': v.estado,
        style: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 14px 9px', marginBottom: -1, border: 'none', borderBottom: '3px solid ' + (on ? 'var(--color-brand)' : 'transparent'), background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-brand)', fontSize: 15, fontWeight: on ? 700 : 500, color: on ? 'var(--text-strong)' : 'var(--text-muted)', whiteSpace: 'nowrap' } }, abrir ? { 'data-rep-con-pend': '1' } : {}),
        h('span', { 'aria-hidden': 'true', 'data-rep-punto': v.estado, style: { width: 9, height: 9, borderRadius: '50%', background: COLOR[v.estado] || 'var(--neutral-400)', flex: '0 0 auto' } }), v.titulo, h('span', { style: SR }, ' · ' + (v.estado === 'pendiente' ? pendTxt(v.pend.length) : ESTADO[v.estado]))); }));
    const copiar = d.can && prev && DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => d.on.copiar(act._fila), 'aria-label': 'Copiar de ' + prev.titulo + ': solo los campos vacíos de ' + act.titulo, title: 'Copia de ' + prev.titulo + ' solo lo que está vacío en ' + act.titulo, iconLeft: icono('M9 9h11v11H9z M5 15H4V4h11v1', 16) }, 'Copiar de ' + prev.titulo) : null;
    const panel = h('div', { role: 'tabpanel', id: d.idBase + '-panel-' + act._fila, 'aria-labelledby': d.idBase + '-tab-' + act._fila, 'data-rep-panel': d.sid + ':' + act._fila, style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, paddingTop: 4 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, minWidth: 0 } }, h('h4', { style: { margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, act.nombre), badgeEstado(act), fotosBtn(d, act)), copiar),
      h(Campos, { d, v: act }));
    return h('div', { 'data-rep-sec': d.sid, 'data-rep-tipo': 'fijo', style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 } }, tabs, panel, marcasPend(d, F, act)); }

  // ---------- Libre: tarjetas ----------
  function Tarjetas(p) { const d = p.d, F = d.filas || [], DS = NS(), Ab = d.abiertas || {}, n = F.length, max = d.max != null && d.max !== '' ? Number(d.max) : null, min = Number(d.min) || 0;
    const porMax = max != null && n >= max ? 'Máximo ' + max + ' ' + (max === 1 ? d.por : d.porPl) : '';
    const porMin = n <= min ? 'Mínimo ' + min + ' ' + (min === 1 ? d.por : d.porPl) : ''; /* el motivo, corto: la ayuda del botón no se corta en el borde */
    const btn = (txt, o) => DS.Button ? h(DS.Button, Object.assign({ variant: 'ghost', size: 'sm' }, o), txt) : h('button', { type: 'button', onClick: o.onClick }, txt);
    const tarjeta = (v) => { const ab = !!Ab[v._fila], bid = d.idBase + '-c-' + v._fila, conf = d.confirmar === v._fila, abrir = !ab && v.estado !== 'completa';
      const cab = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '10px 12px 10px 8px' } },
        h('h4', { style: { margin: 0, minWidth: 0, flex: '1 1 260px' } }, h('button', Object.assign({ type: 'button', id: bid + '-t', 'aria-expanded': ab ? 'true' : 'false', 'aria-controls': bid + '-cuerpo', onClick: () => d.on.abrir(v._fila, !ab), onFocus: anillo, onBlur: sinAnillo, 'data-rep-toggle': v._fila,
            style: { display: 'flex', alignItems: 'center', gap: 10, width: '100%', minWidth: 0, padding: '4px', border: 'none', borderRadius: 'var(--radius-sm)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-brand)', textAlign: 'left' } }, abrir ? { 'data-inf-pend': '1', 'data-rep-abrir': d.sid + ':' + v._fila } : {}),
          h('span', { 'aria-hidden': 'true', style: { display: 'inline-flex', transform: ab ? 'rotate(90deg)' : 'none', transition: 'transform .15s', color: 'var(--text-muted)' } }, icono('m9 6 6 6-6 6', 18)),
          h('span', { 'data-rep-titulo': v._fila, style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 } }, v.titulo),
          h('span', { style: { flex: '0 0 auto' } }, badgeEstado(v)))), fotosBtn(d, v),
        d.can ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 4, flex: '0 0 auto' } },
          btn('Duplicar', { onClick: () => d.on.duplicar(v._fila), unavailableReason: porMax || undefined, 'aria-label': 'Duplicar ' + v.titulo, iconLeft: icono('M9 9h11v11H9z M5 15H4V4h11v1', 16) }),
          btn('Quitar', { onClick: () => d.on.quitar(v._fila, false), unavailableReason: porMin || undefined, 'aria-label': 'Quitar ' + v.titulo, 'data-rep-quitar': v._fila, iconLeft: icono('M3 6h18 M8 6V4h8v2 M6 6l1 14h10l1-14', 16) })) : null);
      const pregunta = conf ? h('div', { role: 'alertdialog', 'aria-labelledby': bid + '-q', 'data-rep-confirmar': v._fila, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, margin: '0 12px 12px', padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--alert-warning-bg, #FDF3DC)' } },
        h('span', { id: bid + '-q', style: { fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' } }, '¿Quitar «' + v.titulo + '»? Tiene datos que se perderán.'),
        h('div', { style: { display: 'flex', gap: 8 } }, DS.Button ? h(DS.Button, { variant: 'primary', size: 'sm', onClick: () => d.on.quitar(v._fila, true), 'data-rep-si': v._fila }, 'Quitar') : null,
          DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => d.on.cancelar() }, 'Cancelar') : null)) : null;
      const cuerpo = ab ? h('div', { id: bid + '-cuerpo', role: 'region', 'aria-labelledby': bid + '-t', 'data-rep-panel': d.sid + ':' + v._fila, style: { padding: '4px 16px 16px', borderTop: '1px solid var(--border-subtle)', paddingTop: 14, minWidth: 0 } }, h(Campos, { d, v })) : null;
      return h('section', { key: v._fila, 'data-rep-card': v._fila, 'data-rep-estado': v.estado, style: { border: '1px solid ' + (ab ? 'var(--border-default)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } }, cab, pregunta, cuerpo); };
    const resumen = n + ' ' + (n === 1 ? d.por : d.porPl) + (min ? ' · mínimo ' + min : '') + (max != null ? ' · máximo ' + max : '');
    const agregar = d.can && DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => d.on.agregar(), unavailableReason: porMax || undefined, 'data-rep-agregar': d.sid, iconLeft: icono('M12 5v14 M5 12h14', 16) }, d.agregarTxt) : null;
    return h('div', { 'data-rep-sec': d.sid, 'data-rep-tipo': 'libre', style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 } },
      h('p', { 'data-rep-resumen': '', style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, resumen),
      n ? null : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Sin ' + d.porPl + (/(a|ón)$/.test(d.por || '') ? ' registradas.' : ' registrados.')),
      F.map(tarjeta),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, d.faltaMin ? h('span', { 'data-inf-pend': '1', 'data-rep-falta': d.sid, role: 'status', style: { display: 'inline-flex' } }, DS.Badge ? h(DS.Badge, { tone: 'danger' }, h('span', { style: { whiteSpace: 'nowrap' } }, d.faltaMin)) : d.faltaMin) : null, agregar)); }

  // RG-2c: el resultado de un cálculo de la fila (texto «9.6» como lo guarda repVista) se muestra 9,6; miles con punto.
  function numCalc(v) { const t = String(v == null ? '' : v).trim(); if (!/^-?\d+(\.\d+)?$/.test(t)) return null; return Number(t); }
  function fmtCalc(n) { const r = Math.round(n * 100) / 100, e = String(Math.trunc(Math.abs(r))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), dd = Math.abs(r) % 1 ? ',' + String(Math.round(Math.abs(r) % 1 * 100)).padStart(2, '0').replace(/0$/, '') : ''; return (r < 0 ? '−' : '') + e + dd; }
  function SiriusSeccionRep(p) { const R = W.React, d = p && p.datos; if (!R || !d || typeof d !== 'object' || !d.on) return null; return d.tipo === 'fijo' ? h(Pestanas, { d }) : h(Tarjetas, { d }); }
  W.SiriusSeccionRep = SiriusSeccionRep;
})();
