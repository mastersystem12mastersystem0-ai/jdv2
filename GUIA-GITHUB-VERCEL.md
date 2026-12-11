# Guía completa: de tu computadora a GitHub y Vercel

Aplica a **cualquier proyecto**: una web estática, React, Vite, Next.js, Astro, etc.
Está pensada para Windows (CMD), con notas para PowerShell y Mac.

---

## Índice

1. [Instalación y configuración inicial (una sola vez)](#1-instalación-y-configuración-inicial-una-sola-vez)
2. [Organización de carpetas para varios proyectos](#2-organización-de-carpetas-para-varios-proyectos)
3. [Los 4 comandos que usarás Siempre](#3-los-4-comandos-que-usarás-siempre)
4. [Caso A · Proyecto nuevo, nunca subido](#4-caso-a--proyecto-nuevo-nunca-subido)
5. [Caso B · Actualizar un proyecto que ya está en GitHub](#5-caso-b--actualizar-un-proyecto-que-ya-está-en-github)
6. [Caso C · El repositorio remoto ya tiene archivos](#6-caso-c--el-repositorio-remoto-ya-tiene-archivos)
7. [Publicar en Vercel](#7-publicar-en-vercel)
8. [Varios proyectos a la vez](#8-varios-proyectos-a-la-vez)
9. [Reglas de oro y seguridad](#9-reglas-de-oro-y-seguridad)
10. [Errores comunes](#10-errores-comunes)
11. [Chuleta final](#11-chuleta-final)

---

## 1. Instalación y configuración inicial (una sola vez)

### 1.1 Instalar Git

**Windows (PowerShell):**
```powershell
winget install --id Git.Git -e --source winget
```
O descarga el instalador: https://git-scm.com/download/win (deja todas las opciones por defecto).

**Mac:**
```bash
xcode-select --install
```

Cierra y vuelve a abrir la terminal. Comprueba:
```bash
git --version
```

### 1.2 Configurar tu identidad

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

> Este correo es el que aparecerá en cada commit. Usa el mismo de GitHub.
> Si no quieres exponerlo, usa `TU_USUARIO@users.noreply.github.com`.

Comprobar:
```bash
git config --global --list
```

### 1.3 Instalar Node (necesario para React, Vite, Next…)

Descarga la versión **LTS** de https://nodejs.org y comprueba:
```bash
node -v
npm -v
```
No es necesario para HTML/CSS puro.

### 1.4 Crear el token de GitHub

Solo se hace una vez por equipo. En GitHub:

1. Foto de perfil → **Settings**
2. *Developer settings* (menú izquierdo, abajo)
3. *Personal access tokens* → **Tokens (classic)** → **Generate new token (classic)**
4. Nota: `push desde mi PC` · Caducidad: 90 días · Marca la casilla **repo**
5. **Generate token** y copia el código `ghp_...` (solo aparece una vez)

Cuando Git pida *Password*, pega el token. Guárdalo en un gestor de contraseñas.

### 1.5 Cuenta de Vercel

Crea la cuenta en https://vercel.com con **Continue with GitHub**. Así Vercel queda
conectado y verá tus repositorios.

---

## 2. Organización de carpetas para varios proyectos

Una carpeta, un repositorio. Nunca dentro de otra carpeta que ya sea repositorio.

```
C:\Users\TU_USUARIO\Proyectos\
├── jd-carnes\             ← git repo #1
│   ├── .git\              (oculto)
│   ├── src\
│   ├── public\
│   └── package.json
├── restaurante-web\       ← git repo #2
│   ├── .git\
│   └── index.html
└── portafolio\            ← git repo #3
```

Cada proyecto decide a qué repositorio de GitHub se conecta con `git remote`.

> **Error típico:** copiar un proyecto dentro de otro y subir ambos repositorios con los mismos
> commits. Crea siempre una carpeta nueva independiente por proyecto.
> Comprueba en qué repositorio estás con `git remote -v`.

---

## 3. Los 4 comandos que usarás SIEMPRE

```bash
git status                 # ¿qué cambió?
git add -A                 # prepara TODOS los cambios
git commit -m "mensaje"    # guarda el cambio en el historial local
git push                   # súbelo a GitHub
```

Piensa en ello como **guardar un documento con historial**:
`add` selecciona, `commit` guarda localmente, `push` envía a la nube.

Convención de mensajes (no es obligatoria, pero ayuda):
- `Agrega sección de contacto`
- `Corrige teléfonos de sucursales`
- `Actualiza fotos de portada`

---

## 4. Caso A · Proyecto nuevo, nunca subido

### 4.1 Crear el repositorio en GitHub

1. https://github.com/new
2. Nombre: `nombre-del-proyecto` (sin espacios; usa guiones)
3. **Private** o **Public**
4. **NO marques** “Add a README”, “Add .gitignore” ni licencia (el proyecto ya los trae;
   si los creas, tendrás que fusionar historiales)
5. **Create repository** y deja abierta la página.

### 4.2 Preparar el proyecto en tu PC

Abre la terminal dentro de la carpeta del proyecto (debe ver `package.json` o `index.html`):

```bash
cd /d "C:\Users\TU_USUARIO\Proyectos\nombre-del-proyecto"
dir
```

Crea el `.gitignore` si no existe (guárdalo como texto, nombre exacto `.gitignore`):

```
node_modules/
dist/
.env
.env.local
.DS_Store
.vercel/
```

### 4.3 Inicializar y subir

```bash
git init -b main
git add -A
git commit -m "Versión inicial"
git remote add origin https://github.com/TU_USUARIO/nombre-del-proyecto.git
git push -u origin main
```

### 4.4 Comprobar

Refresca la página de GitHub: deben aparecer tus archivos. Si no ves `node_modules`, es correcto.

---

## 5. Caso B · Actualizar un proyecto que ya está en GitHub

El flujo normal, cada vez que hagas cambios:

```bash
cd /d "C:\Users\TU_USUARIO\Proyectos\nombre-del-proyecto"
git status
git add -A
git commit -m "Describe el cambio"
git push
```

Al principio, comprueba que estás en el proyecto correcto:

```bash
git remote -v
```

Debe mostrar tu repositorio. Si muestra otro, estás en la carpeta equivocada.

### Si trabajas desde dos computadoras

Antes de empezar, descarga los cambios del remoto:

```bash
git pull
```

Si hay conflictos, Git te marca los archivos. Edítalos, guarda y repite `git add -A`,
`git commit`, `git push`.

---

## 6. Caso C · El repositorio remoto ya tiene archivos

Ocurre cuando creaste el repo con README, o cuando subes una carpeta nueva que no comparte
historial con la versión anterior.

### 6.1 Primera opción: fusionar

```bash
git remote add origin https://github.com/TU_USUARIO/nombre-del-proyecto.git
git pull origin main --allow-unrelated-histories
git add -A
git commit -m "Fusiona versión local"
git push -u origin main
```

### 6.2 Si quieres reemplazar todo por tu versión local

```bash
git init -b main
git add -A
git commit -m "Nueva versión del sitio"
git remote add origin https://github.com/TU_USUARIO/nombre-del-proyecto.git
git push -u origin main --force
```

> ⚠️ `--force` borra el historial remoto y deja solo lo que estés subiendo.
> Úsalo únicamente cuando estés seguro de que tu versión local es la que quieres conservar.
> No lo uses en repositorios compartidos con otros colaboradores.

---

## 7. Publicar en Vercel

### 7.1 Importar el proyecto

1. https://vercel.com → **Add New… → Project**
2. Si es la primera vez: **Adjust GitHub App Permissions** y autoriza solo el repo que quieras
3. Elige el repositorio → **Import**
4. Configura:

| Framework | Build Command | Output Directory |
|---|---|---|
| **Vite / React / Vue** | `npm run build` | `dist` |
| **Next.js** | (automático) | (automático) |
| **Astro** | `npm run build` | `dist` |
| **HTML/CSS puro** | *(vacío)* | *(vacío o `.`)* |

- **Root Directory:** vacío si `package.json` (o `index.html`) está en la raíz.
- **Environment Variables:** solo si el proyecto las necesita (APIs, claves). Nunca las subas a GitHub.
- Si el proyecto no tiene `package.json`, Vercel lo trata como sitio estático y sirve los archivos tal cual.

5. **Deploy**. Tarda entre 30 segundos y 2 minutos.
6. Obtienes una URL `nombre-proyecto.vercel.app` con HTTPS automático.

### 7.2 Actualizaciones

Cada `git push` a `main` genera un **deploy automático**. No hay que volver a configurar nada.

- **Deployments** → ver historial, logs y estado (*Ready* / *Error*).
- **Redeploy** → repetir un despliegue sin cambiar código.
- **Rollback** → volver a una versión anterior con un clic.
- **Preview Deployments** → cada rama o pull request genera una URL de prueba.

### 7.3 Dominio propio

1. **Settings → Domains → Add**
2. Escribe `tudominio.com` y `www.tudominio.com`
3. En tu registrador:
   - **Nameservers** de Vercel (recomendado), o
   - **A** `@` → `76.76.21.21` · **CNAME** `www` → `cname.vercel-dns.com`
4. Espera 2–24 h. Vercel emite el certificado SSL solo.

### 7.4 Variables de entorno

**Settings → Environment Variables** → nombre y valor → selecciona Production / Preview / Development.
Después de añadirlas, hay que hacer *Redeploy* para que el build las tome.

Nunca escribas claves en el código ni en GitHub. Usa `.env.local` (incluido en `.gitignore`).

---

## 8. Varios proyectos a la vez

Cada proyecto = una carpeta + un repositorio + un proyecto de Vercel.

| Proyecto | Carpeta local | Repositorio | URL Vercel |
|---|---|---|---|
| JD Carnes | `Proyectos\jd-carnes` | `usuario/jd-carnes` | `jd-carnes.vercel.app` |
| Restaurante | `Proyectos\restaurante` | `usuario/restaurante` | `restaurante.vercel.app` |
| Portafolio | `Proyectos\portafolio` | `usuario/portafolio` | `portafolio.vercel.app` |

Para saber en cuál estás trabajando:
```bash
pwd                 # Mac/Linux
cd                  # Windows
git remote -v       # repositorio conectado
```

Consejos:
- Nombra repositorios en **minúsculas y con guiones**.
- No reutilices el mismo repositorio para dos webs distintas.
- Si quieres una web con varias secciones, usa **rutas** dentro del mismo proyecto, no repos separados.
- Cada proyecto de Vercel puede tener su propio dominio.

---

## 9. Reglas de oro y seguridad

1. **Nunca subas** `node_modules/`, `dist/`, `.vercel/` ni archivos `.env`.
2. **Nunca pongas tokens, contraseñas o API keys** en el código. Usa variables de entorno.
3. Haz `git status` antes de cada commit: revisa que no aparezcan archivos raros.
4. Commits pequeños y con mensajes claros.
5. Antes de experimentar, crea una rama: `git checkout -b prueba`.
   Si sale mal, vuelve con `git checkout main`.
6. Descarga un ZIP del repositorio de vez en cuando como respaldo:
   GitHub → **Code → Download ZIP**.
7. Los planes gratuitos de GitHub y Vercel son suficientes para la mayoría de proyectos,
   pero no son un respaldo eterno. Guarda copias locales.

---

## 10. Errores comunes

| Error | Causa | Solución |
|---|---|---|
| `git no se reconoce` | Git no instalado o terminal abierta antes de instalar | Reinstala y abre una terminal **nueva** |
| `Author identity unknown` | Falta `user.name` / `user.email` | `git config --global user.name` y `user.email` |
| `remote origin already exists` | Ya está conectado a un remoto | `git remote set-url origin URL_NUEVA` |
| `repository not found` | URL mal escrita o repo privado sin acceso | Revisa usuario/nombre; inicia sesión con la cuenta correcta |
| `Authentication failed` | Usaste tu contraseña normal | Usa un **token personal** como contraseña |
| `src refspec main does not match any` | No hay commit | `git add -A` + `git commit -m "..."` |
| `nothing to commit, working tree clean` | No hay cambios, o estás en otra carpeta | `git status`, `dir`, comprueba la ruta |
| `rejected (fetch first)` | El remoto tiene commits que no tienes | `git pull --rebase` y luego `git push` |
| `Updates were rejected (non-fast-forward)` | Historiales distintos | `git pull --allow-unrelated-histories` o `--force` con cuidado |
| `fatal: not a git repository` | Falta `git init` o estás fuera del proyecto | `cd` a la carpeta correcta y `git init -b main` |
| Vercel: “No package.json found” | Root Directory incorrecto | Déjalo en la raíz del repo |
| Vercel: build falla | El proyecto funciona en local pero no en remoto | Mira los logs; suele faltar un archivo no subido o una variable de entorno |
| Página en blanco en Vercel | Output Directory incorrecto | Vite → `dist`; Next → automático |

---

## 11. Chuleta final

### Subir un proyecto nuevo
```bash
cd /d "RUTA_DEL_PROYECTO"
git init -b main
git add -A
git commit -m "Versión inicial"
git remote add origin https://github.com/TU_USUARIO/REPO.git
git push -u origin main
```

### Actualizar un proyecto existente
```bash
cd /d "RUTA_DEL_PROYECTO"
git status
git add -A
git commit -m "Describe el cambio"
git push
```

### Reemplazar por una versión local nueva
```bash
git init -b main
git add -A
git commit -m "Nueva versión"
git remote add origin https://github.com/TU_USUARIO/REPO.git
git push -u origin main --force
```

### Cambiar de proyecto
```bash
cd /d "C:\Users\TU_USUARIO\Proyectos\OTRO_PROYECTO"
git remote -v
```

### Vercel
1. Add New → Project → Import
2. Build: `npm run build` · Output: `dist` (Vite)
3. Deploy
4. Settings → Domains → añadir dominio
