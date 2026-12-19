// SIRIUS · Base simulada de la etapa RG-9a (v1.0 · 18/12/2026 · SQL 228 y 229 · app V8.8 · CX-17): escena rg9a-bitacora, el 60081 de rg2c-informe («Ramos Técnicos y Generales» v2)
// con 7 notas de voz del inspector como las entrega la conexión: evidencias con tipoArchivo «audio», paso «voz@<sección>#<id>», voz { n, seccion, seccionNombre, paso, pasoNombre,
// fila, filaNombre, seg, bytes, mime, habla, consentimiento } e ia { transcripcion, resumen, propuestas, motor, modeloIA, version, procesada } cuando ya se procesaron.
//   · Notas 1 a 5 procesadas (entrevista con consentimiento, Galpón 1, extintores, tablero y lindero Este). La 1 trae «Coincide» (cargo del entrevistado, campo clave) y «Difiere» (año de inicio);
//     la 3 propone «Mantenimiento de extintores: Vencido» en el segundo 9 (campo opcional) y «Coincide» con «¿Tiene extintores?» (campo clave).
//   · Nota 6 (Ocupación) sin procesar: se procesa al abrir la sección o «Bitácora de voz».
//   · Nota 7 (Seguridad física) con un error temporal registrado; «Reintentar» vuelve a fallar una vez y el reintento automático la procesa.
// El audio es un silencio de la duración de cada nota (WAV en memoria) para que el reproductor y «Nota N · m:ss» funcionen sin archivos.
// window.SIRIUS_CX_VOZ.funcion('bitacora-voz', { evidencia }) responde como la función de Supabase: { data: { ok, transcripcion, resumen, propuestas, modelo, ms } } o { error: { message, temporal } }.
// Solo para la escena: no cambia ninguna otra.
(function () {
  const W = window, A = W.SIRIUS_CX_AUTO; if (!A || !A.cxSim) return;
  const esc0 = () => { try { return new URLSearchParams(W.location.search).get('escena') || ''; } catch (e) { return ''; } };
  if (esc0() !== 'rg9a-bitacora') return;
  const ID = '60081', RID = '60081-U1';
  // Silencio WAV (8 kHz, 8 bits, mono) de la duración de la nota.
  const wav = (seg) => { try { const n = Math.max(1, Math.round(seg * 8000)), b = new ArrayBuffer(44 + n), v = new DataView(b), t = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVE'); t(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true);
    new Uint8Array(b, 44).fill(128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); } catch (e) { return ''; } };
  const P_ = (campo, nombre, valor, confianza, seg, cita) => ({ campo, nombre, valor, confianza, seg, cita });
  const MOD = 'gemini-flash-lite (simulado)';
  // Las 7 notas, en el orden en que se grabaron.
  const NOTAS = [
    { n: 1, seccion: 'rg_gen', seccionNombre: 'Información general del riesgo', paso: 'entrevista', pasoN: 1, pasoNombre: 'Llegada y entrevista', fila: '', filaNombre: '', seg: 38, hora: '09:12', habla: 'Inspector y entrevistado', consentimiento: { acepta: true, t: '2026-12-13T09:11:40' },
      ia: { transcripcion: 'Inspector: Estamos con la jefa de mantenimiento de la planta. Entrevistada: Sí, estoy a cargo del mantenimiento desde hace seis años. La planta empezó a operar en 1996, primero solo con la tejeduría. Inspector: ¿El predio es propio o arrendado? Entrevistada: Sí, es propio de la empresa.',
        resumen: 'La jefa de mantenimiento atiende la visita. Indica que la planta opera desde 1996, al inicio solo con la tejeduría, y que el predio es propio.',
        propuestas: [P_('rg_gen_cargo_entrevistado', 'Cargo del entrevistado', 'Jefa de mantenimiento', 0.96, 4, 'la jefa de mantenimiento de la planta'), P_('rg_gen_anio_inicio', 'Año de inicio de operaciones', '1996', 0.9, 15, 'La planta empezó a operar en 1996'), P_('rg_gen_tipo_propiedad', 'Tipo de propiedad', 'Propio', 0.95, 30, 'es propio de la empresa')] } },
    { n: 2, seccion: 'rg_con', seccionNombre: 'Descripción constructiva', paso: 'estructuras', pasoN: 2, pasoNombre: 'Qué hay en el predio', fila: 'edif1', filaNombre: 'Galpón 1', seg: 42, hora: '09:31', habla: 'Inspector',
      ia: { transcripcion: 'Galpón 1, tejeduría y bodega de hilos. Estructura de acero con pintura intumescente en las columnas; cubierta metálica a unos nueve metros. No tiene subsuelos. Los muros perimetrales son de bloque hasta tres metros y luego panel metálico. No vi certificado de resistencia al fuego.',
        resumen: 'Galpón 1: estructura de acero con protección intumescente, cubierta metálica a unos 9 m y sin subsuelos. No hay certificado de resistencia al fuego.',
        propuestas: [P_('rg_con_altura_m', 'Altura', '9', 0.88, 8, 'cubierta metálica a unos nueve metros'), P_('rg_con_subsuelos', 'Subsuelos', 'Sin subsuelos', 0.93, 13, 'No tiene subsuelos'), P_('rg_con_resistencia_fuego', 'Resistencia al fuego', 'Sin RF', 0.62, 33, 'No vi certificado de resistencia al fuego')] } },
    { n: 3, seccion: 'rg_pci', seccionNombre: 'Protección contra incendios', paso: 'secciones', pasoN: 5, pasoNombre: 'Secciones del predio y de los ramos', fila: '', filaNombre: '', seg: 31, hora: '10:02', habla: 'Inspector',
      ia: { transcripcion: 'Extintores en la tejeduría: hay doce de polvo químico seco de diez libras. Las etiquetas de mantenimiento están vencidas desde agosto. Todos están señalizados y a la altura correcta, pero dos tienen el acceso obstruido por cajas de hilo.',
        resumen: 'Doce extintores PQS de 10 lb en la tejeduría con el mantenimiento vencido desde agosto; están señalizados y dos tienen el acceso obstruido.',
        propuestas: [P_('rg_pci_ext_existe', '¿Tiene extintores?', 'Sí', 0.97, 1, 'Extintores en la tejeduría'), P_('rg_pci_ext_mantenimiento', 'Mantenimiento de extintores', 'Vencido', 0.91, 9, 'Las etiquetas de mantenimiento están vencidas desde agosto'), P_('rg_pci_ext_senalizados', '¿Están señalizados?', 'Sí', 0.87, 15, 'Todos están señalizados')] } },
    { n: 4, seccion: 'rg_ele', seccionNombre: 'Sistema eléctrico', paso: 'secciones', pasoN: 5, pasoNombre: 'Secciones del predio y de los ramos', fila: '', filaNombre: '', seg: 27, hora: '10:20', habla: 'Inspector',
      ia: { transcripcion: 'Tablero principal junto a la tejeduría. Está rotulado y con acceso libre. Hay un empalme con cinta aislante en la acometida de la bomba. El mantenimiento es solo correctivo, no tienen termografía.',
        resumen: 'Tablero principal rotulado y accesible, con un empalme sin protección en la acometida de la bomba. Mantenimiento solo correctivo, sin termografía.',
        propuestas: [P_('rg_ele_chk_01', 'Tableros rotulados y accesibles', 'Sí', 0.9, 3, 'Está rotulado y con acceso libre'), P_('rg_ele_chk_03', 'Conexiones improvisadas o empalmes sin protección', 'Sí', 0.85, 8, 'Hay un empalme con cinta aislante'), P_('rg_ele_mantenimiento', 'Tipo de mantenimiento', 'Correctivo', 0.92, 17, 'El mantenimiento es solo correctivo')] } },
    { n: 5, seccion: 'rg_lin', seccionNombre: 'Linderos', paso: 'linderos', pasoN: 4, pasoNombre: 'Linderos', fila: 'este', filaNombre: 'Este', seg: 22, hora: '10:48', habla: 'Inspector',
      ia: { transcripcion: 'Lindero este: lote baldío con maleza seca, sin construcción. La cerca está a unos doce metros del galpón uno.',
        resumen: 'Al este, lote baldío con maleza seca, a unos 12 m del Galpón 1.',
        propuestas: [P_('rg_lin_tipo_riesgo', 'Tipo de riesgo colindante', 'Baldío', 0.94, 2, 'lote baldío con maleza seca'), P_('rg_lin_distancia', 'Distancia al colindante', '12', 0.82, 13, 'a unos doce metros del galpón uno')] } },
    { n: 6, seccion: 'rg_ocu', seccionNombre: 'Ocupación', paso: 'entrevista', pasoN: 1, pasoNombre: 'Llegada y entrevista', fila: '', filaNombre: '', seg: 25, hora: '11:05', habla: 'Inspector', ia: null,
      sim: { transcripcion: 'Ocupación: tejeduría en dos turnos, de lunes a sábado. Hay bastante hilo y tela acumulados junto a los telares; la carga combustible es alta.',
        resumen: 'Tejeduría en dos turnos de lunes a sábado, con hilo y tela acumulados junto a los telares: carga combustible alta.',
        propuestas: [P_('rg_ocu_carga_combustible', 'Carga combustible', 'Alta', 0.84, 9, 'la carga combustible es alta')] } },
    { n: 7, seccion: 'rg_rob', seccionNombre: 'Seguridad física (Robo)', paso: 'secciones', pasoN: 5, pasoNombre: 'Secciones del predio y de los ramos', fila: '', filaNombre: '', seg: 19, hora: '11:15', habla: 'Inspector', ia: null,
      error: { temporal: true, mensaje: 'IA-08 no respondió a tiempo (límite de la clave en nivel gratuito).' }, fallas: 1,
      sim: { transcripcion: 'Guardia de una empresa privada las veinticuatro horas, siete días. El cerramiento es muro de bloque de más de dos metros con concertina.',
        resumen: 'Vigilancia privada 24 h los 7 días; cerramiento de bloque de más de 2 m con concertina.',
        propuestas: [P_('rg_rob_vig_existe', '¿Tiene vigilancia?', 'Sí', 0.95, 1, 'Guardia de una empresa privada'), P_('rg_rob_vig_turnos', 'Turnos', '24 h', 0.86, 4, 'las veinticuatro horas'), P_('rg_rob_cerramiento', 'Cerramiento', 'Muro de hormigón o bloque', 0.88, 9, 'muro de bloque')] } },
  ];
  const evId = (x) => 'ev-' + ID + '-voz-' + x.n;
  const SIM = {}; NOTAS.forEach((x) => { SIM[evId(x)] = x; });
  // La función bitacora-voz simulada (como la de Supabase con CNX-01): una nota por llamada; la 7 falla con un error temporal las primeras veces.
  W.SIRIUS_CX_VOZ = { simulada: true, llamadas: [], funcion(nombre, body) { const id = String((body || {}).evidencia || ''), x = SIM[id]; this.llamadas.push({ nombre, evidencia: id, t: Date.now() });
    return new Promise((res) => setTimeout(() => { if (nombre !== 'bitacora-voz' || !x) return res({ error: { message: 'Función o evidencia desconocida', temporal: false } });
      if (x.fallas > 0) { x.fallas--; return res({ error: { message: 'IA-08 no respondió a tiempo (límite de la clave en nivel gratuito).', temporal: true } }); }
      const r = x.ia || x.sim; res({ data: { ok: true, transcripcion: r.transcripcion, resumen: r.resumen, propuestas: r.propuestas, modelo: MOD, ms: 1800 + x.seg * 40 } }); }, 700)); } };
  const base = A.cxSim;
  A.cxSim = function (escena) { const X = base.call(this, escena); if (esc0() !== 'rg9a-bitacora' || !X || !X.casos || !X.casos[0]) return X;
    X.evidencias = X.evidencias || {}; const L = (X.evidencias[ID] || []).filter((e) => !/^voz@/.test(String(e.paso || '')));
    NOTAS.forEach((x) => { const bytes = Math.round(x.seg * 4000);
      L.push({ id: evId(x), caso: ID, paso: 'voz@' + x.seccion + '#' + evId(x), tipoArchivo: 'audio', nombre: 'Nota de voz ' + x.n, seccion: x.seccion, fila: x.fila, hora: '2026-12-13T' + x.hora + ':00', riesgo: RID, dispositivo: 'Samsung A54', canal: 'App del inspector', estado: 'Aceptada', mime: 'audio/webm', url: wav(x.seg),
        voz: { n: x.n, seccion: x.seccion, seccionNombre: x.seccionNombre, paso: x.paso, pasoN: x.pasoN, pasoNombre: x.pasoNombre, fila: x.fila, filaNombre: x.filaNombre, seg: x.seg, bytes, mime: 'audio/webm', habla: x.habla, consentimiento: x.consentimiento || null },
        ia: x.ia ? Object.assign({ motor: 'IA-08', modeloIA: MOD, version: '1', procesada: '2026-12-13T12:' + String(10 + x.n).padStart(2, '0') + ':00' }, JSON.parse(JSON.stringify(x.ia))) : x.error ? { procesada: false, error: x.error } : null }); });
    X.evidencias[ID] = L; return X; };
})();
