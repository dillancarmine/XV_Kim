/* =====================================================================
   SECCIÓN: lugares
   Tarjetas de misa / recepción con hora, dirección y botón de mapa.
   Usa: CONFIG.eventos
   ===================================================================== */
XV.seccion({
  id: "lugares",

  estilos: `
#lugares { background: linear-gradient(180deg, rgba(61,8,18,.25), rgba(92,13,28,.32)); }
#lugares .eventos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 18px; margin-top: 8px; }
#lugares .evento { padding: 28px 22px; border: 1px solid rgba(212,214,220,.45); border-radius: 14px; background: rgba(0,0,0,.2); display: flex; flex-direction: column; align-items: center; gap: 6px; }
#lugares .evento svg { width: 42px; height: 42px; }
#lugares .evento h3 { font: 400 34px/1.1 var(--f-script); color: #fff; margin: 4px 0 0; }
#lugares .hora { font: 600 26px var(--f-serif); color: var(--plata); }
#lugares .evento p { margin: 0; color: var(--texto-suave); }
#lugares .boton { margin-top: 12px; }
`,

  html: (c, x) => {
    const iconos = {
      iglesia: '<svg viewBox="0 0 42 42" aria-hidden="true"><g fill="none" stroke="#d4d6dc" stroke-width="1.6"><path d="M21 3v8M17 7h8"/><path d="M12 38V20l9-8 9 8v18Z"/><path d="M18 38v-8a3 3 0 0 1 6 0v8"/></g></svg>',
      salon: '<svg viewBox="0 0 42 42" aria-hidden="true"><g fill="none" stroke="#d4d6dc" stroke-width="1.6"><path d="M13 6h6l-1 10a3 3 0 0 1-4 0Z"/><path d="M16 17v14M12 31h8"/><path d="M23 6h6l-1 10a3 3 0 0 1-4 0Z"/><path d="M26 17v14M22 31h8"/></g></svg>'
    };
    const tarjeta = e => `
      <div class="evento">
        ${iconos[e.tipo] || iconos.salon}
        <h3>${x.esc(e.titulo)}</h3>
        <span class="hora">${x.esc(e.hora)}</span>
        <p><b>${x.esc(e.lugar)}</b></p>
        <p>${x.esc(e.direccion)}</p>
        ${/^https:\/\//.test(e.mapa || "") ? `<a class="boton contorno" href="${x.esc(e.mapa)}" target="_blank" rel="noopener">Ver ubicación</a>` : ""}
      </div>`;
    return `
<section id="lugares" class="banda">
  <div class="contenedor">
    <h2 class="titulo">¿Dónde y cuándo?</h2>
    <div class="eventos">${(c.eventos || []).map(tarjeta).join("")}</div>
  </div>
</section>`;
  }
});
