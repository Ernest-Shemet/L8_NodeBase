const path = require("path");
const { loadData } = require("./modules/loadData");
const { sortStringsIgnoreSpaces } = require("./modules/sortStrings");
const { writeFileAsync } = require("./modules/fsTools");

async function main() {
  const result = await loadData("https://jsonplaceholder.typicode.com/users");

  if (result.error) {
    console.error("Ошибка загрузки:", result.error.message);
    process.exit(1);
  }

  const users = result.data;

  const names = users.map(u => String(u.name ?? ""));
  const emails = users.map(u => String(u.email ?? ""));

  const sortedNames = sortStringsIgnoreSpaces(names);

  await writeFileAsync(path.join("users", "names.txt"), sortedNames.join("\n"));
  await writeFileAsync(path.join("users", "emails.txt"), emails.join("\n"));

  console.log("Готово: создано users/names.txt и users/emails.txt");
}

main().catch((e) => {
  console.error("use.js упал:", e);
  process.exit(1);
});
