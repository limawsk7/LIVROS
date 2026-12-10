const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".pdf": "application/pdf" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const requested = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const file = path.resolve(root, requested);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(file, (error, data) => {
    if (error) {
      fs.readFile(path.join(root, "index.html"), (fallbackError, html) => {
        if (fallbackError) { res.writeHead(404); return res.end("Not found"); }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(html);
      });
      return;
    }
    const extension = path.extname(file).toLowerCase();
    const headers = { "Content-Type": types[extension] || "application/octet-stream", "Cache-Control": "public, max-age=300" };
    if (extension === ".pdf") headers["Content-Disposition"] = "inline";
    res.writeHead(200, headers);
    res.end(data);
  });
});
const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => console.log("Cantinho da Lara disponível na porta " + port));