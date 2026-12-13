// SIRIUS · Configuración general de la compañía (v1 · provisional · etapa 11-c · 03/11/2026; RG-2q · SQL 200: leerNumero, formatoNumero y leerMonto con el formato de Ecuador)
// Fuente única de: moneda y formato de montos, impuestos con vigencias (IVA), país, zona horaria e idioma.
// Toda pantalla, PDF, notificación y cálculo que muestre o sume dinero usa esta configuración. Decisión: DEC-139.
window.SIRIUS_COMPANIA = {
  version: '1', vigencia: 'Provisional',
  nombre: 'Aseguradora del Sur', pais: 'Ecuador', zonaHoraria: 'America/Guayaquil', idioma: 'es-EC',
  moneda: {
    codigo: 'USD', simbolo: 'USD', nombre: 'Dólar estadounidense', decimales: 2,
    separadorDecimal: ',', separadorMiles: '.', formato: '{simbolo} {monto}', // USD 1.234,50
    entrada: 'Al escribir, el punto separa los miles y la coma los decimales (1.234,50 · 1.320 · 12,5); un punto con 1 o 2 dígitos al final (12.5) se lee como decimal y se avisa. Al salir del campo se muestra con el formato de la compañía.', /* RG-2q · SQL 200 */
    cambio: 'Cambiar la moneda no convierte los valores guardados: solo cambia cómo se muestran. Pide motivo y muestra el impacto (tarifarios, honorarios abiertos y liquidaciones sin pagar).',
  },
  monedasDisponibles: [
    { codigo: 'USD', simbolo: 'USD', nombre: 'Dólar estadounidense', decimales: 2 },
    { codigo: 'COP', simbolo: 'COP', nombre: 'Peso colombiano', decimales: 0 },
    { codigo: 'PEN', simbolo: 'S/', nombre: 'Sol peruano', decimales: 2 },
    { codigo: 'EUR', simbolo: '€', nombre: 'Euro', decimales: 2 },
  ],
  // Impuestos con vigencia: se aplica la tasa vigente en la fecha del hecho (cierre de la liquidación o fecha de la factura).
  impuestos: [
    { id: 'iva', nombre: 'IVA', tipo: 'Porcentaje', aplicaA: 'Honorarios de inspección (liquidaciones)', fechaBase: 'Fecha de la factura; si no hay, la del cierre de la liquidación',
      vigencias: [
        { tasa: 12, desde: '2016-06-01', hasta: '2024-03-31', nota: 'Tasa anterior' },
        { tasa: 15, desde: '2024-04-01', hasta: null, nota: 'Tasa vigente en Ecuador' },
      ] },
    { id: 'retencion', nombre: 'Retenciones', tipo: 'Por definir', aplicaA: 'Según el tipo de proveedor', vigencias: [], nota: 'Por definir con Contabilidad' },
  ],
  reglas: [
    'Una vigencia nueva cierra la anterior el día previo; no se permiten huecos ni cruces de fechas.',
    'Cambiar una tasa no recalcula liquidaciones ya facturadas; las abiertas se recalculan y se muestra el impacto antes de confirmar.',
    'Configuración general la edita el Administrador; Finanzas puede editar impuestos.',
  ],
};
(function () {
  const C = window.SIRIUS_COMPANIA;
  // Convierte texto escrito por el usuario a número: el último separador (coma o punto) es el decimal; los demás son miles.
  // Si el monto tiene más decimales que la moneda, la pantalla avisa «Usa hasta N decimales».
  // RG-2q · SQL 200: formato de Ecuador con los separadores de la moneda: el de miles (.) agrupa y el decimal (,) separa los decimales: «1.320» = 1320, «1.320,5» = 1320,5,
  //   «2,75» = 2,75. Un punto seguido de 1 o 2 dígitos al final («1.5», «1.32») o de 4 o más («-78.4495») se lee como decimal; con 1 o 2 dígitos queda dudoso
  //   (la pantalla avisa «Revisa: el punto se leyó como decimal»). Un «0.» al inicio es siempre decimal. leerNumero(t) → { n, dudoso }; texto no válido: n = null.
  C.leerNumero = (t) => { if (typeof t === 'number') return { n: isFinite(t) ? t : null, dudoso: false }; const m = C.moneda, mil = m.separadorMiles || '.', dc = m.separadorDecimal || ',';
    let s = String(t == null ? '' : t).trim().replace(/\s/g, '').replace(/^[−–]/, '-').replace(/[^\d.,-]/g, ''); if (!s || s === '-') return { n: null, dudoso: false };
    const neg = s[0] === '-'; if (neg) s = s.slice(1); if (s.indexOf('-') >= 0) return { n: null, dudoso: false }; const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let n = null, dudoso = false;
    if (s.indexOf(dc) >= 0) { const p = s.split(dc); if (p.length === 2 && /^\d*$/.test(p[1]) && new RegExp('^(\\d+|\\d{1,3}(' + esc(mil) + '\\d{3})+)$').test(p[0] || '0')) n = Number((p[0] || '0').split(mil).join('') + '.' + (p[1] || '0')); }
    else if (new RegExp('^[1-9]\\d{0,2}(' + esc(mil) + '\\d{3})+$').test(s)) n = Number(s.split(mil).join(''));
    else if (new RegExp('^\\d+' + esc(mil) + '\\d+$').test(s)) { n = Number(s.split(mil).join('.')); dudoso = /^\d+.\d{1,2}$/.test(s) && !/^0./.test(s); }
    else if (/^\d+$/.test(s)) n = Number(s);
    return { n: n == null || isNaN(n) ? null : neg ? -n : n, dudoso: n != null && dudoso }; };
  C.leerMonto = (t) => C.leerNumero(t).n; /* RG-2q: la misma regla para montos y números */
  // RG-2q: número con el formato de Ecuador (sin símbolo): miles con «.» (si miles !== false) y los decimales que traiga (hasta opts.decimales, 2 por defecto), con «,».
  C.formatoNumero = (n, opts) => { if (n == null || n === '' || isNaN(Number(n))) return ''; const m = C.moneda, o = opts || {}, d = o.decimales != null ? o.decimales : 2, x = Number(n), r = Math.round(Math.abs(x) * Math.pow(10, d)) / Math.pow(10, d);
    const [e, f] = String(r).split('.'); return (x < 0 && r ? '−' : '') + (o.miles === false ? e : e.replace(/\B(?=(\d{3})+(?!\d))/g, m.separadorMiles)) + (f ? m.separadorDecimal + f : ''); };
  C.formatoMonto = (n, opts) => { if (n == null || isNaN(n)) return '—'; const m = C.moneda, d = (opts && opts.decimales != null) ? opts.decimales : m.decimales;
    const [e, f] = Math.abs(n).toFixed(d).split('.'); const miles = e.replace(/\B(?=(\d{3})+(?!\d))/g, m.separadorMiles);
    const txt = (n < 0 ? '−' : '') + miles + (d ? m.separadorDecimal + f : ''); return m.formato.replace('{simbolo}', m.simbolo).replace('{monto}', txt); };
  C.tasa = (id, fechaIso) => { const i = C.impuestos.find(x => x.id === id); if (!i) return null; const f = fechaIso || '9999-12-31';
    const v = i.vigencias.find(v => v.desde <= f && (!v.hasta || f <= v.hasta)); return v ? v.tasa : null; };
})();
