# JD Carnes · Aplicación de escritorio (Electron)

El proyecto **ya estaba en React + TypeScript + Tailwind CSS**. A partir de ahora también corre
como aplicación nativa de escritorio gracias a Electron. La versión web sigue siendo la misma y
se publica igual en Vercel.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Web en el navegador (http://localhost:5173) |
| `npm run electron:dev` | App de escritorio con recarga en caliente durante el desarrollo |
| `npm run electron:start` | Compila y abre la app de escritorio en local |
| `npm run electron:compile` | Compila `electron/main.ts` y `preload.ts` a `electron-dist/` |
| `npm run electron:typecheck` | Revisa tipos del proceso principal y el preload |
| `npm run dist:win` | Genera el instalador **Windows** (`.exe` NSIS) |
| `npm run dist:mac` | Genera el instalador **macOS** (`.dmg`) |
| `npm run dist:linux` | Genera **Linux** (`.AppImage`) |

Los instaladores se crean en **`release/`**.

> Importante: `npm run dist:win` debe ejecutarse en Windows (o en CI con Windows) y
> `npm run dist:mac` en macOS. Electron Builder necesita el sistema nativo para firmar y empaquetar.
> Alternativa: usar GitHub Actions con los tres sistemas operativos.

## Arquitectura

```
electron/
  main.ts        Proceso principal: ventana, menú, servidor local, seguridad
  preload.ts     Puente seguro (contextBridge). Expone solo lectura y apertura de enlaces
  dev.mjs        Orquestador del modo desarrollo (Vite + Electron)
electron-dist/   Resultado compilado (CJS). No se sube a GitHub
dist/            Web compilada que se carga dentro de la app
electron-builder.json   Configuración de instaladores
tsconfig.electron.json  Tipado estricto del lado Node
src/types/desktop.d.ts  Tipos de window.desktop para el renderer
```

### Cómo carga la app la interfaz

- **Desarrollo:** Electron carga `http://localhost:5173` (Vite).
- **Producción:** se levanta un servidor HTTP en `127.0.0.1` con puerto aleatorio que sirve
  `dist/`. Se hace así, y no con `file://`, para que funcionen las rutas absolutas
  (`/images/hero.jpg`) y el iframe de YouTube.

### Seguridad implementada

- `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`.
- El renderer **no** tiene acceso a Node ni al sistema de archivos.
- `preload` expone una API mínima: `getAppInfo()` y `openExternal(url)` (solo `https`).
- Los enlaces externos (WhatsApp, teléfono, maps) abren el navegador del sistema, no dentro de la app.
- Se bloquean navegaciones fuera de la app y ventanas emergentes.
- El servidor local valida rutas para no escapar de `dist/`.
- Una sola instancia de la app; al cerrar se detiene el servidor.

## Novedades visibles en la app

En el pie de página aparece una insignia **"App de escritorio · Electron"** con la versión.
Solo se muestra dentro de Electron (en la web no aparece). El menú superior incluye:

- **JD Carnes → Acerca de** (versión y datos de la planta)
- **Visitar jdcarnes.com**
- **Ver** → recargar, zoom, pantalla completa, herramientas de desarrollo
- **Ayuda** → WhatsApp de cortes y datos del TIF 587

## Distribución

Los instaladores generados **no están firmados**. Al abrirlos:

- **Windows (SmartScreen):** "Windows protegió tu PC" → *Más información → Ejecutar de todas formas*.
  Para evitarlo, compra un certificado de firma de código (EV) y configura `win.certificateFile`.
- **macOS (Gatekeeper):** requiere cuenta Apple Developer y notarización. Sin ella, el usuario debe
  permitir la app en *Ajustes → Privacidad y seguridad*.

## Publicar la web en Vercel sin descargar Electron

`vercel.json` define `ELECTRON_SKIP_BINARY_DOWNLOAD=1` en el build, para que la instalación en
Vercel no descargue los binarios de Electron (~100 MB) y el despliegue web siga siendo rápido.
Los archivos de escritorio no forman parte del sitio publicado.

## Si actualizas el sitio

La app usa la misma carpeta `dist`, así que cualquier cambio en React/Tailwind se ve en ambos
destinos. Solo recuerda volver a generar los instaladores si quieres distribuir la nueva versión:

```bash
npm run dist:win
```
