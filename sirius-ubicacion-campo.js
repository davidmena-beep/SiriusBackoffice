// SIRIUS · Campo de tipo «Ubicación» con mapa y modal «Ubicación de la inspección» (v1.0 · etapa UB-1 · DEC-319 · 28/11/2026).
// Valor (como lo guarda la base, SQL 118): { punto: [lat, lng], direccion, ciudad (COD_CANTON del INEC), canton, provincia, precision, origen ('Fotos' | 'Mapa' | 'Búsqueda' | 'GPS del inspector'), fotos, porConfirmar }.
// Al crearse el informe la base lo deja con la mediana del GPS de las fotos (origen «Fotos», sin dirección): el campo pide una vez la dirección (direccionDe) y la guarda; el origen sigue «Fotos».
// Con la conexión: SIRIUS_CONEXION.direccionDe(lat, lng) → { texto, ciudad, canton, provincia, codProvincia, punto, fuente, porConfirmar } y buscarDireccion(texto, codCiudad) (a través de SiriusUbicacion.buscar).
// Sin la conexión (escenas del artifact): las direcciones de prueba de SiriusUbicacion y, para el cantón, el centro más cercano de SIRIUS_GEOGRAFIA; sin dirección se muestran las coordenadas.
// Usa el Modal (tamaño grande), Input, Button, Badge y Checkbox del sistema de diseño y SiriusMapa (Leaflet local).
// Componente: SiriusCampoUbicacion { id, valor, etiqueta, disabled, fotosPunto, lugarEditado, escena, onGuardar(valor, reemplazarLugar), onDireccion(valor) }.
(function () {
  'use strict';
  const W = window; if (W.SiriusUbicacionCampo) return;
  /* React se toma al dibujar (el archivo puede cargarse antes que React) */
  const R = new Proxy({}, { get: (o, k) => W.React[k] }), h = function () { return W.React.createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const U = {};
  U.ORIGENES = ['Fotos', 'Mapa', 'Búsqueda', 'GPS del inspector'];
  const MIN = ['de', 'del', 'la', 'las', 'los', 'y', 'el'];
  const titulo = (s) => String(s || '').toLowerCase().split(' ').map((w, i) => (i > 0 && MIN.indexOf(w) >= 0) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const pt = (g) => Array.isArray(g) && g.length === 2 && isFinite(+g[0]) && isFinite(+g[1]) ? [+g[0], +g[1]] : g && isFinite(+g.lat) && isFinite(+g.lng) ? [+g.lat, +g.lng] : null;
  U.punto = pt;
  // Mediana del GPS de las fotos (la misma regla con que la base crea el valor inicial).
  U.mediana = (lista) => { const P = (lista || []).map(pt).filter(Boolean); if (!P.length) return null; const med = (a) => { const s = a.slice().sort((x, y) => x - y), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
    return [+med(P.map((p) => p[0])).toFixed(6), +med(P.map((p) => p[1])).toFixed(6)]; };
  const km = (a, b) => { const r = Math.PI / 180, dla = (b[0] - a[0]) * r, dln = (b[1] - a[1]) * r, x = Math.sin(dla / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dln / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  // Cantón y provincia de un COD_CANTON (o del centro más cercano, hasta 60 km) según SIRIUS_GEOGRAFIA.
  U.canton = (cod) => { const G = W.SIRIUS_GEOGRAFIA; if (!G || !cod) return null; const c = (G.ciudades || []).find((x) => x.cod === String(cod)); if (!c) return null; const p = (G.provincias || []).find((x) => x.cod === c.prov);
    return { ciudad: c.cod, canton: titulo(c.nombre), provincia: p ? titulo(p.nombre) : '', codProvincia: c.prov }; };
  U.cantonCercano = (p) => { const G = W.SIRIUS_GEOGRAFIA; if (!G || !G.centros || !p) return null; let mej = null; Object.keys(G.centros).forEach((cod) => { const d = km(p, G.centros[cod]); if (d <= 60 && (!mej || d < mej.d)) mej = { cod, d }; }); return mej ? U.canton(mej.cod) : null; };
  U.coords = (p) => p ? p[0].toFixed(5).replace('.', ',') + ', ' + p[1].toFixed(5).replace('.', ',') : '';
  U.texto = (v) => v && v.direccion ? v.direccion : v && pt(v.punto) ? U.coords(pt(v.punto)) : '';
  U.lugar = (v) => [v && v.canton, v && v.provincia].filter(Boolean).join(' · ');
  U.conServicio = () => !!(W.SIRIUS_CONEXION && typeof W.SIRIUS_CONEXION.direccionDe === 'function');
  // Dirección de un punto: la conexión (direccionDe) o, sin ella, la dirección de prueba más cercana (hasta 400 m) y el cantón del centro más cercano.
  U.direccionDe = (p) => { p = pt(p); if (!p) return Promise.resolve(null); const X = W.SIRIUS_CONEXION;
    if (X && typeof X.direccionDe === 'function') { let pr; try { pr = Promise.resolve(X.direccionDe(p[0], p[1])); } catch (e) { pr = Promise.resolve(null); }
      return pr.then((r) => { if (!r) return null; const cc = r.ciudad ? U.canton(r.ciudad) : null; return { texto: String(r.texto || ''), ciudad: String(r.ciudad || ''), canton: r.canton ? titulo(r.canton) : cc ? cc.canton : '', provincia: r.provincia ? titulo(r.provincia) : cc ? cc.provincia : '', punto: pt(r.punto) || p, fuente: r.fuente || '', porConfirmar: !!r.porConfirmar }; }, () => null); }
    const SU = W.SiriusUbicacion, L = (SU && SU.DIRECCIONES) || []; let mej = null; L.forEach((d) => { if (!d.punto) return; const k = km(p, d.punto); if (k <= 0.4 && (!mej || k < mej.k)) mej = { d, k }; });
    const cc = mej ? U.canton(mej.d.ciudad) : U.cantonCercano(p);
    return Promise.resolve({ texto: mej ? mej.d.texto : '', ciudad: cc ? cc.ciudad : '', canton: cc ? cc.canton : '', provincia: cc ? cc.provincia : '', punto: p, fuente: 'Direcciones de prueba', porConfirmar: true }); };
  U.buscar = (texto, cod) => { const SU = W.SiriusUbicacion; return SU && SU.buscar ? SU.buscar(texto, cod) : Promise.resolve([]); };
  // El valor que se guarda a partir de una dirección (direccionDe o un resultado de búsqueda).
  U.armar = (p, d, origen, prev) => { const cc = d && d.ciudad ? U.canton(d.ciudad) : null;
    return { punto: pt(p), direccion: d ? d.texto || '' : '', ciudad: d ? d.ciudad || '' : '', canton: d && d.canton ? d.canton : cc ? cc.canton : '', provincia: d && d.provincia ? d.provincia : cc ? cc.provincia : '',
      precision: origen === 'Fotos' && prev ? prev.precision == null ? null : prev.precision : null, origen, fotos: prev && prev.fotos != null ? prev.fotos : null, porConfirmar: !!(d && d.porConfirmar) }; };
  U.TONO = { Fotos: 'neutral', Mapa: 'brand', 'Búsqueda': 'brand', 'GPS del inspector': 'neutral' };
  const pinSvg = '<svg width="30" height="40" viewBox="0 0 30 40" style="transform:translate(-15px,-40px)" aria-hidden="true"><path d="M15 39s12-14 12-23A12 12 0 1 0 3 16c0 9 12 23 12 23Z" fill="#011E41" stroke="#fff" stroke-width="2.5"/><circle cx="15" cy="16" r="5" fill="#00AEEF"/></svg>';
  const icono = () => W.L.divIcon({ className: '', iconSize: [0, 0], iconAnchor: [0, 0], html: pinSvg });
  const iconoPin0 = () => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z' }), h('circle', { cx: 12, cy: 10, r: 3 }));

  // Mapa (pequeño en el campo; grande y editable en el modal).
  function Mapa(props) { const ref = R.useRef(null), inst = R.useRef(null), mk = R.useRef(null), cb = R.useRef(props.onMover);
    cb.current = props.onMover;
    R.useEffect(() => { const M = W.SiriusMapa; if (!M || !ref.current) return undefined; const p = pt(props.punto) || [-1.5, -78.5];
      const m = M.crear(ref.current, { centro: p, zoom: props.zoom || 15, notaArriba: !!props.editable }); if (!m) return undefined; inst.current = m;
      if (!props.editable) { ['dragging', 'scrollWheelZoom', 'doubleClickZoom', 'boxZoom', 'keyboard', 'touchZoom'].forEach((k) => { try { m.map[k].disable(); } catch (e) { /* nada */ } }); if (m.map.zoomControl) m.map.zoomControl.remove(); }
      if (pt(props.punto)) { mk.current = W.L.marker(p, { icon: icono(), draggable: !!props.editable, keyboard: false, title: 'Punto de la inspección' }).addTo(m.capa);
        if (props.editable) mk.current.on('dragend', () => { const ll = mk.current.getLatLng(); cb.current && cb.current([+ll.lat.toFixed(6), +ll.lng.toFixed(6)]); }); }
      if (props.editable) m.map.on('click', (e) => { cb.current && cb.current([+e.latlng.lat.toFixed(6), +e.latlng.lng.toFixed(6)]); });
      const t = setTimeout(() => m.invalidar(), 80), t2 = setTimeout(() => m.invalidar(), 400);
      return () => { clearTimeout(t); clearTimeout(t2); m.destruir(); inst.current = null; mk.current = null; }; }, []);
    R.useEffect(() => { const m = inst.current, p = pt(props.punto); if (!m || !p) return; if (!mk.current) { mk.current = W.L.marker(p, { icon: icono(), draggable: !!props.editable, keyboard: false, title: 'Punto de la inspección' }).addTo(m.capa);
        if (props.editable) mk.current.on('dragend', () => { const ll = mk.current.getLatLng(); cb.current && cb.current([+ll.lat.toFixed(6), +ll.lng.toFixed(6)]); }); }
      else mk.current.setLatLng(p); if (!m.map.getBounds().pad(-0.15).contains(p)) m.map.setView(p, m.map.getZoom()); }, [pt(props.punto) ? pt(props.punto).join(',') : '']);
    const onKey = (e) => { if (!props.editable || !inst.current) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const c = inst.current.map.getCenter(); cb.current && cb.current([+c.lat.toFixed(6), +c.lng.toFixed(6)]); } };
    return h('div', { ref, 'data-ub-mapa': props.editable ? 'modal' : 'campo', tabIndex: props.editable ? 0 : -1, role: props.editable ? 'application' : 'img', onKeyDown: onKey,
      'aria-label': props.editable ? 'Mapa: arrastra el punto o haz clic para moverlo. Con el teclado, las flechas mueven el mapa y Enter pone el punto en el centro.' : 'Mapa con el punto de la inspección',
      'aria-describedby': props.describedby, style: { width: '100%', height: props.alto || 140, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', overflow: 'hidden', outlineOffset: 2 } }); }

  const Chips = (v) => { const B = NS().Badge; if (!v || !B) return null; return h('span', { style: { display: 'inline-flex', flexWrap: 'wrap', gap: 6 } },
    v.origen ? h('span', { 'data-ub-origen': v.origen, style: { display: 'inline-flex' } }, h(B, { tone: U.TONO[v.origen] || 'neutral' }, h('span', { style: { whiteSpace: 'nowrap' } }, v.origen))) : null,
    v.porConfirmar ? h('span', { 'data-ub-porconfirmar': '1', style: { display: 'inline-flex' } }, h(B, { tone: 'warning' }, h('span', { style: { whiteSpace: 'nowrap' } }, 'Por confirmar'))) : null); };
  const Detalle = (v, cargando) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
    h('span', { 'data-ub-direccion': '1', style: { fontSize: 15, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, cargando ? 'Buscando la dirección…' : v && v.direccion ? v.direccion : v && pt(v.punto) ? U.coords(pt(v.punto)) : 'Sin ubicación'),
    v && pt(v.punto) && !v.direccion && !cargando ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Sin dirección: se muestran las coordenadas') : null,
    U.lugar(v) && !cargando ? h('span', { 'data-ub-lugar': '1', style: { fontSize: 14, color: 'var(--text-body)' } }, U.lugar(v)) : null,
    v && !cargando ? Chips(v) : null);

  // Modal «Ubicación de la inspección».
  function Modal(props) { const DS = NS(), v0 = props.valor && pt(props.valor.punto) ? props.valor : null;
    const [v, setV] = R.useState(v0), [q, setQ] = R.useState(''), [res, setRes] = R.useState(null), [busc, setBusc] = R.useState(false), [carg, setCarg] = R.useState(false), [repl, setRepl] = R.useState(false), [aviso, setAviso] = R.useState('');
    const vivo = R.useRef(true), turno = R.useRef(0); R.useEffect(() => () => { vivo.current = false; }, []);
    const mover = (p, origen) => { const n = ++turno.current; setCarg(true); setAviso(''); setV((x) => Object.assign({}, x || {}, { punto: p, origen, direccion: '', canton: '', provincia: '', ciudad: '' }));
      U.direccionDe(p).then((d) => { if (!vivo.current || n !== turno.current) return; setCarg(false); setV(U.armar(p, d, origen, props.valor)); }); };
    const buscar = (texto) => { const t = texto != null ? texto : q; if (String(t).trim().length < 3) { setRes([]); setAviso('Escribe al menos 3 letras.'); return Promise.resolve([]); } setBusc(true); setAviso('');
      return U.buscar(t, v && v.ciudad).then((r) => { if (!vivo.current) return r; setBusc(false); setRes(r || []); return r; }); };
    const elegir = (r) => { if (!r.punto) { setAviso('Esa dirección existe pero no se pudo ubicar en el mapa. Mueve el punto a mano.'); return; } ++turno.current; setCarg(false); const cc = U.canton(r.ciudad);
      setV(U.armar(r.punto, { texto: r.texto, ciudad: r.ciudad, canton: cc ? cc.canton : '', provincia: cc ? cc.provincia : '', porConfirmar: false }, 'Búsqueda', props.valor)); };
    const usarFotos = () => { if (props.fotosPunto) mover(props.fotosPunto, 'Fotos'); };
    const guardar = () => { if (!v || !pt(v.punto) || carg) return; props.onGuardar && props.onGuardar(v, props.lugarEditado ? repl : true); };
    // Escenas de demostración: una búsqueda y el punto movido; el guardado; el aviso del lugar editado.
    R.useEffect(() => { const e = props.escena || ''; if (!e || U._escModal) return undefined; U._escModal = true; /* una sola vez por página */ const T = [];
      if (e === 'ubiequipomodal') { setQ('Vía Auca'); T.push(setTimeout(() => buscar('Vía Auca'), 300)); T.push(setTimeout(() => mover([-0.475, -76.9772], 'Mapa'), 900)); }
      if (e === 'ubiequipoguardado') { setQ('9 de Octubre'); T.push(setTimeout(() => buscar('9 de Octubre').then((r) => { const x = (r || []).find((y) => y.punto); if (x) { elegir(x); T.push(setTimeout(() => { const cc = U.canton(x.ciudad); props.onGuardar && props.onGuardar(U.armar(x.punto, { texto: x.texto, ciudad: x.ciudad, canton: cc ? cc.canton : '', provincia: cc ? cc.provincia : '' }, 'Búsqueda', props.valor), true); }, 700)); } }), 300)); }
      if (e === 'ubiequipoeditado') T.push(setTimeout(() => mover([-0.4598, -76.9885], 'Mapa'), 500));
      return () => T.forEach(clearTimeout); }, []);
    if (!DS.Modal) return null;
    const btn = (variant, label, onClick, extra) => DS.Button ? h(DS.Button, Object.assign({ key: label, variant, onClick }, extra || {}), label) : h('button', { key: label, type: 'button', onClick }, label);
    const footer = h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap', width: '100%' } }, btn('secondary', 'Cancelar', props.onCerrar), btn('primary', 'Guardar ubicación', guardar, { disabled: !v || !pt(v.punto) || carg, 'data-ub-guardar': '1' }));
    const lista = res == null ? null : res.length ? h('ul', { 'aria-label': 'Resultados de la búsqueda', 'data-ub-resultados': res.length, style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', maxHeight: 200, overflow: 'auto' } },
      res.map((r, i) => { const cc = U.canton(r.ciudad); return h('li', { key: i, style: { borderTop: i ? '1px solid var(--border-subtle)' : 'none' } }, h('button', { type: 'button', onClick: () => elegir(r), 'data-ub-resultado': i,
        style: { width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 2, padding: '10px 12px', border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-brand)' },
        onMouseEnter: (ev) => { ev.currentTarget.style.background = 'var(--table-row-hover)'; }, onMouseLeave: (ev) => { ev.currentTarget.style.background = 'transparent'; } },
        h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, r.texto), h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, [cc ? cc.canton + ' · ' + cc.provincia : '', r.punto ? '' : 'No se pudo ubicar en el mapa'].filter(Boolean).join(' · ')))); }))
      : h('span', { role: 'status', style: { fontSize: 13, color: 'var(--text-muted)' } }, 'No hay direcciones que coincidan.');
    const sinConexion = !U.conServicio();
    const body = h('div', { 'data-ub-modal': '1', style: { display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' } },
      h('form', { role: 'search', 'aria-label': 'Buscar una dirección', onSubmit: (e) => { e.preventDefault(); buscar(); }, style: { display: 'flex', alignItems: 'flex-end', gap: 10, flexWrap: 'wrap' } },
        h('div', { style: { flex: '1 1 320px', minWidth: 0 } }, DS.Input ? h(DS.Input, { label: 'Buscar una dirección', id: (props.id || 'ub') + '-q', value: q, onChange: (e) => setQ(e.target.value), placeholder: 'Calle, número o referencia', variant: 'outlined', 'data-ub-buscar': '1' })
          : h('input', { id: (props.id || 'ub') + '-q', value: q, onChange: (e) => setQ(e.target.value), 'aria-label': 'Buscar una dirección' })),
        DS.Button ? h(DS.Button, { type: 'submit', variant: 'secondary', loading: busc, loadingText: 'Buscando…' }, 'Buscar') : h('button', { type: 'submit' }, 'Buscar')),
      sinConexion ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Sin la conexión: se buscan las direcciones de prueba y el cantón sale del centro más cercano.') : null,
      lista,
      aviso ? h('span', { role: 'status', style: { fontSize: 13, color: 'var(--text-body)' } }, aviso) : null,
      h(Mapa, { punto: v && v.punto, editable: true, alto: 340, zoom: 15, describedby: (props.id || 'ub') + '-ayuda', onMover: (p) => mover(p, 'Mapa') }),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 } },
        h('div', { role: 'status', 'aria-live': 'polite', style: { flex: '1 1 320px', minWidth: 0 } }, Detalle(v, carg)),
        DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', iconLeft: iconoPin0(), onClick: usarFotos, disabled: !props.fotosPunto, unavailableReason: props.fotosPunto ? undefined : 'Las fotos no tienen ubicación', 'data-ub-fotos': '1' }, 'Usar la ubicación de las fotos') : null),
      h('span', { id: (props.id || 'ub') + '-ayuda', style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Arrastra el punto o haz clic en el mapa para moverlo. Con el teclado: las flechas mueven el mapa y Enter pone el punto en el centro.'),
      props.lugarEditado ? h('div', { 'data-ub-reemplazar': '1', style: { padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', display: 'flex', flexDirection: 'column', gap: 6 } },
        DS.Checkbox ? h(DS.Checkbox, { checked: repl, onChange: (x) => setRepl(!!x), label: 'Reemplazar «Lugar de trabajo actual» por esta dirección' }) : null,
        h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Ahora dice: «' + (props.lugar || '') + '». Lo escribió una persona; si no marcas la casilla, se conserva.')) : null);
    return h(DS.Modal, { open: true, onClose: props.onCerrar, title: 'Ubicación de la inspección', size: 'lg', align: 'left', footer }, body); }

  // El campo en el informe.
  function Campo(props) { const DS = NS(), v = props.valor && typeof props.valor === 'object' && pt(props.valor.punto) ? props.valor : null;
    const [abierto, setAbierto] = R.useState(false), [carg, setCarg] = R.useState(false), pedido = R.useRef('');
    // Origen «Fotos» sin dirección: se pide una vez la dirección y se guarda (el origen sigue «Fotos»).
    R.useEffect(() => { if (!v || v.direccion || v.canton || !props.onDireccion) return; const k = pt(v.punto).join(','); if (pedido.current === k) return; pedido.current = k; setCarg(true);
      U.direccionDe(v.punto).then((d) => { setCarg(false); if (!d) return; props.onDireccion(Object.assign({}, v, { direccion: d.texto || '', ciudad: d.ciudad || '', canton: d.canton || '', provincia: d.provincia || '', porConfirmar: !!d.porConfirmar })); }); }, [v ? pt(v.punto).join(',') + '|' + (v.direccion || '') : '']);
    R.useEffect(() => { if (['ubiequipomodal', 'ubiequipoguardado', 'ubiequipoeditado'].indexOf(props.escena || '') >= 0 && !U._escAbrir) { U._escAbrir = true; const t = setTimeout(() => setAbierto(true), 900); return () => clearTimeout(t); } return undefined; }, []);
    const abrir = () => { if (!props.disabled) setAbierto(true); };
    return h('div', { id: props.id, 'data-ub-campo': v ? v.origen || '' : 'vacio', style: { display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'stretch', padding: 12, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } },
      v ? h('div', { style: { flex: '0 0 220px', maxWidth: '100%' } }, h(Mapa, { punto: v.punto, alto: 140, zoom: 14 })) : null,
      h('div', { style: { flex: '1 1 240px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 } }, Detalle(v, carg),
        h('div', null, DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', iconLeft: iconoPin0(), onClick: abrir, disabled: !!props.disabled, 'data-ub-abrir': '1', 'aria-label': 'Elegir en el mapa · ' + (props.etiqueta || 'Ubicación') }, 'Elegir en el mapa') : null)),
      abierto ? h(Modal, { id: props.id, valor: v, fotosPunto: props.fotosPunto, lugarEditado: !!props.lugarEditado, lugar: props.lugar, escena: props.escena, onCerrar: () => setAbierto(false),
        onGuardar: (nv, repl) => { setAbierto(false); props.onGuardar && props.onGuardar(nv, repl); } }) : null); }
  U.Campo = Campo; U.Modal = Modal;
  W.SiriusUbicacionCampo = U;
  W.SiriusCampoUbicacion = Campo;
})();
