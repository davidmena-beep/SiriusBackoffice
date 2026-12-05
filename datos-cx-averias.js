// SIRIUS · Grilla de averías con la definición de la base en el informe y el PDF, con la conexión simulada (v1.0 · provisional · etapa AV-1b · 02/12/2026)
// La base (SQL 135) publicó una versión nueva de Vehículos livianos y de Equipo y maquinaria con la grilla de averías definida en colsT (veh_averias y em_averias):
// Ubicación · Pieza o zona · Tipo de daño · Profundidad · Gravedad · Superficie (dm²) · Preexistente · Estado · Observación · Foto (obligatoria).
// window.SIRIUS_GRILLAS_AVERIAS es el adjunto del envío AV-1b copiado tal cual (las dos grillas como están en la base); en la escena se copian, sin cambios, en el campo
// de la versión nueva de cada formulario. Las versiones anteriores conservan su grilla vieja (sin colsT) y sus informes se ven como hoy.
// Esta base simulada solo sirve a la escena:
//   cxinfaverias (Vehículos livianos 15 · caso 50007 Toyota RAV4 SUV · 4 averías: Puerta delantera izquierdo Alta con foto, Asientos delanteros Media interna agregada
//                 en el Back-office, Parachoques posterior Baja y Parabrisas Descartada; con ?bien=equipo, Equipo y maquinaria 5 · caso 50087 Excavadora · 2 averías).
// PDF-1 (05/12/2026): pdffirma = firmaatiende con el nombre largo de quien atiende, Mauricio Endara y el informe completado: las tarjetas del cierre del PDF con la firma.
// AV-3 (05/12/2026): averiasfotos = el 50007 con dos averías de la app y su foto por el paso «averia_<n>» (_paso y _evidencia).
// IN-2 · DEC-354 (05/12/2026): en informeversion la v22 trae además las filas de Verificaciones externas cambiadas (con SCVS), «Luces de advertencia», «Tipo de aros» (opciones en otro orden y «Cromados») y un campo nuevo.
// IN-1 (04/12/2026): informeversion = el 50007 con su informe en Vehículos livianos v22, que ya no tiene «Sticker VIN» ni «Plaqueta panorámica».
// FM-3 · DEC-349 (04/12/2026): firmaatiende es la misma base del 50007 como visita Presencial, con la firma de quien atiende como evidencia (ins-firma-01) y su id en veh_firma_atiende.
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
  const ESC = 'cxinfaverias', ESCS = ['cxinfaverias', 'versionretirada', 'parterota', 'catalogosvinculados', 'pdfhoraec' /* AV-2 */, 'videoinspector' /* VD-1 */, 'firmaatiende' /* FM-3 */, 'informeversion' /* IN-1 */, 'averiasfotos' /* AV-3 */, 'pdffirma' /* PDF-1 */] /* BX-1: las mismas versiones y casos · CAT-1b: catalogosvinculados parte de ellas (datos-cx-catalogos.js) */, G = window.SIRIUS_GRILLAS_AVERIAS, clon = (x) => JSON.parse(JSON.stringify(x));
  const esc0 = () => { try { return new URLSearchParams(location.search).get('escena') || ''; } catch (e) { return ''; } };
  A.cxEscenas[ESC] = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.versionretirada = ['50087', 'interno', 'ejecutivo']; A.cxEscenas.parterota = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.pdfhoraec = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.firmaatiende = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.informeversion = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.averiasfotos = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.pdffirma = ['50007', 'interno', 'ejecutivo']; A.cxEscenas.videoinspector = ['50007', 'interno', 'ejecutivo']; /* VD-1 */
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
    /* IN-1: informeversion = Vehículos livianos v22 vigente sin «Sticker VIN» ni «Plaqueta panorámica» (solo estaban en las versiones retiradas, como en el caso 50095) */
    if (esc0() === 'informeversion') { const f = r.formularios.find((x) => x && x.name === 'Vehículos livianos'); if (f && f.versions.length) { const v22 = clon(f.versions[f.versions.length - 1]);
      (v22.secs || []).forEach((s) => { s.fields = (s.fields || []).filter((x) => x.key !== 'veh_verificacion_sticker_vin' && x.key !== 'veh_verificacion_plaqueta_panoramica'); });
      /* IN-2 · DEC-354: lo que el usuario cambió en Formularios v22 (como en la captura del 50095): filas de Verificaciones externas en otro orden, con SCVS y sin «Codificación del VIN»;
         «Testigos del tablero» renombrada «Luces de advertencia» y antes de Neumáticos; «Aros» renombrado «Tipo de aros» con sus opciones en otro orden y una nueva (Cromados); un campo nuevo solo de Formularios */
      (v22.secs || []).forEach((s) => { if (s.id === 'tes') s.label = 'Luces de advertencia'; (s.fields || []).forEach((x) => { if (x.key === 'veh_verificaciones_externas') x.rows = ['Fiscalía por placa', 'Fiscalía por cédula', 'ANT', 'SRI', 'SCVS', 'Siniestralidad'];
        if (x.key === 'veh_aros') { x.label = 'Tipo de aros'; x.opts = ['Aluminio', 'Magnesio', 'Originales', 'Hierro', 'Cromados']; } });
        if (s.id === 'ver') s.fields.push({ key: 'veh_observacion_verificacion', label: 'Observación de la verificación', type: 'Texto', req: { P: false, V: false, A: false, D: false }, by: { P: 'Inspector', V: 'Inspector', A: 'Back-office', D: 'Back-office' }, locked: false, src: [], opts: [], help: 'Lo que se vio al verificar el chasis (campo creado en Formularios v22).', fmt: 'Ninguno', vis: null, cols: [], rows: [], formula: '' }); });
      { const iN = v22.secs.findIndex((s) => s.id === 'neu'), iT = v22.secs.findIndex((s) => s.id === 'tes'); if (iN >= 0 && iT > iN) { const sT = v22.secs.splice(iT, 1)[0]; v22.secs.splice(iN, 0, sT); } }
      Object.assign(v22, { n: 22, estado: 'Vigente', desde: '2026-12-04', vigenteDesde: '2026-12-04', motivo: 'Verificación de identificación solo con el número de chasis en relieve' }); f.versions.forEach((x) => { x.estado = 'Retirada'; }); f.versions.push(v22); r.vigentes[f.id] = 22; } }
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
  // FM-3 · DEC-349: firmaatiende = la misma base del 50007 como visita Presencial: la app del inspector sube la firma de quien atiende como evidencia
  // (paso firma_atiende) y el informe guarda en veh_firma_atiende el id de esa evidencia ({ valor: id, evidencia: id }).
  const FIRMA_URL = 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M40%20190%20C70%20120%2095%20120%20100%20175%20S130%20230%20150%20160%20S185%2095%20200%20170%20S240%20220%20260%20150%20C275%20110%20300%20120%20310%20160%20S345%20200%20365%20140%22%20fill%3D%22none%22%20stroke%3D%22%231b2a4a%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2240%22%20y1%3D%22235%22%20x2%3D%22360%22%20y2%3D%22235%22%20stroke%3D%22%239aa7b8%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22268%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2218%22%20fill%3D%22%235b6b80%22%3EFirma%20de%20quien%20atiende%3C%2Ftext%3E%3C%2Fsvg%3E';
  const firmaAtiende = (o) => { if (!o || !o.casos || !o.casos[0]) return o; const c0 = o.casos[0], id = c0.id, L = (o.evidencias || {})[id], iv = (o.informes || {})[id], i0 = Array.isArray(iv) ? iv[0] : iv; if (!Array.isArray(L) || !i0) return o;
    c0.modalidad = 'Presencial'; c0.visita = Object.assign({}, c0.visita, { modalidad: 'Presencial', origen: 'Coordinación', inspector: 'Diana Cárdenas' }); L.forEach((e) => { e.canal = 'App del inspector'; e.dispositivo = 'Celular del inspector · App V7c'; }); i0.canal = 'App del inspector';
    L.push({ id: 'ins-firma-01', paso: 'firma_atiende', tipoArchivo: 'foto', url: FIRMA_URL, hora: '17/10/26 · 11:55', canal: 'App del inspector', dispositivo: 'Celular del inspector · App V7c', gps: [-0.1807, -78.4678], precision: 6, validacion: {} });
    i0.respuestas = Object.assign({}, i0.respuestas, { veh_modalidad_realizada: { valor: 'Presencial', org: 'visita' }, veh_persona_atiende: { valor: 'Ramiro Paz', org: 'app' }, veh_relacion_asegurado: { valor: 'Titular', org: 'app' }, veh_firma_atiende: { valor: 'ins-firma-01', evidencia: 'ins-firma-01', org: 'app' } }); return o; };
  // IN-1: el informe del 50007 en la versión 22; la base guarda un valor de «Plaqueta panorámica» de una versión anterior (no se muestra ni se envía; queda en la base).
  const informeVersion = (o) => { const iv = o && (o.informes || {})['50007'], i0 = Array.isArray(iv) ? iv[0] : iv; if (!i0) return o; i0.plantillaVersion = 22; i0.respuestas = Object.assign({}, i0.respuestas, { veh_verificacion_chasis_relieve: { valor: 'Verificado', org: 'app' }, veh_verificacion_plaqueta_panoramica: { valor: 'Verificado', org: 'app' }, veh_observacion_verificacion: { valor: 'Chasis limpio, sin alteraciones', org: 'app' } /* IN-2: campo creado solo en Formularios */, veh_aros: { valor: 'Cromados', org: 'app' }, veh_testigo_check_engine: { valor: 'Encendido', org: 'app' } /* IN-2: la opción nueva de la v22 y un testigo para el PDF */, veh_verificaciones_externas: { valor: [{ consulta: 'SCVS', res: 'Sin novedad', at: '04/12/2026 · 10:05', forma: 'Consulta automática', obs: '' }] } /* IN-2: la respuesta de una fila, por su nombre */ }); return o; };
  // AV-3: averiasfotos = el 50007 (informe por completar); la app del inspector registró dos averías y subió la foto de cada una con el paso «averia_<n>»:
  // la fila lleva foto = «averia_<n>» y la base la une con _paso (la primera también con _evidencia). Sin neumáticos ni verificaciones guardados (se llenan y se guardan en la escena).
  const AV3 = ['data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%235b3a29%22%2F%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22140%22%20r%3D%2254%22%20fill%3D%22none%22%20stroke%3D%22%23ffd24d%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22250%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2224%22%20fill%3D%22%23fff%22%3EAver%C3%ADa%201%20%C2%B7%20Guardafango%3C%2Ftext%3E%3C%2Fsvg%3E', 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%233d4e66%22%2F%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22140%22%20r%3D%2254%22%20fill%3D%22none%22%20stroke%3D%22%23ffd24d%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22250%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2224%22%20fill%3D%22%23fff%22%3EAver%C3%ADa%202%20%C2%B7%20Aros%3C%2Ftext%3E%3C%2Fsvg%3E'];
  const averiasFotos = (o) => { const c0 = o && o.casos && o.casos[0], id = c0 && c0.id, L = id && (o.evidencias || {})[id], iv = id && (o.informes || {})[id], i0 = Array.isArray(iv) ? iv[0] : iv; if (!Array.isArray(L) || !i0) return o;
    L.push({ id: 'ins-av-1', paso: 'averia_1', tipoArchivo: 'foto', url: AV3[0], hora: '17/10/26 · 11:31', canal: 'App del inspector', dispositivo: 'Celular del inspector · App V7c', gps: [-0.1807, -78.4678], precision: 6, validacion: {} },
      { id: 'ins-av-2', paso: 'averia_2', tipoArchivo: 'foto', url: AV3[1], hora: '17/10/26 · 11:33', canal: 'App del inspector', dispositivo: 'Celular del inspector · App V7c', gps: [-0.1807, -78.4678], precision: 6, validacion: {} });
    const ap = (n, pz, td, o2) => Object.assign({ origen: 'Inspector · App V7c', veh_av_ubicacion: 'Externa', veh_av_pieza: pz, veh_av_tipo: td, veh_av_profundidad: '', veh_av_gravedad: 'Baja', veh_av_superficie: '', veh_av_preexistente: 'Sí', veh_av_estado: 'Agregado a mano', veh_av_observacion: '', veh_av_foto: 'averia_' + n, _paso: 'averia_' + n }, o2 || {});
    const R0 = i0.respuestas || {}, va = R0.veh_averias && Array.isArray(R0.veh_averias.valor) ? R0.veh_averias.valor : [];
    i0.respuestas = Object.assign({}, R0, { veh_averias: Object.assign({}, R0.veh_averias || {}, { valor: [ap(1, 'Guardafango delantero derecho', 'Rayón', { _evidencia: 'ins-av-1' }), ap(2, 'Parachoques delantero', 'Rayón')].concat(va) }) }); return o; };
  // PDF-1: pdffirma = firmaatiende con un nombre largo de quien atiende (como el 50103), el inspector Mauricio Endara y el informe completado por David Alejandro Mena:
  // las tres tarjetas del cierre del PDF (Atendió con la firma de la app, Inspeccionó y Completó).
  const pdfFirma = (o) => { const c0 = o && o.casos && o.casos[0], id = c0 && c0.id, iv = id && (o.informes || {})[id], i0 = Array.isArray(iv) ? iv[0] : iv; if (!i0) return o;
    c0.visita = Object.assign({}, c0.visita, { inspector: 'Mauricio Endara' }); i0.respuestas = Object.assign({}, i0.respuestas, { veh_persona_atiende: { valor: 'ARIANNA ALESSANDRA MENA CRIOLLO', org: 'app' }, veh_relacion_asegurado: { valor: 'Asegurado', org: 'app' }, veh_inspector_ejecuto: { valor: 'Mauricio Endara', org: 'app' } });
    i0.decision = { tipo: 'calificacion', criterio: '', motivo: 'Envío a calificación por regla', por: 'David Alejandro Mena', rol: '', hora: '2026-12-05T13:58:00-05:00' }; return o; };
  A.cxSim = function (escena) { if (escena === 'pdffirma') return pdfFirma(firmaAtiende(A.cxSim(ESC))); /* PDF-1 */ if (escena === 'averiasfotos') return averiasFotos(A.cxSim(ESC)); /* AV-3 */ if (escena === 'informeversion') return informeVersion(A.cxSim(ESC)); /* IN-1 */ if (escena === 'firmaatiende') return firmaAtiende(A.cxSim(ESC)); /* FM-3 */ if (escena === 'videoinspector') return videoInspector(A.cxSim(ESC)); /* VD-1 */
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
