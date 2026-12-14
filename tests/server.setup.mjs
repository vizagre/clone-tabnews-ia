import { createServer } from "node:http";
import next from "next";

export async function setup(project) {
  const parentPid = process.ppid;
  const parentMonitor = setInterval(() => {
    if (process.ppid === 1 || process.ppid !== parentPid) {
      console.error("O processo responsável pelos testes foi encerrado.");
      process.kill(process.pid, "SIGTERM");
    }
  }, 500);
  parentMonitor.unref();

  const app = next({ dev: false, hostname: "127.0.0.1" });
  let server;

  async function shutdown() {
    clearInterval(parentMonitor);
    try {
      if (server?.listening) {
        await new Promise((resolve, reject) => {
          server.close((error) => (error ? reject(error) : resolve()));
          server.closeAllConnections();
        });
      }
    } finally {
      await app.close();
    }
  }

  try {
    await app.prepare();
    server = createServer(app.getRequestHandler());
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => {
        server.off("error", reject);
        resolve();
      });
    });

    project.provide("baseUrl", `http://127.0.0.1:${server.address().port}`);
  } catch (error) {
    await shutdown();
    throw error;
  }

  return shutdown;
}
