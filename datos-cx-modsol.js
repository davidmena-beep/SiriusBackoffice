// SIRIUS · Coordinar visita con la modalidad de la solicitud (v1.0 · provisional · etapa CO-4 · 10/12/2026)
// Base simulada para las escenas de CO-4: parte de coordfases (caso 50012, PRB1212 y PR121A, en la fase Contacto) con lo que entrega la conexión CO-4:
//   casos[].modalidadSolicitud (casos.datos.modalidadSugerida, o '') y riesgos[].recMod (la del vehículo, si no la del caso, si no ''; ya no «Presencial» por defecto).
//   coordmodsolicitud   la solicitud pide Presencial: Coordinar visita se abre con Presencial elegida y «De la solicitud».
//   coordsinmodalidad   la solicitud no trae modalidad: ninguna elegida, el aviso ámbar y «Agendar visita» deshabilitado hasta elegir.
//   coordmodcambiada    la solicitud pide Presencial y se eligió Virtual guiada: «Cambiada: la solicitud pedía Presencial».
// Los datos son de demostración, no los de la base real.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.coordfases) return;
  const ESC = { coordmodsolicitud: { mod: 'Presencial' }, coordsinmodalidad: { mod: '' }, coordmodcambiada: { mod: 'Presencial', elegir: 'Virtual guiada' } };
  Object.keys(ESC).forEach((k) => { CC.cxEscenas[k] = CC.cxEscenas.coordfases.slice(); });
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { const E = ESC[escena]; if (!E) return baseCC(escena); const X = baseCC('coordfases'); if (!X || !X.casos) return X;
    const c = X.casos.find((x) => x && String(x.id) === '50012'); if (c) { c.modalidadSolicitud = E.mod; (c.riesgos || []).forEach((r) => { r.recMod = E.mod; }); }
    X.coordEscena = Object.assign({}, X.coordEscena, { fases: Object.assign({ fase: 'contacto', riesgos: ['PRB1212', 'PR121A'], modSolicitud: true }, E.elegir ? { mod: E.elegir } : {}) });
    X.modSolicitud = { escena }; return X; };
})();
