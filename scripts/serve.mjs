import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const root = resolve("site");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
};
const server = createServer(async (req, res) => {
  let file;
  try {
    let pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    if (pathname.startsWith("/bosh-site/"))
      pathname = pathname.slice("/bosh-site".length);
    if (pathname.endsWith("/")) pathname += "index.html";
    file = resolve(root, `.${pathname}`);
    if (!file.startsWith(root + sep)) throw new Error("Invalid path");
    const content = await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
    });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
server.listen(4173, "127.0.0.1", () =>
  console.log("http://127.0.0.1:4173/bosh-site/"),
);
