# Pared en una tele Samsung

Hace falta un ordenador con Windows en la misma red que la tele y el archivo `Pared.wgt` (`node tizen/build.mjs`).

1. **Tele, modo desarrollador**: Inicio › Aplicaciones, marcar `12345` con el mando, Developer mode **On**, y en Host PC IP la
   dirección del ordenador (en Windows: `ipconfig`, «Dirección IPv4»). Apagar la tele del todo (mantener pulsado el botón de
   encendido hasta que se reinicie) y volver a encenderla.
2. **Ordenador**: instalar [Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung) (`winget install Apps2Samsung.Apps2Samsung`).
3. Abrirlo, elegir la tele, elegir un `.wgt` propio, `Pared.wgt`, e instalar. En una tele de 2020 vale el certificado de Tizen
   (Ajustes › Instalación), que no pide cuenta de Samsung; si la tele no lo aceptara, el de Samsung, que sí la pide.

La app queda en la barra de Inicio como «Pared». Su identificador es `ParedCasa1.Pared`: es lo que hay que poner donde antes se
abría el navegador (`org.tizen.browser`) para que se abra sola.

Solo hay que volver a instalarla si cambia algo de `tizen/app/`; lo demás se actualiza solo desde la web.
