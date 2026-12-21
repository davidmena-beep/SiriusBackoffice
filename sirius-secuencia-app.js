// SIRIUS · «Quién lo llena» y «Secuencia de la app» de una versión del formulario (v1.0 · etapa RG-8a · SQL 227 · 18/12/2026; v3.0 · etapa RG-8c · 21/12/2026: cada aviso de
//   revisar() trae su arreglo con un clic (problemas(), arreglos(), arreglar(); con «Deshacer»), «⋯ › Restablecer la secuencia recomendada» (formulario.pasosAppRecomendados
//   o la de la versión vigente; muestra la diferencia antes de aplicarla) y los conteos del resumen, el stepper y el detalle llevan a Campos filtrado (onVerCampos);
//   v2.0 · etapa RG-8b · 20/12/2026: la pestaña
//   pasa a tres zonas —stepper de pasos con «Secciones sin paso» y «Agregar paso», detalle del paso con sus secciones desplegables («Quién lo llena» de cada campo,
//   «Mover a…», asa y Alt + ↑/↓ para el orden) y la vista previa sincronizada, plegada en «Vista previa» por debajo de 1.280 px— con el resumen y el buscador arriba;
//   los datos, revisar() y cambios() no cambian).
// · Quién lo llena (SiriusQuienLlena): sale de «En campo» de Presencial (campo.P) y del origen del campo:
//     clave → «Inspector · obligatorio» · opcional → «Inspector · opcional» · criterio → «Criterio del inspector» ·
//     sin valor → «Back-office (redacción con IA)» si el origen es IA, «Automático (solicitud | cálculo | fuente externa | mapa)» si se llena solo,
//     y «Back-office» si lo completa quien completa el informe. Los del mapa son los de versión.predio (camposPunto y áreas) o, sin ella, los de la configuración general.
// · Secuencia de la app (SiriusSecuenciaApp): versión.pasosApp = [{ n, id, nombre, tipo: secciones | mapa | linderos | cierre }] y sección.paso = n.
//   La base la entrega a la app con inspector_plantilla (SQL 227); la app V8.7 arma con ella la barra de pasos y el índice.
//   revisar(): lo que no deja publicar (un solo paso «mapa» y uno «linderos», el último «cierre», cada sección en un paso que exista y ningún paso «secciones» vacío).
//   cambios(): lo que entra en «Comparar versiones» y en el resumen de la publicación.
// · Componentes: SiriusQuienLlenaSelector (lista), SiriusSecuenciaAppTab (la pestaña, con la vista previa de la app a la derecha).
// Nada de esto tiene pasos, secciones ni campos escritos aquí: todo sale de la versión del formulario.
(function () {
  'use strict';
  const W = window; if (W.SiriusSecuenciaApp && W.SiriusSecuenciaApp.__v >= 3) return;
  const R = () => W.React, h = function () { return R().createElement.apply(null, arguments); }, NS = () => W.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const clave = (x) => (x && (x.key || x.k)) || '', tipo = (x) => (x && (x.type || x.t)) || '', pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // ---------- Quién lo llena ----------
  const CATS = [{ k: 'clave', l: 'Inspector · obligatorio' }, { k: 'opcional', l: 'Inspector · opcional' }, { k: 'criterio', l: 'Criterio del inspector' }, { k: 'bo', l: 'Back-office' }, { k: 'auto', l: 'Automático' }];
  const catL = (k) => String(k || '').split(',').filter(Boolean).map((x) => (CATS.find((c) => c.k === x) || {}).l || '').filter(Boolean).join(' o '); /* RG-8c: 'bo,auto' = «Back-office o Automático» */
  const rawP = (x) => (x && x.campo && typeof x.campo === 'object' ? x.campo.P || null : null);
  // Campos que llena el mapa: los de la versión (versión.predio) o, si no los trae, los de la configuración general.
  function mapaCampos(v) { const g = (W.SIRIUS_PREDIO_REGLAS || ((W.SIRIUS_CONEXION || {}).configuracion || {}).SIRIUS_PREDIO_REGLAS || {}).app || {}, p = (v && v.predio && typeof v.predio === 'object') ? v.predio : {};
    const cp = p.camposPunto || g.camposPunto || {}, ar = p.areas || g.areas || {}, out = [];
    Object.keys(cp).forEach((k) => { if (cp[k]) out.push(String(cp[k])); });
    if (ar.terreno && ar.terreno.campo) out.push(String(ar.terreno.campo)); if (ar.estructuras && ar.estructuras.area) out.push(String(ar.estructuras.area));
    return out; }
  const esMapa = (x, v) => mapaCampos(v).indexOf(clave(x)) >= 0;
  // Lo que no pide la app: su origen dice quién lo llena.
  function sinApp(x, v) { const o = String((x && x.origen) || ''), t = tipo(x);
    if (esMapa(x, v)) return { k: 'auto', l: 'Automático (mapa)' };
    if (o === 'IA' || (x && x.ia === true && o !== 'Inspector')) return { k: 'bo', l: 'Back-office (redacción con IA)' };
    if (o === 'Solicitud') return { k: 'auto', l: 'Automático (solicitud)' };
    if (o === 'Contexto externo') return { k: 'auto', l: 'Automático (fuente externa)' };
    if (t === 'Cálculo' || t === 'Espejo' || o === 'Sistema') return { k: 'auto', l: 'Automático (cálculo)' };
    return { k: 'bo', l: 'Back-office' }; }
  function quien(x, v) { const P = rawP(x), m = esMapa(x, v);
    if (P === 'clave' || P === 'opcional' || P === 'criterio') return { k: P, l: catL(P), sub: m ? 'Se llena en el mapa del predio' : '', valor: P };
    const s = sinApp(x, v); return { k: s.k, l: s.l, sub: '', valor: '' }; }
  // Lo que admite cada tipo (Presencial). Un cálculo o un espejo se llena solo; una foto solo es obligatoria o no; una grilla de averías la registra el Back-office.
  function opciones(x, v) { const t = tipo(x), s = sinApp(x, v), ops = [];
    if (t === 'Cálculo' || t === 'Espejo') return [{ v: '', l: s.l }];
    if (t === 'Grilla' && /averia/i.test(clave(x))) return [{ v: '', l: s.l }];
    ops.push({ v: 'clave', l: catL('clave') }); if (t !== 'Foto') ops.push({ v: 'opcional', l: catL('opcional') });
    if (t !== 'Foto' && t !== 'Grilla') ops.push({ v: 'criterio', l: catL('criterio') });
    ops.push({ v: '', l: s.l }); return ops; }
  const fijo = (x, v) => opciones(x, v).length === 1;
  const porQueFijo = (x, v) => (fijo(x, v) ? (tipo(x) === 'Grilla' ? 'Las averías las registra quien completa el informe.' : 'Se calcula solo: no lo llena nadie.') : '');
  // campo con el nuevo valor de Presencial; Virtual guiada y Autoinspección no cambian.
  function poner(x, val) { const c = x && x.campo && typeof x.campo === 'object' ? x.campo : {}; return { P: val || null, V: c.V == null ? null : c.V, A: c.A == null ? null : c.A }; }
  function cuenta(campos, v) { const o = { total: 0 }; CATS.forEach((c) => { o[c.k] = 0; }); (campos || []).forEach((x) => { o.total++; o[quien(x, v).k]++; }); return o; }
  const cumple = (x, v, filtro) => !filtro || String(filtro).split(',').indexOf(quien(x, v).k) >= 0; /* RG-8c: también una lista ('bo,auto') */

  // ---------- Secuencia de la app ----------
  const TIPOS = [{ v: 'secciones', l: 'Secciones' }, { v: 'mapa', l: 'Mapa' }, { v: 'linderos', l: 'Linderos' }, { v: 'cierre', l: 'Cierre' }];
  const tipoL = (t) => (TIPOS.find((x) => x.v === t) || { l: t || 'Sin tipo' }).l;
  const tiene = (v) => !!(v && Array.isArray(v.pasosApp));
  const pasos = (v) => (tiene(v) ? v.pasosApp : []);
  const pasoDe = (v, s) => pasos(v).find((p) => Number(p.n) === Number(s && s.paso)) || null;
  const nomPaso = (p) => (p ? p.n + ' · ' + (p.nombre || 'Sin nombre') : 'Sin paso');
  // Secciones de cada paso, en el orden de la versión; al final, las que no tienen un paso que exista.
  function grupos(v) { const P = pasos(v), G = P.map((p) => ({ p, secs: [] })), sin = [];
    ((v && v.secs) || []).forEach((s) => { const g = G.find((x) => Number(x.p.n) === Number(s.paso)); if (g) g.secs.push(s); else sin.push(s); });
    return { G, sin }; }
  const camposDe = (secs) => [].concat.apply([], (secs || []).map((s) => s.fields || []));
  const fotosDe = (secs) => (secs || []).reduce((t, s) => t + (s.evidencias || []).filter(Boolean).length, 0); /* las fotos que pide cada sección */
  function conteo(v, secs) { const c = cuenta(camposDe(secs), v); return { clave: c.clave, opcional: c.opcional, criterio: c.criterio, fotos: fotosDe(secs) }; }
  // Lo que no deja publicar, con su clase (k) para ofrecer el arreglo (RG-8c); revisar() da solo los textos, como antes.
  function problemas(f, v) { if (!tiene(v)) return []; const P = pasos(v), out = [], pre = 'Secuencia de la app: ', add = (k, t, d) => out.push(Object.assign({ k, texto: pre + t }, d || {}));
    if (!P.length) { add('sinPasos', 'no tiene pasos.'); return out; }
    ['mapa', 'linderos'].forEach((t) => { const L = P.filter((p) => p.tipo === t); if (!L.length) add('falta', 'falta el paso de tipo ' + t + '.', { tipo: t }); else if (L.length > 1) add('varios', 'hay ' + L.length + ' pasos de tipo ' + t + '; debe haber uno.', { tipo: t, ns: L.map((p) => Number(p.n)) }); });
    const u = P[P.length - 1]; if (u.tipo !== 'cierre') add('cierre', 'el último paso debe ser de tipo cierre (hoy es «' + nomPaso(u) + '», de tipo ' + tipoL(u.tipo).toLowerCase() + ').', { n: Number(u.n) });
    const g = grupos(v); g.sin.forEach((s) => add('sinPaso', 'la sección «' + (s.label || s.id) + '» no tiene un paso que exista' + (s.paso != null ? ' (paso ' + s.paso + ')' : '') + '.', { sec: s.id }));
    g.G.forEach((x) => { if (x.p.tipo === 'secciones' && !x.secs.length) add('vacio', 'el paso «' + nomPaso(x.p) + '» no tiene secciones.', { n: Number(x.p.n) }); });
    P.forEach((p) => { if (!String(p.nombre || '').trim()) add('sinNombre', 'el paso ' + p.n + ' no tiene nombre.', { n: Number(p.n) }); });
    return out; }
  const revisar = (f, v) => problemas(f, v).map((p) => p.texto);
  // Cambios entre dos versiones (Comparar versiones y resumen de la publicación).
  function cambios(a, b) { const out = [], K = 'Secuencia de la app', W0 = 'Secuencia de la app';
    if (!tiene(a) && !tiene(b)) return out;
    if (!tiene(a) && tiene(b)) { const g = grupos(b); out.push({ kind: K, name: pl(pasos(b).length, 'paso', 'pasos'), where: W0, detail: g.G.map((x) => nomPaso(x.p) + ' (' + tipoL(x.p.tipo).toLowerCase() + (x.secs.length ? ': ' + x.secs.map((s) => s.label).join(', ') : '') + ')').join(' · ') }); return out; }
    if (tiene(a) && !tiene(b)) { out.push({ kind: K, name: 'Sin secuencia', where: W0, detail: 'Se quitaron los ' + pasos(a).length + ' pasos de la app' }); return out; }
    const PA = pasos(a), PB = pasos(b), id = (p) => p.id || ('n' + p.n);
    PB.forEach((p) => { const o = PA.find((q) => id(q) === id(p)); if (!o) { out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: 'Agregado · tipo ' + tipoL(p.tipo).toLowerCase() }); return; }
      const ch = []; if (Number(o.n) !== Number(p.n)) ch.push('orden ' + o.n + ' → ' + p.n); if ((o.nombre || '') !== (p.nombre || '')) ch.push('nombre «' + o.nombre + '» → «' + p.nombre + '»'); if (o.tipo !== p.tipo) ch.push('tipo ' + tipoL(o.tipo).toLowerCase() + ' → ' + tipoL(p.tipo).toLowerCase());
      if (ch.length) out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: ch.join(' · ') }); });
    PA.forEach((p) => { if (!PB.some((q) => id(q) === id(p))) out.push({ kind: K, name: 'Paso ' + nomPaso(p), where: W0, detail: 'Quitado' }); });
    const SA = {}; (a.secs || []).forEach((s) => { SA[s.id] = s; });
    (b.secs || []).forEach((s) => { const o = SA[s.id]; if (!o) return; const pa = pasoDe(a, o), pb = pasoDe(b, s); const ka = pa ? id(pa) : '', kb = pb ? id(pb) : '';
      if (ka !== kb) out.push({ kind: 'Sección', name: s.label, where: W0, detail: 'Paso de la app: ' + nomPaso(pa) + ' → ' + nomPaso(pb) }); });
    return out; }
  // Renumera los pasos (1…n) y cambia el paso de las secciones según el mapa viejo → nuevo; las secciones de un paso quitado quedan sin paso.
  function renumerar(vv, nuevos) { const mapa = {}; nuevos.forEach((p, i) => { mapa[p.n] = i + 1; }); (vv.secs || []).forEach((s) => { s.paso = s.paso != null && mapa[s.paso] != null ? mapa[s.paso] : null; });
    vv.pasosApp = nuevos.map((p, i) => Object.assign({}, p, { n: i + 1 })); }

  // ---------- RG-8c: secuencia recomendada, arreglos con un clic y deshacer ----------
  const cl = (x) => JSON.parse(JSON.stringify(x));
  // La recomendada: formulario.pasosAppRecomendados ([{ n, id, nombre, tipo, secciones: [id de sección] }]) o, si no la trae, la de la versión vigente del formulario.
  function recomendada(f, v) { const R0 = f && Array.isArray(f.pasosAppRecomendados) && f.pasosAppRecomendados.length ? f.pasosAppRecomendados : null, mapa = {};
    if (R0) { R0.forEach((p) => (p.secciones || []).forEach((id) => { mapa[id] = Number(p.n); })); return { origen: 'la secuencia recomendada del formulario', pasos: R0.map((p) => ({ n: Number(p.n), id: p.id, nombre: p.nombre, tipo: p.tipo })), secPaso: mapa }; }
    const vig = f && (f.versions || []).find((x) => x && x !== v && x.estado === 'Vigente' && tiene(x) && x.pasosApp.length); if (!vig) return null;
    (vig.secs || []).forEach((s) => { if (s.paso != null) mapa[s.id] = Number(s.paso); }); return { origen: 'la versión ' + vig.n + ' vigente', pasos: vig.pasosApp.map((p) => ({ n: Number(p.n), id: p.id, nombre: p.nombre, tipo: p.tipo })), secPaso: mapa }; }
  // La versión como quedaría con la recomendada (para mostrar la diferencia con cambios()).
  function comoRecomendada(v, ref) { const m = {}; ref.pasos.forEach((p, i) => { m[p.n] = i + 1; });
    return { pasosApp: ref.pasos.map((p, i) => Object.assign({}, p, { n: i + 1 })), secs: (v.secs || []).map((s) => Object.assign({}, s, { paso: ref.secPaso[s.id] != null && m[ref.secPaso[s.id]] != null ? m[ref.secPaso[s.id]] : null })) }; }
  function diferencia(v, ref) { const b = comoRecomendada(v, ref); return { lineas: cambios(v, b), sinPaso: b.secs.filter((s) => s.paso == null).map((s) => s.label || s.id) }; }
  const foto = (v) => { const o = {}; (v.secs || []).forEach((s) => { o[s.id] = s.paso == null ? null : s.paso; }); return { pasosApp: cl(v.pasosApp || []), pasos: o }; };
  const restaurar = (vv, fo) => { vv.pasosApp = cl(fo.pasosApp); (vv.secs || []).forEach((s) => { if (Object.prototype.hasOwnProperty.call(fo.pasos, s.id)) s.paso = fo.pasos[s.id]; }); };
  const idLibre = (P, base) => { let id = String(base || 'paso'), i = 2; while (P.some((p) => p.id === id)) id = base + '-' + i++; return id; };
  // Dónde va un paso que falta: después del paso que lo precede en la recomendada (si está), o antes del siguiente; si no, antes del cierre.
  function lugar(P, ref, tipo) { const cierre = P.length && P[P.length - 1].tipo === 'cierre' ? P.length - 1 : P.length; if (!ref) return cierre;
    const k = ref.pasos.findIndex((p) => p.tipo === tipo); if (k < 0) return cierre; const igual = (a, b) => (a.id && b.id && a.id === b.id) || (a.tipo !== 'secciones' && a.tipo === b.tipo);
    for (let j = k - 1; j >= 0; j--) { const i = P.findIndex((p) => igual(p, ref.pasos[j])); if (i >= 0) return Math.min(i + 1, cierre); }
    for (let j = k + 1; j < ref.pasos.length; j++) { const i = P.findIndex((p) => igual(p, ref.pasos[j])); if (i >= 0) return Math.min(i, cierre); }
    return cierre; }
  // Arreglos de un problema: [{ id, t, menu?: [{ v, l }], foco? }]. Solo los que se pueden aplicar.
  function arreglos(f, v, pr) { const P = pasos(v), ref = recomendada(f, v), secP = P.filter((p) => p.tipo === 'secciones');
    if (pr.k === 'cierre') return [{ id: 'convertir', t: 'Convertir el paso ' + pr.n + ' en Cierre' }, { id: 'agregarCierre', t: 'Agregar un paso Cierre al final' }];
    if (pr.k === 'sinPaso') return secP.length ? [{ id: 'llevar', t: 'Llevar las secciones sin paso a…', menu: secP.map((p) => ({ v: String(p.n), l: nomPaso(p) })) }] : [];
    if (pr.k === 'falta') return [{ id: 'agregarTipo', t: 'Agregar el paso ' + tipoL(pr.tipo) }];
    if (pr.k === 'varios') return [{ id: 'dejarUno', t: 'Dejar uno', menu: pr.ns.map((n) => ({ v: String(n), l: 'Conservar ' + nomPaso(P.find((p) => Number(p.n) === n)) })) }];
    if (pr.k === 'vacio') return [{ id: 'quitar', t: 'Quitar el paso' }];
    if (pr.k === 'sinNombre') return [{ id: 'nombre', t: 'Escribir el nombre', foco: pr.n }];
    if (pr.k === 'sinPasos') return ref ? [{ id: 'restablecer', t: 'Restablecer la secuencia recomendada' }] : [];
    return []; }
  // El cambio de un arreglo: { fn(vv), what } (what entra en el registro de la versión).
  function arreglar(f, v, pr, id, op) { const P = pasos(v), ref = recomendada(f, v), pre = 'Secuencia de la app: ', paso = (n) => P.find((p) => Number(p.n) === Number(n)), refDe = (t) => (ref ? ref.pasos.find((p) => p.tipo === t) : null);
    if (id === 'convertir') { const q = paso(pr.n); if (!q) return null; return { what: pre + 'el paso ' + nomPaso(q) + ' pasa a tipo cierre (antes ' + tipoL(q.tipo).toLowerCase() + ')', fn: (vv) => { vv.pasosApp = vv.pasosApp.map((x) => (Number(x.n) === Number(pr.n) ? Object.assign({}, x, { tipo: 'cierre' }) : x)); } }; }
    if (id === 'agregarCierre') { const r = refDe('cierre'), nu = { n: P.length + 1, id: idLibre(P, (r && r.id) || 'cierre'), nombre: (r && r.nombre) || tipoL('cierre'), tipo: 'cierre' };
      const vuelven = r ? grupos(v).sin.filter((s) => ref.secPaso[s.id] === Number(r.n)).map((s) => s.id) : [];
      return { what: pre + 'agregó el paso ' + nomPaso(nu) + ' al final' + (vuelven.length ? ' con ' + pl(vuelven.length, 'sección', 'secciones') + ' de la recomendada' : ''), fn: (vv) => { vv.pasosApp = (vv.pasosApp || []).concat([nu]); (vv.secs || []).forEach((s) => { if (vuelven.indexOf(s.id) >= 0) s.paso = nu.n; }); } }; }
    if (id === 'llevar') { const q = paso(op); if (!q) return null; const g = grupos(v), ids = g.sin.map((s) => s.id); if (!ids.length) return null;
      return { what: pre + 'llevó ' + pl(ids.length, 'sección sin paso', 'secciones sin paso') + ' al paso ' + nomPaso(q) + ' (' + g.sin.map((s) => s.label).join(', ') + ')', fn: (vv) => { (vv.secs || []).forEach((s) => { if (ids.indexOf(s.id) >= 0) s.paso = Number(q.n); }); } }; }
    if (id === 'agregarTipo') { const t = pr.tipo, r = refDe(t), i = lugar(P, ref, t), nu = { n: 0, id: idLibre(P, (r && r.id) || t), nombre: (r && r.nombre) || tipoL(t), tipo: t }, L = P.slice(0, i).concat([nu], P.slice(i));
      const vuelven = r ? grupos(v).sin.filter((s) => ref.secPaso[s.id] === Number(r.n)).map((s) => s.id) : [];
      return { what: pre + 'agregó el paso «' + nu.nombre + '» (' + (i + 1) + ', de tipo ' + tipoL(t).toLowerCase() + ')' + (vuelven.length ? ' con ' + pl(vuelven.length, 'sección', 'secciones') + ' de la recomendada' : ''), fn: (vv) => { renumerar(vv, L); (vv.secs || []).forEach((s) => { if (vuelven.indexOf(s.id) >= 0) s.paso = i + 1; }); } }; }
    if (id === 'dejarUno') { const keep = paso(op); if (!keep) return null; const otros = pr.ns.filter((n) => n !== Number(op));
      return { what: pre + 'dejó un solo paso de tipo ' + tipoL(pr.tipo).toLowerCase() + ' (' + nomPaso(keep) + '); quitó ' + otros.map((n) => nomPaso(paso(n))).join(', ') + ' y sus secciones pasaron al que queda',
        fn: (vv) => { (vv.secs || []).forEach((s) => { if (otros.indexOf(Number(s.paso)) >= 0) s.paso = Number(keep.n); }); renumerar(vv, P.filter((p) => otros.indexOf(Number(p.n)) < 0)); } }; }
    if (id === 'quitar') { const q = paso(pr.n); if (!q) return null; return { what: pre + 'quitó el paso ' + nomPaso(q) + ' (sin secciones)', fn: (vv) => renumerar(vv, P.filter((p) => Number(p.n) !== Number(pr.n))) }; }
    if (id === 'restablecer') { if (!ref) return null; const b = comoRecomendada(v, ref), d = cambios(v, b);
      return { what: pre + 'restableció la secuencia recomendada (' + ref.origen + ')' + (d.length ? ': ' + pl(d.length, 'cambio', 'cambios') : ''), fn: (vv) => { vv.pasosApp = cl(b.pasosApp); const m = {}; b.secs.forEach((s) => { m[s.id] = s.paso; }); (vv.secs || []).forEach((s) => { s.paso = Object.prototype.hasOwnProperty.call(m, s.id) ? m[s.id] : null; }); } }; }
    return null; }

  // ---------- Componentes ----------
  const selSt = (dis) => ({ width: '100%', minWidth: 0, height: 34, padding: '0 6px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: dis ? 'var(--surface-subtle)' : '#FFFFFF',
    fontFamily: 'var(--font-brand)', fontSize: 13, color: dis ? 'var(--text-muted)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer' });
  // Lista «Quién lo llena» de un campo. Props: campo, version, ro, roWhy, onCambio(clave, valor | ''), id, conAyuda.
  function Selector(p) { const x = p.campo || {}, v = p.version, ops = opciones(x, v), q = quien(x, v), fx = fijo(x, v), dis = !!p.ro || fx, why = p.ro ? (p.roWhy || 'Solo lectura') : fx ? porQueFijo(x, v) : undefined;
    const cur = ops.some((o) => o.v === q.valor) ? q.valor : '';
    return h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } },
      h('select', { id: p.id, 'aria-label': p.id ? undefined : 'Quién lo llena · ' + (x.label || clave(x)), 'data-quien': clave(x), value: cur, disabled: dis, title: why, 'aria-describedby': p.describedBy,
        onChange: (e) => { if (!dis && p.onCambio) p.onCambio(clave(x), e.target.value || ''); }, onClick: (e) => e.stopPropagation(), style: selSt(dis) }, ops.map((o) => h('option', { key: o.v || 'no', value: o.v }, o.l))),
      q.sub ? h('span', { style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)' } }, q.sub) : null,
      p.conAyuda ? h('span', { style: { fontSize: 12, lineHeight: 1.35, color: 'var(--text-muted)' } }, ayuda(q.k)) : null); }
  function ayuda(k) { return ({ clave: 'Lo pide la app al inspector y no puede enviar sin él.', opcional: 'Lo pide la app al inspector; si lo deja vacío, lo completa quien completa el informe.',
    criterio: 'Lo decide el inspector en el sitio (su criterio); la app lo pide al cierre.', bo: 'No lo pide la app: lo completa el Back-office al completar el informe.', auto: 'No lo pide la app: se llena solo.' })[k] || ''; }

  // ---------- Pestaña «Secuencia de la app» (v2.0 · RG-8b) ----------
  // Tres zonas: el stepper de pasos (con «Secciones sin paso» arriba y «Agregar paso» antes del cierre), el detalle del paso elegido (nombre, tipo, Subir/Bajar/Quitar,
  // las secciones como filas que se despliegan con «Quién lo llena» de cada campo, «Mover a…» y el asa) y la vista previa del celular, sincronizada con el paso elegido y
  // con la sección sobre la que pasa el cursor; por debajo de 1.280 px se pliega en «Vista previa». Arriba, el resumen de la versión y el buscador de secciones y campos.
  // Props: version, ro, roTexto, puedeCrear, onCrear, onCambio(fn(vv), registro, prefijoParaJuntar), onQuien(clave, valor), formulario.
  const NOTA_TIPO = { mapa: 'El mapa pide el lote y la huella de cada estructura descrita, en su orden.', linderos: '«Siguiente lindero» lleva hasta el último; solo después aparece «Siguiente sección».',
    cierre: 'Al final, el cierre con lo obligatorio que falta y «Enviar».', secciones: 'Cada sección con sus fotos dentro; se avanza sección por sección o se salta desde el índice.' };
  const notaTipo = (t) => NOTA_TIPO[t] || NOTA_TIPO.secciones;
  const ICON = { secciones: 'M4 5h16v4H4zM4 11h16v4H4zM4 17h10v3H4z', mapa: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14', linderos: 'M4 4h16v16H4zM4 4l16 16', cierre: 'M5 12l4 4L19 6' };
  const icono = (t, n) => h('svg', { width: n || 14, height: n || 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', style: { flex: 'none' } }, h('path', { d: ICON[t] || ICON.secciones }));
  const ASA = h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'var(--neutral-400, #98A2B3)', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: 'M9 5h2v2H9zM13 5h2v2h-2zM9 11h2v2H9zM13 11h2v2h-2zM9 17h2v2H9zM13 17h2v2h-2z' }));
  const CSS_SQ = '.sqa-grid{display:grid;grid-template-columns:minmax(250px,290px) minmax(0,1fr) 340px;gap:20px;align-items:start;min-width:0}' +
    '.sqa-grid.sin-previa{grid-template-columns:minmax(240px,280px) minmax(0,1fr)}' +
    '.sqa-step{display:flex;flex-direction:column;gap:2px;width:100%;padding:8px 12px 10px;border:1.5px solid var(--border-subtle);border-radius:var(--radius-md);background:#FFFFFF;font-family:var(--font-brand);color:var(--text-body);min-width:0;box-sizing:border-box}' +
    '.sqa-step:hover{border-color:var(--border-default)}.sqa-step.on{border-color:var(--color-brand);background:var(--color-brand-wash,#E6F7FD);box-shadow:inset 4px 0 0 var(--color-brand)}' +
    '.sqa-stepb{display:flex;gap:10px;width:100%;padding:2px 0;border:0;background:transparent;text-align:left;font:inherit;color:inherit;cursor:pointer;min-width:0;border-radius:var(--radius-sm)}' +
    '.sqa-lk{border:0;background:transparent;padding:0;font:inherit;color:var(--text-link);cursor:pointer;text-decoration:none;border-radius:2px}.sqa-lk:hover{text-decoration:underline}.sqa-lk:focus-visible,.sqa-stepb:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}' +
    '.sqa-menu{position:absolute;right:0;top:calc(100% + 4px);z-index:50;min-width:280px;padding:4px;border:1px solid var(--border-subtle);border-radius:var(--radius-md);background:#FFFFFF;box-shadow:0 8px 24px rgba(11,46,89,.16)}' +
    '.sqa-mi{display:block;width:100%;text-align:left;border:0;background:transparent;padding:8px 10px;border-radius:var(--radius-sm);font:inherit;font-size:14px;color:var(--text-strong);cursor:pointer}.sqa-mi:hover,.sqa-mi:focus-visible{background:var(--table-row-hover,#F1F5FF);outline:none}.sqa-mi[aria-disabled="true"]{color:var(--text-muted);cursor:not-allowed}' +
    '.sqa-dlg{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1200;width:min(640px,calc(100vw - 32px));max-height:calc(100vh - 64px);overflow:auto;padding:22px 24px;border-radius:var(--radius-lg,16px);background:#FFFFFF;box-shadow:0 18px 48px rgba(1,30,65,.28);display:flex;flex-direction:column;gap:14px;font-family:var(--font-brand)}' +
    '.sqa-fix{height:32px;padding:0 8px;border:1.5px solid var(--gold-500,#C99A06);border-radius:var(--radius-sm);background:#FFFFFF;font-family:var(--font-brand);font-size:13px;font-weight:700;color:var(--text-strong);cursor:pointer;max-width:100%}.sqa-fix:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}' +
    '.sqa-step.sobre{box-shadow:inset 0 0 0 2px var(--color-brand);background:var(--color-brand-wash,#E6F7FD)}' +
    '.sqa-step:focus-visible,.sqa-btn:focus-visible,.sqa-asa:focus-visible,.sqa-in:focus-visible,.sqa-sel:focus-visible,.sqa-res:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}' +
    '.sqa-fila{border:1px solid var(--border-subtle);border-radius:var(--radius-md);background:#FFFFFF;min-width:0}.sqa-fila.resalta{border-color:var(--color-brand);box-shadow:0 0 0 3px var(--cyan-100,#C9EEFB)}.sqa-fila.arrastra{opacity:.5}' +
    '.sqa-fh{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(150px,190px) auto;gap:10px;align-items:center;padding:10px 12px}' +
    '.sqa-btn{border:0;background:transparent;padding:4px;cursor:pointer;font:inherit;color:inherit;border-radius:var(--radius-sm)}' +
    '.sqa-asa{display:inline-flex;align-items:center;justify-content:center;width:24px;height:32px;border-radius:var(--radius-sm);cursor:grab;color:var(--neutral-400)}' +
    '.sqa-in,.sqa-sel{height:36px;padding:0 8px;border:1.5px solid var(--input-outlined-border);border-radius:var(--radius-sm);background:#FFFFFF;font-family:var(--font-brand);font-size:14px;color:var(--text-strong);min-width:0;box-sizing:border-box}' +
    '.sqa-campos{width:100%;border-collapse:collapse;font-size:13px}.sqa-campos td,.sqa-campos th{padding:6px 8px;border-top:1px solid var(--border-subtle);text-align:left;vertical-align:middle}.sqa-campos th{font-size:12px;color:var(--text-muted);font-weight:700}' +
    '.sqa-res{display:block;width:100%;text-align:left;border:0;background:#FFFFFF;padding:8px 10px;font:inherit;font-size:13px;color:var(--text-body);cursor:pointer}.sqa-res:hover,.sqa-res[aria-selected="true"]{background:var(--table-row-hover,#F1F5FF)}' +
    '.sqa-drawer{position:fixed;top:0;right:0;bottom:0;z-index:1200;width:min(400px,100vw);background:#FFFFFF;box-shadow:-8px 0 28px rgba(1,30,65,.22);display:flex;flex-direction:column;gap:10px;padding:16px;overflow:auto;font-family:var(--font-brand)}' +
    '.sqa-velo{position:fixed;inset:0;z-index:1199;background:rgba(1,30,65,.28)}';
  const estiloSq = () => { if (document.getElementById('sqa-estilo')) return; const s = document.createElement('style'); s.id = 'sqa-estilo'; s.textContent = CSS_SQ; document.head.appendChild(s); };
  const SR = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0 };
  const ULT = {}; /* RG-8c: paso elegido por versión (al volver de Campos) */
  function Tab(p) { const React = R(), v = p.version || {}, ro = !!p.ro, N = NS(), Btn = N.Button, Alert = N.Alert; estiloSq();
    const [sel, setSel] = React.useState(1), [indice, setIndice] = React.useState(false), [abiertas, setAbiertas] = React.useState({}), [hover, setHover] = React.useState(''), [drag, setDrag] = React.useState(null), [over, setOver] = React.useState(null);
    const [vivo, setVivo] = React.useState(''), [q, setQ] = React.useState(''), [qAb, setQAb] = React.useState(false), [qi, setQi] = React.useState(0), [resalta, setResalta] = React.useState(''), [prevAb, setPrevAb] = React.useState(false), [nuevo, setNuevo] = React.useState(null);
    const [ancho, setAncho] = React.useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440)), focoSec = React.useRef('');
    // RG-8c: menú «⋯», diferencia de «Restablecer», «Deshacer» sin el aviso de Formularios y el paso elegido al volver de Campos.
    const [menu, setMenu] = React.useState(false), [rest, setRest] = React.useState(false), [deshacer, setDeshacer] = React.useState(null), focoNom = React.useRef(false), vKey = (p.formulario && p.formulario.id ? p.formulario.id : '') + '|' + v.n;
    React.useEffect(() => { const z = W.SiriusSecuenciaApp || {}; if (z.__foco) { setSel(Number(z.__foco)); focoNom.current = true; z.__foco = null; } else if (ULT[vKey]) setSel(ULT[vKey]); }, []);
    React.useEffect(() => { ULT[vKey] = sel; }, [sel]);
    React.useEffect(() => { if (!focoNom.current) return; focoNom.current = false; const el = document.querySelector('[data-sqa-nombre]'); if (el) { try { el.focus(); el.select(); } catch (e) { /* */ } } });
    React.useEffect(() => { if (!deshacer) return; const t = setTimeout(() => setDeshacer(null), 8000); return () => clearTimeout(t); }, [deshacer]);
    React.useEffect(() => { if (!menu && !rest) return; const f = (e) => { if (e.key === 'Escape') { setMenu(false); setRest(false); } }; document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f); }, [menu, rest]);
    React.useEffect(() => { const f = () => setAncho(window.innerWidth); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
    React.useEffect(() => { if (!prevAb) return; const f = (e) => { if (e.key === 'Escape') setPrevAb(false); }; document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f); }, [prevAb]);
    React.useEffect(() => { const k = focoSec.current; if (!k) return; focoSec.current = ''; const el = document.querySelector('[data-sqa-sec="' + k + '"]'); if (el) { try { el.scrollIntoView({ block: 'center' }); } catch (e) { /* */ } const b = el.querySelector('[data-sqa-abrir]'); if (b) b.focus({ preventScroll: true }); } });
    React.useEffect(() => { if (!resalta) return; const t = setTimeout(() => setResalta(''), 4000); return () => clearTimeout(t); }, [resalta]);
    const P = pasos(v), g = grupos(v), probs = revisar(p.formulario, v), cambiar = (fn, what, pref) => { if (!ro && p.onCambio) p.onCambio(fn, what, pref); };
    const plegada = ancho <= 1280, cur = Math.min(Math.max(1, sel), Math.max(1, P.length)), iCur = cur - 1, paso = P[iCur] || null, grp = g.G[iCur] || { secs: [] };
    const cnt = (secs) => { const c = cuenta(camposDe(secs), v); return { clave: c.clave, opcional: c.opcional, criterio: c.criterio, bo: c.bo + c.auto, fotos: fotosDe(secs) }; };
    const B = (label, on, o) => (Btn ? h(Btn, Object.assign({ key: label, variant: 'ghost', size: 'sm', onClick: on }, o || {}), label) : h('button', { type: 'button', onClick: on }, label));
    // ----- RG-8c: arreglos con un clic (con «Deshacer») y conteos que llevan a Campos -----
    const ref = recomendada(p.formulario, v), PROBS = problemas(p.formulario, v);
    const avisar = (msg, run) => { if (p.onAviso) p.onAviso(msg, { label: 'Deshacer', run }); else setDeshacer({ t: msg, run }); setVivo(msg); };
    const aplicar = (pr, id, op) => { if (ro) return; const a = arreglar(p.formulario, v, pr, id, op); if (!a) return; const fo = foto(v), t = a.what.replace(/^Secuencia de la app: /, '');
      cambiar(a.fn, a.what); avisar(t.charAt(0).toUpperCase() + t.slice(1) + '.', () => { cambiar((vv) => restaurar(vv, fo), 'Secuencia de la app: deshizo «' + t + '»'); setDeshacer(null); setVivo('Se deshizo el cambio.'); });
      if (id === 'agregarCierre' || id === 'agregarTipo') setTimeout(() => setSel((x) => x), 0); };
    const enfocarNombre = (n) => { setSel(Number(n)); setIndice(false); focoNom.current = true; };
    const fixUI = (pr) => arreglos(p.formulario, v, pr).map((a) => (a.menu ? h('select', { key: a.id, className: 'sqa-fix', 'aria-label': a.t, value: '', 'data-sqa-arreglo': a.id, onChange: (e) => { if (e.target.value) aplicar(pr, a.id, e.target.value); } }, [h('option', { key: '', value: '' }, a.t)].concat(a.menu.map((o) => h('option', { key: o.v, value: o.v }, o.l))))
      : h('button', { key: a.id, type: 'button', className: 'sqa-fix', 'data-sqa-arreglo': a.id, onClick: () => (a.foco ? enfocarNombre(a.foco) : a.id === 'restablecer' ? setRest(true) : aplicar(pr, a.id)) }, a.t)));
    const lk = (n, txt, quien, secs, ctx) => (n && p.onVerCampos && (secs == null || secs.length) ? h('button', { type: 'button', className: 'sqa-lk', 'data-sqa-ver': (quien || 'fotos') + '|' + (secs ? secs.join(',') : '*'), title: 'Ver en Campos', onClick: (e) => { e.stopPropagation(); p.onVerCampos({ quien: quien || '', secs: secs || null, txt: ctx, cuenta: n, que: txt }); } }, txt) : h('span', null, txt));
    const secsCon = (L) => L.map((s) => s.id), secsFoto = (L) => L.filter((s) => fotosDe([s]) > 0).map((s) => s.id);
    // ----- Cambios (cada uno con su línea en el registro de la versión) -----
    const mover = (sid, n, como) => { const s = (v.secs || []).find((x) => x.id === sid); if (!s || Number(s.paso) === Number(n)) return; const a = pasoDe(v, s), b = P.find((x) => Number(x.n) === Number(n)); if (!b) return;
      cambiar((vv) => { const t = (vv.secs || []).find((x) => x.id === sid); if (t) t.paso = Number(n); }, 'Secuencia de la app: «' + s.label + '» pasó del paso ' + nomPaso(a) + ' al paso ' + nomPaso(b) + (como ? ' (' + como + ')' : ''));
      setVivo('«' + s.label + '» ahora está en el paso ' + nomPaso(b) + '.'); };
    const orden = (sid, d) => { const L = v.secs || [], i = L.findIndex((x) => x.id === sid); if (i < 0) return; const s = L[i], mismos = L.map((x, k) => [x, k]).filter(([x]) => Number(x.paso) === Number(s.paso)), j = mismos.findIndex(([x]) => x.id === sid), o = mismos[j + d]; if (!o) return;
      cambiar((vv) => { const a = vv.secs.findIndex((x) => x.id === sid), b2 = vv.secs.findIndex((x) => x.id === o[0].id), t = vv.secs[a]; vv.secs[a] = vv.secs[b2]; vv.secs[b2] = t; }, 'Secuencia de la app: «' + s.label + '» ' + (d < 0 ? 'sube' : 'baja') + ' en el paso ' + nomPaso(pasoDe(v, s)) + ' (antes ' + (d < 0 ? 'de' : 'después de') + ' «' + o[0].label + '»)');
      setVivo('«' + s.label + '» ' + (d < 0 ? 'subió' : 'bajó') + ' un lugar.'); focoSec.current = sid; };
    const reglaQuitar = (i) => (P[i] ? '' : 'Elige un paso.'); /* RG-8c: se puede quitar cualquier paso; si falta el mapa, los linderos o el cierre, el aviso trae su arreglo con un clic */
    const reglaMover = (i, d) => { const j = i + d; if (j < 0) return 'Ya es el primer paso.'; if (j >= P.length) return 'Ya es el último paso.'; if (P[i].tipo === 'cierre' && i === P.length - 1) return 'El cierre va siempre al final.'; if (P[j].tipo === 'cierre' && j === P.length - 1) return 'El cierre va siempre al final.'; return ''; };
    const subir = (i, d) => { if (reglaMover(i, d)) return; const j = i + d, L = P.slice(), t = L[i]; L[i] = L[j]; L[j] = t;
      cambiar((vv) => renumerar(vv, L), 'Secuencia de la app: «' + P[i].nombre + '» pasó a ser el paso ' + (j + 1)); setSel(j + 1); setVivo('«' + P[i].nombre + '» ahora es el paso ' + (j + 1) + '.'); };
    const quitar = (i) => { if (reglaQuitar(i)) return; const x = P[i], n = g.G[i].secs.length; cambiar((vv) => renumerar(vv, P.filter((y, k) => k !== i)), 'Secuencia de la app: quitó el paso ' + nomPaso(x) + (n ? ' (' + pl(n, 'sección quedó', 'secciones quedaron') + ' sin paso)' : ''));
      setSel(Math.max(1, i)); setVivo('Paso «' + x.nombre + '» quitado' + (n ? '; ' + pl(n, 'sección quedó', 'secciones quedaron') + ' sin paso.' : '.')); };
    const agregar = (nom) => { const nm = String(nom || '').trim(); if (!nm) return; const idn = 'paso' + Date.now().toString(36), nu = { n: P.length + 1, id: idn, nombre: nm, tipo: 'secciones' };
      const L = P.slice(), ult = L.length && L[L.length - 1].tipo === 'cierre' ? L.pop() : null; L.push(nu); if (ult) L.push(ult); const pos = L.indexOf(nu);
      cambiar((vv) => renumerar(vv, L), 'Secuencia de la app: agregó el paso «' + nm + '» (' + (pos + 1) + ', de secciones)' + (ult ? ' antes del cierre' : '')); setNuevo(null); setSel(pos + 1); setVivo('Paso «' + nm + '» agregado como paso ' + (pos + 1) + '.'); };
    const renombrar = (i, val) => cambiar((vv) => { vv.pasosApp = vv.pasosApp.map((x, k) => (k === i ? Object.assign({}, x, { nombre: val }) : x)); }, 'Secuencia de la app: el paso ' + P[i].n + ' se llama «' + val + '» (antes «' + P[i].nombre + '»)', 'Secuencia de la app: el paso ' + P[i].n + ' se llama');
    const retipar = (i, t) => cambiar((vv) => { vv.pasosApp = vv.pasosApp.map((x, k) => (k === i ? Object.assign({}, x, { tipo: t }) : x)); }, 'Secuencia de la app: el paso ' + nomPaso(P[i]) + ' pasa a tipo ' + tipoL(t).toLowerCase() + ' (antes ' + tipoL(P[i].tipo).toLowerCase() + ')');
    // ----- Arrastrar -----
    const dragProps = (s) => (ro ? {} : { draggable: true, onDragStart: (e) => { e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', s.id); } catch (er) { /* */ } setDrag(s.id); }, onDragEnd: () => { setDrag(null); setOver(null); } });
    const dropProps = (n) => (ro ? {} : { onDragOver: (e) => { if (!drag) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; if (over !== n) setOver(n); }, onDragLeave: () => { if (over === n) setOver(null); },
      onDrop: (e) => { e.preventDefault(); let sid = drag; try { sid = e.dataTransfer.getData('text/plain') || drag; } catch (er) { /* */ } setDrag(null); setOver(null); if (sid && n != null) mover(sid, n, 'arrastrada'); } });
    // ----- Resumen y buscador -----
    const tot = cnt(v.secs || []), qN = norm(q).trim();
    const resultados = !qN ? [] : (() => { const out = []; (v.secs || []).forEach((s) => { if (norm(s.label).indexOf(qN) >= 0) out.push({ s, f: null }); }); (v.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (norm(x.label).indexOf(qN) >= 0 && out.length < 40) out.push({ s, f: x }); })); return out.slice(0, 8); })();
    const ir = (r) => { if (!r) return; const pz = pasoDe(v, r.s); if (pz) setSel(Number(pz.n)); setIndice(false); setResalta(r.s.id); if (r.f) setAbiertas((a) => Object.assign({}, a, { [r.s.id]: true })); setQAb(false); focoSec.current = r.s.id;
      setVivo((r.f ? 'Campo «' + r.f.label + '» en ' : '') + '«' + r.s.label + '», paso ' + (pz ? nomPaso(pz) : 'sin paso') + '.'); };
    const buscar = (t) => { setQ(t); setQi(0); setQAb(!!t.trim()); const n0 = norm(t).trim(); if (!n0) return; const s = (v.secs || []).find((x) => norm(x.label).indexOf(n0) >= 0); if (s) { const pz = pasoDe(v, s); if (pz) setSel(Number(pz.n)); setResalta(s.id); setIndice(false); } };
    const resumenTxt = pl(P.length, 'paso', 'pasos') + ' · ' + tot.clave + ' obligatorios · ' + tot.opcional + ' opcionales' + (tot.criterio ? ' · ' + tot.criterio + ' de criterio' : '') + ' · ' + pl(tot.fotos, 'foto', 'fotos') + ' · ' + tot.bo + ' los completa el Back-office o se llenan solos';
    const resumen = h('div', { 'data-sqa-resumen': resumenTxt, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '10px 14px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface-subtle, #F7F9FC)', minWidth: 0 } },
      h('p', { style: { margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', minWidth: 0, flex: '1 1 420px', overflowWrap: 'anywhere' } }, pl(P.length, 'paso', 'pasos') + ' · ', lk(tot.clave, tot.clave + ' obligatorios', 'clave', null, 'toda la versión'), ' · ', lk(tot.opcional, tot.opcional + ' opcionales', 'opcional', null, 'toda la versión'),
        tot.criterio ? ' · ' : null, tot.criterio ? lk(tot.criterio, tot.criterio + ' de criterio', 'criterio', null, 'toda la versión') : null, ' · ', lk(tot.fotos, pl(tot.fotos, 'foto', 'fotos'), '', secsFoto(v.secs || []), 'toda la versión'), ' · ', lk(tot.bo, tot.bo + ' los completa el Back-office o se llenan solos', 'bo,auto', null, 'toda la versión')),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
        h('div', { style: { position: 'relative' } }, h('label', { htmlFor: 'sqa-q', style: SR }, 'Buscar secciones o campos'),
          h('input', { id: 'sqa-q', className: 'sqa-in', type: 'search', role: 'combobox', 'aria-expanded': qAb && resultados.length ? 'true' : 'false', 'aria-controls': 'sqa-q-lista', 'aria-autocomplete': 'list', placeholder: 'Buscar sección o campo', value: q, style: { width: 280 }, 'data-sqa-buscar': '',
            onChange: (e) => buscar(e.target.value), onFocus: () => { if (q.trim()) setQAb(true); }, onBlur: () => setTimeout(() => setQAb(false), 150),
            onKeyDown: (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setQAb(true); setQi((i) => Math.min(resultados.length - 1, i + 1)); } else if (e.key === 'ArrowUp') { e.preventDefault(); setQi((i) => Math.max(0, i - 1)); } else if (e.key === 'Enter') { e.preventDefault(); ir(resultados[qi]); } else if (e.key === 'Escape') setQAb(false); } }),
          qAb && resultados.length ? h('div', { id: 'sqa-q-lista', role: 'listbox', 'data-sqa-resultados': resultados.length, style: { position: 'absolute', right: 0, top: 'calc(100% + 4px)', zIndex: 40, width: 340, maxHeight: 320, overflow: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF', boxShadow: '0 8px 24px rgba(11,46,89,.16)' } },
            resultados.map((r, i) => { const pz = pasoDe(v, r.s); return h('button', { key: r.s.id + (r.f ? '|' + clave(r.f) : ''), type: 'button', role: 'option', 'aria-selected': i === qi ? 'true' : 'false', className: 'sqa-res', 'data-sqa-res': r.s.id, onMouseDown: (e) => e.preventDefault(), onClick: () => ir(r) },
              h('span', { style: { display: 'block', fontWeight: 700, color: 'var(--text-strong)' } }, r.f ? r.f.label : r.s.label), h('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)' } }, (r.f ? 'Campo de «' + r.s.label + '» · ' : 'Sección · ') + (pz ? 'paso ' + nomPaso(pz) : 'sin paso'))); })) : null),
        plegada ? (Btn ? h(Btn, { variant: 'secondary', size: 'sm', onClick: () => setPrevAb(true), 'aria-expanded': prevAb ? 'true' : 'false', 'data-sqa-previa-btn': '' }, 'Vista previa') : null) : null));
    // ----- Stepper -----
    const avisosDe = (x, i) => { const L = []; if (x.tipo === 'secciones' && !g.G[i].secs.length) L.push('No tiene secciones'); if (!String(x.nombre || '').trim()) L.push('No tiene nombre'); return L; };
    const menuB = ro ? null : h('div', { style: { position: 'relative' } }, h('button', { type: 'button', className: 'sqa-btn', 'aria-haspopup': 'menu', 'aria-expanded': menu ? 'true' : 'false', 'aria-label': 'Más acciones de la secuencia', 'data-sqa-menu': '', onClick: () => setMenu(!menu), style: { width: 32, height: 32, fontSize: 18, fontWeight: 700, color: 'var(--text-strong)', border: '1px solid var(--border-subtle)' } }, '⋯'),
      menu ? h('div', { className: 'sqa-menu', role: 'menu' }, h('button', { type: 'button', role: 'menuitem', className: 'sqa-mi', autoFocus: true, 'aria-disabled': ref ? undefined : 'true', title: ref ? undefined : 'La versión vigente no tiene secuencia y el formulario no trae una recomendada', 'data-sqa-restablecer': '', onClick: () => { if (!ref) return; setMenu(false); setRest(true); } },
        h('span', { style: { display: 'block', fontWeight: 700 } }, 'Restablecer la secuencia recomendada'), h('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)' } }, ref ? 'La de ' + ref.origen + '. Antes de aplicarla se ve la diferencia.' : 'No hay una secuencia recomendada.'))) : null);
    const stepper = h('nav', { 'aria-label': 'Pasos de la app', 'data-sqa-stepper': P.length, style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } }, h('h3', { style: { margin: 0, fontSize: 14, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Pasos'), menuB),
      g.sin.length ? h('section', { 'data-sqa-sinpaso': g.sin.length, 'aria-labelledby': 'sqa-sin-t', style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '10px 12px', border: '1.5px solid var(--gold-500, #C99A06)', borderRadius: 'var(--radius-md)', background: 'var(--gold-100, #FBEFCB)' } },
        h('h3', { id: 'sqa-sin-t', style: { margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Secciones sin paso (' + g.sin.length + ')'),
        h('span', { style: { fontSize: 12, lineHeight: 1.4, color: 'var(--text-body)' } }, 'No se puede publicar hasta asignarlas a un paso.'),
        ro ? null : h('div', { 'data-sqa-llevar-todas': '' }, fixUI((PROBS.find((x) => x.k === 'sinPaso') || { k: 'sinPaso' }))),
        g.sin.map((s) => h('div', { key: s.id, 'data-sqa-sin': s.id, style: { display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 6, borderTop: '1px solid rgba(0,0,0,.08)' } },
          h('span', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, s.label),
          ro ? null : h('select', { className: 'sqa-sel', 'aria-label': 'Asignar «' + s.label + '» a un paso', value: '', onChange: (e) => { if (e.target.value) { mover(s.id, e.target.value, 'asignada'); setSel(Number(e.target.value)); } }, 'data-sqa-asignar': s.id, style: { width: '100%' } },
            [h('option', { key: '', value: '' }, 'Asignar a…')].concat(P.map((x) => h('option', { key: x.n, value: x.n }, nomPaso(x)))))))) : null,
      h('ol', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, P.map((x, i) => { const c = cnt(g.G[i].secs), av = avisosDe(x, i), on = i === iCur;
        return h('li', Object.assign({ key: x.id || x.n, className: 'sqa-step' + (on ? ' on' : '') + (over === x.n ? ' sobre' : '') }, dropProps(x.n)), h('button', { type: 'button', className: 'sqa-stepb', 'aria-current': on ? 'step' : undefined, 'data-sqa-paso': String(x.n), 'data-sqa-paso-tipo': x.tipo,
            onClick: () => { setSel(x.n); setIndice(false); }, onKeyDown: (e) => { if (ro || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault(); subir(i, e.key === 'ArrowUp' ? -1 : 1); setTimeout(() => { const el = document.querySelector('[data-sqa-paso="' + (i + (e.key === 'ArrowUp' ? 0 : 2)) + '"]'); if (el) el.focus(); }, 60); },
            'aria-label': 'Paso ' + x.n + ': ' + (x.nombre || 'sin nombre') + ', ' + tipoL(x.tipo).toLowerCase() + '. ' + pl(g.G[i].secs.length, 'sección', 'secciones') + ', ' + c.clave + ' obligatorios, ' + pl(c.fotos, 'foto', 'fotos') + (av.length ? '. ' + av.join('. ') : '') },
          h('span', { 'aria-hidden': 'true', style: { flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: '50%', background: on ? 'var(--color-brand)' : 'var(--blue-100, #F1F5FF)', color: on ? '#FFFFFF' : 'var(--text-strong)', fontWeight: 700, fontSize: 13 } }, String(x.n)),
          h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0, flex: '1 1 auto' } },
            h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, x.nombre || 'Sin nombre'),
            h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' } }, icono(x.tipo, 12), tipoL(x.tipo)),
            av.length ? h('span', { 'data-sqa-paso-aviso': av.join('|'), style: { display: 'inline-flex', alignItems: 'center', gap: 4, alignSelf: 'flex-start', marginTop: 2, padding: '1px 8px', borderRadius: 999, background: 'var(--gold-100, #FBEFCB)', color: 'var(--text-strong)', fontSize: 12, fontWeight: 700 } }, '⚠ ' + av.join(' · ')) : null)),
          h('span', { 'data-sqa-paso-cuenta': c.clave + '|' + c.fotos + '|' + g.G[i].secs.length, style: { paddingLeft: 38, fontSize: 12, color: 'var(--text-body)' } }, pl(g.G[i].secs.length, 'sección', 'secciones') + ' · ', lk(c.clave, c.clave + ' obligatorios', 'clave', secsCon(g.G[i].secs), 'paso ' + nomPaso(x)), ' · ', lk(c.fotos, pl(c.fotos, 'foto', 'fotos'), '', secsFoto(g.G[i].secs), 'paso ' + nomPaso(x)))); })),
      ro ? null : nuevo == null ? h('div', null, Btn ? h(Btn, { variant: 'secondary', size: 'sm', onClick: () => setNuevo(''), 'data-sqa-agregar': '' }, 'Agregar paso') : null)
        : h('div', { 'data-sqa-nuevo': '', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: 10, border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)' } }, h('label', { htmlFor: 'sqa-nuevo', style: { fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, 'Nombre del paso nuevo'),
          h('input', { id: 'sqa-nuevo', className: 'sqa-in', autoFocus: true, value: nuevo, placeholder: 'Ej. Seguridad y vigilancia', onChange: (e) => setNuevo(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); agregar(nuevo); } else if (e.key === 'Escape') setNuevo(null); } }),
          h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Se agrega antes del cierre, de tipo secciones.'),
          h('div', { style: { display: 'flex', gap: 6 } }, Btn ? h(Btn, { variant: 'primary', size: 'sm', onClick: () => agregar(nuevo), unavailableReason: !String(nuevo).trim() ? 'Escribe el nombre del paso' : undefined, 'data-sqa-agregar-ok': '' }, 'Agregar') : null, B('Cancelar', () => setNuevo(null)))));
    // ----- Detalle del paso -----
    const conteoLk = (c, secs, ctx) => { const ids = secsCon(secs), L = [lk(c.clave, c.clave + ' obligatorios', 'clave', ids, ctx), lk(c.opcional, pl(c.opcional, 'opcional', 'opcionales'), 'opcional', ids, ctx)].concat(c.criterio ? [lk(c.criterio, c.criterio + ' de criterio', 'criterio', ids, ctx)] : [], [lk(c.fotos, pl(c.fotos, 'foto', 'fotos'), '', secsFoto(secs), ctx), lk(c.bo, c.bo + ' Back-office o automáticos', 'bo,auto', ids, ctx)]);
      const out = []; L.forEach((x, i) => { if (i) out.push(' · '); out.push(h(React.Fragment, { key: i }, x)); }); return out; };
    const filaSec = (s) => { const c = cnt([s]), ab = !!abiertas[s.id], otros = P.filter((x) => Number(x.n) !== Number(s.paso)), L = (v.secs || []).filter((x) => Number(x.paso) === Number(s.paso)), k = L.findIndex((x) => x.id === s.id);
      const res = [c.clave + ' obligatorios', pl(c.opcional, 'opcional', 'opcionales')].concat(c.criterio ? [c.criterio + ' de criterio'] : [], [pl(c.fotos, 'foto', 'fotos'), c.bo + ' Back-office o automático']).join(' · ');
      return h('li', Object.assign({ key: s.id, className: 'sqa-fila' + (resalta === s.id ? ' resalta' : '') + (drag === s.id ? ' arrastra' : ''), 'data-sqa-sec': s.id, onMouseEnter: () => setHover(s.id), onMouseLeave: () => setHover(''), onFocus: () => setHover(s.id) }, dragProps(s)),
        h('div', { className: 'sqa-fh' },
          ro ? h('span', { 'aria-hidden': 'true', style: { width: 0 } }) : h('span', { className: 'sqa-asa', title: 'Arrastra la sección a otro paso del stepper', 'aria-hidden': 'true', 'data-sqa-asa': s.id }, ASA),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, h('button', { type: 'button', className: 'sqa-btn', 'aria-expanded': ab ? 'true' : 'false', 'aria-controls': 'sqa-c-' + s.id, 'data-sqa-abrir': s.id, style: { display: 'flex', alignItems: 'flex-start', gap: 8, textAlign: 'left', minWidth: 0 },
              onClick: () => setAbiertas((a) => Object.assign({}, a, { [s.id]: !ab })), onKeyDown: (e) => { if (ro || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault(); orden(s.id, e.key === 'ArrowUp' ? -1 : 1); },
              'aria-label': s.label + '. ' + res + (ro ? '' : '. Alt + flecha arriba o abajo cambia su orden en el paso') },
            h('span', { 'aria-hidden': 'true', style: { flex: 'none', display: 'inline-block', width: 14, marginTop: 2, color: 'var(--text-muted)', transform: ab ? 'rotate(90deg)' : 'none', transition: 'transform .15s' } }, '›'),
            h('span', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, s.label)),
            h('span', { 'data-sqa-sec-cuenta': c.clave + '|' + c.opcional + '|' + c.fotos + '|' + c.bo, style: { paddingLeft: 26, fontSize: 12, lineHeight: 1.4, color: 'var(--text-muted)' } }, ...conteoLk(c, [s], '«' + s.label + '»'))),
          ro ? h('span', null) : h('select', { className: 'sqa-sel', 'aria-label': 'Mover «' + s.label + '» a otro paso', value: '', 'data-sqa-mover': s.id, onChange: (e) => { if (e.target.value) mover(s.id, e.target.value, 'con «Mover a…»'); }, style: { width: '100%' } },
            [h('option', { key: '', value: '' }, 'Mover a…')].concat(otros.map((x) => h('option', { key: x.n, value: x.n }, nomPaso(x))))),
          ro || L.length < 2 ? h('span', null) : h('span', { style: { display: 'inline-flex', flexDirection: 'column' } },
            h('button', { type: 'button', className: 'sqa-btn', 'aria-label': 'Subir «' + s.label + '» en el paso', 'aria-disabled': k <= 0 ? 'true' : undefined, title: k <= 0 ? 'Ya es la primera del paso' : 'Subir en el paso', onClick: () => { if (k > 0) orden(s.id, -1); }, style: { lineHeight: 1, padding: '1px 6px', color: k <= 0 ? 'var(--text-muted)' : 'var(--text-link)' } }, '▲'),
            h('button', { type: 'button', className: 'sqa-btn', 'aria-label': 'Bajar «' + s.label + '» en el paso', 'aria-disabled': k >= L.length - 1 ? 'true' : undefined, title: k >= L.length - 1 ? 'Ya es la última del paso' : 'Bajar en el paso', onClick: () => { if (k < L.length - 1) orden(s.id, 1); }, style: { lineHeight: 1, padding: '1px 6px', color: k >= L.length - 1 ? 'var(--text-muted)' : 'var(--text-link)' } }, '▼'))),
        ab ? h('div', { id: 'sqa-c-' + s.id, 'data-sqa-campos': s.id, style: { padding: '0 12px 12px 46px' } }, (s.fields || []).length ? h('table', { className: 'sqa-campos' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Campo'), h('th', { scope: 'col', style: { width: 230 } }, 'Quién lo llena'))),
            h('tbody', null, (s.fields || []).map((x) => h('tr', { key: clave(x), 'data-sqa-campo': clave(x) }, h('td', null, h('span', { style: { display: 'block', fontWeight: 600, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, x.label || clave(x)), h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, tipo(x))),
              h('td', null, h(Selector, { campo: x, version: v, ro, roWhy: p.roTexto, onCambio: (k0, val) => { if (!ro && p.onQuien) p.onQuien(k0, val); } }))))))
          : h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Sin campos.')) : null); };
    const ri = (t) => reglaQuitar(iCur) && t === 'q' ? reglaQuitar(iCur) : '';
    const detalle = !paso ? h('section', { 'data-sqa-detalle': '' }, h('p', { style: { color: 'var(--text-muted)' } }, 'Sin pasos.')) : h('section', { 'aria-labelledby': 'sqa-d-t', 'data-sqa-detalle': String(paso.n), style: { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, padding: 16, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: '#FFFFFF' } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, flex: '1 1 300px' } },
          h('span', { id: 'sqa-d-t', style: { fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Paso ' + paso.n + ' de ' + P.length),
          ro ? h('h3', { style: { margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-strong)', overflowWrap: 'anywhere' } }, paso.nombre || 'Sin nombre')
            : h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 140px', gap: 8 } },
              h('input', { className: 'sqa-in', value: paso.nombre || '', 'aria-label': 'Nombre del paso ' + paso.n, 'data-sqa-nombre': '', onChange: (e) => renombrar(iCur, e.target.value), style: { width: '100%', fontSize: 16, fontWeight: 700 } }),
              h('select', { className: 'sqa-sel', value: paso.tipo || 'secciones', 'aria-label': 'Tipo del paso ' + paso.n, onChange: (e) => retipar(iCur, e.target.value), style: { width: '100%' } }, TIPOS.map((t) => h('option', { key: t.v, value: t.v }, t.l)))),
          ro ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text-muted)' } }, icono(paso.tipo), tipoL(paso.tipo)) : null,
          grp.secs.length ? h('span', { 'data-sqa-det-cuenta': '', style: { fontSize: 13, color: 'var(--text-body)' } }, ...conteoLk(cnt(grp.secs), grp.secs, 'paso ' + nomPaso(paso))) : null),
        ro ? null : h('div', { style: { display: 'flex', gap: 2, flexWrap: 'wrap' }, 'data-sqa-acciones': '' },
          B('Subir', () => subir(iCur, -1), { 'aria-label': 'Subir el paso ' + paso.n, unavailableReason: reglaMover(iCur, -1) || undefined, 'data-sqa-subir': '' }),
          B('Bajar', () => subir(iCur, 1), { 'aria-label': 'Bajar el paso ' + paso.n, unavailableReason: reglaMover(iCur, 1) || undefined, 'data-sqa-bajar': '' }),
          B('Quitar', () => quitar(iCur), { 'aria-label': 'Quitar el paso ' + paso.n, unavailableReason: ri('q') || undefined, 'data-sqa-quitar': '' }))),
      paso.tipo !== 'secciones' ? h('div', { 'data-sqa-que-hace': paso.tipo, style: { display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--blue-100, #F1F5FF)', color: 'var(--text-body)', fontSize: 14, lineHeight: 1.45 } },
        h('span', { style: { color: 'var(--color-brand)', marginTop: 2 } }, icono(paso.tipo, 18)), h('span', null, h('strong', { style: { color: 'var(--text-strong)' } }, 'Qué hace la app en este paso: '), notaTipo(paso.tipo))) : null,
      grp.secs.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
          h('p', { style: { margin: 0, fontSize: 13, color: 'var(--text-muted)' } }, paso.tipo !== 'secciones' ? 'Secciones que la app muestra en este paso:' : ro ? pl(grp.secs.length, 'sección', 'secciones') + '. Despliega una para ver quién llena cada campo.' : 'Despliega una sección para cambiar quién llena cada campo. Arrástrala sobre un paso de la izquierda o usa «Mover a…».'),
          h('ul', { 'data-sqa-secciones': grp.secs.length, style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, grp.secs.map(filaSec)))
        : paso.tipo === 'secciones' ? h('p', { 'data-sqa-vacio': '', style: { margin: 0, padding: 12, border: '1.5px dashed var(--gold-500, #C99A06)', borderRadius: 'var(--radius-md)', background: 'var(--gold-100, #FBEFCB)', fontSize: 14, color: 'var(--text-strong)' } }, 'Este paso no tiene secciones: arrastra una sobre él o usa «Mover a…» desde otro paso. No se puede publicar con un paso de secciones vacío.') : null);
    const previa = h(Previa, { version: v, vista: { paso: cur, indice }, hover, setVista: (o) => { if (o.paso !== cur) setSel(o.paso); setIndice(!!o.indice); } });
    // ----- Cabecera, solo lectura y avisos -----
    const cab = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('h2', { id: 'sq-t', style: { margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--text-strong)' } }, 'Secuencia de la app'),
      h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text-body)', maxWidth: 900, textWrap: 'pretty' } }, 'Los pasos que sigue el inspector en la app y qué secciones van en cada uno. El orden es el recomendado: desde el índice el inspector puede avanzar en cualquier orden. Quién llena cada campo se cambia aquí, al desplegar una sección, o en Campos.'));
    const roBox = ro ? h('div', { 'data-secuencia-ro': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, minWidth: 0 } }, h('div', { style: { flex: '1 1 420px', minWidth: 0 } }, Alert ? h(Alert, { tone: 'info', size: 'sm' }, p.roTexto) : h('p', null, p.roTexto)),
      p.puedeCrear && Btn ? h(Btn, { variant: 'primary', size: 'md', onClick: p.onCrear }, 'Crear nueva versión') : null) : null;
    if (!tiene(v)) return h('section', { 'data-secuencia-app': 'vacia', 'aria-labelledby': 'sq-t', style: { display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0, fontFamily: 'var(--font-brand)', color: 'var(--text-body)' } }, cab, roBox,
      h('div', { role: 'status', 'data-secuencia-vacia': '', style: { padding: 16, border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 } },
        (v.secs || []).length ? 'Esta versión no tiene secuencia de la app: la app muestra las secciones en su orden.' : 'Esta versión no tiene secuencia de la app: es una plantilla por módulos y la app sigue el orden de los módulos. La secuencia se configura en una versión con secciones.'));
    const yaLlevar = {}; /* «Llevar las secciones sin paso a…» una sola vez */
    const avisos = !ro && PROBS.length ? h('div', { 'data-secuencia-problemas': String(PROBS.length) }, Alert ? h(Alert, { tone: 'warning', size: 'sm' }, h('span', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h('strong', null, 'No se puede publicar mientras:'),
      PROBS.map((pr, i) => { const fx = pr.k === 'sinPaso' && yaLlevar.x ? [] : fixUI(pr); if (pr.k === 'sinPaso') yaLlevar.x = true;
        return h('span', { key: i, 'data-sqa-problema': pr.k, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px' } }, h('span', null, '· ' + pr.texto.replace(/^Secuencia de la app: /, '')), ...fx); }))) : null) : null;
    const desh = deshacer ? h('div', { role: 'status', 'data-sqa-deshacer': '', style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '8px 12px', borderRadius: 'var(--radius-md)', background: 'var(--blue-900, #011E41)', color: '#FFFFFF', fontSize: 14 } }, h('span', null, deshacer.t),
      h('button', { type: 'button', className: 'sqa-lk', style: { color: 'var(--cyan-300, #5BC8F5)', fontWeight: 700 }, onClick: deshacer.run }, 'Deshacer')) : null;
    const difR = rest && ref ? diferencia(v, ref) : null;
    const dlgRest = difR ? h(React.Fragment, null, h('div', { className: 'sqa-velo', onClick: () => setRest(false), 'aria-hidden': 'true' }),
      h('div', { className: 'sqa-dlg', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'sqa-rest-t', 'data-sqa-rest': difR.lineas.length },
        h('h3', { id: 'sqa-rest-t', style: { margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-strong)' } }, 'Restablecer la secuencia recomendada'),
        h('p', { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text-body)' } }, 'Se toma ' + ref.origen + ': ' + pl(ref.pasos.length, 'paso', 'pasos') + ' (' + ref.pasos.map((x) => x.nombre).join(' · ') + '). Esto cambia:'),
        difR.lineas.length ? h('ul', { 'data-sqa-rest-lineas': '', style: { margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, color: 'var(--text-body)' } }, difR.lineas.map((l, i) => h('li', { key: i }, h('strong', { style: { color: 'var(--text-strong)' } }, l.name), ' · ' + l.detail)))
          : h('p', { style: { margin: 0, fontSize: 14, color: 'var(--text-muted)' } }, 'Nada: la secuencia ya es la recomendada.'),
        difR.sinPaso.length ? h('p', { 'data-sqa-rest-sinpaso': difR.sinPaso.length, style: { margin: 0, padding: '8px 10px', borderRadius: 'var(--radius-sm)', background: 'var(--gold-100, #FBEFCB)', fontSize: 13, color: 'var(--text-strong)' } }, 'Quedan en «Secciones sin paso» (la recomendada no las tiene): ' + difR.sinPaso.join(', ') + '.') : null,
        h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 8 } }, B('Cancelar', () => setRest(false)), Btn ? h(Btn, { variant: 'primary', size: 'md', onClick: () => { setRest(false); aplicar({ k: 'restablecer' }, 'restablecer'); setSel(1); }, unavailableReason: difR.lineas.length ? undefined : 'No hay cambios', 'data-sqa-rest-ok': '' }, 'Restablecer') : null))) : null;
    return h('section', { 'data-secuencia-app': '2', 'data-sqa-plegada': plegada ? '1' : '0', 'aria-labelledby': 'sq-t', style: { display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0, fontFamily: 'var(--font-brand)', color: 'var(--text-body)' } }, cab, roBox, avisos, desh, dlgRest,
      h('p', { 'aria-live': 'polite', style: SR, 'data-sqa-vivo': '' }, vivo), resumen,
      h('div', { className: 'sqa-grid' + (plegada ? ' sin-previa' : '') }, stepper, detalle, plegada ? null : previa),
      plegada && prevAb ? h(React.Fragment, null, h('div', { className: 'sqa-velo', onClick: () => setPrevAb(false), 'aria-hidden': 'true' }),
        h('div', { className: 'sqa-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Vista previa en la app', 'data-sqa-previa-panel': '' },
          h('div', { style: { display: 'flex', justifyContent: 'flex-end' } }, Btn ? h(Btn, { variant: 'ghost', size: 'sm', onClick: () => setPrevAb(false), autoFocus: true }, 'Cerrar') : null), previa)) : null); }
  // Vista previa: la barra de pasos y el índice como los verá el inspector (maqueta v2).
  function Previa(p) { const v = p.version, P = pasos(v), g = grupos(v), vi = p.vista, cur = Math.min(Math.max(1, vi.paso), Math.max(1, P.length)), q = P[cur - 1] || null, gx = g.G[cur - 1] || { secs: [] }, N = NS(), Badge = N.Badge;
    const navy = '#0B1E3A', btn = (t, on, dis, pressed) => h('button', { type: 'button', onClick: on, disabled: dis, 'aria-pressed': pressed, style: { height: 32, padding: '0 12px', border: '1.5px solid var(--color-brand)', borderRadius: 'var(--radius-pill)', background: pressed === 'true' ? 'var(--color-brand)' : '#FFFFFF', color: pressed === 'true' ? '#FFFFFF' : 'var(--color-brand)', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, cursor: dis ? 'not-allowed' : 'pointer', opacity: dis ? 0.5 : 1 } }, t);
    const ramos = (s) => { const r = (s.incluye && s.incluye.tipo === 'condicion' && Array.isArray(s.incluye.ramos)) ? s.incluye.ramos : []; return r.length ? r[0] : ''; };
    const barra = h('div', { 'aria-hidden': 'true', style: { display: 'flex', gap: 4, padding: '10px 14px 4px' } }, P.map((x, i) => h('span', { key: i, style: { flex: '1 1 0', height: 4, borderRadius: 2, background: i + 1 < cur ? '#1F9D55' : i + 1 === cur ? 'var(--color-brand)' : 'var(--neutral-200)' } })));
    const eyebrow = h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6, padding: '2px 14px 8px', fontSize: 10.5, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--text-muted)' } },
      h('span', { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, vi.indice ? 'Índice' : 'Paso ' + cur + ' de ' + P.length + ' · ' + (q ? q.nombre : '')), h('span', { style: { color: 'var(--color-brand)', flex: 'none' } }, 'Índice ▾'));
    const tarjeta = (kids, k) => h('div', { key: k, style: { margin: '0 10px 8px', padding: '10px 12px', background: '#FFFFFF', borderRadius: 12, boxShadow: '0 1px 2px rgba(11,46,89,.08)' } }, kids);
    let cuerpo;
    if (vi.indice) { const items = []; g.G.forEach((x) => { const t = x.p.tipo, n = x.p.n; if (t === 'secciones' && x.secs.length > 1 && n !== 1 && n !== 2) x.secs.forEach((s) => items.push({ n, t: s.label, r: ramos(s) })); else items.push({ n, t: x.p.nombre + (t === 'mapa' ? ' · lote y huellas' : t === 'linderos' ? ' · por lado' : x.secs.length > 1 ? ' · ' + pl(x.secs.length, 'sección', 'secciones') : ''), r: '' }); });
      cuerpo = tarjeta([h('div', { key: 't', style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, 'Índice de la inspección'), h('div', { key: 's', style: { fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 6 } }, 'Recomendado en este orden; puedes adelantar cualquier sección'),
        h('ol', { key: 'l', 'data-previa-indice': String(items.length), style: { listStyle: 'none', margin: 0, padding: 0 } }, items.map((it, i) => h('li', { key: i, style: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderTop: i ? '1px solid var(--border-subtle)' : 0, fontSize: 12.5, color: 'var(--text-strong)' } },
          h('span', { 'aria-hidden': 'true', style: { flex: 'none', width: 18, height: 18, borderRadius: '50%', border: '1.5px solid var(--neutral-300)' } }), h('span', { style: { flex: 1, minWidth: 0, fontWeight: 600 } }, it.n + ' · ' + it.t), it.r ? h('span', { style: { flex: 'none', fontSize: 10.5, fontWeight: 700, padding: '1px 6px', borderRadius: 6, background: 'var(--surface-subtle)', color: 'var(--text-body)' } }, it.r) : null)))], 'i'); }
    else if (!q) cuerpo = tarjeta(h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, 'Sin pasos'), 'v');
    else { const T = q.tipo, ls = gx.secs.map((s) => { const c = conteo(v, [s]), hv = p.hover === s.id; return h('li', { key: s.id, 'data-previa-sec': s.id, 'data-previa-hover': hv ? '1' : undefined, style: { display: 'flex', flexDirection: 'column', gap: 2, padding: '7px 6px', margin: '0 -6px', borderTop: '1px solid var(--border-subtle)', borderRadius: 8, background: hv ? 'var(--color-brand-wash, #E6F7FD)' : undefined, boxShadow: hv ? 'inset 0 0 0 2px var(--color-brand)' : undefined } },
        h('span', { style: { display: 'flex', justifyContent: 'space-between', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' } }, h('span', { style: { minWidth: 0 } }, s.label), ramos(s) ? h('span', { style: { flex: 'none', fontSize: 10.5, fontWeight: 700, padding: '1px 6px', borderRadius: 6, background: 'var(--surface-subtle)' } }, ramos(s)) : null),
        h('span', { style: { fontSize: 11.5, color: 'var(--text-muted)' } }, c.clave + ' clave · ' + pl(c.opcional, 'opcional', 'opcionales') + ' · ' + pl(c.fotos, 'foto', 'fotos'))); });
      const nota = notaTipo(T); /* RG-8b: los mismos textos que el detalle del paso */
      const sig = cur < P.length ? (T === 'linderos' ? 'Siguiente lindero' : 'Siguiente: ' + P[cur].nombre) : 'Enviar';
      cuerpo = tarjeta([h('div', { key: 't', style: { fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' } }, q.nombre), h('div', { key: 'n', style: { fontSize: 11.5, lineHeight: 1.4, color: 'var(--text-muted)', margin: '2px 0 4px' } }, nota),
        h('ul', { key: 'l', 'data-previa-secciones': String(gx.secs.length), style: { listStyle: 'none', margin: 0, padding: 0 } }, ls),
        h('div', { key: 'b', style: { marginTop: 8, padding: '9px 10px', borderRadius: 10, background: 'var(--color-brand)', color: '#FFFFFF', fontSize: 13, fontWeight: 700, textAlign: 'center' } }, sig)], 'v'); }
    const tel = h('div', { 'data-previa-app': String(cur), role: 'img', 'aria-label': 'Vista previa de la app · ' + (vi.indice ? 'índice' : 'paso ' + cur + ' de ' + P.length + (q ? ', ' + q.nombre : '')), style: { width: 320, maxWidth: '100%', padding: 9, borderRadius: 34, background: '#111827', boxShadow: '0 8px 24px rgba(11,46,89,.18)' } },
      h('div', { style: { borderRadius: 26, overflow: 'hidden', background: 'var(--surface-subtle, #F3F6FA)', minHeight: 520 } },
        h('div', { style: { padding: '14px 14px 10px', background: navy, color: '#FFFFFF' } }, h('div', { style: { fontSize: 15, fontWeight: 700 } }, vi.indice ? 'Índice' : (q ? q.nombre : 'Inspección')), h('div', { style: { fontSize: 11.5, opacity: 0.85 } }, vi.indice ? 'Inspección del predio' : 'Paso ' + cur + ' · ' + (q ? (q.tipo === 'secciones' ? pl(gx.secs.length, 'sección', 'secciones') : tipoL(q.tipo)) : ''))),
        h('div', { style: { padding: '4px 14px', background: '#E7F6EC', color: '#14733C', fontSize: 11, fontWeight: 700 } }, '● En línea · todo guardado'), barra, eyebrow, cuerpo));
    return h('aside', { 'aria-label': 'Vista previa en la app', 'data-secuencia-previa': String(cur), style: { flex: '0 0 340px', position: 'sticky', top: 16, maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', minWidth: 0 } },
      h('h3', { style: { margin: 0, alignSelf: 'stretch', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' } }, 'Así lo verá el inspector'), tel,
      h('div', { role: 'group', 'aria-label': 'Navegar la vista previa', style: { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' } },
        btn('Paso anterior', () => p.setVista({ paso: cur - 1, indice: false }), vi.indice || cur <= 1), btn('Paso siguiente', () => p.setVista({ paso: cur + 1, indice: false }), vi.indice || cur >= P.length), btn('Índice', () => p.setVista({ paso: cur, indice: !vi.indice }), false, vi.indice ? 'true' : 'false'))); }

  W.SiriusQuienLlena = { CATS, catL, quien, opciones, fijo, porQueFijo, poner, cuenta, cumple, mapaCampos, ayuda };
  W.SiriusSecuenciaApp = { __v: 3, notaTipo, problemas, recomendada, diferencia, arreglos, arreglar, foto, restaurar /* RG-8c */, TIPOS, tipoL, tiene, pasos, pasoDe, nomPaso, grupos, conteo, revisar, cambios, renumerar };
  W.SiriusQuienLlenaSelector = Selector; W.SiriusSecuenciaAppTab = Tab;
})();
