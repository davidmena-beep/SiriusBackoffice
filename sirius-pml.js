// SIRIUS · Cúmulos › PML por terremoto y «Supuestos de la PML» (v1.0 · etapa RG-13e · SQL 248 · 20/12/2026).
// La base calcula la PML con rpc('cumulos_pml', { p_escenario, p_cobertura, p_bien }) y la configuración vigente SIRIUS_PML; esta pieza la muestra y la edita:
// · Sección «PML por terremoto» (primera de Cúmulos › Reportes): escenario (SIRIUS_PML.escenarios, el principal por defecto; ?cu_pml=<id>), la cobertura del filtro
//   global (Terremoto si es «Todas») y su filtro «Bienes»; la insignia del estado de la configuración (ámbar mientras diga «por validar»); cuatro tarjetas (PML del
//   escenario, todas las zonas a la vez, sin intensidad y clase por defecto, con sus listas); «Por zona» (ordenada por pérdida, la zona de la PML resaltada; un clic
//   filtra los bienes); «Bienes» (se ordena y se busca; un clic abre la ficha del bien en Cúmulos; la PGA explica «Z × curva (km) × Fa»); «Descargar (CSV)» por zona y
//   por bien con el escenario, el estado y el corte en el nombre.
// · Panel «Supuestos de la PML»: todo SIRIUS_PML en lectura para los roles internos; el Administrador edita escenarios, intensidad, clases (puntos PGA → daño con su
//   curva), asignación, componentes, condiciones, evento y estado, ve la vista previa (recalcula en pantalla sobre los bienes que ya devolvió la base) y publica con
//   motivo la versión + 1 con SiriusPublicar, con una línea en el historial.
// · W.SiriusPml.motor: los pasos del cálculo por bien (clase, daño, pérdida bruta, deducible y coaseguro) y el resumen por zona del evento; los usan la vista previa y la
//   base simulada de las escenas (datos-cx-rg13e.js). La intensidad (Z × curva × Fa) la calcula la base: la vista previa usa la PGA que la base devolvió.
// Nada quemado: escenarios, clases, tablas de daño, asignación, componentes, condiciones, agregación y estado salen de SIRIUS_PML.
(function () {
  'use strict';
  const W = window; if (W.SiriusPml) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const sd = (x) => String(x == null ? '' : x), D = () => W.SiriusCumulosDatos || {};
  const cfgPml = () => { const X = W.SIRIUS_CONEXION || {}; return W.SIRIUS_PML || (X.configuracion || {}).SIRIUS_PML || null; };
  const llano = (s) => sd(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const num = (x) => { if (x == null || x === '') return null; const n = typeof x === 'number' ? x : Number(sd(x).replace(',', '.')); return isFinite(n) ? n : null; };
  const cl = (x) => JSON.parse(JSON.stringify(x));
  // ---------- Motor ----------
  const claseDe = (cfg, id) => ((cfg && cfg.clases) || []).find((c) => c && c.id === id) || null;
  const interp = (clase, pga) => { if (!clase || pga == null) return null; const X = clase.pga || [], Y = clase.dano || []; if (!X.length) return 0;
    if (pga <= X[0]) return X[0] > 0 ? Y[0] * pga / X[0] : Y[0]; for (let i = 1; i < X.length; i++) if (pga <= X[i]) { const t = (pga - X[i - 1]) / ((X[i] - X[i - 1]) || 1); return Y[i - 1] + t * (Y[i] - Y[i - 1]); } return Y[Y.length - 1]; };
  const asignar = (b, A0) => { const A = A0 || {}, comp = sd(b.composicion), pb = A.porBien || {};
    if (comp && pb[comp]) return { clase: pb[comp], origen: 'Por tipo de bien: ' + comp, tipo: 'bien' };
    const t = llano(b.estructura), V = A.valores || {};
    if (t) { const k = Object.keys(V).find((x) => llano(x) === t); if (k) { const c = V[k], an = num(b.anio), corte = num(A.anioCorte), ant = (A.antigua || {})[c];
        if (an != null && corte != null && an < corte && ant) return { clase: ant, origen: 'Informe: «' + b.estructura + '» · ' + an + ' (antes de ' + corte + ')', tipo: 'antigua' };
        return { clase: c, origen: 'Informe: «' + b.estructura + '»' + (an != null ? ' · ' + an : ''), tipo: 'informe' }; }
      return { clase: A.defecto, origen: 'Por defecto: «' + b.estructura + '» no tiene clase en la asignación', tipo: 'defecto' }; }
    return { clase: A.defecto, origen: 'Por defecto: sin estructura en el informe', tipo: 'defecto' }; };
  const calcBien = (b, cfg) => { const a = asignar(b, cfg.asignacion), K = cfg.componentes || {}, Cn = cfg.condiciones || {}, pga = num(b.pga), cla = claseDe(cfg, a.clase);
    const base = { clase: a.clase, claseNombre: cla ? sd(cla.nombre) : sd(a.clase), claseOrigen: a.origen, claseDefecto: a.tipo === 'defecto' };
    if (pga == null || b.motivoSinIntensidad) return Object.assign({}, b, base, { dano: null, perdidaBruta: 0, deducible: 0, perdida: 0 });
    const dano = Math.max(0, Math.min(1, interp(cla, pga) || 0)), ed = num(b.valor_edificio), co = num(b.valor_contenidos), lu = num(b.valor_lucro), valor = num(b.valor) || 0, k = (x) => (num(K[x]) == null ? 1 : num(K[x]));
    const conComp = sd(b.composicion || 'Ubicación') === 'Ubicación' && ed != null && (ed + (co || 0) + (lu || 0)) > 0;
    const bruta = dano * (conComp ? ed * k('edificio') + (co || 0) * k('contenidos') + (lu || 0) * k('lucro') : valor * k('edificio'));
    const bv = sd(Cn.deducibleBase) === 'perdida' ? bruta : valor, ded = Math.min(bruta, Math.max((num(Cn.deduciblePct) || 0) / 100 * bv, num(Cn.deducibleMinUSD) || 0));
    const neta = Math.max(0, (bruta - ded) * (1 - (num(Cn.coaseguroPct) || 0) / 100));
    return Object.assign({}, b, base, { dano, perdidaBruta: bruta, deducible: ded, perdida: neta }); };
  // L: bienes ya calculados; zonaDe(b) → [codigo, nombre] en la agregación del evento.
  const resumir = (L, cfg, zonaDe) => { const Z = {}; let val = 0, sinN = 0, sinV = 0, defN = 0;
    L.forEach((b) => { const v = num(b.valor) || 0; val += v; if (b.claseDefecto) defN++; if (b.pga == null || b.motivoSinIntensidad) { sinN++; sinV += v; return; }
      const [c, nom] = zonaDe(b), k = sd(c) || '__sin', z = Z[k] || (Z[k] = { zona: sd(c), nombre: sd(nom || c) || 'Sin zona', bienes: 0, valor: 0, perdidaBruta: 0, perdida: 0 }); z.bienes++; z.valor += v; z.perdidaBruta += b.perdidaBruta; z.perdida += b.perdida; });
    const porZona = Object.keys(Z).map((k) => Z[k]).map((z) => Object.assign(z, { pct: z.valor ? z.perdida / z.valor * 100 : 0 })).sort((a, b) => b.perdida - a.perdida), top = porZona[0] || null;
    return { pml: top ? { zona: top.zona, nombre: top.nombre, perdida: top.perdida, valorZona: top.valor, pctZona: top.pct, pctCartera: val ? top.perdida / val * 100 : 0 } : null,
      todasLasZonas: { perdida: porZona.reduce((a, z) => a + z.perdida, 0), nota: sd(((cfg && cfg.evento) || {}).notaTodas) || 'Cota superior: suma todas las zonas como si un solo sismo las afectara a la vez.' },
      cartera: { bienes: L.length, valor: val, sinIntensidad: sinN, valorSinIntensidad: sinV, clasePorDefecto: defN }, porZona }; };
  // Errores que impiden publicar (los mismos que muestra el panel).
  const validar = (c) => { const E = []; if (!c) return ['Sin configuración']; const esc = c.escenarios || [];
    if (!esc.length) E.push('Agrega al menos un escenario.'); esc.forEach((e, i) => { if (!sd(e.nombre).trim()) E.push('Escenario ' + (i + 1) + ': falta el nombre.'); if (!(num(e.periodo) > 0)) E.push('Escenario «' + sd(e.nombre || i + 1) + '»: el periodo debe ser mayor que 0.'); });
    if (esc.filter((e) => e.principal).length !== 1) E.push('Marca un solo escenario como principal.');
    const I = c.intensidad || {}; if (!(num(I.distanciaMaxCurvaKm) > 0)) E.push('Intensidad: la distancia máxima a la curva debe ser mayor que 0.');
    (c.clases || []).forEach((k) => { const X = k.pga || [], Y = k.dano || [], n = sd(k.nombre || k.id); if (!X.length) E.push(n + ': agrega al menos un punto.');
      for (let i = 0; i < X.length; i++) { if (!(num(X[i]) > 0)) E.push(n + ': la PGA del punto ' + (i + 1) + ' debe ser mayor que 0.'); else if (i && !(num(X[i]) > num(X[i - 1]))) E.push(n + ': la PGA debe ir en orden creciente (punto ' + (i + 1) + ').'); const y = num(Y[i]); if (y == null || y < 0 || y > 1) E.push(n + ': el daño del punto ' + (i + 1) + ' debe estar entre 0 y 100 %.'); } });
    const ids = (c.clases || []).map((k) => k.id), A = c.asignacion || {}, chk = (id, d) => { if (id && ids.indexOf(id) < 0) E.push(d + ': la clase «' + id + '» no existe.'); };
    Object.keys(A.valores || {}).forEach((t) => { if (!sd(t).trim()) E.push('Asignación: hay un texto vacío.'); chk(A.valores[t], 'Asignación «' + t + '»'); }); chk(A.defecto, 'Clase por defecto'); if (!A.defecto) E.push('Elige la clase por defecto.');
    Object.keys(A.antigua || {}).forEach((k) => chk(A.antigua[k], 'Variante antigua de ' + k)); Object.keys(A.porBien || {}).forEach((k) => chk(A.porBien[k], 'Clase de ' + k));
    const K = c.componentes || {}; ['edificio', 'contenidos', 'lucro'].forEach((k) => { const v = num(K[k]); if (v == null || v < 0 || v > 1) E.push('Componentes: ' + k + ' debe estar entre 0 y 100 %.'); });
    const Cn = c.condiciones || {}; [['deduciblePct', 'el deducible'], ['coaseguroPct', 'el coaseguro']].forEach(([k, t]) => { const v = num(Cn[k]); if (v == null || v < 0 || v > 100) E.push('Condiciones: ' + t + ' debe estar entre 0 y 100 %.'); });
    if (!(num(Cn.deducibleMinUSD) >= 0)) E.push('Condiciones: el mínimo del deducible no puede ser negativo.');
    if (!sd((c.evento || {}).agregacion)) E.push('Evento: elige la agregación.'); if (!sd(c.estado).trim()) E.push('Escribe el estado de la configuración.');
    return E; };
  const porValidar = (e) => /por validar|por confirmar|referencia/i.test(sd(e));
  W.SiriusPml = { cfg: cfgPml, motor: { interp, asignar, calcBien, resumir, validar, claseDe }, porValidar };
  // ---------- Formatos ----------
  const fmt = () => { const d = D(), dec = d.dec || ((n, k) => Number(n).toFixed(k).replace('.', ',')); return { dec, corto: d.corto || ((n) => 'USD ' + Math.round(n)), monto: d.monto || ((n) => 'USD ' + Math.round(n)), pct: (x, k) => dec(x, k == null ? 1 : k) + ' %' }; };
  const TXT = { fontSize: 14, lineHeight: 1.45, color: 'var(--text-body)' }, MUT = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' }, H2 = { margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--text-strong)' }, H3 = { margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' };
  const tarjetaSt = { display: 'flex', flexDirection: 'column', gap: 6, padding: '14px 16px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', minWidth: 0 };
  const inSt = (w) => ({ height: 36, padding: '0 8px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', minWidth: 0, width: w || '100%', boxSizing: 'border-box' });
  const CSS = '.spm-ind{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}@media (max-width:1199px){.spm-ind{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '.spm-tw{overflow-x:auto;border:1px solid var(--border-subtle);border-radius:var(--radius-md);background:#FFFFFF}' +
    '.spm-pml td,.spm-pml th{background:var(--blue-100,#F1F5FF)}' +
    '.spm-sort{border:0;background:transparent;padding:0;font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.spm-sort:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}' +
    '.spm-pga{position:relative;display:inline-block;border-bottom:1px dotted var(--text-muted);cursor:help}.spm-pga:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}' +
    '.spm-tip{position:absolute;right:0;bottom:calc(100% + 6px);z-index:30;width:max-content;max-width:320px;padding:6px 10px;border-radius:var(--radius-sm);background:var(--blue-900,#011E41);color:#FFFFFF;font-size:12px;line-height:1.4;white-space:normal;text-align:left;box-shadow:0 4px 14px rgba(1,30,65,.25)}' +
    '.spm-drawer{position:fixed;top:0;right:0;bottom:0;z-index:1200;width:min(640px,100vw);display:flex;flex-direction:column;background:#FFFFFF;box-shadow:-8px 0 28px rgba(1,30,65,.22);font-family:var(--font-brand)}' +
    '.spm-velo{position:fixed;inset:0;z-index:1199;background:rgba(1,30,65,.28)}' +
    '.spm-dh{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 20px 14px;border-bottom:1px solid var(--border-subtle)}' +
    '.spm-db{flex:1 1 auto;overflow:auto;padding:16px 20px 24px;display:flex;flex-direction:column;gap:22px}' +
    '.spm-df{border-top:1px solid var(--border-subtle);padding:14px 20px 18px;display:flex;flex-direction:column;gap:10px;background:var(--surface-subtle,#F7F9FC)}' +
    '.spm-sec{display:flex;flex-direction:column;gap:10px}.spm-sec>h3{margin:0;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text-muted)}' +
    '.spm-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px}.spm-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 12px}' +
    '.spm-t{width:100%;border-collapse:collapse;font-size:14px}.spm-t th,.spm-t td{padding:6px 8px;border-top:1px solid var(--border-subtle);text-align:left;vertical-align:middle}.spm-t thead th{border-top:0;font-size:12px;font-weight:700;color:var(--text-muted)}.spm-t .num{text-align:right;font-variant-numeric:tabular-nums}' +
    '.spm-cls{display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:12px;align-items:start;padding:12px;border:1px solid var(--border-subtle);border-radius:var(--radius-md)}' +
    '.spm-x{border:0;background:transparent;color:var(--color-danger);font:700 13px var(--font-brand);cursor:pointer;padding:4px}.spm-x[aria-disabled="true"]{color:var(--text-muted);cursor:not-allowed}.spm-x:focus-visible{outline:2px solid var(--color-brand)}' +
    '.spm-err{color:var(--color-danger);font-size:12px;line-height:1.4}.spm-in:focus{border-color:var(--color-brand)!important;outline:none;box-shadow:0 0 0 3px var(--cyan-100)}';
  const estilo = () => { if (document.getElementById('spm-estilo')) return; const s = document.createElement('style'); s.id = 'spm-estilo'; s.textContent = CSS; document.head.appendChild(s); };
  const badgeEstado = (e, attrs) => { const N = NS(), t = porValidar(e) ? 'warning' : /validad|vigente|activ/i.test(sd(e)) ? 'success' : 'neutral'; return e ? h('span', Object.assign({ style: { display: 'inline-flex', flex: '0 1 auto', minWidth: 0 }, 'data-pml-estado': t }, attrs || {}), N.Badge ? h(N.Badge, { tone: t }, h('span', { style: { fontSize: 12 } }, sd(e))) : sd(e)) : null; };
  const escNombre = (e) => (e ? sd(e.nombre || e.id) : '');
  const curva = (k, w, hgt) => { const X = (k.pga || []).map(num), Y = (k.dano || []).map(num), xm = Math.max(0.1, ...X.filter((x) => x != null)), W0 = w || 150, H0 = hgt || 80;
    const pts = [[0, 0]].concat(X.map((x, i) => [x, Y[i]])).filter((p) => p[0] != null && p[1] != null).map(([x, y]) => [4 + (x / xm) * (W0 - 8), H0 - 4 - Math.max(0, Math.min(1, y)) * (H0 - 8)]);
    return h('svg', { width: W0, height: H0, viewBox: '0 0 ' + W0 + ' ' + H0, role: 'img', 'aria-label': 'Curva de daño de ' + sd(k.nombre || k.id) + ': ' + X.map((x, i) => fmt().dec(x || 0, 2) + ' g → ' + fmt().dec((Y[i] || 0) * 100, 0) + ' %').join(', '), 'data-pml-curva': k.id, style: { display: 'block', background: 'var(--surface-subtle,#F7F9FC)', borderRadius: 6 } },
      h('line', { x1: 4, y1: H0 - 4, x2: W0 - 4, y2: H0 - 4, stroke: 'var(--border-subtle,#D5DCE6)' }), h('line', { x1: 4, y1: 4, x2: 4, y2: H0 - 4, stroke: 'var(--border-subtle,#D5DCE6)' }),
      h('polyline', { points: pts.map((p) => p.join(',')).join(' '), fill: 'none', stroke: 'var(--color-brand,#00AEEF)', strokeWidth: 2 }), pts.slice(1).map((p, i) => h('circle', { key: i, cx: p[0], cy: p[1], r: 2.5, fill: 'var(--blue-800,#183154)' }))); };

  // ---------- Panel «Supuestos de la PML» ----------
  function Supuestos(p) { const RR = R(), N = NS(), F = fmt(), C0 = p.cfg, ro = !p.puede, [d, setD] = RR.useState(() => cl(C0)), [mot, setMot] = RR.useState(''), [msg, setMsg] = RR.useState(null), [pub, setPub] = RR.useState(false), tRef = RR.useRef(null);
    RR.useEffect(() => { if (tRef.current) tRef.current.focus(); const f = (e) => { if (e.key === 'Escape') p.onCerrar(); }; document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f); }, []);
    const upd = (fn) => setD((x) => { const y = cl(x); fn(y); return y; });
    const errs = ro ? [] : validar(d), cambio = JSON.stringify(d) !== JSON.stringify(C0);
    const IDS = (d.clases || []).map((k) => [k.id, sd(k.nombre || k.id)]), selC = (id, val, on, extra) => h('select', Object.assign({ id, className: 'spm-in', value: val || '', onChange: (e) => on(e.target.value), style: inSt() }, extra || {}), [h('option', { key: '', value: '' }, '—')].concat(IDS.map(([v, t]) => h('option', { key: v, value: v }, t))));
    const campo = (id, label, el, ayuda) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('label', { htmlFor: id, style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, label), el, ayuda ? h('span', { style: MUT }, ayuda) : null);
    const val = (t) => h('span', { style: Object.assign({}, TXT, { color: 'var(--text-strong)', fontWeight: 600, overflowWrap: 'anywhere' }) }, sd(t) === '' ? '—' : t);
    const numIn = (id, v, on, o) => ro ? val(v) : h('input', Object.assign({ id, className: 'spm-in', type: 'number', inputMode: 'decimal', value: v == null ? '' : v, onChange: (e) => on(e.target.value === '' ? '' : Number(e.target.value)), style: inSt() }, o || {}));
    const pctIn = (id, v, on, o) => (ro ? val(v == null ? '—' : F.dec(Number(v) * 100, 0) + ' %') : h('input', Object.assign({ id, className: 'spm-in', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 1, value: v == null || v === '' ? '' : Math.round(Number(v) * 1000) / 10, onChange: (e) => on(e.target.value === '' ? '' : Number(e.target.value) / 100), style: inSt() }, o || {})));
    const txtIn = (id, v, on, o) => (ro ? val(v) : h('input', Object.assign({ id, className: 'spm-in', value: v == null ? '' : v, onChange: (e) => on(e.target.value), style: inSt() }, o || {})));
    const B = N.Button, x = (label, on, why, attrs) => h('button', Object.assign({ type: 'button', className: 'spm-x', 'aria-label': label, 'aria-disabled': why ? 'true' : undefined, title: why || label, onClick: () => { if (!why) on(); } }, attrs || {}), 'Quitar');
    const E = d.escenarios || [], I = d.intensidad || {}, A = d.asignacion || {}, K = d.componentes || {}, Cn = d.condiciones || {}, Ev = d.evento || {}, AGs = p.agregaciones || [];
    // Vista previa: recalcula sobre los bienes que devolvió la base (escenario abierto en la sección)
    const prev = RR.useMemo(() => { if (!p.base || !Array.isArray(p.base.bienes)) return null; const maxK = num(I.distanciaMaxCurvaKm), ag = sd(Ev.agregacion);
      const L = p.base.bienes.map((b) => { const fuera = maxK != null && b.pga != null && num(b.distanciaCurvaKm) != null && num(b.distanciaCurvaKm) > maxK; return calcBien(fuera ? Object.assign({}, b, { pga: null, motivoSinIntensidad: 'A ' + F.dec(num(b.distanciaCurvaKm), 0) + ' km de la curva más cercana; el máximo es ' + F.dec(maxK, 0) + ' km' }) : b, d); });
      return resumir(L, d, (b) => p.zonaDe(b, ag)); }, [JSON.stringify(d), p.base]);
    const antes = p.base && p.base.pml ? p.base.pml : null, sueloCambia = sd(I.usarSuelo) !== sd((C0.intensidad || {}).usarSuelo) || sd(I.sueloPorDefecto) !== sd((C0.intensidad || {}).sueloPorDefecto), escCambia = JSON.stringify(E) !== JSON.stringify(C0.escenarios || []);
    const publicar = () => { const m = mot.trim(); if (errs.length || !cambio || pub) return; if (m.length < 10) { setMsg({ err: 'Escribe el motivo (10 caracteres o más).' }); return; }
      const P0 = W.SiriusPublicar, ver = (num(C0.version) || 0) + 1, datos = Object.assign(cl(d), { version: ver }); setPub(true); setMsg(null);
      const cambios = []; ['escenarios', 'intensidad', 'clases', 'asignacion', 'componentes', 'condiciones', 'evento', 'estado'].forEach((k) => { if (JSON.stringify(d[k]) !== JSON.stringify(C0[k])) cambios.push(({ escenarios: 'Escenarios', intensidad: 'Intensidad', clases: 'Clases y curvas de daño', asignacion: 'Asignación', componentes: 'Componentes', condiciones: 'Condiciones', evento: 'Evento', estado: 'Estado' })[k]); });
      Promise.resolve(P0 && P0.publicar ? P0.publicar({ clave: 'SIRIUS_PML', version: ver, datos, motivo: m, pantalla: 'Cúmulos › PML', aviso: 'Publicado: la PML se calcula con los supuestos nuevos' }) : { ok: true, local: true }).then((r) => { setPub(false);
        if (!r || r.ok === false) { setMsg({ err: (r && r.mensaje) || 'No se pudo publicar la configuración.' }); return; }
        const ctx = (P0 && P0.ctx) || {}, fecha = r.fecha || (ctx.ahora ? ctx.ahora() : ''), por = r.por || (ctx.usuario ? ctx.usuario() : '');
        datos.historial = (Array.isArray(C0.historial) ? C0.historial : []).concat([{ version: ver, fecha, por, motivo: m, cambios }]); datos.__version = ver; datos.__fecha = fecha; datos.__por = por;
        W.SIRIUS_PML = datos; const X = W.SIRIUS_CONEXION; if (X && X.configuracion && typeof X.configuracion === 'object') X.configuracion.SIRIUS_PML = datos;
        p.onPublicada('Publicada la versión ' + ver + ' de los supuestos de la PML' + (cambios.length ? ': ' + cambios.join(', ') : '') + '.'); }); };
    const secc = (id, t, ...hijos) => h('section', { className: 'spm-sec', 'aria-labelledby': 'spm-s-' + id, 'data-pml-sup': id }, h('h3', { id: 'spm-s-' + id }, t), ...hijos);
    const nota = (t) => (t ? h('p', { style: Object.assign({}, MUT, { margin: 0 }) }, sd(t)) : null);
    // Clases: puntos PGA → daño
    const claseBloque = (k, ci) => { const X = k.pga || [], Y = k.dano || [], E0 = errs.filter((e) => e.indexOf(sd(k.nombre || k.id) + ':') === 0);
      return h('div', { key: k.id, className: 'spm-cls', 'data-pml-clase': k.id },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
          h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' } }, h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, sd(k.nombre || k.id)), h('code', { style: MUT }, k.id)),
          h('table', { className: 'spm-t' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'PGA (g)'), h('th', { scope: 'col' }, 'Daño %'), ro ? null : h('th', { scope: 'col' }, h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acción')))),
            h('tbody', null, X.map((xv, i) => h('tr', { key: i, 'data-pml-punto': i },
              h('td', null, ro ? F.dec(num(xv) || 0, 2) : h('input', { className: 'spm-in', type: 'number', step: 0.01, min: 0, value: xv == null ? '' : xv, 'aria-label': sd(k.nombre) + ' · PGA del punto ' + (i + 1), 'aria-invalid': E0.some((e) => /PGA/.test(e) && e.indexOf('punto ' + (i + 1)) >= 0) ? 'true' : 'false', onChange: (e) => upd((y) => { y.clases[ci].pga[i] = e.target.value === '' ? '' : Number(e.target.value); }), style: inSt(110), 'data-pml-pga': i })),
              h('td', null, ro ? F.dec((num(Y[i]) || 0) * 100, 1) + ' %' : h('input', { className: 'spm-in', type: 'number', step: 0.5, min: 0, max: 100, value: Y[i] == null || Y[i] === '' ? '' : Math.round(Number(Y[i]) * 1000) / 10, 'aria-label': sd(k.nombre) + ' · daño % del punto ' + (i + 1), onChange: (e) => upd((y) => { y.clases[ci].dano[i] = e.target.value === '' ? '' : Number(e.target.value) / 100; }), style: inSt(110), 'data-pml-dano': i })),
              ro ? null : h('td', null, x('Quitar el punto ' + (i + 1) + ' de ' + sd(k.nombre), () => upd((y) => { y.clases[ci].pga.splice(i, 1); y.clases[ci].dano.splice(i, 1); }), X.length <= 1 ? 'La clase necesita al menos un punto' : '')))))),
          ro ? null : h('div', null, h('button', { type: 'button', className: 'scu-link', 'data-pml-agregar-punto': k.id, onClick: () => upd((y) => { const c = y.clases[ci], lx = num(c.pga[c.pga.length - 1]) || 0, ly = num(c.dano[c.dano.length - 1]) || 0; c.pga.push(Math.round((lx + 0.1) * 100) / 100); c.dano.push(Math.min(1, ly)); }) }, '+ Agregar punto')),
          E0.length ? h('div', { role: 'alert', className: 'spm-err', 'data-pml-clase-err': k.id }, E0.map((e, j) => { const t = e.slice(sd(k.nombre || k.id).length + 2); return h('div', { key: j }, t.charAt(0).toUpperCase() + t.slice(1)); })) : null),
        curva(k)); };
    const tabla = (cab, filas, attrs) => h('table', Object.assign({ className: 'spm-t' }, attrs || {}), h('thead', null, h('tr', null, cab.map((t, i) => h('th', { key: i, scope: 'col' }, t)))), h('tbody', null, filas));
    const valores = Object.keys(A.valores || {}), comps = Object.keys(A.porBien || {});
    const titulo = 'Supuestos de la PML';
    return h(RR.Fragment, null, h('div', { className: 'spm-velo', onClick: p.onCerrar, 'aria-hidden': 'true' }),
      h('aside', { className: 'spm-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'spm-tit', 'data-pml-supuestos': ro ? 'lectura' : 'edicion' },
        h('div', { className: 'spm-dh' }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
            h('h2', { id: 'spm-tit', ref: tRef, tabIndex: -1, style: Object.assign({}, H2, { outline: 'none' }) }, titulo),
            h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, h('span', { style: MUT }, 'Versión ' + sd(C0.version || '—') + (C0.__fecha ? ' · ' + C0.__fecha : '')), badgeEstado(C0.estado)),
            ro ? h('span', { style: MUT, 'data-pml-solo-lectura': '' }, 'Solo lectura: solo el Administrador edita y publica los supuestos.') : null),
          B ? h(B, { variant: 'ghost', size: 'sm', onClick: p.onCerrar, 'data-pml-cerrar': '' }, 'Cerrar') : null),
        h('div', { className: 'spm-db' },
          secc('escenarios', 'Escenarios', tabla(['Nombre', 'Periodo (años)', 'Principal'], E.map((e, i) => h('tr', { key: i, 'data-pml-esc': e.id },
            h('td', null, txtIn('spm-en-' + i, e.nombre, (v) => upd((y) => { y.escenarios[i].nombre = v; }), { 'aria-label': 'Nombre del escenario ' + (i + 1) })),
            h('td', { style: { width: 130 } }, numIn('spm-ep-' + i, e.periodo, (v) => upd((y) => { y.escenarios[i].periodo = v; }), { 'aria-label': 'Periodo de retorno del escenario ' + (i + 1), min: 1 })),
            h('td', { style: { width: 90 } }, ro ? (e.principal ? 'Sí' : '—') : h('input', { type: 'radio', name: 'spm-principal', checked: !!e.principal, 'aria-label': 'Escenario principal: ' + sd(e.nombre), onChange: () => upd((y) => { y.escenarios.forEach((z, j) => { z.principal = j === i; }); }) })))))),
          secc('intensidad', 'Intensidad',
            h('p', { style: Object.assign({}, TXT, { margin: 0 }) }, 'PGA = Z × curva de la ciudad más cercana × Fa del suelo. ', h('span', { style: MUT }, sd(I.fuente))),
            h('div', { className: 'spm-g3' },
              campo('spm-suelo-usar', 'Usar el suelo del riesgo', ro ? val(I.usarSuelo ? 'Sí' : 'No') : h('select', { id: 'spm-suelo-usar', className: 'spm-in', value: I.usarSuelo ? '1' : '0', onChange: (e) => upd((y) => { y.intensidad.usarSuelo = e.target.value === '1'; }), style: inSt() }, h('option', { value: '1' }, 'Sí'), h('option', { value: '0' }, 'No, usar el de por defecto'))),
              campo('spm-suelo', 'Suelo por defecto', ro ? val(I.sueloPorDefecto) : h('select', { id: 'spm-suelo', className: 'spm-in', value: sd(I.sueloPorDefecto), onChange: (e) => upd((y) => { y.intensidad.sueloPorDefecto = e.target.value; }), style: inSt() }, (p.suelos || ['A', 'B', 'C', 'D', 'E']).map((s) => h('option', { key: s, value: s }, 'Tipo ' + s)))),
              campo('spm-dist', 'Distancia máxima a la curva (km)', numIn('spm-dist', I.distanciaMaxCurvaKm, (v) => upd((y) => { y.intensidad.distanciaMaxCurvaKm = v; }), { min: 1 }))),
            nota((I.ordenada ? 'Ordenada: ' + I.ordenada + '. ' : '') + (I.metodo ? 'Método: ' + I.metodo + '.' : ''))),
          secc('clases', 'Clases y curvas de daño', nota('Cada punto lleva la PGA (en g, en orden creciente) y el daño medio (entre 0 y 100 %); entre puntos se interpola en línea recta.'), (d.clases || []).map(claseBloque)),
          secc('asignacion', 'Asignación de la clase',
            tabla(['Texto del informe (' + sd(A.campoEstructura || 'estructura') + ')', 'Clase', ro ? null : ''].filter((t) => t != null), valores.map((t, i) => h('tr', { key: i, 'data-pml-valor': t },
              h('td', null, ro ? t : h('input', { className: 'spm-in', value: t, 'aria-label': 'Texto del informe ' + (i + 1), onChange: (e) => { const nv = e.target.value; upd((y) => { const o = {}; Object.keys(y.asignacion.valores).forEach((k) => { o[k === t ? nv : k] = y.asignacion.valores[k]; }); y.asignacion.valores = o; }); }, style: inSt() })),
              h('td', null, ro ? val(((d.clases || []).find((k) => k.id === A.valores[t]) || {}).nombre || A.valores[t]) : selC('spm-av-' + i, A.valores[t], (v) => upd((y) => { y.asignacion.valores[t] = v; }), { 'aria-label': 'Clase para «' + t + '»' })),
              ro ? null : h('td', { style: { width: 70 } }, x('Quitar «' + t + '»', () => upd((y) => { delete y.asignacion.valores[t]; }))))), { 'data-pml-asignacion': '' }),
            ro ? null : h('div', null, h('button', { type: 'button', className: 'scu-link', 'data-pml-agregar-texto': '', onClick: () => upd((y) => { let n = 'Texto nuevo', i = 2; while (y.asignacion.valores[n] != null) n = 'Texto nuevo ' + i++; y.asignacion.valores[n] = y.asignacion.defecto || ''; }) }, '+ Agregar texto')),
            h('div', { className: 'spm-g2' }, campo('spm-def', 'Clase por defecto', ro ? val(((d.clases || []).find((k) => k.id === A.defecto) || {}).nombre || A.defecto) : selC('spm-def', A.defecto, (v) => upd((y) => { y.asignacion.defecto = v; })), 'Sin estructura en el informe o sin equivalencia.'),
              campo('spm-corte', 'Año de corte', numIn('spm-corte', A.anioCorte, (v) => upd((y) => { y.asignacion.anioCorte = v; }), { min: 1900, step: 1 }), 'Antes de este año se usa la variante antigua.')),
            tabla(['Clase', 'Variante antigua'], IDS.filter(([id]) => (d.clases || []).some((k) => k.id === id) && !Object.keys(A.antigua || {}).some((k) => A.antigua[k] === id) && !Object.keys(A.porBien || {}).some((k) => A.porBien[k] === id)).map(([id, nom]) => h('tr', { key: id }, h('td', null, nom),
              h('td', null, ro ? val(((d.clases || []).find((k) => k.id === (A.antigua || {})[id]) || {}).nombre || '—') : selC('spm-ant-' + id, (A.antigua || {})[id], (v) => upd((y) => { y.asignacion.antigua = y.asignacion.antigua || {}; if (v) y.asignacion.antigua[id] = v; else delete y.asignacion.antigua[id]; }), { 'aria-label': 'Variante antigua de ' + nom })))), { 'data-pml-antigua': '' }),
            tabla(['Tipo de bien', 'Clase'], comps.map((c) => h('tr', { key: c }, h('td', null, c), h('td', null, ro ? val(((d.clases || []).find((k) => k.id === A.porBien[c]) || {}).nombre || A.porBien[c]) : selC('spm-pb-' + c, A.porBien[c], (v) => upd((y) => { y.asignacion.porBien[c] = v; }), { 'aria-label': 'Clase de ' + c })))), { 'data-pml-porbien': '' }),
            nota(A.nota)),
          secc('componentes', 'Componentes', nota('Qué parte del daño se aplica a cada componente del valor asegurado.'),
            h('div', { className: 'spm-g3' }, [['edificio', 'Edificio'], ['contenidos', 'Contenidos'], ['lucro', 'Lucro cesante']].map(([k, t]) => h(RR.Fragment, { key: k }, campo('spm-k-' + k, t + ' (%)', pctIn('spm-k-' + k, K[k], (v) => upd((y) => { y.componentes[k] = v; }))))))),
          secc('condiciones', 'Condiciones',
            h('div', { className: 'spm-g3' }, campo('spm-ded', 'Deducible (%)', numIn('spm-ded', Cn.deduciblePct, (v) => upd((y) => { y.condiciones.deduciblePct = v; }), { min: 0, max: 100, step: 0.5 }), 'Sobre ' + (sd(Cn.deducibleBase) === 'perdida' ? 'la pérdida' : 'el valor asegurado del bien')),
              campo('spm-dmin', 'Mínimo del deducible (' + sd((D().mon && D().mon()) || 'USD') + ')', ro ? val(F.monto(Number(Cn.deducibleMinUSD) || 0)) : numIn('spm-dmin', Cn.deducibleMinUSD, (v) => upd((y) => { y.condiciones.deducibleMinUSD = v; }), { min: 0, step: 100 })),
              campo('spm-coa', 'Coaseguro (%)', numIn('spm-coa', Cn.coaseguroPct, (v) => upd((y) => { y.condiciones.coaseguroPct = v; }), { min: 0, max: 100, step: 1, 'data-pml-coaseguro': '' }), 'Lo que retiene el asegurado de la pérdida neta.')),
            nota(Cn.nota)),
          secc('evento', 'Evento', h('div', { className: 'spm-g2' }, campo('spm-ag', 'Un sismo afecta a una', ro ? val(((AGs.find((a) => a.id === Ev.agregacion) || {}).nombre) || Ev.agregacion) : h('select', { id: 'spm-ag', className: 'spm-in', value: sd(Ev.agregacion), onChange: (e) => upd((y) => { y.evento.agregacion = e.target.value; }), style: inSt() }, AGs.map((a) => h('option', { key: a.id, value: a.id }, a.nombre))))), nota(Ev.nota)),
          secc('estado', 'Estado de la configuración', campo('spm-estado', 'Estado', txtIn('spm-estado', d.estado, (v) => upd((y) => { y.estado = v; }), { placeholder: 'Ej. Validada con reaseguro · 15/01/2027' }), 'Mientras diga «por validar», la insignia se ve en ámbar.')),
          secc('historial', 'Historial', (Array.isArray(C0.historial) && C0.historial.length ? C0.historial.slice().reverse() : []).map((x0, i) => h('div', { key: i, style: { display: 'flex', flexDirection: 'column', gap: 2, paddingBottom: 8, borderBottom: '1px solid var(--border-subtle)' } },
            h('span', { style: Object.assign({}, TXT, { fontWeight: 700, color: 'var(--text-strong)' }) }, 'Versión ' + sd(x0.version) + (x0.fecha ? ' · ' + x0.fecha : '') + (x0.por ? ' · ' + x0.por : '')), h('span', { style: TXT }, sd(x0.motivo)), (x0.cambios || []).length ? h('span', { style: MUT }, x0.cambios.join(' · ')) : null)).concat(Array.isArray(C0.historial) && C0.historial.length ? [] : [h('span', { key: 'v', style: MUT }, 'Sin cambios publicados.')]))),
        ro ? null : h('div', { className: 'spm-df', 'data-pml-pie': '' },
          prev && prev.pml ? h('div', { 'data-pml-previa': Math.round(prev.pml.perdida), role: 'status', style: Object.assign({}, TXT, { margin: 0 }) },
            h('strong', { style: { color: 'var(--text-strong)' } }, 'Vista previa · ' + escNombre(p.escenario) + ': '), 'PML ' + F.corto(prev.pml.perdida) + ' · ' + prev.pml.nombre + ' · ' + F.pct(prev.pml.pctZona) + ' de la zona',
            antes ? h('span', { style: { color: 'var(--text-muted)' } }, ' (vigente: ' + F.corto(antes.perdida) + ')') : null) : h('span', { style: MUT }, 'La vista previa aparece cuando la base devuelve los bienes.'),
          sueloCambia || escCambia ? h('span', { style: MUT, 'data-pml-previa-nota': '' }, (sueloCambia ? 'El suelo cambia la PGA: la base la recalcula al publicar. ' : '') + (escCambia ? 'Los escenarios nuevos se calculan en la base al publicar.' : '')) : null,
          errs.length ? h('div', { role: 'alert', 'data-pml-errores': errs.length }, N.Alert ? h(N.Alert, { tone: 'danger', size: 'sm', title: 'Corrige antes de publicar' }, h('ul', { style: { margin: 0, paddingLeft: 18 } }, errs.slice(0, 6).map((e, i) => h('li', { key: i, style: { fontSize: 13 } }, e)))) : errs.join(' ')) : null,
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('label', { htmlFor: 'spm-mot', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Motivo de la publicación'),
            h('textarea', { id: 'spm-mot', className: 'spm-in', rows: 2, value: mot, placeholder: 'Mínimo 10 caracteres', onChange: (e) => { setMot(e.target.value); if (msg && msg.err) setMsg(null); }, style: Object.assign(inSt(), { height: 'auto', padding: '8px 10px', lineHeight: 1.45, resize: 'vertical' }), 'data-pml-motivo': '' })),
          msg ? h('div', { role: msg.err ? 'alert' : 'status' }, N.Alert ? h(N.Alert, { tone: msg.err ? 'danger' : 'success', size: 'sm', title: msg.err || msg.ok }) : (msg.err || msg.ok)) : null,
          h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
            B ? h(B, { variant: 'primary', onClick: publicar, unavailableReason: pub ? 'Publicando…' : !cambio ? 'No hay cambios' : errs.length ? 'Corrige los avisos' : mot.trim().length < 10 ? 'Escribe el motivo (10 caracteres o más)' : undefined, 'data-pml-publicar': '' }, pub ? 'Publicando…' : 'Publicar') : null,
            B ? h(B, { variant: 'ghost', onClick: () => { setD(cl(C0)); setMot(''); setMsg(null); }, unavailableReason: !cambio ? 'No hay cambios' : undefined }, 'Descartar cambios') : null)))); }

  // ---------- Sección «PML por terremoto» ----------
  // props: cob, bien, bienN, corte, puede, recarga, todas (ubicaciones de Cúmulos), agregaciones, zonaDe(u, nivel), onFicha(u), onCaso(caso), onMarcar(u), marcable(u), rpc
  function PmlSeccion(p) { const RR = R(), N = NS(), F = fmt(); estilo(); const [ver, setVer] = RR.useState(0), C0 = cfgPml(), ESC = (C0 && C0.escenarios) || [];
    const inicial = RR.useMemo(() => { try { return new URLSearchParams(location.search).get('cu_pml') || ''; } catch (e) { return ''; } }, []);
    const prin = (ESC.find((e) => e.principal) || ESC[0] || {}).id || '', [esc, setEsc] = RR.useState(ESC.some((e) => sd(e.id) === inicial) ? inicial : sd(prin));
    const [res, setRes] = RR.useState(null), [zona, setZona] = RR.useState(''), [q, setQ] = RR.useState(''), [orden, setOrden] = RR.useState({ k: 'perdida', d: -1 }), [pag, setPag] = RR.useState(25), [lista, setLista] = RR.useState(''), [sup, setSup] = RR.useState(false), [tip, setTip] = RR.useState(''), [desc, setDesc] = RR.useState(''), [aviso, setAviso] = RR.useState('');
    const cobQ = p.cob || 'Terremoto', bienQ = p.bien || null;
    RR.useEffect(() => { let vivo = true; setRes(null); p.rpc('cumulos_pml', { p_escenario: esc, p_cobertura: cobQ, p_bien: bienQ }).then((r) => { if (vivo) setRes(r && (r.error || r.ok === false) ? { error: sd(r.error || r.mensaje || 'La base no calculó la PML.') } : r); }); return () => { vivo = false; }; }, [esc, cobQ, bienQ, ver, p.recarga]);
    RR.useEffect(() => { setZona(''); setPag(25); }, [esc, cobQ, bienQ]);
    RR.useEffect(() => { try { const u = new URL(location.href); if (esc && esc !== sd(prin)) u.searchParams.set('cu_pml', esc); else u.searchParams.delete('cu_pml'); if (u.toString() !== location.href) history.replaceState(history.state, '', u.toString()); } catch (e) { /* sin URL */ } }, [esc]);
    if (!C0) return null;
    const ok = res && !res.error, E0 = (ok && res.escenario) || ESC.find((e) => sd(e.id) === esc) || {}, estado = (ok && res.estadoConfig) || C0.estado, AG = (ok && res.agregacion) || {}, agId = sd(AG.id || AG || (C0.evento || {}).agregacion), agNom = sd(AG.nombre || ((p.agregaciones || []).find((a) => a.id === agId) || {}).nombre || agId);
    const BI = ok ? (res.bienes || []) : [], porU = {}; (p.todas || []).forEach((u) => { porU[sd(u.ubicacion || u.riesgo || u.caso)] = u; });
    const uDe = (b) => porU[sd(b.riesgo)] || null, conPga = (b) => b.pga != null && !b.motivoSinIntensidad;
    const zonaDeB = (b, ag) => { if (ag === agId && (b.zona != null)) return [b.zona, nomZ[sd(b.zona)] || b.zonaNombre || b.zona]; const z = (b.zonas || {})[ag]; if (z) return [z.codigo, z.nombre]; const u = uDe(b); return u ? p.zonaDe(u, ag) : [b.zona, b.zona]; };
    const nomZ = {}; ((ok && res.porZona) || []).forEach((z) => { nomZ[sd(z.zona)] = z.nombre; });
    const titulo = 'PML · ' + escNombre(E0);
    // Bienes: zona, búsqueda y orden
    const qL = llano(q), BZ = BI.filter((b) => !zona || (sd(b.zona) === zona && conPga(b))) /* la zona de la tabla «Por zona» cuenta solo los bienes con intensidad */.filter((b) => !qL || llano([b.caso, b.asegurado, b.bien, b.tipo_bien, b.zona_sismica, b.claseNombre || b.clase, nomZ[sd(b.zona)]].join(' ')).indexOf(qL) >= 0);
    const COLS = [['caso', 'Caso'], ['asegurado', 'Asegurado'], ['bien', 'Bien'], ['zona_sismica', 'Zona sísmica'], ['pga', 'PGA (g)', 1], ['clase', 'Clase'], ['dano', 'Daño %', 1], ['valor', 'Valor', 1], ['deducible', 'Deducible', 1], ['perdida', 'Pérdida', 1]];
    const vOrd = (b, k) => (k === 'clase' ? sd(b.claseNombre || b.clase) : k === 'pga' || k === 'dano' || k === 'valor' || k === 'deducible' || k === 'perdida' ? (b[k] == null ? -1 : Number(b[k])) : llano(b[k]));
    const BO = BZ.slice().sort((a, b) => { const x = vOrd(a, orden.k), y = vOrd(b, orden.k); return (x < y ? -1 : x > y ? 1 : 0) * orden.d || sd(a.caso).localeCompare(sd(b.caso)); });
    const pgaTxt = (b) => (conPga(b) ? 'Z ' + F.dec(Number(b.z), 2) + ' × curva ' + sd(b.curva) + ' (' + F.dec(Number(b.distanciaCurvaKm) || 0, 0) + ' km)' + (b.curvaFactor != null && Number(b.curvaFactor) !== 1 ? ' ' + F.dec(Number(b.curvaFactor), 2) : '') + ' × Fa ' + F.dec(Number(b.fa), 2) + ' = ' + F.dec(Number(b.pga), 2) + ' g' : sd(b.motivoSinIntensidad) || 'Sin intensidad');
    const dl = D(), slug = dl.slug || ((t) => sd(t).replace(/[^A-Za-z0-9]+/g, '-')), cS = dl.corteSlug || (() => 'sin-corte');
    const base = 'PML-terremoto_' + slug(escNombre(E0)) + '_' + slug(estado) + '_corte-' + cS(p.corte), mon = (dl.mon && dl.mon()) || 'USD';
    const bajarZ = () => { if (!ok || !dl.csv || !dl.bajar) return; const Z = res.porZona || [], nm = base.replace('PML-terremoto_', 'PML-terremoto_por-zona_') + '.csv';
      const f = [['Zona (' + agNom + ')', 'Código', 'Bienes', 'Valor (' + mon + ')', 'Pérdida bruta (' + mon + ')', 'Pérdida neta (' + mon + ')', '% de la zona', 'PML']].concat(Z.map((z) => [z.nombre, z.zona, z.bienes, Math.round(z.valor), Math.round(z.perdidaBruta), Math.round(z.perdida), Math.round(z.pct * 10) / 10, res.pml && sd(res.pml.zona) === sd(z.zona) ? 'Sí' : '']), [['Todas las zonas a la vez', '', Z.reduce((a, z) => a + z.bienes, 0), Math.round(Z.reduce((a, z) => a + z.valor, 0)), Math.round(Z.reduce((a, z) => a + z.perdidaBruta, 0)), Math.round((res.todasLasZonas || {}).perdida || 0), '', '']]);
      if (dl.bajar(nm, dl.csv(f))) setDesc('Se descargó «' + nm + '» (' + Z.length + ' zonas).'); };
    const bajarB = () => { if (!ok || !dl.csv || !dl.bajar) return; const nm = base.replace('PML-terremoto_', 'PML-terremoto_por-bien_') + '.csv';
      const f = [['Caso', 'Riesgo', 'Asegurado', 'Tipo de bien', 'Bien', 'Zona (' + agNom + ')', 'Zona sísmica', 'Z', 'Curva', 'Distancia a la curva (km)', 'Fa', 'PGA (g)', 'Clase', 'Origen de la clase', 'Estructura', 'Año', 'Daño %', 'Valor (' + mon + ')', 'Pérdida bruta (' + mon + ')', 'Deducible (' + mon + ')', 'Pérdida neta (' + mon + ')', 'Sin intensidad']].concat(BI.map((b) => [b.caso, b.riesgo, b.asegurado, b.tipo_bien, b.bien, nomZ[sd(b.zona)] || b.zona || '', b.zona_sismica || '', b.z != null ? b.z : '', b.curva || '', b.distanciaCurvaKm != null ? Math.round(b.distanciaCurvaKm) : '', b.fa != null ? b.fa : '', b.pga != null ? Math.round(b.pga * 1000) / 1000 : '', b.claseNombre || b.clase || '', b.claseOrigen || '', b.estructura || '', b.anio || '', b.dano != null ? Math.round(b.dano * 1000) / 10 : '', Math.round(b.valor || 0), Math.round(b.perdidaBruta || 0), Math.round(b.deducible || 0), Math.round(b.perdida || 0), b.motivoSinIntensidad || '']));
      if (dl.bajar(nm, dl.csv(f))) setDesc('Se descargó «' + nm + '» (' + BI.length + ' bienes).'); };
    const Bt = N.Button, sel = h('select', { id: 'cu-pml-esc', value: esc, onChange: (e) => setEsc(e.target.value), 'data-pml-escenario': esc, style: inSt(260) }, ESC.map((e) => h('option', { key: e.id, value: e.id }, escNombre(e))));
    const tarjeta = (k, t, cuerpo) => h('section', { key: k, 'aria-label': t, 'data-pml-ind': k, style: tarjetaSt }, h('span', { style: Object.assign({}, MUT, { fontSize: 13 }) }, t), cuerpo);
    const grande = (t, a) => h('strong', Object.assign({ style: { fontSize: 24, lineHeight: 1.15, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' } }, a || {}), t);
    const P = ok ? res.pml : null, CA = ok ? (res.cartera || {}) : {}, verBtn = (k, n) => h('button', { type: 'button', className: 'scu-link', 'aria-expanded': lista === k ? 'true' : 'false', 'aria-disabled': !n ? 'true' : undefined, 'data-pml-ver': k, onClick: () => { if (n) setLista(lista === k ? '' : k); } }, lista === k ? 'Ocultar' : 'Ver');
    const ind = h('div', { className: 'spm-ind', role: 'group', 'aria-label': 'Indicadores de la PML' },
      tarjeta('pml', titulo, ok && P ? [grande(F.corto(P.perdida), { key: 'v', 'data-pml-valor': Math.round(P.perdida) }), h('span', { key: 's', style: TXT, 'data-pml-zona': P.zona }, h('strong', { style: { color: 'var(--text-strong)' } }, P.nombre), ' · ' + F.pct(P.pctZona) + ' de la zona · ' + F.pct(P.pctCartera) + ' de la cartera')] : grande(res ? '—' : '…')),
      tarjeta('todas', 'Todas las zonas a la vez', ok ? [grande(F.corto((res.todasLasZonas || {}).perdida || 0), { key: 'v', 'data-pml-todas': Math.round((res.todasLasZonas || {}).perdida || 0) }), h('span', { key: 'n', style: MUT }, sd((res.todasLasZonas || {}).nota))] : grande(res ? '—' : '…')),
      tarjeta('sin', 'Sin intensidad', ok ? [grande(F.dec(CA.sinIntensidad || 0, 0) + ' ' + ((CA.sinIntensidad === 1) ? 'bien' : 'bienes'), { key: 'v', 'data-pml-sin': CA.sinIntensidad || 0 }), h('span', { key: 's', style: TXT }, F.corto(CA.valorSinIntensidad || 0) + ' fuera del cálculo · ', verBtn('sin', CA.sinIntensidad))] : grande(res ? '—' : '…')),
      tarjeta('defecto', 'Clase por defecto', ok ? [grande(F.dec(CA.clasePorDefecto || 0, 0) + ' ' + ((CA.clasePorDefecto === 1) ? 'bien' : 'bienes'), { key: 'v', 'data-pml-defecto': CA.clasePorDefecto || 0 }), h('span', { key: 's', style: TXT }, 'Sin estructura en el informe · ', verBtn('defecto', CA.clasePorDefecto))] : grande(res ? '—' : '…')));
    // Listas de «Sin intensidad» y «Clase por defecto»
    const LI = lista === 'sin' ? BI.filter((b) => !conPga(b)) : lista === 'defecto' ? BI.filter((b) => b.claseDefecto) : [];
    const panelLista = lista && ok ? h('section', { 'aria-labelledby': 'cu-pml-lt', 'data-pml-lista': lista, style: Object.assign({}, tarjetaSt, { gap: 10 }) },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } }, h('h3', { id: 'cu-pml-lt', style: H3 }, (lista === 'sin' ? 'Sin intensidad' : 'Clase por defecto') + ' · ' + F.dec(LI.length, 0) + ' ' + (LI.length === 1 ? 'bien' : 'bienes')), Bt ? h(Bt, { variant: 'ghost', size: 'sm', onClick: () => setLista('') }, 'Cerrar') : null),
      h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', maxHeight: 320, overflow: 'auto' } }, LI.slice(0, 200).map((b) => { const u = uDe(b), mk = lista === 'sin' && u && p.marcable && p.marcable(u);
        return h('li', { key: b.riesgo, 'data-pml-item': b.riesgo, style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0, flex: '1 1 260px' } }, h('span', { style: Object.assign({}, TXT, { color: 'var(--text-strong)', fontWeight: 600, overflowWrap: 'anywhere' }) }, 'Caso ' + b.caso + ' · ' + sd(b.asegurado)), h('span', { style: MUT }, sd(b.bien) + ' · ' + F.monto(b.valor || 0)),
            h('span', { style: Object.assign({}, MUT, { color: 'var(--text-body)' }), 'data-pml-motivo-item': '' }, lista === 'sin' ? sd(b.motivoSinIntensidad) || 'Sin intensidad' : sd(b.claseOrigen) + ' → ' + sd(b.claseNombre || b.clase))),
          h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
            mk && Bt ? h(Bt, { variant: 'secondary', size: 'sm', onClick: () => p.onMarcar(u), 'data-pml-marcar': b.riesgo }, 'Marcar lugar') : null,
            Bt ? h(Bt, { variant: mk ? 'ghost' : 'secondary', size: 'sm', onClick: () => p.onCaso(b.caso), unavailableReason: p.onCaso ? undefined : 'Esta vista no abre casos', 'data-pml-caso': b.caso }, 'Abrir caso') : null)); }))) : null;
    // Por zona
    const ZN = ok ? (res.porZona || []) : [];
    const tablaZ = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } }, h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' } }, h('h3', { style: H3 }, 'Por zona · ' + agNom), h('span', { style: MUT }, 'Clic en una zona para ver solo sus bienes.')),
      h('div', { className: 'spm-tw' }, h('table', { className: 'scu-tabla', 'data-pml-zonas': ZN.length, style: { width: '100%', minWidth: 640, borderCollapse: 'collapse' } },
        h('thead', null, h('tr', { style: { background: 'var(--table-row-hover)' } }, ['Zona', 'Bienes', 'Valor', 'Pérdida bruta', 'Pérdida neta', '% de la zona'].map((t, i) => h('th', { key: t, scope: 'col', className: i ? 'num' : undefined }, t)))),
        h('tbody', null, !res ? h('tr', null, h('td', { colSpan: 6, role: 'status' }, 'Calculando…')) : ZN.map((z) => { const esP = P && sd(P.zona) === sd(z.zona), on = zona === sd(z.zona);
          return h('tr', { key: z.zona || '_', className: 'scu-fila' + (esP ? ' spm-pml' : ''), tabIndex: 0, 'aria-selected': on ? 'true' : 'false', 'data-pml-zona-fila': z.zona, 'data-pml-es-pml': esP ? '1' : '0', onClick: () => setZona(on ? '' : sd(z.zona)), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZona(on ? '' : sd(z.zona)); } }, style: on ? { boxShadow: 'inset 4px 0 0 var(--color-brand)' } : undefined },
            h('th', { scope: 'row', style: { fontWeight: 700, color: 'var(--text-strong)' } }, h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } }, z.nombre, esP && N.Badge ? h(N.Badge, { tone: 'brand' }, 'PML') : null)),
            h('td', { className: 'num' }, F.dec(z.bienes, 0)), h('td', { className: 'num' }, F.monto(z.valor)), h('td', { className: 'num' }, F.monto(z.perdidaBruta)), h('td', { className: 'num', style: { fontWeight: 700, color: 'var(--text-strong)' } }, F.monto(z.perdida)), h('td', { className: 'num' }, F.pct(z.pct))); })))));
    // Bienes
    const thS = ([k, t, n]) => h('th', { key: k, scope: 'col', className: n ? 'num' : undefined, 'aria-sort': orden.k === k ? (orden.d > 0 ? 'ascending' : 'descending') : 'none' }, h('button', { type: 'button', className: 'spm-sort', onClick: () => setOrden((o) => ({ k, d: o.k === k ? -o.d : n ? -1 : 1 })), 'data-pml-orden': k }, t, h('span', { 'aria-hidden': 'true', style: { color: orden.k === k ? 'var(--text-strong)' : 'var(--border-subtle,#C9D2DE)' } }, orden.k === k ? (orden.d > 0 ? '▲' : '▼') : '↕')));
    const filaB = (b) => { const u = uDe(b), abrir = () => { if (u && p.onFicha) p.onFicha(u); }, k = b.riesgo, t = tip === k;
      return h('tr', { key: k, className: 'scu-fila', tabIndex: 0, 'data-pml-bien': k, onClick: abrir, onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); abrir(); } }, title: u ? 'Abrir la ficha del bien' : undefined },
        h('td', { style: { whiteSpace: 'nowrap' } }, sd(b.caso)), h('td', { style: { minWidth: 130 } }, sd(b.asegurado)), h('td', { style: { minWidth: 170 } }, sd(b.bien), h('span', { style: Object.assign({}, MUT, { display: 'block' }) }, sd(b.tipo_bien))),
        h('td', { style: { whiteSpace: 'nowrap' } }, b.zona_sismica ? 'Zona ' + b.zona_sismica : '—'),
        h('td', { className: 'num' }, conPga(b) ? h('span', { className: 'spm-pga', tabIndex: 0, 'aria-describedby': t ? 'spm-tip-' + k : undefined, 'data-pml-pga': k, onMouseEnter: () => setTip(k), onMouseLeave: () => setTip(''), onFocus: () => setTip(k), onBlur: () => setTip(''), onClick: (e) => e.stopPropagation() }, F.dec(Number(b.pga), 2),
          t ? h('span', { role: 'tooltip', id: 'spm-tip-' + k, className: 'spm-tip', 'data-pml-tip': '' }, pgaTxt(b)) : null) : h('span', { style: { color: 'var(--text-muted)' } }, '—')),
        h('td', { style: { minWidth: 210 } }, sd(b.claseNombre || b.clase), h('span', { style: Object.assign({}, MUT, { display: 'block' }), 'data-pml-clase-origen': '' }, sd(b.claseOrigen))),
        h('td', { className: 'num' }, b.dano != null ? F.pct(b.dano * 100) : '—'), h('td', { className: 'num' }, F.monto(b.valor || 0)), h('td', { className: 'num' }, F.monto(b.deducible || 0)), h('td', { className: 'num', style: { fontWeight: 700, color: 'var(--text-strong)' } }, F.monto(b.perdida || 0))); };
    const tablaB = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } }, h('h3', { style: H3 }, 'Bienes'), h('span', { style: MUT, 'data-pml-n-bienes': BO.length }, F.dec(BO.length, 0) + ' de ' + F.dec(BI.length, 0)),
          zona ? h('span', { 'data-pml-filtro-zona': zona, style: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '2px 4px 2px 10px', borderRadius: 999, background: 'var(--blue-100,#F1F5FF)', fontSize: 13, color: 'var(--text-strong)' } }, 'Zona: ' + (nomZ[zona] || zona), h('button', { type: 'button', className: 'spm-x', style: { color: 'var(--text-link)' }, 'aria-label': 'Quitar el filtro de zona', onClick: () => setZona('') }, '×')) : null),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('label', { htmlFor: 'cu-pml-q', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Buscar en los bienes de la PML'),
          h('input', { id: 'cu-pml-q', type: 'search', className: 'spm-in', value: q, placeholder: 'Buscar caso, asegurado, bien o clase', onChange: (e) => { setQ(e.target.value); setPag(25); }, style: inSt(300), 'data-pml-buscar': '' }))),
      h('div', { className: 'spm-tw' }, h('table', { className: 'scu-tabla', 'data-pml-bienes': '', style: { width: '100%', minWidth: 1100, borderCollapse: 'collapse' } },
        h('thead', null, h('tr', { style: { background: 'var(--table-row-hover)' } }, COLS.map(thS))),
        h('tbody', null, !res ? h('tr', null, h('td', { colSpan: COLS.length, role: 'status' }, 'Calculando…')) : !BO.length ? h('tr', null, h('td', { colSpan: COLS.length, style: { color: 'var(--text-muted)' } }, 'Ningún bien coincide.')) : BO.slice(0, pag).map(filaB)))),
      BO.length > pag ? h('div', null, Bt ? h(Bt, { variant: 'secondary', size: 'sm', onClick: () => setPag((x) => x + 25), 'data-pml-mas': '' }, 'Mostrar 25 más (' + F.dec(BO.length - pag, 0) + ' quedan)') : null) : null);
    const subt = 'Cobertura ' + cobQ + (p.cob ? '' : ' (con «Todas» se usa Terremoto)') + ' · ' + (p.bienN || 'todos los bienes') + ' · un sismo por ' + (agNom ? agNom.toLowerCase() : 'zona') + ' · corte ' + (p.corte && dl.fechaHora ? dl.fechaHora(p.corte) : '…');
    return h('section', { 'aria-labelledby': 'cu-pml-t', 'data-pml': esc, style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 360px' } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } }, h('h2', { id: 'cu-pml-t', style: H2 }, 'PML por terremoto'), badgeEstado(estado)), h('span', { style: MUT }, subt)),
        h('div', { style: { display: 'flex', alignItems: 'flex-end', gap: 8, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('label', { htmlFor: 'cu-pml-esc', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Escenario'), sel),
          Bt ? h(Bt, { variant: 'secondary', size: 'sm', onClick: () => setSup(true), 'data-pml-abrir-supuestos': '' }, 'Supuestos de la PML') : null,
          Bt ? h(Bt, { variant: 'secondary', size: 'sm', onClick: bajarZ, unavailableReason: !ok ? 'Calculando la PML' : undefined, 'data-pml-csv-zona': '' }, 'Por zona (CSV)') : null,
          Bt ? h(Bt, { variant: 'secondary', size: 'sm', onClick: bajarB, unavailableReason: !ok ? 'Calculando la PML' : undefined, 'data-pml-csv-bien': '' }, 'Por bien (CSV)') : null)),
      res && res.error ? h('div', { role: 'alert' }, N.Alert ? h(N.Alert, { tone: 'warning', size: 'sm', title: 'No se pudo calcular la PML' }, res.error) : res.error) : null,
      aviso ? h('div', { role: 'status', 'data-pml-aviso': '' }, N.Alert ? h(N.Alert, { tone: 'success', size: 'sm', title: aviso, onClose: () => setAviso('') }) : aviso) : null,
      ind, panelLista, tablaZ, tablaB,
      h('p', { style: Object.assign({}, MUT, { margin: 0 }) }, 'PML: la pérdida neta del sismo del escenario en la zona más afectada (un sismo afecta una ' + (agNom ? agNom.toLowerCase() : 'zona') + ' a la vez). Neta = daño de la clase × valor por componente − deducible − coaseguro. Los supuestos salen de SIRIUS_PML versión ' + sd(C0.version) + '.'),
      desc ? h('p', { role: 'status', 'data-pml-desc': '', style: Object.assign({}, TXT, { margin: 0, fontWeight: 600 }) }, desc) : null,
      sup ? h(Supuestos, { cfg: C0, puede: !!p.puede, base: ok ? res : null, escenario: E0, agregaciones: p.agregaciones || [], zonaDe: zonaDeB, onCerrar: () => setSup(false), onPublicada: (t) => { setSup(false); setAviso(t); setVer((x) => x + 1); if (p.onPublicada) p.onPublicada(); } }) : null); }
  W.SiriusPml.Seccion = PmlSeccion;
})();
