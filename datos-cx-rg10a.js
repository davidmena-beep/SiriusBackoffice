// SIRIUS · Base simulada de la etapa RG-10a (v1.0 · 19/12/2026 · SQL 230 · app V8.9): la guía de opciones de «Resistencia al fuego» (rg_con_resistencia_fuego).
// El SQL 230 agregó a los campos de Formularios field.optsAyuda = { "<opción>": "<texto>", "_nota": "<texto>" }; el primero es «Resistencia al fuego» en Ramos Técnicos y Generales v4.
// · rg10a-guia (Formularios, como Administrador): las versiones como en la base: v1 Retirada, v2 Histórica, v3 Vigente y v4 Borrador; la guía está en la v4 (la v3 vigente no la tiene
//   y su bloque se ve en solo lectura). ?fver=3 abre la v3; ?fvista=tabla, la vista Tabla de Campos.
// · rg10a-informe (Back-office): el 60081 de rg2c-informe en Descripción constructiva, con la guía en la versión del formulario de su informe (v2).
// La guía vive en W.SIRIUS_GUIA_RG10A (un solo lugar): ninguna pantalla la tiene escrita.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO; if (!A || !A.formularios) return;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const E = esc0(); if (E !== 'rg10a-guia' && E !== 'rg10a-informe') return;
  W.SIRIUS_GUIA_RG10A = { campo: 'rg_con_resistencia_fuego', optsAyuda: {
    'RF 120': 'Columnas y vigas que resisten 120 minutos de fuego: hormigón armado con recubrimiento suficiente o acero con protección certificada para 2 horas. Pide el certificado o el plano que lo indique.',
    'RF 90': 'Resisten 90 minutos: hormigón armado estándar, mampostería de bloque lleno o acero con pintura intumescente certificada para 90 minutos.',
    'RF 60': 'Resisten 60 minutos: acero con protección de una hora, muros de bloque hueco revocados o paneles cortafuego de 60 minutos.',
    'RF 30': 'Resisten 30 minutos: estructura metálica con protección básica, paneles de yeso cortafuego o madera tratada.',
    'Sin RF': 'Sin protección contra el fuego: acero sin proteger, madera sin tratar o paneles combustibles; también cuando no hay evidencia de la resistencia.',
    _nota: 'Elige la resistencia del elemento estructural principal (columnas y vigas). Si no hay certificado ni plano que la respalde, usa la del material que se ve y anótalo en Observaciones.' } };
  const cl = (x) => JSON.parse(JSON.stringify(x)), G = W.SIRIUS_GUIA_RG10A, ponGuia = (v) => (v.secs || []).forEach((s) => (s.fields || []).forEach((f) => { if (f && f.key === G.campo) f.optsAyuda = cl(G.optsAyuda); }));
  // rg10a-guia se abre como Administrador (como las demás escenas de Formularios con la conexión simulada).
  if (E === 'rg10a-guia' && A.cxSim) { const bs = A.cxSim; A.cxSim = function (escena) { const X = bs.call(this, escena); if (X && esc0() === 'rg10a-guia') X.usuario = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] }; return X; }; }
  const base = A.formularios;
  A.formularios = function (Ex) { const r = base.call(this, Ex); if (!r || !Array.isArray(r.formularios)) return r; const V2 = W.SIRIUS_RG_V2 || {}, F = r.formularios.find((f) => f && f.name === V2.formulario); if (!F || F.__rg10a) return r; F.__rg10a = true;
    const v1 = F.versions.find((v) => String(v.n) === '1'), v2 = F.versions.find((v) => String(v.n) === '2'); if (!v2) return r;
    if (E === 'rg10a-informe') { ponGuia(v2); return r; }
    const v3 = Object.assign(cl(v2), { n: 3, estado: 'Vigente', desde: '2026-12-18', vigenteDesde: '2026-12-18', mod: '2026-12-18', informes: 0, log: [] }), v4 = Object.assign(cl(v2), { n: 4, estado: 'Borrador', desde: '', vigenteDesde: '', mod: '2026-12-19', informes: 0, log: [] });
    if (v1) v1.estado = 'Retirada'; Object.assign(v2, { estado: 'Histórica', desde: '2026-12-13', vigenteDesde: '2026-12-13' }); ponGuia(v4); F.versions = F.versions.filter((v) => Number(v.n) <= 2).concat([v3, v4]); r.vigentes[F.id] = 3; return r; };
})();
