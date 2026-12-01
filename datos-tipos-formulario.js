// SIRIUS · Tipos de cada formulario (etapa T-2a · DEC-328). Copia de lo que guarda la base (SQL 123) para el prototipo sin la conexión.
// · tiposPorFormulario: los tipos («tipos») de la versión vigente de cada formulario, por nombre; ids del catálogo de tipos
//   (SIRIUS_SILUETAS.carrocerias, versión versionSiluetas). Un tipo pertenece a un solo formulario vigente.
// · campoSistema: «Tipo de vehículo inspeccionado» (veh_tipo_inspeccion), campo de sistema de Vehículos livianos vigente, después de «Tipo de Vehículo».
// Formularios lo aplica al sembrar (tiposSemilla); con la conexión, las versiones traen sus «tipos» y «pasosNoAplica» de la base.
window.SIRIUS_TIPOS_FORMULARIO = {
 "versionSiluetas": "2.2",
 "tiposPorFormulario": {
  "Motos": [
   "moto"
  ],
  "Pesados": [],
  "Equipo y maquinaria": [
   "cargadora",
   "excavadora",
   "montacargas",
   "tractor",
   "retroexcavadora",
   "bulldozer",
   "generico"
  ],
  "Vehículos livianos": [
   "sedan",
   "suv",
   "camioneta",
   "camion"
  ],
  "Ubicación – Ramos Generales": []
 },
 "campoSistema": {
  "by": {
   "A": "Cliente",
   "D": "Back-office",
   "P": "Inspector",
   "V": "Inspector"
  },
  "def": "",
  "fmt": "Ninguno",
  "key": "veh_tipo_inspeccion",
  "max": "",
  "min": "",
  "req": {
   "A": false,
   "D": false,
   "P": false,
   "V": false
  },
  "src": [],
  "vis": null,
  "code": "VEH_TIPO_INSPECCION",
  "cols": [],
  "core": false,
  "dest": "",
  "foot": "",
  "help": "Lo llena el sistema con el tipo del bien (de la solicitud o el confirmado en la inspección). Sirve para «Mostrar si» en los campos que aplican solo a algunos tipos.",
  "lmax": "",
  "opts": [
   "Sedán",
   "SUV o Jeep",
   "Camioneta",
   "Motocicleta",
   "Camión o pesado"
  ],
  "rows": [],
  "type": "Catálogo",
  "label": "Tipo de vehículo inspeccionado",
  "preex": false,
  "rules": false,
  "locked": true,
  "alertas": [],
  "formula": "",
  "llenado": {
   "como": "auto",
   "donde": "Campo",
   "fuente": "Modalidad realizada",
   "obligatorio": "terminar"
  }
 }
};
