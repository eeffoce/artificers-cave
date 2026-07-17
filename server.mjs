import http from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = __dirname;
const port = Number(process.env.PORT || 4174);
const latestPath = path.join(root, "agent-events.json");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    send(res, 204, "");
    return;
  }

  if (req.url === "/agent-event" && req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks).toString("utf8") || "{}";
    let event;
    try {
      event = JSON.parse(raw);
    } catch {
      send(res, 400, "Invalid JSON");
      return;
    }
    const payload = {
      ...event,
      receivedAt: new Date().toISOString()
    };
    await writeFile(latestPath, JSON.stringify(payload, null, 2));
    send(res, 200, JSON.stringify({ ok: true, received: payload.receivedAt }), "application/json; charset=utf-8");
    return;
  }

  if (req.url === "/agent-events.json" && req.method === "GET") {
    try {
      const data = await readFile(latestPath, "utf8");
      send(res, 200, data, "application/json; charset=utf-8");
    } catch {
      send(res, 200, JSON.stringify({}), "application/json; charset=utf-8");
    }
    return;
  }

  const pathname = req.url === "/" ? "/index.html" : decodeURIComponent(req.url.split("?")[0]);
  const filePath = path.join(root, pathname.replace(/^\/+/, ""));
  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden");
    return;
  }

  try {
    const data = await readFile(filePath);
    send(res, 200, data, types[path.extname(filePath).toLowerCase()] || "application/octet-stream");
  } catch {
    send(res, 404, "Not found");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Artificer's Cave server running at http://127.0.0.1:${port}`);
});
