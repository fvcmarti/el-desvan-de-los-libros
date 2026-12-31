/*
  FICHAS DE LIBROS
  ----------------
  Cada ficha es un bloque entre llaves { ... } separado del siguiente por una coma.
  Para añadir un libro: copia un bloque completo, pégalo debajo del último,
  cambia los datos y guarda. La web lo recoge sola (temas incluidos).

  Campos:
    id      Identificador único, en minúsculas, sin espacios ni tildes (usa guiones).
            Sirve para el enlace directo a la ficha: .../#mi-libro
    titulo  Título del libro.
    autor   Autor o autora.
    anio    Año de publicación (puede ir vacío: "").
    tema    Una palabra o dos para clasificarlo (Ensayo, Montaña, Historia...).
            Los botones de filtro se crean solos a partir de estos temas.
    nota    Tu comentario. Para separar párrafos, deja una línea en blanco.
    muestra Solo en las fichas de ejemplo (true). Bórralo en las reales.

  Las fichas de muestra de abajo se borran cuando haya libros reales.
*/
window.FICHAS = [
  {
    id: "muestra-1",
    muestra: true,
    titulo: "Así se verá una ficha",
    autor: "Autor del libro",
    anio: "Año",
    tema: "Ensayo",
    nota: "Un párrafo corto: por qué merece volver a leerse, sin contar el final."
  },
  {
    id: "muestra-2",
    muestra: true,
    titulo: "Segunda ficha de muestra",
    autor: "Otro autor",
    anio: "Año",
    tema: "Montaña",
    nota: "La guía pública irá creciendo cuando vuelques los libros comentados."
  },
  {
    id: "muestra-3",
    muestra: true,
    titulo: "Tercera ficha de muestra",
    autor: "Otro autor",
    anio: "Año",
    tema: "Historia",
    nota: "Cada ficha tendrá título, autor, año, tema y un comentario."
  }
];
