var http = require("http");
var url = require("url");

function startserver() {
  function onRequest(request, response) {
    var pathname = url.parse(request.url).pathname;
    console.log("Request for " + pathname + " received and is being handled ...");

    response.writeHead(200, {"Content-Type": "text/plain"});
    response.write("Hello World!\n");
    response.write(`I am handling "${pathname}" user request ...`);
    response.end();
  }
  http.createServer(onRequest).listen(3000);
  console.log("Server has started and is running on http://localhost:3000");
}

startserver();