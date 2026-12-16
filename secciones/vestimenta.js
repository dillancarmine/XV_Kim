/* =====================================================================
   SECCIÓN: vestimenta
   Código de vestimenta y colores sugeridos.
   Usa: CONFIG.vestimenta, CONFIG.coloresSugeridos
   ===================================================================== */
XV.seccion({
  id: "vestimenta",

  estilos: `
#vestimenta { background: rgba(92,13,28,.32); }
#vestimenta p { margin: 0 auto; color: var(--texto-suave); font-size: 19px; max-width: 480px; }
#vestimenta .colores { display: flex; justify-content: center; gap: 8px; margin-top: 14px; }
#vestimenta .colores i { width: 26px; height: 26px; border-radius: 50%; border: 1px solid rgba(255,255,255,.5); }
`,

  html: (c, x) => `
<section id="vestimenta" class="banda">
  <div class="contenedor">
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><g fill="none" stroke="#d4d6dc" stroke-width="1.6"><path d="M14 6 L22 14 L30 6 L38 12 L34 18 L30 16 V38 H14 V16 L10 18 L6 12Z"/></g></svg>
    <h2 class="titulo">Código de vestimenta</h2>
    <p>${x.esc(c.vestimenta)}</p>
    ${(c.coloresSugeridos || []).length
      ? `<div class="colores">${c.coloresSugeridos.map(col => `<i style="background:${x.esc(col)}"></i>`).join("")}</div>` : ""}
  </div>
</section>`
});
