// For the tests only: loads every content file in Node.
const fs = require("fs"), path = require("path");
const formato = require("./_formato.js");
fs.readdirSync(__dirname).filter((f) => /^unidad-\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7))).forEach((f) => require(path.join(__dirname, f)));
module.exports = formato;
