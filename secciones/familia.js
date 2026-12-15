/* =====================================================================
   SECCIÓN: familia
   Padres, padrinos de honor y lista de padrinos.
   Usa: CONFIG.padres, CONFIG.padrinosHonor, CONFIG.padrinos
   ===================================================================== */
XV.seccion({
  id: "familia",

  estilos: `
#familia .personas { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 28px; margin-top: 10px; }
#familia h3 { font: 500 13px var(--f-sans); color: var(--plata-2); margin: 0 0 8px; letter-spacing: .06em; }
#familia .personas p { margin: 0; font-size: 21px; line-height: 1.45; color: #fff; }
#familia .padrinos { margin-top: 30px; }
#familia .padrinos ul { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 14px 24px; }
#familia .padrinos li { font-size: 19px; }
#familia .padrinos small { display: block; font: 500 12px var(--f-sans); color: var(--plata-2); }
`,

  html: (c, x) => `
<section id="familia" class="banda">
  <div class="contenedor">
    <h2 class="titulo">Con la bendición de</h2>
    <div class="personas">
      ${c.padres ? `<div><h3>MIS PADRES</h3><p>${x.esc(c.padres)}</p></div>` : ""}
      ${c.padrinosHonor ? `<div><h3>MIS PADRINOS DE HONOR</h3><p>${x.esc(c.padrinosHonor)}</p></div>` : ""}
    </div>
    ${(c.padrinos || []).length ? `
    <div class="padrinos">
      <h3>Y MIS PADRINOS</h3>
      <ul>${c.padrinos.map(p => `<li><small>${x.esc(p.rol)}</small>${x.esc(p.nombres)}</li>`).join("")}</ul>
    </div>` : ""}
  </div>
</section>`
});
