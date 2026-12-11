# Cómo publicar JD Carnes en jdcarnes.com

Guía práctica, en orden. Tiempo total estimado: 1–2 horas, más 24–48 h de propagación DNS.

---

## 0. Antes de empezar

- El sitio es una web estática generada con Vite. El comando de build es `npm run build`
  y la carpeta que se publica es `dist/`.
- Todo lo que está en `public/` (imágenes, `robots.txt`, `sitemap.xml`) se copia sola a `dist/`.
- Revisa primero si `jdcarnes.com` está disponible y a nombre de quién está:
  https://lookup.icann.org o cualquier buscador de dominios.

## 1. Comprar / confirmar el dominio

1. Compra el dominio en un registrador: **Cloudflare Registrar**, **Namecheap** o **GoDaddy**.
   Coste típico: 200–450 MXN al año. Evita el hosting "gratis con dominio" de baja calidad.
2. Compra también la variante `.com.mx` si está libre (refuerza la marca en México).
3. Ten a mano el acceso al panel DNS del dominio: allí se conecta con el hosting.

## 2. Publicar el sitio (hosting)

Recomendado: **Vercel** o **Netlify** (plan gratuito suficiente y HTTPS automático).

### Opción A · Vercel

**Paso 1 · Cuenta y repositorio en GitHub**
1. Crea la cuenta en vercel.com con **Continue with GitHub** (así queda conectada de una vez).
2. Asegúrate de haber subido el proyecto a GitHub (ver README → "Crear el repositorio en tu GitHub").
   Debe existir el repositorio `TU_USUARIO/jd-carnes` con el archivo `package.json` en la raíz.

**Paso 2 · Importar el repositorio en Vercel (detallado)**
1. En el panel de Vercel pulsa **Add New… → Project** (o el botón *Import Project*).
2. En *Git Repository*, si es la primera vez, pulsa **Adjust GitHub App Permissions**:
   se abre GitHub y autorizas a Vercel a leer tus repositorios. Puedes darle acceso
   **solo al repositorio `jd-carnes`** (opción *Only select repositories*). Guarda y vuelve a Vercel.
3. Localiza `jd-carnes` en la lista y pulsa **Import**.
4. En la pantalla *Configure Project* revisa estos campos:
   - **Project Name:** `jd-carnes` (de aquí saldrá `jd-carnes.vercel.app`).
   - **Framework Preset:** debe decir **Vite**. Si no, selecciónalo en el desplegable.
   - **Root Directory:** déjalo **vacío** (`./`). Solo se rellenaría si el proyecto estuviera dentro
     de una subcarpeta del repositorio.
   - **Build and Output Settings:** deja `Override` **desactivado** si detecta Vite.
     Si no lo detecta, actívalo y escribe:
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`
   - **Environment Variables:** no hace falta ninguna. No añadas claves ni tokens.
     (`package.json` fija Node 20 y existe `.nvmrc`; Vercel lo respeta automáticamente.)
5. Pulsa **Deploy** una sola vez. La pantalla muestra el log en vivo.

**Qué deberías ver en el log (≈1 minuto):**
```
Cloning github.com/TU_USUARIO/jd-carnes (Branch: main)
Running "npm install"
Running "npm run build"
vite v7.x building for production...
✓ built in 1.4s
Build Completed
```
Al terminar pulsa **Visit** para abrir `https://jd-carnes.vercel.app`.

**Si algo falla, revisa esto:**
- *No aparece el repositorio:* vuelve al paso 2.2 y concede permisos a Vercel en GitHub.
- *"No package.json found":* el **Root Directory** está mal. Debe ser la raíz del repositorio,
  donde está `package.json` (no `src/` ni `dist/`).
- *"Build failed · Cannot find module":* instala y compila en local (`npm install && npm run build`)
  para confirmar que el commit está completo; luego vuelve a desplegar desde *Deployments → Redeploy*.
- *Página en blanco o 404:* comprueba que **Output Directory** sea exactamente `dist`
  y que el último deploy esté marcado como *Ready*.
- *El video no carga:* es normal si el navegador bloquea contenido mixto; usa siempre
  el dominio con `https://` que te entrega Vercel.

**Paso 3 · Dominio jdcarnes.com**
1. *Project → Settings → Domains → Add*, escribe `jdcarnes.com` y pulsa **Add**.
2. Repite con `www.jdcarnes.com` y elige la redirección a la versión principal (sin `www`).
3. Vercel te mostrará los registros DNS. En tu registrador:
   - **Recomendado:** nameservers `ns1.vercel-dns.com` y `ns2.vercel-dns.com`.
   - **Manual:** `A` para `@` → `76.76.21.21` y `CNAME` para `www` → `cname.vercel-dns.com`.
4. Espera 2–24 h. Cuando *Domains* muestre **Valid Configuration** y el candado en el navegador,
   el sitio ya está publicado en tu dominio.

**Actualizaciones futuras:** cualquier `git push` a `main` genera un deploy automático.
Puedes revertir a una versión anterior desde *Deployments* sin tocar código.

### Opción B · Netlify
1. Arrastra la carpeta `dist` en app.netlify.com/drop para una prueba rápida,
   o conecta el repositorio con build `npm run build` y carpeta `dist`.
2. En *Domain settings* agrega tu dominio y sigue los registros DNS indicados.

## 3. Conectar el dominio (DNS)

En el panel DNS de tu registrador, elige UNA de estas dos formas:

**A) Cambiar los nameservers** (más simple y recomendado en Vercel/Netlify):
- Copia los nameservers que te da el hosting (ej. `ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
- Pégalos en el registrador. Propagación: 2–24 h.

**B) Registros DNS manuales** (si quieres mantener el correo en otro proveedor):
- `A` · `@` → IP que te indique el hosting (Vercel: `76.76.21.21`).
- `CNAME` · `www` → `cname.vercel-dns.com` (o el que te den).
- No borres los registros `MX` de tu correo.

Comprueba con `https://dnschecker.org`. Cuando `jdcarnes.com` abra con candado (HTTPS),
el dominio ya está listo. El certificado SSL se emite solo.

## 4. Configurar el correo (opcional pero recomendado)

Contrata un buzón profesional con tu dominio (Google Workspace, Zoho Mail ~$1 USD/mes, o el
correo del hosting). Ejemplo: `pedidos@jdcarnes.com`, `mayoreo@jdcarnes.com`.
Actualiza el email del sitio si cambias el actual (`pedidos@jdcarnes.mx`).

## 5. Hacer que aparezca en Google (Search Console)

1. Entra a **search.google.com/search-console** con una cuenta de Google de la empresa.
2. *Agregar propiedad* → tipo **Dominio** → `jdcarnes.com`.
3. Verifica con el registro **TXT** que te da Google en el DNS (o con la etiqueta HTML
   `google-site-verification` que puedes pegar en `index.html`, ya está preparada y comentada).
4. En *Sitemaps*, envía: `https://jdcarnes.com/sitemap.xml`.
5. En *Inspección de URL*, pega `https://jdcarnes.com/` y pulsa **Solicitar indexación**.
6. Repite la solicitud cada vez que cambies contenido importante.

**Tiempos reales:** aparecer en Google suele tardar de 2 días a 2 semanas.
Escribir `jdcarnes.com` en el navegador funciona en cuanto propaga el DNS (24–48 h),
sin depender de Google.

## 6. Google Business Profile (lo más importante para una carnicería)

Para aparecer en Google Maps y en búsquedas como "cortes finos cerca de mí":

1. Crea/verifica la ficha en **business.google.com** para cada sucursal:
   - Tizimín (matriz y planta) · Mérida · Playa del Carmen · Tulum.
2. Categoría principal: **Carnicería** (secundaria: *Proveedor de carnes*).
3. Datos consistentes con la web: teléfono, dirección, horario y enlace `https://jdcarnes.com`.
4. Sube fotos reales (fachada, vitrina, cortes, equipo) y publica novedades cada semana.
5. Pide reseñas a clientes y respóndelas. Las reseñas son el factor #1 del ranking local.
6. Verifica la ficha por correo/teléfono (puede tardar unos días).

## 7. Opcional: medir visitas

- Instala Google Analytics 4 (etiqueta en `index.html`) o Vercel Analytics.
- Con Search Console verás con qué búsquedas te encuentran.

## 8. Mantenimiento y posicionamiento

- Actualiza precios, cortes y fotos cada temporada; publica el "corte de la semana".
- Crea contenido local: "cortes finos en Mérida", "dónde comprar ribeye en Playa del Carmen".
- Consigue enlaces: cámaras de comercio, restaurantes aliados, prensa local, redes sociales.
- Mantén los datos **idénticos** en web, Google Maps y redes (nombre, dirección, teléfono).
- Revisa Search Console cada mes: errores, páginas indexadas y consultas.

## Checklist final

- [ ] Dominio comprado y DNS apuntando al hosting
- [ ] `https://jdcarnes.com` abre con HTTPS
- [ ] `https://jdcarnes.com/robots.txt` y `/sitemap.xml` responden
- [ ] Search Console verificado y sitemap enviado
- [ ] Fichas de Google Business de las 4 sucursales verificadas
- [ ] Email del sitio actualizado (o buzón con el dominio nuevo)
- [ ] Analítica instalada

> Nota: nadie puede garantizar el primer puesto en Google. Con ficha local, reseñas,
> contenido constante y enlaces, JD Carnes puede competir muy bien por búsquedas
> locales como "cortes finos Tizimín" o "carnicería premium Mérida".
