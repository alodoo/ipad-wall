# Proyectos

Un panel de proyectos en `/proyectos/`: una casa con un cuarto por proyecto, encendido cuando el siguiente paso depende de ti.
Es una app aparte (se instala con su propio icono) que comparte dirección con Pared, así que la pared la abre en la misma pantalla.

**Aquí no hay ningún dato, y no debe haberlo: el repositorio es público.** Ni nombres de proyectos, ni tareas, ni los nombres de las fases.
Todo está en la base de datos y solo lo ve quien entra con su cuenta de Google.

| Archivo | Qué es |
| --- | --- |
| `nube.js` | Entrar con Google (OAuth con PKCE, sin librerías) y los datos: una copia en el aparato que se pone al día cada 20 segundos y al volver a la app |
| `app.js` | Todo lo que se ve. Arriba del todo, cómo son los datos |
| `imagenes.js`, `img/` | Los dibujos en 3D y dónde queda cada cuarto |
| `personas.js` | Iconos y caras |
| `sw.js` | La copia para abrir sin conexión. Si cambia `img/`, sube `DIBUJOS` |

- **Datos:** tabla `public.panel` (`user_id`, `path`, `data`), una fila por documento, con seguridad por filas. Se escribe con `panel_put(path, data, mezclar)`. `workout_today()` da el entreno de hoy.
- **Desde la pared:** `proyectos/?desde=pared#<proyecto>` abre ese cuarto, enseña el botón para volver y vuelve sola a los 3 minutos sin tocarla (si hay red).
- **Direcciones permitidas:** la base de datos tiene que tener la dirección de `/proyectos/` en la lista a la que Google puede devolver.
- **Pruebas:** `node tests/proyectos_ui.cjs [carpeta para las capturas]`, con una base de datos inventada. El icono sale de `tools/proyectos-icon.cjs`.
