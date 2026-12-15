/* =====================================================================
   PLANTILLA PARA UNA SECCIÓN NUEVA
   ---------------------------------------------------------------------
   1. Copia este archivo y renómbralo, por ejemplo: galeria.js
   2. Cambia el id por el mismo nombre (sin .js):  id: "galeria"
   3. Cambia "#mi-seccion" en estilos y html por "#galeria"
   4. Agrega "galeria" en CONFIG.secciones (config.js), en la posición
      donde quieras que aparezca.
   Si usas datos nuevos, agrégalos en config.js y léelos con c.tuDato
   ===================================================================== */
XV.seccion({
  id: "mi-seccion",

  // CSS solo de esta sección (empieza cada regla con #mi-seccion)
  estilos: `
#mi-seccion { background: var(--vino); }
#mi-seccion p { color: var(--texto-suave); font-size: 19px; }
`,

  // HTML de la sección. c = CONFIG, x = utilidades (x.esc, x.invitado...)
  // Usa x.esc(...) para cualquier texto que venga de config.js
  html: (c, x) => `
<section id="mi-seccion" class="banda">
  <div class="contenedor">
    <h2 class="titulo">Título de la sección</h2>
    <p>Texto de la sección.</p>
  </div>
</section>`,

  // (Opcional) comportamiento después de pintar: botones, animaciones...
  // el = la caja de esta sección; busca dentro con el.querySelector(...)
  iniciar: (el, c, x) => {}
});
