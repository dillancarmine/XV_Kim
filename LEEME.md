# Invitación XV años · Kimberly Naomi

## Estructura

```
xv-kimberly/
├── index.html              Invitación (solo el "cascarón": no tiene contenido)
├── recepcion.html          Vista de la puerta para registrar llegadas
├── config.js               ✏️  TODO lo editable: datos, invitados y secciones activas
├── portada.jpg             Imagen que aparece al compartir el enlace por WhatsApp
├── css/
│   └── base.css            Paleta de colores, tipografías y piezas compartidas
├── js/
│   └── nucleo.js           Carga y pinta las secciones (no necesitas tocarlo)
├── secciones/              Una sección = un archivo (su HTML, CSS y comportamiento)
│   ├── portada.js
│   ├── cuenta-regresiva.js
│   ├── familia.js
│   ├── lugares.js
│   ├── pase.js
│   ├── vestimenta.js
│   ├── regalos.js
│   ├── confirmar.js
│   ├── pie.js
│   └── _plantilla.js       Base para crear secciones nuevas
└── recepcion/
    └── recepcion.js        Lógica de la vista de recepción
```

## Qué editar según lo que quieras hacer

| Quiero…                              | Archivo                                       |
|--------------------------------------|-----------------------------------------------|
| Cambiar textos, fechas, lugares      | `config.js`                                   |
| Agregar o quitar invitados           | `config.js` → `invitados`                     |
| Quitar una sección                   | `config.js` → borra o comenta su línea en `secciones` |
| Cambiar el orden de las secciones    | `config.js` → mueve las líneas en `secciones` |
| Cambiar colores o tipografía general | `css/base.css` → bloque `:root`               |
| Cambiar el diseño de una sección     | `secciones/<nombre>.js` → bloque `estilos`    |
| Cambiar la estructura de una sección | `secciones/<nombre>.js` → bloque `html`       |
| Crear una sección nueva              | Copia `secciones/_plantilla.js` (instrucciones dentro) |

## Reglas para no romper nada

- Cada sección escribe su CSS empezando con su propio `#id` (por ejemplo `#lugares .evento`),
  así sus estilos no afectan a las demás.
- El `id` dentro del archivo, el nombre del archivo y el nombre en `config.js` deben ser iguales.
- Si una sección tiene un error o su archivo no existe, se omite sola y el resto sigue funcionando.
  El detalle aparece en la consola del navegador (F12 → Console), con el prefijo `[XV]`.
- Usa `x.esc(...)` para cualquier texto que venga de `config.js` dentro del `html`.

## Probar en tu computadora

Abre `index.html` con doble clic. Para ver la invitación de una familia, agrega su código al final
de la dirección: `index.html#garcia-7k2p`. La recepción: `recepcion.html`.

## Subir cambios a GitHub (resumen)

```
git add .
git commit -m "Describe el cambio"
git push
```

GitHub Pages publica el cambio en 1 o 2 minutos. Si no lo ves, recarga con Ctrl + F5.
