// SIRIUS · Base simulada: lo que deja el SQL 227 (RG-8a · 18/12/2026) en «Ramos Técnicos y Generales» v2 (Borrador). La v1 vigente no cambia.
// · «En campo» de Presencial (campo.P) de cada campo según la hoja «Decisión de campos» aprobada por David: 'clave' (el inspector lo llena y es obligatorio) u 'opcional'.
//   Regla del SQL: no se baja un campo que ya era 'clave' ni se toca uno 'criterio'; no se tocan los que llena el mapa ni los que vienen de la solicitud (noTocar):
//   en la base ya son 'clave' (por eso el SQL entrega 83 clave · 106 opcional) y aquí quedan igual. Virtual guiada y Autoinspección no cambian.
// · Cada sección lleva «paso» (1 a 6; sin entrada, 5) y la versión, «pasosApp» (número, id, nombre y tipo). inspector_plantilla los entrega a la app (V8.7).
// · «Tipo de estructura» (rg_con_tipo): el campo de Descripción constructiva que la base tiene desde el SQL 207 (el tipo de cada estructura, que da el color de su huella)
//   y que la v2 del prototipo no traía; el SQL 227 lo marca 'clave'. Sus opciones son los tipos de estructura de la configuración (coloresEstructura).
// Lo aplica datos-cx-rg2b.js al armar la v2 de la base simulada (A.formularios). Con la base real manda lo publicado.
(function () {
  const W = window;
  const R = {
    pasos: [{ n: 1, id: 'entrevista', nombre: 'Llegada y entrevista', tipo: 'secciones' }, { n: 2, id: 'estructuras', nombre: 'Qué hay en el predio', tipo: 'secciones' },
      { n: 3, id: 'mapa', nombre: 'Mapa', tipo: 'mapa' }, { n: 4, id: 'linderos', nombre: 'Linderos', tipo: 'linderos' },
      { n: 5, id: 'secciones', nombre: 'Secciones del predio y de los ramos', tipo: 'secciones' }, { n: 6, id: 'cierre', nombre: 'Cierre y envío', tipo: 'cierre' }],
    pasoSec: { rg_gen: 1, rg_ocu: 1, rg_sin: 1, rg_con: 2, rg_ubi: 3, rg_lin: 4, rg_pmp: 6, rg_cnc: 6 }, pasoPorDefecto: 5,
    noTocar: ['rg_ubi_latitud', 'rg_ubi_longitud', 'rg_ubi_area_predio', 'rg_con_area', 'rg_gen_giro'],
    enCampo: {
    rg_gen_entrevistado: 'clave', rg_gen_cargo_entrevistado: 'clave', rg_gen_telefono: 'opcional', rg_gen_email: 'opcional', rg_gen_tipo_propiedad: 'clave', rg_gen_anio_inicio: 'clave',
    rg_gen_personal: 'opcional', rg_gen_ciiu: 'clave', rg_ubi_parroquia: 'opcional', rg_ubi_area_documento: 'opcional', rg_ubi_area_documento_fuente: 'opcional', rg_lin_tipo_riesgo: 'clave',
    rg_lin_descripcion: 'opcional', rg_lin_altura_colindante: 'opcional', rg_lin_tipo_estructura: 'opcional', rg_lin_distancia: 'clave', rg_nat_exposicion: 'clave', rg_nat_pararrayos: 'opcional',
    rg_nat_requiere_pararrayos: 'opcional', rg_nat_justificacion_pararrayos: 'clave', rg_con_nombre: 'clave', rg_con_tipo: 'clave', rg_con_plantas: 'clave', rg_con_pisos: 'clave',
    rg_con_altura_m: 'opcional', rg_con_subsuelos: 'clave', rg_con_anio_construccion: 'opcional', rg_con_conservacion: 'clave', rg_con_paredes: 'clave', rg_con_techo: 'clave',
    rg_con_estructura: 'opcional', rg_con_entrepisos: 'opcional', rg_con_resistencia_fuego: 'opcional', rg_con_dist_edificio_cercano: 'opcional', rg_con_medios_egreso: 'clave', rg_con_preexistencias: 'opcional',
    rg_ele_chk_01: 'clave', rg_ele_chk_02: 'clave', rg_ele_chk_03: 'clave', rg_ele_chk_04: 'clave', rg_ele_chk_05: 'clave', rg_ele_chk_06: 'clave',
    rg_ele_chk_07: 'clave', rg_ele_chk_08: 'clave', rg_ele_chk_09: 'clave', rg_ele_chk_10: 'clave', rg_ele_chk_11: 'clave', rg_ele_chk_12: 'clave',
    rg_ele_chk_13: 'clave', rg_ele_chk_14: 'clave', rg_ele_chk_15: 'clave', rg_ele_chk_16: 'clave', rg_ele_chk_17: 'clave', rg_ele_mantenimiento: 'clave',
    rg_ele_ultima_termografia: 'opcional', rg_pci_ext_existe: 'clave', rg_pci_extintores: 'clave', rg_pci_tipo_riesgo: 'opcional', rg_pci_ext_senalizados: 'opcional', rg_pci_ext_mantenimiento: 'clave',
    rg_pci_det_existe: 'clave', rg_pci_det_tipo: 'opcional', rg_pci_det_instalados: 'opcional', rg_pci_det_central: 'clave', rg_pci_det_senales: 'opcional', rg_pci_red_existe: 'clave',
    rg_pci_red_tipo: 'clave', rg_pci_reserva_m3: 'opcional', rg_pci_reserva_exclusiva: 'opcional', rg_ges_plan_emergencia: 'clave', rg_ges_plan_evaluacion: 'opcional', rg_ges_brigadas: 'clave',
    rg_ges_simulacros: 'opcional', rg_ges_orden_aseo: 'clave', rg_ges_cert_gestion: 'opcional', rg_ges_cert_gestion_cual: 'opcional', rg_ges_mant_equipos: 'opcional', rg_ges_trabajos_caliente: 'opcional',
    rg_ges_trabajos_altura: 'opcional', rg_ges_cert_ambiental: 'opcional', rg_ges_cert_social: 'opcional', rg_bom_permiso: 'clave', rg_sin_declarado: 'opcional', rg_pmp_afectacion: 'clave',
    rg_pmp_interrupcion: 'opcional', rg_pmp_paralizacion: 'opcional', rg_cnc_recomendacion_inspector: 'opcional', rg_rob_cerramiento: 'clave', rg_rob_cerramiento_altura: 'opcional', rg_rob_proteccion_adicional: 'clave',
    rg_rob_puertas: 'clave', rg_rob_ventanas: 'clave', rg_rob_vig_existe: 'clave', rg_rob_vig_tipo: 'opcional', rg_rob_vig_armada: 'opcional', rg_rob_vig_rondas: 'opcional',
    rg_rob_vig_turnos: 'clave', rg_rob_vig_dias: 'clave', rg_rob_vig_horario_inicio: 'opcional', rg_rob_vig_horario_fin: 'opcional', rg_rob_vig_empresa: 'opcional', rg_rob_cctv_existe: 'clave',
    rg_rob_cctv_tipo: 'opcional', rg_rob_cctv_conexion: 'opcional', rg_rob_cctv_cobertura: 'opcional', rg_rob_cctv_monitoreo_situ: 'opcional', rg_rob_cctv_monitoreo_remoto: 'opcional', rg_rob_cctv_grabacion: 'opcional',
    rg_rob_cctv_resguardo_dias: 'opcional', rg_rob_alarma_existe: 'clave', rg_rob_alarma_activacion: 'opcional', rg_rob_alarma_monitoreo: 'opcional', rg_rob_boton_panico: 'opcional', rg_dyv_monto_max: 'clave',
    rg_dyv_resguardo: 'clave', rg_dyv_vidrios_blindados_caja: 'opcional', rg_dyv_boton_panico_caja: 'opcional', rg_dyv_frecuencia_recoleccion: 'opcional', rg_dyv_transporte: 'clave', rg_ee_equipos: 'opcional',
    rg_ee_cuarto_existe: 'opcional', rg_ee_cuarto_distancia_fuentes: 'opcional', rg_ee_cuarto_humedad: 'clave', rg_ee_climatizacion: 'clave', rg_ee_temperatura: 'opcional', rg_ee_humedad_relativa: 'opcional',
    rg_ee_tierra: 'clave', rg_ee_circuitos_dedicados: 'opcional', rg_ee_ups: 'clave', rg_ee_ups_autonomia: 'opcional', rg_ee_supresor: 'clave', rg_ee_generador: 'opcional',
    rg_ee_detector_cuarto: 'opcional', rg_ee_extintor_tipo: 'clave', rg_ee_supresion: 'opcional', rg_ee_plan_mantenimiento: 'clave', rg_ee_respaldo_datos: 'opcional', rg_ee_plan_continuidad: 'opcional',
    rg_trc_tipo_obra: 'clave', rg_trc_area: 'clave', rg_trc_constructor: 'clave', rg_trc_avance: 'clave', rg_trc_fecha_inicio: 'opcional', rg_trc_fecha_fin: 'opcional',
    rg_trc_cerramiento: 'opcional', rg_trc_vigilancia: 'opcional', rg_trc_almacen_materiales: 'opcional', rg_ocu_clase_mrl: 'opcional', rg_ocu_carga_combustible: 'clave', rg_ocu_riesgo_nfpa: 'clave',
    rg_pro_procesos: 'opcional', rg_alm_nombre: 'clave', rg_alm_area: 'clave', rg_alm_altura_apilamiento: 'opcional', rg_alm_tipo: 'opcional', rg_alm_clase_mercancia: 'clave',
    rg_alm_separacion_techo: 'opcional', rg_alm_pasillos_libres: 'opcional', rg_alm_valor: 'opcional', rg_cmb_sustancias: 'opcional', rg_cmb_agr_01: 'opcional', rg_cmb_agr_02: 'opcional',
    rg_cmb_agr_03: 'opcional', rg_cmb_agr_04: 'opcional', rg_cmb_agr_05: 'opcional', rg_cmb_agr_06: 'opcional', rg_cmb_agr_07: 'opcional', rg_cmb_agr_08: 'opcional',
    rg_cmb_agr_09: 'opcional', rg_cmb_glp: 'opcional', rg_cmb_glp_ubicacion: 'opcional', rg_cmb_glp_kg: 'opcional', rg_maq_equipos: 'opcional', rg_maq_mantenimiento: 'clave',
    rg_maq_ultimo_mantenimiento: 'opcional', rg_maq_operadores_capacitados: 'opcional', rg_maq_protecciones: 'opcional', rg_bmb_tipo: 'clave', rg_bmb_listada: 'opcional', rg_bmb_caudal: 'opcional',
    rg_bmb_presion: 'opcional', rg_bmb_arranque_automatico: 'opcional', rg_bmb_pruebas: 'opcional', rg_bmb_energia_alterna: 'opcional' },
    tipoEstructura: { key: 'rg_con_tipo', despuesDe: 'rg_con_nombre', label: 'Tipo de estructura', help: 'El tipo de cada estructura: da el color de su huella en el mapa del predio (Mapas y capas › Tipos de estructura y colores).' },
    log: { at: '2026-12-18', by: 'Asesoría SIRIUS (SQL 227)', what: 'Quién llena cada campo en el sitio («En campo»: clave u opcional), el paso de la app de cada sección y los pasos de la app', reason: 'Decisión de David (18/12/2026): hoja «Decisión de campos» y maqueta v2 aprobadas' }
  };
  // Aplica el SQL 227 a una versión (en su lugar). Devuelve true si cambió algo. Se puede volver a ejecutar.
  R.aplicar = function (v) { if (!v || v.estado !== 'Borrador' || !Array.isArray(v.secs) || !v.secs.length) return false; let cambio = false; const cl = (x) => JSON.parse(JSON.stringify(x));
    const RG = (W.SIRIUS_PREDIO_REGLAS || {}), tipos = Object.keys(RG.coloresEstructura || {});
    const con = v.secs.find((s) => s.id === 'rg_con'), te = R.tipoEstructura;
    if (con && Array.isArray(con.fields) && !con.fields.some((x) => x.key === te.key)) { const i = con.fields.findIndex((x) => x.key === te.despuesDe), base = con.fields[i >= 0 ? i : 0];
      const f = Object.assign(cl(base), { key: te.key, label: te.label, type: 'Opción única', help: te.help, opts: tipos.slice(), alias: '', ia: false, llenado: { como: 'captura', donde: 'Campo', captura: 'Catálogo', obligatorio: 'terminar' } }); delete f.campo;
      con.fields.splice(i >= 0 ? i + 1 : 0, 0, f); cambio = true; }
    if (!Array.isArray(v.pasosApp)) { v.pasosApp = cl(R.pasos); cambio = true; }
    v.secs.forEach((s) => { if (s.paso == null) { s.paso = R.pasoSec[s.id] != null ? R.pasoSec[s.id] : R.pasoPorDefecto; cambio = true; }
      (s.fields || []).forEach((x) => { const c = x.campo && typeof x.campo === 'object' ? x.campo : null, P = c ? c.P || '' : '';
        let nuevo = R.noTocar.indexOf(x.key) >= 0 ? (P || 'clave') /* en la base ya son clave */ : R.enCampo[x.key]; if (!nuevo) { if (!c) x.campo = { P: null, V: null, A: null }; return; }
        if (P === nuevo || (P === 'clave' && R.noTocar.indexOf(x.key) < 0) || P === 'criterio') return;
        x.campo = Object.assign({ P: null, V: null, A: null }, c || {}, { P: nuevo }); cambio = true; }); });
    if (cambio) (v.log = Array.isArray(v.log) ? v.log : []).push(cl(R.log)); return cambio; };
  W.SIRIUS_SQL227 = R;
})();
