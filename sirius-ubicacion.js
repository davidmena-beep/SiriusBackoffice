// SIRIUS · Ubicar direcciones (v1.2 · etapa RG-12a · SQL 235 · DEC-428 y DEC-429 · 19/12/2026: buscarDireccion(texto, codCiudad, { cerca, max }) → promesa de
//   { ok, resultados: [{ texto, ciudad, punto, tipo, puntaje }], atribucion, proveedor, mensaje } con SIRIUS_CONEXION.buscarDireccion (CX-18: sirius-mapas { accion: 'buscar',
//   texto, cerca }; la atribución, CX.ultimaAtribucion o la de la respuesta) y, si no hay, el diccionario; acepta resultados con punto [lat, lng] o con lat y lng. Componentes
//   compartidos del editor del predio y de «Lugar de la inspección»: SiriusUbicacion.Campo (campo y «Buscar»; la búsqueda solo con «Buscar» o Enter, nunca al escribir)
//   y SiriusUbicacion.Resultados (la lista con la atribución debajo). El tope de resultados sale de max (en el predio, SIRIUS_PREDIO_REGLAS.app.puntoMarcado.maxResultados) o 6.
// v1.1 · etapa G-2c4 · DEC-237; v1.0 en G-2a2 · DEC-235 · 18/10/2026; G-2c4: la ciudad del caso solo da preferencia, la ciudad del resultado manda). Lo usan Ciudades y zonas («Probar una dirección») y, después, Coordinación y el portal.
// SiriusUbicacion.buscar(texto, codCiudad) → promesa de [{ texto, ciudad (COD_CANTON), punto: [lat, lng] | null }] (punto null: la dirección existe pero no se pudo ubicar).
// Si existe window.SIRIUS_CONEXION.buscarDireccion(texto, codCiudad), la usa (la asesoría la conectará a un servicio real de mapas); si no, busca en el diccionario
// de direcciones de prueba (las de la maqueta G-1b). Con menos de 3 letras devuelve []. Primero van las de la ciudad pedida.
(function () {
  'use strict';
  const W = window; if (W.SiriusUbicacion) return;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const U = {};
  U.DIRECCIONES = [
    { texto: 'Av. Amazonas N36-152 y Naciones Unidas', ciudad: '1701', punto: [-0.1765, -78.4845] },
    { texto: 'Av. Mariscal Sucre S12-45 y Ajaví', ciudad: '1701', punto: [-0.2620, -78.5340] },
    { texto: 'Conocoto, calle García Moreno y Montúfar', ciudad: '1701', punto: [-0.2920, -78.4790] },
    { texto: 'Interoceánica km 12, Cumbayá', ciudad: '1701', punto: [-0.2005, -78.4310] },
    { texto: 'Mitad del Mundo, San Antonio de Pichincha', ciudad: '1701', punto: [-0.0022, -78.4558] },
    { texto: 'Av. Francisco de Orellana, Kennedy Norte', ciudad: '0901', punto: [-2.1700, -79.8950] },
    { texto: 'Av. Cevallos y Montalvo', ciudad: '1801', punto: [-1.2420, -78.6280] },
    { texto: 'Calle sin nombre, barrio La Esperanza', ciudad: '1701', punto: null },
    { texto: 'Av. de los Shyris y Naciones Unidas, La Carolina', ciudad: '1701', punto: [-0.1770, -78.4800] },
    { texto: 'Av. Eloy Alfaro y Av. de la Prensa, El Inca', ciudad: '1701', punto: [-0.1480, -78.4790] },
    { texto: 'Quitumbe, Av. Cóndor Ñan', ciudad: '1701', punto: [-0.2950, -78.5500] },
    { texto: 'Carcelén, Av. Diego de Vásquez', ciudad: '1701', punto: [-0.0950, -78.4740] },
    { texto: 'Calderón, Av. Geovanny Calles', ciudad: '1701', punto: [-0.0990, -78.4220] },
    { texto: 'Tumbaco, Av. Interoceánica y Juan Montalvo', ciudad: '1701', punto: [-0.2130, -78.4010] },
    { texto: 'Malecón 2000, Av. Simón Bolívar', ciudad: '0901', punto: [-2.1940, -79.8800] },
    { texto: 'Parque Calderón, calle Simón Bolívar', ciudad: '0101', punto: [-2.8970, -79.0045] }
  ];
  const nomCiudad = (cod) => { const Z = W.SiriusZonas, c = Z && Z.ciudad ? Z.ciudad(cod) : null; return c ? c.nombre : ''; };
  // Búsqueda en el diccionario (sin promesa): la frase completa o todas sus palabras de 3 letras o más.
  U.buscarLocal = (texto, cod) => { const n = norm(texto); if (n.length < 3) return [];
    const pal = n.split(/[\s,;]+/).filter((w) => w.length > 2); // G-2c2: sin comas ni punto y coma pegados a las palabras
    return U.DIRECCIONES.filter((d) => { const t = norm(d.texto + ' ' + nomCiudad(d.ciudad)); return t.includes(n) || (pal.length && pal.every((w) => t.includes(w))); })
      .sort((a, b) => (b.ciudad === cod ? 1 : 0) - (a.ciudad === cod ? 1 : 0)).slice(0, 6).map((d) => ({ texto: d.texto, ciudad: d.ciudad, punto: d.punto ? d.punto.slice() : null })); };
  // G-2c4: la ciudad del resultado (código INEC o nombre); si la conexión no la trae, la que nombra el texto («…, Guayaquil»); solo al final, la del caso (que solo da preferencia).
  const ciudadDe = (x, cod) => { const L = W.SiriusLugar, Z = W.SiriusZonas; if (x.ciudad) { const c = L && L.ciudadDe ? L.ciudadDe(x.ciudad) : ''; return String(c || x.ciudad); }
    if (Z && Z.ciudades) { const n = norm(x.texto), m = Z.ciudades().filter((y) => norm(y.nombre).length > 4 && n.indexOf(norm(y.nombre)) >= 0).sort((a, b) => b.nombre.length - a.nombre.length)[0]; if (m) return m.cod; } return String(cod || ''); };
  // RG-12a: un resultado de la conexión, con punto [lat, lng] o con lat y lng (sirius-mapas { accion: 'buscar' }).
  const ptoDe = (x) => { if (Array.isArray(x.punto) && x.punto.length === 2 && x.punto.every((v) => v !== null && v !== '' && isFinite(+v))) return [+x.punto[0], +x.punto[1]];
    if (x.lat != null && x.lng != null && x.lat !== '' && x.lng !== '' && isFinite(+x.lat) && isFinite(+x.lng)) return [+x.lat, +x.lng]; return null; };
  U.conServicio = () => !!(W.SIRIUS_CONEXION && typeof W.SIRIUS_CONEXION.buscarDireccion === 'function');
  U.buscar = (texto, cod) => { const X = W.SIRIUS_CONEXION;
    if (X && typeof X.buscarDireccion === 'function') { let pr; try { pr = Promise.resolve(X.buscarDireccion(texto, cod)); } catch (e) { pr = Promise.resolve([]); }
      return pr.then((r) => (Array.isArray(r) ? r : r && Array.isArray(r.resultados) ? r.resultados : []).filter((x) => x && x.texto).map((x) => ({ texto: String(x.texto), ciudad: ciudadDe(x, cod), punto: ptoDe(x) })), () => []); } /* RG-12a: también { resultados } y lat/lng */
    return Promise.resolve(U.buscarLocal(texto, cod)); };
  // ---------- RG-12a · SQL 235: búsqueda de direcciones con el proveedor y su atribución (solo al pulsar «Buscar» o Enter) ----------
  U.atribucion = (r, prov) => { const X = W.SIRIUS_CONEXION || {}, a = (r && typeof r === 'object' && !Array.isArray(r) && r.atribucion) || X.ultimaAtribucion || ''; if (a) return String(a); const p = prov || (r && r.proveedor) || X.ultimoProveedor || ''; return p ? 'Búsqueda: ' + p : ''; };
  U.buscarDireccion = (texto, cod, op) => { const o = op || {}, t = String(texto || '').trim(), max = Number(o.max) > 0 ? Math.round(Number(o.max)) : 6, X = W.SIRIUS_CONEXION;
    if (!t) return Promise.resolve({ ok: false, resultados: [], atribucion: '', proveedor: '', mensaje: 'Escribe la dirección que buscas.' });
    const norma = (lista) => (lista || []).filter((x) => x && x.texto).slice(0, max).map((x) => ({ texto: String(x.texto), ciudad: ciudadDe(x, cod), punto: ptoDe(x), tipo: String(x.tipo || ''), puntaje: x.puntaje != null && isFinite(+x.puntaje) ? +x.puntaje : null }));
    if (X && typeof X.buscarDireccion === 'function') { let pr; try { pr = Promise.resolve(X.buscarDireccion(t, cod, o.cerca ? { cerca: o.cerca } : undefined)); } catch (e) { pr = Promise.reject(e); }
      return pr.then((r) => { if (r && !Array.isArray(r) && r.ok === false) return { ok: false, resultados: [], atribucion: U.atribucion(r), proveedor: String(r.proveedor || ''), mensaje: String(r.mensaje || 'La búsqueda no respondió.') };
        const L = Array.isArray(r) ? r : r && Array.isArray(r.resultados) ? r.resultados : [], prov = String((r && !Array.isArray(r) && r.proveedor) || X.ultimoProveedor || '');
        return { ok: true, resultados: norma(L), atribucion: U.atribucion(r, prov), proveedor: prov || String(X.ultimaAtribucion || '').replace(/^\s*B[uú]squeda:\s*/i, ''), mensaje: '' }; },
      (e) => ({ ok: false, resultados: [], atribucion: '', proveedor: '', mensaje: 'La búsqueda no respondió: ' + String((e && (e.message || e.mensaje)) || e || '') })); }
    return Promise.resolve({ ok: true, resultados: norma(U.buscarLocal(t, cod)), atribucion: '', proveedor: '', mensaje: '' }); }; /* sin conexión: el diccionario de prueba, sin proveedor */
  // Estilo compartido (el del campo de «Lugar de la inspección»).
  let cssB = false; const ponerCssB = () => { if (cssB || !document.head) return; cssB = true; const st = document.createElement('style'); st.setAttribute('data-sirius-buscar-dir', '');
    st.textContent = '.sbd-in{width:100%;min-width:0;box-sizing:border-box;height:40px;padding:0 12px;border:1.5px solid var(--input-outlined-border,#DADADA);border-radius:var(--radius-sm,8px);background:#fff;font:400 15px var(--font-brand);color:var(--text-strong)}' +
      '.sbd-in:focus{border-color:var(--color-brand);outline:none;box-shadow:0 0 0 3px var(--cyan-100)}.sbd-in[aria-invalid="true"]{border-color:var(--color-danger)}.sbd-in:disabled{background:var(--surface-subtle);color:var(--text-muted)}' +
      '.sbd-lb{font-size:13px;font-weight:700;color:var(--text-strong)}.sbd-bt{flex:0 0 auto;height:40px;border:1.5px solid var(--border-default);background:#fff;border-radius:8px;padding:0 14px;font:700 14px var(--font-brand);color:var(--text-strong);cursor:pointer;white-space:nowrap}' +
      '.sbd-bt:hover{border-color:var(--color-brand)}.sbd-bt[aria-disabled="true"]{cursor:default;color:var(--text-muted);border-color:var(--border-subtle)}.sbd-bt:focus-visible,.sbd-op:focus-visible{outline:2px solid var(--color-brand);outline-offset:1px}' +
      '.sbd-lista{list-style:none;margin:0;padding:4px 0;border:1px solid var(--border-subtle);border-radius:8px;background:#fff}' +
      '.sbd-op{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;border:0;border-left:3px solid transparent;background:none;text-align:left;padding:8px 12px;cursor:pointer;font:400 14px/1.35 var(--font-brand);color:var(--text-strong)}' +
      '.sbd-op:hover{background:var(--cyan-50,#EEF7FC)}.sbd-op[aria-selected="true"]{background:var(--cyan-100);border-left-color:var(--color-brand);font-weight:700}.sbd-op small{font-size:12px;font-weight:400;color:var(--text-muted)}' +
      '.sbd-atr{margin:0;font-size:12px;line-height:1.4;color:var(--text-muted)}.sbd-msg{margin:0;font-size:13px;line-height:1.45;color:var(--text-muted)}';
    document.head.appendChild(st); };
  const hR = function () { return W.React.createElement.apply(W.React, arguments); };
  // Campo({ id, label, requerido, opcional, valor, onValor, onBuscar, buscando, ro, placeholder, ayuda, error, invalido, onBlur, describedBy, onAbajo, alto }): Enter y «Buscar» buscan; escribir no.
  // alto: el de los campos vecinos (40 px por defecto, como Coordinar visita; 44 en «Lugar de la inspección» de la Nueva solicitud).
  U.Campo = function (p) { ponerCssB(); const id = p.id || 'sbd', ro = !!p.ro, bus = !!p.buscando, ay = p.ayuda ? id + '-ayuda' : '', er = p.error ? id + '-err' : '';
    return hR('div', { 'data-dir-campo': id, style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      p.label ? hR('label', { className: 'sbd-lb', htmlFor: id }, p.label, p.requerido ? [' ', hR('span', { key: 'r', 'aria-hidden': 'true', style: { color: 'var(--color-danger)' } }, '*')] : p.opcional ? [' ', hR('span', { key: 'o', style: { fontWeight: 400, color: 'var(--text-muted)' } }, '(opcional)')] : null) : null,
      hR('div', { style: { display: 'flex', gap: 8, minWidth: 0 } },
        hR('input', { id, className: 'sbd-in', style: p.alto ? { height: p.alto } : undefined, type: 'text', enterKeyHint: 'search', value: p.valor || '', disabled: ro, autoComplete: 'off', placeholder: p.placeholder || 'Calle principal, número y calle secundaria', 'aria-invalid': p.invalido || p.error ? 'true' : undefined,
          'aria-describedby': [ay, er, p.describedBy || ''].filter(Boolean).join(' ') || undefined, 'data-dir-texto': '',
          onChange: (e) => { if (p.onValor) p.onValor(e.target.value); }, onBlur: p.onBlur,
          onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); if (!bus && p.onBuscar) p.onBuscar(); } else if (e.key === 'ArrowDown' && p.onAbajo) { if (p.onAbajo()) e.preventDefault(); } } }),
        ro ? null : hR('button', { type: 'button', className: 'sbd-bt', style: p.alto ? { height: p.alto } : undefined, id: id + '-buscar', 'data-dir-buscar': '', 'aria-disabled': bus ? 'true' : undefined, onClick: () => { if (!bus && p.onBuscar) p.onBuscar(); } }, bus ? 'Buscando…' : 'Buscar')),
      p.ayuda ? hR('span', { id: ay, style: { fontSize: 13, color: 'var(--text-muted)' } }, p.ayuda) : null,
      p.error ? hR('span', { id: er, role: 'alert', style: { fontSize: 13, color: 'var(--color-danger)' } }, p.error) : null); };
  // Resultados({ id, r: { ok, resultados, atribucion, mensaje } | null, buscando, sel (índice), onElegir(d, i), texto (lo buscado), vacio }): la lista y, debajo, la atribución.
  U.Resultados = function (p) { ponerCssB(); const r = p.r, id = p.id || 'sbd', L = (r && r.resultados) || [], sel = p.sel != null ? p.sel : -1;
    const estado = p.buscando ? 'Buscando…' : !r ? '' : r.ok === false ? r.mensaje : !L.length ? (p.vacio || 'Sin resultados para «' + String(p.texto || '') + '». Revisa lo escrito o marca el punto en el mapa.') : L.length === 1 ? '1 resultado' : L.length + ' resultados';
    const mover = (e, i) => { const n = L.length; if (!n) return; let k = null; if (e.key === 'ArrowDown') k = (i + 1) % n; else if (e.key === 'ArrowUp') k = (i - 1 + n) % n; else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1; if (k == null) return; e.preventDefault(); const b = document.getElementById(id + '-op-' + k); if (b) b.focus(); };
    const ciudad = (c) => { const SL = W.SiriusLugar; return c ? (SL && SL.ciudadNombre ? SL.ciudadNombre(c) : nomCiudad(c)) || '' : ''; };
    return hR('div', { 'data-dir-resultados': id, 'data-n': String(L.length), style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
      hR('p', { className: 'sbd-msg', role: 'status', 'aria-live': 'polite', 'data-dir-estado': '', style: r && (r.ok === false || !L.length) && !p.buscando ? { color: '#7A4F0E', fontWeight: 600 } : (L.length && !p.buscando ? { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } : undefined) }, estado),
      L.length && !p.buscando ? hR('ul', { id: id + '-lista', role: 'listbox', 'aria-label': 'Resultados de la búsqueda', className: 'sbd-lista' },
        L.map((d, i) => { const sub = [ciudad(d.ciudad), d.tipo].filter(Boolean).join(' · ') + (d.punto ? '' : (ciudad(d.ciudad) || d.tipo ? ' · ' : '') + 'sin punto: márcalo en el mapa');
          return hR('li', { key: i, role: 'none' }, hR('button', { type: 'button', role: 'option', id: id + '-op-' + i, className: 'sbd-op', tabIndex: i === Math.max(sel, 0) ? 0 : -1, 'aria-selected': i === sel ? 'true' : 'false', 'data-dir-res': d.texto, 'data-dir-i': String(i),
            onKeyDown: (e) => mover(e, i), onClick: () => { if (p.onElegir) p.onElegir(d, i); } }, hR('span', null, d.texto), sub ? hR('small', null, sub) : null)); })) : null,
      r && r.atribucion && !p.buscando ? hR('p', { className: 'sbd-atr', 'data-dir-atrib': r.atribucion }, r.atribucion) : null); };
  U.enfocarResultado = (id, i) => { const b = document.getElementById((id || 'sbd') + '-op-' + (i || 0)); if (b) { b.focus(); return true; } return false; };
  W.SiriusUbicacion = U;
})();
