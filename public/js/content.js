// Todo el contenido editable del sitio vive aquí.
window.DVQ_CONTENT = {
  practicas: [
    { id: "societario", nombre: "Societario y M&A",
      resumen: "Estructuramos, ordenamos y transformamos sociedades, desde el acta anual hasta la compraventa de la compañía.",
      alcance: ["Estado societario", "Actas y reuniones", "Estatutos", "Acuerdos de accionistas", "Due diligence", "Fusiones y escisiones", "Transformaciones", "Joint ventures", "Financiero y bancario"],
      entregables: ["Actas y reformas estatutarias", "Acuerdo de accionistas", "Informe de debida diligencia", "Contratos de compraventa de acciones o activos"],
      cuando: ["Va a entrar o salir un socio", "Planea comprar, vender o fusionar una empresa", "Sus libros y actas están desactualizados", "Negocia una financiación relevante"] },
    { id: "tributario", nombre: "Tributario y Comercio Exterior",
      resumen: "Planeación fiscal, operación aduanera y movilidad internacional de personas, vistas como un solo sistema.",
      alcance: ["Planeación tributaria", "Doble imposición", "Devoluciones", "Operador Económico Autorizado", "Régimen franco", "Aduanas", "Movilidad global", "Derecho migratorio"],
      entregables: ["Concepto y plan tributario", "Solicitud de devolución de impuestos", "Respuesta a requerimientos", "Expediente de visa y plan de asignación"],
      cuando: ["Antes de cerrar una operación con efectos fiscales", "Recibe un requerimiento tributario o aduanero", "Quiere calificar como OEA o en régimen franco", "Va a contratar o trasladar personal extranjero"] },
    { id: "laboral", nombre: "Laboral y Seguridad Social",
      resumen: "Acompañamiento diario a Recursos Humanos y defensa de la empresa cuando hay conflicto.",
      alcance: ["Conceptos", "Demandas laborales", "Liquidaciones", "Conciliaciones y transacciones", "Reglamentos internos", "SST", "Derecho colectivo", "Sustitución patronal"],
      entregables: ["Reglamento interno actualizado", "Liquidaciones y actas de conciliación", "Cartas disciplinarias y de terminación", "Contestación de demandas"],
      cuando: ["Va a iniciar un proceso disciplinario o terminar un contrato", "Cambia la norma y debe ajustar horarios o contratos", "Recibe una demanda o citación", "Maneja trabajadores incapacitados"] },
    { id: "litigio", nombre: "Litigio, Penal y Arbitraje",
      resumen: "Representación como demandante o demandado, en sede administrativa, judicial o arbitral.",
      alcance: ["Defensa penal", "Vía gubernativa", "Tutela y acciones constitucionales", "Insolvencia", "Competencia desleal", "Reglamentos técnicos (SIC)", "Arbitraje nacional e internacional"],
      entregables: ["Estrategia de defensa y mapa de riesgos", "Recursos y demandas", "Representación en audiencias", "Solicitud de admisión a insolvencia"],
      cuando: ["Le notifican un acto administrativo o una demanda", "Enfrenta una investigación de la SIC", "Tiene dificultades para atender sus obligaciones", "Necesita defensa o representación penal"] },
    { id: "patrimonio", nombre: "Patrimonio, Familia y Urbano",
      resumen: "Planeación para familias empresarias con tres factores a la vista: Familia · Empresa · Patrimonio.",
      alcance: ["Protección patrimonial", "Capitulaciones", "Divorcios y liquidaciones", "Sucesiones y testamentos", "Ordenamiento territorial", "Uso del suelo", "Propiedad horizontal", "Asuntos notariales"],
      entregables: ["Estructura patrimonial familiar", "Capitulaciones y testamentos", "Concepto de uso del suelo", "Reglamento de propiedad horizontal"],
      cuando: ["Antes de casarse o formalizar una unión", "Quiere ordenar el relevo generacional", "Va a desarrollar o cambiar el uso de un predio", "Administra una copropiedad"] },
    { id: "publico", nombre: "Ambiental, Público y Gestión",
      resumen: "Licencias, contratación con el Estado, intangibles y sistemas de gestión para operar con respaldo.",
      alcance: ["Licenciamiento ambiental", "Contratación estatal", "Asociaciones Público-Privadas", "Marcas y derechos de autor (SIC, DNDA)", "Protección al consumidor", "Calidad, SST y Ambiental"],
      entregables: ["Solicitud o modificación de licencia", "Propuesta para licitación", "Registro de marca", "Sistema Integrado de Gestión documentado"],
      cuando: ["Su proyecto requiere permiso ambiental", "Quiere participar en una licitación", "Va a lanzar una marca o una campaña", "Un cliente le exige un sistema de gestión"] }
  ],
  // Ilustrativos: NO son casos atendidos. Reemplazar solo con casos autorizados y anonimizados.
  escenarios: [
    { titulo: "Ingreso de un inversionista", problema: "Una sociedad familiar recibe capital externo sin reglas sobre control ni salida.", estructura: "Due diligence, reforma de estatutos y acuerdo de accionistas.", resultado: "Decisiones, dividendos y salida quedan pactados antes del ingreso." },
    { titulo: "Ajuste laboral preventivo", problema: "Turnos y reglamento interno no reflejan los cambios normativos recientes.", estructura: "Diagnóstico laboral, ajuste de reglamento y contratos, guía disciplinaria.", resultado: "Operación alineada con la norma y menor exposición a demandas." },
    { titulo: "Relevo generacional", problema: "El patrimonio de la familia y el de la empresa están mezclados.", estructura: "Separación de sociedades operativas y no operativas, capitulaciones y plan sucesoral.", resultado: "Reglas claras de propiedad y continuidad del negocio." }
  ],
  // Validar con el equipo jurídico antes de publicar.
  notas: [
    { area: "Laboral", norma: "Ley 2101 de 2021", titulo: "La jornada máxima es de 42 horas semanales", texto: "La reducción gradual terminó el 15 de julio de 2026. Conviene revisar turnos, horarios y liquidación de horas extra." },
    { area: "Laboral", norma: "Ley 2466 de 2025", titulo: "Reforma laboral: recargo dominical en ascenso", texto: "El recargo por trabajo dominical y festivo es del 90 % desde julio de 2026 y llega al 100 % en julio de 2027.", url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma_pdf.php?i=260676" },
    { area: "Datos personales", norma: "Circular SIC 003 de 2025", titulo: "Cláusulas modelo para enviar datos a otros países", texto: "La SIC publicó cláusulas contractuales modelo para la transmisión y transferencia internacional de datos." },
    { area: "Societario", norma: "Ley 1258 de 2008", titulo: "La SAS permite pactar a la medida", texto: "Los acuerdos de accionistas depositados en la sociedad son una herramienta clave para ordenar control y salida." },
    { area: "Ambiental", norma: "Decreto 1076 de 2015", titulo: "Un solo decreto para el sector ambiental", texto: "Reúne la reglamentación del sector, incluido el régimen de licencias ambientales." },
    { area: "Litigio", norma: "Ley 1563 de 2012", titulo: "Arbitraje nacional e internacional", texto: "La cláusula compromisoria se define al firmar el contrato. Vale la pena redactarla con cuidado." }
  ]
};
