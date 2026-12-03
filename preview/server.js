const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const file = path.join(root, "index.html");
const images = path.join(root, "images");
const port = 8765;
const types = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (url === "/favicon.ico" || url === "/favicon.png") {
    const target = path.join(root, path.basename(url));
    if (!fs.existsSync(target)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(fs.readFileSync(target));
    return;
  }
  if (url.startsWith("/images/")) {
    const name = path.basename(decodeURIComponent(url));
    const target = path.join(images, name);
    if (!fs.existsSync(target)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(fs.readFileSync(target));
    return;
  }
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(fs.readFileSync(file));
});

server.listen(port, "127.0.0.1", () => {
  console.log("Radhekrishna Celebrations at http://127.0.0.1:" + port);
});
