// SIRIUS · Escena del canal de origen del Informe en una virtual guiada (v1.0 · etapa V-5l · 11/12/2026).
// informevirtualcanal: el caso 60035 con la conexión simulada (PATRICIA PANTOJA FLORES, PDC9853, «Pendiente calificación»), su visita «Virtual guiada» y el informe enviado sin canal (la base no lo trae):
//   plantilla «Vehículos livianos · Virtual guiada» v27, la vigente (como la guarda el SQL 186). La cabecera del Informe toma el canal del mapa CANAL_POR_MODALIDAD del Back-office.
//   ?fmod=auto: la visita es una Autoinspección (enviada por el cliente); ?fmod=presencial: Presencial (App del inspector). Los tres sin inf.canal.
// Arma la escena sobre la de autoinspección del 50007 (SIRIUS_CX_AUTO) y, solo en esta escena, publica la versión vigente de Vehículos livianos como la 27.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.formularios) return;
  const qp = (k) => { try { return new URLSearchParams(W.location.search).get(k) || ''; } catch (e) { return ''; } };
  const MOD = { auto: 'Autoinspección', presencial: 'Presencial' }[qp('fmod')] || 'Virtual guiada';
  const ESC = 'informevirtualcanal', VER = 27, FORM = 'Vehículos livianos', CLAVE = FORM + (MOD === 'Presencial' ? '' : ' · ' + MOD);
  const enEscena = () => { try { return new URLSearchParams(W.location.search).get('escena') === ESC; } catch (e) { return false; } };
  A.cxEscenas[ESC] = ['60035', 'interno', 'ejecutivo'];
  const baseSim = A.cxSim, baseForm = A.formularios;
  A.formularios = function (E) { const F = baseForm.call(this, E); if (!enEscena()) return F;
    (F.formularios || []).forEach((f) => { if (f.name === FORM) { (f.versions || []).forEach((v) => { if (v.estado === 'Vigente') v.n = VER; }); F.vigentes[f.id] = VER; } }); return F; };
  A.cxSim = function (escena) { if (escena !== ESC) return baseSim.call(this, escena);
    const X = baseSim.call(this, 'autoporseccion'); if (!X) return null; const id = '60035', viejo = X.casos[0].id, c = X.casos[0];
    Object.assign(c, { id, estado: 'Pendiente calificación' /* el informe ya enviado: la cabecera del Informe de solo lectura */, orden: 'EMI-2026-160035', asegurado: 'PATRICIA PANTOJA FLORES', ident: '1714420035', placa: 'PDC9853', bien: 'Placa PDC9853, 2021', modalidad: MOD,
      solicitud: Object.assign({}, c.solicitud, { marca: 'Kia', modelo: 'Sportage', anio: 2021, placa: 'PDC9853' }), contacto: { nombre: 'Patricia Pantoja', cel: '0991230035' } });
    c.visita = Object.assign({}, c.visita, { modalidad: MOD, inspector: MOD === 'Autoinspección' ? '' : 'Carlos Mena', inicio: '2026-12-09T12:35', fin: '2026-12-09T13:20', llegada: null });
    const inf = X.informes[viejo][0]; delete inf.canal;
    Object.assign(inf, { riesgo: id + '-V1', plantilla: CLAVE, plantillaClave: CLAVE, plantillaVersion: VER, enviadoEn: '2026-12-09T13:18', enviadoPor: MOD === 'Autoinspección' ? 'Patricia Pantoja' : 'Carlos Mena' });
    const mv = (o) => { const n = {}; n[id] = o[viejo]; return n; };
    ['eventos', 'evidencias', 'controles', 'informes', 'calificaciones'].forEach((k) => { if (X[k] && X[k][viejo]) X[k] = mv(X[k]); });
    // Las fotos, de la videollamada (12:40 a 12:59 del 09/12), y la historia de una virtual guiada (no la de la autoinspección de la base de la escena).
    const hora = (h) => { const m = /(\d{2}):(\d{2})\s*$/.exec(String(h || '')); return m ? '09/12/26 · 12:' + String(40 + (+m[2] % 20)).padStart(2, '0') : h; }; // como las trae la base: «dd/mm/aa · hh:mm»
    (X.evidencias[id] || []).forEach((e) => { if (e && e.hora) e.hora = hora(e.hora); if (e && e.canal) e.canal = MOD; });
    X.eventos[id] = [{ hora: '2026-12-09T13:18', accion: 'Informe de campo recibido', detalle: MOD + ' · ' + CLAVE + ' v' + VER, actor: 'Carlos Mena', rol: 'Inspector' },
      { hora: '2026-12-09T13:17', accion: 'Inspección virtual: inspección cerrada · Asegurable', detalle: '', actor: 'Carlos Mena', rol: 'Inspector' },
      { hora: '2026-12-09T12:36', accion: 'Inspección virtual: el cliente entró a la sala', detalle: '', actor: 'Patricia Pantoja', rol: 'Cliente' },
      { hora: '2026-12-08T15:20', accion: 'Visita agendada', detalle: 'V1 · Virtual guiada · 09/12 12:35 a 13:20 · Carlos Mena', actor: 'Andrea Salazar', rol: 'Coordinador de inspecciones' }];
    return X; };
})();
