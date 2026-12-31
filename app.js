(function () {
  "use strict";

  // Los datos viven en datos/fichas.js (window.FICHAS). Aquí solo está la lógica.
  const FICHAS = Array.isArray(window.FICHAS) ? window.FICHAS : [];

  const $ = (id) => document.getElementById(id);
  const buscador = $("q");
  const contTemas = $("temas");
  const lista = $("lista");
  const detalle = $("detalle");
  const estrecha = window.matchMedia("(max-width: 959px)");
  const sinAnimacion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Quita tildes y mayúsculas para que "desvan" encuentre "Desván".
  const normaliza = (s) =>
    String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const vistos = new Set();
  FICHAS.forEach((f) => {
    if (vistos.has(f.id)) console.warn("Ficha con id repetido: " + f.id);
    vistos.add(f.id);
  });

  const TEMAS = ["Todos"].concat(
    Array.from(new Set(FICHAS.map((f) => f.tema).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, "es")
    )
  );

  function idDesdeHash() {
    let id = "";
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch (e) {
      return null;
    }
    return FICHAS.some((f) => f.id === id) ? id : null;
  }

  let tema = "Todos";
  let abierta = idDesdeHash() || (FICHAS[0] ? FICHAS[0].id : null);

  // Los botones de tema se crean una sola vez; después solo cambian de estado.
  contTemas.hidden = TEMAS.length < 3;
  const botonesTema = TEMAS.map((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = t;
    b.addEventListener("click", () => {
      tema = t;
      pintar();
    });
    contTemas.appendChild(b);
    return b;
  });

  function filtradas() {
    const n = normaliza(buscador.value.trim());
    return FICHAS.filter(
      (f) =>
        (tema === "Todos" || f.tema === tema) &&
        (!n || normaliza([f.titulo, f.autor, f.tema].join(" ")).includes(n))
    );
  }

  function desplazarA(el) {
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: sinAnimacion.matches ? "auto" : "smooth", block: "start" });
    }
  }

  function elegir(id) {
    abierta = id;
    try {
      history.replaceState(null, "", "#" + encodeURIComponent(id));
    } catch (e) {
      /* sin historial (por ejemplo, abriendo el archivo en local): no pasa nada */
    }
    pintar(id);
    if (estrecha.matches) desplazarA(detalle);
  }

  function pintarDetalle(f) {
    detalle.replaceChildren();
    detalle.hidden = !f;
    if (!f) return;

    if (f.muestra) {
      const et = document.createElement("p");
      et.className = "etiqueta";
      et.textContent = "Modelo de ficha";
      detalle.appendChild(et);
    }

    const h = document.createElement("h3");
    h.textContent = f.titulo;
    detalle.appendChild(h);

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = [f.autor, f.anio, f.tema].filter(Boolean).join(" · ");
    detalle.appendChild(meta);

    String(f.nota || "")
      .split(/\n\s*\n/)
      .filter((p) => p.trim())
      .forEach((texto) => {
        const p = document.createElement("p");
        p.className = "nota";
        p.textContent = texto.trim();
        detalle.appendChild(p);
      });

    if (f.muestra) {
      const pie = document.createElement("p");
      pie.className = "pie";
      pie.textContent = "Los libros comentados sustituirán estas muestras.";
      detalle.appendChild(pie);
    }

    // Solo se ve en pantallas estrechas, donde el detalle queda debajo de la lista.
    const volver = document.createElement("button");
    volver.type = "button";
    volver.className = "volver";
    volver.textContent = "↑ Volver a la lista";
    volver.addEventListener("click", () => desplazarA($("fichas")));
    detalle.appendChild(volver);
  }

  function pintar(enfocarId) {
    botonesTema.forEach((b) => {
      const activo = b.textContent === tema;
      b.classList.toggle("on", activo);
      b.setAttribute("aria-pressed", String(activo));
    });

    const items = filtradas();
    if (!items.some((f) => f.id === abierta)) abierta = items.length ? items[0].id : null;

    lista.replaceChildren();
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "vacio";
      li.textContent = FICHAS.length
        ? "No hay fichas que coincidan con la búsqueda."
        : "Todavía no hay fichas. Pronto habrá libros por aquí.";
      lista.appendChild(li);
    }

    items.forEach((f) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "item" + (f.id === abierta ? " on" : "");
      b.dataset.id = f.id;
      if (f.id === abierta) b.setAttribute("aria-current", "true");
      const st = document.createElement("strong");
      st.textContent = f.titulo;
      const sp = document.createElement("span");
      sp.textContent = [f.autor, f.tema].filter(Boolean).join(" · ");
      b.append(st, sp);
      b.addEventListener("click", () => elegir(f.id));
      li.appendChild(b);
      lista.appendChild(li);
    });

    pintarDetalle(items.find((f) => f.id === abierta));

    // Al re-pintar la lista, devolvemos el foco al botón que estaba usando el teclado.
    if (enfocarId) {
      const b = Array.from(lista.querySelectorAll("button")).find((x) => x.dataset.id === enfocarId);
      if (b) b.focus({ preventScroll: true });
    }
  }

  buscador.addEventListener("input", () => pintar());

  // Enlaces directos a una ficha (…/#id), también al usar atrás/adelante.
  window.addEventListener("hashchange", () => {
    const id = idDesdeHash();
    if (id && id !== abierta) {
      abierta = id;
      tema = "Todos";
      buscador.value = "";
      pintar();
    }
  });

  pintar();
})();
