// SIRIUS · Formulario adaptado al tipo de riesgo (v1.0 · etapa RG-10b · SQL 231 · DEC-419 a DEC-421 · app V9.0 · 19/12/2026).
// La versión del formulario guarda version.perfilRiesgo = { campo, nombre }: el campo (Catálogo u Opción única de la versión) cuyo valor es el tipo de riesgo.
// Cada sección, campo y foto (evidencia) puede traer "noAplica": [tipos]; sin la clave aplica a todos. Lo que no aplica no se pide en la app, no se muestra ni
// se imprime y no se califica; los datos ya respondidos se conservan. Un campo de una sección que no aplica tampoco aplica (heredado).
// Una sección con «Se incluye» por condición solo sobre el campo del perfil (p. ej. «Giro Industrial o Comercial») tampoco aplica a los demás tipos ('condicion').
// Pregunta = campo que la app pide en Presencial (Clave, Opcional o Criterio del inspector); si la versión no usa la captura, todo campo que no sea Cálculo ni Espejo.
// Todo sale de la versión: ningún formulario, sección, campo ni tipo está escrito aquí.
// Componentes (sistema de diseño: Button, Checkbox, Badge, Alert): SiriusPerfilRiesgoBloque (el selector de la versión), SiriusNoAplicaSelector (la lista de
// tipos de un campo, sección o foto), SiriusNoAplicaChips (la columna de la vista Tabla) y SiriusPerfilAviso (el aviso del informe).
(function () {
  'use strict';
  const W = window; if (W.SiriusPerfilRiesgo && W.SiriusPerfilRiesgo.__v >= 1) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const sd = (x) => String(x == null ? '' : x);
  const TIPOS_CAMPO = ['Catálogo', 'Opción única']; /* los campos que pueden adaptar el formulario (DEC-419) */
  const secsDe = (v) => (v && (v.secs || v.secciones)) || [];
  const camposDe = (v) => { const o = []; secsDe(v).forEach((s) => (s.fields || []).forEach((f) => { if (f && f.key) o.push({ f, s }); })); return o; };
  const lista = (x) => { const a = x && x.noAplica; return Array.isArray(a) ? a.map(sd).filter((t) => t.trim() !== '') : []; };
  const un = (x) => { const y = x && typeof x === 'object' && !Array.isArray(x) && 'valor' in x ? x.valor : x; return Array.isArray(y) ? y.find((z) => z != null && sd(z).trim() !== '') : y; };
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  function candidatos(v) { return camposDe(v).filter(({ f }) => TIPOS_CAMPO.indexOf(f.type) >= 0).map(({ f, s }) => ({ campo: f.key, nombre: f.label || f.key, seccion: s.label || s.id })); }
  function perfil(v) { const p = v && v.perfilRiesgo; if (!p || !p.campo) return null; const x = camposDe(v).find(({ f }) => f.key === p.campo);
    return { campo: sd(p.campo), nombre: sd(p.nombre || (x ? x.f.label : p.campo)), existe: !!x, field: x ? x.f : null, seccion: x ? x.s : null }; }
  function opcionesCampo(f) { let op = Array.isArray(f && f.opts) ? f.opts.slice() : []; const LL = W.SiriusLlenado; if (!op.length && f && LL && LL.opcionesCampo) { try { op = LL.opcionesCampo(f, {}) || []; } catch (e) { op = []; } } return op.map((o) => (o && typeof o === 'object' ? sd(o.v || o.valor || o.label || o.l) : sd(o))).filter(Boolean); }
  // Los tipos: las opciones del campo del perfil y, al final, los que la versión todavía usa en «No aplica en» aunque ya no sean opción (no se pierden).
  function tipos(v) { const p = perfil(v); if (!p || !p.field) return []; const L = opcionesCampo(p.field); const usa = (x) => lista(x).forEach((t) => { if (L.indexOf(t) < 0) L.push(t); });
    secsDe(v).forEach((s) => { usa(s); (s.fields || []).forEach(usa); (s.evidencias || []).forEach(usa); }); return L; }
  function retirados(v) { const p = perfil(v); if (!p || !p.field) return []; const op = opcionesCampo(p.field); return tipos(v).filter((t) => op.indexOf(t) < 0); }
  function poner(x, L) { const o = Object.assign({}, x), l = (L || []).map(sd).filter((t) => t.trim() !== ''); if (l.length) o.noAplica = l.filter((t, i) => l.indexOf(t) === i); else delete o.noAplica; return o; }
  function ponerEn(x, L) { if (!x) return; const l = (L || []).map(sd).filter((t) => t.trim() !== ''); if (l.length) x.noAplica = l.filter((t, i) => l.indexOf(t) === i); else delete x.noAplica; }
  function tipoDe(v, valores) { const p = perfil(v); if (!p) return ''; return sd(un(valores && valores[p.campo])).trim(); }
  // «Se incluye» de la sección que depende del campo del perfil: { texto, vals, soloPerfil } o null.
  function condGiro(v, s) { const p = perfil(v), inc = s && s.incluye; if (!p || !inc || inc.tipo !== 'condicion') return null; const cs = (inc.campos || []).filter((c) => c && c.k === p.campo); if (!cs.length) return null;
    const vals = []; cs.forEach((c) => (c.vals || (c.v != null ? [c.v] : [])).forEach((x) => { if (vals.indexOf(sd(x)) < 0) vals.push(sd(x)); }));
    const otras = (inc.ramos || []).length > 0 || (inc.campos || []).some((c) => c && c.k !== p.campo); return { texto: sd(inc.texto) || ('Si ' + p.nombre + ' es ' + vals.join(' o ')), vals, soloPerfil: !otras, ops: cs.map((c) => sd(c.op)) }; }
  function excluyeCond(v, s, tipo) { const c = condGiro(v, s); if (!c || !c.soloPerfil || !tipo) return false; const neg = c.ops.every((o) => /^no /i.test(o)); return neg ? c.vals.indexOf(tipo) >= 0 : c.vals.indexOf(tipo) < 0; }
  // Lo que no aplica a un tipo: { tipo, secs: { id: 'seccion' | 'condicion' }, campos: { clave: 'campo' | 'seccion' | 'condicion' }, fotos: { etiqueta: 'foto' | 'seccion' | 'condicion' } }.
  function mapa(v, tipo, o) { const out = { tipo: sd(tipo), secs: {}, campos: {}, fotos: {} }; if (!out.tipo || !perfil(v)) return out; const conCond = !(o && o.condicion === false);
    secsDe(v).forEach((s) => { const sNA = lista(s).indexOf(out.tipo) >= 0 ? 'seccion' : conCond && excluyeCond(v, s, out.tipo) ? 'condicion' : ''; if (sNA) out.secs[s.id] = sNA;
      (s.fields || []).forEach((f) => { if (!f || !f.key) return; const r = sNA || (lista(f).indexOf(out.tipo) >= 0 ? 'campo' : ''); if (r) out.campos[f.key] = r; });
      (s.evidencias || []).forEach((e) => { const k = sd(e && (e.etiqueta || e.id)); if (!k) return; const r = sNA || (lista(e).indexOf(out.tipo) >= 0 ? 'foto' : ''); if (r && !out.fotos[k]) out.fotos[k] = r; }); });
    return out; }
  const usaCaptura = (v) => camposDe(v).some(({ f }) => f.campo && typeof f.campo === 'object');
  function esPregunta(f, conCap) { if (!f) return false; if (conCap) { const P = f.campo && f.campo.P; return P === 'clave' || P === 'opcional' || P === 'criterio'; } return ['Cálculo', 'Espejo'].indexOf(f.type) < 0; }
  // { preguntas, fotos, campos: { aplican, total } } de la versión para un tipo (sin tipo: todo aplica).
  function cuenta(v, tipo) { const M = mapa(v, tipo), conCap = usaCaptura(v), o = { preguntas: { aplican: 0, total: 0 }, fotos: { aplican: 0, total: 0 }, campos: { aplican: 0, total: 0 } };
    secsDe(v).forEach((s) => { (s.fields || []).forEach((f) => { if (!f || !f.key) return; const na = !!M.campos[f.key]; o.campos.total++; if (!na) o.campos.aplican++; if (esPregunta(f, conCap)) { o.preguntas.total++; if (!na) o.preguntas.aplican++; } });
      (s.evidencias || []).forEach((e) => { o.fotos.total++; if (!M.fotos[sd(e.etiqueta || e.id)]) o.fotos.aplican++; }); }); return o; }
  function textoCuenta(v, tipo) { const c = cuenta(v, tipo); return tipo + ': ' + c.preguntas.aplican + ' de ' + c.preguntas.total + ' preguntas · ' + c.fotos.aplican + ' de ' + c.fotos.total + ' fotos'; }
  // Una foto (evidencia del caso) que no aplica: por su código (pasoApp o paso sin «@…», codigo) o su etiqueta.
  function fotoNA(M, e) { if (!M || !e) return false; const F = M.fotos || {}; return [sd(e.pasoApp).split('@')[0], sd(e.paso).split('@')[0], sd(e.codigo), sd(e.etiqueta)].some((k) => k && F[k]); }
  // Para el informe: las preguntas y fotos que no aplican (las de la versión del informe).
  function resumenNA(v, tipo) { const c = cuenta(v, tipo); return { preguntas: c.preguntas.total - c.preguntas.aplican, fotos: c.fotos.total - c.fotos.aplican, campos: c.campos.total - c.campos.aplican }; }
  // Los tipos en «No aplica en» de una sección para sus campos y fotos (heredado).
  function heredado(v, sid) { const s = secsDe(v).find((x) => x && x.id === sid); return s ? lista(s) : []; }
  // Diferencias entre dos versiones para «Qué cambió»: el perfil y cada «No aplica en».
  function cambios(a, b) { const out = [], pa = perfil(a), pb = perfil(b); if ((pa && pa.campo) !== (pb && pb.campo)) out.push('Tipo de riesgo que adapta el formulario: ' + (pa ? pa.nombre : 'ninguno') + ' → ' + (pb ? pb.nombre : 'ninguno'));
    const idx = (v) => { const m = {}; secsDe(v).forEach((s) => { m['s:' + s.id] = { n: 'sección «' + (s.label || s.id) + '»', l: lista(s) }; (s.fields || []).forEach((f) => { if (f && f.key) m['c:' + f.key] = { n: '«' + (f.label || f.key) + '»', l: lista(f) }; }); (s.evidencias || []).forEach((e) => { const k = sd(e.etiqueta || e.id); if (k) m['e:' + s.id + ':' + k] = { n: 'foto «' + k + '»', l: lista(e) }; }); }); return m; };
    const A = idx(a), B = idx(b); Object.keys(B).forEach((k) => { const x = (A[k] || { l: [] }).l, y = B[k].l, mas = y.filter((t) => x.indexOf(t) < 0), menos = x.filter((t) => y.indexOf(t) < 0); if (!mas.length && !menos.length) return;
      out.push('No aplica en de ' + B[k].n + ': ' + [mas.length ? 'agregó ' + mas.join(', ') : '', menos.length ? 'quitó ' + menos.join(', ') : ''].filter(Boolean).join(' · ')); });
    return out; }

  // ---------- Componentes ----------
  const MUT = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' };
  const chip = (t, k, sub) => { const B = NS().Badge; return h('span', { key: k, 'data-no-aplica-chip': t, title: sub ? t + ' · ' + sub : t, style: { display: 'inline-flex', maxWidth: '100%' } }, B ? h(B, { tone: sub ? 'neutral' : 'warning' }, h('span', { style: { whiteSpace: 'normal', overflowWrap: 'anywhere' } }, t + (sub ? ' · ' + sub : ''))) : t + (sub ? ' · ' + sub : '')); };
  // Chips de «No aplica en» (propios y, aparte, los de su sección).
  function Chips(p) { const L = p.lista || [], Hd = (p.heredado || []).filter((t) => L.indexOf(t) < 0);
    if (!L.length && !Hd.length) return h('span', { 'data-no-aplica-vacio': '', style: MUT }, p.vacio || 'Aplica a todos');
    return h('span', { 'data-no-aplica': L.join('|'), style: { display: 'flex', flexWrap: 'wrap', gap: 4, minWidth: 0 } }, L.map((t) => chip(t, 'p' + t)), Hd.map((t) => chip(t, 'h' + t, 'por la sección'))); }
  let uid = 0;
  // «No aplica en»: chips y, con «Elegir tipos», una casilla por tipo. props: item, tipos, heredado, ro, roWhy, onCambio(lista), etiqueta, compacto, condicion.
  function Selector(p) { const React = R(), N = NS(), Btn = N.Button, Chk = N.Checkbox, [abierto, setAbierto] = React.useState(false), [id] = React.useState(() => 'na' + (++uid));
    const L = lista(p.item), T = p.tipos || [], Hd = p.heredado || [], ro = !!p.ro, op = T.concat(L.filter((t) => T.indexOf(t) < 0));
    const cambiar = (t, on) => { if (ro || !p.onCambio) return; const nueva = on ? L.concat([t]) : L.filter((x) => x !== t); p.onCambio(op.filter((x) => nueva.indexOf(x) >= 0)); };
    const stop = (e) => { if (e && e.stopPropagation) e.stopPropagation(); };
    const boton = Btn ? h(Btn, { variant: 'ghost', size: 'sm', 'aria-expanded': abierto ? 'true' : 'false', 'aria-controls': id + '-l', unavailableReason: ro ? (p.roWhy || 'Solo lectura') : !T.length ? 'El campo del tipo de riesgo no tiene opciones' : undefined, onClick: () => setAbierto(!abierto) }, abierto ? 'Listo' : 'Elegir tipos')
      : h('button', { type: 'button', onClick: () => setAbierto(!abierto) }, abierto ? 'Listo' : 'Elegir tipos');
    return h('div', { 'data-no-aplica-sel': p.clave || '', onClick: stop, style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, minWidth: 0 } }, h(Chips, { lista: L, heredado: Hd }), boton),
      abierto ? h('fieldset', { id: id + '-l', 'data-no-aplica-lista': '', style: { margin: 0, padding: '8px 10px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
        h('legend', { style: { padding: '0 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' } }, 'No aplica en' + (p.etiqueta ? ' · ' + p.etiqueta : '')),
        op.map((t) => { const her = Hd.indexOf(t) >= 0 && L.indexOf(t) < 0, ret = T.indexOf(t) < 0; return h('div', { key: t, 'data-no-aplica-op': t }, Chk ? h(Chk, { checked: L.indexOf(t) >= 0 || her, label: t + (ret ? ' (ya no es opción)' : her ? ' (por la sección)' : ''), unavailableReason: ro ? (p.roWhy || 'Solo lectura') : her ? 'La sección completa no aplica en ' + t + ': se cambia en la sección.' : undefined, onChange: (x) => cambiar(t, !!x) })
          : h('label', null, h('input', { type: 'checkbox', checked: L.indexOf(t) >= 0 || her, disabled: ro || her, onChange: (e) => cambiar(t, e.target.checked) }), ' ' + t)); })) : null,
      p.condicion ? h('span', { 'data-no-aplica-cond': '', style: MUT }, 'Además, «Se incluye»: ' + p.condicion) : null,
      p.ayuda ? h('span', { style: MUT }, p.ayuda) : null); }
  // Celda de la vista Tabla: chips + el mismo selector en una línea.
  function ChipsCelda(p) { return h(Selector, Object.assign({}, p, { compacto: true })); }
  // «Tipo de riesgo que adapta el formulario» de la versión. props: version, ro, roWhy, onCambio({ campo, nombre } | null).
  function Bloque(p) { const N = NS(), Btn = N.Button, v = p.version || {}, ro = !!p.ro, C = candidatos(v), P0 = perfil(v), T = tipos(v), id = 'pr-campo';
    const elegir = (e) => { if (ro || !p.onCambio) return; const k = e.target.value, c = C.find((x) => x.campo === k); p.onCambio(c ? { campo: c.campo, nombre: c.nombre } : null); };
    const usados = (() => { let n = 0; secsDe(v).forEach((s) => { if (lista(s).length) n++; (s.fields || []).forEach((f) => { if (lista(f).length) n++; }); (s.evidencias || []).forEach((e) => { if (lista(e).length) n++; }); }); return n; })();
    return h('section', { 'aria-labelledby': 'pr-t', 'data-perfil-riesgo': P0 ? P0.campo : '', style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 16px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } },
      h('h3', { id: 'pr-t', style: { margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'Tipo de riesgo que adapta el formulario'),
      h('p', { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)', maxWidth: 760 } }, 'Con el tipo que responde el inspector, la app y el informe muestran solo lo que aplica. Cada sección, campo y foto dice en «No aplica en» a qué tipos no se les pide.'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 8 } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 260px', maxWidth: 420, minWidth: 0 } }, h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Campo del tipo de riesgo'),
          h('select', { id, value: P0 ? P0.campo : '', disabled: ro, title: ro ? p.roWhy : undefined, 'aria-describedby': 'pr-ayuda', onChange: elegir, style: { width: '100%', height: 40, padding: '0 8px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: ro ? 'var(--neutral-100, #EEF1F5)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)' } },
            [h('option', { key: '', value: '' }, 'Sin tipo de riesgo (todo aplica)')].concat(C.map((c) => h('option', { key: c.campo, value: c.campo }, c.nombre + ' · ' + c.seccion))).concat(P0 && !P0.existe ? [h('option', { key: P0.campo, value: P0.campo }, P0.nombre + ' (ya no está en la versión)')] : []))),
        P0 && Btn ? h(Btn, { variant: 'ghost', size: 'sm', unavailableReason: ro ? p.roWhy : undefined, onClick: () => { if (!ro && p.onCambio) p.onCambio(null); } }, 'Quitar') : null),
      h('span', { id: 'pr-ayuda', style: MUT }, C.length ? 'Solo campos de Catálogo u Opción única de esta versión.' : 'Esta versión no tiene campos de Catálogo u Opción única.'),
      P0 ? h('span', { 'data-perfil-tipos': T.length, style: { fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)' } }, pl(T.length, 'tipo', 'tipos') + ': ' + T.join(' · ') + ' · ' + pl(usados, 'sección, campo o foto con «No aplica en»', 'secciones, campos o fotos con «No aplica en»')) : null,
      P0 && !P0.existe ? h('span', { role: 'alert', style: { fontSize: 13, color: 'var(--color-danger)' } }, 'El campo «' + P0.nombre + '» ya no está en esta versión: elige otro o quítalo.') : null); }
  // Aviso del informe: «Formulario adaptado a: <tipo> · n preguntas no aplican» con «Ver todo» (solo lectura) o «Volver al formulario adaptado».
  function Aviso(p) { const N = NS(), A = N.Alert, Btn = N.Button, n = p.n || 0, nf = p.nFotos || 0;
    const txt = 'Formulario adaptado a: ' + p.tipo + ' · ' + pl(n, 'pregunta no aplica', 'preguntas no aplican') + (nf ? ' · ' + pl(nf, 'foto no aplica', 'fotos no aplican') : '');
    const det = p.verTodo ? 'Ves todo el formulario en solo lectura; lo que no aplica a ' + p.tipo + ' lleva la marca «No aplica».' : 'Lo que no aplica no se muestra, no se imprime ni se califica. Si ya tenía respuesta, se conserva en los datos del informe.' + (p.conservados ? ' (' + pl(p.conservados, 'dato conservado', 'datos conservados') + ')' : '');
    const acc = Btn ? h(Btn, { variant: 'ghost', size: 'sm', onClick: p.onVerTodo }, p.verTodo ? 'Volver al formulario adaptado' : 'Ver todo (solo lectura)') : h('button', { type: 'button', onClick: p.onVerTodo }, p.verTodo ? 'Volver al formulario adaptado' : 'Ver todo');
    const cuerpo = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '6px 12px' } }, h('span', { style: { fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)', flex: '1 1 320px', minWidth: 0 } }, det), acc);
    return h('div', { 'data-form-adaptado': p.tipo, 'data-ver-todo': p.verTodo ? '1' : '0', style: { minWidth: 0 } }, A ? h(A, { tone: 'info', size: 'sm', title: txt }, cuerpo) : h('div', { role: 'status' }, h('strong', null, txt), cuerpo)); }

  W.SiriusPerfilRiesgo = { __v: 1, TIPOS_CAMPO, candidatos, perfil, tipos, retirados, lista, poner, ponerEn, tipoDe, un, condGiro, excluyeCond, mapa, fotoNA, cuenta, textoCuenta, resumenNA, heredado, esPregunta, usaCaptura, cambios };
  W.SiriusPerfilRiesgoBloque = Bloque; W.SiriusNoAplicaSelector = Selector; W.SiriusNoAplicaChips = Chips; W.SiriusNoAplicaCelda = ChipsCelda; W.SiriusPerfilAviso = Aviso;
})();
