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
  urlBase: "https://TU-USUARIO.github.io/xv-kimberly/",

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
      tipo: "salon", titulo: "Recepción", hora: "5:00 p. m.",
      lugar: "Salón Jardín Campos", dir: "Calle del sol 32. Tlatilco, Teoloyucan",
      mapa: "https://maps.app.goo.gl/5Sn4zpHGbuAfqEDN8"
    }
  ],

  /* ---------- Sección: vestimenta ---------- */
  vestimenta: "Formal. Te pedimos reservar el rojo vino para la quinceañera.",
  coloresSugeridos: ["#1c1c1c", "#2c3e66", "#6b6f78", "#e8e2d8"],

  /* ---------- Sección: regalos ---------- */
  regalos: "Tu presencia es el mejor regalo. Si deseas tener un detalle, habrá un lugar reservado.",

  /* ---------- Sección: confirmar ---------- */
  whatsapp: "5565000528",             // con lada de país, solo números
  confirmarAntesDe: "10 de enero",

  /* ---------- Sección: pie ---------- */
  despedida: "¡Te espero!",
  avisoEjemplo: "Datos.",  // déjalo "" al terminar

  /* ---------- Recepción (recepcion.html) ---------- */
  pinRecepcion: "1402",                  // candado ligero, no es seguridad real

  /* ---------- Lista de invitados ----------
     codigo: único, solo minúsculas, números y guiones (agrega algo al azar)
     nombre: como aparecerá en la invitación
     pases:  lugares reservados
     mesa:   opcional                                                     */
  invitados: [
    // INVITADOS MAMÁ
    { codigo: "fam-mejia-zamora", nombre: "Familia Mejía Zamora",   pases: 9, mesa: 1 },
    { codigo: "fam-maya-cruz",   nombre: "Familia Maya Cruz",   pases: 5, mesa: 1 },
    { codigo: "fam-ortiz-mont",   nombre: "Familia Ortiz Montoya",   pases: 5, mesa: 1 },
    { codigo: "fam-patino-diaz",   nombre: "Familia Patiño Díaz",   pases: 2, mesa: 1 },
    { codigo: "fam-patino-vaiz",   nombre: "Familia Patiño Vaiz",   pases: 7, mesa: 1 },
    { codigo: "fam-patino-mariscal",   nombre: "Familia Patiño Mariscal",   pases: 3, mesa: 1 },
    { codigo: "fam-sotero-becerril",   nombre: "Familia Sotero Becerril",   pases: 3, mesa: 1 },
    { codigo: "fam-sangines-rivero",   nombre: "Familia Sangines Rivero",   pases: 4, mesa: 1 },
    { codigo: "fam-camarena-reyes",   nombre: "Familia Camarena Reyes",   pases: 6, mesa: 1 },
    { codigo: "fam-olea-garcia",   nombre: "Familia Olea García",   pases: 4, mesa: 1 },
    { codigo: "fam-damian-paredes",   nombre: "Familia Damian Paredes",   pases: 6, mesa: 1 },
    { codigo: "fam-montoya-cabrera",   nombre: "Familia Montoya Cabrera",   pases: 0, mesa: 1 },
    { codigo: "fam-martinez-andrade",   nombre: "Familia Martinez Andrade",   pases: 0, mesa: 1 },
    { codigo: "fam-villegas-francisco",   nombre: "Familia Villegas Francisco",   pases: 2, mesa: 1 },
    { codigo: "fam-baez-patino",   nombre: "Familia Baez Patiño",   pases: 3, mesa: 1 },
    { codigo: "fam-romero-perez",   nombre: "Familia Romero Perez",   pases: 6, mesa: 1 },
    { codigo: "isabel-gonzalez",   nombre: "Sra. Isabel Gonzalez",   pases: 3, mesa: 1 },
    { codigo: "jonathan-gonzalez",   nombre: "Sr. Jonathan Gonzalez",   pases: 3, mesa: 1 },
    { codigo: "lalo-hernandez",   nombre: "Eduardo Hernandez",   pases: 2, mesa: 1 },
    { codigo: "emma-castrejon",   nombre: "Emmanuel Castrejón",   pases: 2, mesa: 1 },
    { codigo: "sam-ramirez",   nombre: "Samuel Ramirez",   pases: 2, mesa: 1 },
    { codigo: "damian-acosta",   nombre: "Damian Acosta",   pases: 2, mesa: 1 },
    { codigo: "fam-",   nombre: "",   pases: 0, mesa: 1 },

    // INVITADOS PAPÁ
    //{ codigo: "cuco-resendiz",   nombre: "Refugio Reséndiz",   pases: 1, mesa:  },
    //{ codigo: "esther-resendiz",   nombre: "Esther Reséndiz",   pases: 1, mesa:  },
    //{ codigo: "fam-",   nombre: "",   pases: , mesa:  },

  ]
};
