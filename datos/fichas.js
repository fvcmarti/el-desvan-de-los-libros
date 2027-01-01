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
    nota    Comentario breve, sin spoilers.
*/
window.FICHAS = [
  {
    id: "el-valle-del-terror",
    titulo: "El valle del terror",
    autor: "Arthur Conan Doyle",
    anio: "1915",
    tema: "Misterio",
    nota: "Una nueva investigación de Sherlock Holmes que combina el misterio clásico con una trama de secretos, pistas y conexiones inesperadas."
  },
  {
    id: "colmillo-blanco",
    titulo: "Colmillo Blanco",
    autor: "Jack London",
    anio: "1906",
    tema: "Aventura",
    nota: "Un clásico de la literatura de aventuras que explora la relación entre naturaleza, supervivencia y humanidad a través de la mirada de un animal."
  },
  {
    id: "el-sendero-de-las-nubes",
    titulo: "El sendero de las nubes",
    autor: "Sergi Unanue",
    anio: "2025",
    tema: "Montaña",
    nota: "Una travesía de 1.700 kilómetros a pie por el Gran Camino del Himalaya. Un viaje de montaña, descubrimiento y encuentro con paisajes y culturas extraordinarias."
  }
];
