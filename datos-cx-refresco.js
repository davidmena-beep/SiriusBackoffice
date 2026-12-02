// SIRIUS · La ficha del caso abierta se actualiza sola con los avisos de la base (v1.0 · provisional · etapa EX-3a · 01/12/2026)
// La conexión consulta la base cada 20 s y avisa con suscribir(fn) → el Back-office llama cxRecargar. Esta base simulada solo sirve a la escena:
//   cxrefresco (caso 50007, autoinspección): la ficha abre en «Agendado» (el enlace se envió y el cliente aún no la hace); 3 segundos después de que el
//              Back-office se suscribe, la base simulada pasa el caso a «Informe por completar · Autoinspección recibida» con sus 18 evidencias, su informe
//              y sus eventos, y avisa a los suscritos (como haría la consulta de cada 20 s). 20 segundos después llega una lectura (el número de motor leído de la
//              foto del motor) y la base vuelve a avisar: si en ese momento el informe tiene cambios sin guardar, se conservan y aparece el aviso del informe actualizado.
//              window.__sirRefresco.lectura() la adelanta (para revisar sin esperar).
// window.__sirRefresco = { avisos, en } deja ver cuántas veces avisó y cuándo (para revisar).
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  A.cxEscenas.cxrefresco = ['50007', 'interno', 'ejecutivo'];
  const ESPERA = 3000, cl = (x) => JSON.parse(JSON.stringify(x));
  const simX = A.cxSim;
  A.cxSim = function (escena) { if (escena !== 'cxrefresco') return simX(escena);
    const despues = simX('autoporseccion'); if (!despues || !despues.casos || !despues.casos[0]) return despues; const c1 = despues.casos[0], id = c1.id;
    const antes = cl(despues), c0 = antes.casos[0];
    Object.assign(c0, { estado: 'Agendado', subestado: 'Autoinspección enviada' }); if (c0.visita && typeof c0.visita === 'object') c0.visita = Object.assign({}, c0.visita, { estado: 'Agendada' });
    antes.evidencias[id] = []; antes.informes[id] = []; if (antes.controles) antes.controles[id] = []; if (antes.calificaciones) delete antes.calificaciones[id];
    antes.eventos[id] = (antes.eventos[id] || []).filter((e) => /enlace/i.test(String(e.accion || ''))).slice(0, 1);
    const subs = []; let hecho = false, leido = false; const W = window; W.__sirRefresco = { avisos: 0, en: null };
    const avisar = () => { W.__sirRefresco.avisos++; W.__sirRefresco.en = new Date().toISOString(); subs.slice().forEach((f) => { try { f({ motivo: 'cambio', caso: id }); } catch (e) { /* un suscrito que falla no detiene a los demás */ } }); };
    const aplicar = () => { if (hecho) return; hecho = true; const X = W.SIRIUS_CONEXION; if (!X || !X.simulada) return; const d = cl(despues);
      ['casos', 'evidencias', 'informes', 'eventos', 'controles', 'calificaciones', 'detalles'].forEach((k) => { if (d[k] !== undefined) X[k] = d[k]; });
      avisar(); setTimeout(lectura, 20000); };
    // La segunda consulta trae una lectura: el número de motor de la foto del habitáculo del motor (solo cambia el informe).
    const lectura = () => { if (!hecho) aplicar(); if (leido) return; leido = true; const X = W.SIRIUS_CONEXION, inf = X && X.informes && (X.informes[id] || [])[0]; if (!inf) return;
      X.informes[id] = [Object.assign(cl(inf), { respuestas: Object.assign({}, inf.respuestas, { veh_numero_motor: { valor: '2AR-1234567', org: 'foto:motor_habitaculo_del_motor', conf: 0.93 } }) })].concat((X.informes[id] || []).slice(1)); avisar(); };
    W.__sirRefresco.lectura = lectura;
    // suscribir(fn): como la conexión real, devuelve la función para dejar de escuchar. El cambio llega una vez, 3 s después de la primera suscripción.
    antes.suscribir = function (fn) { if (typeof fn !== 'function') return function () {}; subs.push(fn); if (subs.length === 1) setTimeout(aplicar, ESPERA); return function () { const i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }; };
    antes.refrescoEx3a = { escena, caso: id }; return antes; };
})();
