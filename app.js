/* El catálogo se puede ampliar añadiendo fichas al array LIBROS. */
const LIBROS = [];

const campoBusqueda = document.getElementById("q");
const lista = document.getElementById("lista");
const detalle = document.getElementById("detalle");
const temas = document.getElementById("temas");

function normalizar(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

function mostrarLibros() {
  const consulta = normalizar(campoBusqueda.value.trim());
  const resultados = LIBROS.filter((libro) =>
    normalizar([libro.titulo, libro.autor, libro.tema].join(" ")).includes(consulta)
  );

  lista.replaceChildren();

  if (resultados.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.className = "vacio";
    mensaje.textContent = LIBROS.length
      ? "No hay fichas que coincidan con la búsqueda."
      : "Las fichas aparecerán aquí cuando se añadan al catálogo.";
    lista.append(mensaje);
    detalle.replaceChildren();
    const bienvenida = document.createElement("p");
    bienvenida.className = "vacio";
    bienvenida.textContent = "Cada libro tendrá su espacio: una ficha, unas notas y una puerta abierta a la lectura.";
    detalle.append(bienvenida);
    return;
  }

  resultados.forEach((libro) => {
    const elemento = document.createElement("li");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = libro.titulo;
    boton.addEventListener("click", () => mostrarDetalle(libro));
    elemento.append(boton);
    lista.append(elemento);
  });

  mostrarDetalle(resultados[0]);
}

function mostrarDetalle(libro) {
  detalle.replaceChildren();
  const titulo = document.createElement("h3");
  titulo.textContent = libro.titulo;
  const autor = document.createElement("p");
  autor.textContent = libro.autor ? "Por " + libro.autor : "";
  const comentario = document.createElement("p");
  comentario.textContent = libro.comentario || "";
  detalle.append(titulo, autor, comentario);
}

campoBusqueda.addEventListener("input", mostrarLibros);
mostrarLibros();