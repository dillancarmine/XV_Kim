/* =====================================================================
   SECCIÓN: pie
   Despedida final.
   Usa: CONFIG.despedida, CONFIG.avisoEjemplo
   ===================================================================== */
XV.seccion({
  id: "pie",

  estilos: `
#pie { padding: 46px 20px 60px; text-align: center; background: var(--vino-oscuro); border-top: 1px solid rgba(212,214,220,.2); }
#pie p { margin: 0; font: 400 34px var(--f-script); color: var(--plata); }
#pie small { display: block; margin-top: 8px; font: 12px var(--f-sans); color: var(--plata-2); }
`,

  html: (c, x) => `
<footer id="pie">
  <p>${x.esc(c.despedida)}</p>
  ${c.avisoEjemplo ? `<small>${x.esc(c.avisoEjemplo)}</small>` : ""}
</footer>`
});
