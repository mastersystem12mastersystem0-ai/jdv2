/**
 * Modo desarrollo de escritorio:
 * 1) arranca Vite en el puerto 5173
 * 2) espera a que responda
 * 3) abre Electron apuntando al servidor de desarrollo
 * Al cerrar Electron, detiene Vite.
 */
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const PORT = 5173;
const URL = `http://localhost:${PORT}`;

const waitForPort = (port, timeoutMs = 40_000) =>
  new Promise((resolve, reject) => {
    const started = Date.now();
    const attempt = () => {
      const socket = createServer();
      socket.once("error", () => {
        socket.close();
        if (Date.now() - started > timeoutMs) reject(new Error("Vite no respondió a tiempo."));
        else setTimeout(attempt, 400);
      });
      socket.once("listening", () => socket.close(() => resolve(true)));
      socket.listen(port, "127.0.0.1");
    };
    attempt();
  });

const isWindows = process.platform === "win32";
const npx = isWindows ? "npx.cmd" : "npx";

const vite = spawn(npx, ["vite", "--port", String(PORT), "--strictPort"], {
  stdio: "inherit",
  shell: isWindows,
});

const shutdown = () => {
  vite.kill();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

try {
  await waitForPort(PORT);
} catch (error) {
  console.error(`\n[electron:dev] ${error instanceof Error ? error.message : error}`);
  shutdown();
}

const electronPath = (await import("electron")).default;
const electron = spawn(electronPath, ["."], {
  stdio: "inherit",
  env: { ...process.env, VITE_DEV_SERVER_URL: URL, ELECTRON_ENABLE_LOGGING: "1" },
});

electron.on("close", shutdown);
