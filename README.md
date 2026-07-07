# Broker Booster - Portal Next.js (limpio)

Migración del HTML original a Next.js 14 sin duplicados.

## Estructura
- app/page.tsx → carga el portal original en iframe (mantiene 100% funcionalidad)
- public/portal-original.html → tu HTML completo
- Sin .next ni node_modules en el repo

## Deploy en Netlify
1. Sube TODA la carpeta a GitHub (sin duplicados)
2. Netlify detecta Next.js automáticamente
3. Build: npm run build
