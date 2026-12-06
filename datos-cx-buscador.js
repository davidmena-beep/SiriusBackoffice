// SIRIUS · Campo con buscador en el informe con la conexión simulada (v1.0 · provisional · etapa UX-2 · 05/12/2026)
// Escenas (caso 50007 · Toyota RAV4, visita Presencial, Informe por completar › Uso y conductor):
//   buscadorciudad  «Ciudad de circulación» = Quito (catálogo de 221 cantones): se muestra con buscador («amba» → Ambato, «sucua» → Sucúa).
//   buscadorfuera   la misma con «Quito Norte», que no está en el catálogo: se ve con el aviso «Fuera del catálogo · por confirmar».
// ?fciudad=<texto> cambia el valor guardado en las dos.
(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const qs = () => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(''); } };
  const ESCS = ['buscadorciudad', 'buscadorfuera'];
  ESCS.forEach((e) => { A.cxEscenas[e] = ['50007', 'interno', 'ejecutivo']; });
  const R = (valor, org) => ({ valor: valor, org: org });
  const simX = A.cxSim;
  A.cxSim = function (escena) { if (ESCS.indexOf(escena) < 0) return simX(escena);
    const out = simX('autoporseccion'); if (!out || !out.casos || !out.casos[0]) return out; const c = out.casos[0], L = (out.evidencias || {})[c.id] || [], inf = ((out.informes || {})[c.id] || [])[0]; if (!inf) return out;
    c.modalidad = 'Presencial'; c.visita = Object.assign({}, c.visita, { modalidad: 'Presencial', origen: 'Coordinación', inspector: 'Mauricio Endara' }); L.forEach((e) => { e.canal = 'App del inspector'; e.dispositivo = 'Celular del inspector · App V7f.6'; });
    inf.canal = 'App del inspector'; inf.plantillaClave = 'Vehículos livianos · Presencial'; if (inf.plantilla) inf.plantilla = 'Vehículos livianos · Presencial';
    const ciudad = qs().get('fciudad') || (escena === 'buscadorfuera' ? 'Quito Norte' : 'Quito');
    inf.respuestas = Object.assign({}, inf.respuestas, { veh_modalidad_realizada: R('Presencial', 'visita'), veh_inspector_ejecuto: R('Mauricio Endara', 'app'), veh_uso: R('PARTICULAR', 'app'), veh_ciudad_circulacion: R(ciudad, 'app'), veh_anio_compra: R('2010', 'app') });
    out.buscadorUx2 = { escena, ciudad }; return out; };
})();
