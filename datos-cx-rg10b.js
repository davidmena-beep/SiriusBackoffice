// SIRIUS · Base simulada de la etapa RG-10b (v1.0 · 19/12/2026 · SQL 231 · DEC-419 a DEC-421 · app V9.0): el formulario, el informe y la calificación según el tipo de riesgo.
// El SQL 231 agregó version.perfilRiesgo = { campo: "rg_gen_giro", nombre: "Tipo de riesgo (giro)" } y "noAplica": [tipos] en secciones, campos y fotos (evidencias);
// cargó el perfil «Casa habitación» en el borrador de Ramos Técnicos y Generales y agregó HORECA y Estación de servicios a la Condición de «Combustibles e inflamables».
// Lo que carga el SQL vive en W.SIRIUS_PERFIL_RG10B (un solo lugar): ninguna pantalla lo tiene escrito.
// · rg10b-campos (Formularios, como Administrador): el borrador (v2) › Campos › vista Tabla con «Ver como: Casa habitación» (?fver=1 abre la vigente, sin perfil y en solo lectura;
//   ?fvista=tarjetas, la vista de tarjetas; ?fsec=, otra sección; ?fcampo=, el panel de un campo; ?fver_como=, otro tipo o vacío).
// · rg10b-casa y rg10b-industrial (Back-office): el 60081 de rg3c-tec con todas las secciones llenas (los valores de rg7d-completo) en «Completar el informe»,
//   con «Tipo de riesgo (giro)» = Casa habitación o Industrial (control). El perfil está en la versión del formulario de su informe (v2).
//   ?fpaso=dec abre «Criterio y decisión» (con la calificación); ?pdf=informe o ?pdf=resumen abre la vista previa del PDF; ?sec= abre otra sección.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO; if (!A || !A.formularios) return;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const E = esc0(); if (['rg10b-campos', 'rg10b-casa', 'rg10b-industrial'].indexOf(E) < 0) return;
  W.SIRIUS_PERFIL_RG10B = {
    perfilRiesgo: { campo: 'rg_gen_giro', nombre: 'Tipo de riesgo (giro)' },
    tipo: 'Casa habitación',
    secciones: ['rg_ocu'],
    campos: ['rg_gen_representante_legal', 'rg_gen_anio_inicio', 'rg_gen_personal', 'rg_gen_ciiu', 'rg_gen_objeto_social', 'rg_gen_fecha_constitucion', 'rg_gen_situacion_legal',
      'rg_ele_chk_10', 'rg_ele_chk_12', 'rg_ele_chk_13', 'rg_ele_chk_16', 'rg_ele_chk_17',
      'rg_pci_red_existe', 'rg_pci_red_tipo', 'rg_pci_reserva_m3', 'rg_pci_reserva_exclusiva',
      'rg_ges_plan_evaluacion', 'rg_ges_brigadas', 'rg_ges_simulacros', 'rg_ges_cert_gestion', 'rg_ges_cert_gestion_cual', 'rg_ges_trabajos_caliente', 'rg_ges_trabajos_altura', 'rg_ges_cert_ambiental', 'rg_ges_cert_social',
      'rg_pmp_interrupcion', 'rg_pmp_paralizacion',
      'rg_ee_cuarto_existe', 'rg_ee_cuarto_distancia_fuentes', 'rg_ee_cuarto_humedad', 'rg_ee_climatizacion', 'rg_ee_temperatura', 'rg_ee_humedad_relativa', 'rg_ee_tierra', 'rg_ee_circuitos_dedicados', 'rg_ee_ups', 'rg_ee_ups_autonomia',
      'rg_ee_supresor', 'rg_ee_generador', 'rg_ee_detector_cuarto', 'rg_ee_extintor_tipo', 'rg_ee_supresion', 'rg_ee_plan_mantenimiento', 'rg_ee_respaldo_datos', 'rg_ee_plan_continuidad'],
    fotos: ['ev_gabinetes_rociadores', 'ev_tanque_reserva', 'ev_cuarto_tecnico', 'ev_rack_servidores', 'ev_climatizacion', 'ev_ups', 'ev_extintor_cuarto'],
    condicion: { seccion: 'rg_cmb', agrega: ['HORECA', 'Estación de servicios'], texto: 'Giro Industrial, Comercial, HORECA o Estación de servicios' } };
  const cl = (x) => JSON.parse(JSON.stringify(x)), G = W.SIRIUS_PERFIL_RG10B;
  const aplicar = (v) => { if (!v) return; v.perfilRiesgo = cl(G.perfilRiesgo); const t = [G.tipo];
    (v.secs || []).forEach((s) => { if (G.secciones.indexOf(s.id) >= 0) s.noAplica = t.slice();
      (s.fields || []).forEach((f) => { if (f && G.campos.indexOf(f.key) >= 0) f.noAplica = t.slice(); });
      (s.evidencias || []).forEach((e) => { if (e && G.fotos.indexOf(e.etiqueta) >= 0) e.noAplica = t.slice(); });
      if (s.id === G.condicion.seccion && s.incluye && Array.isArray(s.incluye.campos)) { s.incluye.campos.forEach((c) => { if (c && c.k === G.perfilRiesgo.campo) G.condicion.agrega.forEach((x) => { if ((c.vals || []).indexOf(x) < 0) c.vals = (c.vals || []).concat([x]); }); }); s.incluye.texto = G.condicion.texto; } }); };
  /* el SQL 231 en la v2 de la base (las versiones que se arman de ella lo traen) */ if (W.SIRIUS_RG_V2) aplicar(W.SIRIUS_RG_V2);
  // rg10b-campos se abre como Administrador (como las demás escenas de Formularios con la conexión simulada).
  if (E === 'rg10b-campos' && A.cxSim) { const bs = A.cxSim; A.cxSim = function (escena) { const X = bs.call(this, escena); if (X && esc0() === 'rg10b-campos') X.usuario = { nombre: 'Andrea Salazar', email: 'andrea.salazar@asur.ec', rol: 'Administrador', roles: ['Administrador', 'Coordinador de inspecciones'] }; return X; }; }
  // El SQL 231 en la versión 2 (el borrador de la escena y la versión del formulario del informe del 60081).
  const base = A.formularios;
  A.formularios = function (Ex) { const r = base.call(this, Ex); if (!r || !Array.isArray(r.formularios)) return r; const V2 = W.SIRIUS_RG_V2 || {}, F = r.formularios.find((f) => f && f.name === V2.formulario); if (!F) return r;
    aplicar((F.versions || []).find((v) => String(v.n) === String(V2.version))); return r; };
  // rg10b-casa y rg10b-industrial: el informe con los datos de campo (todavía «Informe por completar», sin criterio ni calificación) y el tipo de riesgo respondido.
  //   La calificación se calcula en vivo en «Criterio y decisión» con la versión del formulario del informe.
  if (E !== 'rg10b-casa' && E !== 'rg10b-industrial') return;
  const bsim = A.cxSim;
  A.cxSim = function (escena) { const X = bsim.call(this, escena); if (!X || !X.casos || !X.casos[0]) return X; const c = X.casos[0], inf = ((X.informes || {})[c.id] || [])[0]; if (!inf || !inf.respuestas) return X;
    inf.respuestas[G.perfilRiesgo.campo] = { valor: E === 'rg10b-casa' ? G.tipo : 'Industrial', org: 'Campo' }; delete inf.respuestas.__scoring;
    c.estado = 'Informe por completar'; (c.riesgos || []).forEach((r) => { r.estado = 'Informe por completar'; }); delete c.criterioInspector;
    inf.estado = 'Datos de campo'; ['completadoPor', 'completadoEn', 'decision', 'criterioInspector'].forEach((k) => { delete inf[k]; });
    if (X.calificaciones) X.calificaciones[c.id] = []; if (Array.isArray(X.garantias)) X.garantias = X.garantias.filter((g) => String(g.caso) !== String(c.id));
    return X; };
})();
