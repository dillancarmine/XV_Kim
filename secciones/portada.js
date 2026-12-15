/* =====================================================================
   SECCIÓN: portada
   Tiara, "Mis XV", nombre, fecha y para quién es la invitación.
   Usa: CONFIG.quinceanera, CONFIG.fechaTexto, contexto.invitado
   ===================================================================== */
XV.seccion({
  id: "portada",

  estilos: `
#portada { min-height: 100svh; display: grid; place-items: center; text-align: center; padding: 40px 20px;
  background: radial-gradient(ellipse at 50% 30%, var(--vino-claro) 0%, var(--vino) 45%, var(--vino-oscuro) 100%);
  position: relative; overflow: hidden; }
#portada .marco { position: absolute; inset: 14px; border: 1px solid rgba(212,214,220,.45); border-radius: 6px; pointer-events: none; }
#portada .marco::after { content: ""; position: absolute; inset: 6px; border: 1px solid rgba(212,214,220,.2); border-radius: 4px; }
#portada .tiara { width: min(220px, 55vw); height: auto; display: block; margin: 0 auto 6px; filter: drop-shadow(0 0 14px rgba(255,255,255,.25)); }
#portada .mis { font: 500 14px var(--f-sans); color: var(--plata); letter-spacing: .3em; margin: 8px 0 0; }
#portada .xv { font: 600 clamp(72px, 20vw, 128px)/1 var(--f-serif); margin: 0;
  background: linear-gradient(180deg, #fff 0%, #c9ccd3 55%, #8e929c 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
#portada .nombre { font: 400 clamp(52px, 13vw, 92px)/1.05 var(--f-script); margin: 4px 0 0; color: #fff; }
#portada .apellidos { font: 500 clamp(13px, 3.4vw, 16px) var(--f-sans); color: var(--plata); margin: 10px 0 22px; letter-spacing: .12em; text-transform: uppercase; }
#portada .fecha { font: italic 400 22px var(--f-serif); color: var(--texto-suave); margin: 0; }
#portada .para { margin: 26px auto 0; max-width: 420px; padding: 16px 20px; border-top: 1px solid rgba(212,214,220,.35); border-bottom: 1px solid rgba(212,214,220,.35); }
#portada .para .etiqueta { display: block; margin-bottom: 4px; }
#portada .para b { font: 400 30px/1.2 var(--f-script); color: #fff; }
#portada .desliza { margin-top: 30px; font: 500 12px var(--f-sans); color: var(--plata-2); }
#portada .brillo { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff; opacity: 0; animation: xv-brillo 4s infinite; }
@keyframes xv-brillo { 0%, 100% { opacity: 0 } 50% { opacity: .9 } }
`,

  html: (c, x) => `
<header id="portada">
  <div class="marco"></div>
  <div class="brillos"></div>
  <div>
    <svg class="tiara" viewBox="0 0 220 110" aria-hidden="true">
      <defs><linearGradient id="xv-plata" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#c9ccd3"/><stop offset="1" stop-color="#8e929c"/></linearGradient></defs>
      <g fill="none" stroke="url(#xv-plata)" stroke-width="2.2" stroke-linecap="round">
        <path d="M20 96 Q110 70 200 96"/>
        <path d="M24 92 Q40 60 58 80 Q72 40 92 70 Q110 8 128 70 Q148 40 162 80 Q180 60 196 92"/>
        <path d="M58 80 Q60 92 66 88"/><path d="M162 80 Q160 92 154 88"/>
        <path d="M92 70 Q100 82 110 78 Q120 82 128 70"/>
        <path d="M104 50 Q110 40 116 50 Q110 58 104 50Z"/>
      </g>
      <g fill="url(#xv-plata)"><circle cx="110" cy="22" r="6"/><circle cx="72" cy="48" r="4"/><circle cx="148" cy="48" r="4"/><circle cx="40" cy="66" r="3"/><circle cx="180" cy="66" r="3"/></g>
      <g fill="#a3182f" stroke="#fff" stroke-width="1"><path d="M110 60 l6 8 -6 8 -6 -8z"/><circle cx="76" cy="82" r="3"/><circle cx="144" cy="82" r="3"/></g>
    </svg>
    <p class="mis">MIS</p>
    <h1 class="xv">XV</h1>
    <p class="nombre">${x.esc(c.quinceanera.nombre)}</p>
    <p class="apellidos">${x.esc(c.quinceanera.apellidos)}</p>
    <p class="fecha">${x.esc(c.fechaTexto)}</p>
    ${x.invitado ? `<div class="para"><span class="etiqueta">Esta invitación es para</span><b>${x.esc(x.invitado.nombre)}</b></div>` : ""}
    <p class="desliza">Desliza para ver los detalles</p>
  </div>
</header>`,

  // Destellos decorativos
  iniciar: (el) => {
    el.querySelector(".brillos").innerHTML = Array.from({ length: 26 }, (_, i) =>
      `<i class="brillo" style="left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;animation-delay:${(i % 8) * .5}s"></i>`).join("");
  }
});
