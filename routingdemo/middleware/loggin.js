const e = require("express");

function loggingMiddleware(req, res, next) {
  console.log(`${req.method} ${req.url}`+" looking for next");
  next();
}
module.exports = loggingMiddleware;