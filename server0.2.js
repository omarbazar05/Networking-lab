var http = require("http");
var url = require("url");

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


function startserver() {
  function onRequest(request, response) {
    var pathname = url.parse(request.url).pathname;

    if (pathname == "/") {
      handleHomeRequest();
    };

    if (pathname == "/about") {
      handleAboutRequest();
    }

    if (pathname == "/signin") {
      handleSigninRequest();
    };
    
    if (pathname == "/signup") {
      handleSignupRequest();
    }; 
    
    if (pathname == "/checkPrime") {
      handleCheckPrimeRequest();
    };
    
    response.writeHead(200, {"Content-Type": "text/plain"});
    response.write("Hello SUD!\n");
    response.write(`I am handling "${pathname}" user request ...`);
    response.end();
  }
  http.createServer(onRequest).listen(3000);
  console.log("Server has started and is running on http://localhost:3000");
}

startserver();

