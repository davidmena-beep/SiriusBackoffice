// SIRIUS · Coordinación con un solo vehículo y la virtual guiada vencida (v1.0 · provisional · etapa V-5n · 11/12/2026). Conexión simulada sobre coordunvehiculo (datos-cx-coordco6.js):
//   coordco8  el caso 60023 (DAVID A. MENA PAVÓN, GRZ3276) con un vehículo y su V1 «Virtual guiada» «Cerrada sin inspección» (vencida: el caso volvió a Coordinación,
//             «Virtual guiada vencida: reagendar»). La tarjeta del vehículo muestra «Coordinar este vehículo» y la cabecera «Coordinar visita» abre Coordinar visita.
// Los datos son de demostración, no los de la base real.
(function () {
  const CC = window.SIRIUS_CX_COORD; if (!CC || !CC.cxSim || !CC.cxEscenas || !CC.cxEscenas.coordunvehiculo) return;
  const ESC = 'coordco8', VIEJO = '50012', ID = '60023';
  CC.cxEscenas[ESC] = CC.cxEscenas.coordunvehiculo.slice(); CC.cxEscenas[ESC][0] = ID;
  const baseCC = CC.cxSim.bind(CC);
  CC.cxSim = function (escena) { if (escena !== ESC) return baseCC(escena); const X0 = baseCC('coordunvehiculo'); if (!X0 || !X0.casos) return X0;
    const placa = (((X0.casos.find((x) => x && String(x.id) === VIEJO) || {}).placas) || [])[0] || 'PRB1212';
    const X = JSON.parse(JSON.stringify(X0).split(VIEJO).join(ID).split(placa).join('GRZ3276').split('Kia, Rio, 2022').join('Toyota, Corolla, 2023')); if (typeof X0.suscribir === 'function') X.suscribir = X0.suscribir;
    const c = X.casos.find((x) => x && String(x.id) === ID); if (!c) return X; const rid = (c.riesgos && c.riesgos[0] && c.riesgos[0].id) || ID + '-V1', DIA = '2026-10-16';
    Object.assign(c, { asegurado: 'DAVID A. MENA PAVÓN', bien: 'Toyota, Corolla, 2023 · GRZ3276', estado: 'En coordinación' });
    // La V1: una virtual guiada que venció sin que el cliente entrara a la sala (la base la deja «Cerrada sin inspección» y devuelve el vehículo a Coordinación).
    c.visitasBase = [{ id: 'a1b2c3d4-0000-4000-8000-600230000001', n: 1, modalidad: 'Virtual guiada', estado: 'Cerrada sin inspección', inicio: DIA + 'T10:00', fin: DIA + 'T10:45', agendadoEn: '2026-10-15T15:20', origen: 'Coordinador',
      inspector: 'Carlos Mena', riesgos: [rid], motivo: 'Virtual guiada vencida: reagendar', sala: { estado: 'Vencida', consentimiento: null, ampliadoHasta: null, cierre: null },
      enlace: { tipo: 'Virtual guiada', estado: 'Vencido', url: 'https://sirius-prueba.asur.ec/v/60023-V1?t=VG8X2Q', vence: DIA + 'T10:45' }, enlaces: [] }];
    if (c.riesgos && c.riesgos[0]) Object.assign(c.riesgos[0], { estado: 'En coordinación', visita: null });
    X.eventos = X.eventos || {}; X.eventos[ID] = [{ hora: DIA + 'T10:46', accion: 'Virtual guiada vencida: reagendar', detalle: 'V1 · Virtual guiada · 16/10 10:00 a 10:45 · el cliente no entró a la sala', actor: 'Sistema', rol: 'Sistema' }].concat(X.eventos[ID] || []);
    return X; };
})();
