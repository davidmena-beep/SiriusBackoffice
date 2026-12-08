// SIRIUS · Etapa IA-5b · SQL 161 · DEC-355 a 360: el paso de foto en cuatro bloques con un solo dueño cada uno (Formularios › Pasos de foto).
//   Captura (cómo se toma: el paso) · Comprobación de la foto (¿es la correcta?: el paso) · Lectura automática (qué se lee: el lector, que el paso ajusta)
//   · Es evidencia de (dónde se ve: el paso). La pantalla no cambia cómo se lee ni qué se valida: muestra y edita lo que el SQL 161 dejó en la base.
// Datos del paso:
//   paso.lectura = { lector, ajustes: { dato: campo | '' } }   ('' = «No usar»; sin la clave, el dato sigue el mapa por defecto del lector)
//   paso.lectura = { lector, mapa: { dato: campo }, fijos? }     (mapa propio, anterior al mapa por defecto: los pasos de Equipo)
//   paso.comprobacion = { tipo: 'vehiculo'|'vin'|'km'|'ninguna', vista, cobertura, lateralMin, frenteMax, usarIgual, accion: 'avisa' }
// window.SiriusPasoLectura = { efectivo, llenados, llenados /* FM-9 */, comprobDe, comprobTxt, sql161, revisar, nAjustes, lectorDe, lecId, mapaPropio, COMPROB_BASE }
// Componentes: SiriusPasoBloque (tarjeta de un bloque), SiriusLecturaForm (tarjeta de arriba, solo lectura), SiriusComprobacionPaso, SiriusLecturaBloque.
(function () {
  if (window.SiriusPasoLectura) return;
  const R = () => window.React, h = (...a) => R().createElement(...a);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const LS = () => window.SiriusLectores || {};
  const CARAS_TXT = () => LS().CARAS_TXT || { cadaPaso: 'Cada paso lee su cara', conjunto: 'Un documento en varias caras', varios: 'Varios documentos' }; // IA-5a: mismas etiquetas
  const CARAS_CORTO = () => LS().CARAS_CORTO || { cadaPaso: 'Cada paso', conjunto: 'En conjunto', varios: 'Varios' };
  const carasDe = (l) => (l && ['cadaPaso', 'conjunto', 'varios'].indexOf(l.caras) >= 0 ? l.caras : 'cadaPaso');
  const lectores = () => ((window.SIRIUS_DATOS_IA || {}).lectores) || [];
  const lectorDe = (id) => (id ? lectores().find((l) => l.id === id) || null : null);
  const lecId = (s) => (s && s.lectura && typeof s.lectura === 'object' && s.lectura.lector ? String(s.lectura.lector) : '');
  const mapaPropio = (s) => !!(s && s.lectura && s.lectura.mapa && typeof s.lectura.mapa === 'object' && Object.keys(s.lectura.mapa).length);
  const ajustesDe = (s) => (s && s.lectura && s.lectura.ajustes && typeof s.lectura.ajustes === 'object' ? s.lectura.ajustes : {});
  const nAjustes = (s) => Object.keys(ajustesDe(s)).length;
  const llena = (m) => !!m && m.uso === 'llena' && !!m.campo;
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const listaTxt = (L) => (L.length <= 1 ? L[0] || '' : L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1]);
  // Prioridad del mapa por defecto cuando otro lector vigente llena el mismo campo (IA-5a: «Manda (1 de N)» / «Llena si falta (k de N)»).
  const prioDe = (m) => { if (!llena(m)) return null; const n = lectores().filter((x) => x.estado === 'Vigente' && (x.mapa || []).some((y) => llena(y) && y.campo === m.campo)).length; return n > 1 ? { k: +m.prioridad || 1, n } : null; };
  const prioTxt = (p) => (!p ? '' : p.k === 1 ? 'manda (1 de ' + p.n + ')' : 'llena si falta (' + p.k + ' de ' + p.n + ')');
  // Mapa efectivo del paso: el mapa por defecto del lector con los ajustes del paso.
  function efectivo(s, l) { l = l || lectorDe(lecId(s)); if (!l) return []; const aj = ajustesDe(s);
    return (l.datos || []).map((d) => { const m = (l.mapa || []).find((x) => x && x.dato === d.id) || null, def = { campo: (m && m.campo) || null, uso: llena(m) ? 'llena' : 'controles', prio: prioDe(m) };
      const tiene = Object.prototype.hasOwnProperty.call(aj, d.id), a = tiene ? aj[d.id] : undefined, estado = !tiene ? 'Heredado' : !a ? 'No usar' : 'Ajustado';
      return { dato: d.id, nombre: d.nombre || d.id, tipo: d.tipo, def, aj: a, estado, campo: estado === 'Heredado' ? def.campo : estado === 'No usar' ? null : a, uso: estado === 'Heredado' ? def.uso : estado === 'No usar' ? 'no' : 'llena' }; }); }
  // FM-9: los datos que el paso manda a un campo con uso «llena»: su mapa efectivo (el del lector con los ajustes del paso) o, en los pasos de Equipo, su mapa propio.
  // Prioridad: la del mapa del lector para ese dato y ese campo (1 si no la trae). Formularios muestra la precarga con esto: una sola fuente.
  function llenados(s, l) { l = l || lectorDe(lecId(s)); if (!l) return [];
    const prio = (d, k) => { const m = (l.mapa || []).find((x) => x && x.dato === d && x.campo === k); return +(m && m.prioridad) || 1; }, nom = (d) => { const x = (l.datos || []).find((y) => y && y.id === d); return (x && x.nombre) || d; };
    if (mapaPropio(s)) { const M = s.lectura.mapa; return Object.keys(M).map((d) => { const k = M[d] && typeof M[d] === 'object' ? M[d].campo : M[d]; return k ? { dato: d, nombre: nom(d), campo: String(k), prioridad: prio(d, String(k)) } : null; }).filter(Boolean); }
    return efectivo(s, l).filter((r) => r.uso === 'llena' && r.campo).map((r) => ({ dato: r.dato, nombre: r.nombre, campo: r.campo, prioridad: prio(r.dato, r.campo) })); }
  // Comprobación: la del paso; sin ella, la misma regla con que el SQL 161 la dejó en la base (silueta → vehículo con su vista; VIN; kilometraje; lo demás, ninguna).
  const COMPROB_BASE = { cobertura: 35, lateralMin: 1.45, frenteMax: 2.1, usarIgual: true, accion: 'avisa' };
  const guiaDe = (s) => { if (s && s.guia && s.guia.tipo) return s.guia; const t = String((s && s.guide) || '').toLowerCase(); if (!/^silueta/.test(t)) return null; return { tipo: 'silueta', vista: /izquierd|derech|lateral/.test(t) ? 'lateral' : /posterior/.test(t) ? 'posterior' : 'frente' }; };
  function porRegla(s) { const g = guiaDe(s), id = lecId(s);
    if (g && g.tipo === 'silueta' && !(s.group === 'Documentos')) return Object.assign({ tipo: 'vehiculo', vista: /^lateral/.test(g.vista || '') ? 'lateral' : g.vista === 'posterior' ? 'posterior' : 'frente' }, COMPROB_BASE);
    if (id === 'LEC-VIN') return Object.assign({ tipo: 'vin', vista: '' }, COMPROB_BASE);
    if (id === 'LEC-KM') return Object.assign({ tipo: 'km', vista: '' }, COMPROB_BASE);
    return Object.assign({ tipo: 'ninguna', vista: '' }, COMPROB_BASE); }
  const comprobDe = (s) => Object.assign({}, COMPROB_BASE, { tipo: 'ninguna', vista: '' }, (s && s.comprobacion) || porRegla(s || {}));
  const COMP_TIPOS = [['ninguna', 'Ninguna'], ['vehiculo', 'Vehículo con su vista'], ['vin', 'VIN legible'], ['km', 'Kilometraje legible']];
  const VISTAS = [['frente', 'Frente'], ['posterior', 'Posterior'], ['lateral', 'Lateral']];
  const comprobTxt = (c) => (!c ? '—' : c.tipo === 'vehiculo' ? 'Vehículo · ' + ((VISTAS.find((v) => v[0] === c.vista) || [0, 'Frente'])[1]).toLowerCase() + ' · ' + (c.cobertura || 35) + ' %' : c.tipo === 'vin' ? 'VIN legible' : c.tipo === 'km' ? 'Kilometraje legible' : 'Ninguna');
  // Datos de la demostración (SQL 161): lector explícito y comprobación de cada paso sin ellos. tabla = { idPaso: idLector }.
  function sql161(steps, tabla) { (steps || []).forEach((s) => { if (!s) return; if (s.lectura === undefined || s.lectura === null) s.lectura = { lector: (tabla && tabla[s.id]) || '', ajustes: {} }; if (!s.comprobacion) s.comprobacion = porRegla(s); }); return steps; }
  // Revisión al publicar, grupo «D · Lectura» (la misma que devuelve la base con formulario_revision_lectura; sin conexión, la hace el navegador).
  function revisar(v, campos) { const filas = [], add = (c, d) => filas.push({ e: 'AVISO', a: 'D · Lectura', c, d }), ex = {}; (campos || []).forEach((c) => { ex[c.key] = c; });
    const steps = (v && v.steps) || [], lb = (k) => (ex[k] ? ex[k].label + ' (' + k + ')' : k);
    steps.forEach((s) => { const id = lecId(s); if (!id) return; const l = lectorDe(id);
      if (!l || l.estado !== 'Vigente') add('El lector del paso no está vigente', '«' + s.name + '» lee con «' + (l ? l.nombre : id) + '» (' + id + (l ? ', ' + l.estado : ', no está en Motores de IA') + '): la foto queda como evidencia hasta que el lector esté Vigente');
      if (!l || mapaPropio(s)) return;
      efectivo(s, l).forEach((r) => { if (r.campo && !ex[r.campo]) add('El mapa manda un dato a un campo que la versión no tiene', '«' + s.name + '» · ' + r.nombre + ' → ' + r.campo + (r.estado === 'Ajustado' ? ' (ajustado en el paso)' : ' (mapa por defecto de «' + l.nombre + '»)') + ': el dato no se guarda'); }); });
    const grupos = {}; steps.forEach((s) => { const id = lecId(s), l = lectorDe(id); if (l && carasDe(l) === 'conjunto' && !mapaPropio(s)) (grupos[id] = grupos[id] || []).push(s); });
    Object.keys(grupos).forEach((id) => { const L = grupos[id], l = lectorDe(id); if (L.length < 2) return; (l.datos || []).forEach((d) => { const por = L.map((s) => ({ s, r: efectivo(s, l).find((x) => x.dato === d.id) })), dist = Array.from(new Set(por.map((x) => x.r && x.r.campo).filter(Boolean)));
      if (dist.length > 1) add('Un documento en varias caras manda el mismo dato a campos distintos', '«' + l.nombre + '» · ' + (d.nombre || d.id) + ': ' + por.map((x) => '«' + x.s.name + '» → ' + (x.r && x.r.campo ? lb(x.r.campo) : 'No usar')).join(' · ')); }); });
    return filas; }

  // ---------- Piezas de la interfaz ----------
  const chipG = (t, key) => h('span', { key, style: { display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 999, background: 'var(--surface-subtle, #EEF1F5)', fontSize: 12, fontWeight: 700, color: 'var(--text-body)', whiteSpace: 'nowrap' } }, t);
  const TONO = { Heredado: ['var(--surface-subtle, #EEF1F5)', 'var(--text-body)'], Ajustado: ['#FFF4DC', '#7A4F0E'], 'No usar': ['#FDECEC', '#A1251B'] };
  const chipE = (t) => h('span', { 'data-estado': t, style: { display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 999, background: TONO[t][0], fontSize: 12, fontWeight: 700, color: TONO[t][1], whiteSpace: 'nowrap' } }, t);
  const ayuda = (t, id) => h('span', { id, style: { fontSize: 12.5, lineHeight: 1.45, color: 'var(--text-muted)' } }, t);
  const etq = (t, id) => h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, t);
  const selS = (dis) => ({ width: '100%', height: 36, padding: '0 8px', border: '1.5px solid var(--input-outlined-border, #8a99ab)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle, #F4F6F8)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', boxSizing: 'border-box', minWidth: 0, cursor: dis ? 'not-allowed' : 'pointer' });
  const sel = (id, val, opts, on, o) => { o = o || {}; const dis = !!o.dis; return h('select', { id, value: val == null ? '' : val, 'aria-disabled': dis ? 'true' : undefined, disabled: o.fijo ? true : undefined, 'data-motivo': o.why || undefined, title: o.why || undefined, 'aria-label': o.aria, 'aria-describedby': o.desc, onChange: (e) => { if (!dis && on) on(e.target.value); }, style: Object.assign(selS(dis || o.fijo), o.style || {}) }, opts.map(([v, t]) => h('option', { key: String(v), value: v }, t))); };
  const campo = (lbl, id, ctl, o) => h('div', { style: Object.assign({ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }, (o && o.style) || {}) }, etq(lbl, id), ctl);
  const btnS = (dis) => ({ height: 36, padding: '0 14px', border: '1.5px solid var(--border-default, #C9D2DC)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer' });
  const btn = (t, on, o) => { o = o || {}; return h('button', { type: 'button', id: o.id, 'aria-disabled': o.why ? 'true' : undefined, 'data-motivo': o.why || undefined, title: o.why || undefined, 'aria-expanded': o.exp, onClick: () => { if (!o.why && on) on(); }, style: btnS(!!o.why) }, t); };

  // Tarjeta de un bloque del paso: título numerado, chip gris con la pregunta que responde y ayuda en gris.
  function SiriusPasoBloque(p) { const id = 'pb-' + (p.id || 'b') + '-t';
    return h('section', { 'aria-labelledby': id, 'data-bloque': p.id || undefined, style: { display: 'flex', flexDirection: 'column', gap: 12, padding: '16px 18px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0, boxSizing: 'border-box' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 10px' } }, h('h3', { id, style: { margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, (p.n ? p.n + ' · ' : '') + p.titulo), p.pregunta ? chipG(p.pregunta) : null),
        p.ayuda ? ayuda(p.ayuda) : null), p.children); }

  // ---------- Tarjeta «Lectura automática de este formulario» (solo lectura) ----------
  function SiriusLecturaForm(p) { const steps = (p.pasos || []).filter(Boolean), grupos = [], sin = steps.filter((s) => !lecId(s) && !(s.group === 'Video'));
    steps.forEach((s) => { const id = lecId(s); if (!id) return; let g = grupos.find((x) => x.id === id); if (!g) { g = { id, l: lectorDe(id), pasos: [] }; grupos.push(g); } g.pasos.push(s); });
    const thS = { padding: '8px 10px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', background: 'var(--surface-subtle, #F4F6F8)', borderBottom: '1px solid var(--border-subtle)' };
    const tdS = { padding: '8px 10px', fontSize: 13.5, color: 'var(--text-body)', verticalAlign: 'middle', borderTop: '1px solid var(--border-subtle)' };
    const filas = grupos.map((g) => { const l = g.l, propio = g.pasos.some(mapaPropio), conj = l && carasDe(l) === 'conjunto', aj = conj ? new Set([].concat(...g.pasos.map((s) => Object.keys(ajustesDe(s))))).size : g.pasos.reduce((t, s) => t + nAjustes(s), 0);
      const U = (l && l.umbrales) || {}, mapa = propio ? 'Mapa propio' : aj ? pl(aj, 'ajuste', 'ajustes') : 'Heredado';
      return h('tr', { key: g.id, 'data-lf-lector': g.id, 'data-lf-mapa': mapa, style: { background: aj ? '#FFF8E6' : undefined } },
        h('td', { style: tdS }, h('strong', { style: { color: 'var(--text-strong)' } }, g.pasos[0].name), g.pasos.length > 1 ? ' · ' + g.pasos.slice(1).map((s) => s.name).join(' · ') : null),
        h('td', { style: tdS }, l ? l.nombre : g.id, l && l.estado !== 'Vigente' ? h('span', { style: { display: 'block', fontSize: 12, fontWeight: 700, color: '#8a5a00' } }, l.estado + ' · no se lee') : !l ? h('span', { style: { display: 'block', fontSize: 12, fontWeight: 700, color: '#8a5a00' } }, 'No está en Motores de IA') : null),
        h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, l ? CARAS_CORTO()[carasDe(l)] : '—'),
        h('td', { style: Object.assign({}, tdS, { whiteSpace: 'nowrap' }) }, l ? (U.asignar != null ? U.asignar : '—') + ' % · ' + (U.porConfirmar != null ? U.porConfirmar : '—') + ' %' : '—'),
        h('td', { style: tdS }, h('span', { style: { display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 999, background: aj ? '#FFF4DC' : 'var(--surface-subtle, #EEF1F5)', fontSize: 12, fontWeight: 700, color: aj ? '#7A4F0E' : 'var(--text-body)', whiteSpace: 'nowrap' } }, mapa))); });
    return h('section', { 'aria-labelledby': 'lf-t', 'data-lectura-form': grupos.length, style: { flex: '2 1 520px', display: 'flex', flexDirection: 'column', gap: 12, padding: '20px 24px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 10px' } }, h('h2', { id: 'lf-t', style: { margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' } }, 'Lectura automática de este formulario'), chipG('solo lectura')),
        ayuda('Qué lector lee cada paso. La confianza para precargar, la prioridad entre lectores y el mapa por defecto se configuran en cada lector (Motores de IA); aquí cada paso solo elige su lector y ajusta el mapa.')),
      grupos.length ? h('div', { style: { border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' } }, h('table', { 'aria-label': 'Lectores de los pasos de esta versión', style: { width: '100%', borderCollapse: 'collapse', tableLayout: 'auto' } },
        h('thead', null, h('tr', null, ['Paso', 'Lector', 'Caras', 'Precarga · por confirmar', 'Mapa'].map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))), h('tbody', null, filas)))
        : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Ningún paso tiene lector: las fotos quedan como evidencia.'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } }, h('span', { 'data-lf-sin': sin.length, style: { fontSize: 13, color: 'var(--text-muted)' } }, pl(sin.length, 'paso sin lector', 'pasos sin lector') + ': la foto queda como evidencia'),
        btn('Ver lectores en Motores de IA', () => p.onIr && p.onIr(''), { id: 'lf-ir' }))); }

  // ---------- Bloque 2 · Comprobación de la foto ----------
  const COB = []; for (let x = 10; x <= 90; x += 5) COB.push(x);
  const rango = (a, b, paso) => { const L = []; for (let x = Math.round(a * 100); x <= Math.round(b * 100) + 0.1; x += Math.round(paso * 100)) L.push(x / 100); return L; };
  const FRE = rango(1.5, 3, 0.1), LAT = rango(1, 2.5, 0.05), coma = (x) => String(x).replace('.', ',');
  const conValor = (L, v) => (L.some((x) => Math.abs(x - v) < 1e-9) || v == null || isNaN(v) ? L : L.concat([v]).sort((a, b) => a - b));
  function SiriusComprobacionPaso(p) { const s = p.paso || {}, ro = !!p.ro, why = ro ? p.roWhy || 'Solo lectura' : '', c = comprobDe(s), pre = 'cp-' + String(s.id || 'x').replace(/[^a-z0-9_]/gi, '');
    const set = (patch, txt) => { if (ro || !p.onCambio) return; const n = Object.assign({}, c, patch, { accion: 'avisa' }); if (n.tipo !== 'vehiculo') n.vista = ''; else if (!n.vista) n.vista = 'frente'; p.onCambio(n, txt); };
    const Sw = (window.AseguradoraDelSurDesignSystem_4fbf29 || {}).Switch;
    return h('div', { 'data-comprobacion': c.tipo, style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 } },
        campo('Qué comprueba', pre + '-tipo', sel(pre + '-tipo', c.tipo, COMP_TIPOS, (v) => set({ tipo: v }, 'Comprobación de la foto: ' + (COMP_TIPOS.find((x) => x[0] === v) || [0, v])[1]), { dis: ro, why })),
        c.tipo === 'vehiculo' ? campo('Vista', pre + '-vista', sel(pre + '-vista', c.vista || 'frente', VISTAS, (v) => set({ vista: v }, 'Vista: ' + (VISTAS.find((x) => x[0] === v) || [0, v])[1]), { dis: ro, why })) : null),
      c.tipo === 'vehiculo' ? h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, alignItems: 'end' } },
        campo('Cobertura mínima (%)', pre + '-cob', sel(pre + '-cob', String(c.cobertura), conValor(COB, +c.cobertura).map((x) => [String(x), String(x)]), (v) => set({ cobertura: +v }, 'Cobertura mínima: ' + v + ' %'), { dis: ro, why })),
        c.vista === 'lateral' ? campo('Lateral: ancho ÷ alto mayor que', pre + '-lat', sel(pre + '-lat', String(c.lateralMin), conValor(LAT, +c.lateralMin).map((x) => [String(x), coma(x)]), (v) => set({ lateralMin: +v }, 'Lateral: ancho ÷ alto mayor que ' + coma(v)), { dis: ro, why }))
          : campo('Frente: ancho ÷ alto menor que', pre + '-fre', sel(pre + '-fre', String(c.frenteMax), conValor(FRE, +c.frenteMax).map((x) => [String(x), coma(x)]), (v) => set({ frenteMax: +v }, 'Frente: ancho ÷ alto menor que ' + coma(v)), { dis: ro, why }))) : null,
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Si no cumple'), h('span', { 'data-cp-accion': 'avisa', style: { fontSize: 13.5, color: 'var(--text-body)' } }, 'Avisa: la foto se acepta con un aviso para el back-office (DEC-213)')),
      c.tipo !== 'ninguna' ? h('div', { 'data-cp-igual': c.usarIgual !== false ? '1' : '0', style: { display: 'flex', flexDirection: 'column', gap: 2 } },
        Sw ? h(Sw, { checked: c.usarIgual !== false, onChange: (v) => set({ usarIgual: !!v }, '«Mi foto es correcta: usarla igual»: ' + (v ? 'sí' : 'no')), unavailableReason: why || undefined, label: '«Mi foto es correcta: usarla igual»' })
          : h('label', null, h('input', { type: 'checkbox', checked: c.usarIgual !== false, disabled: ro, onChange: (e) => set({ usarIgual: e.target.checked }) }), ' «Mi foto es correcta: usarla igual»'),
        ayuda('Se ofrece desde el segundo rechazo del mismo paso.')) : null,
      ayuda('Capa 1: la app rechaza en el momento la foto que no corresponde al paso; capa 2: SIRIUS la revisa con IA-07. Se registran los rechazos y las fotos usadas igual para ajustar los umbrales.')); }

  // ---------- Bloque 3 · Lectura automática ----------
  function SiriusLecturaBloque(p) { const s = p.paso || {}, steps = p.pasos || [], ro = !!p.ro, why = ro ? p.roWhy || 'Solo lectura' : '', campos = (p.campos || []).filter((c) => c && c.key), pre = 'lb';
    const ab = R().useState(false), abierto = ab[0], setAbierto = ab[1], fl = R().useState('todos'), filtro = fl[0], setFiltro = fl[1];
    R().useEffect(() => { setAbierto(!!p.abierto); setFiltro('todos'); }, [s.id]);
    const id = lecId(s), l = lectorDe(id), caras = l ? carasDe(l) : '', propio = mapaPropio(s), vig = lectores().filter((x) => x.estado === 'Vigente'), bor = lectores().filter((x) => x.estado === 'Borrador'), baja = lectores().filter((x) => x.estado === 'Dado de baja' && x.id === id);
    const lb = (k) => { const c = campos.find((x) => x.key === k); return c ? c.label : k; };
    const junto = l && caras === 'conjunto' ? steps.filter((x) => x.id !== s.id && lecId(x) === id && !mapaPropio(x)) : [];
    const cambiar = (fn, txt) => { if (ro || !p.onCambio) return; p.onCambio(fn, txt); };
    const elegir = (v) => { if (v === id) return; const n = lectorDe(v);
      cambiar((ss) => { const x = ss.find((y) => y.id === s.id); if (!x) return; const fijos = x.lectura && x.lectura.fijos;
        if (!v) x.lectura = { lector: '', ajustes: {} };
        else if (n && (n.mapa || []).length) x.lectura = { lector: v, ajustes: {} };
        else { const A = window.SiriusAuto, m = n && A && A.lecSugerir ? A.lecSugerir(n, x, campos) : {}; x.lectura = Object.assign({ lector: v, mapa: m }, fijos && Object.keys(fijos).length ? { fijos } : {}); } /* lecSugerir: solo propone el mapa propio de un lector de IA sin mapa por defecto */ },
        !v ? 'Lectura automática: sin lectura' : 'Lector «' + (n ? n.nombre : v) + '»' + (n && n.estado !== 'Vigente' ? ' (' + n.estado + ': no se lee)' : '')); };
    const opts = [['', 'Sin lectura']].concat(vig.map((x) => [x.id, x.nombre + ' · ' + x.id + ' · Vigente']), bor.map((x) => [x.id, x.nombre + ' · ' + x.id + ' · Borrador · no se lee']), baja.map((x) => [x.id, x.nombre + ' · ' + x.id + ' · Dado de baja · no se lee']), id && !l ? [[id, id + ' · no está en Motores de IA']] : []);
    const filas = efectivo(s, l), nAj = filas.filter((r) => r.estado !== 'Heredado').length, nSin = filas.filter((r) => r.estado === 'Heredado' && !r.def.campo).length;
    const objetivo = (ss) => { const x = ss.find((y) => y.id === s.id); if (!x) return []; return caras === 'conjunto' ? ss.filter((y) => y.id === s.id || (lecId(y) === id && !mapaPropio(y))) : [x]; };
    const ponAjuste = (r, v) => cambiar((ss) => objetivo(ss).forEach((x) => { const aj = Object.assign({}, ajustesDe(x)); if (v === '__her') delete aj[r.dato]; else aj[r.dato] = v; x.lectura = Object.assign({}, x.lectura || { lector: id }, { ajustes: aj }); }),
      r.nombre + ': ' + (v === '__her' ? 'heredado' : v === '' ? 'no usar' : lb(v)) + (junto.length ? ' (también en ' + listaTxt(junto.map((x) => '«' + x.name + '»')) + ')' : ''));
    const volver = () => cambiar((ss) => objetivo(ss).forEach((x) => { x.lectura = Object.assign({}, x.lectura, { ajustes: {} }); }), 'Mapa de este formulario: todo vuelve a lo heredado' + (junto.length ? ' en ' + (junto.length + 1) + ' pasos' : ''));
    const COMPAT = (window.SiriusAuto && window.SiriusAuto.LEC_COMPAT) || {};
    const defTxt = (r) => (r.def.campo ? lb(r.def.campo) + ' · ' + (r.def.uso === 'llena' ? 'llena' + (r.def.prio ? ' (' + r.def.prio.k + ')' : '') : 'solo controles') : 'Sin campo · solo controles');
    const queLee = filas.filter((r) => r.campo), chipsMax = 6;
    const chipQ = (r) => h('span', { key: r.dato, 'data-lee': r.dato, style: { display: 'inline-flex', alignItems: 'center', minHeight: 26, padding: '2px 10px', borderRadius: 999, background: 'var(--color-brand-wash, #E6F4FA)', fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)' } },
      r.nombre + ' → ' + lb(r.campo) + ' · ' + (r.uso === 'llena' ? (r.estado === 'Heredado' && r.def.prio ? prioTxt(r.def.prio) : 'llena') : 'solo controles'));
    const vis = filas.filter((r) => filtro === 'ajustados' ? r.estado !== 'Heredado' : filtro === 'sin' ? r.estado === 'Heredado' && !r.def.campo : true);
    const thS = { padding: '8px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', background: 'var(--surface-subtle, #F4F6F8)', borderBottom: '1px solid var(--border-subtle)' };
    const tdS = { padding: '6px 8px', fontSize: 13.5, color: 'var(--text-body)', verticalAlign: 'middle', borderTop: '1px solid var(--border-subtle)' };
    const seg = (k, t) => h('button', { key: k, type: 'button', 'aria-pressed': filtro === k ? 'true' : 'false', 'data-filtro': k, onClick: () => setFiltro(k), style: { height: 32, padding: '0 12px', border: 'none', borderLeft: k === 'todos' ? 'none' : '1px solid var(--border-default, #C9D2DC)', background: filtro === k ? 'var(--color-brand-dark, #00507A)' : '#FFFFFF', color: filtro === k ? '#FFFFFF' : 'var(--text-strong)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' } }, t);
    const tabla = h('div', { 'data-lb-mapa': filas.length, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } }, h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Mapa de este formulario'),
        h('div', { role: 'group', 'aria-label': 'Filtrar el mapa', style: { display: 'inline-flex', border: '1px solid var(--border-default, #C9D2DC)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' } }, seg('todos', 'Todos (' + filas.length + ')'), seg('ajustados', 'Ajustados (' + nAj + ')'), seg('sin', 'Sin campo (' + nSin + ')'))),
      ayuda('«Heredado» sigue lo que diga el lector; si cambia el lector, cambia aquí. «Ajustado» queda fijo para este formulario.'),
      h('div', { style: { border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflowX: 'auto' } }, h('table', { 'aria-label': 'Mapa de este formulario', style: { width: '100%', minWidth: 640, borderCollapse: 'collapse', tableLayout: 'fixed' } },
        h('colgroup', null, h('col', { style: { width: '19%' } }), h('col', { style: { width: '22%' } }), h('col', { style: { width: 96 } }), h('col', null), h('col', { style: { width: 150 } })),
        h('thead', null, h('tr', null, ['Dato del documento', 'Mapa por defecto del lector', 'En este formulario', 'Campo', 'Uso'].map((c) => h('th', { key: c, scope: 'col', style: thS }, c)))),
        h('tbody', null, vis.map((r) => { const ok = COMPAT[r.tipo] || null, comp = campos.filter((c) => !ok || ok.indexOf(c.type) >= 0), idc = pre + '-c-' + r.dato;
          const op = [['__her', 'Heredado: ' + (r.def.campo ? lb(r.def.campo) : 'sin campo')], ['', 'No usar']].concat(comp.map((c) => [c.key, c.label + ' · ' + c.key]));
          if (r.estado === 'Ajustado' && !comp.some((c) => c.key === r.aj)) op.push([r.aj, r.aj + ' · no está en esta versión']);
          return h('tr', { key: r.dato, 'data-lb-dato': r.dato, style: { background: r.estado !== 'Heredado' ? '#FFF8E6' : undefined } },
            h('td', { style: Object.assign({}, tdS, { fontWeight: r.def.prio ? 700 : 400, color: 'var(--text-strong)' }) }, r.nombre),
            h('td', { style: Object.assign({}, tdS, { color: 'var(--text-muted)' }) }, defTxt(r)),
            h('td', { style: tdS }, chipE(r.estado)),
            h('td', { style: tdS }, sel(idc, r.estado === 'Heredado' ? '__her' : r.aj, op, (v) => ponAjuste(r, v), { dis: ro, why, aria: 'Campo para «' + r.nombre + '» en este formulario', style: { height: 30, fontSize: 13 } })),
            h('td', { style: tdS }, sel(pre + '-u-' + r.dato, r.uso, [['llena', 'Llena el campo'], ['controles', 'Solo controles y visor'], ['no', 'No se usa']], null, { fijo: true, aria: 'Uso de «' + r.nombre + '»', why: 'El uso sale del campo: con campo, llena; sin campo, solo controles', style: { height: 30, fontSize: 13 } }))); })))),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } }, btn('Volver todo a lo heredado', volver, { id: 'lb-volver', why: why || (nAj ? '' : 'No hay ajustes') }), btn('Ver el lector en Motores de IA', () => p.onIr && p.onIr(id), { id: 'lb-ir' })));
    const verde = junto.length ? h('div', { role: 'note', 'data-lb-junto': String(junto.length + 1), style: { display: 'flex', gap: 8, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: '#E8F5EC', fontSize: 13, lineHeight: 1.45, color: 'var(--text-strong)' } },
      h('span', { 'aria-hidden': 'true', style: { width: 8, height: 8, marginTop: 5, flex: 'none', borderRadius: '50%', background: '#1E7B45' } }),
      h('span', null, h('strong', null, 'Un documento en varias caras: '), 'esta foto y ' + listaTxt(junto.map((x) => '«' + x.name + '»')) + ' se leen como un solo documento y comparten el mapa. Un ajuste aquí vale para los ' + (junto.length + 1) + ' pasos.')) : null;
    return h('div', { 'data-lectura-bloque': id || '-', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      h('style', null, '[data-paso-bloques] [data-bloque="lectura"]:has([data-lb-mapa]){grid-column:1 / -1}'), /* con el mapa abierto, el bloque ocupa las dos columnas (sin desplazamiento lateral) */
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 } },
        campo('Lector', pre + '-lector', sel(pre + '-lector', id, opts, elegir, { dis: ro, why }), { style: { gridColumn: '1 / -1' } }),
        campo('Caras (del lector)', pre + '-caras', sel(pre + '-caras', caras || '-', [[caras || '-', l ? CARAS_TXT()[caras] : '—']], null, { fijo: true, why: 'Las caras se definen en el lector (Motores de IA › Lectores)' })),
        l && caras === 'conjunto' ? campo('Se lee junto con', pre + '-junto', sel(pre + '-junto', 'j', [['j', junto.length ? junto.map((x) => x.name).join(' · ') : 'Ningún otro paso']], null, { fijo: true, why: 'Los otros pasos de esta versión con el mismo lector' })) : null),
      verde,
      id && (!l || l.estado !== 'Vigente') ? h('div', { role: 'note', 'data-lb-aviso': '1', style: { padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: '#FFF4DB', fontSize: 13, fontWeight: 700, color: '#8a5a00' } }, (l ? l.estado : 'No está en Motores de IA') + ' · no se lee: hasta que el lector esté Vigente en Motores de IA › Lectores, la foto queda como evidencia.') : null,
      !id ? ayuda('Sin lectura: la foto queda como evidencia.') : null,
      id && !propio && l ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Qué lee'),
        queLee.length ? h('div', { 'data-lb-quelee': queLee.length, style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, queLee.slice(0, chipsMax).map(chipQ), queLee.length > chipsMax ? h('span', { style: { alignSelf: 'center', fontSize: 12.5, color: 'var(--text-muted)' } }, 'y ' + (queLee.length - chipsMax) + ' más en el mapa') : null)
          : ayuda('Ningún dato va a un campo de este formulario.')) : null,
      id && !propio && l ? (abierto ? tabla : null) : null,
      id && !propio && l ? h('div', null, btn(abierto ? 'Ocultar el mapa' : 'Ver y ajustar el mapa (' + filas.length + ')', () => setAbierto(!abierto), { id: 'lb-abrir', exp: abierto ? 'true' : 'false' })) : null,
      propio ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('div', { role: 'note', 'data-lb-propio': '1', style: { padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle, #F4F6F8)', fontSize: 13, color: 'var(--text-body)' } }, 'Este paso tiene su propio mapa (anterior al mapa por defecto del lector).'),
        h('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Mapa propio del paso'),
        window.SiriusLecturaPaso ? h(window.SiriusLecturaPaso, { paso: s, campos, ro, roWhy: p.roWhy, soloMapa: true, onCambio: (lec, txt) => cambiar((ss) => { const x = ss.find((y) => y.id === s.id); if (x) x.lectura = lec ? clone(lec) : { lector: '', ajustes: {} }; }, txt) }) : null) : null); }

  window.SiriusPasoLectura = { efectivo, llenados /* FM-9 */, comprobDe, comprobTxt, sql161, revisar, nAjustes, lectorDe, lecId, mapaPropio, ajustesDe, COMPROB_BASE, COMP_TIPOS };
  window.SiriusPasoBloque = SiriusPasoBloque; window.SiriusLecturaForm = SiriusLecturaForm; window.SiriusComprobacionPaso = SiriusComprobacionPaso; window.SiriusLecturaBloque = SiriusLecturaBloque;
})();
