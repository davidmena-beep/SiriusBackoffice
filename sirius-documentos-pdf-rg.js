// SIRIUS · PDF de Ramos Técnicos y Generales por secciones (v1.15 · etapa RG-10b · SQL 231 · 19/12/2026: con el tipo de riesgo del informe (perfilRiesgo de la versión),
//   lo que no aplica no se imprime —secciones, campos, valores de las filas y fotos— y no quedan títulos vacíos; «Tipo de riesgo: …» en la portada; módulos «No aplica · peso repartido»;
//   v1.14 · etapa RG-9a · 18/12/2026: las notas de voz (tipoArchivo «audio», paso «voz@…») no entran en el registro fotográfico ni en los conteos;
//   v1.13 · etapa RG-7d · 18/12/2026: «Capítulos del formulario» con el contenido del prototipo SAL-RG-01 leído de la
//   versión del formulario: por sección, bloques en el orden del documento (datos en tablas «Tabla N · grupo» con todos los campos —«—», «No aplica» y «No consultado · motivo»—,
//   lista de verificación con el resaltado por polaridad, observaciones con las reglas DEC-060, calificación del capítulo y sustento del mismo __scoring, documentos de respaldo
//   y registro fotográfico «Foto N · etiqueta · instancia · observación», con los mapas y rutas de Contexto externo y su fuente); secciones rgDatos, rgTexto, rgRecomendaciones,
//   rgDocumentos y rgAnexo (Resumen ejecutivo y Anexo de decisiones del calificador); numeración de fotos por orden de aparición; result.altos (alto usado de cada página);
//   v1.12 · etapa RG-7c · 18/12/2026: el documento sale de SiriusDocumentosPdf.de(formulario, versión del informe):
//   el Vigente de su papel (informe o resumen) entre los documentos de esa versión; aplica() ya no compara la plantilla del documento con el formulario sin «v2»; v1.11 · etapa RG-7b · 18/12/2026: los textos visibles que quedaban en el código (títulos por defecto, encabezados de tabla, «Sin dato», «No aplica», «Pendiente», plurales, empresa…) salen de los textos del documento con TXK y PLK; v1.10 · etapa RG-7a · 18/12/2026: la portada (rgPortada) con las propiedades de la Portada de Vehículos —lema, línea de la
//   derecha, sello, tarjetas con etiqueta, valor y subtítulo de la lista de fórmulas y la tarjeta Resultado— y los textos fijos del documento (estiloDoc.textos o los de
//   SIRIUS_DOCUMENTOS_PDF_TEXTOS); la vista previa del diseñador (opts.vista) no se registra en la base; el registro del lienzo guarda la sección por su posición;
//   v1.9 · etapa RG-6g · 17/12/2026: al preparar el documento, SiriusPredioConfig.usar(formulario, versión del informe): los linderos
//   y las áreas del predio salen de la configuración de esa versión (versión.predio) sobre la general; v1.8 · etapa RG-4i · SQL 215: fila «{terreno}» de Identificación (el lote medido en el mapa frente al área según documento,
//   con su fuente y la diferencia con el margen de la validación del terreno); la tabla «Estructuras del predio» por etiqueta de columna (identificacion.estructuras.columnas):
//   «Área dibujada» con largo × ancho, «Plantas» (datos.plantas de la huella o el número de plantas de su fila) y «Área de construcción» con su origen («Huella × 2 plantas»,
//   «Escrita por el inspector» o «Editado · Back-office»); v1.7 · etapa RG-4h: el lote de la portada con la letra de cada lado (N, E, S, O) en un círculo de su color fuera del lote
//   y, en la leyenda de «Estructuras del predio», el largo de cada lado («N · 44 m»), de SiriusPredio.paraPdf (geo.lados, de SIRIUS_PREDIO_REGLAS.app.linderos); v1.6 · etapa RG-4e: si el bien no tiene punto de la inspección (ni latitud y longitud en el informe, ni punto en predio_de_caso), el mapa
//   de identificación usa el punto que confirmó Coordinación, con «<etiqueta> (origen)» en la píldora (identificacion.coordinacion del documento); v1.5 · etapa RG-4c: las huellas de la portada con el color de su tipo de estructura (SiriusPredio.colorEstructura) y la
//   etiqueta «nombre / largo × ancho m · área m²» con el texto de contraste AA; debajo de la identificación, la leyenda de los tipos presentes y la tabla «Estructuras del predio»
//   (Estructura, Tipo, Área dibujada, Largo × ancho, Pisos, Altura; cuadro del color en cada fila; «—» si falta un dato), vectorial y sin partirse entre páginas; v1.4 · etapa RG-4b: si el predio del caso tiene lote o huellas (SiriusPredio.paraPdf: predio_de_caso y las capas de sirius-mapas),
//   el mapa de identificación de la portada los dibuja —lote con el acento, huellas azul oscuro al 40 %, punto con su círculo de precisión— sobre la imagen satelital de las mismas
//   capas (o sobre un fondo suave si las teselas no cargan), con su atribución; filas «{predio}» (PRD-…) y «{nivel}» (nivel y nombre de SIRIUS_PREDIO_REGLAS); v1.3 · etapa RG-3f: unidades «singular|plural» (SiriusFormula.unidad) y con superíndice (el motor vectorial); los puntos de cada
//   fila salen de __scoring.crits[].filas (el mismo cálculo de la tabla), nunca de una evaluación aparte; tablas de grillas con el nombre de la columna (SiriusGrilla.nombreCol),
//   cabecera en hasta dos líneas y anchos por contenido; cabecera de las páginas internas con el cantón de la ubicación (o la sucursal); v1.2 · etapa RG-3e: con un solo bien la conexión no arma c.riesgos —ni _rid, ni el bien en riesgosBase—: la referencia es «<caso>-U1»
//   (la regla de la conexión y de documento_registrar › sirius_riesgo_ref) y los datos del bien salen del caso (c.total, c.estado, c.bien); con varios bienes, el que coincide con
//   la referencia o la descripción del informe; si ninguno coincide, «No se encontró el bien del informe en el caso»; v1.1 · etapa RG-3d: la referencia del bien —riesgoId, _rid o la del primer bien del caso, «<caso>-U<n>»—, nunca su descripción;
//   sin referencia, el PDF no se registra y avisa «No se encontró el bien del informe en el caso»; v1.0 · etapa RG-3c · 13/12/2026): «Informe técnico» (uso interno) y «Resumen para el APS» con el diseño
// de los PDF de Vehículos y Equipo, dibujados por el motor vectorial (sirius-pdf-vector.js: jsPDF, Helvetica, A4, paleta K, márgenes del documento).
// · Las secciones de cada documento viven en SIRIUS_DOCUMENTOS_PDF (rgt-informe y rgt-resumen, formulario «Ramos Técnicos y Generales» desde la v2): portada, calificación,
//   garantías, criterio y decisión, capítulos del formulario, resultado por ramo, tarjetas, fotos y firmas, con sus opciones (campos, textos, colores por nivel…).
// · Calificación: respuestas.__scoring final del informe (o, antes de enviar, el resultado final en vivo que arma el Back-office); escala, bandas, colores,
//   módulos y el umbral de la regla de severidad por módulo («Módulo crítico») salen del modelo vigente (SiriusScoring.modeloDe, SIRIUS_MODELOS_CALIFICACION).
// · Garantías: las de la base para el caso (SIRIUS_CONEXION.garantias) y las que piden las reglas de severidad que se cumplieron, cruzadas con el catálogo de
//   seguimientos (el id del modelo «gar-inc-03» con el código «GAR-INC-03», sin distinguir mayúsculas): código, tipo, norma, título, hallazgo con sus {campo}
//   llenados, solución, «Aplica a» (las filas de la sección que repite donde no se cumple la condición; si no repite, la ubicación del catálogo o «Predio completo»),
//   evidencia, origen, plazo y prioridad.
// · Capítulos: las secciones del formulario v2 en su orden y solo con datos; una sección que repite sale como una tarjeta por fila («1 de 3») con su resumen, sus datos
//   con los puntos del criterio que los usa y sus fotos; Linderos como croquis (el lado bajo la distancia mínima, en rojo) y Riesgos de la naturaleza como fichas.
// · El Resumen para el APS nunca muestra puntajes, bandas, módulos, criterios ni nombres de reglas.
// · Código de verificación y registro en la base (documentoRegistrar) con la regla de Vehículos; marca BORRADOR mientras el caso no está determinado.
// · Sin cortes: una tarjeta de fila, una garantía, una fila de fotos o una ficha no se parten; un capítulo no queda solo al pie.
// SiriusPdfRGVisor: el panel lateral con la vista previa (pdf.js) de los dos documentos y la descarga, para «Criterio y decisión» del Back-office.
(function () {
  const W = window, RAYA = '—';
  const V = () => W.SiriusPdfVector, DPm = () => W.SiriusDocumentosPdf || {};
  const DOCS = { informe: 'rgt-informe', resumen: 'rgt-resumen' };
  const FIN = ['Inspeccionado', 'Enviado a emisión', 'Emitida', 'No emitida'];
  const sd = (x) => String(x == null ? '' : x);
  const vacio = (x) => x == null || (Array.isArray(x) ? !x.length : sd(x).trim() === '' || sd(x).trim() === '[]');
  const z2 = (n) => String(n).padStart(2, '0');
  const norm = (s) => sd(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  const lc1 = (s) => { const t = sd(s); return t ? t.charAt(0).toLowerCase() + t.slice(1) : t; };
  const mayus1 = (s) => { const t = sd(s); return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; };
  const cia = () => W.SIRIUS_COMPANIA || {};
  function leer(x) { if (typeof x === 'number') return isFinite(x) ? x : null; const s = sd(x).trim(); if (!s) return null; const C = cia(); if (C.leerNumero) { const r = C.leerNumero(s); return r && r.n != null && isFinite(r.n) ? r.n : null; } const n = Number(s.replace(',', '.')); return isFinite(n) ? n : null; }
  function miles(n, dec) { const m = (cia().moneda) || {}, sm = m.separadorMiles || '.', sdc = m.separadorDecimal || ','; const neg = n < 0, a = Math.abs(n); const s = dec != null ? a.toFixed(dec) : (Number.isInteger(a) ? String(a) : String(Math.round(a * 1e6) / 1e6)); const p = s.split('.'); return (neg ? '-' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, sm) + (p[1] ? sdc + p[1] : ''); }
  const f1 = (n) => miles(Math.round(Number(n) * 10) / 10, 1);
  const fP = (n) => { const r = Math.round(Number(n) * 10) / 10; return Number.isInteger(r) ? miles(r) : miles(r, 1); };
  const usd = (n) => { const C = cia(); return C.formatoMonto ? C.formatoMonto(n, Number.isInteger(n) ? { decimales: 0 } : undefined) : miles(n, 2); };
  const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  /* RG-7b: textos del documento en curso (estiloDoc.textos) o su valor por defecto (SIRIUS_DOCUMENTOS_PDF_TEXTOS); el motor no escribe textos visibles */
  let TXr = null; const TXK = (k, vars) => { const X = W.SiriusTextosPdf; return X ? X.de(TXr, 'rg', k, vars, true) : ''; }, PLK = (k) => { const X = W.SiriusTextosPdf; return X ? X.formas(TXr, 'rg', k) : ['', '']; };
  const pluralDe = (s) => { const X = W.SiriusCxInforme; return X && X.plural ? X.plural(s) : s + 's'; };
  const fechaHora = (t) => { const D = DPm(); const r = D.fechaHoraEc ? D.fechaHoraEc(t) : null; return r || sd(t); };
  const soloFecha = (t) => fechaHora(t).split(' · ')[0];
  const corto = (e) => { const x = (((W.SIRIUS_FLUJO || {}).estados) || []).find((z) => z.nombre === e); return x ? x.corta : e; };
  const lista = (v) => { if (Array.isArray(v)) return v.map(sd); const s0 = sd(v); if (/^\s*\[/.test(s0)) { try { const a = JSON.parse(s0); if (Array.isArray(a)) return a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : sd(x))); } catch (e) { /* texto */ } } return s0.split(/\s*,\s*/).filter(Boolean); };
  const cmpOp = (a, op, b) => (op === '>=' ? a >= b : op === '>' ? a > b : op === '<' ? a < b : op === '<=' ? a <= b : op === '=' || op === '==' ? a === b : op === '!=' ? a !== b : false);

  // ---------- Contexto del documento ----------
  function formDe(form) { const F = W.SIRIUS_FORMULARIOS || {}, SS = W.SiriusScoring, lim = (t) => (SS && SS.limpio ? SS.limpio(t) : sd(t)); return (F.formularios || []).find((x) => x && (lim(x.name) === form || (x.nombreAnterior && lim(x.nombreAnterior) === form))) || null; }
  // RG-7c: la versión del formulario del informe (la que da las secciones): la del informe o la vigente, y si no tiene secciones, la última por secciones.
  function verFormulario(form, inf) { const F = W.SIRIUS_FORMULARIOS || {}, f = formDe(form); if (!f) return null;
    const n = Number(inf && inf.plantillaVersion) || Number((F.vigentes || {})[f.id]) || 0, vs = f.versions || []; return vs.find((x) => Number(x.n) === n && (x.secs || []).length) || vs.slice().reverse().find((x) => (x.secs || []).length) || null; }
  function secsFormulario(form, inf) { const v = verFormulario(form, inf); return (v && v.secs) || []; }
  // RG-7c: el documento de un papel (informe o resumen) para el informe: el Vigente de ese papel entre los documentos de la versión del formulario (SiriusDocumentosPdf.de).
  function docPara(id, inf) { const D = DPm(), SS = W.SiriusScoring, form = SS && SS.formularioDe ? SS.formularioDe(inf) : '', f = formDe(form), v = verFormulario(form, inf), did = DOCS[id] || id; if (!f || !v || !D.vigentePara || !D.de) return null;
    const nombres = [f.name, f.nombreAnterior].map((x) => sd(x).trim()).filter((x, i, a) => x && a.indexOf(x) === i); for (const nm of nombres) { if (!D.de(nm, v.n).length) continue; const d = D.vigentePara(did, nm, v.n); if (d) return d; } return null; }
  // ¿El informe es de un formulario por secciones (v2)? Lo usa el Back-office para ofrecer estos documentos.
  // RG-7c: cuando la versión del formulario del informe (por secciones) tiene el documento de este motor (SiriusDocumentosPdf.de), sin comparar nombres con «v2».
  function aplica(inf) { if (!inf) return false; const SS = W.SiriusScoring, form = SS && SS.formularioDe ? SS.formularioDe(inf) : ''; return !!form && secsFormulario(form, inf).length > 0 && !!docPara('informe', inf); }
  // RG-3e: la referencia del bien como la arma la conexión («<caso>-U<n>»). 1) riesgoId del informe; 2) el bien abierto (o.rid o c._rid); 3) en c.riesgos, el único bien
  // o el que coincide con la referencia o la descripción del informe; 4) sin c.riesgos (un solo bien: la conexión no arma la lista), «<caso>-U1». Con varios bienes y ninguno que coincida, ''.
  function refBien(inf, c, o) { const i0 = inf || {}, c0 = c || {}, dir = sd(i0.riesgoId || (o && o.rid) || c0._rid || '').trim(); if (dir) return dir;
    const RL = Array.isArray(c0.riesgos) ? c0.riesgos.filter((r) => r && r.id != null) : [], RB = Array.isArray(c0.riesgosBase) ? c0.riesgosBase : []; if (!RL.length) return c0.id != null ? sd(c0.id) + '-U1' : '';
    if (RL.length === 1) return sd(RL[0].id); const q = norm(i0.riesgo); if (!q) return '';
    const r = RL.find((x) => [x.id, x.label, x.placa, x.detalle, x.descripcion, (RB.find((b) => sd(b.id) === sd(x.id)) || {}).descripcion].some((t) => t && norm(t) === q)); return r ? sd(r.id) : ''; }
  function preparar(o) {
    const c = o.caso || {}, inf = o.informe || {}, val0 = o.val || {}, T = o.tpl || {}, X = W.SIRIUS_CONEXION || {}, SS = W.SiriusScoring;
    const form = SS && SS.formularioDe ? SS.formularioDe(inf) : '', fSecs = secsFormulario(form, inf), PCx = W.SiriusPredioConfig, _u = PCx && PCx.usar ? PCx.usar(form, inf && inf.plantillaVersion) : null /* RG-6g: linderos y áreas de la versión del formulario del informe */, md = SS && SS.modeloDe && form ? SS.modeloDe(form) : null, m = md && md.m ? md.m : null;
    /* RG-10b · SQL 231: con el tipo de riesgo del informe (perfilRiesgo de la versión del formulario), lo que no aplica no se imprime: ni la sección, ni el campo, ni su valor
       en una fila, ni la foto. Los datos siguen en el informe; aquí solo se dejan fuera. */
    const vF = verFormulario(form, inf), PRx = W.SiriusPerfilRiesgo, perF = PRx && vF ? PRx.perfil(vF) : null, tipoR = perF ? PRx.tipoDe(vF, val0) : '', MNA = tipoR ? PRx.mapa(vF, tipoR) : null;
    const val = MNA ? Object.keys(val0).reduce((o2, k) => { if (!MNA.campos[k]) o2[k] = val0[k]; return o2; }, {}) : val0, sinNA = (vs) => (MNA ? Object.keys(vs || {}).reduce((o2, k) => { if (!MNA.campos[k]) o2[k] = vs[k]; return o2; }, {}) : vs || {});
    const gu = SS && SS.guardadoDe ? SS.guardadoDe(inf.respuestas) : null, s = gu && gu.modo === 'final' ? gu : (o.scoring || gu || null);
    const repDe = (id) => { const sm = (T.secMeta || {})[id]; if (sm && sm.rep) return sm.rep; const f = fSecs.find((x) => x.id === id); return (f && f.rep) || null; };
    let secs = (T.secciones || []).map((x) => (Array.isArray(x) ? { id: x[0], label: x[1] } : { id: x.id, label: x.label || x.nombre })).map((x) => ({ id: x.id, label: x.label, campos: ((T.campos || {})[x.id] || []).slice(), rep: repDe(x.id) }));
    if (!secs.length) secs = fSecs.map((x) => ({ id: x.id, label: x.label, rep: x.rep || null, campos: (x.fields || []).map((f) => ({ k: f.key, l: f.label, t: f.type, unidad: f.unidad, opts: f.opts })) }));
    if (MNA) secs = secs.filter((sc) => !MNA.secs[sc.id]).map((sc) => Object.assign({}, sc, { campos: sc.campos.filter((f) => !MNA.campos[f.k]) })); /* RG-10b */
    const fd = {}; secs.forEach((sc) => sc.campos.forEach((f) => { fd[f.k] = Object.assign({ sid: sc.id }, f); }));
    /* RG-7d: de la versión del formulario, lo que la plantilla del caso no trae: polaridad, origen, espejo (lee), si no se repite por fila y las columnas de la grilla */
    const secDef = {}; fSecs.forEach((sc) => { secDef[sc.id] = sc; (sc.fields || []).forEach((f) => { const x = fd[f.key]; if (!x) return; [['pol', f.pol], ['origen', f.origen], ['lee', f.lee], ['noRepite', f.noRepite], ['cols', f.cols], ['grupo', f.grupo], ['unidad', f.unidad], ['na', f.na]].forEach(([k, v]) => { if (x[k] === undefined && v !== undefined && v !== '') x[k] = v; }); }); });
    /* RG-3d/RG-3e: la referencia del bien (riesgoId del informe, el bien abierto, la del bien de c.riesgos o «<caso>-U1» con un solo bien), nunca inf.riesgo como referencia */
    const rid = refBien(inf, c, o), RL = Array.isArray(c.riesgos) ? c.riesgos : [], RB = Array.isArray(c.riesgosBase) ? c.riesgosBase : [], uno = RL.length <= 1;
    const r0 = (rid && RL.find((r) => sd(r.id) === rid)) || null, b0 = (rid && RB.find((r) => sd(r.id) === rid)) || null;
    /* un solo bien: lo que falte de la lista sale del caso (suma c.total o la del bien, estado y descripción) */
    const riesgo = r0 || (rid && uno ? { id: rid, estado: c.estado, label: c.bien || '' } : {}), sumaC = c.total != null ? c.total : c.suma, rb = b0 ? (b0.suma == null && uno && sumaC != null ? Object.assign({}, b0, { suma: sumaC }) : b0) : (rid && uno ? { id: rid, suma: sumaC, descripcion: c.bien || '' } : {});
    const CXI = W.SiriusCxInforme, cacheF = {};
    const filas = (sid) => { if (cacheF[sid]) return cacheF[sid]; const sc = secs.find((x) => x.id === sid), rep = sc && sc.rep; if (!rep) return (cacheF[sid] = []);
      let L = []; if (CXI && CXI.filasSeccion) { const r = CXI.filasSeccion(val, { id: sid, rep }); L = (r && r.filas) || []; } else L = (lista(val[sid]).length ? JSON.parse(sd(val[sid])) : []).map((o0) => ({ _fila: o0._fila, _nombre: o0._nombre, vals: o0 }));
      return (cacheF[sid] = L.map((f, i) => ({ _fila: sd(f._fila), nombre: CXI && CXI.tituloFila ? CXI.tituloFila(rep, f, i) : (f._nombre || f._fila), vals: sinNA(f.vals) /* RG-10b */, meta: f.meta || {} /* RG-4i: _areaOrigen */ }))); };
    // Fotos del caso (la base): número correlativo («Foto N»), sección y fila de la que son evidencia.
    let nF = 0; const fotos = (o.evidencias || []).filter((x) => x && x.tipo !== 'video' && x.tipoArchivo !== 'video' && x.tipoArchivo !== 'documento' && x.tipoArchivo !== 'audio' && !/^voz@/.test(sd(x.paso)) /* RG-9a: las notas de voz no son fotos */ && !(PRx && PRx.fotoNA(MNA, x)) /* RG-10b */ && (!x.riesgo || !rid || sd(x.riesgo) === rid)).map((x) => { nF++; const nom = x.nombre || x.titulo || mayus1(sd(x.paso || TXK('foto')).replace(/^rg_/, '').replace(/_/g, ' ')), g = Array.isArray(x.gps) ? x.gps : null;
      return { n: nF, F: TXK('fotoN', { n: nF }), nombre: nom, seccion: sd(x.seccion), fila: sd(x.fila || ''), portada: !!x.portada, url: x.url || '', ph: nom, at: x.hora ? fechaHora(x.hora) : '', gps: g,
        etq: sd(x.etiqueta || nom), obs: sd(x.observacion || x.obs || ''), fuente: sd(x.fuente || ''), canal: sd(x.canal || ''), estado: sd(x.estado || '') /* RG-7d */ }; });
    /* RG-7d: documentos del informe (Documentos de respaldo): nombre, páginas, campos que se leyeron de él y la sección */
    const docs = (o.evidencias || []).filter((x) => x && (x.tipoArchivo === 'documento' || x.tipo === 'documento') && (!x.riesgo || !rid || sd(x.riesgo) === rid)).map((x) => ({ nombre: sd(x.nombre || x.titulo || ''), paginas: Number(x.paginas) || 0, campos: (x.campos || x.camposLeidos || []).map(sd), seccion: sd(x.seccion || ''), cumpleEn: (x.cumpleEn || []).map(sd) }));
    const crits = (m && m.criterios) || [], critS = (s && s.crits) || [];
    const ev = (c.visita || {}), calL = ((X.calificaciones || {})[c.id] || []).filter((x) => x && /asegurable/i.test(sd(x.veredicto)) && (!x.riesgoId || sd(x.riesgoId) === rid)), cal = calL.length ? calL[calL.length - 1] : null;
    const FL = W.SIRIUS_FLUJO || {}; let estado = sd((riesgo.riesgo_estado || {}).estado || riesgo.estado || c.estado); estado = (FL.alias || {})[estado] || estado;
    const veredicto = cal ? sd(cal.resultado || cal.veredicto) : sd((riesgo.riesgo_estado || {}).veredicto || '');
    return { tipoR: perF && tipoR ? { tipo: tipoR, nombre: perF.nombre } : null /* RG-10b */, resp: inf.respuestas || {}, secDef, docs, c, inf, val, T, X, s, m, md, form, secs, fd, rid, riesgo, rb, filas, fotos, crits, critS, visita: ev, cal, estado, veredicto, usuario: o.usuario || '', ramos: (c.ramos && c.ramos.length ? c.ramos : [c.ramo]).filter(Boolean) };
  }
  // Valor de un campo como se imprime: número con separadores y unidad, dinero con el formato de la compañía, listas con «, ».
  function txt(d, k, v0) { const f = d.fd[k] || {}, v = v0 !== undefined ? v0 : d.val[k]; if (vacio(v)) return ''; if (Array.isArray(v) || (typeof v === 'string' && /^\s*\[/.test(v))) { const L = lista(v); return L.some((x) => /^\{/.test(x)) ? '' : L.join(', '); }
    if (typeof v === 'boolean') return v ? TXK('si') : TXK('no'); const t = f.t || '', u = sd(f.unidad).trim(), s0 = sd(v).trim();
    if (/^(Número|Cálculo|Decimal|Entero|Moneda|Porcentaje)$/.test(t) && /^-?[\d.,\s]+$/.test(s0)) { const n = leer(s0); if (n == null) return s0; if (t === 'Moneda' || /^(USD|\$)$/i.test(u)) return usd(n); if (!u && (/anio|año/i.test(k + ' ' + (f.l || '')))) return String(n); if (t === 'Porcentaje' || u === '%') return miles(n) + ' %'; return miles(n) + (u ? ' ' + uni(u, n) : ''); }
    return s0; }
  const uni = (u, n) => { const F = W.SiriusFormula; return F && F.unidad ? F.unidad(u, n) : sd(u); }; /* RG-3f: «singular|plural» */
  const lab = (d, k) => ((d.fd[k] || {}).l) || k;
  const tpl = (d, t, vals) => { let falta = false; const r = sd(t).replace(/\{(\w+)\}/g, (m0, k) => { const x = txt(d, k, vals && !vacio(vals[k]) ? vals[k] : undefined); if (!x) falta = true; return x; }); return falta ? '' : r.trim(); };
  // Puntos de un criterio con los valores de una fila (o del informe): la misma tabla del modelo («Tabla de opciones», «Condición», «Mejor opción», «Sí/No»).
  function evalSi(si, get) { const cs = (si && si.conds) || [], f = (cd) => { const v = get(cd.k), vs = (cd.vals || []).map(norm), lv = lista(v).length ? lista(v) : [''] /* RG-3f: sin llenar = vacío, como el motor */;
      switch (cd.op) { case 'es': case 'en': case 'es uno de': return vs.includes(norm(v)); case 'no es': case 'no_en': case 'no es uno de': return !vs.includes(norm(v)); case 'incluye': case 'incluye alguno': return lv.some((x) => vs.includes(norm(x))); case 'incluye todos': return vs.every((x) => lv.map(norm).includes(x));
        default: { const a = leer(v), b = cd.campo ? leer(get(cd.campo)) : leer(cd.v); return a != null && b != null && cmpOp(a, cd.op, b); } } };
    return !cs.length ? true : si.une === 'alguna' ? cs.some(f) : cs.every(f); }
  function ptsFila(d, k, vals) { const tb = k.tabla || [], max = k.ref != null ? Number(k.ref) : Math.max(0, ...tb.map((t) => Number(t.p) || 0)), get = (x) => (vals && !vacio(vals[x]) ? vals[x] : d.val[x]), ks = k.campos || [];
    if (!ks.some((x) => !vacio(vals && x in vals ? vals[x] : null))) return null;
    if (/^Condici/.test(k.forma || '')) { for (const t of tb) { if (!t.si) return t.p == null ? null : { p: Number(t.p), max }; if (evalSi(t.si, get)) return t.p == null ? null : { p: Number(t.p), max }; } return null; }
    if (/^Mejor/.test(k.forma || '')) { const L = lista(get(ks[0])).map(norm), ps = tb.filter((t) => L.includes(norm(t.cuando)) && t.p != null).map((t) => Number(t.p)); return ps.length ? { p: Math.max(...ps), max } : null; }
    const v = norm(get(ks[0])), t = tb.find((t0) => norm(t0.cuando) === v); return t && t.p != null ? { p: Number(t.p), max } : null; }
  // ---------- Garantías: base del caso + reglas de severidad, con el catálogo de seguimientos ----------
  const catalogo = (d) => { const X = d.X; return (X && Array.isArray(X.catalogoSeguimientos) ? X.catalogoSeguimientos : ((W.SIRIUS_EJEMPLO || {}).catalogoSeguimientos)) || []; };
  function aplicaA(d, it, cfg) { const todo = (cfg && cfg.aplicaTodo) || TXK('predioCompleto'); if (!it) return todo; const cu = it.cumplido || null, cr = (id) => d.crits.find((x) => x.id === id);
    let K = [], cond = null;
    if (cu && cu.t === 'campo' && cu.k) { K = [cu.k]; cond = (vals) => (cu.vals || []).map(norm).includes(norm(vals[cu.k])); }
    else { const k0 = cu && cu.t === 'criterio' ? cr(cu.crit) : cr(it.relacion); if (k0) { K = k0.campos || []; const op = cu && cu.t === 'criterio' ? cu.op : '>=', v = cu && cu.t === 'criterio' && cu.v != null ? Number(cu.v) : null, kS = (d.critS || []).find((x) => x.id === k0.id), FS = kS && Array.isArray(kS.filas) ? kS.filas : null;
        cond = (vals, fila) => { if (FS) { const z = FS.find((q) => q.fila === fila); return !z || cmpOp(Math.round(z.pts * 100) / 100, op || '>=', v != null ? v : kS.max); } const p = ptsFila(d, k0, vals); return !p || cmpOp(p.p, op || '>=', v != null ? v : p.max); }; /* RG-3f: con las filas del cálculo */ }
      else if (d.fd[it.relacion]) K = [it.relacion]; }
    const sid = K.map((k) => (d.fd[k] || {}).sid).find(Boolean), sc = sid && d.secs.find((x) => x.id === sid);
    if (sc && sc.rep && cond) { const F = d.filas(sid).filter((f) => K.some((k) => !vacio(f.vals[k]))), malas = F.filter((f) => !cond(f.vals, f._fila)); if (malas.length) return malas.map((f) => f.nombre).join(', '); }
    return it.ubicacion ? marcadores(d, it.ubicacion, '') : todo; }
  // RG-7d: marcadores del catálogo: {campo} (valor del informe), {campo·Instancia} (el de esa fila), {conteo campo} (filas de la grilla o de la sección) y [campo] (en «Aplica a»).
  function marcadores(d, t, sinDato) { const enFila = (k, inst) => { const sid = (d.fd[k] || {}).sid, F = sid ? d.filas(sid) : [], f = F.find((x) => norm(x.nombre) === norm(inst) || norm(x._fila) === norm(inst)); return f ? txt(d, k, f.vals[k]) : ''; };
    const conteo = (k) => { const v = d.val[k]; let a = null; try { a = Array.isArray(v) ? v : JSON.parse(sd(v) || 'null'); } catch (e) { a = null; } if (Array.isArray(a)) return String(a.length); const sid = (d.fd[k] || {}).sid; return sid ? String(d.filas(sid).length) : ''; };
    const uno = (x) => { const m1 = /^conteo\s+(\w+)$/i.exec(x), m2 = /^(\w+)\s*·\s*(.+)$/.exec(x); if (m1) return conteo(m1[1]); if (m2) return enFila(m2[1], m2[2]); const v = txt(d, x); if (v) return v; const sid = (d.fd[x] || {}).sid, f = sid ? d.filas(sid).find((r) => !vacio(r.vals[x])) : null; return f ? txt(d, x, f.vals[x]) : ''; };
    return sd(t).replace(/\{([^{}]+)\}/g, (m0, x) => uno(x.trim()) || (sinDato == null ? TXK('sinDatoMin') : sinDato)).replace(/\[(rg_\w+)\]/g, (m0, k) => uno(k) || lab(d, k)); }
  function garantias(d, cfg) { const cat = catalogo(d), byId = (id) => cat.find((x) => norm(x.id) === norm(id) || norm(x.codigo) === norm(id)) || null, out = [];
    const add = (id, origen, nombre) => { const it = byId(id), key = it ? sd(it.codigo).toUpperCase() : sd(id).toUpperCase(); let g = out.find((x) => x.key === key);
      if (!g) { g = { key, it, codigo: it ? it.codigo : key, titulo: (it && it.titulo) || nombre || key, origenes: [], base: null }; out.push(g); } if (origen && !g.origenes.includes(origen)) g.origenes.push(origen); return g; };
    ((d.X && d.X.garantias) || []).filter((g) => g && sd(g.caso) === sd(d.c.id) && g.estado !== 'Retirada' && (!g.riesgo || !d.rid || sd(g.riesgo) === d.rid)).forEach((g) => { const x = add(g.codigo || g.id, '', g.titulo); x.base = g; if (g.titulo) x.titulo = g.titulo; });
    ((d.s && d.s.severidad) || []).forEach((r) => (r.garantias || []).forEach((gg) => add(gg.id, r.nombre + (gg.modulo ? ' (' + gg.modulo + ')' : ''), gg.nombre)));
    const cr = (id) => d.crits.find((x) => x.id === id);
    return out.map((g) => { const it = g.it || {}, b = g.base || {}, plazo = b.plazoDias != null ? Number(b.plazoDias) : b.plazo_dias != null ? Number(b.plazo_dias) : it.plazo != null ? Number(it.plazo) : null, k0 = cr(it.relacion);
      const hall = marcadores(d, sd(it.hallazgo)) /* RG-7d: {campo}, {campo·Instancia} y {conteo campo}; nunca la clave */;
      const origen = g.origenes.length ? g.origenes.join(' · ') : b.origen ? TXK('definidaPor', { origen: lc1(b.origen) }) : k0 ? TXK('criterioOrigen', { id: k0.id, nombre: k0.nombre }) : '';
      return { estado: b.estado && b.estado !== 'Propuesta' ? b.estado : '', codigo: g.codigo, tipo: it.tipo || b.tipo || TXK('garantia'), norma: it.norma || '', titulo: g.titulo, hallazgo: hall, solucion: b.texto || it.solucion || '', aplica: aplicaA(d, g.it, cfg), evidencia: it.evidencia || '', origen, plazo, prioridad: b.prioridad || it.prioridad || '', ramos: it.ramos || [] }; }); }

  // ---------- Dibujo (piezas nuevas con el Lienzo del motor vectorial) ----------
  const PAG_W = 210, LIM = 284;
  function rr(L, x, y, w, h, r, fill, stroke, lw) { const d = L.doc; if (fill) d.setFillColor(fill); if (stroke) { d.setDrawColor(stroke); d.setLineWidth(lw || 0.3); } d.roundedRect(x, y, w, h, r, r, fill && stroke ? 'FD' : fill ? 'F' : 'S'); }
  function poly(L, pts, color) { const d = L.doc; if (pts.length < 3) return; d.setFillColor(color); const seg = []; for (let i = 1; i < pts.length; i++) seg.push([pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]); d.lines(seg, pts[0][0], pts[0][1], [1, 1], 'F', true); }
  function pill(L, t, x, y, o) { const s = o.s || 6.6, w = L.w(t, s, true) + (o.pad || 4), h = o.h || 4.4, xx = o.a === 'right' ? x - w : o.a === 'center' ? x - w / 2 : x; rr(L, xx, y, w, h, h / 2, o.bg); L.t(t, xx + w / 2, y + h / 2 + s * 0.13, { s, b: true, c: o.fg, a: 'center' }); L.reg(t); return w; }
  const tonoPts = (L, p, max) => { const K = V().K, r = max ? p / max : 0; return r >= 0.999 ? [K.okbg, K.ok] : r >= 0.5 ? [K.warnbg, K.warn] : [K.badbg, K.bad]; };
  function subTit(L, t, minSig) { L.y += 1; L.cabe(7 + (minSig || 0)); L.t(sd(t).toUpperCase(), L.M, L.y + 3.4, { s: 7.6, b: true, c: V().K.muted, cs: 0.35 }); L.reg(t); L.y += 6.6; }
  // Capítulo: número en un cuadro, título, nota a la derecha y la línea degradada; no queda solo al pie (cabe con lo que sigue).
  function capitulo(L, n, t, nota, minSig) { const K = V().K, d = L.doc, M = L.M, R = PAG_W - M; if (L.y > L.top + 0.5) L.y += 3; L.cabe(14 + (minSig || 12)); const y = L.y;
    rr(L, M, y, 8, 8, 1.6, L.cp); L.t(String(n), M + 4, y + 5.6, { s: 10, b: true, c: '#FFFFFF', a: 'center' }); L.t(t, M + 11, y + 5.9, { s: 13, b: true, c: L.cp }); L.reg(n + ' ' + t);
    if (nota) { const mx = R - (M + 13 + L.w(t, 13, true)) - 4; let nt = sd(nota); while (nt.length > 4 && L.w(nt, 7.6) > mx) nt = nt.slice(0, -2); if (nt !== sd(nota)) nt = nt.replace(/\s+\S*$/, '') + '…'; L.t(nt, R, y + 5.6, { s: 7.6, c: K.muted, a: 'right' }); L.reg(nota); }
    const n0 = 24, x0 = M, w = R - M, a = [11, 92, 173], b = [227, 240, 250]; d.setLineWidth(0.7); for (let i = 0; i < n0; i++) { const k = i / (n0 - 1), col = a.map((v, j) => Math.round(v + (b[j] - v) * k)); d.setDrawColor(col[0], col[1], col[2]); d.line(x0 + w * i / n0, y + 10.6, x0 + w * (i + 1) / n0, y + 10.6); }
    L.y = y + 14; }
  function sello(L, S, cx, cy) { const d = L.doc, col = S.color; d.setDrawColor(col); d.setLineWidth(0.25); d.circle(cx, cy, 13.5, 'S'); d.setLineWidth(1.1); d.setFillColor('#FFFFFF'); d.circle(cx, cy, 12.3, 'FD');
    L.t(S.top, cx, cy - 5.6, { s: 5.5, c: col, a: 'center', cs: 0.12 }); L.reg(S.top, true); let se = 8; while (se > 5.5 && L.w(S.estado, se, true) > 21.6) se -= 0.1; const vl = S.ver ? (() => { let sv = 6.6; while (sv > 5.2 && L.w(S.ver, sv, true) > 20.4) sv -= 0.1; return L.w(S.ver, sv, true) > 20.4 ? { L: L.lineasTxt(S.ver, 20.4, 5.6, true).slice(0, 2), s: 5.6 } : { L: [S.ver], s: sv }; })() : null;
    L.t(S.estado, cx, cy + (vl ? -0.6 : 1.2), { s: se, b: true, c: col, a: 'center' }); L.reg(S.estado, true); if (vl) { vl.L.forEach((t, i) => L.t(t, cx, cy + 3.4 + i * 2.6, { s: vl.s, b: true, c: col, a: 'center' })); L.reg(S.ver, true); } }
  function bandaPortada(L, P) { const K = V().K, d = L.doc, M = L.M, R = PAG_W - M, Y0 = 5.5;
    const tl = L.lineasTxt(P.asegurado, 146, 21, true).slice(0, 2), yT = 43.5, yS = yT + (tl.length - 1) * 8.4 + 6.2, subs = (P.lineas || []).filter(Boolean).map((t) => L.lineasTxt(t, 150, 8.4)[0]), FR = Math.max(62, yS + (subs.length - 1) * 4.4 + 5);
    d.setFillColor(K.band); d.rect(0, 0, PAG_W, FR, 'F'); d.setFillColor('#FFFFFF'); d.circle(192, 0, 48, 'F');
    const aj = (im, mw, mh) => { const k = Math.min(mw / im.w, mh / im.h); return { w: im.w * k, h: im.h * k }; };
    if (P.logoIzq && P.logoIzq.data) { const z = aj(P.logoIzq, 40, 17); d.addImage(P.logoIzq.data, 'PNG', M, Y0, z.w, z.h, undefined, 'FAST'); if (P.lema) { const xr = Math.max(M + z.w * 0.975, M + L.w(P.lema, 8)); L.t(P.lema, xr, Y0 + z.h + 3.7, { s: 8, c: K.muted, a: 'right' }); L.reg(P.lema, true); } }
    if (P.logoDer && P.logoDer.data) { const z = aj(P.logoDer, 40, 11); d.addImage(P.logoDer.data, 'PNG', R - z.w, Y0 + (11 - z.h) / 2, z.w, z.h, undefined, 'FAST'); }
    (P.derLineas || []).forEach((t, i) => { L.t(t, R, Y0 + 11 + (i ? 9.4 : 4.7), { s: i ? 8 : 10, b: !i, c: i ? K.muted : L.cp, a: 'right' }); L.reg(t, true); });
    L.t(P.titulo, M, 34.3, { s: 8.6, c: L.ca, cs: 0.25 }); L.reg(P.titulo, true);
    tl.forEach((t, i) => L.t(t, M, yT + i * 8.4, { s: 21, b: true, c: L.cp })); L.reg(P.asegurado, true);
    subs.forEach((t, i) => L.t(t, M, yS + i * 4.4, { s: 8.4, c: K.muted })); (P.lineas || []).forEach((t) => L.reg(t, true));
    if (P.sello) sello(L, P.sello, 179.5, 44); /* RG-7a: la Portada puede ocultar el sello */ L.y = FR + 5; }
  function tarjetas(L, T, y0, h0) { const K = V().K, d = L.doc, M = L.M, n = T.length, gap = 3.8, cw = (L.CW - (n - 1) * gap) / n; let ch = h0 || 25;
    const med = T.map((c) => ({ vL: L.lineasTxt(c.v, cw - 8, 11.6, true).slice(0, 2), sL: L.lineasTxt(c.sub || '', cw - 8, 7, false).slice(0, 3) })); ch = Math.max(ch, ...med.map((m) => 12 + m.vL.length * 4.6 + m.sL.length * 3.4 + 2));
    T.forEach((c, i) => { const x = M + i * (cw + gap), osc = !!c.oscura, m = med[i]; rr(L, x, y0, cw, ch, 2.4, osc ? L.cp : '#FFFFFF', osc ? null : K.line, 0.3);
      L.t(sd(c.l).toUpperCase(), x + 4, y0 + 5.8, { s: 6.2, c: osc ? '#C9D6E6' : K.muted, cs: 0.3 }); L.reg(c.l, true);
      m.vL.forEach((t, k) => L.t(t, x + 4, y0 + 12.2 + k * 4.6, { s: 11.6, b: true, c: osc ? '#FFFFFF' : L.cp })); L.reg(c.v, true);
      const sy = y0 + 12.2 + m.vL.length * 4.6 - 0.4; m.sL.forEach((t, k) => L.t(t, x + 4, sy + k * 3.4, { s: 7, c: osc ? '#DCE5F0' : K.muted })); if (c.sub) L.reg(c.sub, true); });
    return ch; }
  // Medidor de 0 a 100 con las bandas del modelo y el total; barras por módulo con la línea del umbral.
  function medidor(L, G, x, y) { const K = V().K, cx = x + 34, cy = y + 33, R0 = 24, r0 = 17, mn = G.min, mx = G.max, ang = (v) => Math.PI * (1 - (Math.max(mn, Math.min(mx, v)) - mn) / (mx - mn || 1));
    const B = G.bandas; B.forEach((b, i) => { const a0 = ang(b.desde), a1 = ang(i < B.length - 1 ? B[i + 1].desde : mx), st = Math.max(6, Math.ceil(Math.abs(a0 - a1) / 0.05)), pts = [];
      for (let k = 0; k <= st; k++) { const a = a0 + (a1 - a0) * k / st; pts.push([cx + R0 * Math.cos(a), cy - R0 * Math.sin(a)]); } for (let k = st; k >= 0; k--) { const a = a0 + (a1 - a0) * k / st; pts.push([cx + r0 * Math.cos(a), cy - r0 * Math.sin(a)]); } poly(L, pts, b.color || K.muted); });
    const a = ang(G.total), rm = (R0 + r0) / 2, px = cx + rm * Math.cos(a), py = cy - rm * Math.sin(a), d = L.doc; d.setFillColor('#FFFFFF'); d.setDrawColor(L.cp); d.setLineWidth(0.9); d.circle(px, py, 3.1, 'FD'); d.setFillColor(L.cp); d.circle(px, py, 1.1, 'F');
    L.t(G.totalTxt, cx, cy - 3, { s: 21, b: true, c: L.cp, a: 'center' }); L.reg(G.totalTxt); pill(L, G.banda, cx, cy + 0.6, { s: 7.6, h: 5.4, pad: 7, a: 'center', bg: G.color, fg: '#FFFFFF' });
    L.t(fP(mn), cx - R0 - 1, cy + 10.6, { s: 6.4, c: K.muted, a: 'center' }); L.t(fP(mx), cx + R0 + 1, cy + 10.6, { s: 6.4, c: K.muted, a: 'center' });
    const ley = B.map((b) => b.etiqueta).join(' · '), sl = L.w(ley, 6) > 2 * R0 - 6 ? 5.2 : 6; L.t(ley, cx, cy + 10.6, { s: sl, c: K.muted, a: 'center' }); L.reg(ley, true); return 48; }
  function modulos(L, Mo, x, y, w) { const K = V().K, d = L.doc, R = x + w; let yy = y + 5.4; const tl = L.lineasTxt(sd(Mo.titulo).toUpperCase(), w, 6.6, true).slice(0, 2); tl.forEach((t, i) => L.t(t, x, yy + i * 3, { s: 6.6, b: true, c: K.muted, cs: 0.25 })); L.reg(Mo.titulo, true); yy += tl.length * 3 + 3.4;
    const xb = x + 46, wb = Math.max(20, w - 46 - 22);
    Mo.mods.forEach((mo) => { L.t(mo.id + ' · ' + mo.nombre, x, yy, { s: 8.2, b: true, c: L.cp }); L.reg(mo.id + ' · ' + mo.nombre); L.t(mo.sub, x, yy + 3.4, { s: 6.4, c: mo.bajo ? K.bad : K.muted }); L.reg(mo.sub);
      if (!mo.noAplica) { rr(L, xb, yy - 1.9, wb, 2.8, 1.4, K.soft); const fw = Math.max(0, Math.min(1, mo.pct / 100)) * wb; if (fw > 0.3) rr(L, xb, yy - 1.9, fw, 2.8, 1.4, mo.color || L.ca); } /* RG-10b: un módulo que no aplica no lleva barra */
      if (Mo.umbral != null && !mo.noAplica) { const ux = xb + wb * Mo.umbral / 100; d.setDrawColor(K.bad); d.setLineWidth(0.35); d.setLineDashPattern([0.8, 0.6], 0); d.line(ux, yy - 3.6, ux, yy + 2.6); d.setLineDashPattern([], 0); }
      const vt = mo.noAplica ? TXK('noAplica') : mo.sinDato ? TXK('sinDato') : f1(mo.pts), mt = mo.sinDato || mo.noAplica ? '' : ' / ' + fP(mo.max); /* RG-10b */ L.t(mt, R, yy + 0.6, { s: 7.6, c: K.muted, a: 'right' }); L.t(vt, R - L.w(mt, 7.6), yy + 0.6, { s: 8.2, b: true, c: mo.bajo ? K.bad : L.cp, a: 'right' }); L.reg(vt + mt);
      yy += 8.6; });
    if (Mo.nota) { L.lineasTxt(Mo.nota, w, 6.4).forEach((t, i) => L.t(t, x, yy - 2 + i * 3, { s: 6.4, c: K.muted })); L.reg(Mo.nota, true); yy += L.lineasTxt(Mo.nota, w, 6.4).length * 3; }
    return yy - y; }
  // Identificación del riesgo: mapa (teselas como Equipo; si no cargan, el recuadro) con coordenadas a 6 decimales, y la lista de datos.
  function identificacion(L, I) { const K = V().K, d = L.doc, M = L.M, R = PAG_W - M, mw = 72, mh = 48, xl = M + mw + 6, lw = 27, vw = R - 4 - (xl + lw);
    const filas = I.filas.map((f) => ({ f, L: L.lineasTxt(f.v, vw, 8, true).slice(0, 3) })), hl = filas.reduce((a, r) => a + r.L.length * 3.6 + 2.2, 6), h = Math.max(mh, hl); L.cabe(h + 2); const y = L.y;
    rr(L, M, y, L.CW, h, 2.4, '#FFFFFF', K.line, 0.3); const im = I.mapa ? L.img['mapa:' + I.mapa.lat + ',' + I.mapa.lng] : null;
    const pg = I.predio && I.predio.geo; if (pg) predioMapa(L, I.predio, M + 0.3, y + 0.3, mw, mh - 0.6);
    else if (im) { d.addImage(im, 'JPEG', M + 0.3, y + 0.3, mw, mh - 0.6, undefined, 'FAST'); L.reg(TXK('mapaPie'), true); }
    else { d.setFillColor(K.soft); d.rect(M + 0.3, y + 0.3, mw, h - 0.6, 'F'); const cx = M + mw / 2, cy = y + h / 2 - 6; d.setFillColor(L.cp); d.circle(cx, cy, 2.6, 'F'); d.setFillColor('#FFFFFF'); d.circle(cx, cy, 0.9, 'F');
      const tt = I.mapa ? TXK('mapaNoDisponible') : TXK('sinUbicacion'); L.t(tt, cx, cy + 7, { s: 7.6, b: true, c: K.ink, a: 'center' }); L.reg(tt, true); }
    if (I.mapa) { const ct = I.mapa.txt, pie = pg ? '' : im ? ' · ' + TXK('mapaAtribucion') : '', pw = L.w(ct, 7, true) + L.w(pie, 7) + 6; rr(L, M + 4, y + h - 9.5, pw, 6, 1.6, '#FFFFFF', K.line, 0.2); L.t(ct, M + 7, y + h - 5.5, { s: 7, b: true, c: K.ink }); if (pie) L.t(pie, M + 7 + L.w(ct, 7, true), y + h - 5.5, { s: 7, c: K.ink }); L.reg(ct); }
    let yy = y + 6.2; filas.forEach((r) => { L.t(r.f.l, xl, yy, { s: 7.6, c: K.muted }); r.L.forEach((t, i) => L.t(t, xl + lw, yy + i * 3.6, { s: 8, b: true, c: K.ink })); L.reg(r.f.l); L.reg(r.f.v); yy += r.L.length * 3.6 + 2.2; });
    L.y = y + h + 5; }
  // RG-4b: el predio sobre la imagen de las capas de sirius-mapas (px de SiriusPredio.paraPdf → mm): lote, huellas con su nombre, punto y círculo de precisión; la atribución arriba.
  function predioMapa(L, P, x, y, w, h) { const K = V().K, d = L.doc, g = P.geo, sx = w / g.w, sy = h / g.h, mm = (p) => [x + p[0] * sx, y + p[1] * sy];
    if (P.imagen) d.addImage(P.imagen, 'JPEG', x, y, w, h, undefined, 'FAST'); else { d.setFillColor(K.soft); d.rect(x, y, w, h, 'F'); }
    const poli = (A, est) => { if (!A || A.length < 3) return; const q = A.map(mm), seg = []; for (let i = 1; i < q.length; i++) seg.push([q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]]); d.lines(seg, q[0][0], q[0][1], [1, 1], est, true); };
    const opa = (o) => { try { d.setGState(new d.GState({ opacity: o })); } catch (e) { /* jsPDF sin GState: opaco */ } };
    d.saveGraphicsState(); d.rect(x, y, w, h, null); d.clip(); d.discardPath && d.discardPath();
    (g.huellas || []).forEach((hu) => { const col = hu.color || '#0B2E59'; d.setFillColor(col); opa(0.4); poli(hu.anillo, 'F'); opa(1); d.setDrawColor(col); d.setLineWidth(0.35); poli(hu.anillo, 'S'); }); /* RG-4c: el color del tipo */
    (g.lote || []).forEach((r) => { d.setDrawColor(L.ca); d.setLineWidth(0.6); poli(r, 'S'); });
    if (g.punto) { const c = mm(g.punto.xy), r = g.punto.r * sx; if (r > 0.8) { d.setFillColor('#011E41'); opa(0.15); d.circle(c[0], c[1], r, 'F'); opa(1); d.setDrawColor('#011E41'); d.setLineWidth(0.25); d.setLineDashPattern([0.8, 0.8], 0); d.circle(c[0], c[1], r, 'S'); d.setLineDashPattern([], 0); }
      d.setFillColor('#FFFFFF'); d.circle(c[0], c[1], 1.15, 'F'); d.setFillColor('#011E41'); d.circle(c[0], c[1], 0.75, 'F'); }
    (g.huellas || []).forEach((hu) => { const c = mm(hu.centro), t = hu.nombre, t2 = hu.medidas || (hu.area != null ? miles(hu.area) + ' m²' : ''), tw = Math.max(L.w(t, 5.4, true), t2 ? L.w(t2, 4.6) : 0) + 2.4, hh = t2 ? 6 : 3.6, y0 = c[1] - hh / 2;
      rr(L, c[0] - tw / 2, y0, tw, hh, 0.8, hu.color || '#0B2E59'); L.t(t, c[0], y0 + 2.5, { s: 5.4, b: true, c: hu.texto || '#FFFFFF', a: 'center' }); if (t2) L.t(t2, c[0], y0 + 4.9, { s: 4.6, c: hu.texto || '#FFFFFF', a: 'center' }); L.reg(t); if (t2) L.reg(t2); });
    (g.lados || []).forEach((l) => { const c = mm(l.m), cx = c[0] + l.n[0] * 3.2, cy = c[1] - l.n[1] * 3.2; d.setFillColor('#FFFFFF'); d.circle(cx, cy, 2.05, 'F'); d.setFillColor(l.color || '#0B2E59'); d.circle(cx, cy, 1.65, 'F'); L.t(l.letra, cx, cy + 0.75, { s: 5.6, b: true, c: '#FFFFFF', a: 'center' }); L.reg(l.letra); }); /* RG-4h: la letra de cada lado, fuera del lote */
    d.restoreGraphicsState();
    const at = P.imagen && P.atribucion ? P.atribucion : '', aw = at ? Math.min(w - 2, L.w(at, 4.6) + 2.4) : 0; if (at) { rr(L, x + w - aw - 1, y + 1, aw, 3.2, 0.6, '#FFFFFF'); L.t(at, x + w - 2.2, y + 3.25, { s: 4.6, c: K.ink, a: 'right' }); L.reg(at, true); } }
  // RG-4c: leyenda de los tipos presentes y la tabla «Estructuras del predio» (todo junto: no se parte entre páginas).
  // RG-4i · SQL 215: «6.371 m² medido en el mapa · Comprobante predial 3.900 m² · +63,4 % (fuera de ±25 %)»; sin lote medido, el área del informe; sin nada, vacío (la fila no sale).
  function terrenoTxt(dd, P) { const SP = W.SiriusPredio, T = ((SP && SP.areas ? SP.areas() : null) || {}).terreno; if (!T) return ''; const num0 = (v) => { if (vacio(v)) return null; const n = Number(String(v).replace(/\./g, '').replace(',', '.')); return isFinite(n) ? n : null; };
    const med = P && P.geo && P.geo.loteArea != null ? Number(P.geo.loteArea) : null, inf = num0(dd.val[T.campo]), doc = num0(dd.val[T.documento]), fu = sd(dd.val[T.fuente]).trim(), D = med != null && doc != null && SP.difTerreno ? SP.difTerreno(med, doc) : null;
    const a = med != null ? TXK('areaMedida', { area: miles(Math.round(med)) }) : inf != null ? miles(inf) + ' m²' : ''; if (!a) return ''; return [a, doc != null ? (fu || TXK('documento')) + ' ' + miles(doc) + ' m²' : '', D ? D.txt + (D.maxTxt ? ' (' + TXK(D.dentro ? 'dentroDe' : 'fueraDe', { max: D.maxTxt }) + ')' : '') : '', med != null && inf != null && Math.round(inf) !== Math.round(med) ? TXK('enElInforme', { area: miles(inf) }) : ''].filter(Boolean).join(' · '); }
  const COLT = { 'Estructura': 'colEstructura', 'Tipo': 'colTipo', 'Área dibujada': 'colAreaDibujada', 'Largo × ancho': 'colLargoAncho', 'Plantas': 'colPlantas', 'Huella × plantas': 'colHuellaPlantas', 'Área de construcción': 'colAreaConstruccion', 'Pisos': 'colPisos', 'Altura': 'colAltura' }; /* RG-7b: los nombres de columna de la configuración (identificadores) y su texto */
  function estructurasPdf(L, P, cfg, dd) { const g = P && P.geo, H = g ? (g.huellas || []) : []; if (!H.length) return; const K = V().K, d = L.doc, M = L.M, W0 = L.CW, SP = W.SiriusPredio, nm = (n) => (SP && SP.num ? SP.num(n) : miles(n)), raya = '—', pad = 2.4, sq = 3;
    /* RG-4i · SQL 215: cada columna por su etiqueta (identificacion.estructuras.columnas); las plantas de la huella (datos.plantas) o de su fila, y el área de construcción de la fila con su origen */
    const AE = ((SP && SP.areas ? SP.areas() : null) || {}).estructuras || {}, FIL = dd && dd.filas && AE.seccion ? dd.filas(AE.seccion) : [], filaDe = (x) => FIL.find((f) => sd(f._fila) === sd(x.fila)) || null;
    const plDe = (x) => { if (x.plantas != null) return Number(x.plantas); const f = filaDe(x), v = f && AE.plantas ? f.vals[AE.plantas] : null, n = vacio(v) ? null : Number(String(v).replace(/\./g, '').replace(',', '.')); return n != null && isFinite(n) && n >= 1 ? Math.round(n) : null; };
    const COL = { 'Estructura': [30, false, (x) => x.nombre || raya], 'Tipo': [36, false, (x) => x.estructura || raya], 'Área dibujada': [28, true, (x) => (x.area != null ? miles(Math.round(x.area)) + ' m²' : raya) + (x.largo != null && x.ancho != null && head.indexOf('Largo × ancho') < 0 ? '\n' + nm(x.largo) + ' × ' + nm(x.ancho) + ' m' : '')],
      'Largo × ancho': [26, true, (x) => (x.largo != null && x.ancho != null ? nm(x.largo) + ' × ' + nm(x.ancho) + ' m' : raya)], 'Plantas': [16, true, (x) => { const n = plDe(x); return n != null ? String(n) : raya; }],
      'Huella × plantas': [26, true, (x) => { const n = plDe(x); return n != null && x.area != null ? miles(Math.round(x.area * n)) + ' m²' : raya; }],
      'Área de construcción': [40, true, (x) => { const f = filaDe(x), v = f && AE.area ? f.vals[AE.area] : null; if (vacio(v)) return raya; const n = Number(String(v).replace(/\./g, '').replace(',', '.')), o = sd(f.meta && AE.origen ? f.meta[AE.origen] : '').trim(); return (isFinite(n) ? miles(n) : sd(v)) + ' m²\n' + (o ? o + (/huella/i.test(o) && AE.medida ? ' · ' + AE.medida : '') : AE.escrita || TXK('escritaInspector')); }],
      'Pisos': [16, false, (x) => sd(x.pisos) || raya], 'Altura': [16, true, (x) => (x.altura != null ? nm(x.altura) + ' m' : raya)] };
    const head = ((cfg && cfg.columnas) || ['Estructura', 'Tipo', 'Área dibujada', 'Largo × ancho', 'Pisos', 'Altura']).filter((t) => COL[t]), an = head.map((t) => COL[t][0]), der = head.map((t) => COL[t][1]), tot = an.reduce((a, b) => a + b, 0), ws = an.map((x) => x / tot * W0), xs = ws.reduce((a, w, i) => { a.push(i ? a[i - 1] + ws[i - 1] : M); return a; }, []);
    const rows = H.map((x) => head.map((t) => COL[t][2](x)));
    const med = rows.map((r) => { const C = r.map((c, i) => L.lineasTxt(c, ws[i] - 2 * pad - (i === 0 ? sq + 1.6 : 0), 8, i === 0).slice(0, 3)); return { C, h: Math.max(7.4, 2.4 + Math.max(1, ...C.map((x) => x.length)) * 3.8 + 1.8) }; });
    const ley = []; let lx = 0, ln = 0; (g.tipos || []).forEach((t) => { const tw = sq + 1.6 + L.w(t.tipo, 7.4); if (lx && lx + tw > W0) { ln++; lx = 0; } ley.push({ t, x: M + lx, ln }); lx += tw + 6; });
    (g.lados || []).forEach((l) => { const tw = L.w(l.txt, 7, true) + 4; if (lx && lx + tw > W0) { ln++; lx = 0; } ley.push({ ld: l, x: M + lx, ln, tw }); lx += tw + 3; }); /* RG-4h: el largo de cada lado del lote («N · 44 m») en su color */
    const leyH = ley.length ? (ln + 1) * 4.6 + 1.6 : 0, hH = 7.2, total = leyH + hH + med.reduce((a, m) => a + m.h, 0) + 3;
    subTit(L, (cfg && cfg.titulo) || TXK('tituloEstructuras'), total);
    ley.forEach((e) => { const y = L.y + e.ln * 4.6; if (e.ld) { rr(L, e.x, y + 0.3, e.tw, 3.8, 1.9, e.ld.color || '#0B2E59'); L.t(e.ld.txt, e.x + e.tw / 2, y + 3, { s: 7, b: true, c: '#FFFFFF', a: 'center' }); L.reg(e.ld.txt); return; } d.setFillColor(e.t.color); d.roundedRect(e.x, y + 0.5, sq, sq, 0.6, 0.6, 'F'); L.t(e.t.tipo, e.x + sq + 1.6, y + 3, { s: 7.4, c: K.ink }); L.reg(e.t.tipo); }); L.y += leyH;
    let y = L.y; d.setFillColor(L.cp); d.roundedRect(M, y, W0, hH, 1.6, 1.6, 'F'); d.rect(M, y + 3, W0, hH - 3, 'F'); head.forEach((h0i, i) => { const h0 = TXK(COLT[h0i]) || h0i; /* RG-7b: el nombre de la columna sale de los textos */ L.t(h0, der[i] ? xs[i] + ws[i] - pad : xs[i] + pad, y + 4.75, { s: 7.6, b: true, c: '#FFFFFF', a: der[i] ? 'right' : undefined }); L.reg(h0); }); L.y += hH;
    med.forEach((m, k) => { y = L.y; d.setFillColor(H[k].color || '#0B2E59'); d.roundedRect(xs[0] + pad, y + pad + 0.35, sq, sq, 0.6, 0.6, 'F');
      m.C.forEach((Ls, i) => Ls.forEach((t, j) => L.t(t, der[i] ? xs[i] + ws[i] - pad : xs[i] + pad + (i === 0 ? sq + 1.6 : 0), y + pad + 2.75 + j * 3.8, { s: 8, b: i === 0, c: K.ink, a: der[i] ? 'right' : undefined }))); L.reg(rows[k].join(' · '));
      d.setDrawColor(K.line); d.setLineWidth(0.25); d.line(M, y + m.h, M + W0, y + m.h); L.y += m.h; });
    L.y += 3; }
  // Fila de fotos (3 por fila): «Foto N · nombre» y la fecha; una fila no se parte.
  function altoFotos(L, F, n, asp) { const cw = (L.CW - (n - 1) * 4) / n; return F.length ? Math.ceil(F.length / n) * (cw / (asp || 4 / 3) + 9) : 0; }
  function fotosFila(L, F, x, y, w, n, asp) { const K = V().K, gap = 4, cw = (w - (n - 1) * gap) / n, ih = cw / (asp || 4 / 3);
    F.forEach((f, k) => { numFoto(L, f); const xx = x + (k % n) * (cw + gap), yy = y + Math.floor(k / n) * (ih + 9); L.foto({ url: f.url, ph: f.ph }, xx, yy, cw, ih);
      L.t(f.F, xx, yy + ih + 3.6, { s: 6.8, b: true, c: K.ink }); let nm = ' · ' + f.nombre; const mxw = cw - L.w(f.F, 6.8, true) - 0.5; if (L.w(nm, 6.8) > mxw) { while (nm.length > 4 && L.w(nm + '…', 6.8) > mxw) nm = nm.slice(0, -1); nm = nm.replace(/\s+$/, '') + '…'; }
      L.t(nm, xx + L.w(f.F, 6.8, true), yy + ih + 3.6, { s: 6.8, c: K.muted }); if (f.at) L.t(f.at, xx, yy + ih + 6.8, { s: 6, c: K.muted }); L.reg(f.F + ' · ' + f.nombre); });
    return F.length ? Math.ceil(F.length / n) * (ih + 9) : 0; }
  // RG-7d: «Foto N» por orden de aparición en el documento (la misma foto conserva su número si sale otra vez).
  function numFoto(L, f) { if (L.nFoto == null) return f.F; if (!f._num) { L.nFoto++; f._num = true; f.F = TXK('fotoN', { n: L.nFoto }); } return f.F; }
  function galeria(L, F, n, asp) { const cw = (L.CW - (n - 1) * 4) / n, hf = cw / (asp || 4 / 3) + 9; for (let i = 0; i < F.length; i += n) { L.cabe(hf + 1); fotosFila(L, F.slice(i, i + n), L.M, L.y, L.CW, n, asp); L.y += hf + 1; } }
  // Tabla con filas de grupo (módulo) y cabecera azul que se repite; una fila no se parte.
  // RG-3f: anchos por contenido (o.auto): cada columna pide el ancho de su palabra más larga de la cabecera (en hasta dos líneas) y de su celda más ancha; si no caben, se reparte el exceso.
  function anchosAuto(L, head, rows, s, pad) { const W0 = L.CW, need = head.map((h0, i) => { const pal = Math.max(0, ...sd(h0).split(/\s+/).map((p) => L.w(p, 7.6, true))), cab = Math.max(pal, L.w(h0, 7.6, true) / 2), cel = Math.max(0, ...rows.filter((r) => !r.grupo).map((r) => { const c = r.celdas[i]; return L.w((Array.isArray(c) ? c.map((x) => x.t).join('') : sd(c)).replace(/\n/g, ' '), s, false); })); return Math.max(cab, Math.min(cel, 70)) + 2 * pad + 1; });
    const tot = need.reduce((a, b) => a + b, 0); if (tot <= W0) { const ex = (W0 - tot) / need.length; return need.map((x) => x + ex); } const mn = need.map((x) => Math.min(x, 18)), fl = need.map((x, i) => x - mn[i]), ft = fl.reduce((a, b) => a + b, 0), rest = W0 - mn.reduce((a, b) => a + b, 0); return need.map((x, i) => mn[i] + (ft ? fl[i] / ft * rest : 0)); }
  function tablaG(L, head, an, rows, o) { const K = V().K, d = L.doc, M = L.M, W0 = L.CW, pad = 2.4, s = (o && o.s) || 8, an0 = o && o.auto ? anchosAuto(L, head, rows, s, pad) : an, tot = an0.reduce((a, b) => a + b, 0), ws = an0.map((x) => x / tot * W0), xs = ws.reduce((a, w, i) => { a.push(i ? a[i - 1] + ws[i - 1] : M); return a; }, []);
    const HL = head.map((h0, i) => L.lineasTxt(h0, ws[i] - 2 * pad, 7.6, true).slice(0, 2)), hH = Math.max(7.2, 2.6 + Math.max(1, ...HL.map((x) => x.length)) * 3.2 + 1.4); /* la cabecera se parte en dos líneas si no cabe */
    const med = rows.map((r) => { if (r.grupo) return { r, h: 7.6 }; const C = r.celdas.map((c, i) => L.lineas(Array.isArray(c) ? c : [{ t: sd(c), b: false }], ws[i] - 2 * pad, s, K.ink)); return { r, C, h: Math.max(7.4, 2.4 + Math.max(1, ...C.map((x) => x.length)) * 3.8 + 1.8) }; });
    const cab = () => { const y = L.y; d.setFillColor(L.cp); d.roundedRect(M, y, W0, hH, 1.6, 1.6, 'F'); d.rect(M, y + 3, W0, hH - 3, 'F'); HL.forEach((Ls, i) => { const der = o && o.der && o.der[i]; Ls.forEach((t, j) => L.t(t, der ? xs[i] + ws[i] - pad : xs[i] + pad, y + 4.75 + j * 3.2, { s: 7.6, b: true, c: '#FFFFFF', a: der ? 'right' : undefined })); }); L.y += hH; };
    const hT = o && o.titulo ? 6 : 0, tot0 = hH + med.reduce((a, m) => a + m.h, 0); if (tot0 + hT <= 70 && L.y + tot0 + hT > LIM) L.nueva(); else L.cabe(hT + hH + (med[0] ? med[0].h + (med[1] ? med[1].h : 0) : 0));
    if (hT) { L.t(o.titulo, M, L.y + 3.8, { s: 8.2, b: true, c: L.cp }); L.reg(o.titulo); L.y += hT; } /* RG-7d: «Tabla N · título» con al menos dos filas */ cab(); head.forEach((h0) => L.reg(h0));
    med.forEach((m, i) => { const nx = med[i + 1], need = m.h + (m.r.grupo && nx ? nx.h : 0); if (L.y + need > LIM) { L.nueva(); cab(); } const y = L.y;
      if (m.r.grupo) { d.setFillColor(K.celeste); d.rect(M, y, W0, m.h, 'F'); L.t(m.r.grupo, M + pad, y + 5, { s: 8.2, b: true, c: L.cp }); if (m.r.der) L.t(m.r.der, M + W0 - pad, y + 5, { s: 8.2, b: true, c: m.r.derC || L.cp, a: 'right' }); L.reg(m.r.grupo); if (m.r.der) L.reg(m.r.der); }
      else m.C.forEach((Ls, j) => { const der = o && o.der && o.der[j]; if (der) Ls.forEach((ln, k) => { const t0 = ln.map((p) => p.t).join(''); L.t(t0.trim(), xs[j] + ws[j] - pad, y + pad + 2.75 + k * 3.8, { s, b: ln[0] && ln[0].b, c: (ln[0] && ln[0].c) || K.ink, a: 'right' }); }); else L.pintaLineas(Ls, xs[j] + pad, y + pad + 2.75, s, 3.8); L.reg(Ls.map((ln) => ln.map((p) => p.t).join('')).join(' ')); });
      d.setDrawColor(K.line); d.setLineWidth(0.25); d.line(M, y + m.h, M + W0, y + m.h); L.y += m.h; });
    L.y += 3; }
  function aviso(L, a) { const K = V().K, M = L.M, rojo = a.tono === 'bad', runs = [{ t: a.t + '   ', b: true, c: rojo ? K.bad : K.warn }, { t: a.msg, b: false, c: rojo ? '#7A1A12' : '#5A3E00' }], Ls = L.lineas(runs, L.CW - 10, 8.2, K.ink), h = 4.6 + Ls.length * 4;
    L.cabe(h + 2); rr(L, M, L.y, L.CW, h, 2, rojo ? K.badbg : K.warnbg); L.pintaLineas(Ls, M + 5, L.y + 5.2, 8.2, 4); L.reg(a.t + ' ' + a.msg); L.y += h + 2.4; }
  // Tarjeta de garantía: código, tipo y norma; título; hallazgo; qué hacer; aplica a, evidencia y origen; a la derecha, el plazo y la prioridad.
  function garantia(L, g) { const K = V().K, d = L.doc, M = L.M, R = PAG_W - M, cw = L.CW - 44 - 9, pr = norm(g.prioridad), col = pr === 'alta' ? K.bad : pr === 'media' ? K.warn : L.ca, bg = pr === 'alta' ? K.badbg : pr === 'media' ? K.warnbg : K.celeste;
    const cab = [g.codigo, g.tipo, g.norma].filter(Boolean).join(' · ').toUpperCase(), cabL = L.lineasTxt(cab, cw, 6.4, true).slice(0, 2), tL = L.lineasTxt(g.titulo, cw, 10.2, true), hL = g.hallazgo ? L.lineas([{ t: TXK('etqHallazgo') + ' ', b: true }, { t: g.hallazgo, b: false }], cw, 8.2, K.ink) : [], sL = g.solucion ? L.lineas([{ t: TXK('etqQueHacer') + ' ', b: true }, { t: g.solucion, b: false }], cw, 8.2, K.ink) : [];
    const meta = [g.aplica ? TXK('aplicaA', { lugar: g.aplica }) : '', g.evidencia ? TXK('evidencia', { evidencia: lc1(g.evidencia) }) : '', g.origen ? TXK('origenGar', { origen: g.origen }) : ''].filter(Boolean).join(' · '), mL = L.lineasTxt(meta, cw, 6.8);
    const h = Math.max(30, 5 + cabL.length * 3 + 1 + tL.length * 4.4 + (hL.length + sL.length) * 3.9 + 1.4 + mL.length * 3.2 + 3.6); L.cabe(h + 3); const y = L.y;
    rr(L, M, y, L.CW, h, 2.2, '#FFFFFF', K.line, 0.3); d.setFillColor(col); d.roundedRect(M, y, 2.4, h, 1.2, 1.2, 'F'); d.rect(M + 1.2, y, 1.2, h, 'F');
    let yy = y + 5.4; cabL.forEach((t) => { L.t(t, M + 6, yy, { s: 6.4, b: true, c: K.muted, cs: 0.3 }); yy += 3; }); L.reg(cab); yy += 1.2; tL.forEach((t) => { L.t(t, M + 6, yy + 0.6, { s: 10.2, b: true, c: L.cp }); yy += 4.4; }); L.reg(g.titulo); yy += 0.4;
    L.pintaLineas(hL, M + 6, yy, 8.2, 3.9); if (g.hallazgo) L.reg(TXK('etqHallazgo') + ' ' + g.hallazgo); yy += hL.length * 3.9; L.pintaLineas(sL, M + 6, yy, 8.2, 3.9); if (g.solucion) L.reg(TXK('etqQueHacer') + ' ' + g.solucion); yy += sL.length * 3.9 + 1.2;
    mL.forEach((t) => { L.t(t, M + 6, yy, { s: 6.8, c: K.muted }); yy += 3.2; }); L.reg(meta);
    const xs = R - 44; d.setDrawColor(K.line); d.setLineWidth(0.25); d.setLineDashPattern([0.6, 0.7], 0); d.line(xs, y + 4, xs, y + h - 4); d.setLineDashPattern([], 0); const cx = xs + 22, cy = y + h / 2 - 5;
    if (g.plazo != null) { L.t(String(g.plazo), cx, cy + 2, { s: 19, b: true, c: L.cp, a: 'center' }); L.t(TXK('diasPlazo'), cx, cy + 6.4, { s: 7, c: K.muted, a: 'center' }); L.reg(g.plazo + ' ' + TXK('diasPlazo')); }
    if (g.prioridad) pill(L, TXK('prioridad', { prioridad: lc1(g.prioridad) }), cx, cy + 8.6, { s: 6.8, h: 4.8, pad: 6, a: 'center', bg, fg: col });
    L.y = y + h + 3; }
  // Datos con los puntos del criterio que los usa (píldora «8/8»), en n columnas.
  function medirDatos(L, F, w, n) { const gap = 5, cw = (w - (n - 1) * gap) / n; let h = 0; const filas = []; for (let i = 0; i < F.length; i += n) { const fila = F.slice(i, i + n).map((f) => { const pw = f.pts ? L.w(f.pts, 6.2, true) + 4.5 : 0; return { f, pw, L: L.lineasTxt(f.v, cw - (pw ? pw + 1.6 : 0), 8.4, true).slice(0, 4) }; }), hh = 3.4 + Math.max(...fila.map((x) => x.L.length)) * 3.8 + 2.2; filas.push({ fila, hh }); h += hh; } return { h, filas, cw, gap }; }
  function pintaDatos(L, Md, x, y) { const K = V().K; let yy = y; Md.filas.forEach((r) => { r.fila.forEach((c, k) => { const xx = x + k * (Md.cw + Md.gap); L.t(c.f.l, xx, yy + 2.6, { s: 6.8, c: K.muted }); c.L.forEach((t, j) => L.t(t, xx, yy + 6.4 + j * 3.8, { s: 8.4, b: true, c: K.ink })); L.reg(c.f.l); L.reg(c.f.v);
      if (c.pw) { const lw = Math.min(L.w(c.L[0] || '', 8.4, true), Md.cw - c.pw - 1.6), tn = c.f.tono; pill(L, c.f.pts, xx + lw + 1.8, yy + 3.6, { s: 6.2, h: 3.8, pad: 4.5, bg: tn[0], fg: tn[1] }); } }); yy += r.hh; }); return yy - y; }
  // Tarjeta de una fila de la sección que se repite: «i de n», nombre, resumen, datos con puntos y fotos al lado.
  // RG-7d · DEC-076: la tarjeta se parte entre filas de datos (o entre textos) cuando no cabe y en la página queda espacio; la continuación repite la cabecera con «(continúa)».
  //   Las fotos de la fila van en la primera parte. Así no quedan páginas casi vacías y nada se corta a la mitad.
  function tarjetaFila(L, t) { const K = V().K, M = L.M, R = PAG_W - M, conF = t.fotos.length > 0, wD = conF ? L.CW * 0.46 : L.CW - 8, Md = medirDatos(L, t.datos, wD, conF ? 2 : 3), wF = L.CW - wD - 12, hF = conF ? altoFotos({ CW: wF }, t.fotos.slice(0, 6), 3, 4 / 3) : 0;
    const TXs = (t.textos || []).map((x) => { const Ls = L.lineasTxt(x.t, L.CW - 8, 8); return { x, Ls, h: 3.6 + Ls.length * 3.6 + 1.6 }; }), HH = 10.5, PIE = 5, util = LIM - L.top;
    let i = 0, j = 0, parte = 0; const quedan = () => i < Md.filas.length || j < TXs.length;
    while (parte === 0 || quedan()) { const libre = LIM - L.y - 3, fot = parte === 0 && conF, arriba = L.y <= L.top + 0.5; let hD = 0, k = i, hT = 0, m = j;
      while (k < Md.filas.length && HH + Math.max(hD + Md.filas[k].hh, fot ? hF : 0) + PIE <= libre) { hD += Md.filas[k].hh; k++; }
      if (k === Md.filas.length) while (m < TXs.length && HH + Math.max(hD, fot ? hF : 0) + 2 + hT + TXs[m].h + PIE <= libre) { hT += TXs[m].h; m++; }
      const todo = k === Md.filas.length && m === TXs.length, poco = k === i && m === j, hFo = fot ? hF : 0, cabeFoto = !fot || HH + hF + PIE <= libre;
      if (!arriba && (poco || !cabeFoto || (!todo && libre < util * 0.3 && !(parte === 0 && t.trasTitulo)))) { L.nueva(); continue; } /* la primera tarjeta, tras el título del capítulo, empieza aquí */ /* no conviene partir aquí */
      if (poco) { if (k < Md.filas.length) hD += Md.filas[k++].hh; else if (m < TXs.length) hT += TXs[m++].h; } /* arriba de la página y nada cabe: al menos un trozo */
      const h = HH + Math.max(hD, hFo) + (hT ? hT + 2 : 0) + PIE, y = L.y; rr(L, M, y, L.CW, h, 2.4, '#FFFFFF', K.line, 0.3); L.doc.setFillColor(K.soft); L.doc.roundedRect(M + 0.15, y + 0.15, L.CW - 0.3, 10, 2.3, 2.3, 'F'); L.doc.rect(M + 0.15, y + 6, L.CW - 0.3, 4.2, 'F'); L.doc.setDrawColor(K.line); L.doc.setLineWidth(0.25); L.doc.line(M, y + 10.2, R, y + 10.2);
      const pw = pill(L, t.n, M + 4, y + 2.8, { s: 6.8, h: 4.8, pad: 6, bg: L.ca, fg: '#FFFFFF' }), tit = parte ? t.titulo + ' ' + TXK('continua') : t.titulo; let nm = tit; const mxT = L.CW - 12 - pw - (t.resumen && !parte ? L.w(t.resumen, 7.4) + 6 : 0); while (nm.length > 4 && L.w(nm, 10, true) > mxT) nm = nm.slice(0, -2); if (nm !== tit) nm += '…';
      L.t(nm, M + 4 + pw + 3, y + 6.6, { s: 10, b: true, c: L.cp }); L.reg(t.n + ' ' + tit); if (t.resumen && !parte) { L.t(t.resumen, R - 4, y + 6.4, { s: 7.4, c: K.muted, a: 'right' }); L.reg(t.resumen); }
      if (k > i) pintaDatos(L, { filas: Md.filas.slice(i, k), cw: Md.cw, gap: Md.gap }, M + 4, y + 12.4); if (fot) fotosFila(L, t.fotos.slice(0, 6), M + 4 + wD + 4, y + 13, wF, 3, 4 / 3);
      let yt = y + 12.4 + Math.max(hD, hFo) + 2; TXs.slice(j, m).forEach((z) => { L.t(z.x.l, M + 4, yt + 2.6, { s: 6.8, c: K.muted }); L.reg(z.x.l); z.Ls.forEach((ln, q) => L.t(ln, M + 4, yt + 6.2 + q * 3.6, { s: 8, c: z.x.c || K.ink })); L.reg(z.x.t); yt += z.h; });
      L.y = y + h + 3; i = k; j = m; parte++; } }
  // Alto mínimo de la primera parte de una tarjeta (para que el título del capítulo no quede solo al pie).
  function altoInicioTarjeta(L, t) { const conF = t.fotos.length > 0, wD = conF ? L.CW * 0.46 : L.CW - 8, Md = medirDatos(L, t.datos, wD, conF ? 2 : 3), hF = conF ? altoFotos({ CW: L.CW - wD - 12 }, t.fotos.slice(0, 6), 3, 4 / 3) : 0; return 10.5 + Math.max(Md.filas[0] ? Md.filas[0].hh : 8, hF) + 8; }
  // RG-7d · DEC-074: registro fotográfico con la leyenda «Foto N · etiqueta · instancia · observación» en hasta dos líneas (los mapas y rutas con su fuente).
  function leyendaFoto(f) { return [f.etq || f.nombre, f.inst || '', f.mapa ? f.fuente : f.obs].filter((x) => !vacio(x)).join(' · '); }
  function galeriaLeyenda(L, F, n, asp) { const K = V().K, gap = 4, cw = (L.CW - (n - 1) * gap) / n, ih = cw / (asp || 4 / 3);
    for (let i = 0; i < F.length; i += n) { const fila = F.slice(i, i + n), Ls = fila.map((f) => { numFoto(L, f); return L.lineas([{ t: f.F + ' ', b: true }, { t: '· ' + leyendaFoto(f), b: false, c: K.muted }], cw, 6.8, K.ink).slice(0, 2); }), hh = ih + 2.4 + Math.max(...Ls.map((x) => x.length)) * 3.2 + 2;
      const libre = LIM - L.y - 1, cap = hh - ih, esc = hh > libre && L.y > L.top + 0.5 && (libre - cap) >= ih * 0.6 ? (libre - cap) / ih : 1, ih2 = ih * esc, cw2 = cw * esc; /* RG-7d · DEC-076 */
      if (esc === 1) L.cabe(hh + 1); const y = L.y; fila.forEach((f, k) => { const xx = L.M + k * (cw + gap); L.foto({ url: f.url, ph: f.ph }, xx, y, cw2, ih2); L.pintaLineas(Ls[k], xx, y + ih2 + 3.6, 6.8, 3.2); L.reg(f.F + ' · ' + leyendaFoto(f)); }); L.y += cap + ih2 + 1; } }
  // RG-7d · DEC-070: Riesgos de la naturaleza con el mapa de referencia en la fila de su amenaza (miniatura de 35 mm con su fuente).
  function filasAmenaza(L, Fi) { const K = V().K, M = L.M, mw = 35, mh = 26;
    Fi.forEach((f) => { const tn = f.tono, wT = L.CW - (f.foto ? mw + 10 : 6), dL = L.lineasTxt(f.desc || '', wT, 7.6), cap = f.foto ? L.lineas([{ t: f.foto.F + ' ', b: true }, { t: '· ' + leyendaFoto(f.foto), c: K.muted }], mw, 6.2, K.ink).slice(0, 3) : [];
      const h = Math.max(12 + dL.length * 3.6, f.foto ? mh + 4 + cap.length * 2.9 + 2 : 0) + 2; L.cabe(h + 2); const y = L.y;
      rr(L, M, y, L.CW, h, 2, '#FFFFFF', K.line, 0.3); L.doc.setFillColor(tn[1]); L.doc.roundedRect(M, y, 2.2, h, 1.1, 1.1, 'F');
      L.t(f.t, M + 5, y + 5.6, { s: 9, b: true, c: L.cp }); L.reg(f.t); pill(L, f.nivel, M + 6 + L.w(f.t, 9, true), y + 2.4, { s: 6.4, h: 4.4, pad: 5, bg: tn[0], fg: tn[1] });
      dL.forEach((t, j) => L.t(t, M + 5, y + 11 + j * 3.6, { s: 7.6, c: f.descC || K.ink })); if (f.desc) L.reg(f.desc);
      if (f.foto) { const xf = M + L.CW - mw - 3; L.foto({ url: f.foto.url, ph: f.foto.ph }, xf, y + 2, mw, mh); L.pintaLineas(cap, xf, y + mh + 4.6, 6.2, 2.9); L.reg(f.foto.F + ' · ' + leyendaFoto(f.foto)); }
      L.y = y + h + 2.4; }); }
  // Linderos: 4 tarjetas alrededor del croquis; el lado bajo la distancia mínima, en rojo.
  function croquis(L, Cq) { const K = V().K, d = L.doc, M = L.M, cw = 60, cc = 38, gap = (L.CW - 2 * cw - cc) / 2, ch = 24, h = 2 * ch + 7; L.cabe(h + 3); const y = L.y;
    const card = (r, x, yy) => { if (!r) return; const bad = r.bajo; rr(L, x, yy, cw, ch, 2.2, bad ? '#FFF6F5' : '#FFFFFF', bad ? '#E8A59E' : K.line, bad ? 0.45 : 0.3); const et = sd(r.lado).toUpperCase() + (bad ? ' · ' + TXK('bajoMinimo') : ''); L.t(et, x + 4, yy + 5.4, { s: 6.6, b: true, c: bad ? K.bad : L.ca, cs: 0.4 }); L.reg(et);
      const tt = L.lineasTxt(r.tipo || r.desc || RAYA, cw - 8, 9.4, true)[0]; L.t(tt, x + 4, yy + 10.8, { s: 9.4, b: true, c: L.cp }); L.reg(r.tipo || r.desc); L.lineasTxt(r.linea, cw - 8, 7.4).slice(0, 2).forEach((t, i) => L.t(t, x + 4, yy + 15.4 + i * 3.4, { s: 7.4, c: K.ink })); L.reg(r.linea); if (r.extra) { L.t(L.lineasTxt(r.extra, cw - 8, 6.6)[0], x + 4, yy + ch - 2.6, { s: 6.6, c: K.muted }); L.reg(r.extra); } };
    const xl = M, xc = M + cw + gap, xr = xc + cc + gap; card(Cq.pos.izq[0], xl, y); card(Cq.pos.izq[1], xl, y + ch + 7); card(Cq.pos.der[0], xr, y); card(Cq.pos.der[1], xr, y + ch + 7);
    rr(L, xc, y, cc, h, 2.4, K.soft, K.line, 0.3); L.t(TXK('norteCorto'), xc + cc / 2, y + 5.2, { s: 8, b: true, c: L.ca, a: 'center' }); const fx = xc + 6, fy = y + 8, fw = cc - 12, fh = h - 15;
    const lado = (cod, x1, y1, x2, y2, tx, ty, a) => { const r = Cq.por[cod]; if (r && r.bajo) { d.setDrawColor(K.bad); d.setLineWidth(0.6); d.setLineDashPattern([1, 0.8], 0); d.line(x1, y1, x2, y2); d.setLineDashPattern([], 0); if (r.distTxt) L.t(r.distTxt, tx, ty, { s: 6.8, b: true, c: K.bad, a }); } else { d.setDrawColor(K.line); d.setLineWidth(0.35); d.line(x1, y1, x2, y2); } };
    lado(Cq.cods.n, fx, fy, fx + fw, fy, fx + fw - 1, fy - 1.2, 'right'); lado(Cq.cods.s, fx, fy + fh, fx + fw, fy + fh, fx + fw - 1, fy + fh + 3.6, 'right'); lado(Cq.cods.o, fx, fy, fx, fy + fh, fx + 1.4, fy + fh - 1.6); lado(Cq.cods.e, fx + fw, fy, fx + fw, fy + fh, fx + fw - 1.4, fy + fh - 1.6, 'right');
    const E = Cq.edif.slice(0, 3); if (E.length) { const bw = fw - 8, bh = Math.min(14, fh * 0.42), bx = fx + 4, by = fy + 4; d.setFillColor('#2E4A6E'); d.roundedRect(bx, by, bw, bh, 1, 1, 'F'); let nm = E[0]; while (nm.length > 3 && L.w(nm, 6.4, true) > bw - 2) nm = nm.slice(0, -1); L.t(nm, bx + bw / 2, by + bh / 2 + 1, { s: 6.4, b: true, c: '#FFFFFF', a: 'center' }); L.reg(E[0]);
      E.slice(1).forEach((t, i) => { const sw = (bw - 2) / 2, sx = bx + i * (sw + 2), sy = by + bh + 2; d.setFillColor(i ? '#7FA6CF' : '#3E7CB8'); d.roundedRect(sx, sy, sw, Math.min(8, fh - bh - 9), 0.8, 0.8, 'F'); }); }
    L.y = y + h + 4; }
  function fichas(L, Fi) { const K = V().K, n = Math.min(6, Fi.length), gap = 3, cw = (L.CW - (n - 1) * gap) / n; for (let i = 0; i < Fi.length; i += n) { const fila = Fi.slice(i, i + n), med = fila.map((f) => L.lineasTxt(f.desc || '', cw - 6, 6.8).slice(0, 3)), tt = fila.map((f) => L.lineasTxt(f.t, cw - 6, 8.6, true).slice(0, 2)), nt = Math.max(...tt.map((x) => x.length)), h = 10 + nt * 3.8 + Math.max(1, ...med.map((m) => m.length)) * 3.2 + 2; L.cabe(h + 2); const y = L.y;
      fila.forEach((f, k) => { const x = L.M + k * (cw + gap), tn = f.tono; rr(L, x, y, cw, h, 2, tn[0]); tt[k].forEach((t, j) => L.t(t, x + 3, y + 5.4 + j * 3.8, { s: 8.6, b: true, c: tn[1] })); const yn = y + 5.4 + nt * 3.8; L.t(f.nivel, x + 3, yn, { s: 7.6, c: tn[1] }); med[k].forEach((t, j) => L.t(t, x + 3, yn + 4.2 + j * 3.2, { s: 6.8, c: tn[1] })); L.reg(f.t + ' ' + f.nivel + ' ' + (f.desc || '')); });
      L.y = y + h + 3; } }
  function decision(L, C) { const K = V().K, d = L.doc, M = L.M, n = C.length, cw = L.CW / n, med = C.map((c) => ({ v: L.lineasTxt(c.v, cw - 9, 10, true).slice(0, 2), s: L.lineasTxt(c.sub || '', cw - 9, 7.2).slice(0, 3) })), h = Math.max(...med.map((m) => 11 + m.v.length * 4.4 + m.s.length * 3.3)) + 3; L.cabe(h + 2); const y = L.y;
    rr(L, M, y, L.CW, h, 2.4, '#FFFFFF', K.line, 0.3); C.forEach((c, i) => { const x = M + i * cw, m = med[i]; if (i) { d.setDrawColor(K.line); d.setLineWidth(0.3); d.line(x, y, x, y + h); } L.t(sd(c.l).toUpperCase(), x + 4.5, y + 6, { s: 6.4, b: true, c: K.muted, cs: 0.35 }); L.reg(c.l);
      m.v.forEach((t, k) => L.t(t, x + 4.5, y + 11.6 + k * 4.4, { s: 10, b: true, c: L.cp })); L.reg(c.v); m.s.forEach((t, k) => L.t(t, x + 4.5, y + 11.6 + m.v.length * 4.4 + k * 3.3, { s: 7.2, c: K.muted })); if (c.sub) L.reg(c.sub); }); L.y = y + h + 4; }
  function parrafo(L, t, o) { const K = V().K, Ls = L.lineasTxt(t, L.CW, (o && o.s) || 7.4); L.cabe(Ls.length * 3.5 + 1); Ls.forEach((x, i) => L.t(x, L.M, L.y + 3 + i * 3.5, { s: (o && o.s) || 7.4, c: (o && o.c) || K.muted })); L.reg(t); L.y += Ls.length * 3.5 + 2; }

  // ---------- Contenido por tipo de sección ----------
  function scoreTxt(s) { const dec = (s.escala || {}).dec != null ? s.escala.dec : 1; return miles(Math.round(s.total * Math.pow(10, dec)) / Math.pow(10, dec), dec); }
  function umbralDe(d) { const R = ((d.m && d.m.severidad) || []).filter((r) => r && r.activa !== false); for (const r of R) { const c0 = (r.conds || []).find((c) => c && c.t === 'modulo' && (c.op === '<' || c.op === '<=') && c.v != null); if (c0) return { v: Number(c0.v), regla: r.nombre }; } return null; }
  function bandasDe(d) { const m = d.m || {}, B = (m.bandas || []).slice().sort((a, b) => a.desde - b.desde), e = m.escala || (d.s || {}).escala || { min: 0, max: 100 }; return { B, min: Number(e.min != null ? e.min : 0), max: Number(e.max != null ? e.max : 100) }; }
  function resultadoInfo(d, G) { const fin = FIN.includes(d.estado), v = fin ? d.veredicto : ''; const may = G.reduce((a, g) => (g.plazo != null && g.plazo > a ? g.plazo : a), 0);
    return { fin, veredicto: v, sug: d.s ? (d.s.sugerencia || (d.s.bandaFinal || d.s.banda || {}).resultado || '') : '', may, garTxt: G.length ? plural(G.length, ...PLK('garantias')) + (may ? ' · ' + TXK('mayorVence', { dias: may }) : '') : '' }; }
  const colorRes = (K, t) => (/^no\b/i.test(t) ? K.selloNo : /garant/i.test(t) ? K.selloPend : /asegurable/i.test(t) ? K.selloOk : K.selloPend);
  function lineaTitulo(d, def, sec) { const fn = sd(d.form || ''); return [sd(sec.titulo || def.nombre).toUpperCase(), fn.toUpperCase()].filter(Boolean).join(' · '); }

  async function documentoVector(id, ctx, opts) {
    const PV = V(); if (!PV || !(await PV.listo())) throw new Error('No se pudo cargar el generador de PDF');
    const o = opts || {}, D = DPm(), did = DOCS[id] || id, conF = !!(ctx && ctx.informe && W.SiriusScoring && W.SiriusScoring.formularioDe && W.SiriusScoring.formularioDe(ctx.informe)), def = o.def || (conF ? docPara(id, ctx.informe) : (D.vigentePara ? D.vigentePara(did) : null)) /* RG-7c: con el formulario del informe, el documento de su versión */; if (!def || !def.secciones || !ctx) return null;
    TXr = (def.estiloDoc || {}).textos || null; /* RG-7b */ const d = preparar(ctx); if (!d.rid) return { ok: false, mensaje: 'No se encontró el bien del informe en el caso' }; /* RG-3d: sin referencia no se registra ni se genera */
    const K = PV.K, es = Object.assign({}, D.estiloBase ? D.estiloBase() : {}, def.estiloDoc || {}), ver = def.version || 1, resumen = id === 'resumen' || /resumen/.test(did);
    const TX = W.SiriusTextosPdf, T = (k, vars) => (TX ? TX.de(es.textos, 'rg', k, vars) : ''), LL = (t, vars) => (TX ? TX.llenar(t, vars) : sd(t)); /* RG-7a: textos del documento */
    const secs = def.secciones.filter((s) => !s.oculta), sP = secs.find((s) => s.tipo === 'rgPortada') || {}, PC = TX ? TX.portada('rg', sP.sello ? sP : {}) : { tarjetas: [], sello: {}, resultado: {} }, cfgG = secs.find((s) => s.tipo === 'rgGarantias' || s.tipo === 'rgGarantiasAps') || {};
    const G = garantias(d, cfgG), RI = resultadoInfo(d, G);
    let estado = d.estado, insp = FIN.includes(estado), borrador = !insp, veredicto = RI.veredicto;
    const rSuf = d.rid.indexOf(sd(d.c.id) + '-') === 0 ? d.rid.slice(sd(d.c.id).length + 1) : d.rid, pref = def.codigo || (resumen ? 'RA' : 'RG');
    let cod = pref + '-' + d.c.id + '-' + rSuf + '-' + (borrador ? 'BORRADOR' : (D.codigo ? sd(D.codigo(did + '|' + d.rid + '|' + d.c.id + '|v' + ver)).replace('-', '') : ''));
    // Logos: SIRIUS a la izquierda y la aseguradora a la derecha (o los del documento en Estilo y logos), como Vehículos.
    const lg = es.logos || {}, porDef = (lg.izq || 'compania') === 'compania' && (lg.der === undefined || lg.der === 'proveedor'), izqId = porDef ? (D.logoPor && D.logoPor('sirius-claro') ? 'sirius-claro' : 'sirius') : lg.izq, derId = porDef ? 'compania' : (lg.der === 'proveedor' ? '' : lg.der);
    const lIzq = izqId && D.logoPor ? D.logoPor(izqId) : null, lDer = derId && D.logoPor ? D.logoPor(derId) : null; const [imIzq, imDer] = await Promise.all([lIzq && lIzq.archivo ? PV.logoData(lIzq.archivo) : null, lDer && lDer.archivo ? PV.logoData(lDer.archivo) : null]);
    const empresa = TXK('empresaNombre', { nombre: cia().nombre || TXK('empresaSinCompania') }) /* RG-7b: «{nombre} C.A.» */, ciudad = d.c.sucursal || d.val.rg_ubi_canton || '';
    // Registro en la base (P-1c2 · DEC-272, la regla de Vehículos): la huella del contenido; el código y el estado los devuelve la base. Si responde { ok: false }, no hay PDF.
    const X = W.SIRIUS_CONEXION; let registro = null;
    if (X && X.activo === true && !o.vista /* RG-7a: la vista previa no se registra */) { if (typeof X.documentoRegistrar !== 'function') return { ok: false, mensaje: 'La conexión no registra documentos: no se generó el PDF.' };
      const contenido = JSON.stringify({ documento: did, version: ver, caso: sd(d.c.id), riesgo: d.rid, scoring: resumen ? null : d.s, garantias: G, valores: d.val, fotos: d.fotos.map((f) => [f.F, f.nombre, f.url]) });
      let h0 = ''; try { const b = new TextEncoder().encode(contenido), C0 = W.crypto && W.crypto.subtle; if (!C0) throw new Error('Este navegador no calcula la huella del documento (SHA-256).'); const hh = await C0.digest('SHA-256', b); h0 = Array.from(new Uint8Array(hh)).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return { ok: false, mensaje: e.message }; }
      let rg = null; try { rg = await X.documentoRegistrar({ caso: sd(d.c.id), riesgo: d.rid, documento: did, version: ver, huella: h0 }); } catch (e) { rg = { ok: false, mensaje: (e && (e.message || e.mensaje)) || 'La base no respondió.' }; }
      if (!rg || rg.ok === false) return { ok: false, mensaje: (rg && (rg.mensaje || rg.error)) || 'La base no registró el documento: no se generó el PDF.' };
      registro = Object.assign({ huella: h0 }, rg); cod = rg.mostrar || (rg.codigo ? pref + '-' + d.c.id + '-' + rSuf + '-' + rg.codigo : cod); const FL = W.SIRIUS_FLUJO || {};
      if (rg.estado) { estado = (FL.alias || {})[rg.estado] || rg.estado; insp = FIN.includes(estado); borrador = !insp; } if (rg.veredicto) veredicto = sd(rg.veredicto); if (!insp) veredicto = ''; }
    const fechaDoc = registro && registro.generadoEn ? soloFecha(registro.generadoEn) : (() => { const a = (W.SIRIUS_EJEMPLO || {}).ahora ? W.SIRIUS_EJEMPLO.ahora() : new Date(); return z2(a.getDate()) + '/' + z2(a.getMonth() + 1) + '/' + a.getFullYear(); })();
    const L = PV.lienzo({ margen: parseFloat(es.margenes) || 14, colorP: es.colorPrincipal || K.navy, colorA: es.colorAcento || K.acc, titulo: (def.nombre || '') + ' · ' + (d.val.rg_gen_asegurado || d.c.asegurado || ''), asunto: cod, textos: (TX ? TX.catalogo('rg') : []).reduce((a, x) => { a[x.k] = T(x.k); return a; }, {}) });
    L.top = 26; /* debajo del encabezado de las páginas siguientes */ L.nFoto = 0; /* RG-7d: «Foto N» por orden de aparición */
    const altos = [], nueva0 = L.nueva; L.nueva = function () { altos.push(Math.round(this.y * 10) / 10); return nueva0.apply(this, arguments); }; /* RG-7d: control de calidad de la paginación (DEC-076) */
    // Imágenes: mapa y fotos con url.
    const lat = Number(sd(d.val.rg_ubi_latitud).replace(',', '.')), lng = Number(sd(d.val.rg_ubi_longitud).replace(',', '.')), conMapa = !vacio(d.val.rg_ubi_latitud) && !vacio(d.val.rg_ubi_longitud) && isFinite(lat) && isFinite(lng);
    const tareas = []; if (conMapa && !resumen && (sP.identificacion || {}).mapa !== false) tareas.push(PV.mapaData(lat, lng).then((r) => { if (r) L.img['mapa:' + lat + ',' + lng] = r; }));
    let predio = null; const SPr = W.SiriusPredio; if (SPr && SPr.paraPdf && !resumen && sP.identificacion) tareas.push(SPr.paraPdf(sd(d.c.id), { ancho: 720, alto: 480, riesgo: d.rid }).then((r) => { predio = r; }, () => { predio = null; })); /* RG-4b */
    d.fotos.forEach((f) => { if (f.url) tareas.push(PV.fotoData(f.url, 4 / 3).then((r) => { if (r) L.img[f.url] = r; })); }); await Promise.all(tareas);
    let mpCoord = null; { const K = predio && predio.coordinacion, I1 = sP.identificacion; if (!conMapa && !resumen && I1 && I1.mapa !== false && K && !predio.punto && isFinite(K.lat) && isFinite(K.lng)) { const r = await PV.mapaData(K.lat, K.lng); if (r) L.img['mapa:' + K.lat + ',' + K.lng] = r; const et = ((I1.coordinacion || {}).etiqueta) || TXK('puntoCoordinacion'); mpCoord = { lat: K.lat, lng: K.lng, txt: miles(K.lat, 6) + ' · ' + miles(K.lng, 6) + ' · ' + et + (K.origen ? ' (' + K.origen + ')' : '') }; } } /* RG-4e: el bien sin punto de la inspección */
    const usrDoc = (registro && registro.por) || d.usuario || '', ins = d.visita.inicio ? soloFecha(d.visita.inicio) : '', aseg = sd(d.val.rg_gen_asegurado || d.c.asegurado).toUpperCase();
    const fotosPortada = (cfg) => { if (!cfg) return []; const n = Number(cfg.cantidad) || 3, S0 = cfg.secciones || [], A = d.fotos.filter((f) => f.portada), B = d.fotos.filter((f) => !f.fila && S0.includes(f.seccion)), C0 = d.fotos.filter((f) => !f.fila); return (A.length ? A : B.length ? B : C0).slice(0, n); };
    const ciiu = sd(d.val.rg_gen_ciiu), ciiuCod = (/^([A-Z]\d{3,4})/.exec(ciiu) || [])[1] || '', ciiuTxt = ciiu.replace(/^[A-Z]\d{3,4}\s*·\s*/, '');
    const colV = insp && veredicto ? colorRes(K, veredicto) : K.selloPend;
    TXr = es.textos || null; /* RG-7b: de nuevo tras las esperas (otro documento pudo generarse entretanto) */ const PS = PC.sello || {}, PR = PC.resultado || {}; /* RG-7a: la Portada del documento */
    const P = { titulo: lineaTitulo(d, def, sP), asegurado: aseg, logoIzq: imIzq, logoDer: imDer, lema: lIzq && lIzq.tipo === 'Plataforma' ? (PC.lema || '') : '', derLineas: lDer && lDer.tipo === 'Compañía' ? [LL(PC.empresa, { EMPRESA: empresa.toUpperCase(), empresa }), LL(PC.linea, { empresa, ciudad, fecha: fechaDoc })] : [LL(PC.lineaSinCompania, { empresa, ciudad, fecha: fechaDoc })],
      lineas: resumen ? [[T('caso', { caso: d.c.id }), d.tipoR ? T('tipoRiesgo', { tipo: d.tipoR.tipo }) : '' /* RG-10b */, d.val.rg_ubi_direccion, d.val.rg_ubi_canton, ins ? T('inspeccion', { fecha: ins }) : ''].filter((x) => !vacio(x)).join(' · ')]
        : [[T('caso', { caso: d.c.id }), T('ubicacionDe', { i: ((d.c.riesgos || []).findIndex((r) => sd(r.id) === d.rid) + 1 || 1), n: Math.max(1, (d.c.riesgos || []).length) }), d.tipoR ? T('tipoRiesgo', { tipo: d.tipoR.tipo }) /* RG-10b */ : d.val.rg_gen_giro, ciiuTxt ? (ciiuCod ? T('ciiuOcupacion', { ocupacion: ciiuTxt, codigo: ciiuCod }) : ciiuTxt) : ''].filter((x) => !vacio(x)).join(' · '),
          [d.ramos.join(' + '), d.c.modalidad || d.visita.modalidad, d.visita.inspector ? T('inspecciono', { inspector: d.visita.inspector }) : ''].filter((x) => !vacio(x)).join(' · ')],
      sello: PS.mostrar === false ? null : { top: LL(PS.superior, { version: ver }), estado: insp ? sd(PS.inspeccionado) : sd((PS.estados || {})[estado] || sd(corto(estado)).toUpperCase()), ver: insp && veredicto ? veredicto.toUpperCase() : '', color: insp ? colV : K.selloPend } };
    const sumaN = leer(d.rb.suma), nEd = d.filas('rg_con').length, nBod = d.filas('rg_alm').length, sumaSub = [nEd ? plural(nEd, ...PLK('edificacion')) : '', nBod ? plural(nBod, ...PLK('bodega')) : ''].filter(Boolean).join(' · ');
    const pers = lista(d.val.rg_gen_personal).length ? '' : '';
    /* RG-7a: las etiquetas de las tarjetas salen de la Portada (o de sus valores por defecto) y de los textos del documento */
    const etq = (k) => ((PC.tarjetas || []).find((t) => t && t.v === k) || ((((W.SIRIUS_DOCUMENTOS_PDF_TEXTOS || {}).portada || {}).rg || {}).tarjetas || []).find((t) => t && t.v === k) || {}).l || '';
    const TJ = { ubicacion: () => ({ l: etq('ubicacion'), v: [d.val.rg_ubi_canton, d.val.rg_ubi_provincia].filter((x) => !vacio(x)).join(' · ') || RAYA, sub: [d.val.rg_ubi_region, vacio(d.val.rg_nat_zona_sismica) ? '' : T('zonaSismica', { zona: lc1(d.val.rg_nat_zona_sismica) })].filter((x) => !vacio(x)).join(' · ') }),
      actividad: () => (resumen ? { l: etq('actividad'), v: ciiuTxt || d.val.rg_gen_giro || RAYA, sub: [d.val.rg_gen_giro, ciiuCod ? T('ciiuCodigo', { codigo: ciiuCod }) : ''].filter((x) => !vacio(x)).join(' · ') } : { l: etq('actividad'), v: d.val.rg_gen_giro || RAYA, sub: [vacio(d.val.rg_ocu_riesgo_ciiu) ? '' : T('riesgoCiiu', { riesgo: lc1(d.val.rg_ocu_riesgo_ciiu) }), pers].filter(Boolean).join(' · ') }),
      suma: () => ({ l: etq('suma'), v: sumaN != null ? usd(sumaN) : RAYA, sub: sumaSub }),
      resultado: () => ({ l: sd(PR.l), oscura: true, v: insp && veredicto ? veredicto : RI.sug ? RI.sug : corto(estado), sub: [insp && veredicto ? '' : RI.sug ? sd(PR.sugerido) : '', RI.garTxt].filter(Boolean).join(' · ') }),
      siguiente: (cfg) => { const S = (cfg && cfg.siguiente) || {}, k = insp && veredicto ? (Object.keys(S).find((x) => x && norm(x) === norm(veredicto)) || '') : '', x = S[k] || S[''] || ['', '']; return { l: T('siguientePaso'), oscura: true, v: x[0] || RAYA, sub: x[1] || '' }; } };
    const FXR = (() => { const u = TJ.ubicacion(), a = TJ.actividad(), sm = TJ.suma(); return { ubicacion: u.v, regionZona: u.sub, actividad: a.v, actividadSub: a.sub, suma: sm.v, sumaSub: sm.sub, asegurado: sd(d.val.rg_gen_asegurado || d.c.asegurado), direccion: sd(d.val.rg_ubi_direccion) }; })();
    const tarjetasPortada = (s) => { const L0 = Array.isArray(s.tarjetas) ? s.tarjetas : []; if (L0.some((k) => typeof k === 'string')) return L0.map((k) => (TJ[k] ? TJ[k](s) : null)).filter(Boolean); /* antes del RG-7a: lista de claves */
      return L0.filter((t) => t && typeof t === 'object').map((t) => ({ l: sd(t.l), v: (t.v && FXR[t.v]) || RAYA, sub: (t.sub && FXR[t.sub]) || '' })).concat(PR.mostrar === false ? [] : [TJ.resultado()]); };
    let nCap = 0; const H = { borrador };
    const capHecho = (t, nota, minSig) => { nCap++; capitulo(L, nCap, t, nota, minSig); };
    const R = {};
    R.rgPortada = (s) => { bandaPortada(L, P); if (resumen) return; const M = L.M;
      if (d.s && s.medidor !== false) { const BD = bandasDe(d), U = umbralDe(d), bf = d.s.bandaFinal || d.s.banda || {}, bb = BD.B.find((b) => b.id === (d.s.banda || {}).id) || d.s.banda || {}, y0 = L.y;
        const Mo = { titulo: TXK('califPorModulo') + ' · ' + sd(d.s.nombre).toUpperCase() + ' v' + d.s.version, umbral: U ? U.v : null, nota: U ? sd(s.notaModulos || '').replace('{umbral}', fP(U.v)).replace('{regla}', U.regla) : '',
          mods: (d.s.mods || []).map((mo) => { const nC = (d.s.crits || []).filter((k) => k.mod === mo.id).length, bajo = U && !mo.sinDato && !mo.noAplica && mo.pct < U.v; return Object.assign({}, mo, { sub: mo.noAplica ? TXK('moduloNoAplica', { peso: fP(mo.peso) }) /* RG-10b */ : plural(nC, ...PLK('criterio')) + (bajo ? ' · ' + TXK('bajoEl', { umbral: fP(U.v) }) : ''), bajo }); }) };
        const hM = 11.8 + Mo.mods.length * 8.6 + (Mo.nota ? L.lineasTxt(Mo.nota, L.CW - 84, 6.4).length * 3 : 0) - 1, hB = Math.max(50, hM + 2); rr(L, M, y0, L.CW, hB, 2.4, '#FFFFFF', K.line, 0.3);
        medidor(L, { bandas: BD.B, min: BD.min, max: BD.max, total: d.s.total, totalTxt: scoreTxt(d.s), banda: bb.etiqueta || bf.etiqueta || '', color: bb.color || bf.color || K.muted }, M + 3, y0 + 1); modulos(L, Mo, M + 80, y0 + 1, L.CW - 84); L.y = y0 + hB + 3; }
      const TT = tarjetasPortada(s); if (TT.length) { const hT = tarjetas(L, TT, L.y); L.y += hT + 5; }
      const I0 = s.identificacion; if (I0) { const fil = (I0.campos || []).map(([k, l]) => { let v = ''; if (k === '{inspeccion}') v = [d.visita.inicio ? fechaHora(d.visita.inicio) : '', d.visita.fin ? sd(fechaHora(d.visita.fin)).split(' · ')[1] : ''].filter(Boolean).join(' – '); else if (k === '{predio}') v = predio ? sd(predio.codigo) : ''; else if (k === '{nivel}') v = predio && predio.nivel ? predio.nivel + (predio.nivelNombre ? ' · ' + predio.nivelNombre : '') : ''; /* RG-4b */ else if (k === '{terreno}') v = terrenoTxt(d, predio); /* RG-4i */ else if (k === '{atendio}') v = [d.val.rg_gen_entrevistado || d.visita.quienRecibe, d.val.rg_gen_cargo_entrevistado].filter((x) => !vacio(x)).join(' · '); else v = txt(d, k); return { l: l || lab(d, k), v }; }).filter((x) => !vacio(x.v));
        const mp = conMapa ? { lat, lng, txt: miles(lat, 6) + ' · ' + miles(lng, 6) } : mpCoord; subTit(L, I0.titulo || TXK('tituloIdentificacion'), 50); identificacion(L, { filas: fil, mapa: mp, predio }); estructurasPdf(L, predio, I0.estructuras, d); } /* RG-4c · RG-4i: con las filas del informe */
      const FP = fotosPortada(s.fotos); if (FP.length) { const asp = Number((s.fotos || {}).aspecto) || 1.6, hf = altoFotos(L, FP.slice(0, 3), 3, asp); subTit(L, s.fotos.titulo || TXK('tituloFotosPortada'), hf); galeria(L, FP, 3, asp); } };
    R.rgCalificacion = (s) => { if (!d.s) return; const U = umbralDe(d), modoF = d.s.modo === 'final', cm = (id) => d.crits.find((x) => x.id === id) || {};
      const rows = []; (d.s.mods || []).forEach((mo) => { const bajo = U && !mo.sinDato && !mo.noAplica && mo.pct < U.v; rows.push({ grupo: mo.id + ' · ' + mo.nombre, der: mo.noAplica ? TXK('moduloNoAplica', { peso: fP(mo.peso) }) /* RG-10b */ : mo.sinDato ? TXK('sinDato') : f1(mo.pts) + ' / ' + fP(mo.max), derC: bajo ? K.bad : null });
        (d.s.crits || []).filter((k) => k.mod === mo.id).forEach((k) => { const cb = sd(cm(k.id).combina).replace(/\s*\((rg_[\w]+)\)/g, ''), que = k.nombre + (cb ? ' · ' + lc1(cb) : ''), dato = k.sinDato ? TXK('sinDato') : sinClaves(sd(k.valor).replace(/\s*\((rg_[\w]+)\)/g, '')) || RAYA; /* RG-7d: nunca claves internas */
          const pts = k.na ? TXK('noAplica') : k.sinDato ? (modoF ? TXK('sinDato') + ' · 0' : TXK('sinDato')) : fP(k.pts) + ' / ' + fP(k.max); rows.push({ celdas: [k.id, que, dato, [{ t: pts, b: !!k.sinDato, c: k.sinDato ? K.warn : K.ink }]] }); }); });
      capHecho(s.titulo || TXK('tituloCalificacion'), d.s.nombre + ' v' + d.s.version + ' · ' + (modoF ? TXK('calculadoCompletar') : TXK('provisional')) + (d.s.calculado ? ' · ' + soloFecha(d.s.calculado) : ''), 30);
      tablaG(L, [TXK('colCriterio'), TXK('colQueEvaluo'), TXK('colDatoInforme'), TXK('colPuntos')], [11, 30, 44, 15], rows, { der: [false, false, false, true] });
      if (d.s.noAplica && d.s.noAplica.tipo && ((d.s.noAplica.criterios || []).length || (d.s.mods || []).some((mo) => mo.noAplica))) parrafo(L, TXK('notaNoAplica', { tipo: d.s.noAplica.tipo }), { s: 7 }); /* RG-10b */
      if (s.avisosSeveridad !== false) (d.s.severidad || []).forEach((r) => { const ef = r.efectos || {}; aviso(L, { t: r.nombre, msg: [r.detalle, r.msg].filter(Boolean).join(': '), tono: ef.tope || ef.nivel2 || ef.banda === 'cri' ? 'bad' : 'warn' }); }); };
    R.rgGarantias = (s) => { if (!G.length) return; capHecho(s.titulo || TXK('tituloGarantias'), TXK('delCatalogo') + ' · ' + plural(G.length, ...PLK('garantias')), 32); G.forEach((g) => garantia(L, g)); };
    R.rgDecision = (s) => { const ci = d.inf.criterioInspector || d.c.criterioInspector || null, dec = d.inf.decision || null, cal = d.cal, bf = d.s ? (d.s.bandaFinal || d.s.banda || {}) : {}, b0 = d.s ? (d.s.banda || {}) : {};
      const C = [{ l: TXK('criterioInspector'), v: ci && ci.valor ? ci.valor : TXK('noRegistrado'), sub: ci ? [ci.por, ci.hora ? (/^\d{4}-/.test(sd(ci.hora)) ? fechaHora(ci.hora) : ci.hora) : ''].filter(Boolean).join(' · ') : '' },
        { l: TXK('criterioSugerido'), v: d.s ? (d.s.sugerencia || bf.resultado || RAYA) : TXK('sinCalificacion'), sub: d.s ? [TXK('bandaX', { banda: bf.etiqueta || RAYA }), bf.id && b0.id && bf.id !== b0.id ? TXK('topeSeveridad') : '', d.s.nivel2 ? TXK('pideNivel2') : ''].filter(Boolean).join(' · ') : '' },
        cal ? { l: TXK('decisionCalificador'), v: sd(cal.resultado || cal.veredicto), sub: [cal.por, cal.hora ? fechaHora(cal.hora) : ''].filter(Boolean).join(' · ') }
          : dec ? { l: TXK('decisionDel', { rol: lc1(dec.rol || TXK('ejecutivo')) }), v: dec.criterio || RAYA, sub: [dec.por, dec.hora ? fechaHora(dec.hora) : '', dec.motivo].filter(Boolean).join(' · ') } : { l: TXK('decisionCalificador'), v: TXK('pendiente'), sub: corto(estado) }];
      capHecho(s.titulo || TXK('tituloDecision'), s.nota || '', 30); decision(L, C); };
    /* RG-7d · SAL-RG-01: capítulos con el contenido del prototipo, leído de la versión del formulario del informe. Bloques (s.bloques: id y on, en su orden): datos, verificacion,
       observaciones, calificacion, documentos y fotos; s.sinDato (mostrar campos sin dato: «—»), s.fotosPorFila, s.grupoObservaciones, s.omitirCampos, s.fotosExcluir, s.canalMapa y s.coloresNivel. */
    const BLQ0 = ['datos', 'verificacion', 'observaciones', 'calificacion', 'documentos', 'fotos'];
    const bloquesDe = (s) => { const B = (Array.isArray(s.bloques) && s.bloques.length ? s.bloques : BLQ0).map((b) => (typeof b === 'string' ? { id: b, on: true } : b)).filter((b) => b && BLQ0.includes(b.id)); BLQ0.forEach((id) => { if (!B.some((b) => b.id === id)) B.push({ id, on: !Array.isArray(s.bloques) }); }); return B.filter((b) => b.on !== false).map((b) => b.id); };
    const estadoDe = (k, vals) => { if (vals) { const e = vals._estados && vals._estados[k]; return e && e.tipo ? e : null; } const r = d.resp[k]; return r && typeof r === 'object' && /^no (aplica|consultado)$/.test(norm(r.org)) ? { tipo: r.org, motivo: r.motivo || '' } : null; };
    const valorDe = (f, vals) => { const k = f.k; let v = vals ? vals[k] : d.val[k]; if (vacio(v) && f.lee) v = vals && !vacio(vals[f.lee]) ? vals[f.lee] : d.val[f.lee]; /* espejo: el valor de su campo de origen */
      const e = estadoDe(k, vals); if (e && vacio(v)) return /consultado/.test(norm(e.tipo)) ? { tipo: 'nc', motivo: sd(e.motivo) } : { tipo: 'na', motivo: sd(e.motivo) };
      if (!vacio(v) && norm(v) === 'no aplica') return { tipo: 'na', motivo: '' }; const t = vacio(v) ? '' : txt(d, k, v); return t ? { tipo: 'dato', t } : { tipo: 'vacio' }; };
    const runsDe = (x, colorV) => x.tipo === 'dato' ? [{ t: x.t, b: true, c: colorV || K.ink }] : x.tipo === 'na' ? [{ t: TXK('noAplica'), b: false, c: K.muted }] : x.tipo === 'nc' ? [{ t: TXK('noConsultado'), b: true, c: K.warn }].concat(x.motivo ? [{ t: ' · ' + x.motivo, b: false, c: K.muted }] : []) : [{ t: TXK('sinValor'), b: false, c: K.muted }];
    const runsTxt = (r) => r.map((p) => p.t).join('');
    /* DEC-060: el texto redactado de un campo (descripciones y observaciones de IA-05): «Texto pendiente de actualizar: …» o «Sin texto redactado» en el Informe técnico; el Resumen los omite */
    const textoDe = (f, vals, fila) => { const T0 = d.resp.__textos || null, E0 = T0 && T0.estados ? T0.estados[fila ? f.k + '@' + fila : f.k] : null, v = vals ? vals[f.k] : d.val[f.k];
      if (E0 && /desactualizado/i.test(sd(E0.estado))) { if (resumen) return null; const k0 = E0.clave || ''; return { t: TXK('textoPendiente', { campo: k0 ? lab(d, k0) : '', anterior: k0 ? txt(d, k0, E0.anterior) || sd(E0.anterior) : sd(E0.anterior), valor: k0 ? txt(d, k0, E0.valor) || sd(E0.valor) : sd(E0.valor) }), c: K.warn }; }
      if (!vacio(v)) return { t: sd(v).trim() }; if (resumen) return null;
      if ((E0 && /omitid/i.test(sd(E0.estado))) || (T0 && /^ia$/i.test(sd(f.origen)))) return { t: TXK('sinTextoRedactado'), c: K.muted }; return null; };
    const nivelDe = (pct, cfg) => { const N = ((d.m && d.m.niveles) || []).slice().sort((a, b) => b.desde - a.desde), r = Math.round(pct * 10) / 10, n = N.find((x) => r >= Number(x.desde)) || N[N.length - 1] || null; if (!n) return null; const CN = (cfg && cfg.coloresNivel) || {}, i = N.indexOf(n), kk = CN[n.id] || (i < 2 ? 'ok' : i === 2 ? 'warn' : 'bad'); return { t: n.etiqueta, c: K[kk] || K.ink }; };
    const sinClaves = (t) => sd(t).replace(/\b(rg_[a-z0-9_]+)\b/g, (m0, k) => lab(d, k)); /* nunca claves internas */
    let nTab = 0; const tituloT = (t) => TXK('tablaN', { n: ++nTab, titulo: t }); let nDoc = 0;
    // Tabla de datos: dos pares por fila si los valores son cortos (40 caracteres o menos); un par si no.
    const tablaDatos = (titulo, items) => { if (!items.length) return; const dos = items.length > 1 && items.every((x) => runsTxt(x.r).length <= 40), rows = [];
      for (let i = 0; i < items.length; i += dos ? 2 : 1) { const a = items[i], b = dos ? items[i + 1] : null; rows.push({ celdas: dos ? [[{ t: a.l, c: K.muted }], a.r, b ? [{ t: b.l, c: K.muted }] : '', b ? b.r : ''] : [[{ t: a.l, c: K.muted }], a.r] }); }
      tablaG(L, dos ? [TXK('colCampo'), TXK('colValor'), TXK('colCampo'), TXK('colValor')] : [TXK('colCampo'), TXK('colValor')], dos ? [25, 25, 25, 25] : [36, 64], rows, { titulo: tituloT(titulo) }); };
    const colsGrilla = (f, rows) => { const SG = W.SiriusGrilla, def = (Array.isArray(f.cols) ? f.cols : []).map((c) => (SG && SG.nombreCol ? SG.nombreCol(c) : sd(c))), slug = (x) => (SG && SG.slug ? SG.slug(x) : norm(x)), ks = Object.keys(rows[0] || {}).filter((k) => k !== 'origen' && k.charAt(0) !== '_');
      const out = def.map((nm) => ({ nm, k: ks.find((k) => k === nm || norm(k) === norm(nm) || slug(k) === slug(nm) || norm(SG && SG.nombreCol ? SG.nombreCol(k) : k) === norm(nm)) || null })).filter((c) => c.k); ks.forEach((k) => { if (!out.some((c) => c.k === k)) out.push({ nm: SG && SG.nombreCol ? SG.nombreCol(k) : k, k }); }); return out; };
    const grilla = (f, vals) => { let a = []; try { const v = vals ? vals[f.k] : d.val[f.k]; a = Array.isArray(v) ? v : JSON.parse(sd(v) || '[]'); } catch (e) { a = []; } a = (Array.isArray(a) ? a : []).filter((r) => r && typeof r === 'object'); if (!a.length) return false;
      const C = colsGrilla(f, a), mon = C.map((c) => /\((USD|[A-Z]{3})\)/.test(c.nm)); tablaG(L, C.map((c) => c.nm), C.map(() => 1), a.map((r) => ({ celdas: C.map((c, i) => { const v = r[c.k]; return mon[i] && leer(v) != null ? usd(leer(v)) : vacio(v) ? RAYA : sd(v); }) })), { der: mon, auto: true, titulo: tituloT(f.l) }); return true; };
    const altoParrafo = (t, s0) => L.lineasTxt(t, L.CW, s0 || 8.4).length * 3.5 + 1; /* el subtítulo va con su texto: nunca solo al pie */
    const parrafoCampo = (l, x) => { subTit(L, l, altoParrafo(x.t)); parrafo(L, x.t, { s: 8.4, c: x.c || K.ink }); };
    R.rgSecciones = (s) => { const omit = s.omitir || [], esp = s.especiales || {}, resF = s.resumenFila || {}, critsCaso = d.critS.map((k) => k.id), CR = d.crits.filter((k) => critsCaso.includes(k.id)), BL = bloquesDe(s), sinDato = s.sinDato !== false, nFila = Math.max(1, Math.min(4, Number(s.fotosPorFila) || 2));
      const gObs = norm(s.grupoObservaciones || 'Observaciones'), omitC = s.omitirCampos || [], txC = s.camposTexto || [], estF = (s.fotosEstados || ['Asignada', 'Asignada por el inspector', 'Confirmada', 'Aceptada']).map(norm), canalM = norm(s.canalMapa || 'Contexto externo');
      const fotoOk = (x) => !x.estado || estF.includes(norm(x.estado)) /* DEC-074: solo asignadas o confirmadas (sin estado: la foto de la app) */, esMapa = (x) => norm(x.canal) === canalM;
      const modTxt = (keys) => { const ms = []; CR.forEach((k) => { if ((k.campos || []).some((x) => keys.includes(x)) && !ms.includes(k.mod)) ms.push(k.mod); }); return ms.map((id) => ((d.s && d.s.mods) || []).find((x) => x.id === id)).filter(Boolean).map((mo) => mo.id + ' · ' + mo.nombre + ' ' + (mo.sinDato ? TXK('sinDatoMin') : f1(mo.pts) + ' / ' + fP(mo.max))).join(' · '); };
      const clase = (f) => (f.t === 'Foto' ? 'foto' : f.t === 'Grilla' ? 'grilla' : f.t === 'Texto' && norm(f.grupo) === gObs ? 'obs' : f.t === 'Texto' && (/^ia$/i.test(sd(f.origen)) || txC.includes(f.k)) ? 'texto' : f.pol === '+' || f.pol === '-' ? 'verif' : 'dato');
      d.secs.forEach((sc) => { if (omit.includes(sc.id)) return; const keys = sc.campos.map((f) => f.k), E = esp[sc.id] || null, Fd = sc.campos.filter((f) => !omitC.includes(f.k)).map((f) => Object.assign({}, d.fd[f.k] || f, { k: f.k, cls: clase(d.fd[f.k] || f) }));
        const deFila = (f) => !!sc.rep && !f.noRepite, F = sc.rep ? d.filas(sc.id).filter((f) => Object.keys(f.vals).some((k) => k.charAt(0) !== '_' && !vacio(f.vals[k]))) : [], porNom = {}; F.forEach((f) => { porNom[f._fila] = f.nombre; });
        const fotosS = d.fotos.filter((x) => x.seccion === sc.id && fotoOk(x)).map((x) => Object.assign(x, { inst: x.fila ? porNom[x.fila] || '' : '', mapa: esMapa(x) }));
        const secF = Fd.filter((f) => !deFila(f)), valS = secF.filter((f) => f.cls !== 'foto').map((f) => ({ f, x: f.cls === 'grilla' ? null : valorDe(f) }));
        const hayDato = valS.some((z) => (z.x && z.x.tipo !== 'vacio') || (z.f.cls === 'grilla' && !vacio(d.val[z.f.k]))) || F.length > 0 || fotosS.length > 0;
        if (!hayDato) return; /* DEC-062: un capítulo sin ningún valor, texto ni foto no sale */
        const usadas = new Set(), CRs = CR.filter((k) => (k.campos || []).some((x) => (d.fd[x] || {}).sid === sc.id));
        // Encabezado del capítulo (con la nota de las filas y de los módulos)
        let nota = modTxt(keys); if (sc.rep && F.length) { const rep = sc.rep || {}, por = rep.por || TXK('filaPal');
          if (E && E.tipo === 'croquis') { const nB = F.filter((f) => { const a = leer(f.vals[E.distancia]), b = leer(f.vals[E.minimo]); return a != null && b != null && a < b; }).length; nota = [nB ? plural(nB, ...PLK('lindero')) + ' ' + TXK('bajoLa', { campo: lc1(lab(d, E.minimo)) }) : F.some((f) => leer(f.vals[E.distancia]) != null) ? TXK('sobreLa', { campo: lc1(lab(d, E.minimo)) }) : '', nota].filter(Boolean).join(' · '); }
          else if (E && E.tipo === 'fichas') { const ev = F.filter((f) => !vacio(f.vals[E.nivel])).length; nota = [ev ? plural(ev, ...PLK('amenazaEvaluada')) : '', nota].filter(Boolean).join(' · '); }
          else nota = [plural(F.length, lc1(por), pluralDe(lc1(por))), nota].filter(Boolean).join(' · '); }
        capHecho(sc.label, nota, sc.rep && F.length && !(E && (E.tipo === 'croquis' || E.tipo === 'fichas')) ? Math.min(120, altoInicioTarjeta(L, { datos: [], fotos: fotosS.filter((x) => x.fila === F[0]._fila && !x.mapa) })) : E && E.tipo === 'croquis' ? 62 : 30);
        // Filas: tarjetas (libre), croquis (Linderos) o amenazas (Riesgos de la naturaleza)
        const filasSec = () => { if (!sc.rep || !F.length) return; const rowF = Fd.filter((f) => deFila(f));
          const datosFila = (f, excl0) => rowF.filter((g) => !['foto', 'grilla', 'texto', 'obs'].includes(g.cls) && !(excl0 || []).includes(g.k)).map((g) => { const x = valorDe(g, f.vals); if (x.tipo === 'vacio' && !sinDato) return null; if (x.tipo === 'nc' && resumen) return null; let pts = '', tono = null;
            const k = CR.find((c) => (c.campos || []).includes(g.k)); if (k && x.tipo === 'dato') { const ks = d.critS.find((z) => z.id === k.id), z = ks && Array.isArray(ks.filas) ? ks.filas.find((q) => q.fila === f._fila) : null; if (z && ks.max != null) { pts = fP(z.pts) + '/' + fP(ks.max); tono = tonoPts(L, z.pts, ks.max); } } /* RG-3f: del mismo cálculo */
            return { l: g.l, v: runsTxt(runsDe(x)), pts, tono }; }).filter(Boolean);
          const textosFila = (f) => rowF.filter((g) => g.cls === 'texto' || g.cls === 'obs').map((g) => { const x = textoDe(g, f.vals, f._fila); return x ? { l: g.l, t: x.t, c: x.c } : null; }).filter(Boolean);
          if (E && E.tipo === 'croquis') { const tipoSin = (f) => vacio(f.vals[E.riesgo]), por = {}, rows = F.map((f) => { const dist = leer(f.vals[E.distancia]), mn = leer(f.vals[E.minimo]), bajo = dist != null && mn != null && dist < mn; const r = { cod: f._fila, lado: f.nombre, tipo: txt(d, E.riesgo, f.vals[E.riesgo]), bajo, distTxt: dist != null ? miles(dist) + ' m' : '',
                desc: tipoSin(f) ? (textoDe(d.fd[E.descripcion] || { k: E.descripcion }, f.vals, f._fila) || {}).t || '' : '', linea: [dist != null ? miles(dist) + ' m' + (bajo ? ' ' + TXK('deMinimo', { minimo: miles(mn) + ' m' }) : '') : ''].filter(Boolean).join(' · '), extra: (E.extra || []).map((k) => txt(d, k, f.vals[k])).filter(Boolean).join(' · ') }; por[f._fila] = r; return r; });
            const pos = { izq: (E.izquierda || []).map((k) => por[k] || null), der: (E.derecha || []).map((k) => por[k] || null) }, cods = Object.assign({ n: TXK('ladoNorte'), s: TXK('ladoSur'), e: TXK('ladoEste'), o: TXK('ladoOeste') }, E.lados || {});
            croquis(L, { pos, por, cods, edif: d.filas('rg_con').map((f) => f.nombre) });
            /* los datos de cada fila en una tabla (una fila por lindero) y sus descripciones redactadas debajo */
            const cols = rowF.filter((g) => !['foto', 'grilla', 'texto', 'obs'].includes(g.cls)); if (cols.length) tablaG(L, [E.columnaFila || mayus1(lc1((sc.rep || {}).por || TXK('filaPal')))].concat(cols.map((g) => g.l)), [16].concat(cols.map(() => 14)), F.map((f) => ({ celdas: [[{ t: f.nombre, b: true }]].concat(cols.map((g) => runsDe(valorDe(g, f.vals)))) })), { titulo: tituloT(sc.label) });
            F.forEach((f) => textosFila(f).forEach((x) => parrafoCampo(f.nombre + ' · ' + x.l, x))); return; }
          if (E && E.tipo === 'fichas') { const col = E.colores || {}, tn = (lv) => { const kk = col[lv] || ''; return kk && K[kk] ? [K[kk + 'bg'] || K.soft, K[kk]] : [K.soft, K.muted]; };
            const Fi = F.map((f) => { const lv = sd(f.vals[E.nivel]), x = textoDe(d.fd[E.descripcion] || { k: E.descripcion }, f.vals, f._fila), mp = fotosS.find((z) => z.mapa && z.fila === f._fila); if (mp) usadas.add(mp); return { t: f.nombre, nivel: lv || TXK('sinNivel'), desc: x ? x.t : '', descC: x && x.c, tono: tn(lv), foto: mp || null }; });
            if (Fi.some((x) => x.foto)) { Fi.forEach((x) => { if (x.foto) numFoto(L, x.foto); }); filasAmenaza(L, Fi); } else fichas(L, Fi); return; }
          const rep = sc.rep || {}; F.forEach((f, i) => { const tk = rep.titulo, R0 = (resF[sc.id] || []).map((t0) => tpl(d, t0, f.vals)).filter(Boolean).join(' · '), ft = fotosS.filter((x) => x.fila === f._fila && !x.mapa); ft.forEach((x) => usadas.add(x));
            tarjetaFila(L, { trasTitulo: i === 0, n: TXK('iDeN', { i: i + 1, n: F.length }), titulo: f.nombre, resumen: R0, datos: datosFila(f, tk ? [tk] : []), textos: textosFila(f), fotos: ft.map((x) => (x.nombre.indexOf(f.nombre + ' · ') === 0 ? Object.assign(x, { nombre: x.nombre.slice(f.nombre.length + 3) }) : x)) }); }); };
        // Datos de la sección (los que no se repiten por fila): una tabla por grupo, grillas y textos redactados, en el orden del formulario
        const datos = () => { const grupos = []; secF.forEach((f) => { if (!['dato', 'grilla', 'texto'].includes(f.cls)) return; const g = sd(f.grupo) || sc.label; let G0 = grupos.find((x) => x.g === g); if (!G0) grupos.push(G0 = { g, L: [] }); G0.L.push(f); });
          grupos.forEach((G0) => { const it = G0.L.filter((f) => f.cls === 'dato').map((f) => { const x = valorDe(f); if (x.tipo === 'vacio' && !sinDato) return null; if (x.tipo === 'nc' && resumen) return null; return { l: f.l, r: runsDe(x), x }; }).filter(Boolean);
            if (it.some((z) => z.x.tipo !== 'vacio')) tablaDatos(G0.g, it); G0.L.filter((f) => f.cls === 'grilla').forEach((f) => grilla(f)); G0.L.filter((f) => f.cls === 'texto').forEach((f) => { const x = textoDe(f); if (x) parrafoCampo(f.l, x); }); }); };
        const verificacion = () => { const it = secF.filter((f) => f.cls === 'verif').map((f) => { const x = valorDe(f), si = norm(x.t) === norm(TXK('si')) || norm(x.t) === 'si', no = norm(x.t) === norm(TXK('no')) || norm(x.t) === 'no', bueno = (f.pol === '+' && si) || (f.pol === '-' && no), malo = (f.pol === '+' && no) || (f.pol === '-' && si);
            if (x.tipo === 'vacio' && !sinDato) return null; return { l: f.l, r: runsDe(x, x.tipo === 'dato' ? (bueno ? K.ok : malo ? K.bad : K.ink) : null), x }; }).filter(Boolean);
          if (it.some((z) => z.x.tipo !== 'vacio')) tablaDatos(sd((secF.find((f) => f.cls === 'verif') || {}).grupo) || TXK('tituloVerificacion'), it); };
        const observaciones = () => { const L0 = secF.filter((f) => f.cls === 'obs').map((f) => textoDe(f)).filter(Boolean); if (!L0.length) return; subTit(L, TXK('tituloObservaciones'), altoParrafo(L0[0].t)); L0.forEach((x) => parrafo(L, x.t, { s: 8.4, c: x.c || K.ink })); };
        const calificacion = () => { if (resumen || !d.s || !CRs.length) return; let pts = 0, max = 0; const rows = CRs.map((k) => { const ks = d.critS.find((z) => z.id === k.id) || {}, con = !ks.na && !ks.sinDato && ks.max != null; if (con) { pts += Number(ks.pts) || 0; max += Number(ks.max) || 0; }
            const nv = con && ks.max ? nivelDe(ks.pts / ks.max * 100, s) : null; return { celdas: [[{ t: k.id + ' · ', b: true }, { t: k.nombre }]].concat([[{ t: ks.na ? TXK('noAplica') : ks.sinDato ? TXK('sinDato') : TXK('xDeY', { x: fP(ks.pts), y: fP(ks.max) }), b: true, c: ks.na || ks.sinDato ? K.muted : K.ink }], nv ? [{ t: nv.t, b: true, c: nv.c }] : RAYA, sinClaves(ks.valor) || RAYA]) }; });
          const pc = max ? pts / max * 100 : null, nv = pc != null ? nivelDe(pc, s) : null; if (pc != null) rows.push({ grupo: TXK('filaCapitulo', { pct: fP(pc) + ' %', nivel: nv ? nv.t : '' }), der: TXK('xDeY', { x: fP(pts), y: fP(max) }), derC: nv ? nv.c : null });
          tablaG(L, [TXK('colCriterio'), TXK('colPuntaje'), TXK('colNivel'), TXK('colDeterminado')], [30, 14, 22, 34], rows, { titulo: tituloT(TXK('tituloCalifCapitulo')) }); };
        const documentos = () => { const lb = norm(sc.label), Ds = d.docs.filter((x) => x.seccion === sc.id || x.campos.some((k) => (d.fd[k] || {}).sid === sc.id) || x.cumpleEn.some((t) => norm(sd(t).split('›')[0]) === lb)); if (!Ds.length) return;
          subTit(L, TXK('tituloDocumentos'), 9); Ds.forEach((x) => { nDoc++; parrafo(L, TXK('documentoN', { n: nDoc, nombre: x.nombre, paginas: x.paginas ? plural(x.paginas, ...PLK('paginas')) : '' }), { s: 8.4, c: K.ink }); }); };
        const fotosB = () => { const Fs = fotosS.filter((x) => !usadas.has(x)); if (!Fs.length) return; const asp = 4 / 3, cw = (L.CW - (nFila - 1) * 4) / nFila; subTit(L, TXK('tituloFotos'), cw / asp * 0.6 + 10); galeriaLeyenda(L, Fs, nFila, asp); };
        const B = { datos, verificacion, observaciones, calificacion, documentos, fotos: fotosB };
        filasSec(); BL.forEach((id) => B[id]()); }); };
    // RG-7d: tabla de datos de la sección elegida del formulario (Resumen para el APS: Datos del asegurado y Ubicación del riesgo). Omite las filas vacías salvo s.sinDato.
    R.rgDatos = (s) => { const it = (s.campos || []).map((k) => { const f = d.fd[k]; if (!f) return null; const x = valorDe(Object.assign({ k }, f)); if ((x.tipo === 'vacio' && !s.sinDato) || (x.tipo === 'nc' && resumen)) return null; return { l: f.l, r: runsDe(x), x }; }).filter(Boolean);
      if (!it.some((z) => z.x.tipo !== 'vacio')) return; if (s.capitulo) capHecho(s.titulo || '', '', 24); tablaDatos(s.titulo || '', it); };
    // RG-7d: un texto del informe como capítulo (Resumen ejecutivo = el texto de Conclusiones), con las reglas DEC-060.
    R.rgTexto = (s) => { const f = d.fd[s.campo]; if (!f) return; const x = textoDe(Object.assign({ k: s.campo }, f)); if (!x) return; if (s.capitulo !== false) capHecho(s.titulo || f.l, '', 16); else subTit(L, s.titulo || f.l, 8); parrafo(L, x.t, { s: 8.6, c: x.c || K.ink }); };
    // RG-7d: recomendaciones y documentos solicitados (seguimientos del catálogo por tipo), sin puntajes ni reglas.
    const porTipo = (s, def) => { const T0 = (s.tipos || def).map(norm); return G.filter((g) => T0.some((t) => norm(g.tipo).indexOf(t) === 0)); };
    R.rgRecomendaciones = (s) => { const L0 = porTipo(s, ['Recomendación']); if (!L0.length) return; if (s.capitulo) capHecho(s.titulo || TXK('tituloRecomendaciones'), '', 20);
      tablaG(L, [TXK('colCodigo'), TXK('colRecomendacion'), TXK('colRamo')], [15, 63, 22], L0.map((g) => ({ celdas: [g.codigo, [{ t: g.titulo, b: true }].concat(g.solucion ? [{ t: '\n' }, { t: g.solucion, b: false, c: K.muted }] : []), (g.ramos || []).join(', ') || RAYA] })), { titulo: tituloT(s.titulo || TXK('tituloRecomendaciones')) }); };
    R.rgDocumentos = (s) => { const L0 = porTipo(s, ['Documento']); if (!L0.length) return; if (s.capitulo) capHecho(s.titulo || TXK('tituloDocumentosSolicitados'), '', 20);
      tablaG(L, [TXK('colDocumento'), TXK('colRamo'), TXK('colEstado')], [52, 26, 22], L0.map((g) => ({ celdas: [[{ t: g.titulo, b: true }].concat(g.evidencia ? [{ t: '\n' }, { t: mayus1(g.evidencia), b: false, c: K.muted }] : []), (g.ramos || []).join(', ') || RAYA, g.estado || TXK('solicitado')] })), { titulo: tituloT(s.titulo || TXK('tituloDocumentosSolicitados')) }); };
    // RG-7d: Anexo · Decisiones del calificador: garantías que no se exigen (Ya cumple, sustituidas o descartadas) con su motivo, y los textos pendientes de actualizar.
    R.rgAnexo = (s) => { if (resumen) return; const cat = catalogo(d), est = (s.estados || ['Retirada']).map(norm), L0 = ((d.X && d.X.garantias) || []).filter((g) => g && sd(g.caso) === sd(d.c.id) && est.includes(norm(g.estado)) && (!g.riesgo || !d.rid || sd(g.riesgo) === d.rid));
      const rows = L0.map((g) => { const it = cat.find((x) => norm(x.codigo) === norm(g.codigo) || norm(x.id) === norm(g.codigo)) || {}, H = (g.historial || []).slice(-1)[0] || {}; return { celdas: [[{ t: sd(g.codigo).toUpperCase() + ' · ', b: true }, { t: g.titulo || it.titulo || '' }], [{ t: g.decision || H.que || g.estado, b: true }], sinClaves(g.motivo || H.motivo || '') || RAYA, [g.por || H.por || '', (g.fecha || H.fecha) ? (/^\d{4}-/.test(sd(g.fecha || H.fecha)) ? fechaHora(g.fecha || H.fecha) : sd(g.fecha || H.fecha)) : ''].filter(Boolean).join(' · ') || RAYA] }; });
      const T0 = d.resp.__textos || {}, des = Object.keys(T0.estados || {}).filter((k) => /desactualizado/i.test(sd((T0.estados[k] || {}).estado))).map((k) => { const p = k.split('@'), f = d.fd[p[0]] || {}, sc = d.secs.find((x) => x.id === f.sid) || {}; return [sc.label, f.l, p[1] ? ((d.filas(f.sid).find((r) => r._fila === p[1]) || {}).nombre || p[1]) : ''].filter(Boolean).join(' › '); });
      if (!rows.length && !des.length) return; capHecho(s.titulo || TXK('tituloAnexo'), '', 24);
      if (rows.length) tablaG(L, [TXK('colQue'), TXK('colDecision'), TXK('colMotivo'), TXK('colPersonaFecha')], [30, 16, 34, 20], rows, { titulo: tituloT(TXK('tituloNoExigidas')) });
      if (des.length) parrafo(L, TXK('textosDesactualizados', { lista: des.join(' · ') }), { s: 8.2, c: K.warn }); };
    R.rgResultadoRamos = (s) => { const fin = insp && veredicto, rows = d.ramos.map((rm, i) => { const g = G.filter((x) => !x.ramos.length || x.ramos.map(norm).includes(norm(rm))), may = g.reduce((a, x) => (x.plazo != null && x.plazo > a ? x.plazo : a), 0), res = fin ? veredicto : corto(estado);
        const cond = g.length ? TXK(fin ? 'cumplir' : 'garantiasPropuestas') + ' ' + plural(g.length, ...PLK('garantias')) + (may ? '; ' + TXK('mayorPlazoVence', { dias: may }) : '') : fin ? TXK('sinGarantias') : TXK('pendienteCalificacion');
        return { celdas: [[{ t: rm, b: true }], [{ t: '• ', b: true, c: fin ? colorRes(K, veredicto) : K.selloPend }, { t: res, b: true }], cond] }; });
      tablaG(L, [TXK('colRamo'), TXK('colResultado'), TXK('colCondicion')], [26, 28, 46], rows, { titulo: tituloT(s.titulo || TXK('tituloResultadoRamo')) }) /* RG-7d: «Tabla N · …» */; if (s.nota) parrafo(L, s.nota); };
    R.rgGarantiasAps = (s) => { const ex = (s.excluirTipos || []).map(norm), G1 = G.filter((g) => !ex.some((t) => norm(g.tipo).indexOf(t) === 0)) /* RG-7d */; if (!G1.length) return; tablaG(L, [TXK('colCodigo'), TXK('colGarantia'), TXK('colDonde'), TXK('colPlazo')], [15, 52, 20, 11], G1.map((g) => ({ celdas: [g.codigo, [{ t: g.titulo, b: true }].concat(g.solucion ? [{ t: '\n' }, { t: g.solucion, b: false, c: K.muted }] : []), g.aplica, [{ t: g.plazo != null ? TXK('nDias', { n: g.plazo }) : RAYA, b: true }]] })), { der: [false, false, false, true], titulo: tituloT(s.titulo || TXK('tituloGarantiasAps')) }); };
    R.rgTarjetas = (s) => { const TT = (s.tarjetas || []).map((k) => (TJ[k] ? TJ[k](s) : null)).filter(Boolean); if (!TT.length) return; L.y += 2; L.cabe(30); const hT = tarjetas(L, TT, L.y); L.y += hT + 5; };
    R.rgFotos = (s) => { const F = fotosPortada(s); if (!F.length) return; const asp = Number(s.aspecto) || 4 / 3; subTit(L, s.titulo || TXK('tituloFotos'), altoFotos(L, F.slice(0, 3), 3, asp)); galeria(L, F, 3, asp); };
    R.firmas = (s) => { const Lf = []; /* RG-7a: cabeceras y textos del documento */ if (d.visita.inspector || d.inf.enviadoPor) Lf.push({ cab: T('firmaInspecciono'), nombre: d.visita.inspector || d.inf.enviadoPor, rol: T('rolInspector'), extra: d.visita.fin ? T('inspeccionDel', { fecha: fechaHora(d.visita.fin) }) : T('registrado') });
      const at = d.val.rg_gen_entrevistado || d.visita.quienRecibe; if (at) Lf.push({ cab: T('firmaAtendio'), nombre: at, rol: d.val.rg_gen_cargo_entrevistado || T('rolAtendio'), extra: T('registrado') });
      if (d.cal && d.cal.por) Lf.push({ cab: T('firmaCalifico'), nombre: d.cal.por, rol: d.cal.rol || T('rolCalificador'), extra: d.cal.hora ? T('calificadoEl', { fecha: fechaHora(d.cal.hora) }) : T('calificado'), verde: true });
      else if (!resumen && d.inf.completadoPor) Lf.push({ cab: T('firmaCompleto'), nombre: d.inf.completadoPor, rol: (d.inf.decision || {}).rol || T('rolCompleto'), extra: d.inf.completadoEn ? T('completadoEl', { fecha: fechaHora(d.inf.completadoEn) }) : T('registrado') });
      if (!Lf.length) return; subTit(L, s.titulo || T('firmasTitulo'), L.altoFirmas({ L: Lf }, 1)); L.firmas({ L: Lf }); };
    R.texto = (s) => { const t = sd(s.contenido).trim(); if (t) parrafo(L, t); };
    secs.forEach((s) => { L.sec = String(def.secciones.indexOf(s)); /* RG-7a: la posición de la sección (la vista previa la resalta) */ if (s.tipo === 'salto') { L.salto(); return; } const f = R[s.tipo]; if (f) f(s); });
    // Encabezado (páginas 2…n), marca BORRADOR y pie con el código y «Página N de M».
    const dd = L.doc, np = dd.getNumberOfPages(), M = L.M, RR = PAG_W - M, encLogo = (sP.encabezado || {}).logo || izqId, imE = encLogo === izqId ? imIzq : (D.logoPor && D.logoPor(encLogo) && D.logoPor(encLogo).archivo ? await PV.logoData(D.logoPor(encLogo).archivo) : null);
    TXr = es.textos || null; /* RG-7b */ const pieTxt = [def.nombre, def.destino ? lc1(def.destino) : ''].filter(Boolean).join(' · '), genTxt = T('pieGenerado', { fecha: registro && registro.generadoEn ? fechaHora(registro.generadoEn) : fechaDoc }) + (usrDoc ? ' ' + T('piePor', { usuario: usrDoc }) : '');
    for (let k = 1; k <= np; k++) { dd.setPage(k);
      if (k > 1) { dd.setFillColor(K.band); dd.rect(0, 0, PAG_W, 18, 'F'); let xT = M; if (imE && imE.data) { const kk = Math.min(16 / imE.w, 9 / imE.h), w = imE.w * kk, h = imE.h * kk; dd.addImage(imE.data, 'PNG', M, 4.5 + (9 - h) / 2, w, h, undefined, 'FAST'); xT = M + w + 4; }
        const tE = def.nombre + ' · ' + T('caso', { caso: d.c.id }); L.t(tE, xT, 8.4, { s: 10.5, b: true, c: L.cp }); const sE = [aseg, d.val.rg_ubi_canton || d.c.sucursal || '', ins ? T('inspeccion', { fecha: ins }) : ''].filter((x) => !vacio(x)).join(' · '); /* RG-3f: el cantón de la ubicación; si no hay, la sucursal */ L.t(L.lineasTxt(sE, 120, 7.2)[0], xT, 12.8, { s: 7.2, c: K.muted });
        if (!resumen && d.s) { const bb = d.s.banda || {}; pill(L, scoreTxt(d.s) + ' · ' + (bb.etiqueta || ''), RR, 6.3, { s: 7.6, h: 5.4, pad: 7, a: 'right', bg: bb.color || L.ca, fg: '#FFFFFF' }); } }
      if (borrador) { dd.saveGraphicsState(); dd.setGState(new dd.GState({ opacity: 0.075 })); L.t(T('marcaBorrador'), 30, 250, { s: 118, b: true, c: K.selloPend, ang: 40 }); dd.restoreGraphicsState(); }
      dd.setDrawColor(K.line); dd.setLineWidth(0.25); dd.line(M, 286.6, RR, 286.6); const izq = ' · ' + pieTxt + (k === 1 ? ' · ' + (d.form ? d.form + (d.inf.plantillaVersion ? ' v' + d.inf.plantillaVersion : '') + ' · ' : '') + genTxt : ''), mx = L.CW - 26 - L.w(cod, 6, true); let iz = izq; while (iz.length > 4 && L.w(iz, 6) > mx) iz = iz.slice(0, -1); if (iz !== izq) iz = iz.replace(/\s+$/, '') + '…';
      L.t(cod, M, 290.2, { s: 6, b: true, c: K.ink }); L.t(iz, M + L.w(cod, 6, true), 290.2, { s: 6, c: K.ink }); L.t(T('pagina', { n: k, m: np }), RR, 290.2, { s: 6, c: K.ink, a: 'right' }); }
    L.reg(cod + izqPie(pieTxt)); if (borrador) L.reg(T('marcaBorrador'), true);
    const archivo = sd(def.archivo || (resumen ? 'Resumen-APS' : 'Informe-tecnico')) + '-' + d.c.id + '-' + rSuf + '.pdf';
    altos.push(Math.round(L.y * 10) / 10); return { ok: true, registro, doc: dd, archivo, paginas: np, codigo: cod, estado, borrador, sinPosicion: L.sinPos || 0, textos: L.log, garantias: G, id: did, version: ver, nombre: def.nombre, altos /* RG-7d */ };
  }
  const izqPie = (t) => ' · ' + t;

  // ---------- Visor: panel lateral con las páginas (pdf.js) y la descarga ----------
  const h = function () { return W.React.createElement.apply(null, arguments); };
  const NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', PDFJSW = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const VISTO = {}; let Visor = null;
  const crear = () => Visor || (Visor = class extends W.React.Component {
    constructor(p) { super(p); const d0 = p.datos || {}; this.state = { abierto: false, tab: d0.doc === 'resumen' ? 'resumen' : 'informe', st: {}, msg: '' }; this.R = {}; this.cont = W.React.createRef(); this.cerrarBtn = W.React.createRef(); }
    componentDidMount() { this._vivo = true; this.revisar(); this._k = (e) => { if (e.key === 'Escape' && this.state.abierto) this.cerrar(); }; W.addEventListener('keydown', this._k); }
    componentWillUnmount() { this._vivo = false; W.removeEventListener('keydown', this._k); }
    componentDidUpdate() { this.revisar(); }
    revisar() { const d0 = this.props.datos || {}, id = sd(d0.caso), v = VISTO[id] || (VISTO[id] = { abrir: 0, descargar: 0 });
      if ((d0.abrir || 0) > v.abrir) { v.abrir = d0.abrir || 0; this.abrir(d0.doc === 'resumen' ? 'resumen' : this.state.tab); }
      if ((d0.descargar || 0) > v.descargar) { v.descargar = d0.descargar || 0; this.descargar('informe'); } }
    abrir(tab) { this.setState({ abierto: true, tab }, () => { this.preparar(tab); setTimeout(() => { try { this.cerrarBtn.current && this.cerrarBtn.current.focus(); } catch (e) { /* nada */ } }, 60); }); }
    cerrar() { this.setState({ abierto: false }); }
    ctx() { const d0 = this.props.datos || {}; return typeof d0.ctx === 'function' ? d0.ctx() : d0.ctx; }
    async generar(tab) { if (this.R[tab] && this.R[tab].p) return this.R[tab].p; const p = (async () => { const R = await documentoVector(tab, this.ctx()); return R; })(); this.R[tab] = { p }; try { const R = await p; this.R[tab].R = R; if (!R || R.ok === false) delete this.R[tab]; return R; } catch (e) { delete this.R[tab]; throw e; } }
    async preparar(tab) { const st = (k) => this._vivo && this.setState((s) => ({ st: Object.assign({}, s.st, { [tab]: k }) }));
      if (this.R[tab] && this.R[tab].pag) { this.dibujar(tab); return; } st({ e: 'gen' });
      let R = null; try { R = await this.generar(tab); } catch (e) { R = { ok: false, mensaje: 'No se pudo generar el PDF. Inténtalo de nuevo.' }; } if (!this._vivo) return;
      if (!R || R.ok === false) { st({ e: 'err', msg: (R && R.mensaje) || 'No se pudo generar el PDF. Inténtalo de nuevo.' }); return; }
      try { const P = W.SiriusPdf; if (P && P.cargar) await P.cargar(PDFJS); const lib = W.pdfjsLib || W['pdfjs-dist/build/pdf']; if (!lib || !lib.getDocument) throw new Error('pdfjs'); lib.GlobalWorkerOptions.workerSrc = PDFJSW;
        const pdf = await lib.getDocument({ data: new Uint8Array(R.doc.output('arraybuffer')) }).promise; this.R[tab].pag = pdf; st({ e: 'ok', n: pdf.numPages, R: { paginas: R.paginas, codigo: R.codigo, archivo: R.archivo, borrador: R.borrador } }); setTimeout(() => this.dibujar(tab), 30); }
      catch (e) { st({ e: 'sinvisor', n: R.paginas, R: { paginas: R.paginas, codigo: R.codigo, archivo: R.archivo, borrador: R.borrador }, msg: 'No se pudo cargar el visor de PDF. Descarga el PDF: es el mismo documento (' + plural(R.paginas, 'página', 'páginas') + ').' }); } }
    async dibujar(tab) { const pdf = this.R[tab] && this.R[tab].pag, box = this.cont.current; if (!pdf || !box || this.state.tab !== tab) return; const cvs = box.querySelectorAll('canvas[data-rgpdf-pag]');
      for (let i = 0; i < cvs.length; i++) { const cv = cvs[i]; if (cv.getAttribute('data-hecho') === tab) continue; const pg = await pdf.getPage(i + 1), vp0 = pg.getViewport({ scale: 1 }), k = Math.min(2.2, Math.max(1.2, (box.clientWidth * (W.devicePixelRatio || 1)) / vp0.width)), vp = pg.getViewport({ scale: k });
        cv.width = Math.round(vp.width); cv.height = Math.round(vp.height); await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise; cv.setAttribute('data-hecho', tab); } }
    async descargar(tab) { this.setState({ msg: 'Generando PDF…' }); try { const R = this.R[tab] && this.R[tab].R ? this.R[tab].R : await this.generar(tab); if (!R || R.ok === false) { this.setState({ msg: (R && R.mensaje) || 'No se pudo generar el PDF.' }); return; }
        V().guardar(R.doc, R.archivo); const D = DPm(); if (D.registrarGenerado) D.registrarGenerado(R.id, 1, R.version); this.setState({ msg: 'Descargado: ' + R.archivo + ' · ' + plural(R.paginas, 'página', 'páginas') }); } catch (e) { this.setState({ msg: 'No se pudo generar el PDF.' }); } }
    // Tarjeta «Informe en PDF» (fuera de los tres pasos): los dos documentos, Ver PDF y Descargar PDF.
    tarjeta() { const B = NS().Button, m = this.state.msg && !this.state.abierto ? this.state.msg : '', bt = (t, on, v, extra) => (B ? h(B, Object.assign({ variant: v, size: 'md', onClick: on }, extra || {}), t) : h('button', Object.assign({ type: 'button', onClick: on }, extra || {}), t));
      return h('section', { 'aria-labelledby': 'rgpdf-card-t', 'data-rgpdf-card': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 16, marginBottom: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface-subtle, #F6F8FB)' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 260px' } }, h('h3', { id: 'rgpdf-card-t', style: { margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' } }, 'Informe en PDF'),
          h('span', { style: { fontSize: 13, lineHeight: 1.45, color: 'var(--text-muted)' } }, 'Informe técnico (uso interno) y Resumen para el APS de Ramos Técnicos y Generales. Se abren en un panel lateral.'), m ? h('span', { role: 'status', 'data-rgpdf-msg': '', style: { fontSize: 13, color: 'var(--text-body)' } }, m) : null),
        h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } }, bt('Ver PDF', () => this.abrir(this.state.tab), 'secondary', { 'data-rgpdf-ver': '' }), bt('Descargar PDF', () => this.descargar('informe'), 'secondary', { 'data-rgpdf-dl': '' }))); }
    render() { const T = (this.props.datos || {}).tarjeta ? this.tarjeta() : null; if (!this.state.abierto) return T || h('span', { 'data-rgpdf': 'cerrado', style: { display: 'none' } }); return h(W.React.Fragment, null, T, this.panel()); }
    panel() { const B = NS().Button, tab = this.state.tab, st = this.state.st[tab] || { e: 'gen' }, TABS = [['informe', 'Informe técnico'], ['resumen', 'Resumen para el APS']];
      const btn = (lbl, on, o) => (B ? h(B, Object.assign({ variant: (o && o.variant) || 'secondary', size: 'sm', onClick: on }, o && o.extra), lbl) : h('button', Object.assign({ type: 'button', onClick: on }, o && o.extra), lbl));
      const tabBtn = ([k, t]) => h('button', { key: k, type: 'button', role: 'tab', id: 'rgpdf-tab-' + k, 'aria-selected': tab === k ? 'true' : 'false', 'aria-controls': 'rgpdf-panel', 'data-rgpdf-tab': k, onClick: () => { if (tab !== k) { this.setState({ tab: k, msg: '' }, () => this.preparar(k)); } },
        onFocus: (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; }, onBlur: (e) => { e.currentTarget.style.outline = 'none'; },
        style: { padding: '8px 14px', border: 'none', borderBottom: tab === k ? '3px solid var(--color-brand, #0B5CAD)' : '3px solid transparent', background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: tab === k ? 700 : 500, color: tab === k ? 'var(--text-strong)' : 'var(--text-muted)' } }, t);
      const info = st.e === 'ok' || st.e === 'sinvisor' ? [plural(st.R.paginas, 'página', 'páginas'), 'código ' + st.R.codigo].concat(st.R.borrador ? ['BORRADOR mientras el caso no esté determinado'] : []).join(' · ') : st.e === 'err' ? '' : 'Generando el PDF…';
      const cuerpo = st.e === 'err' ? h('p', { role: 'alert', style: { margin: 16, padding: 12, borderRadius: 8, background: 'var(--red-50, #FDECEA)', color: 'var(--color-danger, #B42318)', fontSize: 14 } }, st.msg)
        : st.e === 'sinvisor' ? h('p', { role: 'status', style: { margin: 16, fontSize: 14, color: 'var(--text-body)' } }, st.msg)
        : st.e === 'ok' ? Array.from({ length: st.n }, (_, i) => h('canvas', { key: tab + i, 'data-rgpdf-pag': String(i + 1), role: 'img', 'aria-label': 'Página ' + (i + 1) + ' de ' + st.n, style: { display: 'block', width: '100%', maxWidth: 820, margin: '0 auto 16px', background: '#FFFFFF', boxShadow: '0 1px 4px rgba(11,46,89,.18)' } }))
        : h('p', { role: 'status', style: { margin: 16, fontSize: 14, color: 'var(--text-muted)' } }, 'Generando el PDF…');
      return h('div', { 'data-rgpdf': tab, style: { position: 'fixed', inset: 0, zIndex: 1300, display: 'flex', justifyContent: 'flex-end' } },
        h('div', { 'aria-hidden': 'true', onClick: () => this.cerrar(), style: { position: 'absolute', inset: 0, background: 'rgba(11,46,89,.38)' } }),
        h('section', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'rgpdf-t', style: { position: 'relative', width: 'min(920px, 100vw)', height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-default, #FFFFFF)', boxShadow: '-4px 0 24px rgba(11,46,89,.22)' } },
          h('header', { style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 20px 0', borderBottom: '1px solid var(--border-subtle, #D9E0E8)' } },
            h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' } },
              h('h2', { id: 'rgpdf-t', style: { margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--text-strong)' } }, 'Vista previa del PDF · Caso ' + sd((this.props.datos || {}).caso)),
              h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } }, btn('Descargar PDF', () => this.descargar(tab), { variant: 'primary', extra: { 'data-rgpdf-descargar': tab, unavailableReason: st.e === 'gen' ? 'Espera a que termine de generarse el PDF' : st.e === 'err' ? st.msg : undefined } }),
                h('button', { ref: this.cerrarBtn, type: 'button', 'aria-label': 'Cerrar la vista previa', 'data-rgpdf-cerrar': '', onClick: () => this.cerrar(), onFocus: (e) => { e.currentTarget.style.outline = '2px solid var(--color-brand)'; e.currentTarget.style.outlineOffset = '2px'; }, onBlur: (e) => { e.currentTarget.style.outline = 'none'; },
                  style: { width: 36, height: 36, borderRadius: 8, border: '1px solid var(--border-default, #C5CFDB)', background: '#FFFFFF', cursor: 'pointer', fontSize: 18, lineHeight: 1, color: 'var(--text-strong)' } }, '×'))),
            h('div', { role: 'tablist', 'aria-label': 'Documento', style: { display: 'flex', gap: 4 } }, TABS.map(tabBtn))),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', padding: '8px 20px', fontSize: 13, color: 'var(--text-muted)' } }, h('span', { 'data-rgpdf-info': '' }, info), this.state.msg ? h('span', { role: 'status', 'data-rgpdf-msg': '' }, this.state.msg) : null),
          h('div', { id: 'rgpdf-panel', role: 'tabpanel', 'aria-labelledby': 'rgpdf-tab-' + tab, ref: this.cont, tabIndex: 0, style: { flex: '1 1 auto', overflowY: 'auto', padding: 16, background: 'var(--neutral-100, #EEF2F6)' } }, cuerpo))); }
  });
  W.SiriusPdfRGVisor = function (p) { return p && p.datos && p.datos.caso ? h(crear(), { datos: p.datos }) : null; };
  W.SiriusDocumentosPdfRG = { version: '1.6', txt, DOCS, refBien, aplica, docPara /* RG-7c */, preparar, garantias, aplicaA, ptsFila, documentoVector };
})();
