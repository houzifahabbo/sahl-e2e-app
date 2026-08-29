const http = require("http");
const port = process.env.PORT || 8080;
http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("sahl-e2e-ok");
}).listen(port, () => console.log("sahl-e2e listening on", port));
