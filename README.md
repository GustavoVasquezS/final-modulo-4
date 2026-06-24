# Gestión de Usuarios

Aplicación web que consume el endpoint `https://jsonplaceholder.typicode.com/users` y muestra la información de sus usuarios a través de botones interactivos.

## Archivos

- `index.html` — estructura de la página
- `styles.css` — estilos visuales
- `app.js` — lógica de la aplicación

## Cómo usar

Abrir el archivo `index.html` directamente en el navegador. Al cargar la página, la aplicación solicita automáticamente los datos al servidor.

## Botones

| Botón | Descripción |
|---|---|
| **Listar nombres** | Muestra los nombres de todos los usuarios |
| **Info básica** | Solicita un nombre y muestra su username y email |
| **Dirección** | Solicita un nombre y muestra su dirección completa |
| **Info avanzada** | Solicita un nombre y muestra su teléfono, sitio web y compañía |
| **Listar compañías** | Muestra todas las compañías con su frase clave |
| **Nombres alfabéticos** | Muestra todos los nombres ordenados de A a Z |

> Para los botones que solicitan nombre, se puede usar por ejemplo: `Leanne Graham` o `Ervin Howell`.

## Tecnologías utilizadas

- HTML5 / CSS3
- JavaScript ES6+
- XMLHttpRequest / Promises / async-await
