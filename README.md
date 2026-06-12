# MarketPro Ecommerce Demo

Aplicacion web demo para presentar una tienda online profesional. Usa React + Vite, Tailwind CSS y queda preparada para conectar Supabase, Mercado Pago Checkout Pro, WhatsApp y deploy en Netlify/Vercel.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Crear `.env` desde `.env.example` y completar credenciales si se va a conectar Supabase o Mercado Pago.

## Supabase

1. Crear un proyecto gratuito en Supabase.
2. Ejecutar el SQL de `supabase/schema.sql` en SQL Editor.
3. Crear un bucket publico o firmado llamado `product-images` para imagenes.
4. Copiar `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en `.env`.
5. Activar Email Auth en Authentication.

La app funciona en modo demo sin credenciales reales. Cuando las variables existen, `src/lib/supabase.js` deja disponible el cliente para reemplazar o ampliar los servicios demo.

## Mercado Pago

El flujo esta preparado en `src/services/paymentService.js`.

- Sin credenciales: simula pago pendiente, pagado o rechazado.
- Con backend propio: configurar `VITE_MERCADO_PAGO_BACKEND_URL` para crear preferencias de Checkout Pro de forma segura.
- Nunca exponer access tokens privados en el frontend.

## Deploy

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- Variables: las mismas de `.env.example`

### Vercel
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Estructura

- `src/components`: componentes reutilizables.
- `src/context`: estado global de carrito, usuario y tema.
- `src/data`: productos, categorias, delivery y pedidos demo.
- `src/services`: integraciones preparadas.
- `src/pages`: vistas principales de ecommerce, cuenta, checkout y admin.
- `supabase/schema.sql`: tablas, policies e inserts demo.
