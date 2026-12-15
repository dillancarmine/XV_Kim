/* =====================================================================
   NÚCLEO — no necesitas modificar este archivo
   ---------------------------------------------------------------------
   · Carga cada sección listada en CONFIG.secciones desde su archivo.
   · Inserta sus estilos y su HTML en el orden de la lista.
   · Aísla errores: si una sección falla o su archivo no existe, se
     omite y el resto de la invitación sigue funcionando (el detalle
     queda en la consola del navegador, F12).
   ===================================================================== */
(function () {
  "use strict";

  const XV = (window.XV = { _secciones: {} });

  /* ---------- Utilidades que pueden usar todas las secciones ---------- */
  XV.$ = (selector, raiz) => (raiz || document).querySelector(selector);

  // Escapa texto para meterlo de forma segura en HTML
  XV.esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Carpeta base del sitio (urlBase de config, o la carpeta actual)
  XV.base = () => CONFIG.urlBase || location.href.split("#")[0].replace(/[^/]*$/, "");

  XV.codigoEnUrl = () => decodeURIComponent(location.hash.slice(1));
  XV.buscarInvitado = codigo => (CONFIG.invitados || []).find(g => g.codigo === codigo) || null;
  XV.urlInvitacion = g => XV.base() + "#" + g.codigo;
  XV.urlRecepcion = g => XV.base() + "recepcion.html#" + g.codigo;
  XV.plural = (n, uno, varios) => (Number(n) === 1 ? "1 " + uno : n + " " + varios);

  // Carga un script externo una sola vez (devuelve una promesa)
  const cargados = {};
  XV.cargarScript = src => cargados[src] || (cargados[src] = new Promise((ok, mal) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = () => mal(new Error("No se pudo cargar " + src));
    document.head.appendChild(s);
  }));

  /* ---------- Registro de secciones ----------
     Cada archivo de /secciones llama a XV.seccion({...}) con:
       id       → igual al nombre del archivo y al de CONFIG.secciones
       estilos  → (opcional) CSS de la sección
       html     → función (CONFIG, contexto) que devuelve el HTML
       iniciar  → (opcional) función (elemento, CONFIG, contexto) para
                  agregar comportamiento después de pintar               */
  XV.seccion = def => { XV._secciones[def.id] = def; };

  /* ---------- Montaje ---------- */
  XV.montar = async (raiz, lista, carpeta) => {
    const ids = (lista || []).filter(Boolean);

    // 1) Cargar los archivos de las secciones
    await Promise.all(ids.map(id =>
      XV.cargarScript(carpeta + "/" + id + ".js")
        .catch(e => console.warn("[XV] Sección '" + id + "' omitida:", e.message))));

    // 2) Contexto compartido
    const contexto = {
      invitado: XV.buscarInvitado(XV.codigoEnUrl()),
      esc: XV.esc, $: XV.$, plural: XV.plural,
      urlInvitacion: XV.urlInvitacion, urlRecepcion: XV.urlRecepcion,
      cargarScript: XV.cargarScript
    };

    // 3) Pintar cada sección en el orden de la lista
    for (const id of ids) {
      const def = XV._secciones[id];
      if (!def) continue;
      const caja = document.createElement("div");
      caja.dataset.seccion = id;
      try {
        if (def.estilos && !document.getElementById("estilos-" + id)) {
          const st = document.createElement("style");
          st.id = "estilos-" + id;
          st.textContent = def.estilos;
          document.head.appendChild(st);
        }
        caja.innerHTML = def.html(CONFIG, contexto);
        raiz.appendChild(caja);
        if (def.iniciar) def.iniciar(caja, CONFIG, contexto);
      } catch (e) {
        caja.remove();
        console.warn("[XV] Error en la sección '" + id + "', se omitió:", e);
      }
    }
  };

  // Si cambia el código en la dirección (#codigo), recargar con el nuevo invitado
  window.addEventListener("hashchange", () => location.reload());
})();
