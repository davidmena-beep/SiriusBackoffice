// SIRIUS · CO-1 (aprobado por David) · Enlaces de coordinación: un solo modal «Enlace enviado» y el Historial del caso con el enlace de cada envío.
// 1) SiriusEnlaceEnviado.abrir(d): modal de 760 px. Variante enlace: a la izquierda el mensaje enviado por canal (pestañas solo de los canales usados) y «Para»;
//    a la derecha el enlace completo (monoespaciado), «Copiar enlace» (principal) y «Copiar mensaje», con tipo, estado, vence, canales y a cuál reemplazó.
//    Sin dirección en la respuesta: «La base no devolvió la dirección del enlace», sin botón. Variante cita (Presencial o Virtual guiada agendada): la cita,
//    el recuadro del inspector y el mensaje enviado, sin la columna del enlace. Pie: «Ver en el historial», «Ver en la Agenda» (cita) y «Listo».
//    d = { titulo, descripcion, canales: [{ canal, para, texto }], enlace: { url, tipo, estado, vence, canales, reemplazo } | null, sinUrl, cita: { filas: [[etiqueta, valor]],
//    inspector, nota, enlace: { url, tipo, estado, vence } } | null, onHistorial, onAgenda, extra: { label, fn } }.
// V-5e (10/12/2026): en la variante cita, si cita.enlace trae url (Virtual guiada o cualquier modalidad con enlace), bajo la cita y el inspector va «Enlace del cliente»:
//    la dirección en monoespaciado, «Copiar enlace del cliente» (principal, id seenv-copiar) con el aviso «Enlace copiado» y su tipo, estado y vence. «Copiar mensaje» se mantiene.
// 2) SiriusHistorialCaso (componente) y SiriusEnlaceEnviado.historial({ casoId, eventos: () => [...], filtro }): el panel lateral «Historial del caso» con filtros
//    Todo · Enlaces · Contacto · Estados. Cada evento { fecha, evento, usuario, enlace } con enlace = { url, tipo, estado, vigente, vence, canales, visita, reenvio, original }
//    muestra su enlace y su estado: «Copiar» solo si está vigente; «Reemplazado», «Vencido» o «Completado» sin copiar; un reenvío dice «Mismo enlace que el envío de las hh:mm».
//    Sin enlace, el evento se ve como antes.
// CO-5 (10/12/2026): 3) SiriusEnlaceCliente (componente): el bloque «Enlace del cliente» que comparten la cita del modal, la tarjeta de la visita Virtual guiada
//    (SiriusVisitaVirtual) y la de Autoinspección en Coordinación: la dirección en monoespaciado, «Copiar enlace del cliente» (principal) con el aviso «Enlace copiado»,
//    y tipo (si conTipo), estado (chip) y vence. props: { url, tipo, estado, vence, titulo, conTipo, pendiente, idBoton, msg, onMsg, onCopiado, caja (con borde, en las tarjetas), idCarta }. Con pendiente y sin url:
//    «Generando el enlace…». En la cita, cita.enlacePend = true pinta ese aviso; SiriusEnlaceEnviado.actualizar(fn) cambia los datos del modal abierto sin cerrarlo.
(function () {
  'use strict';
  var W = window; if (W.SiriusEnlaceEnviado && W.SiriusEnlaceEnviado.__v) return;
  // HF-1: React se lee al usarlo (support.js lo carga de forma asíncrona); el módulo no lo toca al cargar.
  var R = function () { return W.React; }, h = function () { var r = W.React; return r.createElement.apply(r, arguments); };
  var NS = function () { return W.AseguradoraDelSurDesignSystem_4fbf29 || {}; };
  var T = { strong: 'var(--text-strong)', body: 'var(--text-body)', muted: 'var(--text-muted)' }, nw = { whiteSpace: 'nowrap' };
  var MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  var NOM = { whatsapp: 'WhatsApp', sms: 'SMS', correo: 'Correo' };
  function nomCanal(c) { return NOM[String(c || '').toLowerCase()] || String(c || ''); }
  function lista(L) { L = (L || []).filter(Boolean); return L.length < 2 ? (L[0] || '') : L.slice(0, -1).join(', ') + ' y ' + L[L.length - 1]; }
  // El texto de cada canal a partir del mensaje: el correo lleva su asunto; el SMS, la nota del enlace corto (como la vista previa de Coordinar visita).
  function textoCanal(txt, canal, asunto) { var c = nomCanal(canal); return c === 'Correo' ? 'Asunto: ' + (asunto || 'Aseguradora del Sur') + '\n\n' + txt : c === 'SMS' ? txt + '\n\n(SMS: el enlace corto lo pone Genesis al enviar)' : txt; }
  function copiar(txt) {
    var viejo = function () { try { var t = document.createElement('textarea'); t.value = txt; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); var r = document.execCommand('copy'); document.body.removeChild(t); return !!r; } catch (e) { return false; } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).then(function () { return true; }, function () { return viejo(); }); } catch (e) { /* sin portapapeles */ }
    return Promise.resolve(viejo());
  }
  function css() { if (document.getElementById('sirius-enlace-enviado-css')) return; var st = document.createElement('style'); st.id = 'sirius-enlace-enviado-css';
    st.textContent = '.seenv-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}' +
      '@media (max-width:760px){.seenv-grid{grid-template-columns:minmax(0,1fr)}}' +
      '.seenv-tab{border:1.5px solid var(--border-default);border-radius:8px;background:#fff;height:30px;padding:0 10px;font:600 13.5px var(--font-brand);color:var(--text-strong);cursor:pointer;white-space:nowrap}' +
      '.seenv-tab[aria-selected="true"],.seenv-tab[aria-pressed="true"]{border-color:var(--color-brand);background:var(--cyan-100);font-weight:700}' +
      '.seenv-tab:focus-visible,.seenv-x:focus-visible{outline:none;box-shadow:0 0 0 3px var(--cyan-100);border-color:var(--color-brand)}' +
      '.seenv-x{width:36px;height:36px;border:none;background:transparent;border-radius:var(--radius-xs);cursor:pointer;color:var(--text-muted);font-size:18px}';
    document.head.appendChild(st); }
  function Insignia(p) { var B = NS().Badge, t = h('span', { style: nw }, p.children); return B ? h(B, { tone: p.tone || 'neutral' }, t) : h('span', { style: Object.assign({ padding: '2px 8px', borderRadius: 999, background: 'var(--surface-subtle)', fontSize: 12, fontWeight: 700 }, nw) }, p.children); }
  function Btn(p) { var B = NS().Button; if (B) return h(B, { variant: p.variant || 'secondary', size: p.size, onClick: p.onClick, id: p.id, 'aria-label': p.aria }, p.children);
    return h('button', { type: 'button', id: p.id, onClick: p.onClick, 'aria-label': p.aria }, p.children); }
  var TONO = { Vigente: 'success', 'En curso': 'brand', Generado: 'neutral', Enviado: 'brand', Abierto: 'brand', 'En la sala': 'brand', /* CO-5 */ Reemplazado: 'neutral', Invalidado: 'neutral', Vencido: 'warning', Completado: 'neutral', Usado: 'neutral', Revocado: 'danger' };
  function hora(s) { var t = /[T ](\d\d):(\d\d)/.exec(String(s || '')) || /· (\d\d):(\d\d)/.exec(String(s || '')) || /^(\d\d):(\d\d)$/.exec(String(s || '').trim()); return t ? t[1] + ':' + t[2] : ''; }
  function fechaCorta(s) { var m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)/.exec(String(s || '')); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) + ' · ' + m[4] + ':' + m[5] : String(s || ''); }

  // ---------- CO-5 · el bloque «Enlace del cliente» (una sola pieza para la cita del modal y las tarjetas de Virtual guiada y Autoinspección) ----------
  function EnlaceCliente(p) {
    var u0 = R().useState(''), msg = p.onMsg ? (p.msg || '') : u0[0], setMsg = p.onMsg || u0[1], url = p.url ? String(p.url) : '';
    var fila = function (k, v) { return v ? h('div', { key: k, style: { display: 'grid', gridTemplateColumns: '96px minmax(0,1fr)', gap: 8, alignItems: 'baseline' } }, h('dt', { style: { fontSize: 13, color: T.muted } }, k), h('dd', { style: { margin: 0, fontSize: 14, color: T.strong, overflowWrap: 'anywhere' } }, v)) : null; };
    var copiarUrl = function () { copiar(url).then(function (ok) { setMsg(ok ? 'Enlace copiado' : 'No se pudo copiar: selecciónalo y cópialo a mano.'); if (ok && p.onCopiado) p.onCopiado(url); }); };
    if (!url && !p.pendiente) return null;
    return h('div', { 'data-seenv-cita-enlace': url || 'pendiente', 'data-enlace-cliente': p.tipo || '', 'data-cc-enlace-cliente': p.idCarta || undefined, style: Object.assign({ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }, p.caja ? { padding: '12px 14px', borderRadius: 'var(--radius-md, 12px)', border: '1px solid var(--border-subtle)', background: '#fff' } : {}) }, // caja: en las tarjetas
      h('span', { style: { fontSize: 13, fontWeight: 700, color: T.strong } }, p.titulo || 'Enlace del cliente'),
      url ? h('code', { 'data-seenv-url': '', style: { display: 'block', padding: '10px 12px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#fff', fontFamily: MONO, fontSize: 13.5, lineHeight: 1.45, color: T.strong, overflowWrap: 'anywhere', wordBreak: 'break-all', userSelect: 'all' } }, url)
        : h('p', { role: 'status', 'aria-live': 'polite', 'data-seenv-generando': '', style: { margin: 0, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 14, color: T.body } }, 'Generando el enlace…'),
      url ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } }, h(Btn, { variant: 'primary', size: 'sm', onClick: copiarUrl, id: p.idBoton || undefined }, 'Copiar enlace del cliente'),
        h('span', { role: 'status', 'aria-live': 'polite', 'data-seenv-copiado': msg, style: { fontSize: 13.5, fontWeight: 600, color: /No se pudo/.test(msg) ? 'var(--color-danger)' : 'var(--color-success)', minHeight: 20 } }, msg)) : null,
      url ? h('dl', { style: { margin: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, p.conTipo ? fila('Tipo', p.tipo) : null, fila('Estado', p.estado ? h(Insignia, { tone: TONO[p.estado] || 'neutral' }, p.estado) : ''), fila('Vence', p.vence)) : null);
  }

  // ---------- Modal «Enlace enviado» ----------
  function Modal(p) {
    var d = p.datos || {}, CAN = (d.canales || []).filter(function (c) { return c && c.canal; }), ut = R().useState(0), tab = Math.min(ut[0], Math.max(0, CAN.length - 1)), setTab = ut[1];
    var uc = R().useState(''), msg = uc[0], setMsg = uc[1], M = W.SiriusModal; css();
    if (!M) return null;
    var c0 = CAN[tab] || { canal: '', para: '', texto: '' }, E = d.enlace || null, cita = d.cita || null, url = E && E.url ? String(E.url) : '', EC = cita && cita.enlace && cita.enlace.url ? cita.enlace : null, ECp = !!(cita && cita.enlacePend && !EC); // V-5e · CO-5: ECp = «Generando el enlace…»
    var hecho = function (q) { return function (ok) { setMsg(ok ? q : 'No se pudo copiar: selecciónalo y cópialo a mano.'); }; };
    var tabKey = function (e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); var n = (tab + (e.key === 'ArrowRight' ? 1 : CAN.length - 1)) % CAN.length; setTab(n); setTimeout(function () { var b = document.getElementById('seenv-t-' + n); if (b) b.focus(); }, 0); };
    var estado = h('span', { role: 'status', 'aria-live': 'polite', 'data-seenv-copiado': msg, style: { fontSize: 13.5, fontWeight: 600, color: /No se pudo/.test(msg) ? 'var(--color-danger)' : 'var(--color-success)', minHeight: 20 } }, msg);
    var copiarMsg = function () { copiar(c0.texto || '').then(hecho('Mensaje de ' + nomCanal(c0.canal) + ' copiado')); };
    var mensaje = h('section', { 'aria-label': 'Mensaje enviado', 'data-seenv-mensaje': '', style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } },
      h('span', { id: 'seenv-ml', style: { fontSize: 13, fontWeight: 700, color: T.strong } }, CAN.length > 1 ? 'Mensaje enviado · ' + CAN.length + ' canales' : 'Mensaje enviado'),
      CAN.length ? h('div', { role: 'tablist', 'aria-labelledby': 'seenv-ml', style: { display: 'flex', gap: 6, flexWrap: 'wrap' } }, CAN.map(function (c, k) { return h('button', { key: c.canal, type: 'button', role: 'tab', id: 'seenv-t-' + k, className: 'seenv-tab', 'aria-selected': k === tab ? 'true' : 'false', 'aria-controls': 'seenv-p', tabIndex: k === tab ? 0 : -1, 'data-seenv-tab': nomCanal(c.canal), onClick: function () { setTab(k); }, onKeyDown: tabKey }, nomCanal(c.canal)); })) : null,
      h('span', { 'data-seenv-para': '', style: { fontSize: 13, color: T.muted, overflowWrap: 'anywhere' } }, 'Para: ', h('b', { style: { color: T.body, fontWeight: 600 } }, c0.para || '—')),
      h('p', { id: 'seenv-p', role: CAN.length ? 'tabpanel' : undefined, 'aria-labelledby': CAN.length ? 'seenv-t-' + tab : undefined, tabIndex: 0, 'data-seenv-texto': nomCanal(c0.canal), style: { margin: 0, padding: '12px 14px', borderRadius: '12px 12px 12px 4px', background: 'var(--surface-subtle)', fontSize: 14.5, lineHeight: 1.5, color: T.strong, whiteSpace: 'pre-line', overflowWrap: 'anywhere', maxHeight: 320, overflowY: 'auto' } }, c0.texto || 'Sin mensaje'),
      cita ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } }, h(Btn, { variant: 'secondary', size: 'sm', onClick: copiarMsg, id: 'seenv-copiar-msg' }, 'Copiar mensaje'), EC ? null : estado) : null); // V-5e: con el enlace de la cita, el aviso va junto a «Copiar enlace del cliente»
    var fila = function (k, v, extra) { return v ? h('div', { key: k, style: { display: 'grid', gridTemplateColumns: '96px minmax(0,1fr)', gap: 8, alignItems: 'baseline' } }, h('dt', { style: { fontSize: 13, color: T.muted } }, k), h('dd', Object.assign({ style: { margin: 0, fontSize: 14, color: T.strong, overflowWrap: 'anywhere' } }, extra || {}), v)) : null; };
    var derecha = cita ? h('section', { 'aria-label': 'Cita', 'data-seenv-cita': '', style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 } },
        h('span', { style: { fontSize: 13, fontWeight: 700, color: T.strong } }, 'Cita'),
        h('dl', { style: { margin: 0, display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 14px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' } }, (cita.filas || []).map(function (f) { return fila(f[0], f[1]); })),
        cita.inspector ? h('div', { 'data-seenv-inspector': '', style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--color-brand-wash, var(--cyan-100))' } },
          h('span', { style: { fontSize: 13, color: T.muted } }, 'Inspector'), h('b', { style: { fontSize: 15, color: T.strong } }, cita.inspector),
          cita.nota ? h('span', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: T.body } }, h('svg', { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--color-success)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M20 6 9 17l-5-5' })), cita.nota) : null) : null,
        // V-5e · CO-5: el enlace del cliente de la cita (Virtual guiada) con la pieza común; sin enlace todavía, «Generando el enlace…».
        EC || ECp ? h(EnlaceCliente, { url: EC ? EC.url : '', tipo: EC ? EC.tipo : '', estado: EC ? EC.estado : '', vence: EC ? EC.vence : '', conTipo: true, pendiente: ECp, idBoton: 'seenv-copiar', msg: msg, onMsg: setMsg }) : null)
      : h('section', { 'aria-label': 'Enlace', 'data-seenv-enlace': url || (d.sinUrl ? 'sin-url' : ''), style: { display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 } },
        h('span', { style: { fontSize: 13, fontWeight: 700, color: T.strong } }, 'Enlace'),
        url ? h('code', { 'data-seenv-url': '', style: { display: 'block', padding: '10px 12px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#fff', fontFamily: MONO, fontSize: 13.5, lineHeight: 1.45, color: T.strong, overflowWrap: 'anywhere', wordBreak: 'break-all', userSelect: 'all' } }, url)
          : h('p', { role: 'note', 'data-seenv-sinurl': '', style: { margin: 0, padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontSize: 14, color: T.body } }, 'La base no devolvió la dirección del enlace'),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } },
          url ? h(Btn, { variant: 'primary', size: 'sm', onClick: function () { copiar(url).then(hecho('Enlace copiado')); }, id: 'seenv-copiar' }, 'Copiar enlace') : null,
          h(Btn, { variant: 'secondary', size: 'sm', onClick: copiarMsg, id: 'seenv-copiar-msg' }, 'Copiar mensaje')), estado,
        E ? h('dl', { style: { margin: 0, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' } },
          fila('Tipo', E.tipo), fila('Estado', E.estado ? h(Insignia, { tone: TONO[E.estado] || 'neutral' }, E.estado) : ''), fila('Vence', E.vence), fila('Canales', E.canales), fila('Reemplazó', E.reemplazo, { 'data-seenv-reemplazo': '' })) : null);
    var pie = h(R().Fragment, null,
      d.onHistorial ? h(Btn, { variant: 'ghost', onClick: function () { var f = d.onHistorial; p.onClose(); setTimeout(f, 0); }, id: 'seenv-historial' }, 'Ver en el historial') : null,
      cita && d.onAgenda ? h(Btn, { variant: 'secondary', onClick: function () { var f = d.onAgenda; p.onClose(); setTimeout(f, 0); }, id: 'seenv-agenda' }, 'Ver en la Agenda') : null,
      d.extra ? h(Btn, { variant: 'secondary', onClick: function () { var f = d.extra.fn; p.onClose(); setTimeout(f, 0); }, id: 'seenv-extra' }, d.extra.label) : null,
      h(Btn, { variant: cita || !url ? 'primary' : 'secondary', onClick: p.onClose, id: 'seenv-listo' }, 'Listo')); /* con enlace, la acción principal es «Copiar enlace» */
    return h(M, { open: true, onClose: p.onClose, size: 'lg', align: 'left', style: { width: 760 }, title: d.titulo || 'Enlace enviado', description: d.descripcion || undefined, footer: pie },
      h('div', { className: 'seenv-grid', 'data-seenv': cita ? 'cita' : 'enlace', 'data-seenv-canales': CAN.map(function (c) { return nomCanal(c.canal); }).join(',') }, cita ? derecha : mensaje, cita ? mensaje : derecha));
  }

  // ---------- Historial del caso (panel lateral) ----------
  function tipoDe(e) { var t = String(e.evento || ''); if (e.enlace && typeof e.enlace === 'object') return 'Enlaces'; if (/enlace/i.test(t) && /envi|reenvi|gener|nuevo/i.test(t)) return 'Enlaces'; if (/intento de contacto|llamad|contacto/i.test(t)) return 'Contacto'; return 'Estados'; }
  var FILTROS = ['Todo', 'Enlaces', 'Contacto', 'Estados'];
  function CajaEnlace(p) { var E = p.enlace, vig = E.vigente === true || (E.vigente !== false && /^vigente$/i.test(String(E.estado || ''))), est = E.estado ? String(E.estado) : (vig ? 'Vigente' : ''), url = E.url ? String(E.url) : '';
    var uc = R().useState(''), msg = uc[0], setMsg = uc[1];
    var orig = E.reenvio ? hora(E.original) : '';
    return h('div', { 'data-scv-henlace': est || 'sin estado', 'data-scv-hvigente': vig ? '1' : '0', style: { marginTop: 4, padding: '8px 10px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: vig ? '#fff' : 'var(--surface-subtle)', display: 'flex', flexDirection: 'column', gap: 6 } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } }, est ? h(Insignia, { tone: vig ? 'success' : (TONO[est] || 'neutral') }, est) : null,
        h('span', { style: { fontSize: 12.5, color: T.muted } }, [E.tipo, E.visita ? (/^V/.test(String(E.visita)) ? E.visita : 'V' + E.visita) : '', E.canales ? (Array.isArray(E.canales) ? lista(E.canales.map(nomCanal)) : E.canales) : '', E.vence && vig ? 'vence ' + fechaCorta(E.vence) : E.vence && /^vencido$/i.test(est) ? 'venció ' + fechaCorta(E.vence) : ''].filter(Boolean).join(' · '))),
      url ? h('code', { 'data-scv-hurl': '', style: { fontFamily: MONO, fontSize: 12.5, color: vig ? T.strong : T.muted, overflowWrap: 'anywhere', wordBreak: 'break-all', textDecoration: vig ? 'none' : 'line-through' } }, url) : h('span', { style: { fontSize: 12.5, color: T.muted } }, 'La base no devolvió la dirección del enlace'),
      orig ? h('span', { 'data-scv-hmismo': '', style: { fontSize: 12.5, color: T.body } }, 'Mismo enlace que el envío de las ' + orig) : null,
      vig && url ? h('span', { style: { display: 'flex', alignItems: 'center', gap: 8 } }, h(Btn, { variant: 'secondary', size: 'sm', onClick: function () { copiar(url).then(function (ok) { setMsg(ok ? 'Enlace copiado' : 'No se pudo copiar'); }); }, aria: 'Copiar el enlace ' + url }, 'Copiar'),
        h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 12.5, fontWeight: 600, color: 'var(--color-success)' } }, msg)) : null);
  }
  function Historial(p) {
    var ui = R().useState(p.filtro || 'Todo'), f0 = ui[0], setF0 = ui[1], fil = p.onFiltro ? (p.filtroActual || 'Todo') : f0, setFil = p.onFiltro || setF0;
    var ref = R().useRef(null); css();
    R().useEffect(function () { var b = document.getElementById('scv-hist-cerrar'); if (b) b.focus(); }, []);
    R().useEffect(function () { if (!p.flotante) return undefined; var k = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); p.onClose(); } }; document.addEventListener('keydown', k, true); return function () { document.removeEventListener('keydown', k, true); }; }, []);
    var L = (p.eventos || []).map(function (e) { return Object.assign({ tipo: tipoDe(e) }, e); }), V = L.filter(function (e) { return fil === 'Todo' || e.tipo === fil; });
    var base = { position: p.flotante ? 'fixed' : 'absolute', top: 0, right: 0, bottom: 0, width: 440, maxWidth: p.flotante ? '100vw' : '92vw', zIndex: p.flotante ? 'var(--z-modal, 1000)' : 30, background: '#fff', boxShadow: '-8px 0 24px rgba(1,30,65,.18)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-body, var(--font-brand))' };
    return h('aside', { ref: ref, className: 'scv-hist', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'scv-hist-t', 'data-scv-hist': '', 'data-scv-hfiltro': fil, style: base },
      h('div', { className: 'scv-hist-c', style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)' } },
        h('h3', { id: 'scv-hist-t', style: { margin: 0, fontSize: 16, color: T.strong } }, 'Historial del caso ' + (p.casoId || '')), h('button', { type: 'button', className: 'scv-x seenv-x', id: 'scv-hist-cerrar', 'aria-label': 'Cerrar el historial (Esc)', onClick: p.onClose }, '✕')),
      h('div', { className: 'scv-hist-f', role: 'group', 'aria-label': 'Filtrar el historial', style: { display: 'flex', gap: 5, flexWrap: 'wrap', padding: '8px 16px' } }, FILTROS.map(function (f) { return h('button', { key: f, type: 'button', className: 'scv-tg seenv-tab', style: { height: 30 }, 'aria-pressed': fil === f ? 'true' : 'false', 'data-scv-hfil': f, onClick: function () { setFil(f); } }, f + ' (' + (f === 'Todo' ? L.length : L.filter(function (e) { return e.tipo === f; }).length) + ')'); })),
      V.length ? h('ul', { className: 'scv-hist-l', 'data-scv-hist-lista': '', style: { listStyle: 'none', margin: 0, padding: '0 16px 16px', overflow: 'auto', flex: '1 1 auto', fontSize: 13.5 } }, V.map(function (e, k) {
        return h('li', { key: k, 'data-scv-htipo': e.tipo, style: { padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 2 } },
          h('span', { style: { display: 'flex', justifyContent: 'space-between', gap: 8 } }, h('span', { style: { color: T.strong, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: 6 } }, /^Inspección virtual\b/.test(String(e.evento || '')) ? h('svg', { 'data-hist-virtual': '', width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--color-brand, #00A6E6)', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', role: 'img', 'aria-label': 'Inspección virtual', style: { flex: 'none', marginTop: 2 } }, h('path', { d: 'M23 7l-7 5 7 5V7z M14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z' })) : null, h('span', null, e.evento)), h('span', { style: Object.assign({ fontSize: 13, color: T.muted }, nw) }, e.fecha)),
          h('span', { style: { fontSize: 13, color: T.muted } }, (e.usuario || '—') + ' · ' + e.tipo),
          e.enlace && typeof e.enlace === 'object' ? h(CajaEnlace, { enlace: e.enlace }) : null); }))
        : h('p', { style: { padding: '0 16px', fontSize: 13, color: T.muted } }, 'Sin eventos de este tipo.'));
  }

  // ---------- Un solo anfitrión en la página (modal y panel) ----------
  var host = null, root = null, est = { modal: null, hist: null, n: 0 }, volver = null;
  function pintar() { if (!W.ReactDOM || !W.ReactDOM.createRoot) return; if (!host) { host = document.createElement('div'); host.setAttribute('data-seenv-host', ''); document.body.appendChild(host); root = W.ReactDOM.createRoot(host); } try { host.inert = false; } catch (e) {}
    var H = est.hist, ev = H ? (typeof H.eventos === 'function' ? H.eventos() : H.eventos) || [] : [];
    root.render(h(R().Fragment, null, est.modal ? h(Modal, { key: 'm' + est.n, datos: est.modal, onClose: cerrar }) : null,
      H ? h(Historial, { key: 'h' + est.n, flotante: true, casoId: H.casoId, eventos: ev, filtro: H.filtro || 'Todo', onClose: cerrarHist }) : null)); }
  function abrir(d) { if (!d) return; est.n++; est.modal = d; pintar(); }
  function cerrar() { est.modal = null; pintar(); }
  // CO-5: cambia los datos del modal abierto sin cerrarlo (fn(datos) → datos nuevos, o null para dejarlo igual). Devuelve true si cambió.
  function actualizar(fn) { if (!est.modal || typeof fn !== 'function') return false; var nd = fn(est.modal); if (!nd) return false; est.modal = nd; pintar(); return true; }
  function historial(o) { volver = document.activeElement; est.n++; est.hist = o || {}; pintar(); }
  function cerrarHist() { est.hist = null; pintar(); var a = volver; volver = null; setTimeout(function () { if (a && a.isConnected && a.focus) a.focus(); }, 0); }
  W.SiriusHistorialCaso = Historial;
  W.SiriusEnlaceEnviadoModal = function (p) { return p.datos ? h(Modal, p) : null; };
  W.SiriusEnlaceCliente = EnlaceCliente; // CO-5
  W.SiriusEnlaceEnviado = { __v: '1.0', abrir: abrir, cerrar: cerrar, actualizar: actualizar, historial: historial, cerrarHistorial: cerrarHist, textoCanal: textoCanal, nomCanal: nomCanal, lista: lista, copiar: copiar, tipoDe: tipoDe, abierto: function () { return { modal: est.modal, hist: est.hist }; } };
})();
