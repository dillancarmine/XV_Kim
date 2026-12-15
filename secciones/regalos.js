/* =====================================================================
   SECCIÓN: regalos
   Mesa de regalos / lluvia de sobres.
   Usa: CONFIG.regalos
   ===================================================================== */
XV.seccion({
  id: "regalos",

  estilos: `
#regalos { background: var(--vino-oscuro); }
#regalos p { margin: 0 auto; color: var(--texto-suave); font-size: 19px; max-width: 480px; }
`,

  html: (c, x) => `
<section id="regalos" class="banda">
  <div class="contenedor">
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><g fill="none" stroke="#d4d6dc" stroke-width="1.6"><rect x="6" y="12" width="32" height="22" rx="2"/><path d="M6 14 L22 26 L38 14"/></g></svg>
    <h2 class="titulo">Mesa de regalos</h2>
    <p>${x.esc(c.regalos)}</p>
  </div>
</section>`
});
