const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");

function writeFileSync(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, String(content), "utf8");
}

async function writeFileAsync(filePath, content) {
  await fsp.mkdir(path.dirname(filePath), { recursive: true });
  await fsp.writeFile(filePath, String(content), "utf8");
}

module.exports = { writeFileSync, writeFileAsync };
