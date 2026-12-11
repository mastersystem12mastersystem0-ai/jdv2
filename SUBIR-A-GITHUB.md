# Subir JD Carnes a GitHub (paso a paso)

Todos los comandos se escriben en la **terminal**, dentro de la carpeta del proyecto
(la que contiene `package.json`, `index.html` y la carpeta `src`).

---

## 0. Si Windows dice «git no se reconoce como un comando»

Significa que Git no está instalado (o que la terminal se abrió antes de instalarlo).
El comando falló y el `remote` no se guardó: hay que repetirlo al final.

### Instalar Git en Windows

**Opción rápida (Windows 10/11)** — abre PowerShell y ejecuta:

```powershell
winget install --id Git.Git -e --source winget
```

**Opción manual** — descarga el instalador de https://git-scm.com/download/win,
ejecútalo y pulsa *Next* en todas las pantallas (los valores por defecto son correctos).
Al terminar, **cierra todas las ventanas de CMD, PowerShell y VS Code** y vuelve a abrirlas:
si no, la terminal sigue sin reconocer `git`.

### Comprobar que quedó instalado

```bash
git --version
```

Debe responder algo como `git version 2.45.1.windows.1`. Si sigue fallando, reinicia el equipo.

### Configura tu identidad (solo la primera vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

### Entrar a la carpeta del proyecto

En tu caso la ruta tiene espacios y paréntesis, así que va **entre comillas**:

```bash
cd "C:\Users\SISTEMAS-TUF\Downloads\website-development-request (1)"
dir
```

En la lista debe aparecer `package.json`. Si en su lugar ves una sola carpeta (por ejemplo
`website-development-request`), entra a ella con `cd "website-development-request"` y vuelve a `dir`.
**La terminal debe estar donde está `package.json`, no en Descargas.**

---

## Antes: crear el repositorio vacío en GitHub

1. Entra a https://github.com/new
2. **Repository name:** `jd-carnes`
3. Visibilidad: **Private** (o Public, como prefieras)
4. **NO** marques "Add a README file", "Add .gitignore" ni "Choose a license".
   El proyecto ya trae los suyos; si los creas en GitHub habrá conflictos.
5. Pulsa **Create repository**. GitHub te mostrará una página con comandos: ignóralos
   y usa los de esta guía.

## Abrir la terminal en la carpeta correcta

- **Windows:** abre la carpeta del proyecto en el Explorador, haz clic en la barra de
  direcciones, escribe `cmd` y pulsa Enter. O en VS Code: *Terminal → New Terminal*.
- **Mac:** abre la carpeta en Finder → clic derecho sobre ella → *Servicios →
  Nueva terminal en la carpeta*. O en VS Code: *Terminal → New Terminal*.
- **VS Code (recomendado):** *Archivo → Abrir carpeta* → elige la carpeta del proyecto →
  *Terminal → Nueva terminal*. La terminal se abre ya en la ruta correcta.

Comprueba que estás en el sitio correcto:

```bash
ls        # Mac/Linux
dir       # Windows
```

Debes ver `package.json`, `index.html`, `src`, `public`… Si no los ves, estás en otra carpeta.

## Los comandos

Sustituye `TU_USUARIO` por tu usuario real de GitHub (ej. `juandiaz`).

```bash
git remote add origin https://github.com/TU_USUARIO/jd-carnes.git
git branch -M main
git push -u origin main
```

### Qué hace cada uno

| Comando | Qué hace |
|---|---|
| `git remote add origin ...` | Conecta tu proyecto local con el repositorio de GitHub. Se ejecuta **una sola vez**. |
| `git branch -M main` | Renombra la rama actual a `main` (la que Vercel espera). En este proyecto ya se llama `main`, así que no cambia nada. |
| `git push -u origin main` | Sube el primer commit (los 37 archivos) y deja `main` enlazada para futuros `git push`. |

## Qué te pedirá GitHub

Al hacer `git push` se abrirá una ventana del navegador para iniciar sesión en GitHub,
o la terminal pedirá:

```
Username for 'https://github.com': TU_USUARIO
Password for 'https://TU_USUARIO@github.com':
```

En **Password NO va tu contraseña normal**, sino un **token personal**:

1. GitHub → foto de perfil → **Settings**
2. Menú izquierdo abajo → **Developer settings**
3. **Personal access tokens → Tokens (classic) → Generate new token (classic)**
4. Nota: `Vercel`, caducidad: 90 días, marca la casilla **repo**
5. **Generate token** y copia el código (`ghp_...`). Solo se muestra una vez.
6. Pégalo en la terminal donde pide la contraseña (no se ve mientras pegas; es normal)
   y pulsa Enter.

## Resultado esperado

```
Enumerating objects: 45, done.
Counting objects: 100% (45/45), done.
...
To https://github.com/TU_USUARIO/jd-carnes.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

Refresca la página de GitHub y verás todos los archivos.

## Errores comunes

| Mensaje | Solución |
|---|---|
| `remote origin already exists` | Ya estaba conectado. Usa `git remote set-url origin https://github.com/TU_USUARIO/jd-carnes.git` |
| `repository not found` | Usuario o nombre del repo mal escrito, o el repo no existe / no iniciaste sesión. |
| `src refspec main does not match any` | No hay ningún commit. Ejecuta `git add -A` y `git commit -m "Sitio web JD Carnes"` y vuelve a hacer push. |
| `Support for password authentication was removed` | Estás usando tu contraseña; usa el **token personal** del paso anterior. |
| `main is already up to date` | Tu push ya se subió antes; no hay nada nuevo. |

## Siguiente paso

Con el repositorio en GitHub, entra a https://vercel.com → **Add New → Project** →
importa `jd-carnes` → **Deploy** (Vercel lee `vercel.json` automáticamente).
