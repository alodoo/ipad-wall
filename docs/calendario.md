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

- Cualquiera que tenga esa URL puede ver los títulos y horas de tus eventos de esos 3 días. No la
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
