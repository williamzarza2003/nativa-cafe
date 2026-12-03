# Nativa Café · Landing page

[English below](#english)

Es la página de una cafetería **inventada** del centro de Ciudad del Este. La hice para mi portafolio. El formulario de reservas manda un aviso de prueba a Telegram con una función de Vercel, así que no hace falta tener una PC prendida.

**Demo:** https://nativa-cafe.vercel.app

![Portada con el ñandutí sobre tierra colorada y la carta con los platos destacados](docs/capturas/portada-escritorio.webp)

| Celular | Reserva confirmada | Si el envío falla |
| --- | --- | --- |
| ![Portada en el celular](docs/capturas/portada-celular.webp) | ![Confirmación con un ñandutí tejiéndose](docs/capturas/reserva-confirmada-celular.webp) | ![Aviso de error de la versión anterior](docs/capturas/reserva-error-celular.webp) |

## Identidad

- **El ñandutí:** lo dibujé en SVG y se teje al cargar la página, sobre el color de la tierra colorada de Alto Paraná. Es lo único que se mueve en la portada. Vuelve a aparecer, más chico, cuando mandás una reserva.
- **Fotos:** todas tienen el mismo tratamiento de color (menos saturación y un tono de tierra colorada). Están en WebP, en dos tamaños.
- **Letras:** Gloock para los títulos y Hanken Grotesk para el texto.
- **La carta:** arriba van tres destacados con foto (chipa en rosca, mbeju y flat white). Abajo está el resto, como en una pizarra, con precios en guaraníes: café, cocido, salados y dulces de acá (sopa paraguaya, chipa guasu, kosereva con queso, pastafrola y otros).
- **No vendemos tereré:** acá el tereré se toma en casa o en la ronda, no se compra en un café. Por eso la página dice lo que diría un local de acá: "¿Trajiste tu termo? Te lo cargamos con hielo".

## Qué tiene

- **Del grano a la taza:** tres pasos (origen, tostado los martes y la taza) y una sola foto grande que cambia según el paso que elegís, con el mouse, el teclado o el dedo. Así no hay otra fila de tres fotos justo después de la carta. Va numerado porque es un orden real.

  ![Del grano a la taza: una foto grande y los tres pasos al costado](docs/capturas/proceso-escritorio.webp)
- **Reservas:** horarios cada 30 minutos, de 07:00 a 19:30, como botones separados en mañana, mediodía y tarde. Las personas se eligen con − y +. Si falta un dato, el mensaje dice qué corregir y el foco va a ese campo. Si el envío falla, te pide probar de nuevo.
- **Dónde queda:** horarios en una tabla y un mapa de OpenStreetMap del microcentro.
- Se ve bien en el celular, el foco del teclado se ve, respeta `prefers-reduced-motion` y tiene imagen propia para compartir en redes.

## Reservas: arquitectura

```mermaid
flowchart LR
  A[Formulario en el sitio] -->|POST /api/reservas| B[Función serverless de Vercel<br/>api/reservas.ts]
  B -->|valida con las mismas reglas que el frontend| B
  B -->|Bot API| C[Chat de Telegram del local]
  B -.->|opcional, timeout 2,5 s| D[n8n<br/>automatizaciones extra]
```

1. El formulario valida en el navegador y hace `POST /api/reservas`.
2. La función (`api/reservas.ts`, lógica en `api/_reservas.ts`) **vuelve a validar en el servidor** con la misma función `validateReservation`, tomando el "hoy" de Paraguay (el servidor corre en UTC). Nunca confía en los tipos que manda el navegador, y un campo trampa invisible descarta a los bots.
3. Avisa al local por **Telegram** con la Bot API.
4. En paralelo intenta reenviar la reserva a **n8n** (opcional) con un timeout corto. Si n8n no responde, la reserva queda confirmada igual por Telegram. El flujo de n8n está en **[reservas-n8n](https://github.com/williamzarza2003/reservas-n8n)**.
5. Si no llegó por ningún canal, responde `502` y el sitio muestra cómo volver a intentar.

| Respuesta | Cuándo | Qué ve la persona |
| --- | --- | --- |
| `200` | Llegó por Telegram, por n8n o por los dos | Confirmación con el ñandutí |
| `422` | Algún dato no pasa la validación del servidor | Se marca el campo y el foco va ahí |
| `502` / `503` | No llegó a ningún canal o falta configurar | Aviso para volver a intentar |

**Variables de entorno** (Vercel › Settings › Environment Variables; nunca en el repositorio):

| Variable | Obligatoria | Qué es |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Sí | Token del bot que crea [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | Sí | Chat o grupo del local que recibe los avisos |
| `N8N_WEBHOOK_URL` | No | Webhook de n8n para automatizaciones extra |

## Stack

React 19 · TypeScript · Vite · CSS puro · Vercel Functions · Telegram Bot API · n8n (opcional) · Vitest

## Correr en local

```bash
npm install
npm run dev      # sitio (las reservas necesitan `vercel dev` para la función)
npm test         # pruebas de la función de reservas
```

## Estructura

```
src/
  components/   Header, Hero, Nanduti, Menu, Proceso, About, Reservation, Visitanos, Footer, Foto
  data/menu.ts  datos de la carta y formato en guaraníes
  lib/validateReservation.ts  validación del formulario (función pura, testeable)
api/            función serverless de reservas (handler + lógica)
tests/          pruebas con Vitest
public/img/     fotos en WebP (640 y 1200 px)
docs/capturas/  capturas para este README
```

## Créditos de fotos

**Fotos de la merienda (Wikimedia Commons).** En los bancos de fotos (Unsplash, Pexels) no hay fotos libres de la chipa de todos los días, del mbeju ni del cocido quemado: casi todo lo que aparece como "chipa" es pan de queso brasileño. Por eso estas tres salen de Wikimedia Commons, que sí tiene fotos reales de estos platos. Se recortaron y se les aplicó el tratamiento de color de la página con `npm run fotos` ([scripts/tratar-fotos.mjs](scripts/tratar-fotos.mjs)); las originales se bajan a `fuentes-fotos/`, que no se versiona.

| Foto | Autor | Licencia | Original |
| --- | --- | --- | --- |
| Chipa en rosca y mbeju (recortes de *Chipa, cocido quemado y mbeju*) | Writin | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Chipa,_cocido_quemado_y_mbeju.jpg) |
| Brasa sobre yerba y azúcar (*Cocido quemado de Paraguay*) | Overkill53 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · la versión recortada y con color tratado (`public/img/cocido-*.webp`) se comparte con la misma licencia | [Commons](https://commons.wikimedia.org/wiki/File:Cocido_quemado_de_Paraguay.jpg) |

**El resto de las fotos son de [Unsplash](https://unsplash.com)** y se usan bajo la [licencia de Unsplash](https://unsplash.com/license). Se recortaron y se les aplicó el mismo tratamiento de color.

| Foto | Autor |
| --- | --- |
| Frutos de café en la planta | [Eduardo Gorghetto](https://unsplash.com/@egorghetto) |
| Granos en la tostadora | [Ichsan Chairul](https://unsplash.com/@__humanbean) |
| Café servido en la mesa | [Harris Vo](https://unsplash.com/@hoanvokim) |
| Imagen ilustrativa del local / Illustrative shop image | OpenAI ImageGen, generada para esta demo / generated for this demo |

Mapa: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).

Hecho por [William Zarza](https://github.com/williamzarza2003).

---

## English

**Nativa Café** is the page of a **made-up** café in downtown Ciudad del Este, Paraguay. I made it for my portfolio. The booking form sends a test alert to Telegram with a Vercel function, so no computer needs to be on.

- **Live demo:** https://nativa-cafe.vercel.app
- **Menu:** it has food from here: *chipa* (cheese bread in a ring), *mbeju* and *cocido quemado* (yerba mate burned with sugar and an ember, then boiled with milk). The café does not sell tereré, because people drink it at home or with friends. It gives free ice for your thermos. The free photo sites only had Brazilian *pão de queijo* called chipa, so the food photos are from Wikimedia Commons (credits above).
- **Look:** a ñandutí (Paraguayan lace) made in SVG. It weaves itself when the page loads, on a red soil color. It is the only animation on the first screen, and it comes back small when you send a booking. Fonts: Gloock and Hanken Grotesk.
- **From bean to cup:** one big photo that changes with the step you choose.
- **Bookings:** time slots every 30 minutes, a − / + button for people, and error messages that say what to fix. If sending fails, it asks you to try again.
- **How bookings work:** the form sends `POST /api/reservas`. The function checks the data again with the same `validateReservation` as the browser. It uses the date in Paraguay, because the server runs in UTC. A hidden field stops bots. Then it sends the alert to Telegram and, at the same time, to n8n with a short time limit. If n8n does not answer, Telegram is enough. If nothing works, it returns `502` and the page asks you to try again.
- **Environment variables (Vercel):** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, and `N8N_WEBHOOK_URL` (optional).
- **Stack:** React 19, TypeScript, Vite, plain CSS, Vercel Functions, Telegram Bot API, n8n, Vitest.

To run it: `npm install` and `npm run dev`. Tests: `npm test`. Photos from Unsplash and Wikimedia Commons (credits above). Map © OpenStreetMap contributors.
