// SIRIUS · Vista previa fiel de los Documentos PDF (v1.0 · etapa RG-7a · 18/12/2026).
// Genera el documento con el mismo motor y los mismos datos que «Generar informe» (sirius-documentos-pdf.js para Vehículos y Equipo y maquinaria;
// sirius-documentos-pdf-rg.js para Ramos Técnicos y Generales v2), en modo vista previa (opts.vista: no se registra en la base ni se descarga),
// y dibuja sus páginas con pdf.js (cdnjs) como imágenes. Si pdf.js no carga, devuelve aprox: true y la pantalla muestra su vista HTML.
// API: SiriusPdfPrevia.generar({ motor: 'veh' | 'rg', id, ctx, opts }) → Promise { ok, imgs: [{ src, w, h }], paginas, textos, codigo, archivo, aprox, mensaje }
//      SiriusPdfPrevia.zona(textos, pred) → { pg, y0, y1 } (la primera página donde está la sección y su alto, en mm) · PAG: { W: 210, H: 297 }.
(function () {
  const W = window; if (W.SiriusPdfPrevia) return;
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', PDFJSW = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  function cargarScript(src) { return new Promise((res, rej) => { if (W.pdfjsLib) { res(); return; } const P = W.SiriusPdf; if (P && P.cargar) { Promise.resolve(P.cargar(src)).then(res, rej); return; }
    const s = document.createElement('script'); s.src = src; s.onload = () => res(); s.onerror = () => rej(new Error('pdfjs')); document.head.appendChild(s); }); }
  async function paginas(doc, escala) { await cargarScript(PDFJS); const lib = W.pdfjsLib || W['pdfjs-dist/build/pdf']; if (!lib || !lib.getDocument) throw new Error('pdfjs'); lib.GlobalWorkerOptions.workerSrc = PDFJSW;
    const pdf = await lib.getDocument({ data: new Uint8Array(doc.output('arraybuffer')) }).promise, out = [];
    for (let i = 1; i <= pdf.numPages; i++) { const pg = await pdf.getPage(i), vp = pg.getViewport({ scale: escala || 1.6 }), cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise; out.push({ src: cv.toDataURL('image/jpeg', 0.9), w: cv.width, h: cv.height }); }
    return out; }
  async function generar(o) { const E = o.motor === 'rg' ? W.SiriusDocumentosPdfRG : W.SiriusDocumentosPdf; if (!E || !E.documentoVector || !o.ctx) return { ok: false, mensaje: 'sin motor' };
    let R = null; try { R = await E.documentoVector(o.id, o.ctx, Object.assign({}, o.opts || {}, { vista: true })); } catch (e) { return { ok: false, mensaje: String((e && e.message) || e) }; }
    if (!R || R.ok === false) return { ok: false, mensaje: (R && R.mensaje) || '' };
    const base = { ok: true, paginas: R.paginas, textos: R.textos || [], codigo: R.codigo, archivo: R.archivo, doc: R.doc };
    try { const imgs = await paginas(R.doc, o.escala); return Object.assign(base, { imgs, aprox: false }); } catch (e) { return Object.assign(base, { imgs: [], aprox: true }); } }
  // La zona de una sección en el registro del lienzo: la primera página donde aparece y el rango de y (mm) de sus textos en esa página.
  function zona(textos, pred) { const L = (textos || []).filter((t) => t && pred(String(t.sec == null ? '' : t.sec))); if (!L.length) return null; const pg = L[0].pg, en = L.filter((t) => t.pg === pg), ys = en.map((t) => Number(t.y) || 0);
    return { pg, y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) }; }
  W.SiriusPdfPrevia = { version: '1.0', generar, zona, PAG: { W: 210, H: 297 } };
})();
