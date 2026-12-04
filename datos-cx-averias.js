// SIRIUS · Grilla de averías con la definición de la base en el informe y el PDF, con la conexión simulada (v1.0 · provisional · etapa AV-1b · 02/12/2026)
// La base (SQL 135) publicó una versión nueva de Vehículos livianos y de Equipo y maquinaria con la grilla de averías definida en colsT (veh_averias y em_averias):
// Ubicación · Pieza o zona · Tipo de daño · Profundidad · Gravedad · Superficie (dm²) · Preexistente · Estado · Observación · Foto (obligatoria).
// window.SIRIUS_GRILLAS_AVERIAS es el adjunto del envío AV-1b copiado tal cual (las dos grillas como están en la base); en la escena se copian, sin cambios, en el campo
// de la versión nueva de cada formulario. Las versiones anteriores conservan su grilla vieja (sin colsT) y sus informes se ven como hoy.
// Esta base simulada solo sirve a la escena:
//   cxinfaverias (Vehículos livianos 15 · caso 50007 Toyota RAV4 SUV · 4 averías: Puerta delantera izquierdo Alta con foto, Asientos delanteros Media interna agregada
//                 en el Back-office, Parachoques posterior Baja y Parabrisas Descartada; con ?bien=equipo, Equipo y maquinaria 5 · caso 50087 Excavadora · 2 averías).
// VD-1 (04/12/2026 · SQL 141): videoinspector es la misma base del 50007 con el video 360° que sube la app del inspector (canal «App del inspector», duración y tamaño en meta, sin grados).
// AV-2 (04/12/2026 · SQL 140): «Pieza o zona» (veh_av_pieza y em_av_pieza) pasa a { t: 'Catálogo maestro', cat: piezasExtVehiculo (o de equipo), catPor: { col: ubicación, valores: { Externa: piezasExt…, Interna: piezasInt… } } }
//   en la versión nueva (las piezas salen de los catálogos nuevos de SIRIUS_CATALOGOS_MAESTROS). cxinfaverias suma al 50007 la avería interna «Volante» y la externa «Capó»; pdfhoraec es la misma base con el
//   PDF registrado con generadoEn en UTC («2026-12-04T16:38:00Z» → «04/12/2026 · 11:38» en hora de Ecuador); las demás escenas registran 15:30 UTC = el 10:30 de siempre.
// BX-1 (02/12/2026): las escenas versionretirada y parterota usan los mismos casos y versiones; versionretirada toma el informe del 50007 con la versión 9 (no existe)
//   y A.bxPublicarNueva(nombre) publica la versión siguiente con la sesión abierta (la vigente pasa a Retirada).
// La numeración (Vehículos livianos 14 → 15, Equipo y maquinaria 4 → 5) es la de esta escena: parte de la versión de extras o implementos (SQL 121) de datos-cx-extras.js.
window.SIRIUS_GRILLAS_AVERIAS = {
    "nota": "Grillas de averías de la base (SQL 135): copiar tal cual en las versiones vigentes nuevas del prototipo",
    "em_averias": {
        "by": {
            "A": "Back-office",
            "D": "Back-office",
            "P": "Inspector",
            "V": "Inspector"
        },
        "def": "",
        "fmt": "Ninguno",
        "key": "em_averias",
        "max": "",
        "min": "",
        "req": {
            "A": false,
            "D": false,
            "P": false,
            "V": false
        },
        "src": [
        ],
        "vis": null,
        "code": null,
        "cols": [
            "Ubicación",
            "Pieza o zona",
            "Tipo de daño",
            "Profundidad",
            "Gravedad",
            "Superficie (dm²)",
            "Preexistente",
            "Estado",
            "Observación",
            "Foto"
        ],
        "core": false,
        "dest": "Informativo",
        "foot": "",
        "help": "Cada avería con su ubicación (externa o interna), pieza o zona, tipo de daño, profundidad, gravedad, superficie, si es preexistente, su estado y su foto (obligatoria). El cliente no registra averías: las registra el inspector o el Back-office, y las propone la IA desde las fotos.",
        "lmax": "",
        "opts": [
        ],
        "rows": [
        ],
        "type": "Grilla",
        "colsT": [
            {
                "k": "em_av_ubicacion",
                "l": "Ubicación",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "Externa",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Externa",
                    "Interna"
                ]
            },
            {
                "k": "em_av_pieza",
                "l": "Pieza o zona",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Brazos de empuje",
                    "Brazos de levante",
                    "Brazos del cargador",
                    "Cabina",
                    "Cabina (estructura ROPS)",
                    "Capó y motor",
                    "Carcasa",
                    "Chasis y articulación",
                    "Compartimento del motor",
                    "Contrapeso",
                    "Contrapeso y parrilla",
                    "Cucharón",
                    "Cucharón cargador (delantero)",
                    "Cucharón de la retro (trasero)",
                    "Cucharón o implemento",
                    "Enganche y barra de tiro",
                    "Escape y filtro de aire",
                    "Estabilizador derecho",
                    "Estabilizador izquierdo",
                    "Guardafango trasero derecho",
                    "Guardafango trasero izquierdo",
                    "Hoja (cuchilla)",
                    "Horquillas",
                    "Lanza de remolque",
                    "Motor",
                    "Mástil",
                    "Neumáticos",
                    "Neumáticos delanteros",
                    "Neumáticos posteriores",
                    "Oruga derecha",
                    "Oruga izquierda",
                    "Orugas y rodaje",
                    "Panel o rejilla",
                    "Parte trasera y desgarrador",
                    "Pluma y brazo",
                    "Pluma y brazo de la retro",
                    "Rueda delantera derecha",
                    "Rueda delantera izquierda",
                    "Rueda trasera derecha",
                    "Rueda trasera izquierda",
                    "Techo protector",
                    "Cabina",
                    "Asiento del operador",
                    "Tablero y mandos",
                    "Palancas"
                ],
                "otro": true
            },
            {
                "k": "em_av_tipo",
                "l": "Tipo de daño",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Rayón",
                    "Abolladura",
                    "Rotura",
                    "Faltante",
                    "Desprendimiento",
                    "Oxidación",
                    "Fisura de vidrio"
                ],
                "otro": true
            },
            {
                "k": "em_av_profundidad",
                "l": "Profundidad",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Superficial",
                    "Media",
                    "Profunda",
                    "Por confirmar"
                ]
            },
            {
                "k": "em_av_gravedad",
                "l": "Gravedad",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Baja",
                    "Media",
                    "Alta"
                ]
            },
            {
                "k": "em_av_superficie",
                "l": "Superficie (dm²)",
                "t": "Número",
                "cat": "",
                "dec": "1",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "0",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "em_av_preexistente",
                "l": "Preexistente",
                "t": "Sí/No",
                "cat": "",
                "dec": "",
                "def": "Sí",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "em_av_estado",
                "l": "Estado",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "Agregado a mano",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Propuesto",
                    "Confirmado",
                    "Ajustado",
                    "Descartado",
                    "Agregado a mano"
                ]
            },
            {
                "k": "em_av_observacion",
                "l": "Observación",
                "t": "Texto",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "em_av_foto",
                "l": "Foto",
                "t": "Foto",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            }
        ],
        "label": "Averías",
        "preex": true,
        "rules": false,
        "locked": false,
        "alertas": [
        ],
        "formula": ""
    },
    "veh_averias": {
        "by": {
            "A": "Back-office",
            "D": "Back-office",
            "P": "Inspector",
            "V": "Inspector"
        },
        "def": "",
        "fmt": "Ninguno",
        "key": "veh_averias",
        "max": "",
        "min": "",
        "req": {
            "A": false,
            "D": false,
            "P": false,
            "V": false
        },
        "src": [
            "Extracción automática"
        ],
        "vis": null,
        "code": null,
        "cols": [
            "Ubicación",
            "Pieza o zona",
            "Tipo de daño",
            "Profundidad",
            "Gravedad",
            "Superficie (dm²)",
            "Preexistente",
            "Estado",
            "Observación",
            "Foto"
        ],
        "core": false,
        "dest": "Informativo",
        "foot": "",
        "help": "Cada avería con su ubicación (externa o interna), pieza o zona, tipo de daño, profundidad, gravedad, superficie, si es preexistente, su estado y su foto (obligatoria). El cliente no registra averías: las registra el inspector o el Back-office, y las propone la IA desde las fotos.",
        "lmax": "",
        "opts": [
        ],
        "rows": [
        ],
        "type": "Grilla",
        "colsT": [
            {
                "k": "veh_av_ubicacion",
                "l": "Ubicación",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "Externa",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Externa",
                    "Interna"
                ]
            },
            {
                "k": "veh_av_pieza",
                "l": "Pieza o zona",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Balde",
                    "Capó",
                    "Carrocería o plataforma trasera",
                    "Chasis (largueros)",
                    "Compuerta posterior",
                    "Costado posterior derecho",
                    "Costado posterior izquierdo",
                    "Guardafango delantero derecho",
                    "Guardafango delantero izquierdo",
                    "Guardafango posterior derecho",
                    "Guardafango posterior izquierdo",
                    "Luneta",
                    "Maletero o compuerta",
                    "Parabrisas",
                    "Parachoques delantero",
                    "Parachoques posterior",
                    "Parte posterior y luces",
                    "Puerta delantera derecho",
                    "Puerta delantera izquierdo",
                    "Puerta derecha",
                    "Puerta izquierda (conductor)",
                    "Puerta posterior derecho",
                    "Puerta posterior izquierdo",
                    "Ruedas traseras derechas",
                    "Ruedas traseras izquierdas",
                    "Tanque de combustible",
                    "Tanque o caja de baterías",
                    "Techo",
                    "Techo de cabina",
                    "Vidrio posterior de la cabina",
                    "Tablero",
                    "Volante",
                    "Consola central",
                    "Asientos delanteros",
                    "Asientos posteriores",
                    "Tapicería",
                    "Techo interior",
                    "Alfombras",
                    "Cajuela o balde"
                ],
                "otro": true
            },
            {
                "k": "veh_av_tipo",
                "l": "Tipo de daño",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Rayón",
                    "Abolladura",
                    "Rotura",
                    "Faltante",
                    "Desprendimiento",
                    "Oxidación",
                    "Fisura de vidrio"
                ],
                "otro": true
            },
            {
                "k": "veh_av_profundidad",
                "l": "Profundidad",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Superficial",
                    "Media",
                    "Profunda",
                    "Por confirmar"
                ]
            },
            {
                "k": "veh_av_gravedad",
                "l": "Gravedad",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Baja",
                    "Media",
                    "Alta"
                ]
            },
            {
                "k": "veh_av_superficie",
                "l": "Superficie (dm²)",
                "t": "Número",
                "cat": "",
                "dec": "1",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "0",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "veh_av_preexistente",
                "l": "Preexistente",
                "t": "Sí/No",
                "cat": "",
                "dec": "",
                "def": "Sí",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "veh_av_estado",
                "l": "Estado",
                "t": "Lista propia",
                "cat": "",
                "dec": "",
                "def": "Agregado a mano",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                    "Propuesto",
                    "Confirmado",
                    "Ajustado",
                    "Descartado",
                    "Agregado a mano"
                ]
            },
            {
                "k": "veh_av_observacion",
                "l": "Observación",
                "t": "Texto",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": false,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            },
            {
                "k": "veh_av_foto",
                "l": "Foto",
                "t": "Foto",
                "cat": "",
                "dec": "",
                "def": "",
                "fmt": "",
                "max": "",
                "min": "",
                "req": true,
                "fila": false,
                "lmax": "",
                "opts": [
                ]
            }
        ],
        "label": "Averías",
        "preex": true,
        "rules": false,
        "locked": false,
        "alertas": [
        ],
        "formula": "",
        "llenado": {
            "como": "captura",
            "donde": "Campo",
            "captura": "Grilla",
            "obligatorio": "no"
        }
    }
};

(function () {
  const A = window.SIRIUS_CX_AUTO; if (!A || !A.cxSim || !A.cxEscenas) return;
  const ESC = 'cxinfaverias', ESCS = ['cxinfaverias', 'versionretirada', 'parterota', 'catalogosvinculados', 'pdfhoraec' /* AV-2 */, 'videoinspector' /* VD-1 */] /* BX-1: las mismas versiones y casos · CAT-1b: catalogosvinculados parte de ellas (datos-cx-catalogos.js) */, G = window.SIRIUS_GRILLAS_AVERIAS, clon = (x) => JSON.parse(JSON.stringify(x));
  const esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } };
  A.cxEscenas[ESC] = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.versionretirada = ['50087', 'interno', 'ejecutivo']; A.cxEscenas.parterota = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.pdfhoraec = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.videoinspector = ['50007', 'interno', 'ejecutivo']; /* VD-1 */
  const DEF = (k) => { const SG = window.SiriusGrilla, d = SG && SG.DEF_SOLICITUD && SG.DEF_SOLICITUD[k]; return d ? clon(d) : null; };
  // Versión de extras o implementos (SQL 121, Retirada) y la nueva (SQL 135, Vigente) con la grilla de averías copiada tal cual del adjunto.
  const NUEVAS = [{ nom: 'Vehículos livianos', clave: 'veh_extras', suma: 'veh_valor_sugerido_extras', ave: 'veh_averias', n0: 14, n: 15 }, { nom: 'Equipo y maquinaria', clave: 'em_implementos', suma: 'em_valor_implementos', ave: 'em_averias', n0: 4, n: 5 }];
  // AV-2 · SQL 140: la columna «Pieza o zona» toma sus opciones de un catálogo de piezas externas o internas según la columna «Ubicación» (catPor).
  const pieza140 = (campo, p) => { const c = (campo.colsT || []).find((y) => y && y.k === p + '_av_pieza'); if (!c) return; const e = p === 'veh' ? 'Vehiculo' : 'Equipo';
    Object.assign(c, { t: 'Catálogo maestro', cat: 'piezasExt' + e, opts: [], catPor: { col: p + '_av_ubicacion', valores: { Externa: 'piezasExt' + e, Interna: 'piezasInt' + e } } }); };
  const baseF = A.formularios;
  A.formularios = function (E) { const r = baseF(E); if (ESCS.indexOf(esc0()) < 0 || !r || !Array.isArray(r.formularios)) return r;
    NUEVAS.forEach((X) => { const f = r.formularios.find((x) => x && x.name === X.nom), d = DEF(X.clave); if (!f || !d || !Array.isArray(f.versions) || !f.versions.length) return;
      const v0 = clon(f.versions[f.versions.length - 1]);
      Object.assign(v0, { n: X.n0, estado: 'Retirada', desde: '2026-11-30', vigenteDesde: '2026-11-30', by: 'Asesoría SIRIUS', motivo: 'SQL 121: ' + d.label + ' con cantidad, valor unitario, valor total, «Lo tiene», motivo y foto' });
      (v0.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (x.key === X.clave) Object.assign(x, { cols: d.colsT.map((c) => c.l), colsT: d.colsT, filas: d.filas, rows: [] }); if (x.key === X.suma) x.formula = 'SUMA({' + X.clave + '}.valor_total)'; }));
      const v1 = clon(v0); Object.assign(v1, { n: X.n, estado: 'Vigente', desde: '2026-12-02', vigenteDesde: '2026-12-02', motivo: 'SQL 135: grilla de averías con ubicación, pieza o zona, tipo de daño, profundidad, gravedad, superficie, preexistente, estado, observación y foto' });
      (v1.secs || []).forEach((s) => (s.fields || []).forEach((x) => { if (x.key === X.ave) { Object.assign(x, clon(G[X.ave])); pieza140(x, X.ave.slice(0, X.ave.indexOf('_'))); } }));
      f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v0, v1); r.vigentes[f.id] = X.n; });
    return r; };
  // Una fila como la deja la base: la clave de cada columna y el origen.
  const fila = (p, o) => { const r = { origen: o.origen }; Object.keys(o).forEach((k) => { if (k !== 'origen') r[p + '_av_' + k] = o[k]; }); if (o.foto) r._evidencia = o.foto; return r; };
  const R = (valor, org) => ({ valor: valor, org: org });
  // documentoRegistrar de la base simulada para el PDF del vehículo en esta escena (el del equipo sigue con el suyo).
  if (A.cxEquipo && A.cxEquipo.documentoRegistrar) { const regEq = A.cxEquipo.documentoRegistrar;
    A.cxEquipo.documentoRegistrar = function (X, d) { if (ESCS.indexOf(esc0()) < 0 || String((d || {}).caso) !== '50007') return regEq(X, d); const cod = String((d || {}).huella || '').slice(0, 8).toUpperCase(), pre = /resumen/.test(String((d || {}).documento)) ? 'RV' : 'IV';
      return Promise.resolve({ ok: true, codigo: cod, mostrar: pre + '-' + d.caso + '-V1-' + cod, generadoEn: esc0() === 'pdfhoraec' ? '2026-12-04T16:38:00Z' : '2026-12-02T15:30:00Z' /* AV-2: la base guarda en UTC; 15:30 UTC = 10:30 en Ecuador, como antes */, por: ((X && X.usuario) || {}).nombre || '', estado: 'Informe por completar', veredicto: null }); }; }
  const simX = A.cxSim;
  // VD-1 (SQL 141): videoinspector = la misma base del 50007 con el video 360° que sube la app del inspector (V7c): paso video_360, tipo_archivo «video», canal «App del inspector»,
  // sin grados (la vuelta solo la mide la autoinspección) y con su duración y tamaño en meta. Reemplaza al video de la autoinspección de ese caso (un solo video por formulario).
  const videoInspector = (o) => { if (!o || !o.casos || !o.casos[0]) return o; const id = o.casos[0].id, L = (o.evidencias || {})[id]; if (!Array.isArray(L)) return o; const v0 = L.find((e) => e.paso === 'video_360') || {}, i = L.indexOf(v0);
    const nuevo = { id: 'ins-01', paso: 'video_360', tipoArchivo: 'video', url: v0.url || '', hora: '17/10/26 · 11:42', canal: 'App del inspector', meta: { duracion: 8, tamano: 36218 }, dispositivo: 'Celular del inspector · App V7c', gps: [-0.1807, -78.4678], precision: 6, validacion: {} };
    if (i >= 0) L.splice(i, 1, nuevo); else L.push(nuevo); return o; };
  A.cxSim = function (escena) { if (escena === 'videoinspector') return videoInspector(A.cxSim(ESC)); /* VD-1 */
    if (escena === 'pdfhoraec') return A.cxSim(ESC); /* AV-2: la misma base, con el PDF registrado en UTC */
    if (escena === 'versionretirada' || escena === 'parterota') { /* BX-1 */ const o = A.cxSim(ESC); if (o && escena === 'versionretirada') { const iv = ((o.informes || {})['50007'] || [])[0]; if (iv) iv.plantillaVersion = 9; /* una versión que no existe: se usa la vigente con aviso */ } if (o) o.bx1 = { escena }; return o; }
    if (escena !== ESC) return simX(escena);
    const out = A.cxSim('cxinfextras'), eq = A.cxSim('cxinfimpl'); if (!out || !out.casos || !out.casos[0]) return out;
    // Vehículo 50007 (Toyota RAV4 · SUV): 4 averías.
    const c = out.casos[0], inf = (out.informes[c.id] || [])[0], rb = (c.riesgosBase || [])[0];
    if (rb) rb.datos = Object.assign({}, rb.datos, { tipo: 'SUV' });
    if (inf) { Object.assign(inf, { plantillaVersion: 15 });
      inf.respuestas = Object.assign({}, inf.respuestas, { veh_averias: R([
        fila('veh', { ubicacion: 'Externa', pieza: 'Puerta delantera izquierdo', tipo: 'Abolladura', profundidad: 'Profunda', gravedad: 'Alta', superficie: 4.5, preexistente: 'Sí', estado: 'Confirmado', observacion: 'Hundimiento con la pintura cuarteada', foto: 'ai-05', origen: 'Extracción automática' }),
        fila('veh', { ubicacion: 'Interna', pieza: 'Asientos delanteros', tipo: 'Rotura', profundidad: 'Media', gravedad: 'Media', superficie: 1.2, preexistente: 'Sí', estado: 'Agregado a mano', observacion: 'Tapicería rasgada en el asiento del conductor', foto: 'ai-15', origen: 'Back-office · Verónica Lema' }),
        fila('veh', { ubicacion: 'Externa', pieza: 'Parachoques posterior', tipo: 'Rayón', profundidad: 'Superficial', gravedad: 'Baja', superficie: 0.8, preexistente: 'Sí', estado: 'Ajustado', observacion: '', foto: 'ai-02', origen: 'Extracción automática' }),
        fila('veh', { ubicacion: 'Externa', pieza: 'Parabrisas', tipo: 'Fisura de vidrio', profundidad: 'Por confirmar', gravedad: 'Media', superficie: '', preexistente: 'Sí', estado: 'Descartado', observacion: 'Era un reflejo del sol', foto: 'ai-03', origen: 'Extracción automática' })]
        /* AV-2: solo en cxinfaverias, una externa (Capó) y una interna (Volante) para probar que al cambiar la ubicación se limpia la pieza que no corresponde */
        .concat(esc0() === ESC ? [fila('veh', { ubicacion: 'Externa', pieza: 'Capó', tipo: 'Rayón', profundidad: 'Superficial', gravedad: 'Baja', superficie: 0.6, preexistente: 'Sí', estado: 'Confirmado', observacion: 'Rayón fino sobre el capó', foto: 'ai-01', origen: 'Extracción automática' }),
          fila('veh', { ubicacion: 'Interna', pieza: 'Volante', tipo: 'Rotura', profundidad: 'Superficial', gravedad: 'Baja', superficie: 0.3, preexistente: 'Sí', estado: 'Agregado a mano', observacion: 'Forro del volante desgarrado', foto: 'ai-13', origen: 'Back-office · Verónica Lema' })] : []), 'Campo') }); }
    // Equipo 50087 (Excavadora Caterpillar 320 GX): 2 averías; el caso entra a la misma bandeja.
    if (eq && eq.casos && eq.casos[0]) { const e = eq.casos[0], ie = (eq.informes[e.id] || [])[0];
      if (ie) { Object.assign(ie, { plantillaVersion: 5 });
        ie.respuestas = Object.assign({}, ie.respuestas, { em_averias: R([
          fila('em', { ubicacion: 'Externa', pieza: 'Cucharón', tipo: 'Rotura', profundidad: 'Media', gravedad: 'Media', superficie: 2, preexistente: 'Sí', estado: 'Confirmado', observacion: 'Diente central partido', foto: 'eq-13', origen: 'Inspector' }),
          fila('em', { ubicacion: 'Interna', pieza: 'Asiento del operador', tipo: 'Rotura', profundidad: 'Superficial', gravedad: 'Baja', superficie: 0.5, preexistente: 'Sí', estado: 'Agregado a mano', observacion: '', foto: 'eq-8', origen: 'Inspector' })], 'Campo') }); }
      out.casos.push(e); ['detalles', 'eventos', 'evidencias', 'controles', 'informes', 'calificaciones'].forEach((k) => { if (eq[k]) out[k] = Object.assign({}, out[k] || {}, eq[k]); }); if (eq.equipo) out.equipo = eq.equipo; }
    out.averiasAv1b = { escena }; return out; };
  // BX-1 · versionretirada: la base publica una versión nueva con la sesión abierta (la vigente pasa a Retirada); el informe abierto sigue con su versión.
  A.bxPublicarNueva = function (nombre) { const S = window.SIRIUS_FORMULARIOS, f = S && Array.isArray(S.formularios) ? S.formularios.find((x) => x && x.name === nombre) : null; if (!f) return null;
    const vs = (f.versions || []).filter(Boolean), vg = vs.find((v) => S.vigentes && String(v.n) === String(S.vigentes[f.id])) || vs.find((v) => v.estado === 'Vigente'); if (!vg) return null;
    const nv = clon(vg); Object.assign(nv, { n: vg.n + 1, estado: 'Vigente', desde: '2026-12-02', vigenteDesde: '2026-12-02', motivo: 'Versión publicada con la sesión abierta (escena versionretirada)' }); vg.estado = 'Retirada'; f.versions.push(nv); if (S.vigentes) S.vigentes[f.id] = nv.n; return { de: vg.n, a: nv.n }; };
})();
