/**
 * Proceso principal de Electron para JD Carnes.
 *
 * En producción sirve la carpeta `dist/` desde un servidor HTTP local en 127.0.0.1
 * (puerto aleatorio) para que funcionen las rutas absolutas de las imágenes y el
 * video de YouTube. En desarrollo carga el servidor de Vite.
 *
 * Seguridad: sin integración de Node en el renderer, contexto aislado, sandbox,
 * navegación externa delegada al navegador del sistema.
 */
import { app, BrowserWindow, dialog, ipcMain, Menu, shell } from "electron";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { extname, join, resolve } from "node:path";

const DEV_URL = process.env.VITE_DEV_SERVER_URL;
const IS_DEV = Boolean(DEV_URL);
const DIST_DIR = resolve(__dirname, "..", "dist");
const APP_NAME = "JD Carnes";
const SITE_URL = "https://jdcarnes.com";

let mainWindow: BrowserWindow | null = null;
let staticServer: Server | null = null;

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

/** Servidor estático mínimo para cargar la app desde http://127.0.0.1 (no file://). */
function serveDist(): Promise<string> {
  return new Promise((resolveUrl, reject) => {
    if (!existsSync(join(DIST_DIR, "index.html"))) {
      reject(new Error("No se encontró la compilación web. Ejecuta «npm run build» antes de abrir la app."));
      return;
    }

    const server = createServer((req, res) => {
      try {
        const requested = decodeURIComponent((req.url ?? "/").split("?")[0]);
        const relative = requested === "/" ? "index.html" : requested.replace(/^\/+/, "");
        let filePath = resolve(DIST_DIR, relative);

        // Evita salir de la carpeta dist
        if (!filePath.startsWith(DIST_DIR)) {
          res.writeHead(403).end("Forbidden");
          return;
        }
        if (!existsSync(filePath) || !statSync(filePath).isFile()) {
          // Rutas del SPA vuelven al index
          filePath = join(DIST_DIR, "index.html");
        }

        const type = MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream";
        res.writeHead(200, {
          "Content-Type": type,
          "Cache-Control": IS_DEV ? "no-store" : "public, max-age=3600",
          "X-Content-Type-Options": "nosniff",
        });
        createReadStream(filePath).pipe(res);
      } catch {
        res.writeHead(500).end("Error interno");
      }
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("No se pudo iniciar el servidor local."));
        return;
      }
      staticServer = server;
      resolveUrl(`http://127.0.0.1:${address.port}/`);
    });
  });
}

function buildMenu() {
  const template: Electron.MenuItemConstructorOptions[] = [
    {
      label: APP_NAME,
      submenu: [
        {
          label: "Acerca de JD Carnes",
          click: () => {
            void dialog.showMessageBox({
              type: "info",
              title: "JD Carnes",
              message: `JD Carnes · Cortes Finos\nVersión ${app.getVersion()}`,
              detail:
                "Planta procesadora TIF 587 · Km 5 Carretera Tizimín–Kikil, Yucatán.\n" +
                "Sucursales en Mérida, Playa del Carmen y Tulum.\n\n" +
                "Aplicación de escritorio construida con Electron, React, TypeScript y Tailwind CSS.",
              buttons: ["Cerrar"],
            });
          },
        },
        { type: "separator" },
        { label: "Visitar jdcarnes.com", click: () => void shell.openExternal(SITE_URL) },
        { type: "separator" },
        { role: "quit", label: "Salir" },
      ],
    },
    {
      label: "Ver",
      submenu: [
        { role: "reload", label: "Recargar" },
        { role: "forceReload", label: "Forzar recarga" },
        { role: "toggleDevTools", label: "Herramientas de desarrollo" },
        { type: "separator" },
        { role: "resetZoom", label: "Tamaño normal" },
        { role: "zoomIn", label: "Acercar" },
        { role: "zoomOut", label: "Alejar" },
        { type: "separator" },
        { role: "togglefullscreen", label: "Pantalla completa" },
      ],
    },
    {
      label: "Ventana",
      submenu: [
        { role: "minimize", label: "Minimizar" },
        { role: "close", label: "Cerrar" },
      ],
    },
    {
      label: "Ayuda",
      submenu: [
        { label: "Cortes por WhatsApp", click: () => void shell.openExternal("https://wa.me/529868632158") },
        {
          label: "Verificar TIF 587",
          click: () => {
            void dialog.showMessageBox({
              type: "info",
              title: "Establecimiento TIF 587",
              message: "Planta TIF 587",
              detail:
                "Establecimiento Tipo Inspección Federal autorizado por SENASICA / SADER.\n" +
                "Km 5 Carretera Tizimín–Kikil, Tizimín, Yucatán, México.",
              buttons: ["Entendido"],
            });
          },
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

async function createWindow() {
  const url = DEV_URL ?? (await serveDist());

  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    show: false,
    title: "JD Carnes · Cortes Finos",
    backgroundColor: "#131010",
    autoHideMenuBar: false,
    icon: join(DIST_DIR, "images", "logo-jd.svg"),
    webPreferences: {
      preload: join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
    },
  });

  mainWindow.once("ready-to-show", () => mainWindow?.show());
  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  // Enlaces externos: navegador del sistema, nunca dentro de la app
  mainWindow.webContents.setWindowOpenHandler(({ url: target }) => {
    if (/^https?:\/\//i.test(target)) void shell.openExternal(target);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, target) => {
    const appOrigin = new URL(url).origin;
    if (!target.startsWith(appOrigin)) {
      event.preventDefault();
      if (/^https?:\/\//i.test(target)) void shell.openExternal(target);
    }
  });

  if (IS_DEV) {
    await mainWindow.loadURL(url);
    mainWindow.webContents.openDevTools({ mode: "detach" });
  } else {
    await mainWindow.loadURL(url);
  }
}

// Una sola instancia
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  ipcMain.handle("app:info", () => ({
    name: APP_NAME,
    version: app.getVersion(),
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
    platform: process.platform,
  }));

  ipcMain.handle("shell:open-external", async (_event, target: unknown) => {
    if (typeof target !== "string" || !/^https:\/\//i.test(target)) return false;
    await shell.openExternal(target);
    return true;
  });

  void app.whenReady().then(async () => {
    app.setName(APP_NAME);
    buildMenu();
    try {
      await createWindow();
    } catch (error) {
      void dialog.showErrorBox(
        "No se pudo iniciar JD Carnes",
        error instanceof Error ? error.message : String(error),
      );
      app.quit();
    }

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) void createWindow();
    });
  });
}

app.on("window-all-closed", () => {
  staticServer?.close();
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", () => {
  staticServer?.close();
});
