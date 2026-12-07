// SIRIUS · Valor que usa una regla (etapa VR-1 · DEC-324 · DEC-252: una sola función compartida, la misma que riesgo_valor_regla en la base, SQL 158).
// Desde el SQL 121 la suma asegurada de cada bien va sin extras ni implementos (riesgo.suma_asegurada = casco o equipo) y los adicionales viajan en
// riesgo.datos.valorExtras (Vehículos) y riesgo.datos.valorImplementos (Equipo). Cada regla que compara un monto elige qué compara:
// 'casco' (solo casco / solo el equipo) o 'cascoExtras' (casco más extras / equipo más implementos). Sin valor, 'cascoExtras'.
// · window.SiriusValorRegla: valor(suma, datos, modo), adicionales(datos), modo(m), opciones(grupo), etiqueta(modo, grupo), corto(modo), motivo(modo, composicion, tieneAdicionales), grupo(nombre).
(function () {
  const W = window;
  const num = (x) => { if (x == null || x === '') return null; if (typeof x === 'number') return isFinite(x) ? x : null; const t = String(x).trim().replace(/[^\d.,-]/g, ''); if (!t) return null;
    const n = Number(/,\d{1,2}$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '')); return isFinite(n) ? n : null; };
  const modo = (m) => (m === 'casco' ? 'casco' : 'cascoExtras'); // sin valor (o desconocido), «Casco más extras»
  // Extras (Vehículos) más implementos (Equipo); lo que falta cuenta 0.
  const adicionales = (d) => { d = d || {}; return (num(d.valorExtras) || 0) + (num(d.valorImplementos) || 0); };
  // 'casco' → la suma; si no, suma + extras + implementos. Sin suma ni adicionales, null.
  const valor = (suma, datos, m) => { const s = num(suma), a = adicionales(datos), hayA = num((datos || {}).valorExtras) != null || num((datos || {}).valorImplementos) != null;
    if (modo(m) === 'casco') return s; if (s == null && !hayA) return null; return (s || 0) + a; };
  // Grupo de las opciones: «Vehículos», «Equipo» u otro («Cualquier ramo»).
  const grupo = (g) => { const t = String(g || '').toLowerCase(); return /veh[ií]cul/.test(t) ? 'Vehículos' : /equipo|maquinaria/.test(t) ? 'Equipo' : 'Cualquier ramo'; };
  const OP = { 'Vehículos': [['casco', 'Solo casco'], ['cascoExtras', 'Casco más extras']], 'Equipo': [['casco', 'Solo el equipo'], ['cascoExtras', 'Equipo más implementos']],
    'Cualquier ramo': [['casco', 'Solo casco (o solo el equipo)'], ['cascoExtras', 'Casco más extras (o equipo más implementos)']] };
  const opciones = (g) => OP[grupo(g)].map((x) => x.slice());
  const etiqueta = (m, g) => (OP[grupo(g)].find((x) => x[0] === modo(m)) || [])[1] || '';
  const corto = (m, g) => etiqueta(m, g).toLowerCase(); // «casco más extras», «solo casco», «equipo más implementos»…
  // Texto del motivo (el mismo que pone la base en modalidades_caso): «La suma asegurada», «La suma asegurada con extras» o «… con implementos».
  const motivo = (m, composicion, tiene) => (modo(m) === 'casco' || !tiene ? 'La suma asegurada' : /equipo/i.test(String(composicion || '')) ? 'La suma asegurada con implementos' : 'La suma asegurada con extras');
  W.SiriusValorRegla = { version: '1.0', valor, adicionales, modo, grupo, opciones, etiqueta, corto, motivo, num, AYUDA: 'Qué valor se compara con este monto' };
})();
