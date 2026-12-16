/* =====================================================================
   SECCIÓN: pase
   Boleto con lugares reservados, mesa y código QR del invitado.
   El QR abre recepcion.html en el celular de quien recibe en la puerta.
   Usa: contexto.invitado (viene del #codigo en la dirección)
   ===================================================================== */
XV.seccion({
  id: "pase",

  estilos: `
#pase { background: transparent; }
#pase .sombra { max-width: 440px; margin: 10px auto 0; filter: drop-shadow(0 18px 24px rgba(0,0,0,.45)); }
/* Las muescas laterales son huecos reales (máscara), así se ve el fondo detrás */
#pase .boleto { position: relative; background: linear-gradient(160deg, #f3f4f7, #c7cad1); color: var(--vino-oscuro); border-radius: 18px; padding: 30px 26px 26px;
  -webkit-mask: radial-gradient(circle 13px at 0 58%, #0000 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 13px at 100% 58%, #0000 97%, #000) right / 51% 100% no-repeat;
  mask: radial-gradient(circle 13px at 0 58%, #0000 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 13px at 100% 58%, #0000 97%, #000) right / 51% 100% no-repeat; }
#pase .k { font: 500 12px var(--f-sans); color: #6d4650; }
#pase .familia { font: 400 34px/1.1 var(--f-script); margin: 2px 0 10px; }
#pase .lugares { display: flex; justify-content: center; gap: 28px; margin: 6px 0 16px; }
#pase .lugares b { display: block; font: 600 46px/1 var(--f-serif); color: var(--vino); }
#pase .corte { border-top: 2px dashed rgba(92,13,28,.35); margin: 18px -26px; }
#pase .qr { display: inline-block; padding: 10px; background: #fff; border-radius: 10px; line-height: 0; min-width: 170px; min-height: 170px; }
#pase .qr img, #pase .qr canvas { width: 150px !important; height: 150px !important; }
#pase .qr-fig { display: inline-block; margin: 0; }
#pase .qr-fig figcaption { margin-top: 7px; }
#pase .codigo { display: inline-flex; align-items: center; gap: 8px; font: 500 10px/1.2 var(--f-sans); letter-spacing: .16em; text-transform: uppercase; color: #6d4650; }
#pase .codigo::before, #pase .codigo::after { content: ""; width: 14px; height: 1px; background: rgba(92,13,28,.35); }
#pase .nota, #pase .sin-pase { font-size: 18px; color: var(--texto-suave); max-width: 480px; margin: 18px auto 0; }
`,

  html: (c, x) => {
    const g = x.invitado;
    if (!g) {
      return `
<section id="pase" class="banda">
  <div class="contenedor">
    <h2 class="titulo">Tu pase</h2>
    <p class="sin-pase">Tu pase personal viene en el enlace que te enviamos. Si llegaste aquí por otro medio, escríbenos y con gusto te lo compartimos.</p>
  </div>
</section>`;
    }
    return `
<section id="pase" class="banda">
  <div class="contenedor">
    <h2 class="titulo">Tu pase</h2>
    <div class="sombra">
    <div class="boleto">
      <div class="k">Con mucho cariño hemos reservado para</div>
      <div class="familia">${x.esc(g.nombre)}</div>
      <div class="lugares">
        <div><b>${x.esc(g.pases)}</b><span class="k">${Number(g.pases) === 1 ? "lugar" : "lugares"}</span></div>
        ${g.mesa ? `<div><b>${x.esc(g.mesa)}</b><span class="k">mesa</span></div>` : ""}
      </div>
      <div class="corte"></div>
      <figure class="qr-fig">
        <div class="qr" aria-label="Código QR de tu pase"></div>
        <figcaption><small class="codigo">${x.esc(g.codigo)}</small></figcaption>
      </figure>
    </div>
    </div>
    <p class="nota">Al llegar, muestra este pase en la entrada y te llevaremos directo a tu mesa. Si no lo traes a la mano, basta con decir tu nombre o tu familia.</p>
  </div>
</section>`;
  },

  iniciar: (el, c, x) => {
    const caja = el.querySelector(".qr");
    if (!caja || !x.invitado) return;
    x.cargarScript("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js")
      .then(() => new QRCode(caja, {
        text: x.urlRecepcion(x.invitado), width: 300, height: 300,
        colorDark: "#3d0812", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M
      }))
      .catch(() => { caja.style.lineHeight = "1.4"; caja.textContent = "Muestra tu código en la entrada"; });
  }
});
