/* =====================================================================
   AMBIENTE — solo para la invitación (index.html)
   Fondo fijo con degradado vino y estrellas, siempre visible.
   La recepción NO carga este archivo.
   ===================================================================== */
(function () {
  "use strict";

  const XV = window.XV;

  /* ---------- Estilos ---------- */
  const css = `
#app { position: relative; z-index: 1; }

/* Fondo fijo */
.xv-fondo { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
  background: radial-gradient(ellipse at 50% 30%, var(--vino-claro) 0%, var(--vino) 45%, var(--vino-oscuro) 100%); }
.xv-fondo i { position: absolute; border-radius: 50%; background: #fff; opacity: .6;
  animation: xv-estrella var(--d, 4s) ease-in-out var(--r, 0s) infinite; }
.xv-fondo i.g { box-shadow: 0 0 6px 1px rgba(255,255,255,.55); }
@keyframes xv-estrella { 0%, 100% { opacity: .08; transform: scale(.7); } 50% { opacity: .95; transform: scale(1.15); } }

/* Mariposa plateada */
.xv-mariposa { position: fixed; top: 0; left: 0; z-index: 20; width: 50px; height: auto; pointer-events: none;
  filter: drop-shadow(0 0 5px rgba(255,255,255,.4));
  transform: translate(80vw, 72vh);
  animation: xv-vuelo 36s ease-in-out infinite; }
.xv-mariposa .ala { transform-box: fill-box; animation: xv-aleteo 2.4s ease-in-out infinite; }
.xv-mariposa .izq { transform-origin: 100% 50%; }
.xv-mariposa .der { transform-origin: 0% 50%; }
@keyframes xv-aleteo {
  0%, 100% { transform: scaleX(1); } 12% { transform: scaleX(.2); } 24% { transform: scaleX(1); }
  36% { transform: scaleX(.25); } 48% { transform: scaleX(1); }
}
@keyframes xv-vuelo {
  0%   { transform: translate(80vw, 72vh) rotate(8deg); }
  20%  { transform: translate(66vw, 58vh) rotate(-14deg); }
  40%  { transform: translate(84vw, 44vh) rotate(12deg); }
  60%  { transform: translate(72vw, 24vh) rotate(-10deg); }
  80%  { transform: translate(86vw, 62vh) rotate(14deg); }
  100% { transform: translate(80vw, 72vh) rotate(8deg); }
}

/* Aparición de las secciones */
.xv-rv { transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
.xv-rv.xv-abajo  { opacity: 0; transform: translateY(46px); }
.xv-rv.xv-arriba { opacity: 0; transform: translateY(-46px); }
.xv-rv.xv-visible { opacity: 1; transform: none; }
`;
  const st = document.createElement("style");
  st.id = "estilos-ambiente";
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Fondo con estrellas ---------- */
  let semilla = 7;
  const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const estrellas = Array.from({ length: 70 }, () => {
    const t = (1.4 + azar() * 2).toFixed(1);
    return `<i class="${azar() > .78 ? "g" : ""}" style="left:${(azar() * 100).toFixed(1)}%;top:${(azar() * 100).toFixed(1)}%;` +
      `width:${t}px;height:${t}px;--d:${(3 + azar() * 4).toFixed(1)}s;--r:${(azar() * -6).toFixed(1)}s"></i>`;
  }).join("");
  const fondo = document.createElement("div");
  fondo.className = "xv-fondo";
  fondo.setAttribute("aria-hidden", "true");
  fondo.innerHTML = estrellas;
  document.body.prepend(fondo);

  /* ---------- Mariposa plateada ---------- */
  const alaSup = `<path d="M30 25 C23 6 5 1 3 13 C2 23 14 29 30 28Z"/>`;
  const alaInf = `<path d="M30 28 C18 30 8 38 14 45 C20 50 28 41 30 32Z"/>`;
  const detalle = `<circle cx="14" cy="14" r="2.2" fill="#fff" stroke="none" opacity=".7"/><circle cx="19" cy="40" r="1.6" fill="#fff" stroke="none" opacity=".6"/>`;
  const mariposa = document.createElement("div");
  mariposa.innerHTML = `
<svg class="xv-mariposa" viewBox="0 0 60 52" aria-hidden="true">
  <defs><linearGradient id="xv-plata-m" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c9ccd3"/><stop offset="1" stop-color="#8e929c"/>
  </linearGradient></defs>
  <g fill="url(#xv-plata-m)" stroke="#fff" stroke-width=".8" stroke-linejoin="round">
    <g class="ala izq">${alaSup}${alaInf}${detalle}</g>
    <g class="ala der"><g transform="translate(60 0) scale(-1 1)">${alaSup}${alaInf}${detalle}</g></g>
  </g>
  <ellipse cx="30" cy="28" rx="1.9" ry="9" fill="#9da1ab" stroke="#fff" stroke-width=".6"/>
  <path d="M29.5 19 Q26 10 22 8 M30.5 19 Q34 10 38 8" fill="none" stroke="#d4d6dc" stroke-width=".9" stroke-linecap="round"/>
</svg>`;
  document.body.appendChild(mariposa.firstElementChild);

  /* ---------- Aparición al desplazarse ----------
   Se llama después de montar las secciones. Cada vez que una sección
   entra en pantalla aparece (desde abajo si bajas, desde arriba si
   subes) y al salir se prepara para volver a animarse.               */
  XV.revelar = raiz => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        const hijo = en.target.firstElementChild;
        if (!hijo) return;
        hijo.classList.remove("xv-abajo", "xv-arriba");
        if (en.isIntersecting) hijo.classList.add("xv-visible");
        else {
          hijo.classList.remove("xv-visible");
          hijo.classList.add(en.boundingClientRect.top < 0 ? "xv-arriba" : "xv-abajo");
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });

    // Se observa la caja (que no se mueve) y se anima su contenido
    raiz.querySelectorAll(":scope > [data-seccion]").forEach(caja => {
      if (!caja.firstElementChild) return;
      caja.firstElementChild.classList.add("xv-rv", "xv-abajo");
      obs.observe(caja);
    });
  };
})();