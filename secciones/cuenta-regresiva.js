/* =====================================================================
   SECCIÓN: cuenta-regresiva
   Mensaje de bienvenida y contador de días, horas, minutos y segundos.
   Usa: CONFIG.mensaje, CONFIG.fechaISO
   ===================================================================== */
XV.seccion({
  id: "cuenta-regresiva",

  estilos: `
#cuenta-regresiva { background: rgba(92,13,28,.32); border-top: 1px solid rgba(212,214,220,.25); border-bottom: 1px solid rgba(212,214,220,.25); }
#cuenta-regresiva .mensaje { font: italic 400 clamp(20px, 4.6vw, 24px)/1.5 var(--f-serif); color: var(--texto-suave); max-width: 560px; margin: 0 auto; }
#cuenta-regresiva .reloj { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; max-width: 520px; margin: 18px auto 0; }
#cuenta-regresiva .reloj div { padding: 16px 4px; border: 1px solid rgba(212,214,220,.4); border-radius: 10px; background: rgba(0,0,0,.18); }
#cuenta-regresiva .reloj b { display: block; font: 600 clamp(30px, 8vw, 44px)/1 var(--f-serif); color: #fff; }
#cuenta-regresiva .reloj span { font: 500 12px var(--f-sans); color: var(--plata-2); }
`,

  html: (c, x) => `
<section id="cuenta-regresiva" class="banda">
  <div class="contenedor">
    <svg class="ornamento" viewBox="0 0 180 24" aria-hidden="true"><g fill="none" stroke="#c9ccd3" stroke-width="1.2"><path d="M0 12 H70"/><path d="M110 12 H180"/><path d="M80 12 Q90 0 100 12 Q90 24 80 12Z"/></g><circle cx="90" cy="12" r="2.4" fill="#fff"/></svg>
    <p class="mensaje">${x.esc(c.mensaje)}</p>
    <div class="reloj" aria-live="polite">
      <div><b data-u="d">–</b><span>días</span></div>
      <div><b data-u="h">–</b><span>horas</span></div>
      <div><b data-u="m">–</b><span>minutos</span></div>
      <div><b data-u="s">–</b><span>segundos</span></div>
    </div>
  </div>
</section>`,

  iniciar: (el, c) => {
    const meta = new Date(c.fechaISO).getTime();
    const celdas = {};
    el.querySelectorAll("[data-u]").forEach(b => { celdas[b.dataset.u] = b; });
    const tic = () => {
      const s = Math.max(0, meta - Date.now()) / 1000;
      celdas.d.textContent = Math.floor(s / 86400);
      celdas.h.textContent = Math.floor(s % 86400 / 3600);
      celdas.m.textContent = Math.floor(s % 3600 / 60);
      celdas.s.textContent = Math.floor(s % 60);
    };
    tic();
    setInterval(tic, 1000);
  }
});
