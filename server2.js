var express    = require("express");
var http       = require("http");
var path       = require("path");
var bodyParser = require("body-parser");
var fs         = require("fs");

var app    = express();
var server = http.createServer(app);

server.listen(3000, function () {
  console.log("Server is running/listening on port: 3000");
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "./")));

// ─────────────────────────────────────────────
//  Utilisateurs enregistrés (login → password)
// ─────────────────────────────────────────────
var users = {
  admin:   "admin123",
  student: "pass456"
};

// ─────────────────────────────────────────────
//  Vérifie si un nombre est premier
// ─────────────────────────────────────────────
function checkIfPrime(number) {
  number = parseInt(number);
  if (isNaN(number) || number < 2) {
    return "Please enter a valid integer >= 2";
  }
  for (let n = 2; n <= Math.sqrt(number); n++) {
    if (number % n === 0) {
      return "Number " + number + " is NOT prime ❌";
    }
  }
  return "Number " + number + " is prime ✅";
}

// ─────────────────────────────────────────────
//  Cherche tous les nombres premiers dans [low, up]
// ─────────────────────────────────────────────
function findPrimesInInterval(low, up) {
  low = parseInt(low);
  up  = parseInt(up);
  if (isNaN(low) || isNaN(up) || low > up) {
    return "Invalid interval. Please check your values.";
  }
  var primes = [];
  for (let i = low; i <= up; i++) {
    var isPrime = true;
    if (i < 2) { isPrime = false; }
    for (let n = 2; n <= Math.sqrt(i); n++) {
      if (i % n === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(i);
  }
  if (primes.length === 0) {
    return "No prime numbers found between " + low + " and " + up;
  }
  return "Primes between " + low + " and " + up + ": <b>" + primes.join(", ") + "</b><br>Total: " + primes.length;
}

// ─────────────────────────────────────────────
//  Génère une page de résultat HTML générique
// ─────────────────────────────────────────────
function displayResultHTML(message, backRoute) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>SUD231 - Résultat</title>
    <meta charset="UTF-8" />
    <style>
      body { background-color: silver; font-family: sans-serif; padding: 20px; }
      h1, p { color: black; }
      .button {
        background-color: green; border: none; color: beige;
        padding: 8px 36px; font-size: 16px; margin: 4px 2px; cursor: pointer;
      }
    </style>
  </head>
  <body>
    <header><h1>Lab2: Result</h1></header>
    <p>${message}</p>
    <form method="post">
      <button class="button" type="submit" formaction="${backRoute}"> Go back </button>
      <button class="button" type="submit" formaction="/goHome">      Go home </button>
    </form>
  </body>
</html>`;
}

// ─────────────────────────────────────────────
//  Routes GET
// ─────────────────────────────────────────────
app.get("/", function (req, res) {
  res.end(fs.readFileSync("./index.html"));
});

// ─────────────────────────────────────────────
//  Routes POST
// ─────────────────────────────────────────────
app.post("/aboutLab", function (req, res) {
  res.end(fs.readFileSync("./index.html"));
});

app.post("/userSignin", function (req, res) {
  res.end(fs.readFileSync("./userAuthenticationPage.html"));
});

app.post("/userSignup", function (req, res) {
  res.end(fs.readFileSync("./userSignupPage.html"));
});

// FIX : Vérification correcte du login/password
app.post("/userLogin", function (req, res) {
  var username = req.body.username;
  var password = req.body.password;
  if (users[username] && users[username] === password) {
    res.end(fs.readFileSync("./userCheckPrimePage.html"));
  } else {
    res.end(fs.readFileSync("./userAuthenticationFailedPage.html"));
  }
});

app.post("/userCheckPrime", function (req, res) {
  var result = checkIfPrime(req.body.numberToCheck);
  res.end(displayResultHTML(result, "/userGoBackCheckPrime"));
});

// FIX : Route manquante pour l'intervalle
app.post("/computeSubmit", function (req, res) {
  var result = findPrimesInInterval(req.body.lowerBound, req.body.upperBound);
  res.end(displayResultHTML(result, "/userGoBack"));
});

app.post("/goHome", function (req, res) {
  res.end(fs.readFileSync("./index.html"));
});

app.post("/userGoBackHome", function (req, res) {
  res.end(fs.readFileSync("./index.html"));
});

app.post("/userGoBackCheckPrime", function (req, res) {
  res.end(fs.readFileSync("./userCheckPrimePage.html"));
});

app.post("/userGoBack", function (req, res) {
  res.end(fs.readFileSync("./userComputePage.html"));
});