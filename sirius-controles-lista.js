// SIRIUS · Revisión de controles (prototipo · etapa C2-9 · DEC-185; dos columnas, etapa C2-9c · ajuste de DEC-185; una sola lista a todo el ancho, etapa CT-1 · v5). Una sola presentación para los
// controles del caso en Calificación (nivel 1 y Suscriptor) y en el Informe mientras se completa (Control de calidad e inspector), con y sin conexión.
// Vuelve a la estructura aprobada en 12d-3 (DEC-165 a 167): a la izquierda (≈360 px) resumen y avance, filtros, la lista y, al pie y fijos,
// «Marcar todos como conformes» y las acciones (p. ej. «Continuar a calificar»); a la derecha, todo el resto: encabezado del control, franja de
// contexto, comparación «Leído frente a Solicitud», la evidencia en grande (foto con zoom y «Pantalla completa» al visor único, video con el arco de la
// vuelta o, sin evidencia, lo declarado) y, abajo y fija, la decisión con comentario y «Siguiente pendiente». Atajos: J/K siguiente y anterior, A Conforme,
// R Requiere acción (no actúan mientras se escribe ni con un diálogo abierto). La lógica de cada origen sigue en quien llama.
// Etapa C2-9d: evidencia contenida (alto = 52 % del alto visible, entre 280 y 460 px, foto con contain), contexto y comparación en una sola franja, separaciones de
//   14 px, etiqueta de datos de la foto pequeña y semitransparente que se oculta al pasar el mouse; y, sin controles pendientes, «Siguiente pendiente» se reemplaza
//   por «Continuar a la calificación ›» (props onContinuar, continuarTxt, continuarId; continuarSinAltas deja un «Continuar» secundario con solo controles no altos pendientes).
// Etapa C2-14 (DEC-192): en el paso «Controles» de completar el informe, la evidencia toma el alto disponible (prop alturaEvid, entre 220 y 460 px),
//   el botón de la decisión dice «Guardar y siguiente ›» (prop siguienteTxt: guarda el comentario si cambió y pasa al siguiente pendiente) y,
//   sin pendientes, «Continuar al informe ›» (continuarTxt).
// Etapa C2-17: sin la prop alturaEvid, la evidencia también toma el alto disponible (220 a 460 px), la decisión va justo debajo y el pie queda sobre la barra fija,
//   como en el paso «Controles»; notaCalif: línea discreta en el pie cuando no hay nada que calificar (el llamador no pasa onContinuar).
// Etapa CO-3: props completo (el informe del vehículo ya está Completo, Enviado o en solo lectura: sin «Continuar al informe ›» en la barra ni en la franja; la franja
//   dice «Informe completo») e irOtro { txt, fn } (botón «Ir a <placa> ›» cuando otro vehículo del caso sigue por completar).
// Etapa CO-4: cada control puede traer origen («Del caso» o la placa del vehículo) y se muestra como chip junto a la severidad.
// Props: caso · titulo · nota · modo ('calificacion' | 'informe') · puede · soloLecturaTxt · acciones (pie) · contexto { solicitud, modalidad }
//   controles [{ key, sev, tipo, detalle [texto], foto { url, prueba, paso, alt, evId } | { video: true, evId, grados, umbral, duracion, tamano } | null,
//   comparacion { leido, solicitud } | null, declarado, estado, comentario, por, hora, todo, extra (evidencia propia del control) }]
//   onDecidir(control, estado, comentario) → opcional { ok, mensaje } o promesa · onTodos(pendientes, comentario, altasRevisadas) → igual
//   Escenas: filtro ('pend' | 'todos' | 'rev'), abiertos [key] (el primero queda elegido), todosAbierto, todosMarcado, todosCom.
// Etapa C2-19 · DEC-198: los controles los revisa solo el calificador. Prop visto { soloVer, confirmado { por, at } | null, nuevos [key], onVer(comentario) →
//   { ok, mensaje } o promesa, onContinuar, txt }: con soloVer (Control de calidad e inspector independiente) la lista queda en solo lectura con el estado
//   del calificador («Pendiente del calificador», «Conforme» o «Requiere acción» y su comentario), sin «Marcar todos» ni los atajos A y R, y con un solo
//   botón «Ya los vi · continuar al informe ›» (pie y fila bajo la evidencia) con comentario opcional; después, «Vistos el … por …» (y «Por ver» solo
//   para los controles nuevos). Sin soloVer (Administrador) la revisión sigue completa y «Ya los vi» queda como acción secundaria del pie.
//   vistoLinea: línea del calificador «Vistos por <persona> (<rol>) el <fecha>» en el encabezado de la lista.
// Etapa CT-1 · una sola lista a todo el ancho (maquetas aprobadas por David). Arriba, una barra única con título, avance, conteo por severidad, filtros
//   (Pendientes · Todos · Revisados) y las ÚNICAS acciones generales: «Marcar pendientes como conformes» (con confirmación) y «Continuar al informe ›»
//   (o el texto de continuarTxt; con visto.porVer registra «Ya los vi» y continúa). Debajo, la lista: el control activo abierto en su lugar (datos en líneas
//   cortas de etiqueta y valor a la izquierda, tomados del detalle; la foto ~430 × 240 con su línea de datos, − + Ajustar y pantalla completa a la derecha;
//   sin foto, «Sin foto (viene de la solicitud)»), los demás pendientes en una fila con punto de severidad, título, resumen, miniatura 150 × 84 (abre el visor)
//   y «Conforme» / «Requiere acción», y los revisados atenuados con estado, quién, cuándo y «Cambiar». «Conforme» (A) guarda y pasa solo al siguiente pendiente
//   (comentario opcional con «+ Agregar comentario»); «Requiere acción» (R) abre el comentario obligatorio en la misma tarjeta y Enter o «Guardar y siguiente»
//   guarda y avanza; ↑ ↓ (o J / K) cambian de control. Sin pendientes, «Controles revisados» y el foco va a «Continuar». La lista deja abajo el alto de la
//   barra fija del informe ([data-cp-barra-fija]) para que nunca quede tapada. Mismas props y mismas acciones (onDecidir, onTodos, visto.onVer, onContinuar).
// Etapa WS-3 · v7: decidir un control («Conforme» o «Requiere acción», también uno que ya tenía esa decisión, o uno abierto con «Cambiar») SIEMPRE lo cierra —queda
//   su fila verde o roja— y abre el siguiente pendiente; si no queda ninguno, todas las filas quedan cerradas y aparece «No quedan controles pendientes» con «Continuar al
//   informe ›» resaltado y con el foco (el paso «Controles» de la franja del modo completar queda con ✓ porque la decisión llega ya a quien llama).
// Etapa WS-2 · v6: «Conforme» (A) y «Requiere acción» con su comentario pasan al siguiente al instante: la decisión se ve de inmediato (estado local) y se
//   guarda en segundo plano con la misma onDecidir, después de pintar. Si no se guarda, el control vuelve a pendiente y muestra «No se guardó: reintentar»
//   (el detalle de la base en el título). Al resolver el último, aviso de éxito «No quedan controles pendientes» en la lista con «Continuar al informe ›»
//   (o el texto de continuar) destacado y con el foco.
//   El filtro «Pendientes» también muestra, atenuados, los controles que se resolvieron en esta sesión (para poder «Cambiar» sin cambiar de filtro).
// CT-3: cada fila lleva data-ctl-id (el id del control) para que «Ver el control» de SiriusControlesRevisados la encuentre.
(function () {
  'use strict';
  const W = window; if (W.SiriusControlesLista && W.SiriusControlesLista.__v >= 7) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); };
  const SEV = { alta: ['Alta', 'var(--color-danger, #b42318)', 'var(--alert-danger-bg, #fdecea)'], media: ['Media', '#d99a00', 'var(--alert-warning-bg, #fdf3dc)'], baja: ['Baja', '#8aa0b8', '#e8eef6'] };
  const EST = { Pendiente: ['#0B5CAD', '#e3effc'], Conforme: ['var(--color-success, #1f7a5c)', 'var(--alert-success-bg, #e7f4ee)'], 'Requiere acción': ['var(--color-danger, #b42318)', 'var(--alert-danger-bg, #fdecea)'] };
  const T = { strong: 'var(--text-strong)', body: 'var(--text-body)', muted: 'var(--text-muted)', borde: 'var(--border-subtle, #e2e8ef)', soft: 'var(--surface-subtle, #f6f8fb)', link: '#0B5CAD', dk: '#F1F4F8', sel: 'var(--color-brand, #00A6E6)', ok: 'var(--color-success, #1f7a5c)', mal: 'var(--color-danger, #b42318)', sombra: 'var(--shadow-sm, 0px 4px 8px rgba(1,30,65,.12))' };
  const sevDe = (s) => { const k = String(s || '').toLowerCase(); return SEV[k] ? k : 'baja'; };
  const estDe = (e) => e === 'Correcto' ? 'Conforme' : EST[e] ? e : 'Pendiente';
  const NINGUNO = '__ninguno__'; /* ningún control abierto: todas las filas cerradas */
  const esPend = (x) => estDe(x.estado || 'Pendiente') === 'Pendiente';
  const chip = (txt, fg, bg, extra) => h('span', Object.assign({ style: { display: 'inline-block', borderRadius: 999, padding: '2px 10px', fontSize: 12.5, fontWeight: 800, whiteSpace: 'nowrap', color: fg, background: bg } }, extra || {}), txt);
  const origChip = (x) => x && x.origen ? chip(x.origen, '#334e70', '#e8eef6', { 'data-ctl-origen': x.origen, title: x.origen === 'Del caso' ? 'Control del caso: no es de un solo vehículo' : 'Control del vehículo ' + x.origen }) : null; /* CO-4: «Del caso» o la placa del vehículo */
  const sevChip = (sv) => chip(SEV[sv][0], sv === 'media' ? '#7A4F0E' : sv === 'baja' ? '#334e70' : SEV[sv][1], SEV[sv][2], { title: 'Severidad ' + SEV[sv][0].toLowerCase() });
  const sr = (t) => h('span', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } }, t);
  const kbd = (k, osc) => h('kbd', { 'aria-hidden': 'true', style: { border: '1px solid ' + (osc ? 'rgba(255,255,255,.7)' : T.borde), borderRadius: 4, padding: '0 5px', fontSize: 11, lineHeight: '16px', background: osc ? 'rgba(255,255,255,.18)' : '#FFFFFF', color: osc ? '#FFFFFF' : T.muted, fontFamily: 'var(--font-brand)', fontWeight: 800 } }, k);
  const btn = (txt, onClick, prim, extra) => h('button', Object.assign({ type: 'button', onClick }, extra || {}, { style: Object.assign({ minHeight: 40, padding: '0 16px', borderRadius: 10, border: prim ? 'none' : '1.5px solid #0B5CAD', background: prim ? 'var(--color-brand, #00A6E6)' : '#FFFFFF', color: prim ? '#FFFFFF' : T.link, fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: 'pointer', lineHeight: 1.2 }, (extra || {}).style || {}) }), txt);
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const fmtDur = (s) => { s = Math.round(Number(s) || 0); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const fmtMB = (b) => b == null ? '—' : (Number(b) / 1048576).toFixed(1).replace('.', ',') + ' MB';
  // Fecha y hora legibles: AAAA-MM-DDTHH:MM → DD/MM/AAAA · HH:MM (lo demás queda como llegó).
  const fecha = (t) => { const s = String(t || ''), m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/); return m ? m[3] + '/' + m[2] + '/' + m[1] + (m[4] ? ' · ' + m[4] + ':' + m[5] : '') : s; };
  const hora = (t) => { const s = String(t || ''), m = s.match(/[T ](\d{2}):(\d{2})/); return m ? m[1] + ':' + m[2] : s; };
  // Imagen de la evidencia: la foto real (url) o la imagen de ejemplo del visor único; «Imagen de prueba» si llegó sin archivo por la conexión.
  function Imagen(p) { const f = p.foto || {}, SE = W.SiriusEvidencias;
    const img = f.url ? h('img', { src: f.url, alt: (f.alt || 'Foto del control'), style: { width: '100%', height: '100%', objectFit: 'contain', display: 'block', background: T.dk } })
      : SE && SE.imagen ? SE.imagen({ paso: f.paso || 'foto', pasoNombre: f.alt || '', prueba: f.prueba }, true, T.dk) : h('div', { style: { width: '100%', height: '100%', background: 'linear-gradient(135deg,#cbd8e6,#e9eff5)' } });
    return h('span', { style: { position: 'relative', display: 'block', width: '100%', height: '100%', overflow: 'hidden', background: T.dk } }, img,
      !f.url && f.prueba && !p.mini ? h('span', { style: { position: 'absolute', right: 6, bottom: 6, background: 'rgba(255,255,255,.88)', color: '#334e70', fontSize: 11, fontWeight: 800, borderRadius: 6, padding: '1px 6px' } }, 'Imagen de prueba') : null); }
  // Caracteres que difieren entre lo leído y la solicitud («O / 0»).
  function dudosos(a, b) { a = String(a || ''); b = String(b || ''); if (/\s/.test(a.trim()) || /\s/.test(b.trim())) return ''; /* IA-5d: solo códigos (placa, VIN, serie); en nombres no hay «carácter dudoso» */ const out = []; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i] && a[i] && b[i]) out.push(a[i] + ' / ' + b[i]); return out.slice(0, 3).join(' · '); }
  // Datos del control en líneas cortas de etiqueta y valor, tomados del detalle (las partes que arma quien llama); lo que no tiene etiqueta conocida va en «Detalle».
  const ORD = ['En la foto', 'En el informe', 'En la matrícula', 'En la solicitud', 'Solicitud', 'Carácter dudoso', 'Año en el informe', 'Año en la solicitud', 'Qué revisar', 'Validación', 'Ubicación', 'GPS', 'Motivo del inspector', 'Detalle', 'Fuente'];
  const CLAVE = { matricula: 'En la matrícula', 'matrícula': 'En la matrícula', revisar: 'Qué revisar', querevisar: 'Qué revisar', fuente: 'Fuente', origen: 'Fuente' };
  const FUERTE = { 'En la foto': 1, 'En el informe': 1, 'En la matrícula': 1, 'En la solicitud': 1 };
  function datosDe(c) { const partes = (c.detalle || []).filter(Boolean).map(String), F = {}, det = [], res = []; let fotoNom = '';
    const add = (k, v) => { if (v == null || v === '') return; if (F[k] == null) F[k] = String(v); }, sd = (v) => /^sin (dato|lectura)$/i.test(String(v).trim()) ? String(v).trim().replace(/^s/, 'S') : v;
    partes.forEach((t) => { let m;
      if ((m = t.match(/^Foto «(.+)»$/))) { fotoNom = m[1]; return; }
      if (t === 'Sin detalle') return;
      if ((m = t.match(/^(?:Leída|Leído) (.+?) · Solicitud (.+)$/))) { add('En la foto', sd(m[1])); add('Solicitud', sd(m[2])); res.push(t); return; }
      if ((m = t.match(/^Informe (.+?) · Solicitud (.+)$/))) { add('En el informe', sd(m[1])); add('Solicitud', sd(m[2])); res.push(t); return; }
      if ((m = t.match(/^Año del informe (.+?) · Solicitud (.+)$/))) { add('Año en el informe', sd(m[1])); add('Año en la solicitud', sd(m[2])); res.push(t); return; }
      if ((m = t.match(/^Validación: (.+)$/))) { add('Validación', m[1]); res.push(t); return; }
      if ((m = t.match(/^GPS (.+)$/))) { add('GPS', m[1]); return; }
      if (/^Sin ubicación/.test(t)) { add('GPS', t); res.push(t); return; }
      if (/^(Llegada a |A \d)/.test(t)) { add('Ubicación', t); res.push(t); return; }
      if ((m = t.match(/^motivo del inspector: (.+)$/i))) { add('Motivo del inspector', m[1]); res.push(t); return; }
      if ((m = t.match(/^([A-Za-zÁÉÍÓÚáéíóúñÑ_]{2,30}): (.+)$/))) { const k = CLAVE[m[1].toLowerCase()]; if (k) { add(k, m[2]); if (k !== 'Fuente' && k !== 'Qué revisar') res.push(m[2]); return; } det.push(m[2]); res.push(m[2]); return; }
      det.push(t); res.push(t); });
    if (det.length) F.Detalle = det.join(' · ');
    const cmp = c.comparacion; if (cmp) { if (F['En la foto'] == null && F['En el informe'] == null && cmp.leido) F['En la foto'] = cmp.leido; if (F.Solicitud == null && F['En la solicitud'] == null) F['En la solicitud'] = cmp.solicitud || 'Sin dato'; const du = dudosos(cmp.leido, cmp.solicitud); if (du) F['Carácter dudoso'] = du; }
    if (!Object.keys(F).length && c.declarado) F.Detalle = c.declarado;
    return { F, resumen: res.concat(fotoNom ? [fotoNom] : []).join(' · ') || c.declarado || 'Sin detalle', fotoNom }; }

  function SiriusControlesLista(p) {
    // WS-2: decisiones ya tomadas que se están guardando (o que la base aún no devuelve): se ven al instante; se borran cuando llegan en las props.
    const sO = R().useState({}), opt = sO[0], setOpt = sO[1], L0 = p.controles || [];
    const L = R().useMemo(() => L0.map((x) => opt[x.key] ? Object.assign({}, x, opt[x.key]) : x), [L0, opt]);
    R().useEffect(() => { const ya = Object.keys(opt).filter((k) => { const y = L0.find((z) => z.key === k); return !y || estDe(y.estado || 'Pendiente') === estDe(opt[k].estado); }); if (ya.length) setOpt((o) => { const n = Object.assign({}, o); ya.forEach((k) => { delete n[k]; }); return n; }); }, [L0]);
    const V = p.visto || null, soloVer = !!(V && V.soloVer), ro = !p.puede || soloVer, pref = 'ctl-' + String(p.caso || 'x').replace(/[^\w-]/g, ''), SE = W.SiriusEvidencias;
    const pend = L.filter(esPend), altasP = pend.filter((c) => sevDe(c.sev) === 'alta'), n = (sv) => L.filter((c) => sevDe(c.sev) === sv).length, rev = L.length - pend.length;
    const s0 = R().useState(p.filtro || (ro ? 'todos' : 'pend')), fil = s0[0], setFil = s0[1];
    const s1 = R().useState(() => ((p.abiertos || [])[0]) || ((L.find(esPend) || L[0] || {}).key)), selK = s1[0], setSelK = s1[1];
    const s2 = R().useState({}), loc = s2[0], setLoc = s2[1];
    const s3 = R().useState(p.todosAbierto ? { com: p.todosCom || '', chk: !!p.todosMarcado, tried: false, msg: '' } : null), md = s3[0], setMd = s3[1];
    const s4 = R().useState(''), aviso = s4[0], setAviso = s4[1], s5 = R().useState(1), Z = s5[0], setZ = s5[1];
    const s7 = R().useState({}), ses = s7[0], setSes = s7[1]; /* controles resueltos en esta sesión: siguen a la vista (atenuados) en «Pendientes» */
    const raiz = R().useRef(null), pendAnt = R().useRef(pend.length);
    // C2-19: «Ya los vi» (comentario opcional y mensaje de la conexión).
    const s6 = R().useState({ com: '', msg: '', ok: true }), vv = s6[0], setVv = s6[1];
    const nuevosV = V && V.confirmado ? (V.nuevos || []) : [], porVer = !!V && L.length > 0 && (!V.confirmado || nuevosV.length > 0);
    const verAccion = () => { if (!V || !V.onVer) return; setVv((x) => Object.assign({}, x, { msg: 'Guardando…', ok: true })); Promise.resolve(V.onVer(String(vv.com || '').trim())).then((x) => { x = x || {}; setVv((y) => Object.assign({}, y, x.ok === false ? { msg: (x.mensaje || 'No se pudo registrar.') + ' No se registró que los viste.', ok: false } : { msg: '', ok: true, com: '' })); }); };
    const vistoTxt = V && V.confirmado ? 'Vistos el ' + String(V.confirmado.at || '—').replace(/ /g, ' ') + ' por ' + (V.confirmado.por || '—') : '';
    // La barra fija del informe: la lista deja abajo su alto para no quedar tapada (se mide al abrir, al cambiar de control y al cambiar el tamaño de la ventana).
    const sB = R().useState(0), barH = sB[0], setBarH = sB[1];
    R().useEffect(() => { const calc = () => { const bar = document.querySelector('[data-cp-barra-fija]'), bh = bar && bar.getClientRects().length ? bar.offsetHeight : 0; setBarH((x) => x === bh ? x : bh); };
      calc(); const t1 = setTimeout(calc, 300), t2 = setTimeout(calc, 1200); window.addEventListener('resize', calc); return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', calc); }; }, [selK]);
    const fin = !ro && L.length > 0 && pend.length === 0, finCont = !ro && !!p.onContinuar && L.length > 0 && pend.length === 0, parcial = !ro && !!p.onContinuar && !!p.continuarSinAltas && pend.length > 0 && altasP.length === 0;
    const set = (k, o) => setLoc((c) => Object.assign({}, c, { [k]: Object.assign({}, c[k] || {}, o) }));
    const ver = L.filter((c) => fil === 'todos' || (fil === 'pend' ? esPend(c) || !!ses[c.key] : !esPend(c)));
    const c = selK === NINGUNO ? null : (ver.find((x) => x.key === selK) || ver.find(esPend) || ver[0] || null), idx = c ? L.indexOf(c) : -1;
    const foco = (id, sel) => setTimeout(() => { const el = document.getElementById(id); if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } if (sel !== false && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); } }, 40);
    const elegir = (k, fx) => { setSelK(k); setZ(1); foco(fx || pref + '-act-' + k); };
    const mover = (d) => { if (!ver.length) return; if (!c) { elegir(ver[d > 0 ? 0 : ver.length - 1].key); return; } const i = Math.max(0, ver.indexOf(c)), nx = ver[Math.min(ver.length - 1, Math.max(0, i + d))]; if (nx && nx !== c) elegir(nx.key); };
    const sigDe = (x) => { const i = L.indexOf(x), Lr = L.slice(i + 1).concat(L.slice(0, Math.max(0, i))); return Lr.find((y) => esPend(y) && y !== x) || null; };
    // Guarda la decisión con la misma acción de siempre (onDecidir). «Requiere acción» sin comentario abre el comentario obligatorio en la tarjeta.
    const decidir = (x, est) => { if (!x || ro) return false; const lc = loc[x.key] || {}, com = String(lc.com != null ? lc.com : (x.comentario || '')).trim();
      if (est === 'Requiere acción' && !com) { const ya = lc.modo === 'ra'; set(x.key, { modo: 'ra', tried: ya, msg: '' }); if (!c || c.key !== x.key) setSelK(x.key); foco(pref + '-com-' + x.key, false); return false; }
      guardar(x, est, com); if (!pend.some((y) => y.key !== x.key)) setSelK(NINGUNO); /* WS-3: sin más pendientes, todas las filas cerradas */ return true; };
    // WS-2: la decisión se ve al instante y se guarda en segundo plano (después de pintar); si falla, vuelve a pendiente con «No se guardó: reintentar».
    const guardar = (x, est, com) => { const k = x.key, orig = L0.find((y) => y.key === k) || x;
      setOpt((o) => Object.assign({}, o, { [k]: { estado: est, comentario: com } })); set(k, { tried: false, msg: '', ok: true, modo: null, reint: null, det: '' }); setSes((s) => Object.assign({}, s, { [k]: true }));
      const fallo = (y) => { setOpt((o) => { const n = Object.assign({}, o); delete n[k]; return n; }); set(k, { msg: 'No se guardó', ok: false, reint: { est, com }, det: (y && y.mensaje) || '' }); setSelK(k); /* WS-3: vuelve a pendiente y se reabre para ver el error */ const ae = document.activeElement; if (!ae || ae === document.body || !ae.isConnected) foco(pref + '-reint-' + k, false); };
      const run = () => { let r = null; try { r = p.onDecidir ? p.onDecidir(orig, est, com) : null; } catch (er) { fallo({ mensaje: String((er && er.message) || '') }); return; }
        Promise.resolve(r).then((y) => { y = y || {}; if (y.ok === false) fallo(y); }, (er) => fallo({ mensaje: String((er && er.message) || '') })); };
      try { W.requestAnimationFrame(() => setTimeout(run, 0)); } catch (er) { setTimeout(run, 0); } };
    // Mensaje del control: «No se guardó: reintentar» (vuelve a guardar la misma decisión) o el estado de guardado.
    const msgEl = (x, lc, fs) => lc.reint ? h('span', { role: 'alert', 'data-ctl-error': x.key, title: lc.det || undefined, style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: fs, fontWeight: 700, color: T.mal } }, 'No se guardó:',
        h('button', { type: 'button', id: pref + '-reint-' + x.key, 'data-ctl-reintentar': x.key, onClick: (e) => { e.stopPropagation(); guardar(x, lc.reint.est, lc.reint.com); const nx = sigDe(x); if (nx) elegir(nx.key); else { setSelK(NINGUNO); foco(pref + '-cont-fin', false); } /* WS-3: la misma regla: se cierra y abre el siguiente */ }, style: { padding: 0, border: 'none', background: 'transparent', color: T.mal, fontFamily: 'var(--font-brand)', fontSize: fs, fontWeight: 800, textDecoration: 'underline', cursor: 'pointer' } }, 'reintentar'))
      : lc.msg ? h('span', { role: lc.ok === false ? 'alert' : 'status', style: { fontSize: fs, fontWeight: 700, color: lc.ok === false ? T.mal : T.muted } }, lc.msg) : null;
    // Decide el control activo y pasa solo al siguiente pendiente; sin más pendientes, «Controles revisados» y el foco a «Continuar».
    // WS-3: siempre cierra el decidido y abre el siguiente pendiente (o ninguno: el aviso final con «Continuar» y el foco).
    const decidirSig = (x, est) => { if (!decidir(x, est)) return; const nx = sigDe(x); if (nx) elegir(nx.key); else { setSelK(NINGUNO); foco(pref + '-cont-fin', false); } };
    R().useEffect(() => { if (pendAnt.current > 0 && pend.length === 0 && !ro && L.length) foco(document.getElementById(pref + '-cont-fin') ? pref + '-cont-fin' : pref + '-cont'); pendAnt.current = pend.length; }, [pend.length]);
    // Atajos: ↑ ↓ (o K / J) cambian de control, A Conforme y R Requiere acción. No actúan mientras se escribe, con un diálogo abierto ni si la lista no está a la vista.
    R().useEffect(() => { const f = (e) => { if (e.ctrlKey || e.metaKey || e.altKey || !raiz.current || !raiz.current.offsetParent) return; const t = e.target, tag = (t && t.tagName) || ''; if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (t && t.isContentEditable)) return;
        if ([...document.querySelectorAll('[role=dialog][aria-modal=true],[role=alertdialog]')].some((d) => d.getClientRects().length && getComputedStyle(d).visibility !== 'hidden')) return;
        const k = String(e.key || '').toLowerCase(); if (k === 'arrowdown' || k === 'j') { e.preventDefault(); mover(1); } else if (k === 'arrowup' || k === 'k') { e.preventDefault(); mover(-1); }
        else if (!ro && k === 'a' && c) { e.preventDefault(); decidirSig(c, 'Conforme'); } else if (!ro && k === 'r' && c) { e.preventDefault(); decidirSig(c, 'Requiere acción'); } };
      document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f); });
    const confirmar = () => { const com = String(md.com || '').trim(); if (!com || (altasP.length && !md.chk)) { setMd(Object.assign({}, md, { tried: true })); return; }
      const r = p.onTodos ? p.onTodos(pend, com, altasP.length > 0 && !!md.chk) : null; setMd(Object.assign({}, md, { msg: 'Guardando…' }));
      Promise.resolve(r).then((x) => { x = x || {}; if (x.ok === false) { setMd(Object.assign({}, md, { msg: (x.mensaje || 'No se pudo guardar.') + ' No se cambió ningún control.' })); return; } const ks = {}; pend.forEach((y) => { ks[y.key] = true; }); setSes((s) => Object.assign({}, s, ks)); setMd(null); setAviso(pl(pend.length, 'control marcado', 'controles marcados') + ' como «Conforme»: queda en el Historial.'); }); };
    const M = W.SiriusModal, modal = md && M ? h(M, { key: 'md', open: true, onClose: () => setMd(null), size: 'sm', align: 'left', title: 'Marcar pendientes como conformes', description: 'Se marcarán ' + pl(pend.length, 'control pendiente', 'controles pendientes') + ' como «Conforme», con el mismo comentario. Los que ya tienen decisión no cambian. Queda en el Historial con tu nombre.',
      footer: h(R().Fragment, null, btn('Cancelar', () => setMd(null), false, { key: 'c' }), btn('Marcar como conformes', confirmar, true, { key: 'o', 'data-ctl-todos-si': '1' })) },
      h('div', { 'data-ctl-todos': p.caso, style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h('ul', { style: { margin: 0, paddingLeft: 18, fontSize: 14, color: T.body } }, ['alta', 'media', 'baja'].map((sv) => { const k = pend.filter((x) => sevDe(x.sev) === sv).length; return k ? h('li', { key: sv }, k + ' de severidad ' + SEV[sv][0].toLowerCase()) : null; })),
        h('label', { htmlFor: pref + '-todos-com', style: { fontSize: 13, fontWeight: 800, color: T.strong } }, 'Comentario común (obligatorio)'),
        h('textarea', { id: pref + '-todos-com', rows: 3, value: md.com, 'aria-invalid': md.tried && !String(md.com).trim() ? 'true' : 'false', placeholder: 'Ej.: revisé las fotos y la información; sin novedades', onChange: (e) => setMd(Object.assign({}, md, { com: e.target.value })), style: { width: '100%', border: '1.5px solid ' + (md.tried && !String(md.com).trim() ? 'var(--color-danger)' : T.borde), borderRadius: 9, padding: 8, fontFamily: 'var(--font-brand)', fontSize: 14, resize: 'vertical' } }),
        md.tried && !String(md.com).trim() ? h('span', { role: 'alert', style: { fontSize: 13, color: 'var(--color-danger)' } }, 'Escribe el comentario común.') : null,
        altasP.length ? h('label', { htmlFor: pref + '-todos-chk', style: { display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 14, fontWeight: 700, color: T.strong } }, h('input', { id: pref + '-todos-chk', type: 'checkbox', checked: !!md.chk, onChange: (e) => setMd(Object.assign({}, md, { chk: e.target.checked })), style: { width: 18, height: 18, marginTop: 2 } }), h('span', null, 'Revisé los controles de severidad alta uno por uno (' + altasP.length + ').')) : null,
        altasP.length && md.tried && !md.chk ? h('span', { role: 'alert', style: { fontSize: 13, color: 'var(--color-danger)' } }, 'Confirma que revisaste los controles de severidad alta.') : null,
        md.msg ? h('span', { role: 'status', style: { fontSize: 13, fontWeight: 700, color: T.muted } }, md.msg) : null)) : null;

    // ---------- Barra superior única: título, avance, severidad, filtros y las dos acciones generales ----------
    const contTxt = p.continuarTxt || (p.modo === 'informe' ? 'Continuar al informe ›' : 'Continuar a la calificación ›');
    let cont = null, contFn = null, contFinTxt = contTxt;
    const completo = !!p.completo, irOtro = completo && p.irOtro && p.irOtro.fn ? p.irOtro : null; /* CO-3: informe del vehículo completo, enviado o en solo lectura → sin «Continuar al informe ›»; franja «Informe completo» y, si hay otro vehículo por completar, «Ir a <placa> ›» */
    if (completo) { contFn = irOtro ? irOtro.fn : null; contFinTxt = irOtro ? irOtro.txt : ''; }
    else if (V && porVer && V.onVer) { contFn = verAccion; contFinTxt = p.continuarTxt || 'Continuar al informe ›'; }
    else if (V && !porVer && V.onContinuar) { contFn = V.onContinuar; contFinTxt = p.continuarTxt || 'Continuar al informe ›'; }
    else if (p.onContinuar && !ro) contFn = () => p.onContinuar();
    if (completo) cont = null;
    else if (V && porVer && V.onVer) cont = btn(p.continuarTxt || 'Continuar al informe ›', verAccion, true, { id: pref + '-cont', 'data-ctl-continuar': '1', 'data-ctl-ver': '1', title: 'Registra que viste los controles del caso y pasa al paso Informe' });
    else if (V && !porVer && V.onContinuar) cont = btn(p.continuarTxt || 'Continuar al informe ›', V.onContinuar, true, { id: pref + '-cont', 'data-ctl-continuar': '1' });
    else if (p.onContinuar && !ro) { const okC = finCont || parcial || p.modo === 'informe', why = altasP.length ? 'Revisa primero ' + pl(altasP.length, 'el control de severidad alta', 'los ' + altasP.length + ' controles de severidad alta') : 'Quedan ' + pl(pend.length, 'control pendiente', 'controles pendientes');
      cont = btn(contTxt, () => { if (okC) p.onContinuar(); }, true, Object.assign({ id: pref + '-cont', 'data-ctl-continuar': '1', title: okC ? (p.continuarTitulo || (p.modo === 'informe' ? 'Va al paso «Informe»' : 'Va a «2 · Calificación del riesgo»')) : why }, okC ? {} : { 'aria-disabled': 'true', style: { background: '#e9eef4', color: T.muted, cursor: 'not-allowed' } })); }
    const todosBtn = ro ? null : btn('Marcar pendientes como conformes', () => { if (!pend.length) return; setAviso(''); setMd({ com: '', chk: false, tried: false, msg: '' }); }, false, Object.assign({ 'data-ctl-todos-btn': '1', title: 'Pide un comentario común y confirma' }, pend.length ? { style: { maxWidth: 200, textAlign: 'left' } } : { 'aria-disabled': 'true', title: 'No hay controles pendientes', style: { maxWidth: 200, textAlign: 'left', borderColor: T.borde, color: T.muted, cursor: 'not-allowed' } }));
    const barra = h('div', { 'data-ctl-barra': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 14px', padding: '12px 18px', border: '1px solid ' + T.borde, borderRadius: 14, background: '#FFFFFF', boxShadow: '0 1px 2px rgba(1,30,65,.05)' } },
      h('h3', { id: pref + '-t', title: p.nota || undefined, style: { margin: 0, fontSize: 16, fontWeight: 800, color: T.strong, flex: '0 0 auto', maxWidth: 120, lineHeight: 1.25 } }, p.titulo || 'Controles del caso'),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, flex: '0 1 auto', minWidth: 0 } },
        h('div', { role: 'progressbar', 'aria-label': 'Controles revisados', 'aria-valuemin': 0, 'aria-valuemax': L.length, 'aria-valuenow': rev, style: { flex: 'none', width: 120, height: 7, borderRadius: 4, background: '#e3e9f0', overflow: 'hidden' } }, h('i', { style: { display: 'block', height: '100%', width: (L.length ? Math.round(100 * rev / L.length) : 0) + '%', background: 'var(--color-success, #1f7a5c)' } })),
        h('span', { 'data-ctl-pend': pend.length, style: { fontSize: 14, color: T.muted, maxWidth: 96, lineHeight: 1.3 } }, rev + ' de ' + L.length + (soloVer ? ' revisados por el calificador' : ' revisados'))),
      h('span', { style: { display: 'flex', gap: 6 } }, ['alta', 'media', 'baja'].filter((sv) => n(sv) > 0).map((sv) => chip(SEV[sv][0] + ' ' + n(sv), sv === 'media' ? '#7A4F0E' : sv === 'baja' ? '#334e70' : SEV[sv][1], SEV[sv][2], { key: sv, 'data-ctl-n': sv }))),
      h('div', { role: 'group', 'aria-label': 'Filtrar controles', style: { display: 'flex', border: '1px solid ' + T.borde, borderRadius: 10, overflow: 'hidden', background: '#FFFFFF' } }, [['pend', 'Pendientes'], ['todos', 'Todos'], ['rev', 'Revisados']].map(([k, t]) => h('button', { key: k, type: 'button', 'data-ctl-filtro': k, 'aria-pressed': fil === k ? 'true' : 'false', onClick: () => setFil(k), style: { minHeight: 38, border: 'none', borderLeft: k === 'pend' ? 'none' : '1px solid ' + T.borde, background: fil === k ? '#e3effc' : '#FFFFFF', color: fil === k ? T.link : T.strong, padding: '0 13px', fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 700, cursor: 'pointer' } }, t))),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'flex-end', alignItems: 'stretch', marginLeft: 'auto' } }, todosBtn, cont, p.acciones || null));
    const notas = [p.vistoLinea ? h('span', { key: 'vl', 'data-ctl-visto-linea': '1', style: { fontWeight: 700, color: T.body } }, p.vistoLinea) : null,
      V && nuevosV.length ? h('span', { key: 'nv', 'data-ctl-nuevos': nuevosV.length, style: { fontWeight: 700, color: '#7A4F0E' } }, pl(nuevosV.length, 'control nuevo por ver', 'controles nuevos por ver')) : null,
      altasP.length ? h('span', { key: 'bq', 'data-ctl-bloqueo': altasP.length, style: { fontWeight: 700, color: SEV.alta[1] } }, p.modo !== 'informe' ? 'Calificar está bloqueado: ' + pl(altasP.length, 'control de severidad alta sin revisar', 'controles de severidad alta sin revisar') + '.' : pl(altasP.length, 'control de severidad alta sin revisar', 'controles de severidad alta sin revisar') + ': la calificación quedará bloqueada mientras sigan pendientes.') : null,
      V && !porVer && vistoTxt ? h('span', { key: 'vt', 'data-ctl-vistos': '1', style: { fontWeight: 700, color: T.ok } }, '✓ ' + vistoTxt) : null,
      soloVer && p.nota ? h('span', { key: 'nt' }, p.nota) : null,
      p.notaCalif ? h('span', { key: 'nc', 'data-ctl-calif-nota': '1' }, p.notaCalif) : null,
      V && vv.msg && vv.ok === false ? h('span', { key: 'vm', role: 'alert', 'data-ctl-ver-msg': '1', style: { fontWeight: 700, color: T.mal } }, vv.msg) : null,
      aviso ? h('span', { key: 'av', role: 'status', style: { fontWeight: 700, color: T.ok } }, aviso) : null].filter(Boolean);
    // WS-2: aviso de éxito al resolver el último control, con «Continuar» destacado (y con el foco).
    const listo = completo && L.length ? h('div', { role: 'status', 'data-ctl-listos': '1', 'data-ctl-inf-completo': '1', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 14px', padding: '14px 20px', border: '1px solid #9fd4bd', borderRadius: 14, background: 'var(--alert-success-bg, #e7f4ee)', color: T.ok } },
      h('span', { 'aria-hidden': 'true', style: { display: 'grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', background: T.ok, color: '#FFFFFF', fontSize: 16, fontWeight: 800, flex: 'none' } }, '✓'),
      h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, flex: '1 1 260px', minWidth: 0 } }, h('strong', { 'data-ctl-listos-tit': '', style: { fontSize: 16, fontWeight: 800, color: T.ok } }, 'Informe completo'),
        h('span', { style: { fontWeight: 600, color: T.body, fontSize: 14 } }, irOtro ? 'El informe de este vehículo ya está completo. Queda otro vehículo del caso por completar.' : 'El informe de este vehículo ya está completo.')),
      irOtro ? btn(irOtro.txt, irOtro.fn, true, { id: pref + '-ir-otro', 'data-ctl-ir-otro': '1', style: { minHeight: 44, padding: '0 22px', fontSize: 15, boxShadow: '0 0 0 3px rgba(0,166,230,.28)' } }) : null)
      : fin ? h('div', { role: 'status', 'data-ctl-listos': '1', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 14px', padding: '14px 20px', border: '1px solid #9fd4bd', borderRadius: 14, background: 'var(--alert-success-bg, #e7f4ee)', color: T.ok } },
      h('span', { 'aria-hidden': 'true', style: { display: 'grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', background: T.ok, color: '#FFFFFF', fontSize: 16, fontWeight: 800, flex: 'none' } }, '✓'),
      h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, flex: '1 1 260px', minWidth: 0 } }, h('strong', { 'data-ctl-listos-tit': '', style: { fontSize: 16, fontWeight: 800, color: T.ok } }, 'No quedan controles pendientes'),
        h('span', { style: { fontWeight: 600, color: T.body, fontSize: 14 } }, contFn ? 'Todos los controles tienen decisión. Sigue con «' + String(contFinTxt).replace(/ ›$/, '') + '».' : 'Todos los controles tienen decisión.')),
      contFn ? btn(contFinTxt, contFn, true, { id: pref + '-cont-fin', 'data-ctl-continuar-fin': '1', style: { minHeight: 44, padding: '0 22px', fontSize: 15, boxShadow: '0 0 0 3px rgba(0,166,230,.28)' } }) : null) : null;

    // ---------- Piezas de cada control ----------
    const evDe = (x) => { const f = x.foto; return f && f.evId && SE && SE.lista ? (SE.lista(p.caso) || []).find((e) => e.id === f.evId) || null : null; };
    const visor = (x) => { const f = x.foto; if (SE && f && f.evId) SE.abrir(p.caso, f.evId); };
    const punto = (sv) => h('span', { style: { display: 'grid', placeItems: 'center', flex: 'none' } }, h('span', { 'aria-hidden': 'true', style: { width: 11, height: 11, borderRadius: '50%', background: SEV[sv][1] } }), sr('Severidad ' + SEV[sv][0].toLowerCase()));
    const sinFoto = (chico) => h('span', { 'data-ctl-ev': 'nada', style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', borderRadius: chico ? 10 : 12, background: T.soft, color: '#9aa7b6', fontSize: chico ? 12.5 : 14, textAlign: 'center', lineHeight: 1.35 } }, 'Sin foto', h('span', null, chico ? '(de la solicitud)' : '(viene de la solicitud)'));
    const mini = (x, D) => { const f = x.foto; if (!f) return h('div', { style: { width: 150, height: 84, flex: 'none' } }, sinFoto(true));
      const et = f.video ? '▶ Video 360°' : (f.alt || D.fotoNom || '').split(/[ (/]/)[0];
      return h('button', { type: 'button', 'data-ctl-mini': x.key, 'aria-label': (f.video ? 'Ver el video de ' : 'Ver la foto de ') + (x.tipo || 'control') + ' en el visor', disabled: !f.evId, title: f.evId ? 'Abre el visor a pantalla completa' : 'No está entre las evidencias del caso', onClick: (e) => { e.stopPropagation(); visor(x); },
        style: { position: 'relative', width: 150, height: 84, flex: 'none', padding: 0, border: '1px solid ' + T.borde, borderRadius: 10, overflow: 'hidden', background: T.dk, cursor: f.evId ? 'zoom-in' : 'default' } },
        f.video ? h('span', { style: { display: 'grid', placeItems: 'center', width: '100%', height: '100%', fontSize: 26, color: '#334e70' } }, '▶') : h(Imagen, { foto: f, mini: true }),
        et ? h('span', { style: { position: 'absolute', right: 6, bottom: 6, background: 'rgba(14,27,44,.78)', color: '#FFFFFF', fontSize: 11.5, fontWeight: 700, borderRadius: 6, padding: '1px 7px' } }, et) : null); };
    const decBtn = (x, est, compacto, modoRa) => { const conf = est === 'Conforme', cur = estDe(x.estado || 'Pendiente'), sel = cur === est;
      const st = conf ? (compacto ? { background: '#FFFFFF', color: T.ok, border: '1.5px solid ' + T.ok } : { background: modoRa ? '#8fcfaa' : T.ok, color: '#FFFFFF', border: '1.5px solid ' + (modoRa ? '#8fcfaa' : T.ok) })
        : (modoRa || sel ? { background: SEV.alta[2], color: T.mal, border: '1.5px solid ' + T.mal } : { background: '#FFFFFF', color: T.mal, border: '1.5px solid ' + T.mal });
      return h('button', { type: 'button', 'data-ctl-decidir': conf ? 'c' : 'a', 'aria-pressed': sel ? 'true' : 'false', 'aria-keyshortcuts': compacto ? undefined : (conf ? 'A' : 'R'), title: conf ? 'Guarda «Conforme»' + (compacto ? '' : ' y pasa al siguiente') : 'Pide el comentario de qué hay que hacer',
        onClick: (e) => { e.stopPropagation(); if (compacto) { if (conf) decidir(x, 'Conforme'); else decidir(x, 'Requiere acción'); } else decidirSig(x, est); },
        style: Object.assign({ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: compacto ? 44 : 44, padding: compacto ? '4px 14px' : '0 16px', borderRadius: 10, fontFamily: 'var(--font-brand)', fontSize: 15, fontWeight: 800, cursor: 'pointer', textAlign: 'left', lineHeight: 1.2 }, st) },
        conf ? '✓ Conforme' : '! Requiere acción', compacto ? null : kbd(conf ? 'A' : 'R', conf && !modoRa)); };

    // Fila de un pendiente que no es el activo: un clic la abre; sus dos botones resuelven sin abrirla («Requiere acción» la abre para el comentario).
    const filaPend = (x) => { const sv = sevDe(x.sev), D = datosDe(x), lc = loc[x.key] || {};
      return h('li', { key: x.key, 'data-ctl-fila': x.key, 'data-ctl-id': (x.ctl && x.ctl.id) || x.key /* CT-3: para enlazar desde lo revisado por la IA */, onClick: () => elegir(x.key), style: { listStyle: 'none', display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto auto', gap: 16, alignItems: 'center', padding: '14px 20px', border: '1px solid ' + T.borde, borderRadius: 14, background: '#FFFFFF', cursor: 'pointer' } },
        punto(sv),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
          h('span', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, h('button', { type: 'button', id: pref + '-act-' + x.key, 'aria-label': 'Abrir ' + (x.tipo || 'control'), onClick: (e) => { e.stopPropagation(); elegir(x.key); }, style: { border: 'none', background: 'transparent', padding: 0, fontFamily: 'var(--font-brand)', fontSize: 16, fontWeight: 800, color: T.strong, cursor: 'pointer', textAlign: 'left' } }, x.tipo || 'Control'), sevChip(sv), origChip(x), nuevosV.indexOf(x.key) >= 0 ? chip('Por ver', '#334e70', '#e8eef6', { 'data-ctl-porver': '1' }) : null, ro ? chip(soloVer ? 'Pendiente del calificador' : 'Pendiente', EST.Pendiente[0], EST.Pendiente[1], { 'data-ctl-estado': 'Pendiente' }) : null),
          h('span', { style: { fontSize: 14, color: T.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, D.resumen),
          msgEl(x, lc, 12.5)),
        mini(x, D),
        ro ? h('span', null) : h('span', { style: { display: 'flex', gap: 10 } }, decBtn(x, 'Conforme', true), decBtn(x, 'Requiere acción', true))); };
    // Fila de un revisado: atenuada, con su estado, quién y cuándo, y «Cambiar».
    const filaRev = (x) => { const sv = sevDe(x.sev), D = datosDe(x), est = estDe(x.estado), lc = loc[x.key] || {}, ok = est === 'Conforme';
      const quien = [D.resumen, est, x.por || '', x.hora ? hora(x.hora) : '', x.todo ? 'revisado en conjunto' : ''].filter(Boolean).join(' · ');
      return h('li', { key: x.key, 'data-ctl-fila': x.key, 'data-ctl-id': (x.ctl && x.ctl.id) || x.key /* CT-3: para enlazar desde lo revisado por la IA */, 'data-ctl-rev': est, style: { listStyle: 'none', display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto auto', gap: 16, alignItems: 'center', padding: '14px 20px', border: '1px solid ' + T.borde, borderRadius: 14, background: '#fbfcfe' } },
        h('span', { 'aria-hidden': 'true', style: { color: ok ? T.ok : T.mal, fontWeight: 900, fontSize: 16, opacity: .75 } }, ok ? '✓' : '!'),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, opacity: .72 } },
          h('span', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, h('b', { style: { fontSize: 16, color: T.strong } }, x.tipo || 'Control'), origChip(x), chip(est, EST[est][0], EST[est][1], { 'data-ctl-estado': est }), sr('Severidad ' + SEV[sv][0].toLowerCase())),
          h('span', { style: { fontSize: 14, color: T.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, quien),
          x.comentario ? h('span', { style: { fontSize: 13, color: T.body, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, '«' + x.comentario + '»') : null,
          msgEl(x, lc, 12.5)),
        h('span', { style: { opacity: .6 } }, mini(x, D)),
        ro ? h('span', null) : btn('Cambiar', (e) => { e.stopPropagation(); elegir(x.key); }, false, { id: pref + '-act-' + x.key, 'data-ctl-cambiar': x.key, style: { minHeight: 44, borderColor: '#cfe2f7', opacity: .8 } })); };

    // El control activo, abierto en su lugar: datos a la izquierda, foto a la derecha y la decisión debajo de los datos.
    const activo = (x) => { const sv = sevDe(x.sev), est = estDe(x.estado || 'Pendiente'), lc = loc[x.key] || {}, f = x.foto, ev = evDe(x), D = datosDe(x), F = Object.assign({}, D.F);
      const gps = (ev && ev.gps) || null, mapa = gps ? 'https://www.google.com/maps/search/?api=1&query=' + gps.lat + ',' + gps.lng : '';
      if (gps) { delete F.GPS; if (F.Fuente == null) F.Fuente = (ev && ev.canal) || 'Evidencia del caso'; }
      if (!f && D.fotoNom) F.Foto = D.fotoNom;
      const filas = ORD.concat(['Foto']).filter((k) => F[k] != null);
      const datos = h('dl', { 'data-ctl-datos': '', style: { display: 'grid', gridTemplateColumns: 'max-content minmax(0,1fr)', gap: '6px 32px', margin: 0, fontSize: 15, lineHeight: 1.4 } },
        filas.map((k) => h(R().Fragment, { key: k }, h('dt', { style: { color: T.muted } }, k),
          h('dd', { 'data-ctl-dato': k, style: { margin: 0, color: T.strong, fontWeight: FUERTE[k] ? 800 : 400, letterSpacing: FUERTE[k] ? .3 : 0, overflowWrap: 'anywhere' } }, F[k], k === 'Fuente' && gps ? h(R().Fragment, null, ' · ', h('a', { href: mapa, target: '_blank', rel: 'noopener', onClick: (e) => e.stopPropagation(), style: { color: T.link, textDecoration: 'underline' } }, 'Ver en el mapa')) : null))));
      const modoRa = lc.modo === 'ra', modoCom = lc.modo === 'com', com = lc.com != null ? lc.com : (x.comentario || ''), sinCom = lc.tried && !String(com).trim();
      const inputCom = (oblig) => h('input', { id: pref + '-com-' + x.key, 'data-ctl-com': oblig ? 'ra' : 'opcional', value: com, 'aria-invalid': sinCom ? 'true' : 'false', 'aria-label': oblig ? 'Qué hay que hacer (obligatorio)' : 'Comentario (opcional)', placeholder: oblig ? 'Qué hay que hacer (obligatorio)…' : 'Comentario (opcional)…',
        onChange: (e) => set(x.key, { com: e.target.value, tried: false }), onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); decidirSig(x, oblig ? 'Requiere acción' : 'Conforme'); } else if (e.key === 'Escape') { e.preventDefault(); set(x.key, { modo: null, tried: false }); foco(pref + '-act-' + x.key, false); } },
        style: { flex: '1 1 240px', minWidth: 0, minHeight: 48, border: '1.5px solid ' + (sinCom ? T.mal : T.borde), borderRadius: 10, padding: '0 16px', fontFamily: 'var(--font-brand)', fontSize: 15, color: T.strong } });
      let dec;
      if (soloVer) dec = h('div', { 'data-ctl-dec': 'ver', style: { display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 14, color: T.body } }, est !== 'Pendiente' && x.por ? h('span', { style: { color: T.muted } }, x.por + (x.hora ? ' · ' + hora(x.hora) : '')) : null, x.comentario ? h('span', null, '«' + x.comentario + '»') : null,
          porVer ? h('input', { id: pref + '-ver-com', value: vv.com, 'aria-label': 'Comentario al confirmar que los viste (opcional)', placeholder: 'Comentario al continuar (opcional)', onChange: (e) => { const v = e.target.value; setVv((y) => Object.assign({}, y, { com: v })); }, style: { flex: '1 1 220px', minHeight: 40, border: '1.5px solid ' + T.borde, borderRadius: 10, padding: '0 12px', fontFamily: 'var(--font-brand)', fontSize: 14 } }) : null);
      else if (ro) dec = h('div', { 'data-ctl-dec': 'ro', style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', fontSize: 14, color: T.body } }, chip(est, EST[est][0], EST[est][1]), est === 'Pendiente' ? 'Todavía sin revisar.' : h('span', null, (x.por || '') + (x.hora ? ' · ' + hora(x.hora) : '') + (x.todo ? ' · revisado en conjunto' : '')), x.comentario ? h('span', null, '«' + x.comentario + '»') : null, h('span', { style: { fontSize: 12.5, color: T.muted } }, p.soloLecturaTxt || 'Solo lectura.'));
      else dec = h('div', { 'data-ctl-dec': '', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
        h('div', { role: 'group', 'aria-label': 'Resultado de la revisión', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } }, decBtn(x, 'Conforme', false, modoRa), decBtn(x, 'Requiere acción', false, modoRa),
          !modoRa && !modoCom ? h('button', { type: 'button', 'data-ctl-agregar-com': '1', onClick: () => { set(x.key, { modo: 'com' }); foco(pref + '-com-' + x.key, false); }, style: { border: 'none', background: 'transparent', color: T.link, fontFamily: 'var(--font-brand)', fontSize: 15, fontWeight: 800, cursor: 'pointer', padding: '0 4px' } }, String(com).trim() ? '✎ Editar comentario' : '+ Agregar comentario') : null),
        modoRa ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } }, inputCom(true), btn(h(R().Fragment, null, 'Guardar y siguiente ', kbd('↵', true)), () => decidirSig(x, 'Requiere acción'), true, { 'data-ctl-sig': '1', style: { minHeight: 48, display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15 } })) : null,
        modoCom ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } }, inputCom(false)) : null,
        sinCom ? h('span', { role: 'alert', style: { fontSize: 13, color: T.mal, fontWeight: 700 } }, 'Escribe qué hay que hacer para guardar «Requiere acción».')
          : (lc.msg || lc.reint) ? msgEl(x, lc, 13)
          : est !== 'Pendiente' && x.por ? h('span', { style: { fontSize: 13, color: T.muted } }, est + ' · ' + x.por + (x.hora ? ' · ' + hora(x.hora) : '') + (x.todo ? ' · revisado en conjunto' : '') + (x.comentario ? ' · «' + x.comentario + '»' : ''))
          : modoRa ? null : h('span', { style: { fontSize: 13, color: T.muted } }, modoCom ? 'Enter o «Conforme» guarda con el comentario y pasa al siguiente.' : '«Conforme» guarda y pasa al siguiente. ↑ ↓ cambian de control.'));
      // Evidencia: la foto (~430 × 240) con su línea de datos y el zoom encima; el video con su vuelta medida; sin foto, el lugar vacío.
      const zb = (t, on, xx) => h('button', Object.assign({ type: 'button', onClick: (e) => { e.stopPropagation(); on(); }, style: { minWidth: 30, height: 30, padding: '0 9px', borderRadius: 999, border: 'none', background: '#FFFFFF', color: T.strong, fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap', boxShadow: T.sombra } }, xx || {}), t);
      let evid;
      if (f && f.video) { const g = Number(f.grados) || 0, u = f.umbral || 300, r0 = 40, cc = 2 * Math.PI * r0, okV = g >= u;
        evid = h('div', { 'data-ctl-ev': 'video', style: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, color: T.strong, padding: 12 } },
          h('svg', { viewBox: '0 0 100 100', width: 110, height: 110, role: 'img', 'aria-label': 'Vuelta medida ' + g + '° de ' + u + '°' }, h('circle', { cx: 50, cy: 50, r: r0, fill: 'none', stroke: 'rgba(1,30,65,.14)', strokeWidth: 10 }),
            h('circle', { cx: 50, cy: 50, r: r0, fill: 'none', stroke: okV ? '#3fb68b' : '#e09b2d', strokeWidth: 10, strokeDasharray: (cc * Math.min(g, 360) / 360) + ' ' + cc, transform: 'rotate(-90 50 50)' }),
            h('line', { x1: 50, y1: 50, x2: 50 + r0 * Math.sin(u * Math.PI / 180), y2: 50 - r0 * Math.cos(u * Math.PI / 180), stroke: '#334e70', strokeDasharray: '3 3' }), h('text', { x: 50, y: 55, textAnchor: 'middle', fill: '#0e1b2c', fontSize: 14, fontWeight: 800 }, g + '°')),
          h('span', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 } }, h('button', { type: 'button', 'data-ctl-video': x.key, 'aria-label': 'Reproducir el video en el visor', onClick: () => visor(x), disabled: !f.evId, title: f.evId ? undefined : 'El video no está entre las evidencias del caso', style: { width: 52, height: 52, borderRadius: '50%', border: '2px solid #334e70', background: '#FFFFFF', color: '#334e70', fontSize: 20, cursor: f.evId ? 'pointer' : 'not-allowed' } }, '▶'),
            h('span', { style: { fontSize: 13.5, fontWeight: 700 } }, 'Video 360° · vuelta ' + g + '° de ' + u + '° · ' + fmtDur(f.duracion) + ' · ' + fmtMB(f.tamano)))); }
      else if (f) { const meta = (ev ? [ev.pasoNombre || ev.paso, ev.canal || '', ev.fecha ? fecha(ev.fecha) : '', gps ? gps.lat.toFixed(5) + ', ' + gps.lng.toFixed(5) + (gps.prec != null ? ' ± ' + gps.prec + ' m' : '') : 'Sin GPS'] : [f.alt || D.fotoNom || 'Foto']).filter(Boolean).join(' · ');
        evid = h(R().Fragment, null, h('div', { 'data-ctl-ev': 'foto', style: { position: 'absolute', inset: 0, transform: 'scale(' + Z + ')', transition: 'transform .12s' } }, h(Imagen, { foto: f })),
          h('div', { style: { position: 'absolute', left: 10, right: 10, top: 10, display: 'flex', alignItems: 'center', gap: 8 } },
            h('span', { 'data-ctl-meta': '', title: meta, style: { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: 'rgba(14,27,44,.78)', color: '#FFFFFF', borderRadius: 8, padding: '4px 10px', fontSize: 12.5 } }, meta),
            h('span', { 'data-ctl-zoom': '', style: { display: 'flex', gap: 6, flex: 'none' } }, zb('−', () => setZ(Math.max(.5, Z - .25)), { 'aria-label': 'Alejar' }), zb('+', () => setZ(Math.min(5, Z + .25)), { 'aria-label': 'Acercar' }), zb('Ajustar', () => setZ(1), { 'aria-label': 'Ajustar la foto (' + Math.round(Z * 100) + ' %)' }),
              f.evId ? zb('⤢', () => visor(x), { 'aria-label': 'Pantalla completa', title: 'Pantalla completa', 'data-ctl-visor': x.key }) : null))); }
      const caja = h('div', { 'data-ctl-evid': '', style: { position: 'relative', width: '100%', aspectRatio: '430 / 240', maxHeight: 260, background: f ? T.dk : 'transparent', overflow: 'hidden', borderRadius: 12, border: f ? '1px solid ' + T.borde : 'none', boxSizing: 'border-box' } }, f ? evid : sinFoto(false));
      return h('li', { key: x.key, 'data-ctl-der': x.key, 'data-ctl-fila': x.key, 'data-ctl-id': (x.ctl && x.ctl.id) || x.key /* CT-3: para enlazar desde lo revisado por la IA */, style: { listStyle: 'none', scrollMarginTop: 80, scrollMarginBottom: barH + 16 } },
        h('section', { id: pref + '-act-' + x.key, tabIndex: -1, 'aria-labelledby': pref + '-d-t', 'data-ctl-activo': x.key, style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(280px,440px)', gap: 24, padding: '18px 22px', border: '2px solid ' + T.sel, borderRadius: 14, background: '#FFFFFF', boxShadow: '0 0 0 4px rgba(0,166,230,.12)', outline: 'none' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 } },
            h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 } }, punto(sv), h('h3', { id: pref + '-d-t', style: { margin: 0, fontSize: 17, fontWeight: 800, color: T.strong } }, x.tipo || 'Control'), sevChip(sv), origChip(x), chip(est === 'Pendiente' && soloVer ? 'Pendiente del calificador' : est, EST[est][0], EST[est][1], { 'data-ctl-cal-estado': soloVer ? est : undefined }), nuevosV.indexOf(x.key) >= 0 ? chip('Por ver', '#334e70', '#e8eef6', { 'data-ctl-porver': '1' }) : null,
              h('span', { style: { fontSize: 14, color: T.muted, whiteSpace: 'nowrap' } }, (idx + 1) + ' de ' + L.length)),
            datos, dec),
          caja,
          x.extra ? h('div', { 'data-ctl-extra': '', style: { gridColumn: '1 / -1', minWidth: 0 } }, x.extra) : null)); };

    const lista = h('ol', { 'aria-label': 'Controles', style: { display: 'flex', flexDirection: 'column', gap: 12, margin: 0, padding: 0 } },
      ver.length ? ver.map((x) => c && x.key === c.key ? activo(x) : esPend(x) ? filaPend(x) : filaRev(x))
        : h('li', { style: { listStyle: 'none', padding: '16px 20px', border: '1px dashed ' + T.borde, borderRadius: 14, fontSize: 14, color: T.muted } }, fil === 'pend' && L.length ? 'No quedan controles pendientes. «Todos» o «Revisados» muestran los que ya tienen decisión.' : 'Sin controles en este filtro.'));
    return h('section', { ref: raiz, 'aria-labelledby': pref + '-t', 'data-ctl-lista': p.caso, style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, marginBottom: Math.max(20, barH + 16) } },
      barra, notas.length ? h('div', { 'data-ctl-notas': '', style: { display: 'flex', flexWrap: 'wrap', gap: '4px 18px', padding: '0 6px', fontSize: 13, lineHeight: 1.45, color: T.muted } }, notas) : null, listo, lista,
      h('style', null, '@media (max-width:1100px){[data-ctl-activo]{grid-template-columns:minmax(0,1fr)!important}[data-ctl-lista] [data-ctl-fila]:not([data-ctl-der]){grid-template-columns:auto minmax(0,1fr)!important}}'), modal);
  }
  SiriusControlesLista.__v = 7;
  W.SiriusControlesLista = SiriusControlesLista;
})();
