/* =====================================================================
   SECCIÓN: confirmar
   Selector de asistentes (limitado a los lugares del pase) y botón
   que abre WhatsApp con el mensaje ya escrito.
   Usa: CONFIG.whatsapp, CONFIG.confirmarAntesDe, contexto.invitado
   ===================================================================== */
XV.seccion({
  id: "confirmar",

  estilos: `
#confirmar { background: radial-gradient(ellipse at 50% 100%, var(--vino-claro), var(--vino-oscuro) 70%); }
#confirmar .caja { max-width: 460px; margin: 0 auto; display: grid; gap: 14px; }
#confirmar .limite { font-size: 19px; color: var(--texto-suave); margin: 0; }
#confirmar select { width: 100%; min-height: 50px; font: 500 16px var(--f-sans); padding: 10px 14px; border-radius: 12px; border: 1px solid var(--plata); background: rgba(0,0,0,.25); color: #fff; }
#confirmar select option { color: #111; }
#confirmar small { color: var(--plata-2); font: 13px var(--f-sans); }
`,

  html: (c, x) => {
    const g = x.invitado;
    const opciones = g
      ? Array.from({ length: g.pases }, (_, i) => g.pases - i)
          .map(n => `<option value="${n}">${x.plural(n, "persona", "personas")}</option>`).join("")
        + `<option value="0">No podremos asistir</option>`
      : `<option value="si">Sí asistiré</option><option value="0">No podré asistir</option>`;
    const limite = g
      ? `Tenemos ${x.plural(g.pases, "lugar", "lugares")} reservados para ustedes. Confírmanos antes del ${x.esc(c.confirmarAntesDe)}.`
      : `Por favor confírmanos antes del ${x.esc(c.confirmarAntesDe)}.`;
    return `
<section id="confirmar" class="banda">
  <div class="contenedor">
    <h2 class="titulo">Confirma tu asistencia</h2>
    <div class="caja">
      <p class="limite">${limite}</p>
      <label class="etiqueta" for="confirmar-n">${g ? "¿Cuántos lugares usarán?" : "¿Nos acompañas?"}</label>
      <select id="confirmar-n">${opciones}</select>
      <a class="boton" id="confirmar-btn" href="#" target="_blank" rel="noopener">Confirmar por WhatsApp</a>
      <small>WhatsApp: +${x.esc(c.whatsapp)}</small>
    </div>
  </div>
</section>`;
  },

  iniciar: (el, c, x) => {
    const g = x.invitado, sel = el.querySelector("#confirmar-n"), btn = el.querySelector("#confirmar-btn");
    const quien = c.quinceanera.nombreCorto;
    const actualizar = () => {
      const v = sel.value;
      let txt;
      if (v === "0") txt = `Hola${g ? ", somos " + g.nombre : ""}. Lamentablemente no podremos asistir a los XV años de ${quien}. ¡Muchas felicidades!`;
      else if (v === "si") txt = `Hola, confirmo mi asistencia a los XV años de ${quien}.`;
      else txt = `Hola, ${g.nombre} confirma su asistencia a los XV años de ${quien}: ${x.plural(v, "persona", "personas")}. (Pase ${g.codigo.toUpperCase()})`;
      btn.href = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(txt)}`;
    };
    sel.addEventListener("change", actualizar);
    actualizar();
  }
});
