var http = require("http");
var url = require("url");

var handlers = {};
handlers["/"]           = handleHomeRequest;
handlers["/about"]      = handleAboutRequest;
handlers["/signin"]     = handleSigninRequest;
handlers["/signup"]     = handleSignupRequest;
handlers["/checkPrime"] = handleCheckPrimeRequest;

function handleHomeRequest() {
  console.log("Request for '/' was received and is being handled ...");
}

function handleAboutRequest() {
  console.log("Request for '/about' was received and is being handled ...");
}

function handleSigninRequest() {
  console.log("Request for '/signin' was received and is being handled ...");
}

function handleSignupRequest() {
  console.log("Request for '/signup' was received and is being handled ...");
}

function handleCheckPrimeRequest() {
  console.log("Request for '/checkPrime' was received and is being handled ...");
}

function router(handlers, pathname) {
  console.log("About to route a request for " + pathname);
  if (typeof handlers[pathname] === 'function') {
     handlers[pathname]();
  } else {
     console.log("No request handler found for " + pathname);
  }
}

function startserver(router, handlers) {
  function onRequest(request, response) {
    var pathname = url.parse(request.url).pathname;

    router(handlers, pathname);

    response.writeHead(200, {"Content-Type": "text/plain"});
    response.write("Hello World!\n");
    response.write(`I am handling "${pathname}" user request ...`);
    response.end();
  }
  http.createServer(onRequest).listen(3000);
  console.log("Server has started and is running on http://localhost:3000");
}

startserver(router, handlers);



