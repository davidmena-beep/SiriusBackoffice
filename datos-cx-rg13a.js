// SIRIUS · Zona sísmica NEC-15 de ejemplo para las escenas de la etapa RG-13a (v1.5 · RG-13e: también en rg13e-reportes y rg13e-lectura. v1.4 · RG-15a: también en rg15a-normas, rg15a-lectura y rg15a-formulario; SIRIUS_NORMAS
// con la versión vigente (?nver=2026 en rg13a-informe la cambia), el título y las zonas de la norma; rg15a-formulario: «Zona sísmica (NEC-15)» sin norma elegida. v1.3 · RG-13d: también en rg13d-cumulos, rg13d-lectura y rg13d-inspector. v1.2 · RG-13c: también en rg13c-cumulos, rg13c-ficha y rg13c-reglas. v1.1 · RG-13b · 19/12/2026: también en rg13b-cumulos, rg13b-ficha, rg13b-reglas y
// rg13b-reportes. v1.0 · SQL 238 y 239 · 19/12/2026). Solo en rg13a-cumulos, rg13a-zona, rg13a-informe y las de rg13b. Con la conexión real, la zona sale de la base (capas 'nec_sismica' y 'nec_sismica_canton',
// rpc('amenazas_de_caso', { p_caso })) y SIRIUS_NORMAS de configuracion; este archivo no se usa.
// · W.SIRIUS_NEC_EJEMPLO: una zona NEC por provincia (y algún cantón aparte), aproximada para la demostración; no es la tabla 16 de la norma. La usan
//   datos-cx-rg11a.js (zona_sismica, factor_z y la capa 'nec_sismica' sobre los límites de los cantones) y este archivo.
// · W.SIRIUS_NORMAS: la fuente NEC-SE-DS con su texto (la ayuda del campo) y la amenaza que respalda ('sismica').
// · rg13a-informe: el 60081 de rg2q (Ambato) en «Riesgos de la naturaleza», con «Zona sísmica (NEC-15)» vacío y como lo define la base (Opción única de
//   Zona I a Zona VI, fuente NEC-SE-DS); W.SIRIUS_CX_AMENAZAS.rpc('amenazas_de_caso') responde Zona V · Z 0,40 · Alta por punto.
//   ?amz=nula: sismica null; ?amz=canton: por cantón; ?amz=varias: tres ubicaciones (la más alta, Zona VI).
(function () {
  const W = window;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const qp = (k) => { try { return new URLSearchParams(W.location.search).get(k) || ''; } catch (e) { return ''; } };
  const ESC = ['rg13a-cumulos', 'rg13a-zona', 'rg13a-informe', 'rg13b-cumulos', 'rg13b-ficha', 'rg13b-reglas', 'rg13b-reportes' /* RG-13b */, 'rg13c-cumulos', 'rg13c-ficha', 'rg13c-reglas' /* RG-13c */, 'rg13d-cumulos', 'rg13d-lectura', 'rg13d-inspector' /* RG-13d */, 'rg13e-reportes', 'rg13e-lectura' /* RG-13e */, 'rg15a-normas', 'rg15a-lectura', 'rg15a-formulario' /* RG-15a */]; if (ESC.indexOf(esc0()) < 0) return;
  // ---------- Zona NEC de ejemplo ----------
  const PROV = { '08': 'VI', 13: 'VI', 24: 'VI', '02': 'V', '04': 'V', '05': 'V', '06': 'V', '07': 'V', '09': 'V', 10: 'V', 12: 'V', 17: 'V', 18: 'V', 23: 'V', '03': 'IV', 11: 'IV', 14: 'III', 15: 'III', 16: 'III', 20: 'III', '01': 'II', 19: 'II', 21: 'II', 22: 'II' };
  const CANT = { 2202: 'I' }, Z = { I: 0.15, II: 0.25, III: 0.30, IV: 0.35, V: 0.40, VI: 0.50 }, PEL = { I: 'Intermedia', II: 'Alta', III: 'Alta', IV: 'Alta', V: 'Alta', VI: 'Muy alta' };
  W.SIRIUS_NEC_EJEMPLO = { ejemplo: true, zonaDe: (cod) => (cod ? CANT[cod] || PROV[String(cod).slice(0, 2)] || null : null), z: (zona) => Z[zona] || null, peligro: (zona) => PEL[zona] || '', fuente: (nombre) => 'NEC-SE-DS 2015 · Tabla 16: ' + String(nombre || '').toUpperCase() };
  // RG-15a: la versión vigente (la de normas_versiones en la base; ?nver la cambia en la escena), el título y las zonas de la tabla de la norma.
  const VIG = /^\d{4}$/.test(qp('nver')) ? qp('nver') : '2015';
  W.SIRIUS_NORMAS = W.SIRIUS_NORMAS || { fuentes: [{ id: 'NEC-SE-DS', nombre: 'NEC-SE-DS ' + VIG, titulo: 'Cargas sísmicas', vigente: VIG, texto: 'NEC-SE-DS ' + VIG + ' · tabla 16 por parroquia; el cantón toma el factor más alto', amenaza: 'sismica',
    zonas: Object.keys(Z).map((k) => ({ zona: k, z: Z[k], peligro: PEL[k] })) }], amenazas: [{ id: 'sismica', nombre: 'Sísmica' }] };
  W.SIRIUS_NEC_EJEMPLO.fuente = (nombre) => { const n = ((W.SIRIUS_NORMAS.fuentes || []).find((x) => x && x.id === 'NEC-SE-DS') || {}).vigente || VIG; return 'NEC-SE-DS ' + n + ' · Tabla 16: ' + String(nombre || '').toUpperCase(); };
  const V2 = W.SIRIUS_RG_V2, zonaCampo = (f) => Object.assign(f, { label: 'Zona sísmica (NEC-15)', type: 'Opción única', opts: ['Zona I', 'Zona II', 'Zona III', 'Zona IV', 'Zona V', 'Zona VI'], help: 'Zona sísmica del cantón · Catálogos › Parámetros de cálculo › nec15_zona_sismica', fuente: 'NEC-SE-DS', origen: 'Contexto externo', ro: true });
  // RG-15a · rg15a-formulario: el campo como lo dejó el SQL 240, todavía sin norma elegida (se elige en «Norma que respalda el campo»).
  if (esc0() === 'rg15a-formulario' && V2 && Array.isArray(V2.secs)) V2.secs.forEach((s) => (s.fields || []).forEach((f) => { if (f.key === 'rg_nat_zona_sismica') { zonaCampo(f); f.fuente = ''; } }));
  if (esc0() !== 'rg13a-informe') return;
  // ---------- rg13a-informe: el campo como lo define la base y la respuesta vacía ----------
  if (V2 && Array.isArray(V2.secs)) V2.secs.forEach((s) => (s.fields || []).forEach((f) => { if (f.key === 'rg_nat_zona_sismica') zonaCampo(f); }));
  const A = W.SIRIUS_CX_AUTO; if (A && A.cxSim) { const base = A.cxSim; A.cxSim = function (escena) { const out = base.call(this, escena); if (escena !== 'rg13a-informe' || !out || !out.informes) return out;
    Object.keys(out.informes).forEach((id) => (out.informes[id] || []).forEach((inf) => { if (inf && inf.respuestas) delete inf.respuestas.rg_nat_zona_sismica; })); return out; }; }
  const R13 = W.SIRIUS_CX_AMENAZAS || (W.SIRIUS_CX_AMENAZAS = { simulada: true, llamadas: [] });
  const sis = (nombre, cod, base) => { const zona = W.SIRIUS_NEC_EJEMPLO.zonaDe(cod); return zona ? { zona, z: Z[zona], peligro: PEL[zona], fuente: W.SIRIUS_NEC_EJEMPLO.fuente(nombre), base } : null; };
  R13.rpc = function (n, p) { this.llamadas.push({ rpc: n, p: JSON.parse(JSON.stringify(p || {})) }); const caso = String((p || {}).p_caso || ''), X = W.SIRIUS_CONEXION || {}, inf = (((X.informes || {})[caso]) || [])[0] || {}, rid = inf.riesgoId || caso + '-U1', m = qp('amz');
    let data = m === 'nula' ? [{ ok: true, riesgo: rid, sismica: null }] : m === 'varias' ? [{ ok: true, riesgo: caso + '-U1', sismica: sis('Ambato', '1801', 'punto') }, { ok: true, riesgo: caso + '-U2', sismica: sis('Manta', '1308', 'punto') }, { ok: true, riesgo: caso + '-U3', sismica: sis('Cuenca', '0101', 'canton') }]
      : [{ ok: true, riesgo: rid, sismica: sis('Ambato', '1801', m === 'canton' ? 'canton' : 'punto') }];
    if (n !== 'amenazas_de_caso') data = null;
    return new Promise((ok) => setTimeout(() => ok(data ? { data, error: null } : { data: null, error: { message: 'La base simulada no tiene ' + n } }), 250)); };
})();
