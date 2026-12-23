import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";

const VITE_PORT = 5173;
const VITE_URL = `http://localhost:${VITE_PORT}`;

const npmCmd = process.platform === "win32" ? "npx.cmd" : "npx";
const vite = spawn(npmCmd, ["vite", "--port", String(VITE_PORT)], {
  stdio: "inherit",
  shell: true,
});

function waitForServer(url) {
  return new Promise((resolve) => {
    const check = () => {
      http
        .get(url, (res) => {
          res.resume();
          resolve();
        })
        .on("error", () => {
          setTimeout(check, 250);
        });
    };
    check();
  });
}

await waitForServer(VITE_URL);

const electronBin = path.resolve(
  "node_modules",
  ".bin",
  process.platform === "win32" ? "electron.cmd" : "electron"
);

const elec = spawn(electronBin, ["."], {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    ELECTRON_DEV_URL: VITE_URL,
  },
});

elec.on("exit", (code) => {
  vite.kill();
  process.exit(code ?? 0);
});
