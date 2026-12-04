// SIRIUS · Cómo se llena cada campo (prototipo · etapa C2-7 · DEC-186; etapa C2-7b: catálogo de origen y dependencia). Lógica sobre SIRIUS_LLENADO (datos-llenado.js): atributos de cada campo de la
// plantilla «Vehículos livianos» («Cómo se llena», «Dónde se captura», «Obligatorio para») que usan el diseñador de formularios, el informe del
// back-office, la app del inspector y el PDF. aplicar(T) deja `llenado` en cada campo de la plantilla y, si declara «Catálogo de origen», toma la lista de los catálogos
// maestros (reemplaza el vínculo VL-F1 que estaba programado en datos-ejemplo.js). opcionesCampo filtra por el valor del campo padre («Depende de»).
// Etapa CT-1 · DEC-308: el «Catálogo de origen» se guarda en el propio campo (catalogo, dependeDe) en cualquier formulario; catDe(fd) lee el del campo y, si no tiene,
// el de SIRIUS_LLENADO.campos (Vehículos sigue igual). Catálogos nuevos: paises, marcasMaquinaria y modelosMaquinaria (filtrado por la marca).
// Etapa CAT-1b (SQL 138): lista(id, padre) es SiriusCatalogoValores.catalogoValores (sirius-catalogo-valores.js), la misma regla que catalogo_valores de la base para todos
// los ids; catalogos() y nombreCatalogo() también salen de ahí. Si el catálogo viene vacío, opcionesCampo usa las opciones propias del campo.
(function () {
  'use strict';
  const W = window; if (W.SiriusLlenado && W.SiriusLlenado.__v >= 4) return;
  const D = () => W.SIRIUS_LLENADO || {}, O = () => D().opciones || {};
  const NOM = () => Object.fromEntries((O().como || []).map(([k, l]) => [k, l])), OBL = () => Object.fromEntries((O().obligatorio || []).map(([k, l]) => [k, l]));
  function de(k) { return (D().campos || {})[k] || null; }
  function umbral(cfg) { return (cfg && cfg.umbral) || O().umbral || 90; }
  function nombreComo(k) { return NOM()[k] || k || '—'; }
  function nombreOblig(k) { return OBL()[k] || '—'; }
  // Texto corto: «Lectura de foto o documento · VIN grabado o Matrícula · 90 %», «Automático del sistema · Fecha y hora de la visita»…
  function texto(cfg) { if (!cfg) return 'Sin definir'; const b = nombreComo(cfg.como);
    if (cfg.como === 'auto') return b + (cfg.fuente ? ' · ' + cfg.fuente : '');
    if (cfg.como === 'lectura') return b + ' · ' + (cfg.pasos || []).join(' o ') + ' · ' + umbral(cfg) + ' %';
    if (cfg.como === 'captura') return b + ' · ' + (cfg.captura || 'Texto') + (cfg.catalogo ? ' · catálogo ' + nombreCatalogo(cfg.catalogo) : '');
    return b + ' · para confirmar' + (cfg.catalogo ? ' · catálogo ' + nombreCatalogo(cfg.catalogo) : ''); }
  // Etapa C2-7b · catálogos de origen (Administración › Catálogos). La lista sale de los catálogos maestros o de SIRIUS_EJEMPLO.catalogos.
  const CM = () => W.SIRIUS_CATALOGOS_MAESTROS || {}, K = () => ((W.SIRIUS_EJEMPLO || {}).catalogos) || {};
  const nz = (t) => String(t == null ? '' : t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
  const CV = () => W.SiriusCatalogoValores || null; // CAT-1b
  function catalogos() { const V = CV(); if (V) { const O0 = O().catalogos || []; return V.lista().map((c) => { const o = O0.find((x) => x.id === c.id); return Object.assign({}, c, { adminId: c.admin, admin: o ? o.admin : c.nombre }); }); } return (O().catalogos || []).slice(); }
  function nombreCatalogo(id) { const V = CV(); if (V && V.def(id)) return V.nombre(id); const c = (O().catalogos || []).find((x) => x.id === id); return c ? c.nombre : (id || '—'); }
  const modTxt = (o) => [o.modelo].concat((o.versiones || []).map((v) => o.modelo + ' ' + v));
  // lista(id, padre): opciones del catálogo; con padre, solo las del valor elegido en el campo padre (marca → modelos, modelo → versiones).
  function lista(id, padre) { const V = CV(); if (V) return V.catalogoValores(id, padre); /* CAT-1b: una sola regla */ const M = CM().marcas || [], tiene = padre != null && padre !== '';
    switch (id) {
      case 'marcas': return M.map((m) => m.marca);
      case 'modelos': return [].concat(...M.filter((m) => !tiene || nz(m.marca) === nz(padre)).map((m) => [].concat(...m.modelos.map(modTxt))));
      case 'versiones': { const out = []; M.forEach((m) => m.modelos.forEach((o) => { if (!tiene || modTxt(o).some((t) => nz(t) === nz(padre))) (o.versiones || []).forEach((v) => { if (!out.includes(v)) out.push(v); }); })); return out; }
      case 'colores': return (CM().colores || []).slice();
      case 'paises': return (CM().paises || []).slice();
      case 'marcasMaquinaria': return (CM().marcasMaquinaria || []).map((m) => m.marca);
      case 'modelosMaquinaria': return [].concat(...(CM().marcasMaquinaria || []).filter((m) => !tiene || nz(m.marca) === nz(padre)).map((m) => (m.modelos || []).map((o) => typeof o === 'string' ? o : o.modelo)));
      case 'licencias': return (CM().licencias || []).map((l) => l.codigo);
      case 'wmi': return (CM().wmi || []).map((x) => x.wmi);
      case 'provincias': return Object.keys((((c) => { const m = c.provinciaRegion; if (m && !Array.isArray(m)) return m; const o = {}; (Array.isArray(m) ? m : (c.prov || [])).forEach(r => { if (r && r.provincia) o[r.provincia] = r.region; }); return o; }))(K()));
      default: { const A = { coberturas: 'coberturas', extras: 'extras', piezas: 'piezas', danos: 'danos', gravedad: 'gravedad', noaseg: 'motivosNoAsegurable', verif: 'verificacion', sucursales: 'sucursales' }[id]; return A && Array.isArray(K()[A]) ? K()[A].map((x) => typeof x === 'string' ? x : (x && (x.nombre || x.n)) || '').filter(Boolean) : []; } } }
  // Opciones de un campo según sus atributos: catálogo de origen y, si depende de otro campo, el valor de ese campo (valores: { clave: valor }).
  // Sin valor en el padre, o con un padre fuera del catálogo, ofrece la lista completa (mismo comportamiento que el ajuste VL-F1).
  // CT-1: el catálogo del campo y, si no tiene, el de su configuración de llenado (SIRIUS_LLENADO).
  function catDe(fd) { if (!fd) return null; if (fd.catalogo) return { catalogo: fd.catalogo, dependeDe: fd.dependeDe || undefined }; const c = fd.llenado || de(fd.k || fd.key); return c && c.catalogo ? c : null; }
  function opcionesCampo(fd, valores) { const c = catDe(fd); if (!c || !c.catalogo) return ((fd && fd.opts) || []).slice();
    const pv = c.dependeDe ? (valores || {})[c.dependeDe] : null, f = pv ? lista(c.catalogo, pv) : []; if (f.length) return f; const L = lista(c.catalogo); return L.length ? L : ((fd && fd.opts) || []).slice(); /* CAT-1b: catálogo vacío → opciones propias */ }
  // ¿El valor está en el catálogo? Fuera del catálogo queda «Por confirmar» (regla de Catálogos maestros: se guarda tal cual y se avisa).
  function enCatalogo(fd, v, valores) { const c = catDe(fd); if (!c || !c.catalogo || v == null || v === '') return true; return opcionesCampo(fd, valores).some((t) => nz(t) === nz(v)); }
  // Campos que dependen de k (se limpian cuando cambia k).
  function dependientes(k, campos) { const C = D().campos || {}, out = Object.keys(C).filter((x) => C[x].dependeDe === k); (campos || []).forEach((f) => { const q = f && (f.k || f.key); if (q && f.catalogo && f.dependeDe === k && out.indexOf(q) < 0) out.push(q); }); return out; }
  function aplicar(T, soloCat) { if (!T || !T.campos) return T; /* soloCat (CT-1): solo el catálogo de los campos, sin atributos de llenado (formularios fuera de Vehículos) */
    Object.keys(T.campos).forEach((sid) => (T.campos[sid] || []).forEach((fd) => { const c = soloCat ? null : de(fd.k);
      if (fd.catalogo) { const l = lista(fd.catalogo); if (l.length) fd.opts = l; fd.opcionesDe = 'Catálogo ' + nombreCatalogo(fd.catalogo) + (fd.dependeDe ? ' (filtrado por ' + fd.dependeDe + ')' : ''); delete fd.optsPor; } /* CT-1: el catálogo del campo manda */
      if (!c) return; fd.llenado = c;
      if (c.catalogo && !fd.catalogo) { const l = lista(c.catalogo); if (l.length) fd.opts = l; fd.opcionesDe = 'Catálogo ' + nombreCatalogo(c.catalogo) + (c.dependeDe ? ' (filtrado por ' + c.dependeDe + ')' : ''); delete fd.optsPor; } }));
    if (!soloCat) T.versionLlenado = D().versionPlantilla || null; return T; }
  // En la app: los que la plantilla marca en Campo o Ambos (menos los automáticos, que llena el sistema).
  function enCampo(fd) { const c = fd && (fd.llenado || de(fd.k)); if (!c) return null; return (c.donde === 'Campo' || c.donde === 'Ambos') && c.como !== 'auto'; }
  // ¿Obligatorio para este momento? momento: 'terminar' (terminar la visita) o 'completar' (completar el informe: también lo de terminar).
  function obligatorio(fd, momento) { const c = fd && (fd.llenado || de(fd.k)); if (!c) return null; return momento === 'terminar' ? c.obligatorio === 'terminar' : c.obligatorio === 'terminar' || c.obligatorio === 'completar'; }
  function aplicarEjemplo() { const E = W.SIRIUS_EJEMPLO; if (E && E.plantillas && E.plantillas['Vehículos livianos v1']) aplicar(E.plantillas['Vehículos livianos v1']); if (E && E.plantillas && E.plantillas['Equipo y maquinaria v1']) aplicar(E.plantillas['Equipo y maquinaria v1'], true); /* CT-1 */ }
  aplicarEjemplo();
  W.SiriusLlenado = { __v: 4, catDe, de, umbral, texto, nombreComo, nombreOblig, aplicar, aplicarEjemplo, enCampo, obligatorio, opciones: O, catalogos, nombreCatalogo, lista, opcionesCampo, enCatalogo, dependientes };
})();
