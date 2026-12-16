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
      tipo: "salon", titulo: "Recepción", hora: "5:00 p. m.",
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
  avisoEjemplo: "Hecho con mucho cariño. -D 🐵",  // dejarlo "" al terminar

  /* ---------- Recepción (recepcion.html) ---------- */
  pinRecepcion: "140212",                  // candado ligero, no es seguridad real

  /* ---------- Lista de invitados ----------
     codigo: único, solo minúsculas, números y guiones (agrega algo al azar)
     nombre: como aparecerá en la invitación
     pases:  lugares reservados
     mesa:   opcional                                                     */
  invitados: [
    // INVITADOS MAMÁ
    { codigo: "mejia-zamora", nombre: "Familia Mejía Zamora", pases: 7, mesa: 1 },
    { codigo: "maya-cruz", nombre: "Familia Maya Cruz", pases: 5, mesa: 1 },
    { codigo: "ortiz-mont", nombre: "Familia Ortiz Montoya", pases: 10, mesa: 1 },
    { codigo: "patino-diaz", nombre: "Familia Patiño Díaz", pases: 2, mesa: 1 },
    { codigo: "patino-vaiz", nombre: "Familia Patiño Vaiz", pases: 7, mesa: 1 },
    { codigo: "patino-mariscal", nombre: "Familia Patiño Mariscal", pases: 3, mesa: 1 },
    { codigo: "sotero-becerril", nombre: "Familia Sotero Becerril", pases: 3, mesa: 1 },
    { codigo: "sangines-rivero", nombre: "Familia Sangines Rivero", pases: 4, mesa: 1 },
    { codigo: "camarena-reyes", nombre: "Familia Camarena Reyes", pases: 6, mesa: 1 },
    { codigo: "olea-garcia", nombre: "Familia Olea García", pases: 4, mesa: 1 },
    { codigo: "damian-paredes", nombre: "Familia Damian Paredes", pases: 6, mesa: 1 },
    { codigo: "montoya-cabrera", nombre: "Familia Montoya Cabrera", pases: 6, mesa: 1 },
    { codigo: "martinez-andrade", nombre: "Familia Martínez Andrade", pases: 6, mesa: 1 },
    { codigo: "villegas-francisco", nombre: "Familia Villegas Francisco", pases: 2, mesa: 1 },
    { codigo: "becerril-valerio", nombre: "Familia Becerril Valerio", pases: 3, mesa: 1 },
    { codigo: "baez-patino", nombre: "Familia Baez Patiño", pases: 3, mesa: 1 },
    { codigo: "romero-perez", nombre: "Familia Romero Perez", pases: 6, mesa: 1 },
    { codigo: "isabel-gonzalez", nombre: "Sra. Isabel González", pases: 3, mesa: 1 },
    { codigo: "jonathan-gonzalez", nombre: "Sr. Jonathan González", pases: 3, mesa: 1 },
    { codigo: "hernandez-carranza", nombre: "Familia Hernández Carranza", pases: 4, mesa: 1 },
    { codigo: "emma-castrejon", nombre: "Emmanuel Castrejón", pases: 2, mesa: 1 },
    { codigo: "sam-ramirez", nombre: "Samuel Ramírez", pases: 2, mesa: 1 },
    { codigo: "damian-acosta", nombre: "Damian Acosta", pases: 2, mesa: 1 },

    // INVITADOS PAPÁ
    { codigo: "cuco-resendiz", nombre: "Refugio Reséndiz", pases: 1, mesa: 2 },
    { codigo: "esther-resendiz", nombre: "Esther Reséndiz", pases: 1, mesa: 2 },
    { codigo: "hernandez-resendiz", nombre: "Familia Hernández Reséndiz", pases: 3, mesa: 2 },
    { codigo: "munoz-resendiz", nombre: "Familia Muñoz Reséndiz", pases: 0, mesa: 2 },
    { codigo: "espinoza-resendiz", nombre: "Familia Espinoza Reséndiz", pases: 0, mesa: 2 },
    { codigo: "resendiz-cruz", nombre: "Familia Reséndiz Cruz", pases: 0, mesa: 2 },
    { codigo: "resendiz-martinez", nombre: "Familia Reséndiz Martínez", pases: 0, mesa: 2 },
    { codigo: "sanchez-resendiz", nombre: "Familia Sanchez Reséndiz", pases: 0, mesa: 2 },
    { codigo: "carranza-resendiz", nombre: "Familia Carranza Reséndiz", pases: 0, mesa: 2 },
    { codigo: "lopez-resendiz", nombre: "Familia Lopez Reséndiz", pases: 5, mesa: 2 },
    { codigo: "resendiz-sanchez", nombre: "Edgar Reséndiz Sanchez", pases: 1, mesa: 2 },
    { codigo: "resendiz-peñaloza", nombre: "Elvira Reséndiz Peñaloza", pases: 0, mesa: 2 },
    { codigo: "ocana-rosa", nombre: "Familia Ocaña de la Rosa", pases: 5, mesa: 2 },
    { codigo: "estrada-escalona", nombre: "Familia Estrada Escalona", pases: 0, mesa: 2 },
    { codigo: "medina-alpizar", nombre: "Familia Medina Alpizar", pases: 0, mesa: 2 },
    { codigo: "sanchez-vega", nombre: "Francisco Sanchez Vega", pases: 2, mesa: 2 },

    //{ codigo: "",   nombre: "",   pases: , mesa:  },

  ]
};
