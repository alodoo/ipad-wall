# Pared

Pantalla de pared para un iPad que está siempre enchufado: reloj, tiempo (con aviso de lluvia), amanecer y puesta de sol, fase de la luna y fotos de fondo. Por la noche se queda en negro con un reloj tenue.

## Ponerlo en el iPad

1. Abre la web en Safari.
2. Compartir › **Añadir a pantalla de inicio**. Ábrela desde ese icono: se ve a pantalla completa.
3. Toca el **engranaje** que hay junto a la hora (en los diseños anteriores, toca la pantalla y pulsa **Ajustes**) para elegir tu ciudad, añadir fotos y el horario del modo noche.
4. Ajustes del iPad › Pantalla y brillo › Bloqueo automático › **Nunca**.
5. Opcional: Accesibilidad › **Acceso guiado** para que se quede fija en la app.

## Versión de prueba

**Horizonte de lejos** (desde el 9 de diciembre de 2026): Horizonte con una frase grande arriba con lo que toca hacer
(salir, paraguas, avisos, luz barata, el mar de mañana), letra más grande para leerla desde lejos, la música bajo el
próximo evento, el tiempo por horas y los próximos cinco días en grande, y abajo las cuatro tarjetas siempre en el
mismo orden (agenda, compra, mar, luz). Si la agenda y las listas están vacías comparten una tarjeta pequeña y el
mar y la luz se hacen más grandes. Se activa en
Ajustes › **Versión de prueba** › Horizonte de lejos, que lo guarda en el iPad, o con `app.html?layout=v4`. Horizonte sigue siendo la pared
por defecto. Checks: `tests/ui_v4.py` y `tests/action.test.js`.

**Vistazo** (desde el 9 de diciembre de 2026; rehecho el 21): el diseño en uso, en el iPad y en la tele. Se recoloca solo
según lo que haya que contar: la hora y el tiempo no se mueven; arriba sale lo urgente («Sal en 8 min» con el mapa y el
tráfico, un aviso naranja o rojo, un recordatorio) y, si no hay nada, la línea del día sube y lo demás crece. Sin eventos con hora, arriba
sale una sola cosa sobre el día, la primera que haya: un evento de todo el día, una fecha señalada (o cuánto falta), lo próximo de la
agenda o el sol con el mejor rato para salir (`todaySlot` y compañía en `js/board.js`; las fechas y sus dibujos, en `js/feasts.js`). Debajo, la
agenda y una columna con lo que tenga algo dentro: compra y notas, música, luz y las luces de casa. Nunca hay una tarjeta
vacía. El mar es el de hoy hasta las 12 y el de mañana después. El fondo son colores difuminados (`img/fondo-*.jpg`) que se
mezclan según la hora y el tiempo. Al tocar algo se abre en grande 15 segundos; una luz se enciende o apaga con un toque.
En el iPad, el botón redondo junto a la fecha es **Apuntar** (reglas en `js/voice.js`) y el engranaje de encima abre **Ajustes**.
Al tocar no puede aparecer nada nuevo que se pueda pulsar: Safari en el iPad se quedaría con ese toque y harían falta dos. El mapa, el tráfico, el rato andando
y las luces necesitan el script al día: `docs/calendario.md`. Se elige en Ajustes › **Versión de prueba** › Vistazo, o con
`app.html?layout=v5`.

- `js/board.js` decide qué se cuenta (sin dibujar), `js/boardlayout.js` mide y coloca, `js/boarddraw.js` escribe cada tarjeta,
  `js/lights.js` lleva las luces, los enchufes y la tele (Home Assistant) y `css/board.css` el aspecto. El diseño, en `docs/superpowers/specs/2026-12-21-vistazo-dinamico-design.md`.
- Pruebas: `tests/board.test.js`, `tests/slot.test.js`, `tests/script.test.js` (el script de Google) y `tests/ui_v5.py` (iPad y tele). Iconos de Tabler (MIT).
- **Entreno y tareas** (desde el 28 de diciembre de 2026, `js/hoy.js`): lo primero que sale arriba si no hay nada con hora es el entreno de
  hoy de la app de Fitness y hasta tres tareas; en un día con horas es una línea debajo de ellas, si cabe. Desaparece cuando no queda nada por
  hacer. Sale de un sitio privado en la base de datos de Fitness (Supabase), que solo contesta a una pared emparejada: el iPad con un código que
  se escribe una vez en Ajustes › Entreno y tareas; la tele entra sola porque comparte el script del calendario. En el iPad, tocar una tarea abre su proyecto en
  Proyectos (`/proyectos/`, ver `docs/proyectos.md`) en la misma pantalla, y la casita junto a la hora lo abre entero; se vuelve con su botón «Pared» o solo, a los tres minutos. En este repositorio, que es
  público, no hay códigos, entrenos ni tareas: los de las pruebas son inventados. Pruebas: `tests/hoy.test.js` y `tests/ui_v5.py`.
- El Vistazo anterior está en la rama `vistazo-2026-12-21`.

**En el navegador de la tele** (desde el 14 de diciembre de 2026): Vistazo para el navegador de la tele Samsung (modelo
2020, su motor es un Chrome 69). Se abre en `…/tv/`. Se genera desde el mismo código con `npm install` y
`npm run tv` (no edites `tv/` a mano; vuelve a generarlo antes de cada push si cambias la pared). Abajo a la
derecha sale una línea de prueba con lo que tarda en arrancar, la fluidez (fps) y los errores. Todo va más grande
que en el iPad (×1,4 en lo que se abre; el tablero se dibuja a 1920 de ancho); con `?t=130`, `?t=140` o `?t=150` en la dirección se elige otro tamaño y la tele lo recuerda.

**App de la tele** (desde el 22 de diciembre de 2026, carpeta `tizen/`): una app pequeña para teles Samsung que enseña esa
misma página `…/tv/` a pantalla completa, sin la barra del navegador, y le pasa las teclas del mando. Se instala una vez; los
cambios de la pared llegan solos con cada subida. Samsung dibuja las apps a 1920×1080 en todas sus teles (también en las 4K).

- Mando: las flechas mueven un marco blanco de tarjeta en tarjeta, OK es un toque, Atrás cierra lo abierto (y dos veces seguidas, la app).
  El marco se va solo a los 12 segundos. `js/remote.js`; solo dentro de la app, ni en el navegador ni en el iPad.
- La app: `tizen/app/` (`pared.js` abre la pared, avisa si no hay conexión, la vuelve a abrir si deja de responder y quita el
  salvapantallas). `js/tvapp.js` es el otro lado: hablan con mensajes, y la app trae la dirección del script de Google.
- Hacer el archivo instalable: `node tizen/build.mjs --out Pared.wgt`. Lo firma con los certificados públicos de Tizen; valen en
  modo desarrollador en teles anteriores a 2023. La dirección del script va en una carpeta fuera del repositorio (es público).
- Instalarla: `tizen/README.md`. Pruebas: `tests/remote.test.js` y `tests/ui_app.py`.

## Cómo funciona

- Web estática (HTML, CSS y JavaScript sin dependencias), publicada con GitHub Pages.
- El tiempo viene de [Open-Meteo](https://open-meteo.com/) (gratis, sin clave). Se actualiza cada 15 minutos.
- Las fotos se reducen a 2160 px y se guardan **solo en el iPad** (IndexedDB). No se suben a ningún sitio.
- Cada hora la página se recarga sola para coger cualquier cambio (nunca con los ajustes abiertos).

## Desarrollo

```bash
npm run stamp                              # antes de cada push: versiona JS/CSS para que no se mezclen versiones
npm test                                   # lógica (Node 22)
PLAYWRIGHT_BROWSERS_PATH=... python3 tests/ui.py /tmp/shots   # capturas a tamaño iPad
```

Tipografía: Bricolage Grotesque (SIL Open Font License, ver `fonts/OFL.txt`).

## Créditos

Imágenes de la Tierra (día y luces nocturnas): NASA Visible Earth / Earth Observatory, dominio público.
