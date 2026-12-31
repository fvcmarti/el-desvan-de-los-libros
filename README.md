# El Desván de los Libros

Guía pública de fichas y comentarios de libros. Web estática publicada con GitHub Pages: no hay servidor, base de datos ni cuentas de usuario.

## Cómo añadir un libro

1. Abre `datos/fichas.js` en GitHub y pulsa el icono del lápiz (Edit).
2. Copia un bloque `{ ... }` completo, pégalo debajo del último y cambia sus datos. Recuerda la coma entre bloques.
3. Pulsa *Commit changes*. En uno o dos minutos la web se actualiza.

Los campos están explicados al principio de `datos/fichas.js`. Los botones de tema se crean solos a partir del campo `tema`. Cada ficha tiene enlace directo: `https://fvcmarti.github.io/el-desvan-de-los-libros/#id-de-la-ficha`.

Cuando haya fichas reales, borra las tres de muestra (las que llevan `muestra: true`).

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página y su estructura |
| `estilos.css` | El aspecto (colores, tipografías, diseño) |
| `app.js` | La lógica: búsqueda, filtros y ficha abierta |
| `datos/fichas.js` | **Los libros.** Es el único archivo que tocarás a menudo |
| `404.html` | Página de "no encontrado" |
| `favicon.svg` | Icono de la pestaña |

## Antes de darle publicidad

- En `index.html` hay una línea `<meta name="robots" content="noindex, nofollow">` que pide a Google y otros buscadores que no indexen la web mientras está en pruebas. **Bórrala cuando quieras que aparezca en los buscadores.**
- La biblioteca privada de casa no forma parte de este repositorio. Todo lo que se sube aquí es público.

## Privacidad

La web no usa cookies, analítica ni recursos de terceros (las tipografías son las del sistema).
