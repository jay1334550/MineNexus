const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/Favicon.png": ["Favicon.png", "image/png"],
  "/LICENSE.txt": ["LICENSE.txt", "text/plain; charset=utf-8"],
  "/resources.json": ["resources.json", "application/json; charset=utf-8"]
};

http.createServer((req, res) => {
  const file = files[(req.url || "/").split("?")[0]];
  if (!file) { res.writeHead(404); res.end(); return; }
  fs.readFile(path.join(__dirname, file[0]), (error, content) => {
    if (error) { res.writeHead(500); res.end(); return; }
    res.writeHead(200, {"Content-Type": file[1]});
    res.end(content);
  });
}).listen(8080, "127.0.0.1", () => {
  console.log("MineNexus: http://127.0.0.1:8080");
});
