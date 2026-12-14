# Landing The Laundry Shop (Vue 3 + Bootstrap 5)

## Probar en tu computadora (Node 22.12 o superior)
    npm install
    npm run build
    npm start          # http://localhost:3000

Para desarrollar: `npm run dev:api` en una terminal y `npm run dev` en otra.
Pruebas de seguridad del formulario: `npm test`.

## Antes de publicar
1. Copia `.env.example` como `.env`.
2. `CONTACT_WEBHOOK_URL`: dirección https que recibirá los contactos en JSON
   (CRM, Zapier, Make, tu propia API). Sin ella el formulario muestra un error.
3. `VITE_PRIVACY_URL`: enlace a tu aviso de privacidad. Después ejecuta `npm run build`.
4. Publica con HTTPS. Si hay un proxy delante (Nginx, Cloudflare), usa `TRUST_PROXY=1`.

## Seguridad incluida
- Validación en el servidor (la del navegador es solo ayuda visual).
- Máximo 5 envíos por IP cada 15 minutos y cuerpo máximo de 5 KB.
- Campo trampa contra bots; solo se aceptan peticiones JSON.
- Cabeceras con helmet (CSP, HSTS, anti-iframe, nosniff).
- Sin CDNs ni scripts de terceros; fuentes y Bootstrap van incluidos.
- Sin `v-html`; no se guardan ni se registran datos personales en el servidor.

## A tener en cuenta
- El límite de envíos vive en memoria: con varios servidores usa un almacén compartido.
- El campo trampa no detiene bots avanzados; si llega spam, agrega un CAPTCHA.
- Si usas hosting solo estático, el servidor no se ejecuta: el formulario y las
  cabeceras deben configurarse en otro servicio.
- Si destinos como una hoja de cálculo reciben los datos, escribe los valores como texto.
