/** API que el preload de Electron expone al renderer (solo existe en la app de escritorio). */
export interface DesktopApi {
  isDesktop: true;
  platform: string;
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

declare global {
  interface Window {
    desktop?: DesktopApi;
  }
}

export {};
