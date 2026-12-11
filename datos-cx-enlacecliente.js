// SIRIUS · El enlace del cliente al agendar y en la tarjeta de la visita (v1.0 · provisional · etapa CO-5 · 10/12/2026)
// Base simulada para las escenas de CO-5 (caso 50012 de coordfases). Con el SQL 180 y la conexión 180, la respuesta de agendarVisita trae el enlace vigente de la visita:
//   { ok, mensaje, enlace (la dirección), enlaceTipo, enlaceToken }. La dirección la arma la conexión con su configuración (urlCliente) y el token de la base; la pantalla no la construye.
//   coordvirtualagendada2  agenda una Virtual guiada (PRB1212, mañana 14:00, Diana Cárdenas): el modal «Visita V2 agendada» con «Enlace del cliente» y «Copiar enlace del cliente».
//   coordvirtualsinenlace  la misma respuesta sin enlace (conexión anterior): «Generando el enlace…»; la base termina el enlace y avisa (suscribir) a los
//                          ENLACE_DEMORA_MS; al recargar el caso, el modal pinta el enlace sin cerrarse.
//   coordautoenlace        la tarjeta de la V2 de Autoinspección enviada (enlace Vigente) con el bloque «Enlace del cliente» y «Copiar enlace del cliente».
// Los datos son de demostración, no los de la base real.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.coordvirtual || !CC.cxEscenas.coenlaces || !CC.aplicar) return;
  const URL_CLIENTE = 'https://clientes.asur.ec/virtual?token='; // config.urlCliente de la conexión (simulada)
  const ENLACE_DEMORA_MS = 2500;
  const AGENDAR = { fase: 'horario', mod: 'Virtual guiada', riesgos: ['PRB1212'], fecha: 1, hIni: '14:00', hFin: '14:30', inspector: 'Diana Cárdenas', enviar: 'principal' };
  const ESC = { coordvirtualagendada2: { base: 'coordvirtual', conEnlace: true }, coordvirtualsinenlace: { base: 'coordvirtual', conEnlace: false }, coordautoenlace: { base: 'coenlaces' } };
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = CC.cxEscenas[ESC[k].base].slice(); });
  const subs = []; // los avisos de la base (como suscribir de la conexión real)
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { const E = ESC[escena]; if (!E) return baseCC(escena); const X = baseCC(E.base); if (!X) return X;
    if (E.base === 'coordvirtual') X.coordEscena = Object.assign({}, X.coordEscena, { fases: Object.assign({}, AGENDAR) });
    X.enlaceCliente = { escena, conEnlace: !!E.conEnlace }; X.suscribir = (fn) => { if (typeof fn === 'function') subs.push(fn); return () => {}; }; return X; };
  const baseAp = CC.aplicar.bind(CC);
  CC.aplicar = function (X, tipo, d) { const E = X && X.enlaceCliente; const r = baseAp(X, tipo, d); if (!E || tipo !== 'agendarVisita' || (d || {}).accion !== 'agendar' || !r || r.ok === false || (d || {}).modalidad !== 'Virtual guiada') return r;
    const c = (X.casos || []).find((x) => x && String(x.id) === String(d.caso)), v = c && (c.visitasBase || []).find((x) => x.n === d.visita); if (!v) return r;
    const tk = 'VG-' + c.id + '-' + v.n + 'K7Q2', enl = { tipo: 'Virtual guiada', estado: 'Enviado', token: tk, url: URL_CLIENTE + tk, vence: v.fin || null, canal: 'WhatsApp', enviadoEn: '2026-10-16T13:40' };
    const poner = () => { v.enlace = Object.assign({}, enl); v.enlaces = (v.enlaces || []).concat([Object.assign({}, enl)]); };
    if (E.conEnlace) { poner(); return Object.assign({}, r, { enlace: enl.url, enlaceTipo: enl.tipo, enlaceToken: tk }); }
    setTimeout(() => { poner(); subs.forEach((fn) => { try { fn(); } catch (e) { /* nada */ } }); }, ENLACE_DEMORA_MS); // la base terminó el enlace: avisa y el Back-office recarga el caso
    return r; };
})();
