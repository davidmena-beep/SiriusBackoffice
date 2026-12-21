// SIRIUS · Administración › Normas y amenazas (v1.0 · etapa RG-15a · SQL 247 · 20/12/2026).
// Una tarjeta por fuente de rpc('normas_versiones'): nombre, versión vigente con su insignia, amenaza que respalda y su texto; la tabla de versiones
// (versión · filas de la tabla · lecturas del mapa · estado) con «Descargar CSV» (rpc('normas_filas', { p_fuente, p_version })) y el historial de cargas
// (versión · archivo · estado · fecha · motivo).
// «Cargar versión nueva» (solo el Administrador; los demás roles internos consultan): nombre de la versión y archivo CSV (separador ; o , detectado, UTF-8 con o sin
// BOM, coma o punto decimal; encabezados POBLACIÓN · PARROQUIA · CANTÓN · PROVINCIA · Z y, opcionales, COD_CANTON · COD_PARROQUIA · TEXTO_ORIGINAL, con o sin
// tildes y en cualquier orden) → «Validar» = rpc('normas_validar', { p: { fuente, version, archivo, filas } }), que no cambia nada (deja la carga «Validada»).
// El informe: indicadores (filas, cruzadas por parroquia, solo cantón, sin cruce, factor fuera de la tabla, duplicados), «Frente a la versión X: suben · bajan ·
// nuevas · ya no están» con la tabla de cambios y la lista de problemas. Publicable: «Publicar» pide el motivo (10 caracteres o más) y llama a
// rpc('normas_publicar', { p_carga, p_motivo }); termina con «Publicada: n filas · n lecturas del mapa heredadas · n parroquias con zona» y recarga.
// No publicable: «Corrige el archivo y vuelve a validar» con «Descargar problemas (CSV)».
// CSV de descarga: POBLACIÓN;PARROQUIA;CANTÓN;PROVINCIA;Z;COD_CANTON;COD_PARROQUIA;ORIGEN;CONFIANZA, UTF-8 con BOM, punto y coma y coma decimal (se puede volver a cargar).
// Nada quemado: fuentes, versiones, zonas y textos salen de la base y de SIRIUS_NORMAS (nombres de las amenazas). Sin la conexión, la base simulada
// (W.SIRIUS_CX_NORMAS, datos-cx-rg15a.js) en sus escenas.
// SiriusNormas (props: rol, usuario, puede). W.SiriusNormasCsv: leer(texto) y escribir(filas) para las pruebas.
(function () {
  'use strict';
  const W = window; if (W.SiriusNormas) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const sd = (x) => String(x == null ? '' : x);
  // ---------- Conexión ----------
  const CX = () => { const X = W.SIRIUS_CONEXION; if (X && X.activo === true && !X.simulada && typeof X.rpc === 'function') return X; const S = W.SIRIUS_CX_NORMAS; return S && typeof S.rpc === 'function' ? S : null; };
  const datos = (r) => (r && typeof r === 'object' && ('data' in r || 'error' in r) ? (r.error ? { error: sd(r.error.message || r.error.mensaje || r.error) || 'La base no respondió.' } : r.data) : r);
  const rpc = (n, p) => { const c = CX(); if (!c) return Promise.resolve({ error: 'Sin conexión con la base.' }); return Promise.resolve().then(() => c.rpc(n, p)).then(datos, (e) => ({ error: sd(e && (e.message || e.mensaje || e)) || 'La base no respondió.' })); };
  const normasCfg = () => { const X = W.SIRIUS_CONEXION || {}; return W.SIRIUS_NORMAS || (X.configuracion || {}).SIRIUS_NORMAS || null; };
  const amenazaNom = (id) => { const N = normasCfg() || {}, L = Array.isArray(N.amenazas) ? N.amenazas : [], a = L.find((x) => x && x.id === id); return a ? sd(a.nombre) : sd(id); };
  // ---------- Formatos ----------
  const miles = (n) => { const v = Number(n); return isFinite(v) ? Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : sd(n); };
  const factor = (z) => { const v = Number(z); return z == null || z === '' || !isFinite(v) ? '—' : v.toFixed(2).replace('.', ','); };
  const fecha = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(sd(s)); return m ? m[3] + '/' + m[2] + '/' + m[1] : sd(s) || '—'; };
  const pl = (n, s, p) => miles(n) + ' ' + (Number(n) === 1 ? s : p);
  // ---------- CSV ----------
  const llano = (s) => sd(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[\s-]+/g, '_').replace(/^_+|_+$/g, '');
  const COLS = { POBLACION: 'poblacion', PARROQUIA: 'parroquia', CANTON: 'canton', PROVINCIA: 'provincia', Z: 'z', COD_CANTON: 'cod_canton', COD_PARROQUIA: 'cod_parroquia', TEXTO_ORIGINAL: 'texto' };
  const OBLIG = [['poblacion', 'POBLACIÓN'], ['parroquia', 'PARROQUIA'], ['canton', 'CANTÓN'], ['provincia', 'PROVINCIA'], ['z', 'Z']];
  const partir = (linea, sep) => { const out = []; let cur = '', q = false; for (let i = 0; i < linea.length; i++) { const c = linea[i];
    if (q) { if (c === '"') { if (linea[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; } else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ''; } else cur += c; }
    out.push(cur); return out; };
  const fuera = (linea, c) => { let n = 0, q = false; for (let i = 0; i < linea.length; i++) { if (linea[i] === '"') q = !q; else if (!q && linea[i] === c) n++; } return n; };
  const leer = (texto) => { let t = sd(texto); const bom = t.charCodeAt(0) === 0xFEFF; if (bom) t = t.slice(1);
    const lineas = t.split(/\r\n|\n|\r/); let i0 = 0; while (i0 < lineas.length && !lineas[i0].trim()) i0++;
    if (i0 >= lineas.length) return { error: 'El archivo está vacío.' };
    const cab = lineas[i0], sep = fuera(cab, ';') >= fuera(cab, ',') && fuera(cab, ';') > 0 ? ';' : ',', nombres = partir(cab, sep).map((x) => llano(x)), idx = {};
    nombres.forEach((n, i) => { const k = COLS[n] || (n === 'TEXTO' ? 'texto' : null); if (k && idx[k] == null) idx[k] = i; });
    const faltan = OBLIG.filter(([k]) => idx[k] == null).map(([, l]) => l); if (faltan.length) return { error: 'Faltan columnas: ' + faltan.join(', ') + '. Revisa el encabezado del archivo.', sep };
    const filas = []; let coma = 0, punto = 0;
    for (let i = i0 + 1; i < lineas.length; i++) { const L = lineas[i]; if (!L.trim()) continue; const v = partir(L, sep), r = { fila: i + 1 };
      Object.keys(idx).forEach((k) => { r[k] = sd(v[idx[k]]).trim(); }); if (!Object.keys(idx).some((k) => r[k])) continue;
      const zt = r.z; if (/,/.test(zt)) coma++; else if (/\./.test(zt)) punto++; const zn = Number(zt.replace(',', '.')); r.z = zt !== '' && isFinite(zn) ? zn : zt;
      ['cod_canton', 'cod_parroquia', 'texto'].forEach((k) => { if (r[k] === '') delete r[k]; }); filas.push(r); }
    return { filas, sep, bom, decimal: coma >= punto ? (coma ? 'coma' : '') : 'punto', columnas: Object.keys(idx) }; };
  const celda = (x) => { const s = sd(x); return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const CAB = ['POBLACIÓN', 'PARROQUIA', 'CANTÓN', 'PROVINCIA', 'Z', 'COD_CANTON', 'COD_PARROQUIA', 'ORIGEN', 'CONFIANZA'];
  const escribir = (filas) => '\uFEFF' + [CAB.join(';')].concat((filas || []).map((r) => [r.poblacion, r.parroquia, r.canton, r.provincia, r.z == null || r.z === '' ? '' : isFinite(Number(r.z)) ? factor(r.z) : r.z, r.cod_canton, r.cod_parroquia, r.origen, r.confianza].map(celda).join(';'))).join('\r\n') + '\r\n';
  const motivoDe = (p) => [p.cruce === 'ninguno' ? 'Sin cruce' : p.cruce === 'canton' ? 'Solo cantón' : '', p.z_ok === false ? 'Factor fuera de la tabla' : '', p.duplicada ? 'Duplicada' : ''].filter(Boolean);
  const escribirProblemas = (L) => '\uFEFF' + ['FILA;POBLACIÓN;PARROQUIA;CANTÓN;PROVINCIA;Z;MOTIVO'].concat((L || []).map((p) => [p.fila, p.poblacion, p.parroquia, p.canton, p.provincia, typeof p.z === 'number' ? factor(p.z) : p.z, motivoDe(p).join(' · ')].map(celda).join(';'))).join('\r\n') + '\r\n';
  const bajar = (nombre, texto) => { try { const b = new Blob([texto], { type: 'text/csv;charset=utf-8' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500); return true; } catch (e) { return false; } };
  const archivoDe = (fuente, version, sufijo) => sd(fuente).replace(/[^A-Za-z0-9-]+/g, '-') + '_' + sd(version).replace(/[^A-Za-z0-9-]+/g, '-') + (sufijo || '') + '.csv';
  W.SiriusNormasCsv = { leer, escribir, escribirProblemas };
  // ---------- Estilos ----------
  const TXT = { fontSize: 14, lineHeight: 1.45, color: 'var(--text-body)' }, MUT = { fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' };
  const H2 = { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.25, color: 'var(--text-strong)' }, H3 = { margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' };
  const VERDE = 'var(--green-500, #4C8C1E)', AMBAR = 'var(--gold-500, #C99A06)', ROJO = 'var(--color-danger, #9E1B0E)';
  const CSS = '.snm{display:flex;flex-direction:column;gap:20px;font-family:var(--font-brand);min-width:0}' +
    '.snm-cab{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
    '.snm-card{display:flex;flex-direction:column;gap:18px;padding:20px 22px;border:1px solid var(--border-subtle);border-radius:var(--radius-md);background:#FFFFFF;min-width:0}' +
    '.snm-ch{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '.snm-tw{overflow-x:auto;border:1px solid var(--border-subtle);border-radius:var(--radius-md)}' +
    '.snm-t{width:100%;border-collapse:collapse;table-layout:auto;font-size:14px;color:var(--text-body)}' +
    '.snm-t th{text-align:left;font-size:13px;font-weight:700;color:var(--text-strong);background:var(--blue-100,#F1F5FF);padding:10px 12px;white-space:nowrap}' +
    '.snm-t td{padding:10px 12px;border-top:1px solid var(--border-subtle);vertical-align:top}' +
    '.snm-t td.n,.snm-t th.n{text-align:right;font-variant-numeric:tabular-nums}' +
    '.snm-panel{display:flex;flex-direction:column;gap:16px;padding:18px;border:1.5px solid var(--color-brand);border-radius:var(--radius-md);background:var(--surface-subtle,#F7F9FC)}' +
    '.snm-form{display:grid;grid-template-columns:minmax(160px,220px) minmax(0,1fr) auto;gap:12px;align-items:end}@media (max-width:1199px){.snm-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}' +
    '.snm-ind{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}@media (max-width:1199px){.snm-ind{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '.snm-i{display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:14px 16px;border:1px solid var(--border-subtle);border-top-width:4px;border-radius:var(--radius-md);background:#FFFFFF;min-width:0}' +
    '.snm-in{width:100%;min-width:0;height:40px;padding:0 10px;border:1.5px solid var(--input-outlined-border);border-radius:var(--radius-sm);background:#FFFFFF;font-family:var(--font-brand);font-size:14px;color:var(--text-strong);box-sizing:border-box}' +
    '.snm-in:focus,.snm-ta:focus{border-color:var(--color-brand);outline:none;box-shadow:0 0 0 3px var(--cyan-100)}' +
    '.snm-ta{width:100%;min-width:0;padding:8px 10px;border:1.5px solid var(--input-outlined-border);border-radius:var(--radius-sm);background:#FFFFFF;font-family:var(--font-brand);font-size:14px;line-height:1.45;color:var(--text-strong);resize:vertical;box-sizing:border-box}' +
    '.snm-file{position:relative;display:flex;align-items:center;gap:10px;min-width:0;height:40px;padding:0 4px 0 10px;border:1.5px dashed var(--input-outlined-border);border-radius:var(--radius-sm);background:#FFFFFF}' +
    '.snm-file:focus-within{border-color:var(--color-brand);box-shadow:0 0 0 3px var(--cyan-100)}' +
    '.snm-file input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}' +
    '.snm-lab{font-size:13px;font-weight:700;color:var(--text-strong)}' +
    '.snm-up{color:' + ROJO + ';font-weight:700}.snm-down{color:' + VERDE + ';font-weight:700}' +
    '.snm-ell{display:block;max-width:420px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
  const estiloUna = () => { if (document.getElementById('snm-estilo')) return; const st = document.createElement('style'); st.id = 'snm-estilo'; st.textContent = CSS; document.head.appendChild(st); };
  const tonoEstado = (e) => { const s = sd(e).toLowerCase(); return /vigente|publicad/.test(s) ? 'success' : /validad/.test(s) ? 'brand' : /problema|rechaz|error/.test(s) ? 'danger' : /pendiente|cargad/.test(s) ? 'warning' : 'neutral'; };
  const badge = (t, tone, attrs) => { const DS = NS(); return DS.Badge ? h('span', Object.assign({ style: { display: 'inline-flex', flex: '0 0 auto' } }, attrs || {}), h(DS.Badge, { tone: tone || 'neutral' }, t)) : h('span', attrs || {}, t); };

  // ---------- Informe de la validación ----------
  function Informe(p) { const inf = p.inf || {}, DS = NS(), MAX_C = 60, MAX_P = 100;
    const ind = (k, l, n, color, bloquea) => h('div', { key: k, className: 'snm-i', 'data-normas-ind': k, style: { borderTopColor: color } },
      h('span', { style: Object.assign({}, MUT, { fontSize: 13 }) }, l),
      h('strong', { style: { fontSize: 24, lineHeight: 1.15, fontVariantNumeric: 'tabular-nums', color: bloquea && Number(n) > 0 ? ROJO : 'var(--text-strong)' } }, miles(n || 0)));
    const cambios = Array.isArray(inf.cambios) ? inf.cambios : [], probs = Array.isArray(inf.problemas) ? inf.problemas : [];
    const flecha = (c) => c.antes == null ? badge('Nueva', 'brand') : c.despues == null ? badge('Ya no está', 'neutral') : Number(c.despues) > Number(c.antes) ? h('span', { className: 'snm-up', 'aria-label': 'Sube' }, '↑ sube') : h('span', { className: 'snm-down', 'aria-label': 'Baja' }, '↓ baja');
    const tonoMot = (m) => m === 'Solo cantón' ? 'warning' : 'danger';
    return h('section', { 'aria-label': 'Informe de la validación', 'data-normas-informe': '', style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      h('div', { className: 'snm-ind', role: 'group', 'aria-label': 'Indicadores de la validación' },
        ind('filas', 'Filas del archivo', inf.filas, 'var(--blue-700, #0033A1)'),
        ind('parroquia', 'Cruzadas por parroquia', inf.parroquia, VERDE),
        ind('soloCanton', 'Solo cantón', inf.soloCanton, AMBAR),
        ind('sinCruce', 'Sin cruce', inf.sinCruce, ROJO, true),
        ind('factor', 'Factor fuera de la tabla', inf.factorFueraDeTabla, ROJO, true),
        ind('duplicados', 'Duplicados', inf.duplicados, ROJO, true)),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h('h4', { style: H3, 'data-normas-frente': '' }, 'Frente a la versión ' + sd(inf.frenteA || '—') + ': suben ' + miles(inf.suben || 0) + ' · bajan ' + miles(inf.bajan || 0) + ' · nuevas ' + miles(inf.nuevas || 0) + ' · ya no están ' + miles(inf.sinFila || 0)),
        cambios.length ? h('div', { className: 'snm-tw' }, h('table', { className: 'snm-t', 'data-normas-cambios': '' },
          h('colgroup', null, h('col', { style: { width: '32%' } }), h('col', { style: { width: '32%' } }), h('col', { style: { width: '9%' } }), h('col', { style: { width: '4%' } }), h('col', { style: { width: '9%' } }), h('col', { style: { width: '14%' } })),
          h('thead', null, h('tr', null, h('th', null, 'Parroquia'), h('th', null, 'Cantón'), h('th', { className: 'n' }, 'Antes'), h('th', { 'aria-hidden': 'true' }, ''), h('th', { className: 'n' }, 'Después'), h('th', null, 'Cambio'))),
          h('tbody', null, cambios.slice(0, MAX_C).map((c, i) => h('tr', { key: (c.cod_parroquia || '') + i },
            h('td', null, sd(c.parroquia)), h('td', null, sd(c.canton)), h('td', { className: 'n' }, factor(c.antes)), h('td', { 'aria-hidden': 'true', style: { color: 'var(--text-muted)', textAlign: 'center', padding: '10px 0' } }, '→'),
            h('td', { className: 'n', style: { fontWeight: 700, color: c.antes != null && c.despues != null ? (Number(c.despues) > Number(c.antes) ? ROJO : VERDE) : 'var(--text-strong)' } }, factor(c.despues)), h('td', null, flecha(c))))))) : h('span', { style: MUT }, 'Ningún factor cambia frente a la versión vigente.'),
        cambios.length > MAX_C ? h('span', { style: MUT }, 'Se muestran ' + MAX_C + ' de ' + miles(cambios.length) + ' cambios.') : null),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h('h4', { style: H3 }, probs.length ? 'Problemas (' + miles(probs.length) + ')' : 'Problemas'),
        probs.length ? h('div', { className: 'snm-tw' }, h('table', { className: 'snm-t', 'data-normas-problemas': '' },
          h('thead', null, h('tr', null, h('th', { className: 'n' }, 'N.º de fila'), h('th', null, 'Texto'), h('th', null, 'Motivo'))),
          h('tbody', null, probs.slice(0, MAX_P).map((x, i) => h('tr', { key: sd(x.fila) + '-' + i, 'data-normas-problema': motivoDe(x).join('|') },
            h('td', { className: 'n' }, miles(x.fila)), h('td', { style: { overflowWrap: 'anywhere' } }, sd(x.texto) || '—'),
            h('td', null, h('span', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } }, motivoDe(x).map((m) => badge(m, tonoMot(m), { key: m }))))))))) : h('span', { style: MUT, 'data-normas-sin-problemas': '' }, 'Ningún problema: todas las filas cruzan con una parroquia y su factor está en la tabla.'),
        probs.length > MAX_P ? h('span', { style: MUT }, 'Se muestran ' + MAX_P + ' de ' + miles(probs.length) + ' problemas; «Descargar problemas (CSV)» los trae todos.') : null)); }

  // ---------- Panel «Cargar versión nueva» ----------
  function Cargar(p) { const RR = R(), DS = NS(), f = p.fuente, [ver, setVer] = RR.useState(''), [arch, setArch] = RR.useState(null), [leyendo, setLeyendo] = RR.useState(false),
      [val, setVal] = RR.useState(null), [estado, setEstado] = RR.useState(''), [err, setErr] = RR.useState(''), [pidiendo, setPidiendo] = RR.useState(false), [motivo, setMotivo] = RR.useState(''), [errM, setErrM] = RR.useState('');
    const idV = 'snm-ver-' + f.fuente, idA = 'snm-arch-' + f.fuente, idM = 'snm-mot-' + f.fuente, verRef = RR.useRef(null);
    RR.useEffect(() => { if (verRef.current) verRef.current.focus(); }, []);
    const elegir = (ev) => { const fi = ev.target.files && ev.target.files[0]; setVal(null); setErr(''); setPidiendo(false); if (!fi) { setArch(null); return; } setLeyendo(true);
      const rd = new FileReader(); rd.onload = () => { let tx = ''; try { tx = new TextDecoder('utf-8', { ignoreBOM: true }).decode(rd.result); } catch (e) { tx = ''; } /* ignoreBOM: el BOM queda en el texto para decir si lo trae */ const L = leer(tx); setLeyendo(false); setArch({ nombre: fi.name, L }); }; rd.onerror = () => { setLeyendo(false); setArch({ nombre: fi.name, L: { error: 'No se pudo leer el archivo.' } }); }; rd.readAsArrayBuffer(fi); };
    const verT = ver.trim(), dup = (f.versiones || []).some((v) => sd(v.version) === verT);
    const porQue = estado === 'validando' ? 'Validando…' : !verT ? 'Escribe el nombre de la versión' : dup ? 'Ya hay una versión ' + verT + '; usa otro nombre' : !arch ? 'Elige el archivo CSV' : arch.L.error ? 'Corrige el archivo' : !arch.L.filas.length ? 'El archivo no tiene filas' : undefined;
    const validar = () => { if (porQue) return; setEstado('validando'); setErr(''); setVal(null); setPidiendo(false);
      rpc('normas_validar', { p: { fuente: f.fuente, version: verT, archivo: arch.nombre, filas: arch.L.filas } }).then((r) => { setEstado('');
        if (!r || r.error || r.ok === false) { setErr(sd((r && (r.mensaje || r.error)) || 'La base no validó el archivo.')); return; } setVal(r); if (p.onValidada) p.onValidada(); }); };
    const publicar = () => { const m = motivo.trim(); if (m.length < 10) { setErrM('El motivo debe tener 10 caracteres o más.'); return; } setErrM(''); setEstado('publicando');
      rpc('normas_publicar', { p_carga: val.carga, p_motivo: m }).then((r) => { setEstado('');
        if (!r || r.error || r.ok === false) { setErrM(sd((r && (r.mensaje || r.error)) || 'La base no publicó la versión.')); return; }
        const ap = r.aplicada || {}; p.onPublicada('Publicada: ' + pl(r.filas, 'fila', 'filas') + ' · ' + pl(r.heredadasDelMapa || 0, 'lectura del mapa heredada', 'lecturas del mapa heredadas') + ' · ' + pl(ap.parroquias || 0, 'parroquia con zona', 'parroquias con zona'), r.version || verT); }); };
    const inf = val && val.informe, L = arch && arch.L;
    const leido = L && !L.error ? pl(L.filas.length, 'fila leída', 'filas leídas') + ' · separador «' + L.sep + '»' + (L.decimal ? ' · decimales con ' + L.decimal : '') + ' · UTF-8 ' + (L.bom ? 'con BOM' : 'sin BOM') : '';
    return h('section', { className: 'snm-panel', 'aria-labelledby': 'snm-cp-' + f.fuente, 'data-normas-cargar': f.fuente },
      h('div', { className: 'snm-ch' }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
        h('h3', { id: 'snm-cp-' + f.fuente, style: H3 }, 'Cargar versión nueva de ' + sd(f.fuente)),
        h('span', { style: MUT }, 'Validar no cambia nada en la base: solo deja la carga como «Validada». La versión vigente sigue mandando hasta que publiques.')),
        DS.Button ? h(DS.Button, { variant: 'ghost', size: 'sm', onClick: p.onCerrar, 'data-normas-cerrar': '' }, 'Cerrar') : null),
      h('div', { className: 'snm-form' },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } }, h('label', { htmlFor: idV, className: 'snm-lab' }, 'Versión'),
          h('input', { id: idV, ref: verRef, className: 'snm-in', value: ver, placeholder: 'Ej. 2026', 'aria-required': 'true', 'aria-invalid': dup ? 'true' : 'false', 'aria-describedby': idV + '-a', onChange: (e) => { setVer(e.target.value); setVal(null); setPidiendo(false); }, 'data-normas-version': '' }),
          h('span', { id: idV + '-a', style: Object.assign({}, MUT, dup ? { color: ROJO } : {}) }, dup ? 'Ya hay una versión ' + verT + '.' : 'Obligatorio; así se verá en la fuente.')),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } }, h('label', { htmlFor: idA, className: 'snm-lab' }, 'Archivo CSV'),
          h('div', { className: 'snm-file' }, h('span', { style: Object.assign({}, TXT, { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: arch ? 'var(--text-strong)' : 'var(--text-muted)' }) }, leyendo ? 'Leyendo…' : arch ? arch.nombre : 'Elige o arrastra el archivo'),
            h('span', { 'aria-hidden': 'true', style: { flex: '0 0 auto', padding: '6px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--blue-100,#F1F5FF)', color: 'var(--color-brand)', fontSize: 13, fontWeight: 700 } }, 'Elegir archivo'),
            h('input', { id: idA, type: 'file', accept: '.csv,text/csv', onChange: elegir, 'aria-describedby': idA + '-a', 'data-normas-archivo': '' })),
          h('span', { id: idA + '-a', style: Object.assign({}, MUT, L && L.error ? { color: ROJO } : {}), 'data-normas-leido': '' }, L && L.error ? L.error : leido || 'POBLACIÓN · PARROQUIA · CANTÓN · PROVINCIA · Z; opcionales COD_CANTON · COD_PARROQUIA · TEXTO_ORIGINAL. Separador ; o , y coma o punto decimal.')),
        h('div', { style: { paddingBottom: 22 } }, DS.Button ? h(DS.Button, { variant: 'primary', onClick: validar, unavailableReason: porQue, 'data-normas-validar': '' }, estado === 'validando' ? 'Validando…' : 'Validar') : null)),
      err ? (DS.Alert ? h(DS.Alert, { tone: 'danger', size: 'sm', title: 'No se pudo validar' }, err) : h('p', { role: 'alert' }, err)) : null,
      inf ? h(Informe, { inf }) : null,
      inf && inf.publicable ? h('div', { 'data-normas-publicable': '', style: { display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4, borderTop: '1px solid var(--border-subtle)' } },
        DS.Alert ? h(DS.Alert, { tone: 'success', size: 'sm', title: 'Se puede publicar' }, 'Al publicar, la versión ' + verT + ' queda vigente y la ' + sd(inf.frenteA || 'anterior') + ' pasa a histórica.') : null,
        pidiendo ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 640 } }, h('label', { htmlFor: idM, className: 'snm-lab' }, 'Motivo de la publicación'),
          h('textarea', { id: idM, className: 'snm-ta', rows: 2, value: motivo, autoFocus: true, placeholder: 'Ej. Actualización de la tabla 16', 'aria-invalid': errM ? 'true' : 'false', 'aria-describedby': idM + '-a', onChange: (e) => { setMotivo(e.target.value); if (errM) setErrM(''); }, 'data-normas-motivo': '' }),
          h('span', { id: idM + '-a', role: errM ? 'alert' : undefined, style: Object.assign({}, MUT, errM ? { color: ROJO } : {}) }, errM || 'Mínimo 10 caracteres; queda en el historial de cargas.'),
          h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
            DS.Button ? h(DS.Button, { variant: 'primary', onClick: publicar, unavailableReason: estado === 'publicando' ? 'Publicando…' : motivo.trim().length < 10 ? 'Escribe el motivo (10 caracteres o más)' : undefined, 'data-normas-confirmar': '' }, estado === 'publicando' ? 'Publicando…' : 'Publicar la versión ' + verT) : null,
            DS.Button ? h(DS.Button, { variant: 'ghost', onClick: () => { setPidiendo(false); setErrM(''); } }, 'Cancelar') : null))
          : h('div', null, DS.Button ? h(DS.Button, { variant: 'primary', onClick: () => setPidiendo(true), 'data-normas-publicar': '' }, 'Publicar') : null)) : null,
      inf && !inf.publicable ? h('div', { 'data-normas-no-publicable': '', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        DS.Alert ? h(DS.Alert, { tone: 'danger', title: 'Corrige el archivo y vuelve a validar', action: DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => bajar(archivoDe(f.fuente, verT, '_problemas'), escribirProblemas(inf.problemas)), 'data-normas-bajar-problemas': '' }, 'Descargar problemas (CSV)') : null },
          'Las filas sin cruce, con el factor fuera de la tabla o duplicadas impiden publicar. Las de «solo cantón» se avisan pero no bloquean.') : null) : null); }

  // ---------- Pantalla ----------
  function SiriusNormas(props) { const RR = R(); if (!RR) return null; const DS = NS(), puede = props.puede === true || props.puede === 'true';
    const [lista, setLista] = RR.useState(null), [err, setErr] = RR.useState(''), [abierta, setAbierta] = RR.useState(''), [aviso, setAviso] = RR.useState(null), [bajando, setBajando] = RR.useState('');
    RR.useEffect(() => { estiloUna(); }, []);
    const cargar = RR.useCallback(() => rpc('normas_versiones', {}).then((r) => { if (!r || r.error) { setErr(sd((r && r.error) || 'La base no respondió.')); setLista([]); return; } setErr(''); setLista(Array.isArray(r) ? r : []); }), []);
    RR.useEffect(() => { cargar(); }, [cargar]);
    const descargar = (f, v) => { const k = f.fuente + '|' + v.version; setBajando(k);
      rpc('normas_filas', { p_fuente: f.fuente, p_version: v.version }).then((r) => { setBajando(''); if (!r || r.error || !Array.isArray(r)) { setAviso({ fuente: f.fuente, tone: 'danger', t: 'No se pudo descargar la versión ' + v.version + ': ' + sd((r && r.error) || 'la base no respondió.') }); return; }
        bajar(archivoDe(f.fuente, v.version), escribir(r)); }); };
    const tarjeta = (f) => { const vers = Array.isArray(f.versiones) ? f.versiones : [], cargas = Array.isArray(f.cargas) ? f.cargas : [], vig = sd(f.vigente || ((vers.find((v) => /vigente/i.test(v.estado)) || {}).version) || ''), av = aviso && aviso.fuente === f.fuente ? aviso : null;
      return h('section', { key: f.fuente, className: 'snm-card', 'aria-labelledby': 'snm-f-' + f.fuente, 'data-normas-fuente': f.fuente },
        h('div', { className: 'snm-ch' },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, flex: '1 1 420px' } },
            h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } }, h('h2', { id: 'snm-f-' + f.fuente, style: H2 }, sd(f.nombre || f.fuente)),
              vig ? badge('Vigente ' + vig, 'success', { 'data-normas-vigente': vig }) : badge('Sin versión vigente', 'warning')),
            h('span', { style: TXT }, h('strong', { style: { color: 'var(--text-strong)' } }, 'Respalda: '), 'amenaza ' + amenazaNom(f.amenaza).toLowerCase()),
            f.texto ? h('span', { style: MUT, 'data-normas-texto': '' }, sd(f.texto)) : null),
          puede && abierta !== f.fuente && DS.Button ? h(DS.Button, { variant: 'primary', onClick: () => { setAbierta(f.fuente); setAviso(null); }, 'data-normas-nueva': f.fuente }, 'Cargar versión nueva') : null),
        av ? (DS.Alert ? h(DS.Alert, { tone: av.tone, title: av.t, onClose: () => setAviso(null), live: 'polite' }) : h('p', { role: 'status' }, av.t)) : null,
        puede && abierta === f.fuente ? h(Cargar, { fuente: f, onCerrar: () => setAbierta(''), onValidada: cargar, onPublicada: (t) => { setAbierta(''); setAviso({ fuente: f.fuente, tone: 'success', t }); cargar(); } }) : null,
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } }, h('h3', { style: H3 }, 'Versiones'),
          vers.length ? h('div', { className: 'snm-tw' }, h('table', { className: 'snm-t', 'data-normas-versiones': '' },
            h('thead', null, h('tr', null, h('th', null, 'Versión'), h('th', { className: 'n' }, 'Filas de la tabla'), h('th', { className: 'n' }, 'Lecturas del mapa'), h('th', null, 'Estado'), h('th', null, h('span', { className: 'sr-only', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Acciones')))),
            h('tbody', null, vers.map((v) => { const k = f.fuente + '|' + v.version; return h('tr', { key: sd(v.version), 'data-normas-ver': sd(v.version) },
              h('td', { style: { fontWeight: 700, color: 'var(--text-strong)' } }, sd(v.version)), h('td', { className: 'n' }, miles(v.tabla != null ? v.tabla : v.filas)), h('td', { className: 'n' }, miles(v.mapa || 0)),
              h('td', null, badge(sd(v.estado), tonoEstado(v.estado))),
              h('td', { style: { textAlign: 'right' } }, DS.Button ? h(DS.Button, { variant: 'secondary', size: 'sm', onClick: () => descargar(f, v), unavailableReason: bajando === k ? 'Descargando…' : undefined, 'aria-label': 'Descargar CSV de la versión ' + v.version, 'data-normas-bajar': sd(v.version) }, bajando === k ? 'Descargando…' : 'Descargar CSV') : null)); })))) : h('span', { style: MUT }, 'Sin versiones cargadas.')),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } }, h('h3', { style: H3 }, 'Historial de cargas'),
          cargas.length ? h('div', { className: 'snm-tw' }, h('table', { className: 'snm-t', 'data-normas-cargas': '' },
            h('thead', null, h('tr', null, h('th', null, 'Versión'), h('th', null, 'Archivo'), h('th', null, 'Estado'), h('th', null, 'Fecha'), h('th', null, 'Motivo'))),
            h('tbody', null, cargas.map((c, i) => h('tr', { key: sd(c.carga) + i, 'data-normas-carga': sd(c.carga) },
              h('td', { style: { fontWeight: 700, color: 'var(--text-strong)' } }, sd(c.version)), h('td', null, h('span', { className: 'snm-ell', style: { maxWidth: 280 }, title: sd(c.archivo) }, sd(c.archivo) || '—')),
              h('td', null, badge(sd(c.estado), tonoEstado(c.estado))), h('td', { style: { whiteSpace: 'nowrap' } }, fecha(c.publicado || c.creado)), h('td', null, sd(c.motivo) || h('span', { style: MUT }, c.publicado ? '—' : 'Sin publicar'))))))) : h('span', { style: MUT }, 'Sin cargas.'))); };
    return h('div', { className: 'snm', 'data-normas': '', 'data-lectura': puede ? '0' : '1' },
      h('div', { className: 'snm-cab' }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0, maxWidth: 820 } },
        h('h1', { style: { fontWeight: 300, fontSize: 44, lineHeight: 1, color: 'var(--text-strong)', margin: 0 } }, 'Normas y amenazas'),
        h('p', { style: Object.assign({}, TXT, { margin: 0, fontSize: 15 }) }, 'Las normas que respaldan los campos de «Contexto externo» (como la zona sísmica). Cada versión se carga desde un CSV, se valida contra las parroquias y se publica con su motivo; el informe usa siempre la vigente.'),
        puede ? null : h('span', { style: MUT, 'data-normas-solo-lectura': '' }, 'Solo lectura: solo el Administrador carga, valida y publica versiones.'))),
      err ? (DS.Alert ? h(DS.Alert, { tone: 'warning', title: 'No se pudieron leer las normas' }, err) : h('p', { role: 'alert' }, err)) : null,
      lista == null ? h('span', { style: MUT, role: 'status' }, 'Cargando las normas…') : !lista.length && !err ? h('span', { style: MUT }, 'La base no tiene normas cargadas.') : null,
      (lista || []).map(tarjeta)); }
  W.SiriusNormas = SiriusNormas;
})();
