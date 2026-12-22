/* =====================================================================
   ✏️  CONFIGURACIÓN — el único archivo que necesitas editar
   ---------------------------------------------------------------------
   · Cada bloque está agrupado por la sección que lo usa.
   · Para QUITAR una sección: borra o comenta (//) su línea en "secciones".
   · Para CAMBIAR EL ORDEN: mueve las líneas dentro de "secciones".
   · Para AGREGAR una sección: crea su archivo en /secciones (copia
     _plantilla.js) y agrega su nombre aquí.
   ===================================================================== */
const CONFIG = {

  /* ---------- Orden y secciones activas de la invitación ---------- */
  secciones: [
    "portada",
    "cuenta-regresiva",
    "familia",
    "lugares",
    "pase",
    "vestimenta",
    "regalos",
    "confirmar",
    "pie"
  ],

  /* ---------- General (lo usan varias secciones) ---------- */
  quinceanera: {
    nombre: "Kimberly Naomi",
    apellidos: "Reséndiz Patiño",
    nombreCorto: "Kimberly"
  },
  fechaISO: "2027-02-13T17:00",          // AAAA-MM-DDTHH:MM, hora local
  fechaTexto: "Sábado 13 de febrero de 2027",

  // Dirección donde queda publicada la invitación, terminando en "/"
  // Ejemplo: "https://xvkimberly.github.io/"
  urlBase: "https://dillancarmine.github.io/XV_Kim/",

  /* ---------- Sección: cuenta-regresiva ---------- */
  mensaje: "Hay momentos que se esperan toda la vida. Este es uno de ellos, y no estaría completo sin ustedes. Con la bendición de Dios y el amor de mi familia, los invito a celebrar conmigo mis quince años.",

  /* ---------- Sección: familia ---------- */
  padres: "Sr. Erik Reséndiz Sánchez y Sra. Araceli Patiño Vázquez",
  padrinosHonor: "Sr. Francisco Ortiz Espinosa y Sra. Guadalupe Montoya Miranda",

  /* ---------- Sección: lugares ---------- */
  // tipo: "iglesia" o "salon" (define el ícono)
  eventos: [
    {
      tipo: "iglesia", titulo: "Misa de acción de gracias", hora: "3:00 p. m.",
      lugar: "Parroquia de San Antonio de Padua", dir: "Av. Hidalgo, Manzana 004. Tlatilco, Teoloyucan.",
      mapa: "https://maps.app.goo.gl/NpcXUcuaUvHZMVvj6"
    },
    {
      tipo: "salon", titulo: "Recepción", hora: "4:30 p. m.",
      lugar: "Salón Jardín Campos", dir: "Calle del sol 32. Tlatilco, Teoloyucan",
      mapa: "https://maps.app.goo.gl/5Sn4zpHGbuAfqEDN8"
    }
  ],

  /* ---------- Sección: vestimenta ---------- */
  vestimenta: "Formal. Te pedimos reservar el rojo vino para la quinceañera. Aquí te dejamos algunos colores sugeridos.",
  coloresSugeridos: ["#1c1c1c", "#2c3e66", "#6b6f78", "#e8e2d8"],

  /* ---------- Sección: regalos ---------- */
  regalos: "Tu presencia es el mejor regalo. Si deseas tener un detalle, habrá un lugar reservado.",

  /* ---------- Sección: confirmar ---------- */
  whatsapp: "5565000528",             // con lada de país, solo números
  confirmarAntesDe: "10 de enero",

  /* ---------- Sección: pie ---------- */
  despedida: "¡Te espero!",
  avisoEjemplo: "Hecho con mucho cariño. -DR 🐵",  // dejarlo "" al terminar

  /* ---------- Recepción (recepcion.html) ---------- */
  pinRecepcion: "140212",                  // candado ligero, no es seguridad real

  /* ---------- Lista de invitados ----------
     codigo: único, solo minúsculas, números y guiones (agrega algo al azar)
     nombre: como aparecerá en la invitación
     pases:  lugares reservados
     mesa:   opcional                                                     */
  invitados: [
    // INVITADOS MAMÁ
    { codigo: "pat-vz", nombre: "Familia Patiño Vaiz", pases: 7, mesa: 1 },
    { codigo: "pat-dz", nombre: "Familia Patiño Díaz", pases: 2, mesa: 1 },
    { codigo: "ort-mt", nombre: "Familia Ortiz Montoya", pases: 10, mesa: 1 },
    { codigo: "may-cz", nombre: "Familia Maya Cruz", pases: 5, mesa: 1 },
    { codigo: "mej-zm", nombre: "Familia Mejía Zamora", pases: 7, mesa: 1 },
    { codigo: "cam-ry", nombre: "Familia Camarena Reyes", pases: 6, mesa: 1 },
    { codigo: "san-rv", nombre: "Familia Sangines Rivero", pases: 4, mesa: 1 },
    { codigo: "mont-cb", nombre: "Familia Montoya Cabrera", pases: 6, mesa: 1 },
    { codigo: "mar-ad", nombre: "Familia Martínez Andrade", pases: 6, mesa: 1 },
    { codigo: "fam-var", nombre: "Familia Vargas", pases: 4, mesa: 1 },
    { codigo: "amg-fer", nombre: "Fernanda", pases: 1, mesa: 1 },
    { codigo: "amg-da", nombre: "Danae", pases: 1, mesa: 1 },
    { codigo: "amg-zoe", nombre: "Zoe", pases: 1, mesa: 1 },
    { codigo: "amg-vd", nombre: "Viridiana", pases: 1, mesa: 1 },
    { codigo: "amg-em", nombre: "Esmeralda", pases: 1, mesa: 1 },
    { codigo: "amg-jn", nombre: "Jhoni", pases: 1, mesa: 1 },
    { codigo: "amg-fc", nombre: "Francisca", pases: 1, mesa: 1 },
    { codigo: "amg-bd", nombre: "Brandon", pases: 1, mesa: 1 },
    { codigo: "amg-ab", nombre: "Abril", pases: 1, mesa: 1 },
    { codigo: "sot-bc", nombre: "Familia Sotero Becerril", pases: 3, mesa: 1 },
    { codigo: "ole-gc", nombre: "Familia Olea García", pases: 4, mesa: 1 },
    { codigo: "dam-pr", nombre: "Familia Damian Paredes", pases: 6, mesa: 1 },
    { codigo: "gon-md", nombre: "Familia González Mendieta", pases: 3, mesa: 1 },
    { codigo: "rom-pz", nombre: "Familia Romero Perez", pases: 6, mesa: 1 },
    { codigo: "pat-mr", nombre: "Familia Patiño Mariscal", pases: 3, mesa: 1 },
    { codigo: "her-cr", nombre: "Familia Hernández Carranza", pases: 4, mesa: 1 },
    { codigo: "lun-sn", nombre: "Familia Luna Sosnava", pases: 6, mesa: 1 },
    { codigo: "bae-pt", nombre: "Familia Baez Patiño", pases: 3, mesa: 1 },
    { codigo: "jon-gz", nombre: "Sr. Jonathan González", pases: 3, mesa: 1 },
    { codigo: "ema-ct", nombre: "Emmanuel Castrejón", pases: 2, mesa: 1 },
    { codigo: "sam-rm", nombre: "Samuel Ramírez", pases: 2, mesa: 1 },
    { codigo: "dam-ac", nombre: "Damian Acosta", pases: 2, mesa: 1 },
    { codigo: "bec-vl", nombre: "Familia Becerril Valerio", pases: 3, mesa: 1 },
    { codigo: "and-tv", nombre: "Andrea Tovar", pases: 1, mesa: 1 },

    // INVITADOS PAPÁ
    { codigo: "ref-rd", nombre: "Refugio Reséndiz", pases: 1, mesa: 2 },
    { codigo: "est-rd", nombre: "Esther Reséndiz", pases: 1, mesa: 2 },
    { codigo: "her-rd", nombre: "Familia Hernández Reséndiz", pases: 3, mesa: 2 },
    { codigo: "mun-rd", nombre: "Familia Muñoz Reséndiz", pases: 10, mesa: 2 },
    { codigo: "esp-rd", nombre: "Familia Espinoza Reséndiz", pases: 10, mesa: 2 },
    { codigo: "res-cz", nombre: "Familia Reséndiz Cruz", pases: 7, mesa: 2 },
    { codigo: "res-mt", nombre: "Familia Reséndiz Martínez", pases: 10, mesa: 2 },
    { codigo: "san-rd", nombre: "Familia Sanchez Reséndiz", pases: 5, mesa: 2 },
    { codigo: "car-rd", nombre: "Familia Carranza Reséndiz", pases: 5, mesa: 2 },
    { codigo: "lop-rd", nombre: "Familia Lopez Reséndiz", pases: 5, mesa: 2 },
    { codigo: "res-sc", nombre: "Edgar Reséndiz Sanchez", pases: 1, mesa: 2 },
    { codigo: "res-pl", nombre: "Elvira Reséndiz Peñaloza", pases: 9, mesa: 2 },
    { codigo: "oca-rs", nombre: "Familia Ocaña de la Rosa", pases: 10, mesa: 2 },
    { codigo: "est-ec", nombre: "Familia Estrada Escalona", pases: 8, mesa: 2 },
    { codigo: "med-ap", nombre: "Familia Medina Alpizar", pases: 5, mesa: 2 },
    { codigo: "san-vg", nombre: "Francisco Sanchez Vega", pases: 2, mesa: 2 },
    { codigo: "mar-cs", nombre: "Mariano César", pases: 2, mesa: 2 },

    //{ codigo: "",   nombre: "",   pases: , mesa:  },

  ]
};
