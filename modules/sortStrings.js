function normalize(str) {
  return String(str).replace(/\s+/g, "").toLowerCase();
}

function sortStringsIgnoreSpaces(arr) {
  if (!Array.isArray(arr)) throw new TypeError("arr должен быть массивом");
  return [...arr].sort((a, b) => normalize(a).localeCompare(normalize(b), "ru"));
}

module.exports = { sortStringsIgnoreSpaces };
