# Pared

Pantalla de pared para un iPad que está siempre enchufado: reloj, tiempo (con aviso de lluvia), amanecer y puesta de sol, fase de la luna y fotos de fondo. Por la noche se queda en negro con un reloj tenue.

## Ponerlo en el iPad

1. Abre la web en Safari.
2. Compartir › **Añadir a pantalla de inicio**. Ábrela desde ese icono: se ve a pantalla completa.
3. Toca la pantalla y pulsa **Ajustes** para elegir tu ciudad, añadir fotos y el horario del modo noche.
4. Ajustes del iPad › Pantalla y brillo › Bloqueo automático › **Nunca**.
5. Opcional: Accesibilidad › **Acceso guiado** para que se quede fija en la app.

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
