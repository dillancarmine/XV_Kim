/* =====================================================================
   RECEPCIÓN — registro de llegadas el día de la fiesta
   ---------------------------------------------------------------------
   · Se protege con CONFIG.pinRecepcion.
   · El registro se guarda en el navegador de ESTE celular (localStorage):
     usa siempre el mismo teléfono y el mismo navegador. Funciona sin señal.
   · Si la dirección trae #codigo (al escanear un QR), esa familia aparece
     primero y resaltada.
   ===================================================================== */
XV.seccion({
  id: "recepcion",

  estilos: `
#recepcion { min-height: 100svh; padding: 24px 16px 60px; font: 15px/1.5 var(--f-sans); }
#recepcion .interior { max-width: 900px; margin: 0 auto; }
#recepcion h1 { font: 400 40px/1.1 var(--f-script); color: var(--plata); margin: 0; }
#recepcion .totales { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 16px 0; }
#recepcion .totales div { background: rgba(0,0,0,.25); border: 1px solid rgba(212,214,220,.3); border-radius: 12px; padding: 12px; }
#recepcion .totales b { display: block; font: 600 34px/1 var(--f-serif); color: #fff; }
#recepcion .totales span { display: block; font-size: 12px; line-height: 1.3; color: var(--plata-2); margin-top: 4px; }
#recepcion .barra { height: 8px; border-radius: 9px; background: rgba(255,255,255,.12); overflow: hidden; margin-bottom: 16px; }
#recepcion .barra i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, #c9ccd3, #fff); }
#recepcion .aviso { padding: 14px; border-radius: 12px; background: rgba(255,255,255,.08); margin: 10px 0; color: var(--texto-suave); }
#recepcion input { width: 100%; min-height: 50px; font-size: 16px; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--plata-2); background: rgba(0,0,0,.3); color: #fff; }
#recepcion .buscar { margin-bottom: 12px; }
#recepcion .fila-pin { display: flex; gap: 8px; margin-top: 8px; }
#recepcion .error { display: block; margin-top: 6px; color: #ffb3bd; }
#recepcion .lista { display: grid; gap: 8px; }
#recepcion .fam { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,.05); border: 1px solid rgba(212,214,220,.18); }
#recepcion .fam.foco { border-color: #fff; background: rgba(255,255,255,.14); }
#recepcion .fam.completa { border-color: rgba(143,209,158,.55); background: rgba(143,209,158,.07); }
#recepcion .fam.completa .nombre { text-decoration: line-through; text-decoration-thickness: 2px; text-decoration-color: #8fd19e; color: var(--plata-2); }
#recepcion .fam.completa .meta { text-decoration: line-through; opacity: .75; }
#recepcion .fam.recien { animation: xv-recien .9s ease-out; }
@keyframes xv-recien { 0% { transform: scale(1.03); box-shadow: 0 0 0 0 rgba(143,209,158,.7); } 100% { transform: none; box-shadow: 0 0 0 14px rgba(143,209,158,0); } }
#recepcion .insignia { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; font: 600 12px var(--f-sans); color: #8fd19e; }
#recepcion .grupo { display: flex; align-items: center; gap: 10px; margin: 20px 0 8px; font: 600 12px var(--f-sans); letter-spacing: .12em; text-transform: uppercase; color: var(--plata); }
#recepcion .grupo::after { content: ""; flex: 1; height: 1px; background: rgba(212,214,220,.25); }
#recepcion .grupo em { font-style: normal; color: var(--plata-2); letter-spacing: 0; }
#recepcion .grupo.listos { color: #8fd19e; }
#recepcion .nombre { font-weight: 600; color: #fff; }
#recepcion .meta { font-size: 12px; color: var(--plata-2); }
#recepcion .contador { display: flex; align-items: center; gap: 6px; }
#recepcion .contador button { width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--plata); background: transparent; color: #fff; font-size: 20px; cursor: pointer; }
#recepcion .contador button:disabled { opacity: .3; cursor: default; }
#recepcion output { min-width: 58px; text-align: center; font: 600 18px var(--f-sans); }
#recepcion .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
#recepcion .chips button, #recepcion .chips a { font: 500 12px var(--f-sans); padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(212,214,220,.4); background: transparent; color: var(--plata); cursor: pointer; text-decoration: none; min-height: 32px; }
#recepcion .respaldo { justify-content: center; margin-top: 20px; }
`,

  html: (c) => `
<section id="recepcion">
  <div class="interior">
    <h1>Recepción · XV ${XV.esc(c.quinceanera.nombreCorto)}</h1>

    <!-- Candado -->
    <div class="aviso" data-r="candado" hidden>
      <label for="recepcion-pin">PIN de recepción</label>
      <div class="fila-pin">
        <input id="recepcion-pin" type="password" inputmode="numeric" autocomplete="off">
        <button class="boton" data-r="entrar">Entrar</button>
      </div>
      <small class="error" data-r="error"></small>
    </div>

    <!-- Panel -->
    <div data-r="panel" hidden>
      <div class="totales">
        <div><b data-r="llegaron">0</b><span>han llegado</span></div>
        <div><b data-r="esperados">0</b><span>lugares reservados</span></div>
        <div><b data-r="completas">0</b><span>familias completas</span></div>
      </div>
      <div class="barra"><i data-r="barra"></i></div>
      <div class="aviso">El registro se guarda en este celular. Úsalo siempre desde el mismo teléfono y el mismo navegador.</div>
      <input class="buscar" data-r="buscar" type="search" placeholder="Buscar por nombre o código" autocomplete="off" aria-label="Buscar invitado">
      <div class="lista" data-r="lista"></div>
      <div class="chips respaldo">
        <button data-r="copiar-respaldo">Copiar respaldo del registro</button>
        <button data-r="reiniciar">Reiniciar registro</button>
      </div>
    </div>
  </div>
</section>`,

  iniciar: (el, c, x) => {
    const r = nombre => el.querySelector(`[data-r="${nombre}"]`);
    const CLAVE = "xv-kimberly-llegadas";
    const invitados = c.invitados || [];
    const total = invitados.reduce((a, g) => a + g.pases, 0);
    const foco = XV.codigoEnUrl();
    let llegadas = {};
    let recien = null;

    /* ---------- Guardado local ---------- */
    const leer = () => { try { llegadas = JSON.parse(localStorage.getItem(CLAVE) || "{}") || {}; } catch { llegadas = {}; } };
    const guardar = () => {
      try { localStorage.setItem(CLAVE, JSON.stringify(llegadas)); }
      catch { alertaTexto("Este navegador no permite guardar. Usa Chrome o Safari sin modo incógnito."); }
    };
    const alertaTexto = t => { el.querySelector(".aviso:not([data-r])").textContent = t; };

    /* ---------- Pintar lista y totales ---------- */
    const pintar = () => {
      const q = r("buscar").value.trim().toLowerCase();
      const lista = invitados
        .filter(g => !q || g.nombre.toLowerCase().includes(q) || g.codigo.includes(q))
        .sort((a, b) => (b.codigo === foco) - (a.codigo === foco));

      const tarjeta = g => {
        const n = llegadas[g.codigo] || 0, sinPases = g.pases <= 0, llena = !sinPases && n >= g.pases;
        return `
        <div class="fam${g.codigo === foco ? " foco" : ""}${llena ? " completa" : ""}${g.codigo === recien ? " recien" : ""}" data-codigo="${x.esc(g.codigo)}">
          <div>
            <div class="nombre">${x.esc(g.nombre)}</div>
            <div class="meta">${x.esc(g.codigo.toUpperCase())} · ${sinPases ? "sin pases asignados" : x.plural(g.pases, "lugar", "lugares")}${g.mesa ? " · Mesa " + x.esc(g.mesa) : ""}</div>
            ${llena ? `<div class="insignia">✓ Completo</div>` : ""}
            <div class="chips">
              <button data-accion="copiar">Copiar enlace</button>
              <a target="_blank" rel="noopener" href="${x.esc(enlaceWhatsApp(g))}">Enviar por WhatsApp</a>
            </div>
          </div>
          <div class="contador">
            <button data-accion="menos" ${n <= 0 ? "disabled" : ""} aria-label="Quitar uno">−</button>
            <output>${n}/${g.pases}</output>
            <button data-accion="mas" ${llena || sinPases ? "disabled" : ""} aria-label="Registrar llegada">+</button>
          </div>
        </div>`;
      };
      const esCompleta = g => g.pases > 0 && (llegadas[g.codigo] || 0) >= g.pases;
      const pendientes = lista.filter(g => !esCompleta(g));
      const completas = lista.filter(esCompleta);
      const grupo = (titulo, arr, clase) => arr.length
        ? `<div class="grupo ${clase}">${titulo} <em>(${arr.length})</em></div>` + arr.map(tarjeta).join("") : "";

      r("lista").innerHTML = lista.length
        ? grupo("Pendientes", pendientes, "") + grupo("✓ Completos", completas, "listos")
        : `<div class="aviso">No hay invitados que coincidan.</div>`;
      recien = null;

      const llegaron = invitados.reduce((a, g) => a + Math.min(llegadas[g.codigo] || 0, g.pases), 0);
      r("llegaron").textContent = llegaron;
      r("esperados").textContent = total;
      const conPases = invitados.filter(g => g.pases > 0);
      r("completas").textContent = conPases.filter(g => (llegadas[g.codigo] || 0) >= g.pases).length + "/" + conPases.length;
      r("barra").style.width = (total ? llegaron / total * 100 : 0) + "%";
    };

    const enlaceWhatsApp = g => "https://wa.me/?text=" + encodeURIComponent(
      `¡Hola! Con mucho cariño te comparto la invitación a los XV años de ${c.quinceanera.nombre}. Aquí encuentras todos los detalles y tu pase: ${x.urlInvitacion(g)}`);

    /* ---------- Acciones de la lista ---------- */
    r("lista").addEventListener("click", async e => {
      const b = e.target.closest("[data-accion]");
      if (!b) return;
      const g = XV.buscarInvitado(b.closest(".fam").dataset.codigo);
      if (b.dataset.accion === "copiar") {
        try { await navigator.clipboard.writeText(x.urlInvitacion(g)); b.textContent = "¡Copiado!"; }
        catch { b.textContent = x.urlInvitacion(g); }
        return;
      }
      leer();
      const actual = llegadas[g.codigo] || 0;
      const nuevo = Math.max(0, Math.min(g.pases, actual + (b.dataset.accion === "mas" ? 1 : -1)));
      if (nuevo === actual) return;
      llegadas[g.codigo] = nuevo;
      if (nuevo >= g.pases) recien = g.codigo;
      guardar();
      pintar();
    });
    r("buscar").addEventListener("input", pintar);

    /* ---------- Respaldo y reinicio ---------- */
    r("copiar-respaldo").addEventListener("click", async e => {
      const txt = invitados.map(g => `${g.nombre}: ${llegadas[g.codigo] || 0}/${g.pases}`).join("\n");
      try { await navigator.clipboard.writeText(txt); e.target.textContent = "¡Respaldo copiado!"; }
      catch { e.target.textContent = "No se pudo copiar"; }
    });
    let armado = false;
    r("reiniciar").addEventListener("click", e => {
      if (!armado) {
        armado = true;
        e.target.textContent = "Toca otra vez para borrar todo";
        setTimeout(() => { armado = false; e.target.textContent = "Reiniciar registro"; }, 4000);
        return;
      }
      llegadas = {}; guardar(); pintar();
      armado = false; e.target.textContent = "Registro reiniciado";
    });

    /* ---------- Candado con PIN ---------- */
    const abrir = () => {
      try { sessionStorage.setItem("xv-pin-ok", "1"); } catch { }
      r("candado").hidden = true;
      r("panel").hidden = false;
      leer(); pintar();
    };
    r("entrar").addEventListener("click", () => {
      if (el.querySelector("#recepcion-pin").value.trim() === String(c.pinRecepcion)) abrir();
      else r("error").textContent = "PIN incorrecto";
    });
    el.querySelector("#recepcion-pin").addEventListener("keydown", e => { if (e.key === "Enter") r("entrar").click(); });

    // Si otra pestaña del mismo celular cambia el registro, refrescar
    window.addEventListener("storage", e => { if (e.key === CLAVE && !r("panel").hidden) { leer(); pintar(); } });

    let yaEntro = !c.pinRecepcion;
    try { yaEntro = yaEntro || sessionStorage.getItem("xv-pin-ok") === "1"; } catch { }
    if (yaEntro) abrir();
    else { r("candado").hidden = false; el.querySelector("#recepcion-pin").focus(); }
  }
});
