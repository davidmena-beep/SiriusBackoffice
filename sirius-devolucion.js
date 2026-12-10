// SIRIUS · Devolución de visitas desde la app del inspector (v1.0 · etapa N-b · SQL 172 · app V7g · 09/12/2026).
// Parametrizable: vive en SIRIUS_APP_INSPECTOR.devolucion { minutosEspera, llamadasMinimas, fotoObligatoria, repetirAvisoMin, motivosNoLlegare[] } (datos-app-inspector.js).
// Lectura: SiriusDevolucion.valor() (primero lo editado en la sesión). Edición: Administración › Configuración general › App del inspector (solo el Administrador)
// con SiriusDevolucion.guardar(f, motivo, por): valida, pide motivo (10 caracteres o más) y queda en el historial. Con la conexión se publica con SiriusPublicar
// como parte de SIRIUS_APP_INSPECTOR (la app V7g la lee de la base); con { ok: false } el cambio vuelve atrás.
(function () {
  'use strict';
  const W = window; if (W.SiriusDevolucion) return;
  const INICIAL = { minutosEspera: 15, llamadasMinimas: 2, fotoObligatoria: true, repetirAvisoMin: 5, motivosNoLlegare: ['Vehículo o transporte', 'Salud o emergencia personal', 'Otra visita se extendió', 'Clima o vía cerrada', 'Otro'] };
  const LIM = { minutosEspera: [1, 120], llamadasMinimas: [0, 10], repetirAvisoMin: [1, 60] }, ON = [], S = { hist: [] };
  const clon = (o) => JSON.parse(JSON.stringify(o)), avisar = () => ON.slice().forEach((f) => { try { f(); } catch (e) { /* nada */ } });
  S.INICIAL = clon(INICIAL); S.LIM = LIM;
  S.on = (f) => { ON.push(f); return () => { const i = ON.indexOf(f); if (i >= 0) ON.splice(i, 1); }; };
  S.historial = () => S.hist.slice();
  // El valor vigente: SIRIUS_APP_INSPECTOR.devolucion completado con los valores iniciales.
  S.valor = () => { const d = ((W.SIRIUS_APP_INSPECTOR || {}).devolucion) || {}, o = clon(INICIAL); Object.keys(o).forEach((k) => { if (d[k] !== undefined && d[k] !== null) o[k] = clon(d[k]); }); return o; };
  const entero = (v) => /^\d+$/.test(String(v == null ? '' : v).trim());
  // Errores por campo: { minutosEspera?, llamadasMinimas?, repetirAvisoMin?, motivosNoLlegare? }.
  S.validar = (f) => { const e = {}, nom = { minutosEspera: 'Los minutos de espera', llamadasMinimas: 'Las llamadas mínimas', repetirAvisoMin: 'Los minutos para repetir el aviso' };
    Object.keys(LIM).forEach((k) => { const v = f[k], r = LIM[k]; if (!entero(v)) e[k] = nom[k] + ' deben ser un número entero.'; else if (+v < r[0] || +v > r[1]) e[k] = nom[k] + ' van de ' + r[0] + ' a ' + r[1] + '.'; });
    const M = (Array.isArray(f.motivosNoLlegare) ? f.motivosNoLlegare : []).map((x) => String(x || '').trim());
    if (!M.length || M.some((x) => !x)) e.motivosNoLlegare = M.length ? 'Ningún motivo puede quedar vacío.' : 'Agrega al menos un motivo.';
    else if (M.some((x, i) => M.findIndex((y) => y.toLowerCase() === x.toLowerCase()) !== i)) e.motivosNoLlegare = 'Hay motivos repetidos.';
    return e; };
  const norm = (f) => ({ minutosEspera: +f.minutosEspera, llamadasMinimas: +f.llamadasMinimas, fotoObligatoria: !!f.fotoObligatoria, repetirAvisoMin: +f.repetirAvisoMin, motivosNoLlegare: (f.motivosNoLlegare || []).map((x) => String(x).trim()) });
  S.igual = (a, b) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));
  const txt = (o) => 'espera ' + o.minutosEspera + ' min · ' + o.llamadasMinimas + (o.llamadasMinimas === 1 ? ' llamada' : ' llamadas') + ' · foto ' + (o.fotoObligatoria ? 'obligatoria' : 'opcional') + ' · aviso cada ' + o.repetirAvisoMin + ' min · ' + o.motivosNoLlegare.length + ' motivos';
  S.txt = (o) => txt(norm(o || S.valor()));
  const ahora = () => { const SC = W.SiriusCompania; if (SC && SC.ahoraIso) return SC.ahoraIso(); const E = W.SIRIUS_EJEMPLO || {}, d = E.ahora ? E.ahora() : new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes()); };
  const aplicar = (o) => { W.SIRIUS_APP_INSPECTOR = W.SIRIUS_APP_INSPECTOR || {}; W.SIRIUS_APP_INSPECTOR.devolucion = clon(o); };
  const cambios = (a, b) => { const L = [], nom = { minutosEspera: 'Minutos de espera', llamadasMinimas: 'Llamadas mínimas', fotoObligatoria: 'Foto del lugar', repetirAvisoMin: 'Repetir el aviso cada', motivosNoLlegare: 'Motivos de «No llegaré»' };
    Object.keys(nom).forEach((k) => { if (JSON.stringify(a[k]) === JSON.stringify(b[k])) return; const v = (x) => k === 'fotoObligatoria' ? (x ? 'obligatoria' : 'opcional') : k === 'motivosNoLlegare' ? x.join(', ') : String(x); L.push(nom[k] + ': ' + v(a[k]) + ' → ' + v(b[k])); }); return L.join(' · '); };
  // Guarda la configuración nueva. Devuelve una promesa { ok, mensaje?, local?, validacion? }.
  S.guardar = (f, motivo, por) => { const mot = String(motivo || '').trim(), antes = S.valor(), err = S.validar(f);
    if (Object.keys(err).length) return Promise.resolve({ ok: false, validacion: true, mensaje: err[Object.keys(err)[0]] });
    const nuevo = norm(f); if (S.igual(nuevo, antes)) return Promise.resolve({ ok: false, validacion: true, mensaje: 'No hay cambios para guardar.' });
    if (mot.length < 10) return Promise.resolve({ ok: false, validacion: true, mensaje: 'Escribe el motivo (mínimo 10 caracteres).' });
    const prev = ((W.SIRIUS_APP_INSPECTOR || {}).devolucion) ? clon(W.SIRIUS_APP_INSPECTOR.devolucion) : null; aplicar(nuevo);
    S.hist.unshift({ fecha: ahora(), por: por || '', que: 'Devolución de visitas: ' + cambios(antes, nuevo), motivo: mot, estado: 'Guardado' }); const reg = S.hist[0]; avisar();
    const SP = W.SiriusPublicar; if (!SP || !SP.activo || !SP.activo()) return Promise.resolve({ ok: true, local: true });
    const datos = Object.assign({}, clon(W.SIRIUS_APP_INSPECTOR || {}), { devolucion: nuevo });
    return SP.publicar({ clave: 'SIRIUS_APP_INSPECTOR', version: SP.versionDe ? SP.versionDe('SIRIUS_APP_INSPECTOR', 0) : 1, datos, motivo: mot, pantalla: 'Configuración general › App del inspector › Devolución de visitas', aviso: 'Publicado: la app del inspector usa los valores nuevos desde ahora',
      revertir: () => { if (prev) aplicar(prev); else if (W.SIRIUS_APP_INSPECTOR) delete W.SIRIUS_APP_INSPECTOR.devolucion; const i = S.hist.indexOf(reg); if (i >= 0) S.hist.splice(i, 1); avisar(); },
      alPublicar: (info) => { reg.estado = 'Publicado en la base · versión ' + info.version; avisar(); } }); };
  W.SiriusDevolucion = S;
})();
