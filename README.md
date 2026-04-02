<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1-tv4Kp-_AcbB2Ny_f_WeWpimN_gBivg_

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Configuración del chatbot AWI

Para activar el envío real de solicitudes/presupuestos a tu CRM o automatización, crea un archivo `.env.local` con:

```bash
VITE_LEAD_WEBHOOK_URL=https://tu-wordpress.com/wp-json/awi-chatbot/v1/lead
VITE_AWI_API_TOKEN=token-opcional-si-lo-configuras-en-wordpress
```

Si no defines `VITE_LEAD_WEBHOOK_URL`, AWI guardará los leads localmente en `localStorage` del navegador.

## Instalar en WordPress (totalmente funcional)

Este repositorio incluye el plugin: `wordpress/awi-chatbot/awi-chatbot.php`.

### Pasos

1. **Publica el chatbot React** (Vercel/Netlify/subdominio propio).
2. **Comprime** la carpeta `wordpress/awi-chatbot` en ZIP.
3. En WordPress: **Plugins > Añadir nuevo > Subir plugin**.
4. Activa **AWI Chatbot Bridge**.
5. Ve a **Ajustes > AWI Chatbot** y configura:
   - URL del chatbot (donde publicaste React)
   - Email receptor de leads
   - Token API opcional
6. Crea una página en WordPress y agrega el shortcode:
   ```
   [awi_chatbot]
   ```
7. En tu despliegue React configura `.env.local` con:
   - `VITE_LEAD_WEBHOOK_URL` apuntando al endpoint WP
   - `VITE_AWI_API_TOKEN` (si configuraste token)

Con eso, AWI queda embebido en WordPress, guarda leads en el panel (post type `awi_lead`) y además envía correo automático al email configurado.
