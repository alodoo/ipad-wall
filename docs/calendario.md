# Conectar Google Calendar

Google no deja que una página web lea tu calendario directamente, así que se usa un script
pequeño que vive en tu propia cuenta de Google y devuelve los eventos de hoy y los dos días
siguientes. Se hace una sola vez, unos 5 minutos, mejor desde el ordenador.

1. Entra en <https://script.google.com> con tu cuenta y pulsa **Nuevo proyecto**.
2. Borra lo que haya en el editor y pega el contenido de [`pared-calendario.gs`](pared-calendario.gs).
3. Pon de nombre al proyecto **Pared calendario** y guarda (icono del disquete).
4. Arriba a la derecha: **Implementar › Nueva implementación**. En el engranaje de "Seleccionar tipo"
   elige **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
5. Pulsa **Implementar** y luego **Autorizar acceso**. Elige tu cuenta. Google avisará de que la
   aplicación no está verificada (es normal: es tu propio script). Pulsa **Configuración avanzada ›
   Ir a Pared calendario** y **Permitir**.
6. Copia la **URL de la aplicación web** (empieza por `https://script.google.com/macros/s/` y acaba en `/exec`).
7. En el iPad, dentro de la app de la pared: toca la pantalla › **Ajustes › Calendario**, pega la URL
   y pulsa **Guardar**. Para pasarla al iPad puedes enviártela por Mensajes, Notas o AirDrop.

## Bueno saber

- Cualquiera que tenga esa URL puede ver los títulos y horas de tus eventos de esos 8 días. No la
  compartas. Si se filtra: en script.google.com, **Implementar › Gestionar implementaciones** y archívala;
  luego crea otra y pega la nueva URL.
- Por defecto salen los calendarios que tienes marcados en Google Calendar. Para elegir otros, cambia
  la línea `CALENDARIOS` del script, guarda, y en **Implementar › Gestionar implementaciones** edita la
  implementación y elige **Nueva versión** (la URL no cambia).
- La pared pide la agenda cada 10 minutos y guarda la última en el iPad por si se va el WiFi.

## Radar de lluvia (AEMET)

La tarjeta del radar usa el mismo script. Necesita una clave gratuita de AEMET OpenData
(https://opendata.aemet.es/centrodedescargas/altaUsuario), guardada en el script, nunca en este repositorio:
Configuración del proyecto › Propiedades del script › `AEMET_KEY`. Después, Implementar › Gestionar
implementaciones › editar › Versión nueva. La clave caduca cada pocos meses: cuando el radar deje de salir,
Ajustes › Diagnóstico dirá "error aemet-401"; pide otra y cámbiala en la misma propiedad.

## El saludo al llegar a casa

`?saludo=1&desde=lat,lon` devuelve `{ frase }`: lo que queda de hoy, si hace falta paraguas o chaqueta, y mañana. Lo pide
Home Assistant (`rest_command`) y lo dice el Google Home. Para probarlo en el editor: `probarSaludo` › **Ejecutar**.

## Compra, Pared, coche y Spotify

La pared usa el mismo script para tres cosas más: las listas **Compra** y
**Pared** de Google Tasks, el tiempo en coche hasta el próximo evento con lugar (Google Maps) y la música
de Spotify. Mientras el script no esté actualizado, esas partes no salen (con `?demo=1` se ven con ejemplos).
Se hace una vez, desde el ordenador:

1. **Script nuevo.** En <https://script.google.com>, abre *Pared calendario*, borra todo, pega
   [`pared-calendario.gs`](pared-calendario.gs) y guarda. La clave de AEMET sigue en sus propiedades.
2. **Google Tasks.** En la columna de la izquierda, **Servicios +** › **Google Tasks API** › **Añadir**.
   (Maps no hay que añadirlo.)
3. **Permisos.** Arriba, elige la función `tareas` y pulsa **Ejecutar**. Google pedirá permisos nuevos
   (Tasks y servicios externos): **Configuración avanzada › Ir a Pared calendario › Permitir**. Esto crea
   también las listas *Compra* y *Pared* si no existen.
4. **Publicar.** **Implementar › Gestionar implementaciones** › lápiz › Versión: **Nueva versión** ›
   **Implementar**. La URL no cambia.
5. **Spotify.** En <https://developer.spotify.com/dashboard> › **Create app**: nombre *Pared*, cualquier
   descripción, **Redirect URI** = la URL del script (la que acaba en `/exec`), marca **Web API** y guarda.
   En **Settings** copia el *Client ID* y el *Client secret* y pégalos en el script: **Configuración del
   proyecto › Propiedades del script** › `SPOTIFY_ID` y `SPOTIFY_SECRET`. Si al conectar dice que tu
   usuario no está dado de alta, añade tu correo de Spotify en **User Management** de esa app.
6. **Conectar Spotify.** Abre `TU_URL?spotify=conectar` en el navegador (o, en la pared, Ajustes ›
   *Compra, Pared, coche y Spotify* › **Conectar Spotify**), pulsa el enlace y **Acepta**. Debe decir
   «Spotify conectado».
7. **En el iPad**, comprueba que Ajustes › Ubicación es tu casa: el tiempo en coche se calcula desde ahí.
   La pared es **Horizonte**. El diseño anterior sigue a un toque: Ajustes › *Diseño de la pared* ›
   **Volver al diseño anterior** (o <https://alodoo.github.io/ipad-wall/?layout=v2>). La pared clásica, solo con el
   tiempo, sigue en <https://alodoo.github.io/ipad-wall/?layout=v1>. La pared tal como estaba el 7 de diciembre de
   2026, antes de Horizonte, está guardada en la rama `pared-2026-12-07` de GitHub.

Ajustes › *Compra, Pared, coche y Spotify* dice qué está conectado y qué falta.
Para apuntar con la voz: [siri.md](siri.md).

Con la URL del script también se pueden leer y tachar tus listas y manejar tu Spotify, otra razón para no
compartirla.

## Mapa, tráfico, andando y luces (Vistazo)

Con el script puesto al día, «Sal en…» enseña el mapa de la ruta y el tráfico de ese momento (Google Maps, gratis), y si
se llega andando en 10 minutos o menos, solo el rato andando. También puede llevar las **luces de casa**, si tienes Home
Assistant. Mientras no lo esté, la pared funciona igual, sin mapa y sin tarjeta de luces.

1. **Script nuevo**: pega [`pared-calendario.gs`](pared-calendario.gs) en *Pared calendario*, guarda, y **Implementar ›
   Gestionar implementaciones** › lápiz › **Nueva versión** › **Implementar** (en las dos implementaciones, si hay dos).
   Para verlo antes: elige `probarViaje` y **Ejecutar**.
2. **La casa** (luces, enchufes y tele): Home Assistant tiene que verse desde fuera por una dirección `https://`. En
   **Configuración del proyecto › Propiedades del script** añade:
   - `HA_URL`: esa dirección, sin nada detrás.
   - `HA_TOKEN`: una clave de Home Assistant (tu perfil › **Seguridad** › **Tokens de larga duración** › **Crear token**).

   Sale todo solo, con el nombre y la habitación que tenga en Home Assistant, y lo que se añada después aparece en la
   pared en menos de un minuto. Para que algo no salga, ocúltalo allí: la entidad › engranaje › quita **Visible**.
   Un enchufe con una lámpara cuenta como luz si se llama «luz», «lámpara»…, o si en Home Assistant pones **Mostrar como ›
   Luz**. La última tecla cambia: «Me voy» y «Buenas noches» apagan las luces y la tele; «Apagar luces», solo las luces.
   Los enchufes que no son luces no los toca. Un toque en la tarjeta la abre por habitaciones.

   Ejecuta `probarLuces` para ver qué sale y qué se ha quedado fuera. Si prefieres elegir a mano, añade la propiedad
   `HA_LUCES`: `light.salon=Salón, switch.lampara=Lámpara, …`

La dirección y la clave se quedan en tu script: ni la pared ni este repositorio las ven. El script solo enciende y apaga
lo que está en esa lista. Con la URL del script se puede tocar: otra razón para no compartirla.

## Apuntar hablando (Vistazo, prueba)

En el diseño de prueba **Vistazo** hay un botón **Apuntar**: redondo, junto a la fecha (en el iPad). Lo tocas y dices lo que sea; la pared lo entiende con reglas (sin servicios de pago):

- «recuérdame sacar la basura esta noche a las nueve» → un recordatorio en tu calendario principal, hoy a las 21:00,
  con aviso en el móvil a esa hora. Sale en la línea del día y, a esa hora, en la frase de acción.
- «compra leche, pan y huevos», «añade a la lista de la compra ajo», «pon ajo en la compra», «añade ajo»,
  «necesito pilas», «no queda café», «para el súper tomates» → en **Compra**.
- «recuérdame llamar al fontanero» (sin hora) o «pon en la pared …» → en **Pared**.

Después de guardar enseña lo que ha entendido, con **Deshacer** unos segundos.

Si el iPad no deja usar el reconocimiento de voz desde el icono de la pantalla de inicio, sale un cuadro de texto:
toca el micro del teclado y díctalo.

**Hay que poner el script nuevo una vez** (los recordatorios con hora y el deshacer van en él):

1. Abre [`pared-calendario.gs`](pared-calendario.gs), copia todo y pégalo en tu script *Pared calendario* en
   <https://script.google.com> (borra lo que había). Guarda.
2. **Implementar › Gestionar implementaciones** › el lápiz › Versión: **Nueva versión** › **Implementar**.
   La URL no cambia.
3. Si Google pide permisos nuevos al probarlo, acéptalos (**Configuración avanzada › Ir a Pared calendario ›
   Permitir**). Para crear eventos usa el mismo permiso de calendario que ya tenía.

Sin el script nuevo, Compra y Pared funcionan igual (sin deshacer), y los recordatorios con hora avisan de que falta.

**Más datos en Vistazo (script de nuevo, 9 dic 2026):** el script manda ahora 8 días de eventos (para la agenda de
7 días al tocarla), y de cada evento el calendario y la descripción (sale al tocar el evento). Para tenerlo, vuelve a
pegar [`pared-calendario.gs`](pared-calendario.gs) y publica una **Nueva versión**, como arriba. Sin hacerlo,
todo funciona con los 3 días de antes y sin descripción.

## Colores

La pared pinta cada evento como la web de Google Calendar: el color que elijas para un evento en el móvil (Google lo guarda
como «etiqueta») y el del calendario en el juego de colores moderno. Para eso el script usa el servicio **Google Calendar
API** (en el editor: **Servicios +** › Google Calendar API › Añadir; ya está puesto desde el 10 dic 2026). Sin él, los
colores elegidos en el móvil pueden no llegar y los calendarios salen en el tono antiguo.

## Editar o eliminar un evento desde la pared (Vistazo)

Toca un evento (en la línea del día o en «Próximo»): en la tarjeta que se abre hay **⋯** arriba a la derecha.

- **Editar**: título, día y horas. La tarjeta sube arriba para que el teclado no la tape, y no se cierra sola mientras
  escribes. **Guardar** lo cambia en tu Google Calendar.
- **Eliminar**: pide confirmación y lo borra de tu Google Calendar.
- Si el evento se repite, solo cambia o se borra **ese día**; el resto de la serie se queda.
- Los festivos y cumpleaños no tienen ⋯ (Google no deja tocarlos). Si un evento es de un calendario compartido que no es
  tuyo, Google puede no dejarlo y la pared lo dice.

Necesita el script del 10 dic 2026 (manda el id de cada evento y entiende `?cambia` y `?borra`). Sin él, simplemente no
sale el ⋯. Se pone como siempre: pegar [`pared-calendario.gs`](pared-calendario.gs) y **Nueva versión**.

## Navidad (Vistazo, del 6 de diciembre al 6 de enero)

Sale sola cada año y se quita en **Ajustes › Navidad**:

- **Papá Noel en trineo** con tres renos cruza el cielo a las y cuarto y a las menos cuarto (en Nochebuena, cada
  10 minutos). Desde el 26 de diciembre pasan **los Reyes Magos en camello** siguiendo la estrella.
- **Cuenta atrás** junto a la fecha («12 días para Nochebuena», «Campanadas en 20 min», «3 días para Reyes»…).
  Tócala y pasa el trineo (o los Reyes) en ese momento. Si no cabe entera, se acorta («3 días»).
- **Nieve suave** por la noche, **lucecitas** en el barco, una **estrella** a las 21:00 en la línea del día de
  Nochebuena y las **campanadas** en la de Nochevieja.
- En Nochevieja la pantalla no se oscurece de 23:00 a 00:30, y a las 00:00 hay **fuegos artificiales** cinco minutos.

