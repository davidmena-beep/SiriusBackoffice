// SIRIUS · Búsqueda de direcciones simulada para las escenas de la etapa RG-12a (v1.0 · SQL 235 · DEC-428 y DEC-429 · 19/12/2026).
// Solo en rg12a-editar, rg12a-sininspeccion y rg12a-coordinacion. Con la conexión real, SIRIUS_CONEXION.buscarDireccion llama a sirius-mapas
// { accion: 'buscar', texto, cerca } (CX-18) y CX.ultimaAtribucion trae el proveedor; este archivo no se usa.
// · Responde como sirius-mapas: { ok, resultados: [{ texto, lat, lng, tipo, puntaje }], proveedor: 'Esri', atribucion: 'Búsqueda: Esri' } con direcciones de ejemplo de
//   Cuenca y Quito (todas las palabras de 3 letras o más de lo buscado deben estar en la dirección), hasta 6, de mayor a menor puntaje; deja CX.ultimaAtribucion.
// · Se suma a la conexión simulada por SIRIUS_CX_AUTO.cxUbicacion (la misma vía que las escenas de Equipo); las demás escenas siguen igual.
// · SIRIUS_CX_RG12A.llamadas: cada búsqueda que llegó a la «base» (para comprobar que escribir no busca).
// · rg12a-coordinacion: Coordinar visita › Lugar del 50012 (Quito, sin punto); la escena escribe «Av. Amazonas» letra por letra y, a menos que venga ?lenter=0, pulsa Enter.
(function () {
  const W = window;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  const qp = (k) => { try { return new URLSearchParams(W.location.search).get(k) || ''; } catch (e) { return ''; } };
  const ESC = ['rg12a-editar', 'rg12a-sininspeccion', 'rg12a-coordinacion']; if (ESC.indexOf(esc0()) < 0) return;
  const PROVEEDOR = 'Esri', ATRIB = 'Búsqueda: Esri';
  const DIR = [
    { texto: 'Av. Remigio Crespo Toral y Av. Fray Vicente Solano, Cuenca', lat: -2.90955, lng: -79.00845, tipo: 'Intersección', puntaje: 98 },
    { texto: 'Av. Remigio Crespo Toral y Lorenzo Piedra, Cuenca', lat: -2.91060, lng: -79.01310, tipo: 'Intersección', puntaje: 95 },
    { texto: 'Av. Remigio Crespo Toral y Guayas, Cuenca', lat: -2.91190, lng: -79.01720, tipo: 'Intersección', puntaje: 94 },
    { texto: 'Av. Remigio Crespo Toral y Av. de las Américas, Cuenca', lat: -2.91320, lng: -79.02190, tipo: 'Intersección', puntaje: 92 },
    { texto: 'Av. Remigio Crespo Toral 2-45 y Agustín Cueva, Cuenca', lat: -2.91010, lng: -79.01090, tipo: 'Dirección', puntaje: 90 },
    { texto: 'Av. Fray Vicente Solano y Av. 12 de Abril, Cuenca', lat: -2.90550, lng: -79.00550, tipo: 'Intersección', puntaje: 88 },
    { texto: 'Parque Calderón, calle Simón Bolívar, Cuenca', lat: -2.89700, lng: -79.00450, tipo: 'Lugar', puntaje: 86 },
    { texto: 'Av. Amazonas N36-152 y Naciones Unidas, Quito', lat: -0.17650, lng: -78.48450, tipo: 'Dirección', puntaje: 99 },
    { texto: 'Av. Amazonas y Av. Patria, Quito', lat: -0.20360, lng: -78.49550, tipo: 'Intersección', puntaje: 96 },
    { texto: 'Av. Amazonas y Av. Colón, Quito', lat: -0.19960, lng: -78.49300, tipo: 'Intersección', puntaje: 95 },
    { texto: 'Av. Amazonas y Av. República, Quito', lat: -0.19000, lng: -78.48900, tipo: 'Intersección', puntaje: 94 },
    { texto: 'Av. Amazonas y Av. Gaspar de Villarroel, Quito', lat: -0.17050, lng: -78.48250, tipo: 'Intersección', puntaje: 93 },
    { texto: 'Av. Amazonas y Av. El Inca, Quito', lat: -0.15850, lng: -78.48150, tipo: 'Intersección', puntaje: 91 },
    { texto: 'Av. Amazonas y Av. de la Prensa, Quito', lat: -0.14600, lng: -78.48700, tipo: 'Intersección', puntaje: 90 },
    { texto: 'Av. de los Shyris y Naciones Unidas, La Carolina, Quito', lat: -0.17700, lng: -78.48000, tipo: 'Intersección', puntaje: 89 }];
  const nrm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const R12 = W.SIRIUS_CX_RG12A || (W.SIRIUS_CX_RG12A = { escenas: ESC, llamadas: [], direcciones: DIR, proveedor: PROVEEDOR, atribucion: ATRIB }); /* uno por página aunque el archivo se lea dos veces */
  function buscar(texto) { const n = nrm(texto).trim(), pal = n.split(/[\s,;.]+/).filter((w) => w.length > 2); R12.llamadas.push({ texto: String(texto || ''), hora: Date.now() });
    const X = W.SIRIUS_CONEXION; if (X) { X.ultimaAtribucion = ATRIB; X.ultimoProveedor = PROVEEDOR; } /* como CX-18 */
    const L = !pal.length ? [] : DIR.filter((d) => { const t = nrm(d.texto); return t.includes(n) || pal.every((w) => t.includes(w)); }).sort((a, b) => b.puntaje - a.puntaje).slice(0, 6).map((d) => Object.assign({}, d));
    return new Promise((res) => setTimeout(() => res({ ok: true, resultados: L, proveedor: PROVEEDOR, atribucion: ATRIB }), 350)); }
  // La conexión simulada toma buscarDireccion de SIRIUS_CX_AUTO.cxUbicacion para las escenas que esta lista.
  const A = W.SIRIUS_CX_AUTO; if (A) { const prev = A.cxUbicacion || null;
    A.cxUbicacion = { escenas: ((prev && prev.escenas) || []).concat(ESC), direcciones: prev ? prev.direcciones : [],
      direccionDe: function (la, ln) { return prev && prev.direccionDe ? prev.direccionDe(la, ln) : null; },
      buscarDireccion: function (t, cod) { return ESC.indexOf(esc0()) >= 0 ? buscar(t) : prev && prev.buscarDireccion ? prev.buscarDireccion(t, cod) : []; } }; }
  // rg12a-coordinacion: escribe la dirección en «Buscar la dirección» (sin buscar) y pulsa Enter.
  if (esc0() === 'rg12a-coordinacion' && !R12.auto) { R12.auto = true; const TXT = 'Av. Amazonas', setV = (el, v) => { const d = Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
    let n = 0; const t = setInterval(() => { const el = document.getElementById('scv-bus'); if (++n > 120) { clearInterval(t); return; } if (!el) return; clearInterval(t);
      let i = 0; const paso = setInterval(() => { i++; setV(el, TXT.slice(0, i)); if (i < TXT.length) return; clearInterval(paso); R12.escrito = true;
        if (qp('lenter') !== '0') setTimeout(() => { el.focus(); el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true })); R12.enter = true; }, 900); }, 60); }, 250); }
})();
