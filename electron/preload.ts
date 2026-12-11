/**
 * Puente seguro entre el proceso principal y la interfaz.
 * Solo expone funciones de lectura y apertura de enlaces; nada de Node en la página.
 */
import { contextBridge, ipcRenderer } from "electron";

export interface DesktopApi {
  isDesktop: true;
  platform: NodeJS.Platform;
  versions: { electron: string; chrome: string; node: string };
  getAppInfo: () => Promise<{
    name: string;
    version: string;
    electron: string;
    chrome: string;
    node: string;
    platform: string;
  }>;
  openExternal: (url: string) => Promise<boolean>;
}

const api: DesktopApi = {
  isDesktop: true,
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
  getAppInfo: () => ipcRenderer.invoke("app:info"),
  openExternal: (url: string) => ipcRenderer.invoke("shell:open-external", url),
};

contextBridge.exposeInMainWorld("desktop", api);
