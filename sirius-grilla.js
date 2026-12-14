// SIRIUS · Editor de campos tipo Grilla del constructor de formularios (etapa 8a-b). Vale para todas las plantillas (Vehículos,
// Equipo y maquinaria y los módulos de Ramos Generales).
// Columnas: etiqueta, clave (prefijo de la plantilla; no cambia después de crear), tipo, obligatoria, opciones o catálogo,
// validaciones según el tipo y valor por defecto. Filas libres (mínimo y máximo) o fijas (lista editable). Vista previa con una fila de ejemplo.
// Las grillas que ya existen guardan sus columnas como textos: SiriusGrilla.tipar las muestra con su tipo real sin cambiar esos datos;
// solo al editar se guarda la versión tipada en el campo (colsT y filas) junto con las etiquetas de siempre (cols y rows).
// Props: campo { key, label, cols, rows, colsT, filas } · prefijo · ro · roWhy · onChange(patch)
// EX-0a · DEC-323 (30/11/2026): tipo «Cálculo» (f: fórmula de la fila con {clave} de otras columnas Número o Moneda, + − × ÷ / * y paréntesis; fmt Moneda o Número;
//   redondeo a 2 decimales; vacío si falta un dato; no se escribe ni es obligatoria) y propiedades nuevas de una columna: otro (Catálogo maestro o Lista propia:
//   «Otro: texto»), insp («Solo en la inspección»: no sale en la Nueva solicitud) y exime (Sí/No, una por grilla: con «No» la fila queda libre de obligatorias y
//   sus cálculos dan 0). tipar y patch conservan todas las propiedades de cada columna: una columna que no se tocó sale con el mismo JSON.
//   Nuevas: SG.calcular(m, fila), SG.total(m, filas), SG.columnasSolicitud(m), SG.errorFormula(col, cols), SG.libre(m, fila) y SG.fmtCalc(col, n).
// EX-0b · DEC-322 · DEC-323 (30/11/2026): Nueva solicitud con la misma definición de la grilla del formulario (solo las columnas de la solicitud):
//   SG.DEF_SOLICITUD (veh_extras y em_implementos de la base), SG.defGrilla(formulario, clave) (con la conexión, la versión Vigente de SIRIUS_FORMULARIOS),
//   SG.defExtrasVeh(tipo), SG.modeloSolicitud(def), SG.validarSolicitud(m, filas) con los mensajes de la base (todo opcional: una fila con algún dato
//   necesita su primera columna; un número, si viene, debe ser válido), SG.filaSolicitud(m, fila) (el objeto que viaja a la base) y SiriusGrillaCaptura modo «solicitud».
// EX-0b2 · DEC-323: la tabla en una hoja de Excel: SG.leerHoja(grid, m, { hoja, ref }), SG.erroresHoja(m, filas, hoja) («Hoja Extras, fila N: …»),
//   SG.resumenFilas(m, objs) («2 · USD 1.180,50» o «1 · sin valor») y SG.hojaPlantilla(wb, op) (la hoja de la plantilla con ExcelJS).
// EX-0b3 · DEC-326 (30/11/2026): SG.catVals('extras') lee solo SIRIUS_CATALOGOS_MAESTROS.extras (el «nombre» de los que no están «Inactivo»; sin respaldo en
//   SIRIUS_EJEMPLO). SG.leerHoja deja los valores de Catálogo maestro y Lista propia escritos como en el catálogo (sin distinguir mayúsculas ni tildes): SG.comoCatalogo(col, texto).
// UX-1 (02/12/2026): SiriusGrillaCaptura da a cada columna un ancho según su tipo (SG.anchoCol: Número y Sí/No estrechas, montos a la derecha y sin cortar, texto y listas
//   más anchas) y la tabla mide la suma de esos mínimos (antes 160 px por columna). Con compacto (Extras e Implementos del informe), cada fila va en dos líneas:
//   arriba las columnas del bien y los montos; abajo «Lo tiene», «Motivo», el origen y «Quitar». Si aun así no cabe, se desplaza dentro de su contenedor.
// EX-3a (01/12/2026): SiriusGrillaCaptura acepta ocultarFoto: no muestra las columnas Foto (veh_extras y em_implementos en el informe: sus fotos van al panel de la sección).
// EX-4 (02/12/2026): con compacto, Extras e Implementos del informe son una tabla de columnas clave con «Suma» (la columna Sí/No que exime) y lo que respondió la app
//   (_cliente, fila[n + 2]) y el origen como etiquetas; edición de una fila a la vez debajo («Ver foto ›» con props.onVerFoto, «Quitar», «Listo»); SG.clienteDe(m, fila, por).
// AV-1b (02/12/2026): con compacto y props.averias, la grilla de averías de la base (SQL 135) como la tabla de extras: columnas clave con insignias de gravedad y estado,
//   la ubicación bajo la pieza, edición de una fila debajo, «Descartado» atenuado y fuera del conteo por gravedad del pie, «+ Agregar avería» y props.zonas para Pieza o zona.
// EX-0c · DEC-322 · DEC-323 (30/11/2026): SiriusGrillaCaptura acepta origenFijo (orígenes cuyas filas no se quitan: «Solicitud» en el informe).
// AV-2 (04/12/2026 · SQL 140): columna de «Catálogo maestro» que depende de otra columna de la misma grilla: catPor { col, valores: { <valor de col>: <catálogo> } }. Sus opciones salen de
//   catalogoValores(catPor.valores[valor de esa columna en la fila]) y, sin valor (o con uno que no está en el mapa), de «cat». SG.catDe(cols, c, fila) da el catálogo de la fila, SG.valsCol(cols, c, fila)
//   sus valores y SG.resumenCatPor(cols, c) el texto «Según Ubicación: Externa → Piezas externas de vehículo; …». Al cambiar la columna de la que depende, la captura limpia el valor que ya no está
//   en la lista nueva. El editor tiene «Catálogo según otra columna» (columna de la misma grilla y un catálogo por cada valor de esa columna).
// CAT-1b (03/12/2026 · SQL 138): SG.catVals(id) es SiriusCatalogoValores.catalogoValores(id) (la misma regla que catalogo_valores de la base) y SG.CATS la lista de
//   todos los catálogos que se pueden vincular (sirius-catalogo-valores.js); un id que esa función no conoce (eqmarcas) sigue con la regla de antes.
(function () {
  if (window.SiriusGrillaEditor) return;
  var TIPOS = ['Texto', 'Número', 'Moneda', 'Cálculo', 'Fecha', 'Sí/No', 'Lista propia', 'Catálogo maestro', 'Foto'];
  var FMT_CALC = ['Moneda', 'Número']; // EX-0a · DEC-323
  var CATS = [['piezas', 'Piezas'], ['danos', 'Tipos de daño'], ['gravedad', 'Gravedad de avería'], ['extras', 'Extras'], ['coberturas', 'Coberturas'], ['verif', 'Resultados de verificación externa'], ['sucursales', 'Sucursales'], ['eqtipos', 'Tipos de equipo'], ['eqmarcas', 'Marcas de equipo']];
  var FMT_TEXTO = ['Ninguno', 'Mayúsculas', 'Placa', 'Número de serie o chasis', 'Medida de neumático (205/55 R16)', 'Correo'];
  var FMT_FECHA = ['Fecha', 'Fecha y hora'];
  function slug(s) { return String(s || '').toLowerCase().replace(/ñ/g, 'ni').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 28).replace(/_+$/, '') || 'columna'; }
  function catVals(id) { var CV = window.SiriusCatalogoValores; if (CV && CV.def(id)) return CV.catalogoValores(id); /* CAT-1b */ var E = window.SIRIUS_EJEMPLO || {}, K = E.catalogos || {}, Q = window.SIRIUS_EQUIPOS || {}, CM = window.SIRIUS_CATALOGOS_MAESTROS || {};
    // EX-0a · DEC-323 · EX-0b3 · DEC-326: Extras sale solo del catálogo maestro central (el «nombre» de los que no están «Inactivo»); ya no hay respaldo en SIRIUS_EJEMPLO.
    if (id === 'extras') return (Array.isArray(CM.extras) ? CM.extras : []).filter(function (x) { return x && (typeof x === 'string' || x.estado !== 'Inactivo'); }).map(function (x) { return typeof x === 'string' ? x : x.nombre || ''; }).filter(Boolean);
    var m = { piezas: K.piezas, danos: K.danos, gravedad: K.gravedad, coberturas: K.coberturas, verif: K.verificacion, sucursales: K.sucursales,
      eqtipos: [].concat.apply([], (Q.categorias || []).map(function (c) { return c.tipos; })), eqmarcas: (Q.marcasModelos || []).map(function (x) { return x.marca; }) };
    return (m[id] || []).map(function (x) { return typeof x === 'string' ? x : (x && (x.nombre || x.n)) || ''; }).filter(Boolean); }
  function cats() { var CV = window.SiriusCatalogoValores; if (!CV) return CATS; var L = CV.lista().map(function (c) { return [c.id, c.nombre]; }); CATS.forEach(function (x) { if (!L.some(function (y) { return y[0] === x[0]; })) L.push(x); }); return L; } // CAT-1b
  // AV-2 · SQL 140: catálogo de una columna según otra columna de la misma fila (catPor); sin valor en esa columna, el «cat» de la columna.
  var nrmP = function (s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' '); };
  function catDe(cols, c, row) { var p = c && c.catPor; if (!p || !p.col || !p.valores) return c ? c.cat : ''; var j = (cols || []).findIndex(function (x) { return x && x.k === p.col; }), v = j >= 0 && row ? nrmP(row[j]) : ''; if (!v) return c.cat;
    var hit = Object.keys(p.valores).filter(function (k) { return nrmP(k) === v; })[0]; return hit && p.valores[hit] ? p.valores[hit] : c.cat; }
  function valsCol(cols, c, row) { return catVals(catDe(cols, c, row)); }
  function catsCol(c) { var o = []; if (!c) return o; if (c.cat) o.push(c.cat); var p = c.catPor; if (p && p.valores) Object.keys(p.valores).forEach(function (k) { if (p.valores[k] && o.indexOf(p.valores[k]) < 0) o.push(p.valores[k]); }); return o; }
  function valsTodas(c) { var o = []; catsCol(c).forEach(function (id) { catVals(id).forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); }); return o; }
  // Los valores que puede tomar la columna de la que depende otra (Lista propia, Sí/No o Catálogo maestro).
  function valoresDe(c) { return !c ? [] : c.t === 'Sí/No' ? ['Sí', 'No'] : c.t === 'Lista propia' ? (c.opts || []).slice() : c.t === 'Catálogo maestro' ? valsTodas(c) : []; }
  function resumenCatPor(cols, c) { var p = c && c.catPor; if (!p || !p.col) return ''; var d = (cols || []).filter(function (x) { return x && x.k === p.col; })[0]; if (!d) return '';
    var vs = valoresDe(d), claves = Object.keys(p.valores || {}); var L = (vs.length ? vs : claves).map(function (v) { return v + ' → ' + catNombre(p.valores && p.valores[v] ? p.valores[v] : c.cat); });
    return 'Según ' + (d.l || d.k) + ': ' + L.join('; '); }
  function catNombre(id) { var c = cats().find(function (x) { return x[0] === id; }); return c ? c[1] : ''; }
  var DEF0 = { l: '', k: '', t: 'Texto', req: false, opts: [], cat: '', min: '', max: '', dec: '', fmt: '', lmax: '', def: '', fila: false };
  var NUEVAS = { f: '', otro: false, insp: false, exime: false }; // EX-0a · DEC-323: solo se guardan si la columna las usa (o ya las traía)
  var clon = function (x) { return JSON.parse(JSON.stringify(x)); }, igual = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
  // Columna nueva (o de una grilla guardada como textos): las propiedades de siempre, en su orden.
  var C0 = function (o) { return Object.assign(clon(DEF0), o || {}); };
  // Columna guardada (colsT): conserva sus propiedades y su orden; solo completa las que falten para el editor.
  var C1 = function (o) { var r = clon(o || {}); Object.keys(DEF0).forEach(function (k) { if (!(k in r)) r[k] = clon(DEF0[k]); }); return r; };
  // Tipos reales de las grillas existentes (las columnas se guardan como texto en la plantilla).
  var CONOCIDAS = {
    veh_neumaticos: { 'Posición': { fila: true }, 'Marca': {}, 'Medida': { fmt: 'Medida de neumático (205/55 R16)' }, 'Labrado (mm)': { t: 'Número', min: '0', max: '20', dec: '1', req: true }, 'Foto': { t: 'Foto' } },
    veh_extras: { 'Descripción': { t: 'Catálogo maestro', cat: 'extras', req: true }, 'Marca': {}, 'Valor (USD)': { t: 'Moneda', min: '0', req: true }, 'Foto': { t: 'Foto' } },
    veh_averias: { 'Pieza': { t: 'Catálogo maestro', cat: 'piezas', req: true }, 'Tipo de daño': { t: 'Catálogo maestro', cat: 'danos', req: true }, 'Gravedad': { t: 'Catálogo maestro', cat: 'gravedad', req: true }, 'Superficie (dm²)': { t: 'Número', min: '0', dec: '1' }, 'Origen': { t: 'Lista propia', opts: ['Extracción automática', 'Inspector'] }, 'Foto': { t: 'Foto' } },
    veh_verificaciones_externas: { 'Consulta': { fila: true }, 'Resultado': { t: 'Catálogo maestro', cat: 'verif', req: true }, 'Fecha y hora': { t: 'Fecha', fmt: 'Fecha y hora' }, 'Forma': { t: 'Lista propia', opts: ['Consulta automática', 'Manual · captura adjunta'] }, 'Observación': {} },
    em_componentes: { 'Componente': { fila: true }, 'Estado': { t: 'Lista propia', opts: ['Bueno', 'Regular', 'Malo', 'No aplica'], req: true }, 'Observación': {}, 'Foto': { t: 'Foto' } },
    em_averias: { 'Pieza': { req: true }, 'Tipo de daño': { t: 'Catálogo maestro', cat: 'danos', req: true }, 'Gravedad': { t: 'Catálogo maestro', cat: 'gravedad', req: true }, 'Foto': { t: 'Foto' } },
    em_implementos: { 'Descripción': { req: true }, 'Marca': { t: 'Catálogo maestro', cat: 'eqmarcas' }, 'Serie': {}, 'Valor': { t: 'Moneda', min: '0' } } };
  // Para las demás (Ramos Generales): el tipo sale de la etiqueta; una lista entre paréntesis son sus opciones.
  function inferir(l) { var s = String(l || ''), m = /\((?:selección múltiple:\s*)?([^)]*,[^)]*)\)\s*$/i.exec(s);
    if (/^foto/i.test(s)) return { t: 'Foto' };
    if (m) return { t: 'Lista propia', opts: m[1].split(',').map(function (x) { return x.trim(); }).filter(Boolean), multiple: /selección múltiple/i.test(s) };
    if (/valor|usd|monto|precio|suma asegurada/i.test(s)) return { t: 'Moneda', min: '0' };
    if (/fecha|vigencia/i.test(s)) return { t: 'Fecha' };
    if (/^¿.*\?$/.test(s)) return { t: 'Sí/No' };
    if (/^(año|cantidad|potencia|n\.º|número de|área \(|capacidad|altura|edad)|\((mm|kg|m²|m2|kw|kva|hp|t|años?)\)/i.test(s)) return { t: 'Número', min: '0' };
    return {}; }
  var SG = {};
  SG.TIPOS = TIPOS; Object.defineProperty(SG, 'CATS', { get: cats, enumerable: true }); SG.catNombre = catNombre; SG.slug = slug; SG.catVals = catVals; SG.catDe = catDe; SG.valsCol = valsCol; SG.valsTodas = valsTodas; SG.resumenCatPor = resumenCatPor; SG.valoresDe = valoresDe;
  // Modelo tipado de un campo Grilla (sin modificar el campo).
  SG.tipar = function (campo, prefijo) { var key = campo.key || campo.k || '', known = CONOCIDAS[key] || {}, pre = prefijo || '';
    var cols = (campo.colsT && campo.colsT.length) ? campo.colsT.map(function (c) { return C1(c); }) : (campo.cols || []).filter(function (l) { return String(l).trim(); }).map(function (l) { var x = known[l] || inferir(l); return C0(Object.assign({}, x, { l: l, k: pre + slug(l), opts: (x.opts || []).slice() })); });
    var rows = campo.rows || [], filas = campo.filas ? JSON.parse(JSON.stringify(campo.filas)) : rows.length ? { modo: 'fijas', lista: rows.slice(), min: '', max: '' } : { modo: 'libres', lista: [], min: '0', max: '' };
    var m = { cols: cols, filas: filas }; Object.defineProperty(m, '_orig', { value: (campo.colsT && campo.colsT.length) ? clon(campo.colsT) : null, enumerable: false }); return m; };
  // EX-0a: cada columna sale con todas sus propiedades. Lo que el editor completó y la columna no traía (con su valor vacío) no se agrega,
  // así una columna que no se tocó sale con el mismo JSON. Las propiedades nuevas vacías (f, otro, insp, exime) tampoco se agregan a una columna nueva.
  SG.patch = function (m) { var O = m._orig || [], cols = m.cols.map(function (c) { var o = c.k ? O.filter(function (x) { return x && x.k === c.k; })[0] : null, r = clon(c);
      Object.keys(NUEVAS).forEach(function (k) { if (k in r && (!o || !(k in o)) && igual(r[k], NUEVAS[k])) delete r[k]; });
      if (o) Object.keys(DEF0).forEach(function (k) { if (k in r && !(k in o) && igual(r[k], DEF0[k])) delete r[k]; });
      return r; });
    return { colsT: cols, cols: cols.map(function (c) { return c.l; }), filas: m.filas, rows: m.filas.modo === 'fijas' ? m.filas.lista.slice() : [] }; };
  SG.claveUnica = function (cols, base) { var k = base, n = 2; while (cols.some(function (c) { return c.k === k; })) k = base + '_' + (n++); return k; };
  SG.ejemplo = function (c, cols) { if (c.def !== '' && c.def != null) return String(c.def); var t = c.t;
    if (t === 'Número') return c.min !== '' ? String(c.min) : '0'; if (t === 'Moneda') return null; if (t === 'Fecha') return c.fmt === 'Fecha y hora' ? '14/10/2026 09:40' : '14/10/2026';
    if (t === 'Sí/No') return 'Sí'; if (t === 'Lista propia') return (c.opts || [])[0] || ''; if (t === 'Catálogo maestro') { if (c.catPor && cols) { var fe = cols.map(function (x) { return x === c ? '' : SG.ejemplo(x, cols); }); return valsCol(cols, c, fe)[0] || ''; } return catVals(c.cat)[0] || ''; } return ''; };
  // EX-0a · DEC-323: error de la fórmula de una columna Cálculo ('' si está bien). Solo claves de columnas Número o Moneda de la misma fila (no la propia),
  // números, + − × ÷ / * y paréntesis (la sintaxis de SiriusFormula, sin SUMA ni otras funciones).
  SG.errorFormula = function (c, cols) { var f = String((c && c.f) || '').trim(), FX = window.SiriusFormula, L = cols || [];
    if (!f) return 'Escribe la fórmula de la fila';
    var sinClaves = f.replace(/\{[^}]*\}/g, ' 0 ');
    if (/\}\s*\./.test(f) || /[A-Za-zÁÉÍÓÚÑáéíóúñ_]/.test(sinClaves)) return 'Usa solo claves de la fila, números, + − × ÷ y paréntesis (sin SUMA ni otras funciones)';
    if (FX && !FX.valida(f)) return 'La fórmula no se puede leer: revisa las llaves, los operadores y los paréntesis';
    var ks = FX ? FX.claves(f) : (f.match(/\{[^}]*\}/g) || []).map(function (x) { return x.slice(1, -1).trim(); });
    if (!ks.length) return 'Usa al menos una clave de la fila, por ejemplo {' + ((L.filter(function (x) { return x.t === 'Número' || x.t === 'Moneda'; })[0] || {}).k || 'cantidad') + '}';
    for (var i = 0; i < ks.length; i++) { var k = ks[i], x = L.filter(function (y) { return y.k === k; })[0];
      if (k === c.k) return 'La fórmula no puede usar su propia clave {' + k + '}';
      if (!x) return 'No existe la columna {' + k + '} en esta grilla';
      if (x.t !== 'Número' && x.t !== 'Moneda') return '{' + k + '} es de tipo ' + x.t + ': usa columnas de Número o Moneda'; }
    return ''; };
  // RG-3f: el nombre de una columna sin su definición de opciones («Estado (opción única: A ¦ B)», «Agente (PQS, CO2)» o «(selección múltiple: …)» → el nombre);
  // una unidad entre paréntesis («Capacidad (lb)», «Monto (USD)») se queda. Paréntesis anidados en las opciones se respetan.
  SG.nombreCol = function (l) { var s = String(l == null ? '' : l).trim(); if (s.charAt(s.length - 1) !== ')') return s; var dep = 0, i = s.length - 1;
    for (; i >= 0; i--) { var ch = s.charAt(i); if (ch === ')') dep++; else if (ch === '(') { dep--; if (dep === 0) break; } } if (i <= 0) return s;
    var par = s.slice(i + 1, -1).trim(); return /^(opci[oó]n [uú]nica|selecci[oó]n m[uú]ltiple)\s*:/i.test(par) || /[,¦]/.test(par) ? s.slice(0, i).trim() : s; };
  window.SiriusGrilla = SG;

  function SiriusGrillaEditor(props) {
    var R = window.React, h = R.createElement, NS = window.AseguradoraDelSurDesignSystem_4fbf29 || {}, ro = !!props.ro, why = props.roWhy || 'Solo lectura';
    var campo = props.campo || {}, pre = props.prefijo || '', M = SG.tipar(campo, pre);
    var ds = R.useState({}), drafts = ds[0], setDrafts = ds[1], dg = R.useState(null), drag = dg[0], setDrag = dg[1];
    var nl = R.useState(''), nuevo = nl[0], setNuevo = nl[1], nt = R.useState('Texto'), nuevoT = nt[0], setNuevoT = nt[1], nf = R.useState(''), nuevaFila = nf[0], setNuevaFila = nf[1];
    var uid = 'gr-' + String(campo.key || campo.k || 'x').replace(/\W+/g, '');
    var emit = function (fn) { if (ro) return; var m = SG.tipar(campo, pre); fn(m); if (props.onChange) props.onChange(SG.patch(m)); };
    var setCol = function (i, p) { emit(function (m) { Object.assign(m.cols[i], p); }); };
    var mover = function (i, d) { emit(function (m) { var j = i + d; if (j < 0 || j >= m.cols.length) return; var t = m.cols[i]; m.cols[i] = m.cols[j]; m.cols[j] = t; }); };
    var moverA = function (i, j) { emit(function (m) { if (i === j) return; var c = m.cols.splice(i, 1)[0]; m.cols.splice(j, 0, c); }); };
    var quitar = function (i) { emit(function (m) { m.cols.splice(i, 1); }); };
    var agregar = function () { var l = nuevo.trim(); if (!l) return; emit(function (m) { m.cols.push(C0({ l: l, k: SG.claveUnica(m.cols, pre + slug(l)), t: nuevoT, opts: nuevoT === 'Lista propia' ? ['Opción 1', 'Opción 2'] : [], cat: nuevoT === 'Catálogo maestro' ? 'piezas' : '' }, nuevoT === 'Cálculo' ? { f: '', fmt: 'Moneda' } : {})); }); setNuevo(''); setNuevoT('Texto'); };
    var setFilas = function (p) { emit(function (m) { Object.assign(m.filas, p); }); };
    var filaOp = function (fn) { emit(function (m) { fn(m.filas.lista); }); };
    // ---- estilos
    var lbl = { fontSize: 12, fontWeight: 700, color: 'var(--text-strong)' }, inp = { width: '100%', height: 36, padding: '0 8px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: ro ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', boxSizing: 'border-box' };
    var mini = function (label, aria, on, dis, disWhy, danger) { return h('button', { type: 'button', 'aria-label': aria, title: dis ? disWhy : aria, 'aria-disabled': dis ? 'true' : undefined, onClick: function () { if (!dis) on(); }, style: { height: 30, padding: '0 10px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', cursor: dis ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, color: dis ? 'var(--text-muted)' : danger ? 'var(--color-danger)' : 'var(--text-link)', opacity: dis ? 0.6 : 1 } }, label); };
    var campoTxt = function (id, label, val, on, extra) { return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('label', { htmlFor: id, style: lbl }, label), h('input', Object.assign({ id: id, type: 'text', value: val == null ? '' : String(val), disabled: ro, onChange: function (e) { on(e.target.value); }, style: inp }, extra || {}))); };
    var campoSel = function (id, label, val, opts, on) { return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('label', { htmlFor: id, style: lbl }, label), h('select', { id: id, value: val, disabled: ro, onChange: function (e) { on(e.target.value); }, style: inp }, opts.map(function (o) { var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return h('option', { key: v, value: v }, l); }))); };
    var monto = function (id, label, val, on) { var SM = window.SiriusMonto; return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } }, h('label', { htmlFor: id, style: lbl }, label), SM ? h(SM, { id: id, value: val === '' || val == null ? null : Number(val), onChange: function (n) { on(n == null ? '' : String(n)); }, disabled: ro, alto: 36 }) : h('input', { id: id, type: 'text', value: val, disabled: ro, onChange: function (e) { on(e.target.value); }, style: inp })); };
    // ---- columnas
    // EX-0a · DEC-323: casillas de la columna (como «Obligatoria») y la fórmula de la fila de una columna Cálculo.
    var casilla = function (id, label, checked, on, titulo) { return h('label', { key: id, htmlFor: id, title: titulo || undefined, style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-strong)', cursor: ro ? 'default' : 'pointer' } }, h('input', { id: id, type: 'checkbox', checked: !!checked, disabled: ro, onChange: on, style: { width: 16, height: 16, accentColor: 'var(--cyan-700)' } }), label); };
    var cambiarTipo = function (i, c, v) { var p = { t: v, opts: v === 'Lista propia' && !(c.opts || []).length ? ['Opción 1', 'Opción 2'] : c.opts, cat: v === 'Catálogo maestro' && !c.cat ? 'piezas' : c.cat, def: '', min: '', max: '', dec: '', fmt: '' };
      if (v === 'Cálculo') Object.assign(p, { req: false, f: c.f || '', fmt: 'Moneda' }); else if ('f' in c) p.f = '';
      if (v !== 'Catálogo maestro' && c.catPor) p.catPor = undefined; /* AV-2 */ if (v !== 'Sí/No' && c.exime) p.exime = false; if (v !== 'Lista propia' && v !== 'Catálogo maestro' && c.otro) p.otro = false; setCol(i, p); };
    var marcarExime = function (i, c) { emit(function (m) { var on = !c.exime; m.cols.forEach(function (x, j) { if (j !== i && x.exime) x.exime = false; }); m.cols[i].exime = on; }); };
    var cols = M.cols.map(function (c, i) { var id = uid + '-c' + i, d = drafts[i] || '', calc = c.t === 'Cálculo';
      var valid = [], formulaEl = null;
      if (c.t === 'Texto') valid.push(campoSel(id + '-fmt', 'Formato', c.fmt || 'Ninguno', FMT_TEXTO, function (v) { setCol(i, { fmt: v === 'Ninguno' ? '' : v }); }), campoTxt(id + '-lmax', 'Largo máximo', c.lmax, function (v) { setCol(i, { lmax: v.replace(/\D/g, '') }); }, { inputMode: 'numeric' }));
      if (c.t === 'Número') valid.push(campoTxt(id + '-min', 'Mínimo', c.min, function (v) { setCol(i, { min: v }); }, { inputMode: 'decimal' }), campoTxt(id + '-max', 'Máximo', c.max, function (v) { setCol(i, { max: v }); }, { inputMode: 'decimal' }), campoTxt(id + '-dec', 'Decimales', c.dec, function (v) { setCol(i, { dec: v.replace(/\D/g, '') }); }, { inputMode: 'numeric' }));
      if (c.t === 'Moneda') valid.push(monto(id + '-min', 'Mínimo', c.min, function (v) { setCol(i, { min: v }); }), monto(id + '-max', 'Máximo', c.max, function (v) { setCol(i, { max: v }); }));
      if (c.t === 'Fecha') valid.push(campoSel(id + '-fmt', 'Formato', c.fmt || 'Fecha', FMT_FECHA, function (v) { setCol(i, { fmt: v }); }));
      if (c.t === 'Foto') valid.push(campoTxt(id + '-min', 'Fotos mínimas', c.min, function (v) { setCol(i, { min: v.replace(/\D/g, '') }); }, { inputMode: 'numeric' }));
      if (calc) { var fid = id + '-f', ef = SG.errorFormula(c, M.cols), usables = M.cols.filter(function (x, j) { return j !== i && x.k && (x.t === 'Número' || x.t === 'Moneda'); });
        valid.push(campoSel(id + '-fmt', 'Formato del resultado', c.fmt === 'Número' ? 'Número' : 'Moneda', FMT_CALC, function (v) { setCol(i, { fmt: v }); }));
        formulaEl = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
          h('label', { htmlFor: fid, style: lbl }, 'Fórmula de la fila'),
          h('input', { id: fid, type: 'text', value: c.f || '', disabled: ro, spellCheck: false, autoComplete: 'off', placeholder: usables.length >= 2 ? '{' + usables[0].k + '} × {' + usables[1].k + '}' : '{cantidad} × {valor_unitario}', 'aria-invalid': ef ? 'true' : undefined, 'aria-describedby': (ef ? fid + '-err ' : '') + fid + '-ayuda', onChange: function (e) { setCol(i, { f: e.target.value }); }, style: Object.assign({}, inp, { fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: 13 }, ef ? { borderColor: 'var(--color-danger)' } : {}) }),
          ef ? h('span', { id: fid + '-err', 'data-grilla-formula-error': '', style: { fontSize: 12, fontWeight: 700, color: 'var(--color-danger)', lineHeight: 1.3 } }, ef) : null,
          h('div', { id: fid + '-ayuda', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 } },
            h('span', null, usables.length ? 'Claves que puede usar:' : 'Agrega primero una columna de Número o Moneda para usarla en la fórmula.'),
            usables.map(function (x) { return h('button', { key: x.k, type: 'button', title: ro ? why : 'Agregar {' + x.k + '} (' + x.l + ') a la fórmula', 'aria-label': 'Agregar {' + x.k + '} (' + x.l + ') a la fórmula', 'aria-disabled': ro ? 'true' : undefined, onClick: function () { if (!ro) setCol(i, { f: (String(c.f || '').replace(/\s+$/, '') + (String(c.f || '').trim() ? ' ' : '') + '{' + x.k + '}') }); }, style: { height: 26, padding: '0 8px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)', background: '#FFFFFF', cursor: ro ? 'not-allowed' : 'pointer', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: 12, color: 'var(--text-link)', whiteSpace: 'nowrap' } }, '{' + x.k + '}'); }),
            h('span', null, 'Operadores + − × ÷ y paréntesis. El resultado se redondea a 2 decimales y queda vacío si falta un dato.'))); }
      var defEl = c.t === 'Foto' || c.fila || calc ? null : c.t === 'Moneda' ? monto(id + '-def', 'Valor por defecto', c.def, function (v) { setCol(i, { def: v }); }) :
        c.t === 'Sí/No' ? campoSel(id + '-def', 'Valor por defecto', c.def || '', [['', 'Sin valor'], 'Sí', 'No'], function (v) { setCol(i, { def: v }); }) :
        c.t === 'Lista propia' ? campoSel(id + '-def', 'Valor por defecto', c.def || '', [['', 'Sin valor']].concat(c.opts || []), function (v) { setCol(i, { def: v }); }) :
        c.t === 'Catálogo maestro' ? campoSel(id + '-def', 'Valor por defecto', c.def || '', [['', 'Sin valor']].concat(valsTodas(c)), function (v) { setCol(i, { def: v }); }) :
        campoTxt(id + '-def', 'Valor por defecto', c.def, function (v) { setCol(i, { def: v }); }, { placeholder: c.t === 'Fecha' ? 'DD/MM/AAAA' : '' });
      var opciones = c.t === 'Lista propia' ? h('div', { role: 'group', 'aria-label': 'Opciones de ' + (c.l || 'la columna'), style: { display: 'flex', flexDirection: 'column', gap: 6 } },
        h('span', { style: lbl }, 'Opciones de la lista'),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, (c.opts || []).map(function (o, oi) { return h('span', { key: oi, style: { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 4px 2px 10px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)', fontSize: 13, color: 'var(--text-strong)' } }, o,
          h('button', { type: 'button', 'aria-label': 'Quitar la opción ' + o, title: ro ? why : 'Quitar la opción ' + o, 'aria-disabled': ro ? 'true' : undefined, onClick: function () { if (!ro) setCol(i, { opts: c.opts.filter(function (_, j) { return j !== oi; }) }); }, style: { width: 24, height: 24, border: 'none', borderRadius: '50%', background: 'transparent', cursor: ro ? 'not-allowed' : 'pointer', color: 'var(--text-muted)', fontSize: 15 } }, '×')); })),
        h('div', { style: { display: 'flex', gap: 6 } }, h('input', { type: 'text', 'aria-label': 'Nueva opción de ' + (c.l || 'la columna'), placeholder: 'Nueva opción', value: d, disabled: ro, onChange: function (e) { var v = e.target.value; setDrafts(function (x) { var y = Object.assign({}, x); y[i] = v; return y; }); }, onKeyDown: function (e) { if (e.key === 'Enter' && d.trim()) { e.preventDefault(); setCol(i, { opts: (c.opts || []).concat(d.trim()) }); setDrafts(function (x) { var y = Object.assign({}, x); y[i] = ''; return y; }); } }, style: Object.assign({}, inp, { flex: 1 }) }),
          mini('Agregar', 'Agregar la opción a ' + (c.l || 'la columna'), function () { if (!d.trim()) return; setCol(i, { opts: (c.opts || []).concat(d.trim()) }); setDrafts(function (x) { var y = Object.assign({}, x); y[i] = ''; return y; }); }, ro || !d.trim(), ro ? why : 'Escribe la opción'))) : null;
      var catalogo = c.t === 'Catálogo maestro' ? campoSel(id + '-cat', 'Catálogo maestro', c.cat || 'piezas', cats(), function (v) { setCol(i, { cat: v, def: '' }); }) : null;
      // AV-2 · SQL 140: «Catálogo según otra columna»: la columna (de esta misma grilla) y un catálogo por cada valor de esa columna.
      var catPorEl = null, resCP = c.t === 'Catálogo maestro' ? SG.resumenCatPor(M.cols, c) : '';
      if (c.t === 'Catálogo maestro') { var pp = c.catPor || null, otras = M.cols.filter(function (x, j) { return j !== i && !x.fila && (x.t === 'Lista propia' || x.t === 'Sí/No' || x.t === 'Catálogo maestro'); }), colP = pp ? M.cols.filter(function (x) { return x.k === pp.col; })[0] : null, valsP = colP ? SG.valoresDe(colP) : [];
        catPorEl = h('div', { role: 'group', 'aria-label': 'Catálogo según otra columna de ' + (c.l || 'la columna'), 'data-grilla-catpor-editor': c.k, style: { display: 'flex', flexDirection: 'column', gap: 8, padding: 10, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)' } },
          campoSel(id + '-cpor', 'Catálogo según otra columna', pp ? pp.col : '', [['', 'Ninguna: siempre el mismo catálogo']].concat(otras.map(function (x) { return [x.k, x.l || x.k]; })), function (v) { if (!v) { setCol(i, { catPor: undefined }); return; } var d0 = M.cols.filter(function (x) { return x.k === v; })[0], o = {}; SG.valoresDe(d0).forEach(function (x) { o[x] = c.cat || 'piezas'; }); setCol(i, { catPor: { col: v, valores: o } }); }),
          pp ? h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 10 } }, (valsP.length ? valsP : Object.keys(pp.valores || {})).map(function (vp) { return campoSel(id + '-cpor-' + slug(vp), 'Si ' + (colP ? (colP.l || colP.k) : pp.col) + ' es «' + vp + '»', (pp.valores || {})[vp] || c.cat || 'piezas', cats(), function (v) { var o = Object.assign({}, pp.valores || {}); o[vp] = v; setCol(i, { catPor: { col: pp.col, valores: o }, def: '' }); }); })) : null,
          h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, pp ? (colP ? 'Sin valor en «' + (colP.l || colP.k) + '», la lista es la de «Catálogo maestro». Si cambia ese valor, la pieza que ya no está en la lista nueva se limpia.' : 'La columna «' + pp.col + '» ya no existe en esta grilla: se usa «Catálogo maestro».') : 'Elige la columna de la que depende: cada valor de esa columna tiene su propio catálogo.')); }
      return h('li', { key: c.k + i, draggable: !ro, onDragStart: function (e) { setDrag(i); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); } catch (er) {} }, onDragOver: function (e) { if (drag != null) e.preventDefault(); }, onDrop: function (e) { e.preventDefault(); if (drag != null) moverA(drag, i); setDrag(null); }, onDragEnd: function () { setDrag(null); },
        style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, padding: 12, border: '1px solid ' + (drag === i ? 'var(--color-brand)' : 'var(--border-subtle)'), borderRadius: 'var(--radius-sm)', background: '#FFFFFF' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
          h('span', { 'aria-hidden': 'true', title: ro ? '' : 'Arrastra para reordenar', style: { cursor: ro ? 'default' : 'grab', color: 'var(--text-muted)', fontSize: 16, lineHeight: 1 } }, '⋮⋮'),
          h('strong', { style: { fontSize: 14, color: 'var(--text-strong)' } }, (i + 1) + '. ' + (c.l || 'Sin etiqueta')),
          h('code', { title: 'La clave no cambia después de crear la columna', style: { fontSize: 12, color: 'var(--text-muted)', fontFamily: 'ui-monospace, Menlo, Consolas, monospace' } }, c.k),
          c.fila ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, '· Nombre de la fila') : null,
          calc ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, '· Se calcula') : null,
          resCP ? h('span', { 'data-grilla-catpor': c.k, style: { fontSize: 12, color: 'var(--text-muted)' } }, '· ' + resCP) : null,
          c.insp ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, '· Solo en la inspección') : null,
          c.exime ? h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, '· Con «No» libera la fila') : null,
          h('span', { style: { flex: 1 } }),
          mini('Subir', 'Subir la columna ' + c.l, function () { mover(i, -1); }, ro || i === 0, ro ? why : 'Ya es la primera'),
          mini('Bajar', 'Bajar la columna ' + c.l, function () { mover(i, 1); }, ro || i === M.cols.length - 1, ro ? why : 'Ya es la última'),
          mini('Quitar', 'Quitar la columna ' + c.l, function () { quitar(i); }, ro || M.cols.length <= 1, ro ? why : 'La grilla necesita al menos una columna', true)),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 10 } },
          campoTxt(id + '-l', 'Etiqueta', c.l, function (v) { setCol(i, { l: v }); }),
          c.fila ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('span', { style: lbl }, 'Tipo'), h('span', { style: { fontSize: 14, color: 'var(--text-body)', paddingTop: 8 } }, 'Texto · toma el nombre de la fila fija')) : campoSel(id + '-t', 'Tipo', c.t, TIPOS, function (v) { cambiarTipo(i, c, v); })),
        c.fila ? null : h('div', { role: 'group', 'aria-label': 'Propiedades de ' + (c.l || 'la columna'), style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 20px' } },
          calc ? null : casilla(id + '-req', 'Obligatoria', c.req, function () { setCol(i, { req: !c.req }); }),
          c.t === 'Lista propia' || c.t === 'Catálogo maestro' ? casilla(id + '-otro', 'Acepta «Otro» con texto', c.otro, function () { setCol(i, { otro: !c.otro }); }, 'Agrega la opción «Otro» con un texto: el valor queda «Otro: texto»') : null,
          casilla(id + '-insp', 'Solo en la inspección', c.insp, function () { setCol(i, { insp: !c.insp }); }, 'La columna no aparece en la Nueva solicitud'),
          c.t === 'Sí/No' ? casilla(id + '-exime', 'Si es No, libera la fila', c.exime, function () { marcarExime(i, c); }, 'Con «No» las demás columnas obligatorias de la fila dejan de serlo y sus cálculos dan 0. Solo una columna por grilla.') : null),
        opciones, catalogo, catPorEl, formulaEl,
        valid.length ? h('div', { role: 'group', 'aria-label': 'Validaciones de ' + c.l, style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(120px,1fr))', gap: 10 } }, valid) : null,
        defEl); });
    var colsSec = h('section', { 'aria-labelledby': uid + '-ct', style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      h('h4', { id: uid + '-ct', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Columnas · ' + M.cols.length),
      h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, ro ? why : 'Arrastra una columna o usa Subir y Bajar para cambiar el orden. La clave lleva el prefijo ' + (pre || 'de la plantilla') + ' y no cambia después de crear.'),
      h('ol', { style: { margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 } }, cols),
      ro ? null : h('div', { role: 'group', 'aria-label': 'Agregar columna', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 8, alignItems: 'end', padding: 12, border: '1.5px dashed var(--border-default)', borderRadius: 'var(--radius-sm)' } },
        campoTxt(uid + '-nl', 'Nueva columna', nuevo, setNuevo, { placeholder: 'Etiqueta', onKeyDown: function (e) { if (e.key === 'Enter') { e.preventDefault(); agregar(); } } }),
        campoSel(uid + '-nt', 'Tipo', nuevoT, TIPOS, setNuevoT),
        mini('Agregar columna', 'Agregar columna', agregar, !nuevo.trim(), 'Escribe la etiqueta de la columna')));
    // ---- filas
    var F = M.filas, fijas = F.modo === 'fijas';
    var filasSec = h('section', { 'aria-labelledby': uid + '-ft', style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      h('h4', { id: uid + '-ft', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Filas'),
      h('div', { role: 'radiogroup', 'aria-label': 'Tipo de filas', style: { display: 'flex', flexDirection: 'column', gap: 6 } }, [['libres', 'Libres', 'El inspector las agrega, con mínimo y máximo'], ['fijas', 'Fijas', 'Lista definida aquí (por ejemplo, los componentes)']].map(function (o) {
        return h('label', { key: o[0], style: { display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, color: 'var(--text-strong)', cursor: ro ? 'default' : 'pointer' } }, h('input', { type: 'radio', name: uid + '-modo', checked: F.modo === o[0], disabled: ro, onChange: function () { setFilas({ modo: o[0], lista: o[0] === 'fijas' && !F.lista.length ? ['Fila 1'] : F.lista }); }, style: { marginTop: 3 } }), h('span', null, h('strong', null, o[1]), h('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)' } }, o[2]))); })),
      fijas ? h('ol', { style: { margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, F.lista.map(function (r, ri) {
        return h('li', { key: ri, style: { listStyle: 'none', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
          h('input', { type: 'text', 'aria-label': 'Fila ' + (ri + 1), value: r, disabled: ro, onChange: function (e) { var v = e.target.value; filaOp(function (L) { L[ri] = v; }); }, style: Object.assign({}, inp, { flex: '1 1 160px', width: 'auto' }) }),
          mini('Subir', 'Subir la fila ' + r, function () { filaOp(function (L) { var t = L[ri]; L[ri] = L[ri - 1]; L[ri - 1] = t; }); }, ro || ri === 0, ro ? why : 'Ya es la primera'),
          mini('Bajar', 'Bajar la fila ' + r, function () { filaOp(function (L) { var t = L[ri]; L[ri] = L[ri + 1]; L[ri + 1] = t; }); }, ro || ri === F.lista.length - 1, ro ? why : 'Ya es la última'),
          mini('Quitar', 'Quitar la fila ' + r, function () { filaOp(function (L) { L.splice(ri, 1); }); }, ro || F.lista.length <= 1, ro ? why : 'Deja al menos una fila o cambia a filas libres', true)); })) :
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 10 } }, campoTxt(uid + '-fmin', 'Mínimo de filas', F.min, function (v) { setFilas({ min: v.replace(/\D/g, '') }); }, { inputMode: 'numeric' }), campoTxt(uid + '-fmax', 'Máximo de filas', F.max, function (v) { setFilas({ max: v.replace(/\D/g, '') }); }, { inputMode: 'numeric', placeholder: 'Sin máximo' })),
      fijas && !ro ? h('div', { style: { display: 'flex', gap: 6 } }, h('input', { type: 'text', 'aria-label': 'Nueva fila', placeholder: 'Nueva fila', value: nuevaFila, onChange: function (e) { setNuevaFila(e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter' && nuevaFila.trim()) { e.preventDefault(); filaOp(function (L) { L.push(nuevaFila.trim()); }); setNuevaFila(''); } }, style: Object.assign({}, inp, { flex: 1 }) }),
        mini('Agregar fila', 'Agregar fila', function () { filaOp(function (L) { L.push(nuevaFila.trim()); }); setNuevaFila(''); }, !nuevaFila.trim(), 'Escribe el nombre de la fila')) : null);
    // ---- vista previa
    var celda = function (c, ri, filaNombre) { var ej = SG.ejemplo(c, M.cols), aria = (c.l || 'Columna') + (filaNombre ? ' · ' + filaNombre : '') + ' (vista previa)', base = { height: 32, padding: '0 6px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-subtle)', fontFamily: 'var(--font-brand)', fontSize: 13, color: 'var(--text-strong)', width: '100%', boxSizing: 'border-box', minWidth: 90 };
      if (c.fila) return h('strong', { style: { fontSize: 13, color: 'var(--text-strong)', whiteSpace: 'nowrap' } }, filaNombre || 'Fila');
      if (c.t === 'Cálculo') return h('span', { 'aria-label': aria + ' · se calcula', style: Object.assign({}, base, { display: 'inline-flex', alignItems: 'center', color: 'var(--text-muted)', fontStyle: 'italic' }) }, 'Se calcula');
      if (c.t === 'Foto') return h('span', { 'aria-label': aria, role: 'img', style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 32, border: '1px dashed var(--border-default)', borderRadius: 6, color: 'var(--text-muted)', fontSize: 11 } }, 'Foto');
      if (c.t === 'Moneda' && window.SiriusMonto) return h(window.SiriusMonto, { ariaLabel: aria, value: c.def !== '' && c.def != null ? Number(c.def) : 1200, disabled: true, alto: 32 });
      if (['Sí/No', 'Lista propia', 'Catálogo maestro'].indexOf(c.t) >= 0) { var ops = c.t === 'Sí/No' ? ['Sí', 'No'] : c.t === 'Lista propia' ? (c.opts || []) : c.catPor ? valsCol(M.cols, c, M.cols.map(function (x) { return x === c ? '' : SG.ejemplo(x, M.cols); })) : catVals(c.cat); return h('select', { 'aria-label': aria, disabled: true, value: ej || '', style: base }, [h('option', { key: '_', value: '' }, 'Selecciona')].concat(ops.slice(0, 30).map(function (o) { return h('option', { key: o, value: o }, o); }))); }
      return h('input', { type: 'text', 'aria-label': aria, disabled: true, value: ej || '', placeholder: c.t === 'Fecha' ? 'DD/MM/AAAA' : c.t === 'Número' ? '0' : 'Texto', style: base }); };
    var filasPrev = fijas ? F.lista.slice(0, 4) : [''];
    var prev = h('section', { 'aria-labelledby': uid + '-pt', style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      h('h4', { id: uid + '-pt', style: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Vista previa · como la ve el inspector'),
      h('div', { tabIndex: 0, role: 'region', 'aria-label': 'Vista previa de ' + (campo.label || campo.l || 'la grilla'), style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
        h('table', { style: { borderCollapse: 'collapse', width: '100%' } },
          h('thead', null, h('tr', null, M.cols.map(function (c, i) { return h('th', { key: i, scope: 'col', style: { textAlign: 'left', padding: '6px 8px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap' } }, (c.l || 'Sin etiqueta') + (c.req && c.t !== 'Cálculo' ? ' *' : ''), c.t === 'Cálculo' ? h('span', { style: { display: 'block', fontWeight: 400, fontSize: 11 } }, 'Se calcula') : null); }))),
          h('tbody', null, filasPrev.map(function (fn, ri) { return h('tr', { key: ri }, M.cols.map(function (c, i) { return h('td', { key: i, style: { padding: '6px 8px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'middle' } }, celda(c, ri, fn)); })); })))),
      h('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, fijas ? F.lista.length + (F.lista.length === 1 ? ' fila fija' : ' filas fijas') + (F.lista.length > 4 ? ' · se muestran 4' : '') : 'Filas libres · fila de ejemplo · el inspector usa «Agregar fila»' + (F.min ? ' · mínimo ' + F.min : '') + (F.max ? ' · máximo ' + F.max : '')));
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } }, colsSec, filasSec, prev);
  }
  window.SiriusGrillaEditor = SiriusGrillaEditor;
})();

// ---------- Etapa 8b · validaciones de las columnas en la captura y en el informe ----------
// Las mismas reglas del constructor (tipo, obligatoria, mínimo, máximo, decimales, largo, formato y opciones o catálogo) se aplican a cada celda.
// Los valores de la grilla son filas de celdas en el orden de las columnas: [[v0, v1, ...], ...].
(function () {
  var SG = window.SiriusGrilla; if (!SG || SG.validar) return;
  var vacio = function (v, c) { return c && c.t === 'Foto' ? !v : v == null || String(v).trim() === ''; };
  var numero = function (v) { if (typeof v === 'number') return v; var s = String(v).trim(); if (!/^-?[\d.,]+$/.test(s)) return null; var C = window.SIRIUS_COMPANIA; if (C && C.leerMonto) { var n = C.leerMonto(s); if (n != null) return n; } var x = Number(s.replace(/\./g, '').replace(',', '.')); return isNaN(x) ? null : x; };
  var decs = function (v) { var s = String(v).trim(), d = Math.max(s.lastIndexOf(','), s.lastIndexOf('.')); if (typeof v === 'number') { var t = String(v); return t.indexOf('.') < 0 ? 0 : t.length - t.indexOf('.') - 1; } return d < 0 ? 0 : s.length - d - 1; };
  var miles = function (n) { var C = window.SIRIUS_COMPANIA; return C && C.formatoMonto ? C.formatoMonto(Number(n)) : String(n); };
  var fechaOk = function (s, conHora) { var m = (conHora ? /^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)$/ : /^(\d\d)\/(\d\d)\/(\d{4})$/).exec(String(s).trim()); if (!m) return false; var d = new Date(+m[3], +m[2] - 1, +m[1]); if (d.getDate() !== +m[1] || d.getMonth() !== +m[2] - 1) return false; return !conHora || (+m[4] < 24 && +m[5] < 60); };
  var FMT = { 'Mayúsculas': [function (s) { return s === s.toUpperCase(); }, 'Escribe en mayúsculas'], 'Placa': [function (s) { return /^[A-Z]{3}-?\d{3,4}$/.test(s); }, 'Placa inválida (ABC-1234)'],
    'Número de serie o chasis': [function (s) { var P = (((window.SIRIUS_EQUIPOS || {}).identificacion || {}).pin || {}).patron || '^[A-Z0-9-]{4,30}$'; return new RegExp(P).test(s); }, 'Solo mayúsculas, letras, números y guion (4 a 30 caracteres)'],
    'Medida de neumático (205/55 R16)': [function (s) { return /^\d{3}\/\d{2} ?R\d{2}$/i.test(s); }, 'Medida inválida (205/55 R16)'], 'Correo': [function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }, 'Correo inválido'] };
  // Error de una celda ('' si está bien). obligatorios: también marca las obligatorias vacías.
  SG.errorCelda = function (c, v, obligatorios, row, cols) {
    if (c.fila || c.t === 'Cálculo') return ''; // EX-0a: una columna Cálculo no se escribe: nunca da error
    if (vacio(v, c)) return c.req && obligatorios ? 'Obligatorio' : '';
    var t = c.t, s = String(v).trim();
    if (t === 'Número' || t === 'Moneda') { var n = numero(v); if (n == null) return t === 'Moneda' ? 'Escribe un monto válido' : 'Escribe un número';
      if (t === 'Número' && c.dec !== '' && c.dec != null && decs(v) > Number(c.dec)) return Number(c.dec) === 0 ? 'Sin decimales' : 'Hasta ' + c.dec + (Number(c.dec) === 1 ? ' decimal' : ' decimales');
      if (c.min !== '' && c.min != null && n < Number(c.min)) return 'Mínimo ' + (t === 'Moneda' ? miles(c.min) : String(c.min).replace('.', ','));
      if (c.max !== '' && c.max != null && n > Number(c.max)) return 'Máximo ' + (t === 'Moneda' ? miles(c.max) : String(c.max).replace('.', ','));
      return ''; }
    if (t === 'Fecha') return fechaOk(s, c.fmt === 'Fecha y hora') ? '' : c.fmt === 'Fecha y hora' ? 'Fecha y hora inválidas (DD/MM/AAAA HH:MM)' : 'Fecha inválida (DD/MM/AAAA)';
    if (t === 'Sí/No') return s === 'Sí' || s === 'No' ? '' : 'Elige Sí o No';
    if (t === 'Lista propia' && c.otro && /^Otro(\s*:|$)/.test(s)) return /^Otro\s*:\s*\S/.test(s) ? '' : 'Escribe cuál';
    if (t === 'Lista propia') { var L = c.opts || [], vs = c.multiple ? s.split(/\s*,\s*/) : [s]; return vs.every(function (x) { return L.indexOf(x) >= 0; }) ? '' : 'No está en la lista: ' + L.join(', '); }
    if (t === 'Catálogo maestro' && c.otro && /^Otro(\s*:|$)/.test(s)) return /^Otro\s*:\s*\S/.test(s) ? '' : 'Escribe cuál'; // EX-0a · DEC-323
    if (t === 'Catálogo maestro') { var cid = SG.catDe(cols, c, row); return SG.catVals(cid).indexOf(s) >= 0 ? '' : 'No está en el catálogo ' + (SG.CATS.find(function (x) { return x[0] === cid; }) || ['', ''])[1]; } // AV-2: el de la ubicación (catPor)
    if (t === 'Foto') { var k = typeof v === 'number' ? v : v ? 1 : 0; return c.min && k < Number(c.min) ? 'Mínimo ' + c.min + (Number(c.min) === 1 ? ' foto' : ' fotos') : ''; }
    if (c.lmax && s.length > Number(c.lmax)) return 'Máximo ' + c.lmax + ' caracteres';
    var f = FMT[c.fmt]; if (f && !f[0](s)) return f[1];
    return ''; };
  // Valida toda la grilla: { celdas: { 'fila-col': error }, filas: error de cantidad, lista: [{ fila, col, texto }], total }.
  // EX-0a · DEC-323: en una fila con la columna «exime» en «No», las demás columnas obligatorias dejan de serlo.
  SG.validar = function (m, valores, obligatorios) { var out = { celdas: {}, filas: '', lista: [], total: 0 }, F = m.filas || {}, V = valores || [], ex = SG.colExime(m);
    V.forEach(function (row, ri) { var libre = SG.libre(m, row); m.cols.forEach(function (c, ci) { var e = SG.errorCelda(c, row[ci], obligatorios && !(libre && ci !== ex), row, m.cols); if (e) { out.celdas[ri + '-' + ci] = e; out.lista.push({ fila: ri, col: ci, texto: e }); } }); });
    if (F.modo !== 'fijas') { if (F.min && V.length < Number(F.min)) out.filas = 'Agrega al menos ' + F.min + (Number(F.min) === 1 ? ' fila' : ' filas'); else if (F.max && V.length > Number(F.max)) out.filas = 'Máximo ' + F.max + ' filas'; }
    out.total = out.lista.length + (out.filas ? 1 : 0); return out; };
  // Filas iniciales de la captura: las fijas con su nombre; las libres con el mínimo (vacías salvo el valor por defecto).
  SG.inicial = function (m) { var F = m.filas || {}, una = function (nombre) { return m.cols.map(function (c) { return c.fila ? nombre : c.def !== '' && c.def != null ? (c.t === 'Moneda' || c.t === 'Número' ? Number(c.def) : c.def) : c.t === 'Foto' ? false : ''; }); };
    if (F.modo === 'fijas') return (F.lista || []).map(una); var n = Number(F.min) || 0, out = []; for (var i = 0; i < n; i++) out.push(una('')); return out; };
  // ---------- EX-0a · DEC-323: cálculo por fila, total y columnas de la solicitud ----------
  var redondear = function (x) { return Math.round((x + Number.EPSILON) * 100) / 100; };
  SG.colExime = function (m) { var L = (m && m.cols) || []; for (var i = 0; i < L.length; i++) if (L[i].exime && L[i].t === 'Sí/No') return i; return -1; };
  // ¿La fila queda libre? (su columna «exime» dice «No»)
  SG.libre = function (m, fila) { var ex = SG.colExime(m); return ex >= 0 && String((fila || [])[ex] == null ? '' : fila[ex]).trim() === 'No'; };
  // La fila con sus columnas Cálculo resueltas (número redondeado a 2 decimales, '' si falta un dato, 0 si la fila está libre). No cambia la fila recibida.
  // op.defectos (EX-0b, solicitud): una columna Número o Moneda vacía con valor por defecto vale ese valor (la cantidad vacía vale 1).
  SG.calcular = function (m, fila, op) { var cols = (m && m.cols) || [], r = (fila || []).slice(), FX = window.SiriusFormula, libre = SG.libre(m, r), dfx = !!(op && op.defectos);
    cols.forEach(function (c, ci) { if (c.t !== 'Cálculo') return; if (libre) { r[ci] = 0; return; }
      var n = FX && c.f ? FX.evaluar(c.f, { valor: function (k) { var j = -1; cols.forEach(function (x, jj) { if (j < 0 && x.k === k) j = jj; }); if (j < 0 || j === ci) return null; var v = r[j]; if ((v == null || String(v).trim() === '') && dfx && cols[j].def !== '' && cols[j].def != null && (cols[j].t === 'Número' || cols[j].t === 'Moneda')) v = cols[j].def; if (v == null || String(v).trim() === '') return null; return numero(v); } }) : null;
      r[ci] = n == null ? '' : redondear(n); });
    return r; };
  // Suma de la PRIMERA columna Cálculo (las filas libres y las que no tienen resultado suman 0). null si la grilla no tiene columna Cálculo.
  SG.total = function (m, filas, op) { var cols = (m && m.cols) || [], ix = -1; cols.forEach(function (c, i) { if (ix < 0 && c.t === 'Cálculo') ix = i; }); if (ix < 0) return null;
    return redondear((filas || []).reduce(function (s, f) { var x = SG.calcular(m, f, op)[ix]; return s + (typeof x === 'number' && isFinite(x) ? x : 0); }, 0)); };
  // Columnas que pide la Nueva solicitud: sin las de «Solo en la inspección» ni las de Foto.
  SG.columnasSolicitud = function (m) { return ((m && m.cols) || []).filter(function (c) { return !c.insp && c.t !== 'Foto'; }); };
  // Texto de un resultado: Moneda con el formato de la compañía; Número con sus separadores y hasta 2 decimales; '' si no hay resultado.
  SG.fmtCalc = function (c, n) { if (n === '' || n == null || isNaN(n)) return ''; var C = window.SIRIUS_COMPANIA;
    if (c && c.fmt === 'Número') { var mo = (C && C.moneda) || { separadorMiles: '.', separadorDecimal: ',' }, d = Math.round(n * 100) % 100 ? 2 : 0, p = Math.abs(n).toFixed(d).split('.');
      return (n < 0 ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, mo.separadorMiles) + (d ? mo.separadorDecimal + p[1] : ''); }
    return miles(n); };
  // ---------- EX-0b · DEC-322 · DEC-323: la grilla en la Nueva solicitud ----------
  var VACIAS = { opts: [], cat: '', min: '', max: '', dec: '', fmt: '', lmax: '', def: '', fila: false }, conVacias = function (L) { return L.map(function (c) { var r = JSON.parse(JSON.stringify(c)); Object.keys(VACIAS).forEach(function (k) { if (!(k in r)) r[k] = JSON.parse(JSON.stringify(VACIAS[k])); }); return r; }); };
  // Las definiciones que publica la base (Vehículos livianos 14, Pesados 4, Motos y Equipo y maquinaria 2): las mismas de las escenas grillaextras y grillaimpl.
  SG.DEF_SOLICITUD = {
    veh_extras: { key: 'veh_extras', label: 'Extras', formulario: 'Vehículos livianos', colsT: conVacias([{"k":"veh_extra","l":"Extra","t":"Catálogo maestro","cat":"extras","req":true,"otro":true},{"k":"veh_marca","l":"Marca","t":"Texto","req":true},{"k":"veh_modelo","l":"Modelo","t":"Texto"},{"k":"veh_cantidad","l":"Cantidad","t":"Número","dec":"0","def":"1","max":"99","min":"1","req":true},{"k":"veh_valor_unitario","l":"Valor unitario","t":"Moneda","min":"0","req":true},{"f":"{veh_cantidad} × {veh_valor_unitario}","k":"veh_valor_total","l":"Valor total","t":"Cálculo","fmt":"Moneda"},{"k":"veh_lo_tiene","l":"Lo tiene","t":"Sí/No","req":true,"insp":true,"exime":true},{"k":"veh_motivo","l":"Motivo","t":"Lista propia","insp":true,"opts":["Nunca lo tuvo","Lo retiré","Está dañado","Otro"],"otro":true},{"k":"veh_foto","l":"Foto","t":"Foto","insp":true}]), filas: { modo: 'libres', lista: [], min: '0', max: '20' } },
    em_implementos: { key: 'em_implementos', label: 'Implementos y accesorios', formulario: 'Equipo y maquinaria', colsT: conVacias([{"k":"em_descripcion","l":"Descripción","t":"Texto","req":true},{"k":"em_marca","l":"Marca","t":"Texto","req":true},{"k":"em_modelo","l":"Modelo","t":"Texto"},{"k":"em_serie","l":"Serie","t":"Texto","fmt":"Número de serie o chasis"},{"k":"em_cantidad","l":"Cantidad","t":"Número","dec":"0","def":"1","max":"99","min":"1","req":true},{"k":"em_valor_unitario","l":"Valor unitario","t":"Moneda","min":"0","req":true},{"f":"{em_cantidad} × {em_valor_unitario}","k":"em_valor_total","l":"Valor total","t":"Cálculo","fmt":"Moneda"},{"k":"em_lo_tiene","l":"Lo tiene","t":"Sí/No","req":true,"insp":true,"exime":true},{"k":"em_motivo","l":"Motivo","t":"Lista propia","insp":true,"opts":["Nunca lo tuvo","Lo retiré","Está dañado","Otro"],"otro":true},{"k":"em_foto","l":"Foto","t":"Foto","insp":true}]), filas: { modo: 'libres', lista: [], min: '0', max: '20' } } };
  Object.keys(SG.DEF_SOLICITUD).forEach(function (k) { var d = SG.DEF_SOLICITUD[k]; d.cols = d.colsT.map(function (c) { return c.l; }); d.rows = []; });
  var nrmF = function (s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); };
  // El campo de la versión Vigente del formulario en la base (SIRIUS_FORMULARIOS), con colsT; null si no está.
  SG.defBase = function (formulario, clave) { var X = window.SIRIUS_CONEXION, S = window.SIRIUS_FORMULARIOS; if (!X || X.activo !== true || !S || !Array.isArray(S.formularios)) return null;
    var f = S.formularios.filter(function (x) { return x && nrmF(x.name || x.nombre) === nrmF(formulario); })[0]; if (!f) return null;
    var vs = Array.isArray(f.versions) ? f.versions : [], vn = (S.vigentes || {})[f.id], v = vs.filter(function (x) { return x && x.estado === 'Vigente'; })[0] || vs.filter(function (x) { return x && vn != null && String(x.n) === String(vn); })[0]; if (!v) return null;
    var fx = null; ((v.secs || v.secciones) || []).forEach(function (s) { ((s && (s.fields || s.campos)) || []).forEach(function (x) { if (!fx && x && (x.key || x.k) === clave) fx = x; }); });
    if (!fx || !Array.isArray(fx.colsT) || !fx.colsT.length) return null;
    return { key: clave, label: fx.label || fx.l || clave, cols: fx.cols || fx.colsT.map(function (c) { return c.l; }), rows: [], colsT: JSON.parse(JSON.stringify(fx.colsT)), filas: fx.filas || { modo: 'libres', lista: [], min: '0', max: '' }, formulario: f.name || f.nombre, version: v.n, origen: 'base' }; };
  // La definición de la grilla: la de la base (con la conexión) o la constante.
  SG.defGrilla = function (formulario, clave) { var b = SG.defBase(formulario, clave); if (b) return b; var d = SG.DEF_SOLICITUD[clave]; return d ? Object.assign(JSON.parse(JSON.stringify(d)), { origen: 'constante' }) : null; };
  // Formulario del vehículo por su tipo: Moto → Motos; Camión o Pesado → Pesados; los demás o sin tipo → Vehículos livianos (si ese formulario no tiene la grilla, Vehículos livianos).
  // T-2c · DEC-328: el formulario que tiene ese tipo en su versión vigente (version.tipos; el tipo se reconoce por nombre o «incluye» del catálogo); si ninguno, Vehículos livianos.
  // Sin la biblioteca de tipos (otra página), la regla de antes.
  SG.formularioVeh = function (tipo) { var B = window.SIRIUS_SILUETAS, U = window.SiriusSiluetasUI; if (B && B.tipoDe && U && U.formularioDeTipo) { var c = B.tipoDe(tipo, { grupo: 'Vehículos' }); return (c && U.formularioDeTipo(c.id)) || 'Vehículos livianos'; }
    var t = nrmF(tipo); return /moto/.test(t) ? 'Motos' : /camion|pesado/.test(t) ? 'Pesados' : 'Vehículos livianos'; };
  SG.defExtrasVeh = function (tipo) { var f = SG.formularioVeh(tipo); return SG.defBase(f, 'veh_extras') || SG.defGrilla('Vehículos livianos', 'veh_extras'); };
  // Modelo de la solicitud: la definición tipada con solo sus columnas (sin «Solo en la inspección» ni Foto).
  SG.modeloSolicitud = function (def) { if (!def) return null; var m = SG.tipar(def, ''); m.cols = SG.columnasSolicitud(m); m.def = def; return m; };
  var etq = function (c) { return '«' + (c.l || c.k) + '»'; }, nTxt = function (x) { return String(x).replace('.', ','); };
  // Error de una celda con dato en la solicitud, con los mensajes de la base ('' si está bien).
  SG.errorSolicitud = function (c, v, row, cols) { if (c.fila || c.t === 'Cálculo' || c.t === 'Foto' || vacio(v, c)) return ''; var t = c.t, s = String(v).trim();
    if (t === 'Número' || t === 'Moneda') { var n = numero(v); if (n == null) return etq(c) + ' debe ser un número';
      if (t === 'Número' && String(c.dec) === '0' && Math.round(n) !== n) return etq(c) + ' debe ser un número entero';
      if (c.min !== '' && c.min != null && n < Number(c.min)) return etq(c) + ' debe ser mayor o igual que ' + nTxt(c.min);
      if (c.max !== '' && c.max != null && n > Number(c.max)) return etq(c) + ' debe ser menor o igual que ' + nTxt(c.max); return ''; }
    if ((t === 'Catálogo maestro' || t === 'Lista propia') && c.otro && /^Otro(\s*:|$)/.test(s)) return /^Otro\s*:\s*\S/.test(s) ? '' : 'escribe cuál es en ' + etq(c) + ' (Otro)';
    if (t === 'Catálogo maestro') return SG.valsCol(cols, c, row).indexOf(s) >= 0 ? '' : '«' + s + '» no está en el catálogo de ' + etq(c) + (c.otro ? ' (elige «Otro» y escríbelo)' : '');
    if (t === 'Lista propia') return (c.opts || []).indexOf(s) >= 0 ? '' : '«' + s + '» no está en la lista de ' + etq(c) + (c.otro ? ' (elige «Otro» y escríbelo)' : '');
    if (t === 'Sí/No') return s === 'Sí' || s === 'No' ? '' : etq(c) + ' debe ser Sí o No';
    if (t === 'Fecha') return fechaOk(s, c.fmt === 'Fecha y hora') ? '' : etq(c) + ' debe ser una fecha válida';
    if (c.lmax && s.length > Number(c.lmax)) return etq(c) + ' admite hasta ' + c.lmax + ' caracteres';
    return ''; };
  // ¿Fila sin ningún dato? (no se envía)
  SG.filaVacia = function (m, fila) { return ((m && m.cols) || []).every(function (c, ci) { return c.t === 'Cálculo' || c.fila || vacio((fila || [])[ci], c.t === 'Foto' ? c : null); }); };
  // Toda la grilla de la solicitud: { celdas, faltas (las «indica …» de la primera columna), lista [{ fila, col, texto }], total }. Las filas vacías no cuentan.
  SG.validarSolicitud = function (m, filas) { var out = { celdas: {}, faltas: {}, lista: [], total: 0 }, C = (m && m.cols) || [], c0 = C.findIndex(function (c) { return c.t !== 'Cálculo' && !c.fila; });
    (filas || []).forEach(function (row, ri) { if (SG.filaVacia(m, row)) return;
      if (c0 >= 0 && vacio(row[c0], C[c0])) { var t0 = 'indica ' + etq(C[c0]); out.celdas[ri + '-' + c0] = t0; out.faltas[ri + '-' + c0] = true; out.lista.push({ fila: ri, col: c0, texto: t0 }); }
      C.forEach(function (c, ci) { var e = SG.errorSolicitud(c, row[ci], row, C); if (e) { out.celdas[ri + '-' + ci] = e; out.lista.push({ fila: ri, col: ci, texto: e }); } }); });
    out.total = out.lista.length; return out; };
  // La fila como viaja a la base: { clave: valor } solo con las columnas de la solicitud que tienen dato; números como número; la columna de cálculo no se envía.
  SG.filaSolicitud = function (m, fila) { var o = {}; ((m && m.cols) || []).forEach(function (c, ci) { var v = (fila || [])[ci]; if (c.t === 'Cálculo' || c.t === 'Foto' || c.fila || c.insp || vacio(v, c)) return;
      if (c.t === 'Número' || c.t === 'Moneda') { var n = numero(v); o[c.k] = n == null ? String(v).trim() : n; } else o[c.k] = typeof v === 'string' ? v.trim() : v; }); return o; };
  SG.filasSolicitud = function (m, filas) { return (filas || []).filter(function (f) { return !SG.filaVacia(m, f); }).map(function (f) { return SG.filaSolicitud(m, f); }); };
  // Filas como objetos { clave: valor } ↔ filas de celdas en el orden de las columnas del modelo.
  SG.aCeldas = function (m, objs) { return (objs || []).map(function (o) { return ((m && m.cols) || []).map(function (c) { var v = o ? o[c.k] : null; return v == null ? '' : v; }); }); };
  SG.aObjetos = function (m, filas) { return (filas || []).map(function (f) { var o = {}; ((m && m.cols) || []).forEach(function (c, ci) { if (c.t !== 'Cálculo') o[c.k] = f[ci] == null ? '' : f[ci]; }); return o; }); };
  // ---------- EX-0b2 · DEC-323: la tabla de la solicitud en una hoja de Excel (una fila por extra o implemento, unida a su bien) ----------
  // La hoja lleva la columna del bien (op.ref: «Vehículo» o «Equipo»), las columnas de la solicitud en su orden y «Valor total» (informativa: no se lee).
  var nrmH = function (s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, ''); };
  var txtH = function (c) { if (c == null) return ''; if (c instanceof Date) return isNaN(c) ? '' : c.getFullYear() + '-' + String(c.getMonth() + 1).padStart(2, '0') + '-' + String(c.getDate()).padStart(2, '0'); if (typeof c === 'object') return c.text != null ? String(c.text) : c.result != null ? String(c.result) : ''; return typeof c === 'number' ? String(c) : String(c).trim(); };
  // Número escrito en formato ecuatoriano (1.234,56) o internacional (1234.56); null si no lo es.
  var numH = function (raw) { if (typeof raw === 'number') return isFinite(raw) ? raw : null; var t = String(raw == null ? '' : raw).replace(/usd|\$|\s/gi, ''); if (!t || !/^-?[\d.,]+$/.test(t)) return null; var lc = t.lastIndexOf(','), ld = t.lastIndexOf('.');
    if (lc >= 0 && ld >= 0) t = lc > ld ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, ''); else if (lc >= 0) t = (t.match(/,/g) || []).length > 1 ? t.replace(/,/g, '') : t.replace(',', '.'); else if (ld >= 0 && /^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    var n = Number(t); return isFinite(n) ? n : null; };
  SG.nrmHoja = nrmH;
  // EX-0b3 · DEC-326: un valor de Catálogo maestro o Lista propia se compara sin mayúsculas ni tildes y queda escrito como en el catálogo («aros de aleacion» → «Aros de aleación»; «otro: x» → «Otro: x»).
  var nrmC = function (s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' '); };
  var comoCat = function (c, s, fila, cols) { if (!s || (c.t !== 'Catálogo maestro' && c.t !== 'Lista propia')) return s; var mo = /^otro\s*:\s*(.*)$/i.exec(s); if (c.otro && mo) return 'Otro: ' + mo[1];
    var L = c.t === 'Lista propia' ? (c.opts || []) : SG.valsCol(cols || [c], c, fila), n = nrmC(s), hit = L.find(function (x) { return nrmC(x) === n; }); return hit || s; };
  SG.comoCatalogo = comoCat;
  // Lee la hoja: { err (columnas que faltan), warn (columnas ignoradas), rows [{ fila (de Excel), ref (texto del bien), obj { clave: valor } }] }. Las filas sin datos no cuentan.
  SG.leerHoja = function (grid, m, op) { var err = [], warn = [], rows = [], G = grid || [], H = op.hoja, vac = function (c) { return txtH(c) === ''; };
    var hi = G.findIndex(function (r) { return (r || []).some(function (c) { return !vac(c); }); }); if (hi < 0) return { err: err, warn: warn, rows: rows };
    var head = G[hi].map(function (h) { return nrmH(txtH(h)); }), iRef = head.findIndex(function (h) { return h && op.ref.alias.indexOf(h) >= 0; }), idx = {}, calc = [];
    m.cols.forEach(function (c, ci) { if (c.t === 'Cálculo') { calc.push(nrmH(c.l)); return; } var i = head.findIndex(function (h, j) { return h && j !== iRef && (h === nrmH(c.l) || h === nrmH(c.k)); }); if (i >= 0) idx[ci] = i; });
    if (iRef < 0) err.push('Hoja ' + H + ': falta la columna «' + op.ref.l + '»'); if (idx[0] == null) err.push('Hoja ' + H + ': falta la columna «' + m.cols[0].l + '»');
    var usadas = Object.keys(idx).map(function (k) { return idx[k]; }); G[hi].forEach(function (h, i) { var t = txtH(h); if (t && i !== iRef && usadas.indexOf(i) < 0 && calc.indexOf(nrmH(t)) < 0) warn.push('Hoja ' + H + ': se ignoró la columna ' + t); });
    if (err.length) return { err: err, warn: warn, rows: rows };
    G.slice(hi + 1).forEach(function (r, k) { r = r || []; var o = {}; m.cols.forEach(function (c, ci) { if (idx[ci] == null) return; var v = r[idx[ci]]; if (vac(v)) return;
        if (c.t === 'Número' || c.t === 'Moneda') { var n = numH(v); o[c.k] = n == null ? txtH(v) : n; } else o[c.k] = comoCat(c, txtH(v), m.cols.map(function (x) { return o[x.k]; }), m.cols); });
      if (!Object.keys(o).length) return; rows.push({ fila: (op.r0 || 0) + hi + k + 2, ref: txtH(r[iRef]), obj: o }); });
    return { err: err, warn: warn, rows: rows }; };
  // Errores de las filas de un bien con los mensajes de la solicitud y su hoja y fila: «Hoja Extras, fila 3: indica «Extra»».
  SG.erroresHoja = function (m, items, hoja) { var V = SG.validarSolicitud(m, SG.aCeldas(m, items.map(function (x) { return x.obj; }))); return V.lista.map(function (e) { return 'Hoja ' + hoja + ', fila ' + items[e.fila].fila + ': ' + e.texto; }); };
  // Resumen de la tabla de un bien: «2 · USD 1.180,50» o «1 · sin valor».
  SG.resumenFilas = function (m, objs) { var n = (objs || []).length; if (!n) return ''; var t = SG.total(m, SG.aCeldas(m, objs), { defectos: true }) || 0; return n + ' · ' + (t ? miles(t) : 'sin valor'); };
  // La hoja de la plantilla (ExcelJS): op = { hoja, m, ref: { l, ancho, nota }, ejemplos [[ref, { clave: valor }]], listas { clave: fórmula del rango }, notas { clave: texto }, ultima }.
  // Encabezado con el estilo de la hoja principal (obligatorias en azul oscuro: el bien y la primera columna), montos #,##0.00 y «Valor total» como fórmula informativa.
  SG.hojaPlantilla = function (wb, op) { var m = op.m, C = m.cols.filter(function (c) { return c.t !== 'Cálculo'; }), K = m.cols.filter(function (c) { return c.t === 'Cálculo'; })[0], LAST = op.ultima || 1001;
    var ws = wb.addWorksheet(op.hoja, { views: [{ state: 'frozen', ySplit: 1 }] });
    ws.columns = [{ header: op.ref.l, key: '_ref', width: op.ref.ancho || 14 }].concat(C.map(function (c) { return { header: c.l, key: c.k, width: Math.max(14, c.l.length + 6, c.t === 'Catálogo maestro' ? 26 : 0) }; }), K ? [{ header: K.l, key: K.k, width: 16 }] : []);
    var hdr = ws.getRow(1); hdr.height = 28; hdr.eachCell(function (cell, n) { var req = n <= 2, calc = K && n === C.length + 2; cell.font = { bold: true, color: { argb: req ? 'FFFFFFFF' : 'FF0B3C49' }, name: 'Calibri', size: 11, italic: !!calc }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: req ? 'FF0E7490' : calc ? 'FFE7EEF2' : 'FFCFE8EF' } }; cell.alignment = { vertical: 'middle', wrapText: true }; });
    var L = function (k) { return ws.getColumn(k).letter; };
    var formula = function (r) { if (!K || !K.f) return null; var sinDef = []; var ex = String(K.f).replace(/×/g, '*').replace(/÷/g, '/').replace(/−|–/g, '-').replace(/\{([^}]+)\}/g, function (z, k) { var c = C.filter(function (x) { return x.k === k.trim(); })[0]; if (!c) return '0'; var cel = L(c.k) + r; if (c.def !== '' && c.def != null) return 'IF(' + cel + '="",' + Number(c.def) + ',' + cel + ')'; sinDef.push(cel); return cel; });
      return sinDef.length ? 'IF(OR(' + sinDef.map(function (x) { return x + '=""'; }).join(',') + '),"",' + ex + ')' : ex; };
    (op.ejemplos || []).forEach(function (e) { var o = { _ref: e[0] }; C.forEach(function (c) { if (e[1][c.k] != null) o[c.k] = e[1][c.k]; }); ws.addRow(o); });
    for (var r = 2; r <= LAST; r++) { var f = formula(r); if (f) ws.getCell(L(K.k) + r).value = { formula: f }; }
    C.concat(K && K.fmt !== 'Número' ? [K] : []).forEach(function (c) { if (c.t === 'Moneda' || c === K) ws.getColumn(c.k).numFmt = '#,##0.00'; });
    var dv = function (k, o) { ws.dataValidations.add(L(k) + '2:' + L(k) + LAST, Object.assign({ allowBlank: true, showErrorMessage: true, errorStyle: 'stop' }, o)); };
    dv('_ref', { type: 'textLength', operator: 'lessThanOrEqual', formulae: [40], showInputMessage: true, promptTitle: op.ref.l, prompt: op.ref.nota || '' });
    C.forEach(function (c) { var nota = (op.notas || {})[c.k];
      if (op.listas && op.listas[c.k]) dv(c.k, { type: 'list', formulae: [op.listas[c.k]], errorStyle: 'information', showInputMessage: !!nota, promptTitle: c.l, prompt: nota || '', errorTitle: c.l, error: nota || 'Elige un valor de la lista.' });
      else if (c.t === 'Número' && String(c.dec) === '0') dv(c.k, Object.assign({ type: 'whole', errorTitle: c.l, error: c.l + ': número entero' + (c.min !== '' ? ' desde ' + c.min : '') + (c.max !== '' ? ' hasta ' + c.max : '') + '. Vacía cuenta como ' + (c.def || 1) + '.' }, c.min !== '' && c.max !== '' ? { operator: 'between', formulae: [Number(c.min), Number(c.max)] } : { operator: 'greaterThanOrEqual', formulae: [Number(c.min || 0)] }));
      else if (c.t === 'Moneda' && c.min !== '') dv(c.k, { type: 'decimal', operator: 'greaterThanOrEqual', formulae: [Number(c.min)], errorTitle: c.l, error: c.l + ': un valor mayor o igual que ' + c.min + '.' }); });
    return ws; };
  // EX-4: la referencia de lo que respondió la app en una fila que no la trae (informes anteriores al SQL 134), armada con sus valores de «Lo tiene» y «Motivo»
  // al cargar (no cambia al tocar «Suma»); null si la fila no tiene respuesta. por: «Cliente» o «Inspector» (del origen de la fila o el que se pasa).
  SG.clienteDe = function (m, r, por) { var ex = SG.colExime(m); if (ex < 0 || !r) return null; var lt = String(r[ex] == null ? '' : r[ex]).trim(); if (lt !== 'Sí' && lt !== 'No') return null;
    var n = m.cols.length, org = String(r[n] == null ? '' : r[n]), iMo = m.cols.findIndex(function (c) { return /(^|_)motivo$/.test(c.k || '') || /^motivo$/i.test(c.l || ''); }), iFo = m.cols.findIndex(function (c) { return c.t === 'Foto'; });
    if (/^back.?office/i.test(org)) return null;
    return { por: /inspector/i.test(org) ? 'Inspector' : /cliente/i.test(org) ? 'Cliente' : (por || 'Cliente'), loTiene: lt, motivo: lt === 'No' && iMo >= 0 ? String(r[iMo] == null ? '' : r[iMo]) : '', foto: iFo >= 0 && !!r[iFo] && r[iFo] !== '', agregado: !!org && !/solicitud/i.test(org), derivado: true }; };
  SG.nuevaFila = function (m) { return m.cols.map(function (c) { return c.def !== '' && c.def != null ? (c.t === 'Moneda' || c.t === 'Número' ? Number(c.def) : c.def) : c.t === 'Foto' ? false : ''; }); };

  // Captura de una grilla con sus validaciones (informe en borrador y vista previa del formulario).
  // Props: campo · prefijo · valores (filas; sin valores el componente guarda las suyas) · onChange(filas) · ro · obligatorios (marca las obligatorias vacías) · idBase · nota
  // UX-1: ancho mínimo (y fijo en las estrechas) de una columna de captura según su tipo; null = crece con el espacio que quede.
  SG.anchoCol = function (c, primera) { if (!c) return { min: 120 }; var t = c.t;
    if (t === 'Número') return { w: 56, min: 56, der: true }; if (t === 'Sí/No') return { w: 84, min: 84 }; if (t === 'Moneda') return { min: 116, der: true }; if (t === 'Cálculo') return { min: 116, der: true };
    if (t === 'Foto') return { w: 120, min: 120 }; if (t === 'Fecha') return { min: 120 }; return { min: primera || c.fila ? 120 : 84, crece: true }; };
  function SiriusGrillaCaptura(props) {
    var R = window.React, h = R.createElement, campo = props.campo || {}, m = SG.tipar(campo, props.prefijo || ''), ro = !!props.ro;
    var loc = R.useState(function () { return Array.isArray(props.filasIniciales) ? JSON.parse(JSON.stringify(props.filasIniciales)) : null; }), propias = loc[0], setPropias = loc[1], tc = R.useState({}), toc = tc[0], setToc = tc[1], abS0 = R.useState(null); props = Object.assign({}, props, { __ab: abS0 }); /* EX-4: la fila abierta de la tabla de extras */ // EX-0a: filasIniciales (escenas)
    var V = props.valores || propias || SG.inicial(m), fijas = (m.filas || {}).modo === 'fijas', F = m.filas || {};
    // EQ-2 · DEC-314: props.fotos [{ v: id de la evidencia, l }] = la columna Foto elige una evidencia del caso o «Sin foto»; props.conOrigen = columna Origen
    // (el origen de cada fila viaja en la fila, después de las columnas: «Solicitud», «Foto», …; una fila nueva es props.origenNuevo); una columna con otro: true acepta «Otro: texto».
    var ocF = !!props.ocultarFoto, verCol = function (c) { return !(ocF && c && c.t === 'Foto'); }, nVis = m.cols.filter(verCol).length; // EX-3a: ocultarFoto = sin las columnas Foto (el dato queda en la fila)
    var fotos = Array.isArray(props.fotos) ? props.fotos : null, conOrigen = !!props.conOrigen, fijoO = Array.isArray(props.origenFijo) ? props.origenFijo : []; // EX-0c: las filas con ese origen («Solicitud») no se quitan
    var set = function (nv) { if (props.onChange) props.onChange(nv); if (!props.valores) setPropias(nv); };
    var setCelda = function (ri, ci, val) { var nv = V.map(function (r) { return r.slice(); }); nv[ri][ci] = val;
      // AV-2 · SQL 140: al cambiar la columna de la que depende otra (catPor), el valor que ya no está en la lista nueva se limpia.
      m.cols.forEach(function (d, dj) { if (dj !== ci && d.catPor && d.catPor.col === m.cols[ci].k) { var cur = nv[ri][dj]; if (cur !== '' && cur != null && cur !== false && !(d.otro && /^Otro(\s*:|$)/.test(String(cur))) && SG.valsCol(m.cols, d, nv[ri]).indexOf(String(cur)) < 0) nv[ri][dj] = ''; } });
      set(nv); };
    var tocar = function (ri, ci) { setToc(function (t) { var o = Object.assign({}, t); o[ri + '-' + ci] = true; return o; }); };
    // EX-0b · DEC-323: modo «solicitud» (Nueva solicitud): solo las columnas de la solicitud, todo opcional, mensajes de la base, cantidad vacía = 1 y el total debajo.
    var sol = props.modo === 'solicitud'; if (sol) m.cols = SG.columnasSolicitud(m);
    var CALC = V.map(function (r) { return SG.calcular(m, r, sol ? { defectos: true } : null); }); // EX-0a · DEC-323: resultados de las columnas Cálculo, al escribir
    var VAL = sol ? SG.validarSolicitud(m, V) : SG.validar(m, V, true), uid = (props.idBase || 'cap-' + String(campo.key || 'g').replace(/\W+/g, ''));
    var may = function (t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; };
    var errDe = function (ri, ci) { var e = VAL.celdas[ri + '-' + ci] || ''; if ((e === 'Obligatorio' || (VAL.faltas && VAL.faltas[ri + '-' + ci])) && !props.obligatorios && !toc[ri + '-' + ci]) return ''; return sol ? may(e) : e; };
    var visibles = 0; V.forEach(function (r, ri) { m.cols.forEach(function (c, ci) { if (errDe(ri, ci)) visibles++; }); });
    var base = { height: 34, padding: '0 8px', border: '1.5px solid var(--input-outlined-border)', borderRadius: 'var(--radius-sm)', background: ro ? 'var(--surface-subtle)' : '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 14, color: 'var(--text-strong)', width: '100%', minWidth: 0, boxSizing: 'border-box' }; /* UX-1: el ancho lo da la columna (SG.anchoCol) */
    var nombreFila = function (r, ri) { var ix = m.cols.findIndex(function (c) { return c.fila; }); if (ix < 0 && props.averias) ix = m.cols.findIndex(function (c) { return /(^|_)pieza$/.test(c.k || ''); }); /* AV-1b: la avería se nombra por su pieza */ return ix >= 0 ? String(r[ix] || 'Fila ' + (ri + 1)) : 'Fila ' + (ri + 1); };
    var celda = function (c, r, ri, ci) { var v = r[ci], id = uid + '-' + ri + '-' + ci, e = errDe(ri, ci), eid = id + '-err', aria = c.l + ' · ' + nombreFila(r, ri);
      if (c.fila) return h('strong', { style: { fontSize: 14, color: 'var(--text-strong)', whiteSpace: 'nowrap' } }, String(v || ''));
      var inv = { 'aria-invalid': e ? 'true' : undefined, 'aria-describedby': e ? eid : undefined, 'aria-required': c.req ? 'true' : undefined }, st = Object.assign({}, base, e ? { borderColor: 'var(--color-danger)' } : {});
      var ctl;
      if (c.t === 'Cálculo') { var tx = SG.fmtCalc(c, CALC[ri][ci]);
        return h('output', { id: id, 'aria-label': aria + ' · se calcula', 'aria-live': 'polite', 'data-grilla-calculo': String(CALC[ri][ci]), style: Object.assign({}, base, { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', background: 'var(--surface-subtle)', borderColor: 'var(--border-subtle)', fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }) }, tx); }
      if (c.t === 'Foto' && fotos) { var fv = v === true ? '' : v == null || v === false ? '' : String(v), hay = !fv || fotos.some(function (o) { return o.v === fv; });
        ctl = h('select', Object.assign({ id: id, 'aria-label': aria, disabled: ro, value: fv, onChange: function (ev) { setCelda(ri, ci, ev.target.value || false); tocar(ri, ci); }, style: st }, inv), [h('option', { key: '_', value: '' }, 'Sin foto')].concat(hay ? [] : [h('option', { key: '__x', value: fv }, 'Foto ' + fv)], fotos.map(function (o) { return h('option', { key: o.v, value: o.v }, o.l); }))); }
      else if ((c.t === 'Lista propia' || c.t === 'Catálogo maestro') && c.otro) { var sv = v == null ? '' : String(v), esO = /^Otro(\s*:|$)/.test(sv), det = esO ? sv.replace(/^Otro\s*:?\s*/, '') : '';
        var opsO = (c.t === 'Lista propia' ? (c.opts || []) : SG.valsCol(m.cols, c, r)).filter(function (o) { return o !== 'Otro'; }).concat(['Otro']), fueraO = sv && !esO && opsO.indexOf(sv) < 0; // EX-0a: también Catálogo maestro
        ctl = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } }, h('select', Object.assign({ id: id, 'aria-label': aria, disabled: ro, value: esO ? 'Otro' : sv, onChange: function (ev) { setCelda(ri, ci, ev.target.value); tocar(ri, ci); }, style: st }, inv), [h('option', { key: '_', value: '' }, 'Selecciona')].concat(fueraO ? [h('option', { key: '__f', value: sv }, sv + ' (no válido)')] : [], opsO.map(function (o) { return h('option', { key: o, value: o }, o); }))),
          esO ? h('input', { id: id + '-otro', type: 'text', 'aria-label': aria + ' · cuál', disabled: ro, placeholder: 'Escribe cuál', value: det, onChange: function (ev) { setCelda(ri, ci, 'Otro: ' + ev.target.value); }, onBlur: function () { tocar(ri, ci); }, style: base }) : null); }
      else if (c.t === 'Foto') ctl = h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-strong)', whiteSpace: 'nowrap', cursor: ro ? 'default' : 'pointer' } }, h('input', Object.assign({ id: id, type: 'checkbox', checked: !!v, disabled: ro, 'aria-label': aria, onChange: function (ev) { setCelda(ri, ci, ev.target.checked); tocar(ri, ci); }, style: { width: 18, height: 18, accentColor: 'var(--color-brand)' } }, inv)), 'Con foto');
      else if (c.t === 'Moneda' && window.SiriusMonto) ctl = h(window.SiriusMonto, { id: id, ariaLabel: aria, value: v === '' || v == null ? null : Number(v), disabled: ro, permitirNegativo: true, invalid: !!e, alto: 34, style: { fontSize: 14, padding: '0 8px' } /* UX-1: como las demás celdas */, ariaDescribedby: e && (sol || /^(Mínimo|Máximo|Obligatorio)/.test(e)) ? eid : undefined, onChange: function (n, er, t) { setCelda(ri, ci, er ? String(t) : n == null ? '' : n); }, onBlur: function () { tocar(ri, ci); } });
      else if (['Sí/No', 'Lista propia', 'Catálogo maestro'].indexOf(c.t) >= 0) { var ops = c.t === 'Sí/No' ? ['Sí', 'No'] : c.t === 'Lista propia' ? (c.opts || []) : SG.valsCol(m.cols, c, r), fuera = v && ops.indexOf(String(v)) < 0;
        ctl = h('select', Object.assign({ id: id, 'aria-label': aria, disabled: ro, value: v == null ? '' : String(v), onChange: function (ev) { setCelda(ri, ci, ev.target.value); tocar(ri, ci); }, onBlur: function () { tocar(ri, ci); }, style: st }, inv), [h('option', { key: '_', value: '' }, 'Selecciona')].concat(fuera ? [h('option', { key: '__f', value: String(v) }, String(v) + ' (no válido)')] : [], ops.map(function (o) { return h('option', { key: o, value: o }, o); }))); }
      else ctl = h('input', Object.assign({ id: id, type: 'text', 'aria-label': aria, disabled: ro, value: v == null ? '' : String(v), inputMode: c.t === 'Número' ? 'decimal' : undefined, placeholder: c.t === 'Fecha' ? (c.fmt === 'Fecha y hora' ? 'DD/MM/AAAA HH:MM' : 'DD/MM/AAAA') : '', maxLength: c.lmax ? Number(c.lmax) + 5 : undefined, onChange: function (ev) { setCelda(ri, ci, ev.target.value); }, onBlur: function () { tocar(ri, ci); }, style: c.t === 'Número' ? Object.assign({}, st, { textAlign: 'right', fontVariantNumeric: 'tabular-nums' }) : st }, inv));
      var propio = !sol && c.t === 'Moneda' && window.SiriusMonto && e && !/^(Mínimo|Máximo|Obligatorio)/.test(e); // el aviso de formato lo muestra SiriusMonto
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 } }, ctl, e && !propio ? h('span', { id: eid, style: { fontSize: 12, fontWeight: 700, color: 'var(--color-danger)', lineHeight: 1.3 } }, e) : null); };
    var btn = function (label, aria, on, dis, why) { return h('button', { type: 'button', 'aria-label': aria, title: dis ? why : aria, 'aria-disabled': dis ? 'true' : undefined, onClick: function () { if (!dis) on(); }, style: { height: 32, padding: '0 10px', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: '#FFFFFF', fontFamily: 'var(--font-brand)', fontSize: 13, fontWeight: 700, color: dis ? 'var(--neutral-400)' : 'var(--text-strong)', cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap' } }, label); };
    var minF = Number(F.min) || 0, maxF = Number(F.max) || 0;
    // UX-1: anchos por tipo de columna; con «compacto», dos líneas por fila (arriba el bien y los montos; abajo Lo tiene, Motivo, Origen y Quitar).
    var comp = !!props.compacto && !sol, esL2 = function (c) { return comp && (c.t === 'Sí/No' || /motivo|serie/i.test(c.l || '') || /(^|_)(lo_tiene|motivo|serie)$/.test(c.k || '')); }; /* la serie (Implementos) también va abajo */
    var colA = []; m.cols.forEach(function (c, ci) { if (verCol(c) && !esL2(c)) colA.push(ci); }); var colB = []; m.cols.forEach(function (c, ci) { if (verCol(c) && esL2(c)) colB.push(ci); });
    var AN = {}; colA.concat(colB).forEach(function (ci, k) { AN[ci] = SG.anchoCol(m.cols[ci], k === 0); });
    var PADX = comp ? 8 : 20, conAcc = !fijas && !ro, minT = colA.concat(comp ? [] : colB).reduce(function (t, ci) { return t + AN[ci].min + PADX; }, 0) + (!comp && conOrigen ? 96 + PADX : 0) + (!comp && conAcc ? 84 + PADX : 0);
    var thSt = function (ci) { var a = AN[ci] || {}; return { textAlign: a.der ? 'right' : 'left', padding: comp ? '8px 4px' : '8px 10px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: a.w ? 'normal' : 'nowrap', lineHeight: 1.25, width: a.w ? a.w + PADX : undefined, minWidth: a.min }; };
    var tdSt = function (ci, extra) { var a = AN[ci] || {}; return Object.assign({ padding: comp ? '6px 4px' : '6px 10px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'top', width: a.w ? a.w + PADX : undefined, minWidth: a.min }, extra || {}); };
    var thO = { textAlign: 'left', padding: '8px 10px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap' };
    var cab = function (c, ci) { return h('th', { key: ci, scope: 'col', style: thSt(ci) }, c.l + (c.req && c.t !== 'Cálculo' && !sol ? ' *' : ''), c.t === 'Cálculo' ? h('span', { style: { display: 'block', fontWeight: 400, fontSize: 11 } }, 'Se calcula') : null); };
    var quitar = function (r, ri) { var fo = fijoO.indexOf(String(r[m.cols.length] == null ? '' : r[m.cols.length])) >= 0; return btn('Quitar', 'Quitar la fila ' + (ri + 1), function () { set(V.filter(function (x, j) { return j !== ri; })); }, V.length <= minF || fo, fo ? 'Es una fila de la solicitud: no se quita en el informe' : 'La grilla pide al menos ' + minF + (minF === 1 ? ' fila' : ' filas')); };
    var origenTx = function (r) { return String(r[m.cols.length] || props.origenNuevo || 'Back-office'); };
    // AV-1b (02/12/2026): con «compacto» y props.averias (veh_averias y em_averias con la definición de la base, SQL 135), la tabla de averías con el patrón de extras:
    // Pieza o zona (con la ubicación como etiqueta pequeña debajo) · Tipo de daño · Profundidad · Gravedad (insignia: Baja verde, Media ámbar, Alta roja) · Superficie (dm²) ·
    // Preexistente · Estado (insignia de SIRIUS_CAPTURA.danos.estados). Foto y Observación no son columnas: la foto va al panel de Evidencias al elegir la fila
    // (props.onElegirFila) y la observación, en la edición. Un clic abre la edición debajo (todas las columnas, la observación, «Ver foto ›», «Quitar» solo en las filas
    // del Back-office y «Listo»). Las filas «Descartado» quedan atenuadas y no cuentan. Pie: conteo por gravedad de las que no están descartadas.
    // «+ Agregar avería»: fila del Back-office con estado «Agregado a mano» y Preexistente «Sí». Pieza o zona: las opciones de la versión, filtradas por props.zonas
    // (zonas del tipo del bien más las interiores) cuando se conocen, con «Otro». Los datos, la validación y los cálculos son los de siempre (SG.validar).
    if (comp && props.averias) {
      var nA = m.cols.length, NSd = window.AseguradoraDelSurDesignSystem_4fbf29 || {}, abA = props.__ab, abiertaA = abA[0], setAbA = abA[1];
      var ixA = function (re, reL) { return m.cols.findIndex(function (c) { return re.test(c.k || '') || reL.test(c.l || ''); }); };
      var aUb = ixA(/(^|_)ubicacion$/, /^ubicaci/i), aPi = ixA(/(^|_)pieza$/, /^pieza/i), aTi = ixA(/(^|_)tipo$/, /^tipo de da/i), aPr = ixA(/(^|_)profundidad$/, /^profundidad/i), aGr = ixA(/(^|_)gravedad$/, /^gravedad/i);
      var aSu = ixA(/(^|_)superficie$/, /^superficie/i), aPx = ixA(/(^|_)preexistente$/, /^preexistente/i), aEs = ixA(/(^|_)estado$/, /^estado$/i), aOb = ixA(/(^|_)observacion$/, /^observaci/i), aFo = m.cols.findIndex(function (c) { return c.t === 'Foto'; });
      var COa = [aPi, aTi, aPr, aGr, aSu, aPx, aEs].filter(function (i) { return i >= 0; }), EDa = m.cols.map(function (c, ci) { return ci; }).filter(function (ci) { return ci !== aOb && (ci !== aFo || !!fotos); });
      var txA = function (r, i) { return i < 0 || r[i] == null ? '' : String(r[i]).trim(); }, descA = function (r) { return /^descartad/i.test(txA(r, aEs)); };
      var TONO_E = { Propuesto: 'brand', Confirmado: 'success', Ajustado: 'warning', Descartado: 'neutral', 'Agregado a mano': 'teal' }; ((((window.SIRIUS_CAPTURA || {}).danos) || {}).estados || []).forEach(function (x) { if (x && x.id && x.badge) TONO_E[x.id] = x.badge; });
      var TONO_G = { Baja: 'success', Media: 'warning', Alta: 'danger' };
      var bdg = function (t, tone, extra, parte) { var x = Object.assign({ style: { display: 'inline-flex', maxWidth: '100%' } }, extra || {}); return NSd.Badge ? h('span', x, h(NSd.Badge, { tone: tone, style: parte ? { padding: '2px 8px', lineHeight: 1.25 } : {} }, h('span', { style: { whiteSpace: parte ? 'normal' : 'nowrap' } }, t))) : h('span', x, t); }; /* parte: el texto largo («Agregado a mano») se parte en dos líneas */
      var orgA = function (r) { var t = origenTx(r); return /^back.?office/i.test(t) ? 'Back-office' : t; };
      var fotoA = function (r) { return (aFo >= 0 && r[aFo] && r[aFo] !== true ? String(r[aFo]) : '') || String(r[nA + 3] || ''); };
      // Pieza o zona: las opciones de la versión (sin repetir) que están en las zonas conocidas; el valor de la fila se conserva aunque quede fuera.
      var nrmA = function (s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); };
      var ZN = Array.isArray(props.zonas) && props.zonas.length ? props.zonas.map(nrmA) : null;
      var colPi = function (r) { var c = m.cols[aPi], vis = [], v = txA(r, aPi), cm = c.t === 'Catálogo maestro'; (cm ? SG.valsCol(m.cols, c, r) : (c.opts || [])).forEach(function (o) { if (vis.indexOf(o) < 0 && (!ZN || ZN.indexOf(nrmA(o)) >= 0 || o === v)) vis.push(o); }); return Object.assign({}, c, cm ? { t: 'Lista propia' } : {}, { opts: vis }); }; // CAT-1b: con «Catálogo maestro» (piezasVehiculo, piezasEquipo), las del catálogo filtradas igual
      var errsA = function (ri) { var L = []; m.cols.forEach(function (c, ci) { var e = errDe(ri, ci); if (e) L.push([ci, e]); }); return L; };
      var irAa = function (ri, ci) { setAbA(ri); setTimeout(function () { var el = document.getElementById(uid + '-' + ri + '-' + ci); if (el && el.focus) el.focus(); }, 40); };
      var elegir = function (r) { var fid = fotoA(r); if (fid && props.onElegirFila) props.onElegirFila(fid, true); };
      var thA = function (t, der, w, extra) { return h('th', { scope: 'col', style: Object.assign({ textAlign: der ? 'right' : 'left', verticalAlign: 'bottom', padding: '10px 4px', fontSize: 13, fontWeight: 700, lineHeight: 1.25, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'normal', width: w }, extra || {}) }, t); };
      var cabA = h('tr', null, COa.map(function (ci, k) { var c = m.cols[ci]; return h(R.Fragment, { key: ci }, thA(c.l, ci === aSu, ci === aSu ? 80 : ci === aGr ? 70 : ci === aPx ? 88 : ci === aEs ? 104 : undefined, k === 0 ? { paddingLeft: 12 } : null)); }));
      var filasA = []; V.forEach(function (r, ri) {
        var abi = abiertaA === ri, de = descA(r), errs = abi ? [] : errsA(ri), ub = txA(r, aUb);
        var stA = function (k, der) { return { padding: k === 0 ? '11px 4px 11px 12px' : '11px 4px', verticalAlign: 'top', fontSize: 14, lineHeight: 1.35, color: de ? 'var(--text-muted)' : 'var(--text-strong)', textAlign: der ? 'right' : 'left', fontVariantNumeric: der ? 'tabular-nums' : undefined, whiteSpace: der ? 'nowrap' : 'normal', borderBottom: abi ? 'none' : '1px solid var(--border-subtle)' }; };
        var celA = function (ci, k) { var v = txA(r, ci), raya = v === '' ? '—' : v;
          if (ci === aPi) return h('td', { key: ci, style: stA(0) }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' } },
            h('span', { 'data-grilla-nombre': '', style: { fontWeight: 700, textDecoration: de ? 'line-through' : 'none' } }, v || 'Sin pieza'),
            ub ? h('span', { 'data-grilla-ubicacion': ub, style: { fontSize: 12, fontWeight: 700, lineHeight: '17px', padding: '0 7px', borderRadius: 999, background: 'var(--surface-subtle, #eef2f6)', color: 'var(--text-muted)' } }, ub) : null,
            errs.length ? h('button', { type: 'button', id: uid + '-' + ri + '-err', onClick: function (ev) { ev.stopPropagation(); irAa(ri, errs[0][0]); }, style: { border: 'none', background: 'transparent', padding: 0, fontFamily: 'var(--font-brand)', fontSize: 12.5, fontWeight: 700, color: 'var(--color-danger)', cursor: 'pointer', textAlign: 'left' } }, (errs.length === 1 ? '1 dato por corregir: ' : errs.length + ' datos por corregir: ') + m.cols[errs[0][0]].l + ' · ' + errs[0][1]) : null,
            errs.map(function (x) { return h('span', { key: 'f' + x[0], id: uid + '-' + ri + '-' + x[0], tabIndex: -1, onFocus: function () { irAa(ri, x[0]); }, style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, x[1]); })));
          if (ci === aGr) return h('td', { key: ci, style: stA(k) }, v ? bdg(v, de ? 'neutral' : TONO_G[v] || 'neutral', { 'data-grilla-gravedad': v }) : '—');
          if (ci === aEs) return h('td', { key: ci, style: stA(k) }, v ? bdg(v, TONO_E[v] || 'neutral', { 'data-grilla-estado': v }, true) : '—');
          if (ci === aSu) return h('td', { key: ci, style: stA(k, true) }, v === '' ? '—' : String(v).replace('.', ','));
          return h('td', { key: ci, style: stA(k) }, raya); };
        filasA.push(h('tr', { key: ri, 'data-grilla-fila': ri, 'data-grilla-descartada': de ? '1' : '0', 'aria-expanded': abi ? 'true' : 'false', onClick: function () { setAbA(abi ? null : ri); if (!abi) elegir(r); },
          style: { cursor: 'pointer', background: abi ? '#FFFFFF' : de ? '#f6f8fa' : '#FFFFFF', outline: abi ? '2px solid var(--color-brand, #00A6E6)' : 'none', outlineOffset: -2, opacity: de && !abi ? .62 : 1 } }, COa.map(celA)));
        if (abi) { var fid = fotoA(r), puedeQ = orgA(r) === 'Back-office', qDis = ro || !puedeQ || V.length <= minF, qWhy = ro ? (props.roWhy || 'Solo lectura') : !puedeQ ? 'Solo se quitan las averías agregadas en el Back-office' : 'La grilla pide al menos ' + minF + (minF === 1 ? ' fila' : ' filas');
          var campoA = function (ci) { var c = ci === aPi ? colPi(r) : m.cols[ci], w = ci === aOb ? '1 1 100%' : c.t === 'Número' || c.t === 'Sí/No' ? '0 0 120px' : '1 1 160px';
            return h('div', { key: ci, style: { display: 'flex', flexDirection: 'column', gap: 4, flex: w, minWidth: 0 } }, h('label', { htmlFor: uid + '-' + ri + '-' + ci, style: { fontSize: 13, color: 'var(--text-muted)' } }, c.l + (c.req ? ' *' : '')), celda(c, r, ri, ci)); };
          var bA = function (t, on2, tipo, dis, why, extra) { var col = tipo === 'prim' ? { background: 'var(--color-brand, #00A6E6)', color: '#FFFFFF', border: '1.5px solid var(--color-brand, #00A6E6)' } : tipo === 'mal' ? { background: '#FFFFFF', color: 'var(--color-danger)', border: '1.5px solid var(--color-danger)' } : { background: '#FFFFFF', color: '#0B5CAD', border: '1.5px solid #0B5CAD' };
            return h('button', Object.assign({ type: 'button', 'aria-disabled': dis ? 'true' : undefined, title: dis ? why : undefined, onClick: function (ev) { ev.stopPropagation(); if (!dis) on2(); }, style: Object.assign({ minHeight: 38, padding: '0 14px', borderRadius: 10, fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', opacity: dis ? .45 : 1 }, col) }, extra || {}), t); };
          filasA.push(h('tr', { key: ri + '-e', 'data-grilla-edicion': ri }, h('td', { colSpan: COa.length, style: { padding: '12px 12px 14px', background: '#eef7fd', borderBottom: '1px solid var(--border-subtle)' } },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '10px 12px', alignItems: 'flex-start' } }, EDa.map(campoA)),
              aOb >= 0 ? campoA(aOb) : null,
              h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 10px' } }, h('span', { 'data-grilla-ref-linea': '', style: { flex: '1 1 220px', fontSize: 13.5, color: 'var(--text-muted)' } }, 'Origen ' + orgA(r) + (de ? ' · descartada: no cuenta en el informe' : '')),
                bA('Ver foto ›', function () { if (props.onVerFoto) props.onVerFoto(fid, r, ri); }, 'sec', !fid || !props.onVerFoto, 'Esta avería no tiene foto', { 'data-grilla-ver-foto': fid || '' }),
                bA('Quitar', function () { set(V.filter(function (x, j) { return j !== ri; })); setAbA(null); }, 'mal', qDis, qWhy, { 'aria-label': 'Quitar la avería ' + (txA(r, aPi) || ri + 1), 'data-grilla-quitar': ri }),
                bA('Listo', function () { setAbA(null); }, 'prim', false, '', { 'data-grilla-listo': ri })))))); } });
      if (!V.length) filasA.push(h('tr', { key: '_v' }, h('td', { colSpan: COa.length, style: { padding: 12, fontSize: 14, color: 'var(--text-muted)' } }, props.vacioTxt || 'Sin averías registradas.')));
      var cuentan = V.filter(function (r) { return !descA(r); }), nDes = V.length - cuentan.length, PLG = { Alta: 'Altas', Media: 'Medias', Baja: 'Bajas' };
      var porG = ['Alta', 'Media', 'Baja'].map(function (g) { var n = cuentan.filter(function (r) { return txA(r, aGr) === g; }).length; return n ? n + ' ' + (n === 1 ? g : PLG[g]) : ''; }).filter(Boolean), sinG = cuentan.filter(function (r) { return ['Alta', 'Media', 'Baja'].indexOf(txA(r, aGr)) < 0; }).length;
      var pieTx = porG.length || sinG ? porG.concat(sinG ? [sinG + (sinG === 1 ? ' sin gravedad' : ' sin gravedad')] : []).join(' · ') : 'Ninguna avería cuenta';
      var pieA = h('tr', { 'data-grilla-pie': '' }, h('td', { colSpan: COa.length, style: { padding: '12px 12px', background: 'var(--surface-subtle)' } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '4px 12px' } },
        h('span', { 'data-grilla-conteo': pieTx, style: { fontSize: 15, fontWeight: 800, color: 'var(--text-strong)' } }, pieTx), nDes ? h('span', { style: { fontSize: 13, color: 'var(--text-muted)' } }, nDes === 1 ? '1 descartada no cuenta' : nDes + ' descartadas no cuentan') : null)));
      var tablaA = h('div', { role: 'region', tabIndex: 0, 'aria-label': (campo.label || 'Averías') + ' · captura', 'data-grilla-compacta': '1', 'data-grilla-averias': '1', style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md, 12px)' } },
        h('table', { style: { borderCollapse: 'collapse', width: '100%', minWidth: 560 } }, h('thead', null, cabA), h('tbody', null, filasA), h('tfoot', null, pieA)));
      var llenoA = !!maxF && V.length >= maxF;
      var pieBA = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
        h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 13, fontWeight: visibles || VAL.filas ? 700 : 400, color: visibles || VAL.filas ? 'var(--color-danger)' : 'var(--text-muted)' } }, VAL.filas ? VAL.filas : visibles ? visibles + (visibles === 1 ? ' dato por corregir' : ' datos por corregir') : 'Un clic en una avería la edita y muestra su foto en Evidencias.'),
        !fijas && !ro ? btn('+ Agregar avería', 'Agregar avería (origen Back-office)', function () { var nf = SG.nuevaFila(m); if (aEs >= 0) nf[aEs] = 'Agregado a mano'; if (aPx >= 0) nf[aPx] = 'Sí'; set(V.concat([nf])); setAbA(V.length); setTimeout(function () { var el = document.getElementById(uid + '-' + V.length + '-' + (EDa[0] != null ? EDa[0] : 0)); if (el && el.focus) el.focus(); }, 60); }, llenoA, 'La grilla admite hasta ' + maxF + ' filas') : null);
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } }, tablaA, pieBA);
    }
    // EX-4 (02/12/2026): con «compacto» (Extras e Implementos del informe), una tabla de columnas clave —Extra o Descripción · Marca · Modelo (· Serie) · Cant. ·
    // Valor unitario · Valor total · Suma— según la maqueta aprobada. «Suma» es la columna Sí/No que exime («Lo tiene»): encendido = «Sí», apagado = «No» (total 0;
    // la fila queda atenuada con su total tachado). Lo que respondió la app (_cliente, en la fila después del origen: fila[n + 2]) y el origen van como etiquetas
    // bajo el nombre y no cambian al tocar «Suma»; Motivo y Foto no se muestran (el dato queda en la fila). Un clic abre la edición debajo (una fila a la vez)
    // con «Ver foto ›» (props.onVerFoto), «Quitar» (filas del Back-office o del cliente) y «Listo». Pie: total de las que suman. «+ Agregar …» = fila del Back-office que suma.
    if (comp) {
      var nC = m.cols.length, iEx = SG.colExime(m), iMo = m.cols.findIndex(function (c) { return /(^|_)motivo$/.test(c.k || '') || /^motivo$/i.test(c.l || ''); }), iFo = m.cols.findIndex(function (c) { return c.t === 'Foto'; });
      var CO = []; m.cols.forEach(function (c, ci) { if (ci !== iEx && ci !== iMo && c.t !== 'Foto') CO.push(ci); });
      var esImpl = /^em_/.test(campo.key || ''), cosa = esImpl ? 'implementos' : 'extras', uno = esImpl ? 'implemento' : 'extra';
      var orgCorto = function (r) { var t = origenTx(r); return /^back.?office/i.test(t) ? 'Back-office' : t; };
      var suma = function (r) { return iEx < 0 || String(r[iEx] == null ? '' : r[iEx]).trim() !== 'No'; };
      var refDe = function (r) { var x = r[nC + 2]; return x && typeof x === 'object' ? x : null; };
      var TONO = { verde: ['var(--color-success, #1f7a5c)', 'var(--alert-success-bg, #e7f4ee)'], ambar: ['#7A4F0E', 'var(--alert-warning-bg, #fdf3dc)'], azul: ['#0B5CAD', '#e3effc'], gris: ['var(--text-muted)', 'var(--surface-subtle, #eef2f6)'] };
      var refTxt = function (x) { if (!x) return null; var no = x.loTiene === 'No', s = x.agregado && !no ? 'Agregado' : no ? (x.por === 'Inspector' ? 'No lo tiene' : 'No lo tengo') : x.loTiene === 'Sí' ? (x.por === 'Inspector' ? 'Lo tiene' : 'Lo tengo') : 'Sin respuesta';
        if (no && x.motivo) s += ' · ' + x.motivo; else if (!no && x.foto) s += ' · foto ✓'; return { t: (x.por || 'Cliente') + ': ' + s, tono: x.agregado && !no ? 'azul' : no ? 'ambar' : 'verde' }; };
      var etq = function (t, tono, extra) { var T = TONO[tono]; return h('span', Object.assign({ style: { display: 'inline-block', borderRadius: 10, padding: '1px 9px', fontSize: 12.5, fontWeight: 700, lineHeight: '19px', whiteSpace: 'normal', maxWidth: '100%', color: T[0], background: T[1] } }, extra || {}), t); };
      var usd = function (x) { return SG.fmtCalc({ fmt: 'Moneda' }, x); };
      var abS = props.__ab, abierta = abS[0], setAb = abS[1];
      var totalSi = function (r, ri, ci) { if (suma(r)) return CALC[ri][ci]; var r2 = r.slice(); r2[iEx] = 'Sí'; return SG.calcular(m, r2)[ci]; };
      var errsFila = function (ri) { var L = []; m.cols.forEach(function (c, ci) { var e = errDe(ri, ci); if (e) L.push([ci, e]); }); return L; };
      var irA = function (ri, ci) { setAb(ri); setTimeout(function () { var el = document.getElementById(uid + '-' + ri + '-' + ci); if (el && el.focus) el.focus(); }, 40); };
      var thR = function (t, der, w, extra) { return h('th', { scope: 'col', style: Object.assign({ textAlign: der ? 'right' : 'left', verticalAlign: 'bottom', padding: '10px 4px', fontSize: 13, fontWeight: 700, lineHeight: 1.25, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'normal', width: w }, extra || {}) }, t); };
      var corto = function (c) { return c.t === 'Número' && /^cantidad$/i.test(c.l) ? 'Cant.' : c.l; };
      var anchoR = function (c, k) { return k === 0 ? undefined : c.t === 'Número' ? 36 : undefined; }, apretada = CO.length > 6; /* en implementos (con Serie) la letra baja a 14 px para entrar a 656 px */
      var cabR = h('tr', null, CO.map(function (ci, k) { var c = m.cols[ci]; return h(R.Fragment, { key: ci }, thR(corto(c) + (c.req && c.t !== 'Cálculo' && k > 0 ? '' : ''), c.t === 'Número' || c.t === 'Moneda' || c.t === 'Cálculo', anchoR(c, k), k === 0 ? { paddingLeft: 12 } : null)); }).concat(iEx >= 0 ? [h('th', { key: '_s', scope: 'col', style: { textAlign: 'center', padding: '10px 10px 10px 6px', fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--surface-subtle)', borderBottom: '1px solid var(--border-subtle)', width: 54 } }, 'Suma')] : []));
      var sw = function (r, ri) { var on = suma(r), e = errDe(ri, iEx), nom = nombreFila(r, ri);
        return h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 } }, h('button', { type: 'button', role: 'switch', id: uid + '-' + ri + '-' + iEx, 'aria-checked': on ? 'true' : 'false', 'aria-label': 'Suma al informe · ' + nom, 'aria-invalid': e ? 'true' : undefined, 'data-grilla-suma': ri, disabled: ro, title: on ? 'Suma al informe (Lo tiene: Sí). Apágalo para que no sume.' : 'No suma (Lo tiene: No). Enciéndelo para que sume.',
            onClick: function (ev) { ev.stopPropagation(); if (ro) return; setCelda(ri, iEx, String(r[iEx] == null ? '' : r[iEx]).trim() === '' ? 'Sí' : on ? 'No' : 'Sí'); tocar(ri, iEx); },
            style: { position: 'relative', width: 44, height: 26, padding: 0, border: e ? '2px solid var(--color-danger)' : 'none', borderRadius: 999, background: on ? 'var(--color-success, #1f9d55)' : '#cfd8e3', cursor: ro ? 'default' : 'pointer', transition: 'background .15s', flex: 'none' } },
            h('span', { 'aria-hidden': 'true', style: { position: 'absolute', top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,.25)', transition: 'left .15s' } })),
          e ? h('span', { style: { fontSize: 11, fontWeight: 700, color: 'var(--color-danger)', whiteSpace: 'nowrap' } }, 'Elige') : null); };
      var filasR = []; V.forEach(function (r, ri) {
        var on = suma(r), abi = abierta === ri, ref = refTxt(refDe(r)), org = orgCorto(r), errs = abi ? [] : errsFila(ri).filter(function (x) { return x[0] !== iEx; });
        var celR = function (ci, k) { var c = m.cols[ci], v = r[ci], der = c.t === 'Número' || c.t === 'Moneda' || c.t === 'Cálculo', st = { padding: k === 0 ? '12px 4px 12px 10px' : '12px 4px', verticalAlign: 'top', fontSize: apretada ? 13.5 : 15, lineHeight: 1.35, color: 'var(--text-strong)', textAlign: der ? 'right' : 'left', fontVariantNumeric: der ? 'tabular-nums' : undefined, whiteSpace: der ? 'nowrap' : 'normal', overflowWrap: 'normal', wordBreak: der ? undefined : 'normal', borderBottom: abi ? 'none' : '1px solid var(--border-subtle)' };
          if (k === 0) return h('td', { key: ci, style: st }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' } },
            h('span', { 'data-grilla-nombre': '', style: { fontWeight: 700, color: on ? 'var(--text-strong)' : 'var(--text-muted)' } }, String(v == null || v === '' ? 'Sin nombre' : v)),
            h('span', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } }, ref ? etq(ref.t, ref.tono, { 'data-grilla-ref': ref.tono }) : null, etq(org, 'gris', { 'data-grilla-origen': org, title: 'Origen de la fila' })),
            errs.length ? h('button', { type: 'button', id: uid + '-' + ri + '-err', onClick: function (ev) { ev.stopPropagation(); irA(ri, errs[0][0]); }, style: { border: 'none', background: 'transparent', padding: 0, fontFamily: 'var(--font-brand)', fontSize: 12.5, fontWeight: 700, color: 'var(--color-danger)', cursor: 'pointer', textAlign: 'left' } }, (errs.length === 1 ? '1 dato por corregir: ' : errs.length + ' datos por corregir: ') + m.cols[errs[0][0]].l + ' · ' + errs[0][1]) : null,
            errs.map(function (x) { return h('span', { key: 'f' + x[0], id: uid + '-' + ri + '-' + x[0], tabIndex: -1, onFocus: function () { irA(ri, x[0]); }, style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, x[1]); })));
          if (c.t === 'Cálculo') { var tv = totalSi(r, ri, ci); return h('td', { key: ci, 'data-grilla-calculo': String(CALC[ri][ci]), style: Object.assign({}, st, { fontWeight: 800, textDecoration: on ? 'none' : 'line-through', color: on ? 'var(--text-strong)' : 'var(--text-muted)' }) }, tv === '' || tv == null ? '—' : SG.fmtCalc(c, tv)); }
          var tx = v == null || v === '' ? '—' : c.t === 'Moneda' ? (isNaN(Number(v)) ? String(v) : usd(Number(v))) : String(v);
          return h('td', { key: ci, style: Object.assign({}, st, { color: on ? (tx === '—' ? 'var(--text-muted)' : 'var(--text-strong)') : 'var(--text-muted)' }) }, tx); };
        filasR.push(h('tr', { key: ri, 'data-grilla-fila': ri, 'data-grilla-suma-fila': on ? '1' : '0', 'aria-expanded': abi ? 'true' : 'false', onClick: function () { setAb(abi ? null : ri); if (!abi && props.onElegirFila) { var fid = (iFo >= 0 && r[iFo] && r[iFo] !== true ? String(r[iFo]) : '') || String(r[nC + 3] || ''); if (fid) props.onElegirFila(fid); } /* WS-1: la foto grande sigue a la fila elegida */ }, style: { cursor: 'pointer', background: abi ? '#FFFFFF' : on ? '#FFFFFF' : '#fafbfd', outline: abi ? '2px solid var(--color-brand, #00A6E6)' : 'none', outlineOffset: -2, opacity: on || abi ? 1 : .78 } },
          CO.map(function (ci, k) { return celR(ci, k); }).concat(iEx >= 0 ? [h('td', { key: '_s', style: { padding: '10px 10px 10px 6px', verticalAlign: 'top', textAlign: 'center', borderBottom: abi ? 'none' : '1px solid var(--border-subtle)' } }, sw(r, ri))] : [])));
        if (abi) { var fotoId = (iFo >= 0 && r[iFo] && r[iFo] !== true ? String(r[iFo]) : '') || String(r[nC + 3] || ''), x0 = refDe(r), puedeQ = org === 'Back-office' || org === 'Cliente' || !!(x0 && x0.agregado && x0.por === 'Cliente'), fo = fijoO.indexOf(String(r[nC] == null ? '' : r[nC])) >= 0, qDis = ro || fo || !puedeQ || V.length <= minF;
          var qWhy = ro ? (props.roWhy || 'Solo lectura') : fo || !puedeQ ? 'Solo se quitan las filas agregadas en el Back-office o por el cliente' : 'La grilla pide al menos ' + minF + (minF === 1 ? ' fila' : ' filas');
          var campoE = function (ci) { var c = m.cols[ci], w = c.t === 'Número' ? '0 0 110px' : c.t === 'Moneda' || c.t === 'Cálculo' ? '0 0 150px' : '1 1 150px'; return h('div', { key: ci, style: { display: 'flex', flexDirection: 'column', gap: 4, flex: w, minWidth: 0 } }, h('label', { htmlFor: uid + '-' + ri + '-' + ci, style: { fontSize: 13, color: 'var(--text-muted)' } }, (c.t === 'Número' && /^cantidad$/i.test(c.l) ? 'Cantidad' : c.l) + (c.req && c.t !== 'Cálculo' ? ' *' : '')), celda(c, r, ri, ci)); };
          var bAcc = function (t, on2, tipo, dis, why, extra) { var col = tipo === 'prim' ? { background: 'var(--color-brand, #00A6E6)', color: '#FFFFFF', border: '1.5px solid var(--color-brand, #00A6E6)' } : tipo === 'mal' ? { background: '#FFFFFF', color: 'var(--color-danger)', border: '1.5px solid var(--color-danger)' } : { background: '#FFFFFF', color: '#0B5CAD', border: '1.5px solid #0B5CAD' };
            return h('button', Object.assign({ type: 'button', 'aria-disabled': dis ? 'true' : undefined, title: dis ? why : undefined, onClick: function (ev) { ev.stopPropagation(); if (!dis) on2(); }, style: Object.assign({ minHeight: 38, padding: '0 14px', borderRadius: 10, fontFamily: 'var(--font-brand)', fontSize: 14, fontWeight: 800, cursor: dis ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', opacity: dis ? .45 : 1 }, col) }, extra || {}), t); };
          var refLin = (x0 ? 'Del ' + (x0.por === 'Inspector' ? 'inspector' : 'cliente') + ': ' + refTxt(x0).t.replace(/^[^:]+:\s*/, '') + ' · ' : '') + 'origen ' + org;
          filasR.push(h('tr', { key: ri + '-e', 'data-grilla-edicion': ri }, h('td', { colSpan: CO.length + (iEx >= 0 ? 1 : 0), style: { padding: '12px 12px 14px', background: '#eef7fd', borderBottom: '1px solid var(--border-subtle)' } },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '10px 12px', alignItems: 'flex-start' } }, CO.map(campoE)),
              h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 10px' } }, h('span', { 'data-grilla-ref-linea': '', style: { flex: '1 1 220px', fontSize: 13.5, color: 'var(--text-muted)' } }, refLin),
                bAcc('Ver foto ›', function () { if (props.onVerFoto) props.onVerFoto(fotoId, r, ri); }, 'sec', !fotoId || !props.onVerFoto, 'Esta fila no tiene foto', { 'data-grilla-ver-foto': fotoId || '' }),
                bAcc('Quitar', function () { set(V.filter(function (x, j) { return j !== ri; })); setAb(null); }, 'mal', qDis, qWhy, { 'aria-label': 'Quitar ' + nombreFila(r, ri), 'data-grilla-quitar': ri }),
                bAcc('Listo', function () { setAb(null); }, 'prim', false, '', { 'data-grilla-listo': ri })))))); } });
      if (!V.length) filasR.push(h('tr', { key: '_v' }, h('td', { colSpan: CO.length + 1, style: { padding: 12, fontSize: 14, color: 'var(--text-muted)' } }, props.vacioTxt || 'Sin ' + cosa + ' registrados.')));
      var iCalc = m.cols.findIndex(function (c) { return c.t === 'Cálculo'; }), nSi = V.filter(suma).length, totR = SG.total(m, V);
      var pieR = h('tr', { 'data-grilla-pie': '' }, h('td', { colSpan: Math.max(1, CO.indexOf(iCalc) >= 0 ? CO.indexOf(iCalc) : CO.length), style: { padding: '12px 4px 12px 10px', fontSize: apretada ? 14 : 15, fontWeight: 800, color: 'var(--text-strong)', background: 'var(--surface-subtle)' } }, 'Total de ' + cosa + ' que suman · ' + nSi + ' de ' + V.length),
        CO.indexOf(iCalc) >= 0 ? h('td', { 'data-grilla-total': String(totR), style: { padding: '12px 4px', textAlign: 'right', fontSize: apretada ? 14 : 16, fontWeight: 800, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', color: 'var(--text-strong)', background: 'var(--surface-subtle)' } }, SG.fmtCalc(m.cols[iCalc], totR || 0)) : null,
        h('td', { colSpan: Math.max(1, CO.length - (CO.indexOf(iCalc) >= 0 ? CO.indexOf(iCalc) + 1 : CO.length) + (iEx >= 0 ? 1 : 0)), style: { background: 'var(--surface-subtle)' } }));
      var tablaR = h('div', { role: 'region', tabIndex: 0, 'aria-label': (campo.label || 'Grilla') + ' · captura', 'data-grilla-compacta': '1', 'data-grilla-tabla-ref': '1', style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md, 12px)' } },
        h('table', { style: { borderCollapse: 'collapse', width: '100%', minWidth: 560 } }, h('thead', null, cabR), h('tbody', null, filasR), h('tfoot', null, pieR)));
      var lleno = !!maxF && V.length >= maxF;
      var pieB = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
        h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 13, fontWeight: visibles || VAL.filas ? 700 : 400, color: visibles || VAL.filas ? 'var(--color-danger)' : 'var(--text-muted)' } }, VAL.filas ? VAL.filas : visibles ? visibles + (visibles === 1 ? ' dato por corregir' : ' datos por corregir') : 'Un clic en una fila la edita; «Suma» decide si entra al informe.'),
        !fijas && !ro ? btn('+ Agregar ' + uno, 'Agregar ' + uno + ' (origen Back-office)', function () { var nf = SG.nuevaFila(m); if (iEx >= 0) nf[iEx] = 'Sí'; set(V.concat([nf])); setAb(V.length); setTimeout(function () { var el = document.getElementById(uid + '-' + V.length + '-' + CO[0]); if (el && el.focus) el.focus(); }, 60); }, lleno, 'La grilla admite hasta ' + maxF + ' filas') : null);
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } }, tablaR, pieB);
    }
    var filas = V.length ? [].concat.apply([], V.map(function (r, ri) {
        if (!comp) return [h('tr', { key: ri }, colA.concat(colB).sort(function (a, b) { return a - b; }).map(function (ci) { return h('td', { key: ci, style: tdSt(ci) }, celda(m.cols[ci], r, ri, ci)); }).concat(conOrigen ? [h('td', { key: '_o', 'data-grilla-origen': '', style: { padding: '6px 10px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'top', fontSize: 13, color: 'var(--text-muted)', width: 96 + PADX, minWidth: 96 } }, origenTx(r))] : []).concat(conAcc ? [h('td', { key: '_a', style: { padding: '6px 10px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'top', width: 84 + PADX } }, quitar(r, ri))] : []))];
        var lin2 = colB.map(function (ci) { var c = m.cols[ci], a = AN[ci] || {}; return h('div', { key: ci, style: { display: 'flex', alignItems: 'flex-start', gap: 6, flex: c.t === 'Sí/No' ? '0 0 auto' : '1 1 180px', minWidth: 0 } }, h('span', { 'aria-hidden': 'true', style: { paddingTop: 8, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' } }, c.l + (c.req ? ' *' : '')), h('div', { style: { width: a.w || undefined, flex: a.w ? '0 0 auto' : '1 1 auto', minWidth: 0 } }, celda(c, r, ri, ci))); });
        if (conOrigen) lin2.push(h('span', { key: '_o', 'data-grilla-origen': '', title: 'Origen de la fila', style: { alignSelf: 'center', padding: '2px 8px', borderRadius: 999, background: 'var(--surface-subtle)', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' } }, origenTx(r)));
        if (conAcc) lin2.push(h('span', { key: '_a', style: { marginLeft: 'auto' } }, quitar(r, ri)));
        return [h('tr', { key: ri + 'a', 'data-grilla-fila': ri }, colA.map(function (ci) { return h('td', { key: ci, style: tdSt(ci, { borderBottom: 'none', paddingBottom: 2 }) }, celda(m.cols[ci], r, ri, ci)); })),
          h('tr', { key: ri + 'b', 'data-grilla-fila2': ri }, h('td', { colSpan: colA.length, style: { padding: '2px 4px 8px', borderBottom: '1px solid var(--border-subtle)' } }, h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '6px 12px' } }, lin2)))]; }))
      : [h('tr', { key: '_v' }, h('td', { colSpan: comp ? colA.length : nVis + 1 + (conOrigen ? 1 : 0), style: { padding: '10px', fontSize: 14, color: 'var(--text-muted)' } }, props.vacioTxt || 'Sin filas registradas.'))];
    var tabla = h('div', { tabIndex: 0, role: 'region', 'aria-label': (campo.label || 'Grilla') + ' · captura', 'data-grilla-compacta': comp ? '1' : undefined, style: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' } },
      h('table', { style: { borderCollapse: 'collapse', width: '100%', minWidth: Math.max(comp ? 0 : 420, minT) } },
        h('thead', null, h('tr', null, (comp ? colA : colA.concat(colB).sort(function (a, b) { return a - b; })).map(function (ci) { return cab(m.cols[ci], ci); }).concat(!comp && conOrigen ? [h('th', { key: '_o', scope: 'col', style: Object.assign({}, thO, { width: 96 + PADX }) }, 'Origen')] : []).concat(!comp && conAcc ? [h('th', { key: '_a', scope: 'col', style: Object.assign({}, thO, { width: 84 + PADX }) }, 'Acciones')] : []))),
        h('tbody', null, filas)));
    var pie = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
      h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 13, fontWeight: visibles || VAL.filas ? 700 : 400, color: visibles || VAL.filas ? 'var(--color-danger)' : 'var(--text-muted)' } },
        VAL.filas ? VAL.filas : visibles ? visibles + (visibles === 1 ? ' celda por corregir' : ' celdas por corregir') : props.nota || (fijas ? (F.lista || []).length + ' filas fijas' : 'Filas libres' + (minF ? ' · mínimo ' + minF : '') + (maxF ? ' · máximo ' + maxF : ''))),
      !fijas && !ro && !sol ? btn('Agregar fila', 'Agregar fila a ' + (campo.label || 'la grilla'), function () { set(V.concat([SG.nuevaFila(m)])); }, !!maxF && V.length >= maxF, 'La grilla admite hasta ' + maxF + ' filas') : null);
    if (sol) { var NS = window.AseguradoraDelSurDesignSystem_4fbf29 || {}, agr = props.agregarTxt || 'Agregar fila', lleno = !!maxF && V.length >= maxF, nueva = function () { set(V.concat([m.cols.map(function () { return ''; })])); setTimeout(function () { var el = document.getElementById(uid + '-' + V.length + '-0'); if (el && el.focus) el.focus(); }, 40); },
        tot = SG.total(m, V, { defectos: true }), cC = m.cols.filter(function (c) { return c.t === 'Cálculo'; })[0];
      pie = h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px 16px' } },
        NS.Button ? h(NS.Button, { variant: 'secondary', size: 'sm', onClick: nueva, unavailableReason: ro ? (props.roWhy || 'Solo lectura') : lleno ? 'Admite hasta ' + maxF + ' filas' : undefined, 'aria-label': agr + (campo.label ? ' · ' + campo.label : '') }, agr) : btn(agr, agr, nueva, ro || lleno, 'Admite hasta ' + maxF + ' filas'),
        h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 13, fontWeight: visibles ? 700 : 400, color: visibles ? 'var(--color-danger)' : 'var(--text-muted)' } }, visibles ? visibles + (visibles === 1 ? ' celda por corregir' : ' celdas por corregir') : props.nota || 'Todo opcional; la cantidad vacía vale 1.'),
        cC && props.totalTxt ? h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 12, marginLeft: 'auto' } }, h('span', { id: uid + '-tot-l', style: { fontSize: 14, color: 'var(--text-muted)' } }, props.totalTxt),
          h('output', { 'aria-labelledby': uid + '-tot-l', 'data-grilla-total': String(tot), style: { fontSize: 20, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' } }, SG.fmtCalc(cC, tot || 0))) : null); }
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 } }, tabla, pie);
  }
  window.SiriusGrillaCaptura = SiriusGrillaCaptura;
})();
