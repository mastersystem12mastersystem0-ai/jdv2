# JD Carnes · Sitio web oficial

Sitio de **JD Carnes**, planta procesadora de cortes finos **TIF 587** (km 5 Carretera
Tizimín–Kikil, Yucatán) con sucursales en Mérida, Playa del Carmen y Tulum.

Hecho con **React + TypeScript + Vite + Tailwind CSS**, con una envoltura de **Electron** para
distribuirlo como aplicación de escritorio (Windows, macOS y Linux). La web se compila en `dist/`
y la app de escritorio se empaqueta en instaladores nativos.

---

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # revisa el build en http://localhost:4173
```

Requiere Node 20 o superior (hay `.nvmrc`).

## Estructura

```
index.html              Metadatos SEO, Open Graph y datos estructurados (4 sucursales)
public/
  images/               Fotografías y logo SVG
  robots.txt            Instrucciones para buscadores
  sitemap.xml           Mapa del sitio
src/
  data.ts               ⚠️ TODO EL CONTENIDO EDITABLE: cortes, precios, sucursales, teléfonos
  App.tsx               Estado del pedido y composición de la página
  components/           Hero, atlas de cortes, catálogo, planta TIF, sucursales, WhatsApp…
vercel.json             Configuración de despliegue
PUBLICACION.md          Guía completa de dominio, DNS y Google
```

### Cambiar precios, cortes o datos de sucursal

Edita **`src/data.ts`**. Los precios están en pesos por kilo (`priceKg`) y los teléfonos,
direcciones y horarios en el arreglo `BRANCHES`. El teléfono de WhatsApp está en `WA_NUMBER`.

> **Importante:** `public/sitemap.xml` y los datos estructurados de `index.html` usan el dominio
> `jdcarnes.com`. Si publicas primero con otro dominio, actualízalos.

---

## Publicar en Vercel desde GitHub

### 1. Crear el repositorio en tu GitHub

**Opción terminal** (recomendada):

```bash
# dentro de esta carpeta
git remote add origin https://github.com/TU_USUARIO/jd-carnes.git
git branch -M main
git push -u origin main
```

Crea antes el repositorio vacío en https://github.com/new (sin README ni .gitignore).
Git te pedirá usuario y un **token personal** como contraseña (Settings → Developer settings →
Personal access tokens). Este proyecto ya tiene un commit inicial y `.gitignore` configurado.

**Opción web:** en GitHub → *New repository* → arrastra o sube los archivos del proyecto
(sin `node_modules` ni `dist`).

### 2. Importar en Vercel

1. Entra a https://vercel.com y crea una cuenta con **Continue with GitHub**.
2. **Add New → Project → Import** el repositorio `jd-carnes`.
3. Vercel detecta la configuración de `vercel.json`:
   - Framework: **Vite**
   - Build: `npm run build`
   - Output: `dist`
4. **Deploy**. En ~1 minuto tendrás una URL como `jd-carnes.vercel.app`.
5. Cada `git push` a `main` publica una versión nueva automáticamente.

**Opción sin GitHub:** `npm i -g vercel`, ejecuta `vercel` en esta carpeta y sigue el asistente.

### 3. Dominio jdcarnes.com

En Vercel: *Project → Settings → Domains → Add* → `jdcarnes.com` y `www.jdcarnes.com`.
Después, en tu registrador:

- **Recomendado:** cambia los nameservers a `ns1.vercel-dns.com` y `ns2.vercel-dns.com`.
- **Manual:** registro `A` para `@` → `76.76.21.21` y `CNAME` para `www` → `cname.vercel-dns.com`.
- Espera de 2 a 24 h. El certificado HTTPS se emite solos.

### 4. Google

Sigue los pasos de **[PUBLICACION.md](./PUBLICACION.md)**: Search Console, envío del sitemap y
fichas de Google Business Profile para las cuatro sucursales.

---

## Pruebas

El sitio fue verificado con 30 comprobaciones automatizadas (compra completa, filtros,
atlas de cortes, maduración, reserva de sucursal, menú móvil y desbordes).
El script de referencia está en `scripts/qa.mjs`; para ejecutarlo necesitas Playwright:

```bash
npm i -D playwright && npx playwright install chromium
npm run build && npm run preview
node scripts/qa.mjs
```

No forma parte del despliegue ni del bundle final.

## Secciones del sitio

1. **Hero** — portada cinematográfica con sello TIF 587.
2. **Legado (1952)** — historia, línea de tiempo, imagen de archivo y valores.
3. **Atlas del corte** — diagrama bovino interactivo con 44 cortes en 8 zonas.
4. **Catálogo** — 15 cortes de referencia con cotización por WhatsApp y teléfono.
5. **Planta TIF 587** — video, proceso de 6 pasos y laboratorio de maduración.
6. **Voces** — testimonios de clientes (pendientes de validación) y preguntas frecuentes.
7. **Sucursales** — Tizimín, Mérida, Playa del Carmen y Tulum, con WhatsApp por sucursal.

El sitio no procesa pagos: todas las ventas se cierran por cotización (WhatsApp o teléfono).

## Datos pendientes de validar

El contenido marcado como provisional debe confirmarse antes de comunicar la web:
teléfonos y direcciones de sucursal, precios del catálogo, testimonios, año de fundación
y correo. Ver `CONTENIDO-REAL.md`. Reemplazar `public/images/heritage.jpg` por una foto
auténtica de familia o sucursal antigua cuando esté disponible.
