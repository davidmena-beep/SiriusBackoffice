// SIRIUS · Coordinación con un solo «Coordinar visita» por nivel y sin la sección Contacto (v1.0 · provisional · etapa CO-6 · 10/12/2026)
// Base simulada para las escenas de CO-6 (parte de coordmodalidades: caso 50012 sin visitas, en la pestaña Coordinación sin el panel abierto):
//   coordunvehiculo     un solo vehículo sin visita (como el 60024): la cabecera es el único «Coordinar visita» y la tarjeta «Sin visita» no tiene botón.
//   coorddosvehiculos   dos vehículos sin visita: cada tarjeta con «Coordinar este vehículo» (Coordinar visita con ese vehículo solo).
//   coordavisoscaso     caso Reaperturado con el enlace de autoagendamiento: la franja de avisos con «Reaperturado» y «Autoagendamiento».
//   coordcasocancelado  caso Cancelado (cliente no contesta, 3 intentos): la franja de avisos con «Cancelado», el motivo, la observación y quién/cuándo.
// Los datos son de demostración, no los de la base real.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.coordmodalidades) return;
  const ESC = { coordunvehiculo: { n: 1 }, coorddosvehiculos: { n: 2 }, coordavisoscaso: { n: 1, reap: true }, coordcasocancelado: { n: 1, canc: true } };
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = CC.cxEscenas.coordmodalidades.slice(); });
  const AG = { __cx: true /* de la base: el aislamiento de ejemplos (cxAislarEjemplos) no lo quita */, caso: '50012', tipo: 'Autoagendamiento', visita: 'AG', token: 'AG-4TQ8WN', url: 'https://clientes.asur.ec/agendar?token=AG-4TQ8WN', envio: '2026-10-16T11:05', vence: '2026-10-18T11:05',
    contacto: { nombre: 'Fernanda Prueba', cel: '0990000012', correo: 'flota.50012@prueba.sirius.ec' }, modalidad: 'Presencial', canales: ['whatsapp'] };
  const INT = (f, r) => ({ fecha: f, medio: 'Llamada', resultado: r, obs: '', by: 'Andrea Salazar', destino: { tipo: 'coordinacion', nombre: 'Fernanda Prueba', numero: '0990000012', relacion: '' }, duracionSeg: 30 });
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { const E = ESC[escena]; if (!E) return baseCC(escena); const X = baseCC('coordmodalidades'); if (!X || !X.casos) return X;
    const c = X.casos.find((x) => x && String(x.id) === '50012'); if (c) { const n = E.n;
      ['riesgos', 'formularios', 'sumaAsegurada', 'anios', 'placas', 'riesgosBase'].forEach((k) => { if (Array.isArray(c[k])) c[k] = c[k].slice(0, n); });
      c.bien = 'Flota ' + (c.placas || []).join(n > 1 ? ' y ' : ''); c.visitasBase = []; c.intentos = []; c.estado = 'En coordinación';
      if (E.reap) { c.estado = 'Reaperturado'; c.reapertura = { by: 'Andrea Salazar', at: '2026-10-16T12:10', cel: '0987654321', correo: 'compras@distribuidoradoce.ec', instr: 'Llamar a la nueva encargada de compras después de las 10:00; ella coordina la flota.' };
        // El enlace de autoagendamiento vive en SIRIUS_PORTAL_ENLACES, que el Back-office limpia al armar la escena: se registra después (marcado __cx) y la base avisa (suscribir).
        const subs = []; X.suscribir = (fn) => { if (typeof fn === 'function') subs.push(fn); return () => {}; };
        let k = 0; const iv = setInterval(() => { const L = window.SIRIUS_PORTAL_ENLACES || []; if (!L.some((x) => x.token === AG.token)) { window.SIRIUS_PORTAL_ENLACES = [Object.assign({}, AG)].concat(L); subs.forEach((fn) => { try { fn(); } catch (e) { /* nada */ } }); } if (++k >= 20) clearInterval(iv); }, 500); }
      if (E.canc) { c.estado = 'Cancelado'; c.intentos = [INT('2026-10-14T10:12', 'No contestó'), INT('2026-10-15T10:12', 'Buzón de voz'), INT('2026-10-15T16:40', 'No contestó')];
        c.cancelacion = { motivo: 'Cliente no contesta', detalle: 'Tres llamadas sin respuesta y el buzón lleno; se avisó al ejecutivo comercial.', por: 'Andrea Salazar', hora: '2026-10-16T09:30' }; } }
    X.coordEscena = Object.assign({}, X.coordEscena, { fases: { cerrado: true } }); X.coordCo6 = { escena }; return X; };
})();
