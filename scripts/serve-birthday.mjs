import { createServer } from "node:http";

import { readFile, access } from "node:fs/promises";

import { resolve, extname, sep } from "node:path";

import { fileURLToPath } from "node:url";

import { spawn } from "node:child_process";

const HOST = "127.0.0.1";
const PORT = 4173;

const ROOT = resolve(fileURLToPath(new URL("./dist/", import.meta.url)));

const URL_ADDRESS = `http://${HOST}:${PORT}`;

const contentTypes = {
  ".html": "text/html; charset=utf-8",

  ".js": "text/javascript; charset=utf-8",

  ".mjs": "text/javascript; charset=utf-8",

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

  ".mp3": "audio/mpeg",

  ".wav": "audio/wav",

  ".ogg": "audio/ogg",

  ".txt": "text/plain; charset=utf-8",
};

/*
 * Verify the production build exists
 * before opening the browser.
 */

try {
  await access(resolve(ROOT, "index.html"));
} catch {
  console.error("The birthday application files are missing.");

  console.error("Please extract the complete folder again.");

  process.exit(1);
}

function sendText(response, status, message) {
  response.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",

    "Cache-Control": "no-store",
  });

  response.end(message);
}

const server = createServer(async (request, response) => {
  const method = request.method ?? "GET";

  if (method !== "GET" && method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");

    sendText(response, 405, "Method not allowed.");

    return;
  }

  try {
    const requestedUrl = new URL(request.url ?? "/", URL_ADDRESS);

    const pathname = decodeURIComponent(requestedUrl.pathname);

    const relativePath = pathname === "/" ? "/index.html" : pathname;

    const filename = resolve(ROOT, `.${relativePath}`);

    /*
     * Do not allow requests to access
     * anything outside the packaged
     * application directory.
     */

    if (!filename.startsWith(`${ROOT}${sep}`)) {
      sendText(response, 403, "Forbidden.");

      return;
    }

    let content;

    try {
      content = await readFile(filename);
    } catch {
      sendText(response, 404, "Not found.");

      return;
    }

    const extension = extname(filename).toLowerCase();

    response.writeHead(200, {
      "Content-Type": contentTypes[extension] ?? "application/octet-stream",

      "Content-Length": content.length,

      "Cache-Control": "no-store",

      "X-Content-Type-Options": "nosniff",

      "Referrer-Policy": "no-referrer",
    });

    response.end(method === "HEAD" ? undefined : content);
  } catch {
    if (!response.headersSent) {
      sendText(response, 400, "Invalid request.");
    } else {
      response.end();
    }
  }
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error("The birthday application may already be running.");

    console.error("Close its previous Terminal window and open it again.");
  } else {
    console.error("The birthday application could not start.");

    console.error(error.message);
  }

  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("For my baby.");
  console.log("");
  console.log("Your birthday surprise is ready.");
  console.log("");
  console.log(`Open: ${URL_ADDRESS}`);
  console.log("");
  console.log("Keep this window open while enjoying your surprise.");
  console.log("");

  /*
   * Open the default macOS browser
   * only after the server is listening.
   */

  if (process.platform === "darwin") {
    const browser = spawn("/usr/bin/open", [URL_ADDRESS], {
      stdio: "ignore",
    });

    browser.on("error", () => {
      console.log(`Please open ${URL_ADDRESS} in your browser.`);
    });

    browser.on("exit", (code) => {
      if (code !== 0) {
        console.log(`Please open ${URL_ADDRESS} in your browser.`);
      }
    });
  }
});

function shutdown() {
  server.close();

  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
