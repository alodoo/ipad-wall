# Apuntar con Siri en Compra y en Pared

Dos atajos del iPhone que añaden cosas a las listas de Google Tasks que salen en la pared:

- **"Oye Siri, apunta en la compra"** → Siri pregunta *"¿Qué apunto?"* → "leche, pan y huevos" → 3 cosas en **Compra**.
- **"Oye Siri, pon en la pared"** → Siri pregunta → "llamar al fontanero el lunes" → una nota en **Pared**.

Siri no deja meter lo que dices dentro de la frase que lanza un atajo, por eso pregunta después.
Hace falta el script actualizado (ver [calendario.md](calendario.md#compra-pared-coche-y-spotify)) y su URL, la que acaba en `/exec`.

## Atajo "Apunta en la compra"

En la app **Atajos** del iPhone: **+** (arriba a la derecha) y añade estas acciones en orden:

1. **Solicitar entrada** · Tipo: *Texto* · Pregunta: `¿Qué apunto?`
2. **Codificar URL** · Entrada: *Entrada proporcionada* (para que los espacios y las tildes lleguen bien).
3. **URL** · escribe tu URL del script y, al final, `?apunta=compra&texto=` seguido de la variable
   *Texto codificado como URL* (la eliges tocando el campo y en "Seleccionar variable"):
   `https://script.google.com/macros/s/…/exec?apunta=compra&texto=` *[Texto codificado como URL]*
4. **Obtener contenido de URL** (sin cambiar nada: método GET).
5. Opcional: **Mostrar notificación** · `Apuntado en la compra`.

Toca el nombre arriba y llámalo **Apunta en la compra**. Ese nombre es la frase para Siri.

En Compra, las comas y la "y" separan cosas: "leche, pan y huevos" son tres. Cada una empieza en mayúscula.

## Atajo "Pon en la pared"

Igual, pero en el paso 3 usa `?apunta=pared&texto=` y llámalo **Pon en la pared**.
En Pared lo que digas queda como una sola nota, con sus "y" incluidas.

## Bueno saber

- Si Siri lo manda a Recordatorios en vez de al atajo (pasa con frases parecidas a "añade a la lista de la
  compra"), cambia el nombre del atajo por algo más tuyo, por ejemplo **Compra de la pared**.
- Desde el iPhone también puedes tocar el atajo o ponerlo en el botón de Acción, sin hablar.
- El atajo lleva dentro la URL del script, así que no lo compartas: quien la tenga puede leer y apuntar en
  tus listas.
- En la pared, tocar una cosa la tacha y desaparece; queda completada en Google Tasks.
- También puedes apuntar desde la app **Google Tasks** o desde Gmail/Calendar en el ordenador: son las
  mismas listas.
