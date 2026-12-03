import { spawn } from "node:child_process";
import path from "node:path";

const rawArgs = process.argv.slice(2);
let port = process.env.PORT || "3000";
let hostname = "0.0.0.0";
const extraArgs = [];

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];

  if (arg === "--host" || arg === "-H" || arg === "--hostname") {
    const next = rawArgs[i + 1];
    if (next && !next.startsWith("-")) {
      hostname = next;
      i += 1;
    } else {
      hostname = "0.0.0.0";
    }
    continue;
  }

  if (arg.startsWith("--host=")) {
    hostname = arg.slice("--host=".length) || "0.0.0.0";
    continue;
  }

  if (arg.startsWith("--hostname=")) {
    hostname = arg.slice("--hostname=".length) || "0.0.0.0";
    continue;
  }

  if (arg === "--port" || arg === "-p") {
    const next = rawArgs[i + 1];
    if (next && !next.startsWith("-")) {
      port = next;
      i += 1;
    }
    continue;
  }

  if (arg.startsWith("--port=")) {
    port = arg.slice("--port=".length) || port;
    continue;
  }

  extraArgs.push(arg);
}

const nextBin = path.resolve(
  process.cwd(),
  "node_modules",
  ".bin",
  process.platform === "win32" ? "next.cmd" : "next"
);

const child = spawn(
  nextBin,
  ["dev", "-p", port, "-H", hostname, ...extraArgs],
  {
    stdio: "inherit",
    shell: process.platform === "win32",
  }
);

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on("SIGINT", () => forwardSignal("SIGINT"));
process.on("SIGTERM", () => forwardSignal("SIGTERM"));

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
