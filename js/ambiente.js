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

    /* >>> AQUÍ se agregan después la mariposa (commit 2) y la animación (commit 3) <<< */
})();