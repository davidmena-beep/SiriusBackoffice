// SIRIUS · Catálogos maestros (etapa 10a) · v1.7 · PROVISIONAL (v1.7: parámetros y tablas de cálculo, SQL 197, etapa RG-2c · v1.6: piezas de averías externas e internas, SQL 140, etapa AV-2 · v1.5: catálogos nuevos de los campos vinculados, SQL 138, etapa CAT-1b · v1.4: catálogo central de la base 1.2 — marcas, wmi, colores y extras —, etapa EX-0b3 · DEC-326 · CT-1 · DEC-308: Países y Marcas y modelos de maquinaria, SQL 108; versión de datos 1.1 · v1.3: motivos de no inspección de un vehículo, etapa R-0 · v1.1: Sail, Soluto y CX-30, etapa 16g · v1.2: catálogo Colores, etapa C2-7b)
// Preparado en asesoría el 31/10/26. Solo datos: la interfaz los lee de aquí. Fuente única de cada catálogo; nada se duplica en otro archivo.
// Todo el contenido es provisional (insumos del negocio por conseguir: Suscripción, ANT, catálogo WMI completo, fuentes oficiales de mapas).
// Decisiones: DEC-077 a DEC-082. Los resultados ya guardados de los casos no se recalculan.

window.SIRIUS_CATALOGOS_MAESTROS = {
  version: "1.3", // CAT-1b · SQL 138: tiposVehiculo, clasesVehiculo, combustibles, usosVehiculo y usosEquipo · EX-0b3 · DEC-326: la versión del catálogo central de la base (1.2: marcas, wmi y colores en MAYÚSCULAS; extras, SQL 121); manda la base
  historial: { fecha: "18/10/2026 20:20", persona: "Andrea Salazar", motivo: "Carga de los catálogos maestros (etapa 10a)" },

  // 1 · Catálogo de seguimientos: valores por código (DEC-077). Reemplazan norma, prioridad y evidencia de la lista de datos-ejemplo.js
  //     y el bloque "detalle" de datos-salida-rg.js (eliminado en su v1.5). Título, solución, ramos, plazo, relación y "Se considera
  //     cumplido si…" siguen en datos-ejemplo.js sin cambio.
  //     prioridad: Alta · Media · Baja (por ítem). La salida la muestra "[prioridad] · Garantía", "[prioridad] · Recomendación" o "Documento".
  //     norma vacía: la fila "Norma técnica" no se muestra. hallazgo: plantilla de variables (DEC-066); si falta un valor, "—".
  //     ubicacion: si no viene, "Predio completo".
  seguimientos: [
    {codigo: "GAR-INC-01",tipo: "Garantía",prioridad: "Alta",norma: "Reglamento de Prevención, Mitigación y Protección contra Incendios (Acuerdo Ministerial 1257)",evidencia: "Copia del permiso de funcionamiento vigente",hallazgo: "Permiso de bomberos: {rg_bom_permiso}; vigencia: {rg_bom_vigencia}."},
    {codigo: "GAR-INC-02",tipo: "Garantía",prioridad: "Alta",norma: "NFPA 10 · NTE INEN 802",evidencia: "Certificados de mantenimiento y recarga",hallazgo: "{extintoresInstalados} extintores instalados de {rg_pci_ext_requeridos} requeridos; mantenimiento: {rg_pci_ext_mantenimiento}."},
    {codigo: "GAR-INC-03",tipo: "Garantía",prioridad: "Alta",norma: "NFPA 72 · NFPA 101 · Acuerdo Ministerial 1257",evidencia: "Certificado de instalación y puesta en marcha del sistema",hallazgo: "Detección: {rg_pci_det_tipo}; {rg_pci_det_instalados} detectores instalados de {rg_pci_det_requeridos} requeridos; central: {rg_pci_det_central}; señales acústicas y ópticas en todas las zonas: {rg_pci_det_senales}."},
    {codigo: "GAR-INC-04",tipo: "Garantía",prioridad: "Media",norma: "NFPA 72",evidencia: "Factura y fotos de los detectores instalados",hallazgo: "{rg_pci_det_instalados} detectores instalados de {rg_pci_det_requeridos} requeridos."},
    {codigo: "GAR-INC-05",tipo: "Garantía",prioridad: "Media",norma: "NFPA 14 · NFPA 20 · NFPA 22 · NFPA 24",evidencia: "Planos y prueba hidrostática de la red",hallazgo: "Red hídrica: {rg_pci_red_existe}; área de construcción: {rg_ubi_area_construccion} m²."},
    {codigo: "GAR-INC-06",tipo: "Garantía",prioridad: "Media",norma: "NFPA 13",evidencia: "Memoria de cálculo y certificado de prueba del sistema",hallazgo: "Tipo de red: {rg_pci_red_tipo}."},
    {codigo: "GAR-INC-07",tipo: "Garantía",prioridad: "Media",norma: "NFPA 101 · NFPA 1600",evidencia: "Plan aprobado, registro de brigadas y acta del primer simulacro",hallazgo: "Plan de emergencia: {rg_ges_plan_emergencia}; brigadas: {rg_ges_brigadas}; simulacros: {rg_ges_simulacros}."},
    {codigo: "GAR-ROB-01",tipo: "Garantía",prioridad: "Media",norma: "Ley de Vigilancia y Seguridad Privada · Buenas prácticas de seguridad física (ASIS International)",evidencia: "Contrato vigente con la empresa de seguridad",hallazgo: "Vigilancia humana: {rg_rob_vig_existe}."},
    {codigo: "GAR-ROB-02",tipo: "Garantía",prioridad: "Media",norma: "Ley de Vigilancia y Seguridad Privada · Buenas prácticas de seguridad física (ASIS International)",evidencia: "Contrato vigente con la empresa de seguridad",hallazgo: "Vigilancia: {rg_rob_vig_existe}; armada: {rg_rob_vig_armada}; turnos: {rg_rob_vig_turnos}."},
    {codigo: "GAR-ROB-03",tipo: "Garantía",prioridad: "Alta",norma: "Ley de Vigilancia y Seguridad Privada · Buenas prácticas de seguridad física (ASIS International)",evidencia: "Contrato vigente con la empresa de seguridad",hallazgo: "Vigilancia: {rg_rob_vig_existe}; armada: {rg_rob_vig_armada}; días: {rg_rob_vig_dias}."},
    {codigo: "GAR-ROB-04",tipo: "Garantía",prioridad: "Media",norma: "Buenas prácticas de seguridad física (ASIS International)",evidencia: "Fotos de las cámaras y del grabador",hallazgo: "CCTV: {rg_rob_cctv_existe}; cobertura: {rg_rob_cctv_cobertura}."},
    {codigo: "GAR-ROB-05",tipo: "Garantía",prioridad: "Alta",norma: "",evidencia: "Contrato de monitoreo de la alarma",hallazgo: "Alarma de intrusión: {rg_rob_alarma_existe}."},
    {codigo: "GAR-ROB-06",tipo: "Garantía",prioridad: "Media",norma: "",evidencia: "Contrato de monitoreo y respuesta armada",hallazgo: "Monitoreo de la alarma: {rg_rob_alarma_monitoreo}."},
    {codigo: "GAR-ROB-07",tipo: "Garantía",prioridad: "Baja",norma: "",evidencia: "Fotos de los sensores instalados",hallazgo: "Activación de la alarma: {rg_rob_alarma_activacion}."},
    {codigo: "GAR-ROB-08",tipo: "Garantía",prioridad: "Baja",norma: "",evidencia: "Fotos de los sensores instalados",hallazgo: "Activación de la alarma: {rg_rob_alarma_activacion}."},
    {codigo: "GAR-DYV-01",tipo: "Garantía",prioridad: "Media",norma: "",evidencia: "Fotos del área de caja",hallazgo: "Vidrios blindados en caja: {rg_dyv_vidrios_blindados_caja}."},
    {codigo: "GAR-DYV-02",tipo: "Garantía",prioridad: "Alta",norma: "",evidencia: "Fotos del botón de pánico y contrato de monitoreo",hallazgo: "Botón de pánico en caja: {rg_dyv_boton_panico_caja}."},
    {codigo: "GAR-DYV-03",tipo: "Garantía",prioridad: "Alta",norma: "",evidencia: "Fotos de la caja fuerte empotrada",hallazgo: "Resguardo: {rg_dyv_resguardo}."},
    {codigo: "GAR-DYV-04",tipo: "Garantía",prioridad: "Media",norma: "",evidencia: "Protocolo de traslado con resguardo policial",hallazgo: "Transporte de valores: {rg_dyv_transporte}."},
    {codigo: "GAR-DYV-05",tipo: "Garantía",prioridad: "Alta",norma: "Ley de Vigilancia · Seguridad Privada",evidencia: "Contrato con la empresa de transporte de valores",hallazgo: "Transporte de valores: {rg_dyv_transporte}."},
    {codigo: "DOC-01",tipo: "Documento",prioridad: "Media",norma: "",evidencia: "Bitácoras y cronograma de mantenimientos",hallazgo: "Plan de mantenimiento: {rg_ee_plan_mantenimiento}."},
    {codigo: "DOC-02",tipo: "Documento",prioridad: "Media",norma: "",evidencia: "Listado detallado y valorado de bienes",hallazgo: "Equipos registrados en el inventario: {conteo rg_ee_equipos}."},
    {codigo: "DOC-03",tipo: "Documento",prioridad: "Alta",norma: "",evidencia: "Copia del permiso"},
    {codigo: "DOC-04",tipo: "Documento",prioridad: "Media",norma: "NFPA 101",evidencia: "Plan con sello de aprobación"},
    {codigo: "DOC-05",tipo: "Documento",prioridad: "Media",norma: "NFPA 10",evidencia: "Certificados del proveedor"},
    {codigo: "REC-01",tipo: "Recomendación de mejora",prioridad: "Baja",norma: "NEC-SB-IE · NTE INEN-ISO 3864",evidencia: "Fotos de los tableros rotulados"},
    {codigo: "REC-02",tipo: "Recomendación de mejora",prioridad: "Baja",norma: "NFPA 70 · NFPA 70B · NEC-SB-IE",evidencia: "Diagrama unifilar y planos eléctricos actualizados",hallazgo: "Planos eléctricos actualizados: {rg_ele_chk_14}; mantenimiento eléctrico: {rg_ele_mantenimiento}."},
    {codigo: "REC-03",tipo: "Recomendación de mejora",prioridad: "Baja",norma: "NFPA 10",evidencia: "Tarjetas de inspección mensual"},
    {codigo: "REC-04",tipo: "Recomendación de mejora",prioridad: "Baja",norma: "NFPA 101",evidencia: "Fotos de la sectorización"},
    {codigo: "REC-05",tipo: "Recomendación de mejora",prioridad: "Baja",norma: "NEC-SE-DS (Norma Ecuatoriana de la Construcción · peligro sísmico)",evidencia: "Fotos de los anclajes instalados",hallazgo: "Zona sísmica: {rg_nat_zona_sismica}; exposición sísmica: {rg_nat_exposicion·Sísmico}; altura de apilamiento: {rg_alm_altura_apilamiento·Bodega 1} m.",ubicacion: "Bodega 1 · [rg_alm_nombre]"},
    {codigo: "PRE-01",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"},
    {codigo: "PRE-02",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"},
    {codigo: "PRE-03",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"},
    {codigo: "PRE-04",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"},
    {codigo: "PRE-05",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"},
    {codigo: "PRE-06",tipo: "Preexistencia",prioridad: "Media",norma: "NEC-SE-DS",evidencia: "Informe técnico y fotos de la reparación"}
  ],

  // 2 · Categorías de licencia de conducir (Ecuador). Reemplazan las opciones de veh_tipo_licencia (antes A, B, C, D, E, F, G).
  licencias: [
    { codigo: "A", tipo: "No profesional", descripcion: "Motocicletas, tricimotos y cuadrones" },
    { codigo: "A1", tipo: "Profesional", descripcion: "Mototaxis y tricimotos de transporte comercial" },
    { codigo: "B", tipo: "No profesional", descripcion: "Vehículos livianos de hasta 3,5 t y hasta 9 pasajeros" },
    { codigo: "C1", tipo: "Profesional", descripcion: "Vehículos policiales, militares, municipales y ambulancias" },
    { codigo: "C", tipo: "Profesional", descripcion: "Taxis y vehículos livianos de transporte comercial" },
    { codigo: "D1", tipo: "Profesional", descripcion: "Transporte escolar, institucional y de turismo hasta 25 pasajeros" },
    { codigo: "D", tipo: "Profesional", descripcion: "Buses de transporte de pasajeros" },
    { codigo: "E1", tipo: "Profesional", descripcion: "Vehículos de emergencia y de mercancías peligrosas" },
    { codigo: "E", tipo: "Profesional", descripcion: "Camiones pesados y extrapesados, con o sin remolque" },
    { codigo: "F", tipo: "No profesional", descripcion: "Vehículos adaptados para personas con discapacidad" },
    { codigo: "G", tipo: "Especial", descripcion: "Maquinaria agrícola y equipo caminero" },
  ],

  // 3 · Marcas, modelos y versiones (DEC-079 · EX-0b3 · DEC-326: las 9 del catálogo central 1.2, en MAYÚSCULAS). Opciones de veh_marca (obligatoria) y de veh_modelo (opcional) filtradas por la marca.
  //     Opción visible de veh_modelo: el modelo y cada "modelo versión" (SPORTAGE y SPORTAGE LX son válidos). Las comparaciones no distinguen mayúsculas ni tildes.
  //     Incluye todos los pares de datos-ejemplo.js y de datos-pruebas-ia.js, más Chevrolet Sail, Kia Soluto y Mazda CX-30 (carga masiva de demo, etapa 16g; Chery queda fuera a propósito). "Otra" no existe: un valor fuera del catálogo queda Por confirmar.
  marcas: [
    {"marca":"CHEVROLET","modelos":[{"modelo":"ONIX","versiones":["LT"]},{"modelo":"D-MAX","versiones":[]},{"modelo":"SAIL","versiones":[]}]},
    {"marca":"KIA","modelos":[{"modelo":"SPORTAGE","versiones":["LX"]},{"modelo":"SELTOS","versiones":[]},{"modelo":"SOLUTO","versiones":[]},{"modelo":"NIRO","versiones":[]}]},
    {"marca":"HYUNDAI","modelos":[{"modelo":"TUCSON","versiones":["GL"]},{"modelo":"CRETA","versiones":[]}]},
    {"marca":"TOYOTA","modelos":[{"modelo":"COROLLA CROSS","versiones":[]},{"modelo":"HILUX","versiones":["4X4"]},{"modelo":"FORTUNER","versiones":[]}]},
    {"marca":"MAZDA","modelos":[{"modelo":"CX-5","versiones":[]},{"modelo":"CX-30","versiones":[]}]},
    {"marca":"RENAULT","modelos":[{"modelo":"DUSTER","versiones":[]}]},
    {"marca":"NISSAN","modelos":[{"modelo":"FRONTIER","versiones":[]}]},
    {"marca":"FORD","modelos":[{"modelo":"FUSION HIBRIDO","versiones":[]}]},
    {"marca":"HONDA","modelos":[{"modelo":"CB190R","versiones":[]}]},
  ],

  // 4 · WMI (ISO 3780) para la fila "Codificación del VIN" de IA-04-VL (DEC-080). Carga parcial: códigos de los VIN de ejemplo y de las
  //     marcas del catálogo. Un WMI que no está aquí: "Servicio no disponible" con la observación "WMI no registrado en el catálogo".
  //     Fabricante o país distintos de veh_marca o veh_pais_origen: "Con novedad".
  wmi: [
    {"wmi":"9BG","pais":"BRASIL","marca":"CHEVROLET","fabricante":"General Motors do Brasil"},
    {"wmi":"9BR","pais":"BRASIL","marca":"TOYOTA","fabricante":"Toyota do Brasil"},
    {"wmi":"JTD","pais":"JAPON","marca":"TOYOTA","fabricante":"Toyota Motor Corporation"},
    {"wmi":"KNA","pais":"COREA DEL SUR","marca":"KIA","fabricante":"Kia Corporation"},
    {"wmi":"KND","pais":"COREA DEL SUR","marca":"KIA","fabricante":"Kia Corporation (SUV y MPV)"},
    {"wmi":"KMH","pais":"COREA DEL SUR","marca":"HYUNDAI","fabricante":"Hyundai Motor Company"},
    {"wmi":"JM3","pais":"JAPON","marca":"MAZDA","fabricante":"Mazda Motor Corporation (SUV)"},
    {"wmi":"3N1","pais":"MEXICO","marca":"NISSAN","fabricante":"Nissan Mexicana"},
    {"wmi":"VF1","pais":"FRANCIA","marca":"RENAULT","fabricante":"Renault"},
  ],

  // 5 · Mapas de referencia por amenaza (DEC-081, completa DEC-070). Una fuente por instancia fija de m04. IA-04 la usa para ev_mapa_amenaza
  //     con el punto del predio, solo para amenazas con exposición registrada. Mientras la conexión no esté configurada: "Simulada".
  //     Los nombres de las 5 primeras son los que ya muestran las leyendas de 20195 (sin cambio).
  mapasAmenaza: [
    { amenaza: "Sísmico", fuente: "Zonificación sísmica NEC-15", institucion: "Ministerio de Desarrollo Urbano y Vivienda (NEC-SE-DS)", estado: "Simulada" },
    { amenaza: "Inundación", fuente: "Amenaza por inundación SNGR", institucion: "Secretaría Nacional de Gestión de Riesgos", estado: "Simulada" },
    { amenaza: "Volcánico", fuente: "Amenaza volcánica IG-EPN", institucion: "Instituto Geofísico de la Escuela Politécnica Nacional", estado: "Simulada" },
    { amenaza: "Vientos y rayos", fuente: "Vientos y tormentas INAMHI", institucion: "Instituto Nacional de Meteorología e Hidrología", estado: "Simulada" },
    { amenaza: "Deslizamiento", fuente: "Susceptibilidad a movimientos en masa SNGR", institucion: "Secretaría Nacional de Gestión de Riesgos", estado: "Simulada" },
    { amenaza: "Maremoto", fuente: "Amenaza por tsunami INOCAR", institucion: "Instituto Oceanográfico y Antártico de la Armada", estado: "Simulada" },
  ],

  // 7 · Colores del vehículo (etapa C2-7b · DEC-186 ampliada, 18/10/2026 20:30, Andrea Salazar, motivo: «Color con catálogo maestro»). Son los 15 colores que
  //     ya usaba el prototipo (antes en datos-llenado.js). Catálogo de origen del campo veh_color.
  colores: ["BLANCO","NEGRO","GRIS","PLATA","ROJO","AZUL","VERDE","AMARILLO","NARANJA","CAFE","BEIGE","VINO","DORADO","CELESTE","OTRO"],
  historialColores: {"fecha":"18/10/2026 20:30","motivo":"Color con catálogo maestro (etapa C2-7b): los 15 colores que ya usaba la plantilla","persona":"Andrea Salazar"},

  // 7b · Extras del vehículo (etapa EX-0b3 · DEC-326 · DEC-322, SQL 121): catálogo de origen de la columna «Extra» de veh_extras (Nueva solicitud, plantilla de Excel y formularios).
  //      { nombre, estado, aplicaA ("Todas" o tipos), foto, detalle }. Los «Inactivo» no se ofrecen. Copia exacta del catálogo central de la base 1.2.
  extras: [
    {"foto":true,"estado":"Vigente","nombre":"Aros de aleación","aplicaA":"Todas","detalle":["Marca","Rin (pulgadas)"]},
    {"foto":true,"estado":"Vigente","nombre":"Láminas de seguridad","aplicaA":"Todas","detalle":["Marca"]},
    {"foto":true,"estado":"Vigente","nombre":"Neblineros","aplicaA":"Todas","detalle":["Marca"]},
    {"foto":true,"estado":"Vigente","nombre":"Estribos","aplicaA":["suv","camioneta"],"detalle":["Material"]},
    {"foto":true,"estado":"Vigente","nombre":"Barra antivuelco","aplicaA":["camioneta"],"detalle":["Material"]},
    {"foto":true,"estado":"Vigente","nombre":"Cubre balde","aplicaA":["camioneta"],"detalle":["Tipo (lona, rígido)"]},
    {"foto":true,"estado":"Vigente","nombre":"Radio con pantalla","aplicaA":"Todas","detalle":["Marca","Modelo"]},
    {"foto":true,"estado":"Vigente","nombre":"Cámara de retro","aplicaA":"Todas","detalle":["Marca"]},
    {"foto":true,"estado":"Vigente","nombre":"Sensores de parqueo","aplicaA":"Todas","detalle":["Marca"]},
    {"foto":true,"estado":"Vigente","nombre":"Portaequipaje","aplicaA":["suv","camioneta"],"detalle":["Marca"]},
    {"foto":true,"estado":"Vigente","nombre":"Sistema de sonido","aplicaA":"Todas","detalle":["Marca","Componentes"]},
  ],
  historialExtras: {"fecha":"30/11/2026","motivo":"DEC-322: catálogo de extras de vehículo (desde los extras publicados de la autoinspección)","persona":"Asesoría SIRIUS (SQL 121)"},

  // 8 · Motivos de no inspección de un vehículo en una visita (etapa R-0 · DEC-245, 18/10/2026 20:30, Andrea Salazar, motivo: «Varios vehículos en una visita»). Dos listas: la del inspector (app del inspector)
  //     y la del cliente (autoinspección). «Otro» exige detalle. Las apps leen este catálogo; el back-office muestra el motivo que guarda la base en casos[].riesgos[].noInspeccionado.
  motivosnoinsp: [
    {lista: "Inspector", nombre: "El vehículo no está en el sitio", detalle: "No"},
    {lista: "Inspector", nombre: "El cliente no lo autoriza", detalle: "No"},
    {lista: "Inspector", nombre: "El vehículo está, pero no está disponible", detalle: "No"},
    {lista: "Inspector", nombre: "Otro", detalle: "Sí"},
    {lista: "Cliente", nombre: "No tengo el vehículo conmigo", detalle: "No"},
    {lista: "Cliente", nombre: "El vehículo no es mío", detalle: "No"},
    {lista: "Cliente", nombre: "Otro", detalle: "Sí"}
  ],
  historialMotivosnoinsp: { fecha: "18/10/2026 20:30", persona: "Andrea Salazar", motivo: "Motivos de no inspección de un vehículo en una visita (etapa R-0 · DEC-245)" },

  // 9 · Países (etapa CT-1 · DEC-308 · SQL 108, copia exacta de lo publicado en la base): 197 países ISO en español, MAYÚSCULAS y sin tildes.
  //     Catálogo de origen de em_pais (Equipo y maquinaria) y veh_pais_origen (Vehículos livianos); se administra en Catálogos › Países.
  paises: [
    "AFGANISTAN", "ALBANIA", "ALEMANIA", "ANDORRA", "ANGOLA", "ANTIGUA Y BARBUDA", "ARABIA SAUDITA", "ARGELIA", "ARGENTINA", "ARMENIA",
    "AUSTRALIA", "AUSTRIA", "AZERBAIYAN", "BAHAMAS", "BANGLADES", "BARBADOS", "BAREIN", "BELGICA", "BELICE", "BENIN",
    "BIELORRUSIA", "BIRMANIA", "BOLIVIA", "BOSNIA Y HERZEGOVINA", "BOTSUANA", "BRASIL", "BRUNEI", "BULGARIA", "BURKINA FASO", "BURUNDI",
    "BUTAN", "CABO VERDE", "CAMBOYA", "CAMERUN", "CANADA", "CATAR", "CHAD", "CHILE", "CHINA", "CHIPRE",
    "COLOMBIA", "COMORAS", "CONGO", "COREA DEL NORTE", "COREA DEL SUR", "COSTA DE MARFIL", "COSTA RICA", "CROACIA", "CUBA", "DINAMARCA",
    "DOMINICA", "ECUADOR", "EGIPTO", "EL SALVADOR", "EMIRATOS ARABES UNIDOS", "ERITREA", "ESLOVAQUIA", "ESLOVENIA", "ESPANA", "ESTADOS UNIDOS",
    "ESTONIA", "ESUATINI", "ETIOPIA", "FILIPINAS", "FINLANDIA", "FIYI", "FRANCIA", "GABON", "GAMBIA", "GEORGIA",
    "GHANA", "GRANADA", "GRECIA", "GUATEMALA", "GUINEA", "GUINEA ECUATORIAL", "GUINEA-BISAU", "GUYANA", "HAITI", "HONDURAS",
    "HONG KONG", "HUNGRIA", "INDIA", "INDONESIA", "IRAK", "IRAN", "IRLANDA", "ISLANDIA", "ISLAS MARSHALL", "ISLAS SALOMON",
    "ISRAEL", "ITALIA", "JAMAICA", "JAPON", "JORDANIA", "KAZAJISTAN", "KENIA", "KIRGUISTAN", "KIRIBATI", "KUWAIT",
    "LAOS", "LESOTO", "LETONIA", "LIBANO", "LIBERIA", "LIBIA", "LIECHTENSTEIN", "LITUANIA", "LUXEMBURGO", "MACEDONIA DEL NORTE",
    "MADAGASCAR", "MALASIA", "MALAUI", "MALDIVAS", "MALI", "MALTA", "MARRUECOS", "MAURICIO", "MAURITANIA", "MEXICO",
    "MICRONESIA", "MOLDAVIA", "MONACO", "MONGOLIA", "MONTENEGRO", "MOZAMBIQUE", "NAMIBIA", "NAURU", "NEPAL", "NICARAGUA",
    "NIGER", "NIGERIA", "NORUEGA", "NUEVA ZELANDA", "OMAN", "PAISES BAJOS", "PAKISTAN", "PALAOS", "PANAMA", "PAPUA NUEVA GUINEA",
    "PARAGUAY", "PERU", "POLONIA", "PORTUGAL", "PUERTO RICO", "REINO UNIDO", "REPUBLICA CENTROAFRICANA", "REPUBLICA CHECA", "REPUBLICA DEMOCRATICA DEL CONGO", "REPUBLICA DOMINICANA",
    "RUANDA", "RUMANIA", "RUSIA", "SAMOA", "SAN CRISTOBAL Y NIEVES", "SAN MARINO", "SAN VICENTE Y LAS GRANADINAS", "SANTA LUCIA", "SANTO TOME Y PRINCIPE", "SENEGAL",
    "SERBIA", "SEYCHELLES", "SIERRA LEONA", "SINGAPUR", "SIRIA", "SOMALIA", "SRI LANKA", "SUDAFRICA", "SUDAN", "SUDAN DEL SUR",
    "SUECIA", "SUIZA", "SURINAM", "TAILANDIA", "TAIWAN", "TANZANIA", "TAYIKISTAN", "TIMOR ORIENTAL", "TOGO", "TONGA",
    "TRINIDAD Y TOBAGO", "TUNEZ", "TURKMENISTAN", "TURQUIA", "TUVALU", "UCRANIA", "UGANDA", "URUGUAY", "UZBEKISTAN", "VANUATU",
    "VATICANO", "VENEZUELA", "VIETNAM", "YEMEN", "YIBUTI", "ZAMBIA", "ZIMBABUE"
  ],
  historialPaises: {"fecha": "28/11/2026 01:03", "motivo": "DEC-308: catálogo de países (ISO, en español, MAYÚSCULAS sin tildes)", "persona": "Asesoría SIRIUS (SQL 108)"},

  // 10 · Marcas y modelos de maquinaria (etapa CT-1 · DEC-308 · SQL 108): [{ marca, modelos: [{ modelo }] }] en MAYÚSCULAS, desde SIRIUS_EQUIPOS.marcasModelos.
  //      Catálogos de origen «Marcas de maquinaria» (marcasMaquinaria → em_marca) y «Modelos de maquinaria» (modelosMaquinaria → em_modelo, depende de em_marca).
  //      Se administra en Catálogos › Marcas y modelos de equipo. Nueva solicitud de Equipo sigue con SIRIUS_EQUIPOS.marcasModelos hasta la etapa EQ-1.
  // CAT-1b · SQL 138: catálogos nuevos de texto (MAYÚSCULAS y sin tildes en Vehículos), con las opciones que tenían los campos del formulario vigente
  // (adjunto mapa_catalogos_campos.xlsx). tiposVehiculo y clasesVehiculo: el adjunto muestra 6 de 12 y 6 de 9; se suman las de la lista propia del prototipo
  // (SUV, OTROS y FURGONETA). Los administra Catálogos (Tipos de vehículo, Clases de vehículo, Combustibles, Usos del vehículo, Usos del equipo) y los lee catalogoValores(id).
  tiposVehiculo: ["SEDAN", "COUPE", "HATCHBACK", "JEEP", "CABINA SIMPLE", "CABINA DOBLE", "SUV", "OTROS"],
  clasesVehiculo: ["AUTOMOVIL", "CAMIONETA", "MOTOCICLETA", "JEEP", "VEHICULO UTILITARIO", "VEHICULO ESPECIAL", "FURGONETA"],
  combustibles: ["GASOLINA", "DIESEL", "HIBRIDO", "ELECTRICO"],
  usosVehiculo: ["PARTICULAR", "COMERCIAL", "PUBLICO", "CUENTA PROPIA", "ALQUILER"],
  usosEquipo: ["Propio", "Alquiler a terceros", "Contratista"],
  historialCatalogosVinculados: {"fecha": "03/12/2026 20:48", "motivo": "SQL 138: catálogos de los campos vinculados (las opciones que ya tenían los campos)", "persona": "Asesoría SIRIUS (SQL 138)"},
  // AV-2 · SQL 140: las piezas de las grillas de averías según la ubicación (Externa o Interna): cuatro catálogos de texto editables (Catálogos › grupo «Averías»). Son las piezas que
  // ya traía «Pieza o zona» (veh_av_pieza y em_av_pieza) separadas por ubicación; la columna toma uno u otro según «Ubicación» (catPor) y los lee catalogoValores(id).
  piezasExtVehiculo: ["Balde", "Capó", "Carrocería o plataforma trasera", "Chasis (largueros)", "Compuerta posterior", "Costado posterior derecho", "Costado posterior izquierdo", "Guardafango delantero derecho", "Guardafango delantero izquierdo", "Guardafango posterior derecho", "Guardafango posterior izquierdo", "Luneta", "Maletero o compuerta", "Parabrisas", "Parachoques delantero", "Parachoques posterior", "Parte posterior y luces", "Puerta delantera derecho", "Puerta delantera izquierdo", "Puerta derecha", "Puerta izquierda (conductor)", "Puerta posterior derecho", "Puerta posterior izquierdo", "Ruedas traseras derechas", "Ruedas traseras izquierdas", "Tanque de combustible", "Tanque o caja de baterías", "Techo", "Techo de cabina", "Vidrio posterior de la cabina"],
  piezasIntVehiculo: ["Tablero", "Volante", "Consola central", "Asientos delanteros", "Asientos posteriores", "Tapicería", "Techo interior", "Alfombras", "Cajuela o balde"],
  piezasExtEquipo: ["Brazos de empuje", "Brazos de levante", "Brazos del cargador", "Cabina", "Cabina (estructura ROPS)", "Capó y motor", "Carcasa", "Chasis y articulación", "Compartimento del motor", "Contrapeso", "Contrapeso y parrilla", "Cucharón", "Cucharón cargador (delantero)", "Cucharón de la retro (trasero)", "Cucharón o implemento", "Enganche y barra de tiro", "Escape y filtro de aire", "Estabilizador derecho", "Estabilizador izquierdo", "Guardafango trasero derecho", "Guardafango trasero izquierdo", "Hoja (cuchilla)", "Horquillas", "Lanza de remolque", "Motor", "Mástil", "Neumáticos", "Neumáticos delanteros", "Neumáticos posteriores", "Oruga derecha", "Oruga izquierda", "Orugas y rodaje", "Panel o rejilla", "Parte trasera y desgarrador", "Pluma y brazo", "Pluma y brazo de la retro", "Rueda delantera derecha", "Rueda delantera izquierda", "Rueda trasera derecha", "Rueda trasera izquierda", "Techo protector"],
  piezasIntEquipo: ["Cabina", "Asiento del operador", "Tablero y mandos", "Palancas"],
  historialCatalogosAverias: {"fecha": "04/12/2026 12:40", "motivo": "SQL 140: piezas de las averías separadas en externas e internas (vehículo y equipo)", "persona": "Asesoría SIRIUS (SQL 140)"},

  marcasMaquinaria: [
    {"marca": "CATERPILLAR", "modelos": [{"modelo": "966M XE"}, {"modelo": "950 GC"}, {"modelo": "320 GX"}, {"modelo": "416F2"}, {"modelo": "140 GC"}]},
    {"marca": "KOMATSU", "modelos": [{"modelo": "PC210LC-11"}, {"modelo": "WA380-8"}, {"modelo": "D61PX-24"}]},
    {"marca": "JOHN DEERE", "modelos": [{"modelo": "310L"}, {"modelo": "624P"}, {"modelo": "6125J"}]},
    {"marca": "TOYOTA", "modelos": [{"modelo": "8FGU25"}, {"modelo": "8FD30"}]},
    {"marca": "VOLVO", "modelos": [{"modelo": "L120H"}, {"modelo": "EC220E"}]},
    {"marca": "JCB", "modelos": [{"modelo": "3CX"}, {"modelo": "540-170"}]}
  ],
  historialMarcasMaquinaria: {"fecha": "28/11/2026 01:03", "motivo": "DEC-308: marcas y modelos de maquinaria (desde SIRIUS_EQUIPOS)", "persona": "Asesoría SIRIUS (SQL 108)"},

  // 6 · Ajuste VL-F1 de la plantilla "Vehículos livianos" v1 (mismo mecanismo que F1 a F3 de RG). Solo cambia de dónde salen las opciones:
  //     no cambia campos, obligatoriedad ni etiquetas. "Elegible para IA" y "Cédula o RUC" siguen en el backlog.
  //     Etapa C2-7b: el vínculo ya no está programado en datos-ejemplo.js; lo declaran los atributos «Catálogo de origen» y «Depende de» de cada
  //     campo (datos-llenado.js) y lo aplica sirius-llenado.js. Este bloque queda como registro del ajuste.
  // RG-2c · SQL 197 · 13/12/2026: Catálogos › Parámetros de cálculo. Los leen las fórmulas de los campos «Cálculo» con PARAMETRO("clave") y TABLA("tabla", {campo}, "columna")
  //     (sirius-formulas.js v1.3). Cada tabla: columnas { clave, nombre, tipo: 'Número' | 'Texto' } y filas { clave, <columna>: valor }; con origen, las filas son las de otro
  //     catálogo (window[configuracion][lista], la clave en su campo origen.clave) y se editan allí. coincidencia: cómo se busca la fila por el valor del campo.
  //     Las filas de las tablas son de ejemplo hasta que el negocio confirme sus valores.
  parametrosCalculo: {
    parametros: [
      { clave: "m2_por_detector_humo", nombre: "Área por detector de humo", valor: 84, unidad: "m²", fuente: "NFPA 72", nota: "Detector puntual, techo liso" },
    ],
    tablas: [
      { clave: "nfpa10_cobertura", nombre: "Cobertura por extintor según el tipo de riesgo", fuente: "NFPA 10", nota: "Área máxima que cubre un extintor 2-A",
        columnas: [{ clave: "m2", nombre: "Área por extintor (m²)", tipo: "Número" }],
        filas: [{ clave: "Ligero", m2: 557.4 }, { clave: "Ordinario", m2: 278.7 }, { clave: "Extra", m2: 185.8 }] },
      { clave: "nec15_zona_sismica", nombre: "Factor Z por zona sísmica", fuente: "NEC-15 · NEC-SE-DS", nota: "Aceleración máxima en roca esperada, como fracción de g",
        columnas: [{ clave: "z", nombre: "Factor Z", tipo: "Número" }, { clave: "peligro", nombre: "Peligro sísmico", tipo: "Texto" }],
        filas: [{ clave: "Zona I", z: 0.15, peligro: "Intermedia" }, { clave: "Zona II", z: 0.25, peligro: "Alta" }, { clave: "Zona III", z: 0.30, peligro: "Alta" },
          { clave: "Zona IV", z: 0.35, peligro: "Alta" }, { clave: "Zona V", z: 0.40, peligro: "Alta" }, { clave: "Zona VI", z: 0.50, peligro: "Muy alta" }] },
      { clave: "altura_por_pisos", nombre: "Altura según el número de pisos", fuente: "Suscripción técnica", nota: "3 m por piso, con el mayor número de pisos del rango",
        columnas: [{ clave: "m", nombre: "Altura (m)", tipo: "Número" }],
        filas: [{ clave: "1–2 pisos", m: 6 }, { clave: "3–5 pisos", m: 15 }, { clave: "Más de 5", m: 18 }] },
      { clave: "provincia_region", nombre: "Región según la provincia", fuente: "INEC · división político-administrativa", nota: "",
        columnas: [{ clave: "region", nombre: "Región", tipo: "Texto" }],
        filas: [
        { clave: "Esmeraldas", region: "Costa" },
        { clave: "Manabí", region: "Costa" },
        { clave: "Los Ríos", region: "Costa" },
        { clave: "Guayas", region: "Costa" },
        { clave: "Santa Elena", region: "Costa" },
        { clave: "El Oro", region: "Costa" },
        { clave: "Santo Domingo de los Tsáchilas", region: "Costa" },
        { clave: "Carchi", region: "Sierra" },
        { clave: "Imbabura", region: "Sierra" },
        { clave: "Pichincha", region: "Sierra" },
        { clave: "Cotopaxi", region: "Sierra" },
        { clave: "Tungurahua", region: "Sierra" },
        { clave: "Bolívar", region: "Sierra" },
        { clave: "Chimborazo", region: "Sierra" },
        { clave: "Cañar", region: "Sierra" },
        { clave: "Azuay", region: "Sierra" },
        { clave: "Loja", region: "Sierra" },
        { clave: "Sucumbíos", region: "Oriente" },
        { clave: "Napo", region: "Oriente" },
        { clave: "Orellana", region: "Oriente" },
        { clave: "Pastaza", region: "Oriente" },
        { clave: "Morona Santiago", region: "Oriente" },
        { clave: "Zamora Chinchipe", region: "Oriente" },
        { clave: "Galápagos", region: "Galápagos" },
        ] },
      { clave: "ciiu", nombre: "Riesgo según la actividad CIIU", fuente: "Catálogo CIIU", nota: "Las filas son las del catálogo CIIU",
        columnas: [{ clave: "descripcion", nombre: "Descripción", tipo: "Texto" }, { clave: "riesgo", nombre: "Riesgo", tipo: "Texto" }],
        filas: [], origen: { configuracion: "SIRIUS_CATALOGO_CIIU", lista: "actividades", clave: "codigo" } },
    ],
    coincidencia: { separadores: [" ", "·", "-"], mayusculas: false, tildes: false, texto: "La fila cuya clave es igual al valor del campo o con la que empieza el valor, seguida de espacio, «·» o «-»; sin distinguir mayúsculas ni tildes" },
    historial: [
      { fecha: "13/12/2026 09:00", persona: "Andrea Salazar", motivo: "Carga de Parámetros de cálculo (SQL 197)", detalle: "1 parámetro y 5 tablas" },
    ],
  },

  ajustePlantillaVL: {
    plantilla: "Vehículos livianos", version: "1", ajuste: "VL-F1", fecha: "18/10/2026 20:20", persona: "Andrea Salazar",
    motivo: "Opciones desde los catálogos maestros",
    campos: [
      { clave: "veh_marca", opciones: "Catálogo Marcas y modelos (marca)" },
      { clave: "veh_modelo", opciones: "Catálogo Marcas y modelos (modelos y versiones de la marca elegida)" },
      { clave: "veh_tipo_licencia", opciones: "Catálogo Categorías de licencia (11)" },
    ],
  },

  esperado: {
    plantillaVL: "94 campos sin cambio; veh_tipo_licencia con 11 opciones; historial con la entrada VL-F1",
    resumen20195: "Mismas 4 páginas. Cambian 5 fichas: GAR-INC-03 (norma), GAR-INC-07 (Media · Garantía; separador ·), GAR-ROB-01 (norma y Media · Garantía), REC-02 (norma y Baja · Recomendación), REC-05 (Baja · Recomendación). Evidencias y hallazgos sin cambio",
    informeTecnico20195: "Sin cambio de páginas; las leyendas de los 5 mapas, iguales",
    pruebaIA04VL: "33 de 34 sin cambio (la codificación del VIN no entra en el cálculo). Al ejecutar de nuevo vlp1 y vlp2: Codificación del VIN Sin novedad",
    casos: "Ningún caso cambia de estado, asegurabilidad ni verificaciones guardadas",
  },
};
