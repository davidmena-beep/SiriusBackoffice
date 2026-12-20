// SIRIUS · Calificación de un informe de Ramos Técnicos y Generales con el modelo vigente (v1.5 · RG-10b · SQL 231: la versión del formulario del informe (ver) para «No aplica»
//   por el tipo de riesgo: criterios «No aplica» fuera del denominador y módulos sin criterios que apliquen fuera de la calificación con su peso repartido; v1.4 · RG-3f: valores.__filas —el _fila de cada posición de las listas— y crits[].filas
//   [{ fila, pts }] en el resumen: los puntos por fila del mismo cálculo de la tabla; v1.0 · etapa RG-3b · 13/12/2026; v1.1 · RG-3s: modo provisional y final, casosBase; v1.2 · RG-3t: formularioDe, el modelo por el formulario sin la versión; v1.3 · RG-3u: sin la modalidad).
// SiriusScoring: el modelo vigente del formulario del informe (por su nombre o su nombreAnterior), los valores del informe para el motor (una lista por fila en las
// secciones que se repiten; los Cálculo ya calculados), el giro desde el campo que usan las reglas «giros» del modelo, el resumen que se guarda en
// respuestas.__scoring y la comparación con otra versión. SiriusCalifResumen: el bloque «Calificación · <modelo> v<n>» (total y banda con el color del
// modelo, barras por módulo con sus criterios, severidad con sus efectos y garantías, criterio sugerido). Lo usan «Criterio y decisión» del informe
// (cálculo en vivo) y la pestaña Calificación (resultado guardado, «Calculado con …», «El modelo vigente es v<m>» y «Recalcular» sin guardar).
// Nada propio: modelo, bandas, resultados, severidad y garantías salen del modelo vigente (SIRIUS_MOTOR.modelos()); los valores, del informe y de sus fórmulas.
(function () {
  'use strict';
  const W = window; if (W.SiriusScoring) return;
  const MO = () => W.SIRIUS_MOTOR;
  const cl = (x) => JSON.parse(JSON.stringify(x == null ? null : x));
  const r2 = (n) => (n == null || isNaN(n) ? null : Math.round(Number(n) * 100) / 100);
  const S = {};

  // ---------- Modelo vigente del formulario del informe ----------
  // RG-3t: el formulario de un informe: plantillaClave o, si falta, plantilla sin el « vN» final (la conexión entrega plantilla = clave + ' v' + versión
  //   cuando la versión no es 1). Como el Back-office al leer los informes enviados, pero solo con « v» + número.
  S.sinVersion = (t) => String(t == null ? '' : t).replace(/\s+v\d+(?:\.\d+)*$/i, '').trim(); /* solo « v» + número: un nombre que termine en una palabra con v (« vehículos») no se corta */
  // RG-3u: además, solo la parte antes del primer « · » (la modalidad: «… · Presencial»), la misma regla de cxInfForm en el Back-office.
  S.limpio = (t) => S.sinVersion(t).split(' · ')[0].trim();
  S.versionDe = (inf) => { if (!inf) return null; if (inf.plantillaVersion != null && inf.plantillaVersion !== '') return inf.plantillaVersion; const m = /\s+v(\d+)$/i.exec(String(inf.plantilla || '').trim()); return m ? Number(m[1]) : null; }; /* RG-10b: el número de la versión del formulario del informe */
  S.formularioDe = (inf) => (inf ? S.limpio(inf.plantillaClave) || S.limpio(inf.plantilla) : '');
  S.nombres = (nombre) => { const out = [S.limpio(nombre)].filter(Boolean), F = ((W.SIRIUS_FORMULARIOS || {}).formularios || []).find((f) => f && out.length && (f.name === out[0] || f.nombreAnterior === out[0])), V2 = W.SIRIUS_RG_V2;
    if (F) [F.name, F.nombreAnterior].forEach((x) => { if (x && out.indexOf(x) < 0) out.push(x); });
    if (V2 && out.length && (V2.formulario === out[0] || V2.nombreAnterior === out[0])) [V2.formulario, V2.nombreAnterior].forEach((x) => { if (x && out.indexOf(x) < 0) out.push(x); });
    return out; };
  S.versionVigente = (m) => (m ? (m.estado === 'Vigente' ? m.version : m.vigenteVersion || m.version) : null);
  // { m (lo publicado de la versión vigente), id, nombre, version } o null si el formulario no tiene un modelo vigente.
  S.modeloDe = (nombre) => { const M = MO(), noms = S.nombres(nombre); if (!M || !M.modelos || !noms.length) return null;
    const m = M.modelos().find((x) => x && noms.indexOf(x.plantilla) >= 0 && (x.estado === 'Vigente' || x.publicado)); if (!m) return null;
    return { m: M.vigente(m), id: m.id, nombre: m.nombre, version: S.versionVigente(m) }; };

  // ---------- Valores del informe para el motor ----------
  // Cada campo con su valor ({ valor } de la conexión o el valor de la pantalla). Una sección que se repite ([{ _fila, … }]) pasa a una lista por campo, en el
  // orden de las filas (vacío donde la fila no lo trae). Las claves que empiezan con «__» (__plantilla, __scoring) no son campos.
  S.valores = (val) => { const o = {}, un = (x) => (x && typeof x === 'object' && !Array.isArray(x) && 'valor' in x ? x.valor : x);
    Object.keys(val || {}).forEach((k) => { if (k.indexOf('__') === 0) return; const x = un(val[k]);
      if (Array.isArray(x) && x.length && x.every((f) => f && typeof f === 'object' && !Array.isArray(f) && '_fila' in f)) { const ks = []; x.forEach((f) => Object.keys(f).forEach((q) => { if (q[0] !== '_' && ks.indexOf(q) < 0) ks.push(q); }));
        ks.forEach((q) => { o[q] = x.map((f) => { const y = un(f[q]); return y == null ? '' : y; }); }); o.__filas = o.__filas || {}; ks.forEach((q) => { o.__filas[q] = x.map((f) => String(f._fila)); }); /* RG-3f: la fila de cada posición */ return; }
      if (o[k] === undefined) o[k] = x; });
    return o; };
  S.ramos = (caso) => { const L = caso && Array.isArray(caso.ramos) && caso.ramos.length ? caso.ramos : caso && caso.ramo ? String(caso.ramo).split(' + ') : []; return L.filter(Boolean); };
  // El campo del giro: el que el modelo declare (campoGiro) o el campo de la versión ligada cuyas opciones contienen todos los giros que usan las reglas de severidad.
  S.campoGiro = (m, plantilla) => { if (!m) return ''; if (m.campoGiro) return m.campoGiro; const G = []; (m.severidad || []).forEach((r) => (r.giros || []).forEach((g) => { if (G.indexOf(g) < 0) G.push(g); })); if (!G.length) return '';
    const M = MO(), VL = M && M.versionLigada ? M.versionLigada(plantilla || m.plantilla) : null, LL = W.SiriusLlenado; if (!VL) return ''; let k = '';
    VL.secs.some((s) => (s.fields || []).some((f) => { let op = f.opts || []; if (!op.length && LL && LL.opcionesCampo) { try { op = LL.opcionesCampo(f, {}) || []; } catch (e) { op = []; } }
      if (op.length && G.every((g) => op.indexOf(g) >= 0)) { k = f.key; return true; } return false; }));
    return k; };
  S.primero = (x) => (Array.isArray(x) ? x.find((y) => y != null && y !== '') : x);
  // Califica: { md, inf, r } (r: resultado del motor en modo provisional, con «Sin dato» donde falta).
  // modo: 'provisional' (mientras se llena el informe: un criterio sin dato no cuenta y su módulo se normaliza) o 'final' (al enviar, en la calificación y en el Simulador:
  //   cuenta 0 y el módulo no se normaliza). RG-3s.
  S.calcular = (nombre, val, caso, md0, modo, ver) => { const M = MO(), md = md0 || S.modeloDe(nombre); if (!M || !md || !md.m) return null;
    const v = S.valores(val), kg = S.campoGiro(md.m, nombre), g = kg ? S.primero(v[kg]) : '', inf = { ramos: S.ramos(caso), giro: g == null ? '' : String(g), valores: v, version: ver == null ? null : ver /* RG-10b */ };
    const fin = modo === 'final', r = M.calc(md.m, inf, fin ? { final: true } : { preview: true }); if (!r || r.sinModelo) return null; return { md, inf, r, campoGiro: kg, modo: fin ? 'final' : 'provisional' }; };

  // ---------- Resumen (lo que se guarda en respuestas.__scoring) ----------
  const banda = (B) => (B ? { id: B.id, etiqueta: B.etiqueta, resultado: B.resultado || '', color: B.color || '', desde: B.desde, hasta: B.hasta } : null);
  // RG-3f: los puntos de cada fila del criterio (del mismo cálculo), con su _fila; solo para los campos de una sección que se repite.
  const filasDe = (x, k) => { const F = ((x.inf || {}).valores || {}).__filas || {}, kq = ((k.c || {}).campos || []).find((q) => F[q]); if (!kq || !Array.isArray(k.filas) || k.na || k.sinDato) return undefined; return k.filas.map((p, i) => ({ fila: F[kq][i], pts: r2(p) })).filter((z) => z.fila != null); };
  S.resumen = (x, cuando) => { if (!x || !x.r) return null; const M = MO(), md = x.md, m = md.m, r = x.r, T = (id) => ((M && M.catItem ? M.catItem(id) : null) || {}).titulo || id;
    return Object.assign({ modelo: md.id, nombre: md.nombre, version: md.version, modo: x.modo || (r.provisional ? 'provisional' : 'final'), calculado: cuando || new Date().toISOString(), escala: { min: m.escala.min, max: m.escala.max, dec: m.escala.dec },
      total: r2(r.total), banda: banda(r.band), bandaFinal: banda(r.final),
      mods: r.mods.map((z) => Object.assign({ id: z.id, nombre: z.nombre, pts: r2(z.pts), max: r2(z.max), pct: r2(z.pct), sinDato: !!z.sinDato, color: (z.band || {}).color || '' }, z.noAplica ? { noAplica: true, peso: r2(z.full) } : {})),
      crits: r.crits.map((k) => Object.assign({ id: k.c.id, nombre: k.c.nombre, mod: k.mod, pts: k.na ? null : r2(k.pts || 0), max: k.na ? null : r2(k.max || 0), valor: k.valor == null ? '' : String(k.valor), na: !!k.na, sinDato: !!k.sinDato, filas: filasDe(x, k) }, k.noAplica ? { noAplica: true } : {})),
      severidad: r.fired.map((f) => ({ id: f.r.id, nombre: f.r.nombre, msg: f.msg || f.r.msg || '', efectos: cl(f.r.efectos || {}), tope: f.r.efectos && f.r.efectos.tope ? ((m.bandas || []).find((b) => b.id === f.r.efectos.banda) || {}).etiqueta || '' : '', detalle: f.detalle || '', efectosTxt: f.efectos || '',
        garantias: (r.garItems || []).filter((g) => g.reglaId === f.r.id).map((g) => ({ id: g.id, nombre: T(g.id), modulo: g.modulo || '' })) })),
      sugerencia: (r.final || r.band || {}).resultado || '', nivel2: !!r.nivel2, sinDato: r.sinDato || 0, ramos: x.inf.ramos.slice(), giro: x.inf.giro || '' }, r.noAplica ? { noAplica: cl(r.noAplica) } : {}) /* RG-10b: solo con el formulario adaptado */; };
  // Para el informe: recalcula solo si cambian los valores, el modelo o los ramos.
  S.enInforme = (nombre, val, caso, prev, ver) => { const md = S.modeloDe(nombre); if (!md) return null; const key = JSON.stringify([md.id, md.version, S.ramos(caso), val, ver == null ? null : ver]);
    if (prev && prev.key === key) return prev; const x = S.calcular(nombre, val, caso, md, undefined, ver); if (!x) return null; const xf = S.calcular(nombre, val, caso, md, 'final', ver);
    return { key, md, s: S.resumen(x), sf: xf ? S.resumen(xf) : null }; }; /* RG-3s: s, provisional (bloque y «Guardar borrador»); sf, final («Completar y enviar») */
  // Para la pestaña Calificación: el guardado, la versión vigente y, con «Recalcular», el resultado con la vigente (sin guardar).
  S.guardadoDe = (respuestas) => { const x = respuestas && respuestas.__scoring; return x && typeof x === 'object' && x.modelo ? x : null; };
  S.recalcular = (nombre, respuestas, caso, ver) => { const x = S.calcular(nombre, respuestas, caso, null, 'final', ver); return x ? S.resumen(x) : null; };
  // RG-3s: casos de la base (SIRIUS_CONEXION activa) con un informe del formulario de la plantilla del modelo (o su nombreAnterior), con los valores como en RG-3b.
  //   Sin conexión, null: las pantallas siguen con los casos del prototipo.
  S.conectado = () => !!(W.SIRIUS_CONEXION && W.SIRIUS_CONEXION.activo === true);
  S.casosBase = (m) => { if (!S.conectado() || !m) return null; const X = W.SIRIUS_CONEXION, noms = S.nombres(m.plantilla), F = W.SIRIUS_FLUJO, kg = S.campoGiro(m, m.plantilla), out = [];
    const txt = (x) => (x == null ? '' : typeof x === 'object' ? String(x.nombre || x.razonSocial || x.texto || x.valor || '') : String(x));
    (Array.isArray(X.casos) ? X.casos : []).forEach((c) => { if (!c || c.id == null) return; const id = String(c.id), L = ((X.informes || {})[id] || (X.informes || {})[c.id] || []).filter((i) => i && noms.indexOf(S.formularioDe(i)) >= 0); /* RG-3t */ if (!L.length) return;
      const inf = L[0], v = S.valores(inf.respuestas || {}), e0 = txt(c.estado), rb = (c.riesgosBase || [])[0] || {}, g = kg ? S.primero(v[kg]) : '';
      out.push({ id, asegurado: txt(c.asegurado) || '—', estado: F && F.normalizar && e0 ? F.normalizar(e0) : e0, ramos: S.ramos(c), giro: g == null ? '' : String(g), ciudad: txt(c.ciudad || (rb.datos || {}).ciudad), informe: inf, valores: v,
        inspector: txt(inf.enviadoPor || (c.visita || {}).inspector), estadoInforme: txt(inf.estado), formulario: S.formularioDe(inf) }); });
    return out; };
  S.sinCasos = (m) => 'Todavía no hay casos con informe de ' + ((m && m.plantilla) || 'este formulario');
  S.notaMuestra = 'Informes inventados para medir impacto; se reemplazan por los informes reales en RG-5.';
  S.grupoMuestra = 'Muestra sintética (ejemplo)';

  // ---------- Textos ----------
  const fmt = (n, d) => { const M = MO(); if (n == null || isNaN(n)) return '—'; return M && M.fmt ? M.fmt(n, d == null ? 1 : d) : String(n); };
  S.fecha = (iso) => { const d = new Date(iso); if (!iso || isNaN(d)) return String(iso || '—'); const p = (n) => String(n).padStart(2, '0'); return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' · ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
  S.titulo = (s) => (s ? 'Calificación · ' + s.nombre + ' v' + s.version : 'Calificación');
  S.efectos = (x) => { const e = (x && x.efectos) || {}, out = []; if (e.tope) out.push('Banda tope ' + (x.tope || e.banda || '—')); if (e.nivel2) out.push('Nivel 2'); if (e.alerta) out.push('Alerta al calificador'); return out; };

  // ---------- Bloque «Calificación · <modelo> v<n>» ----------
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const TXT = { fontSize: 13, lineHeight: 1.45, color: 'var(--text-body)' }, MUT = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' }, H4 = { margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' };
  const chip = (t, tono, k) => h('span', { key: k, style: { display: 'inline-flex', alignItems: 'center', minHeight: 22, padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700, lineHeight: 1.3,
    background: tono === 'danger' ? 'var(--red-100, #FDECEA)' : tono === 'warning' ? 'var(--gold-100, #FDF3DC)' : tono === 'brand' ? 'var(--cyan-50, #F0FAFE)' : 'var(--neutral-100, #EEF1F5)', color: 'var(--text-strong)' } }, t);
  const cuadro = (color) => h('span', { 'aria-hidden': 'true', style: { width: 14, height: 14, flex: '0 0 auto', borderRadius: 3, background: color || 'var(--neutral-400)' } });
  const ptsTxt = (k, modo) => (k.na ? 'No aplica' : k.sinDato ? (modo === 'final' ? 'Sin dato · 0 de ' + fmt(k.max, 1) : 'Sin dato') : fmt(k.pts, 1) + ' de ' + fmt(k.max, 1));
  let uid = 0;
  let Resumen = null;
  const crear = () => Resumen || (Resumen = class extends W.React.Component {
    constructor(p) { super(p); this.id = 'cal' + (++uid); const d = p.datos || {}; this.state = { abiertos: d.abrir ? { [d.abrir]: true } : {} }; }
    componentDidUpdate(pp) { const a = (pp.datos || {}).abrir, b = (this.props.datos || {}).abrir; if (b && a !== b) this.setState((s) => ({ abiertos: Object.assign({}, s.abiertos, { [b]: true }) })); }
    render() { const d = this.props.datos || {}, s = d.s; if (!s) return null; const id = this.id, B = NS().Button, ab = this.state.abiertos, dec = (s.escala || {}).dec != null ? s.escala.dec : 1;
      const tarjeta = (titulo, cuerpo, sub, k) => h('div', { key: k, style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle, #F7F9FB)', minWidth: 0 } }, h('span', { style: MUT }, titulo), cuerpo, sub ? h('span', { style: MUT }, sub) : null);
      const bf = s.bandaFinal || s.banda || {}, cambia = s.bandaFinal && s.banda && s.bandaFinal.id !== s.banda.id;
      const mods = h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, (s.mods || []).map((z) => { const on = !!ab[z.id], cs = (s.crits || []).filter((k) => k.mod === z.id), pid = id + '-m-' + z.id, pct = Math.max(0, Math.min(100, z.pct || 0));
        return h('li', { key: z.id, 'data-cal-mod': z.id, 'data-cal-mod-na': z.noAplica ? '1' : undefined, style: { border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: z.noAplica ? 'var(--surface-subtle, #F7F9FB)' : '#FFFFFF' } },
          h('button', { type: 'button', 'aria-expanded': on ? 'true' : 'false', 'aria-controls': pid, onClick: () => this.setState((st) => ({ abiertos: Object.assign({}, st.abiertos, { [z.id]: !on }) })),
            onFocus: (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; }, onBlur: (e) => { e.currentTarget.style.outline = 'none'; },
            style: { width: '100%', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: '6px 12px', alignItems: 'center', padding: '8px 12px', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-brand)' } },
            h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, (on ? '▾ ' : '▸ ') + z.id + ' · ' + z.nombre),
            h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' } }, z.noAplica ? 'No aplica' : z.sinDato ? 'Sin dato' : fmt(z.pts, 1) + ' de ' + fmt(z.max, 1), h('span', { style: Object.assign({}, MUT, { fontWeight: 400, marginLeft: 6 }) }, z.noAplica ? 'peso ' + fmt(z.peso, 1) + ' repartido' : z.sinDato ? '' : fmt(z.pct, 1) + ' %')),
            h('span', { 'aria-hidden': 'true', style: { gridColumn: '1 / -1', height: 8, borderRadius: 999, background: 'var(--neutral-200, #E3E8EF)', overflow: 'hidden' } }, h('span', { style: { display: 'block', width: (z.sinDato || z.noAplica ? 0 : pct) + '%', height: '100%', background: z.color || 'var(--color-brand)' } }))),
          on ? h('div', { id: pid, style: { padding: '0 12px 10px', overflowX: 'auto' } }, h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 13 } },
            h('thead', null, h('tr', null, ['Código', 'Criterio', 'Valor leído', 'Puntos'].map((t, i) => h('th', { key: t, scope: 'col', style: { textAlign: i === 3 ? 'right' : 'left', padding: '6px 8px', borderBottom: '1px solid var(--border-subtle)', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' } }, t)))),
            h('tbody', null, cs.map((k) => h('tr', { key: k.id, 'data-cal-crit': k.id }, h('td', { style: { padding: '6px 8px', fontWeight: 700, color: 'var(--text-strong)', verticalAlign: 'top', whiteSpace: 'nowrap' } }, k.id), h('td', { style: { padding: '6px 8px', color: 'var(--text-strong)', verticalAlign: 'top' } }, k.nombre),
              h('td', { style: { padding: '6px 8px', color: 'var(--text-body)', verticalAlign: 'top', overflowWrap: 'anywhere' } }, k.sinDato ? 'Sin dato' : k.valor || '—'),
              h('td', { style: { padding: '6px 8px', textAlign: 'right', fontWeight: 700, whiteSpace: 'nowrap', verticalAlign: 'top', color: k.sinDato ? '#7A4F0E' : 'var(--text-strong)' } }, ptsTxt(k, s.modo))))))) : null); }));
      const sev = (s.severidad || []).length ? h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, s.severidad.map((x) => { const efs = S.efectos(x);
        return h('li', { key: x.id, 'data-cal-sev': x.id, style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '8px 12px', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--color-danger)', background: 'var(--surface-subtle, #F7F9FB)' } },
          h('span', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 } }, h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, x.nombre), x.detalle ? h('span', { style: MUT }, x.detalle) : null),
          x.msg ? h('span', { style: TXT }, '«' + x.msg + '»') : null,
          efs.length ? h('span', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, efs.map((t, i) => chip(t, /Banda|Nivel/.test(t) ? 'danger' : 'warning', i))) : null,
          (x.garantias || []).length ? h('span', { style: TXT }, 'Pide: ', x.garantias.map((g) => g.nombre + (g.modulo ? ' (' + g.modulo + ')' : '')).join(' · ')) : null); }))
        : h('p', { style: Object.assign({}, TXT, { margin: 0 }) }, 'Ninguna regla de severidad se dispara.');
      const cmp = d.comparar, comp = cmp && cmp.a && cmp.b ? (() => { const a = cmp.a, b = cmp.b, fila = (t, x, y, k) => h('tr', { key: k }, h('th', { scope: 'row', style: { textAlign: 'left', padding: '5px 8px', fontWeight: 600, color: 'var(--text-strong)' } }, t), h('td', { style: { padding: '5px 8px' } }, x), h('td', { style: { padding: '5px 8px', fontWeight: x !== y ? 700 : 400, color: x !== y ? 'var(--text-strong)' : 'var(--text-body)' } }, y));
        const rows = [fila('Total', fmt(a.total, dec), fmt(b.total, dec), 't'), fila('Banda', (a.banda || {}).etiqueta || '—', (b.banda || {}).etiqueta || '—', 'b'), fila('Banda final', (a.bandaFinal || {}).etiqueta || '—', (b.bandaFinal || {}).etiqueta || '—', 'bf'), fila('Criterio sugerido', a.sugerencia || '—', b.sugerencia || '—', 's')]
          .concat((b.mods || []).map((z) => { const y = (a.mods || []).find((q) => q.id === z.id); const mt = (q) => (q.noAplica ? 'No aplica' : q.sinDato ? 'Sin dato' : fmt(q.pts, 1) + ' de ' + fmt(q.max, 1)); return fila(z.id + ' · ' + z.nombre, y ? mt(y) : '—', mt(z), 'm' + z.id); }))
          .concat((b.crits || []).filter((k) => { const y = (a.crits || []).find((q) => q.id === k.id); return !y || ptsTxt(y, a.modo) !== ptsTxt(k, b.modo); }).map((k) => { const y = (a.crits || []).find((q) => q.id === k.id); return fila(k.id + ' · ' + k.nombre, y ? ptsTxt(y, a.modo) : '—', ptsTxt(k, b.modo), 'c' + k.id); }))
          .concat([fila('Severidad', (a.severidad || []).map((x) => x.nombre).join(' · ') || 'Ninguna', (b.severidad || []).map((x) => x.nombre).join(' · ') || 'Ninguna', 'sv')]);
        return h('div', { 'data-cal-comparar': '', role: 'region', 'aria-label': 'Comparación de versiones', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: 12, border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF' } },
          h('h4', { style: H4 }, 'Comparación · v' + a.version + ' (guardada) y v' + b.version + ' (vigente)'), h('div', { style: { overflowX: 'auto' } }, h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 13 } },
            h('thead', null, h('tr', null, h('th', { scope: 'col', style: { textAlign: 'left', padding: '5px 8px', fontSize: 12, color: 'var(--text-muted)' } }, 'Concepto'), h('th', { scope: 'col', style: { textAlign: 'left', padding: '5px 8px', fontSize: 12, color: 'var(--text-muted)' } }, 'v' + a.version), h('th', { scope: 'col', style: { textAlign: 'left', padding: '5px 8px', fontSize: 12, color: 'var(--text-muted)' } }, 'v' + b.version))), h('tbody', null, rows))),
          h('span', { style: MUT }, cmp.nota || 'Comparación sin guardar: el resultado guardado no cambia.')); })() : null;
      return h('section', { 'data-cal-informe': s.modelo, 'aria-labelledby': id + '-t', style: { display: 'flex', flexDirection: 'column', gap: 14, padding: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 } },
        h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 } }, h('h3', { id: id + '-t', style: { margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' } }, d.titulo || S.titulo(s)), d.etiqueta ? chip(d.etiqueta, d.etiquetaTono || 'brand') : null),
        d.aviso ? h('div', { role: 'status', 'data-cal-aviso': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--gold-100, #FDF3DC)' } },
          h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, d.aviso.texto), d.aviso.accion ? (B ? h(B, { variant: 'secondary', size: 'sm', onClick: d.aviso.accion.onClick }, d.aviso.accion.label) : h('button', { type: 'button', onClick: d.aviso.accion.onClick }, d.aviso.accion.label)) : null) : null,
        comp,
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 } },
          tarjeta('Total (' + fmt((s.escala || {}).min, 0) + ' a ' + fmt((s.escala || {}).max, 0) + ')', h('strong', { 'data-cal-total': String(s.total), style: { fontSize: 28, lineHeight: 1.1, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' } }, fmt(s.total, dec)), null, 't'),
          tarjeta('Banda', h('span', { style: { display: 'flex', alignItems: 'center', gap: 8 } }, cuadro((s.banda || {}).color), h('strong', { 'data-cal-banda': (s.banda || {}).id || '', style: { fontSize: 18, color: 'var(--text-strong)' } }, (s.banda || {}).etiqueta || '—')), s.banda ? 'Rango ' + fmt(s.banda.desde, 0) + ' a ' + fmt(s.banda.hasta, 1) : null, 'b'),
          tarjeta('Resultado sugerido de la banda', h('strong', { style: { fontSize: 16, color: 'var(--text-strong)' } }, (s.banda || {}).resultado || '—'), null, 'r')),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('h4', { style: H4 }, 'Módulos'), S.notaNoAplica(s) ? h('p', { role: 'status', 'data-cal-noaplica': s.noAplica.tipo, style: Object.assign({}, TXT, { margin: 0, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--cyan-50, #F0FAFE)' }) }, S.notaNoAplica(s)) : null, mods),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('h4', { style: H4 }, 'Severidad · ' + (s.severidad || []).length), sev),
        h('div', { 'data-cal-sugerido': bf.resultado || '', style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--color-brand)', background: 'var(--cyan-50, #F0FAFE)' } },
          h('span', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } }, h('span', { style: { fontSize: 14, color: 'var(--text-strong)' } }, 'Criterio sugerido: '), h('strong', { style: { fontSize: 16, color: 'var(--text-strong)' } }, s.sugerencia || '—')),
          h('span', { style: MUT }, (cambia ? 'Banda final ' + bf.etiqueta + ' después de la severidad (la del total es ' + s.banda.etiqueta + '). ' : 'Banda final ' + (bf.etiqueta || '—') + ' después de la severidad. ') + (d.notaSugerido || ''))),
        s.sinDato && d.avisoSinDato !== false ? h('p', { role: 'status', 'data-cal-sindato': String(s.sinDato), style: { margin: 0, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--gold-100, #FDF3DC)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, S.avisoSinDato(s.sinDato, s.modo)) : null,
        d.pie ? h('p', { 'data-cal-pie': '', style: Object.assign({}, MUT, { margin: 0 }) }, d.pie) : null); }
  });
  // RG-10b: «Formulario adaptado a <tipo>: n criterios no aplican (no suman ni restan) · el peso de C3 (15) se repartió entre los demás módulos».
  S.notaNoAplica = (s) => { const N = s && s.noAplica; if (!N || !N.tipo) return ''; const nc = (N.criterios || []).length, ms = (s.mods || []).filter((z) => z.noAplica); if (!nc && !ms.length) return '';
    return 'Formulario adaptado a ' + N.tipo + ': ' + (nc === 1 ? '1 criterio no aplica' : nc + ' criterios no aplican') + ' (no suman puntos, no cuentan como sin dato y salen del máximo de su módulo)' + (ms.length ? ' · ' + (ms.length === 1 ? 'el módulo ' : 'los módulos ') + ms.map((z) => z.id + ' · ' + z.nombre + ' (peso ' + fmt(z.peso, 1) + ')').join(', ') + (ms.length === 1 ? ' no aplica: su peso se repartió' : ' no aplican: su peso se repartió') + ' en proporción entre los demás' : '') + '.'; };
  S.avisoSinDato = (n, modo) => (modo === 'final' ? (n === 1 ? 'Hay 1 criterio sin dato: cuenta 0 en la calificación' : 'Hay ' + n + ' criterios sin dato: cuentan 0 en la calificación') : (n === 1 ? 'Provisional: 1 criterio sin dato no cuenta todavía' : 'Provisional: ' + n + ' criterios sin dato no cuentan todavía')); /* RG-3s */
  W.SiriusScoring = S;
  W.SiriusCalifResumen = function (p) { return p && p.datos && p.datos.s ? h(crear(), { datos: p.datos }) : null; };
})();
