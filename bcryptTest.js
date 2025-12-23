const bcrypt = require("bcrypt");

async function main() {
  const passwords = Array.from({ length: 13 }, (_, i) => `Password_${i + 1}`);

  const tasks = passwords.map(async (p, i) => {
    const start = Date.now();
    await bcrypt.hash(p, 10);
    const ms = Date.now() - start;
    console.log(`Пароль #${i + 1}: ${ms} ms`);
    return ms;
  });

  await Promise.all(tasks);

  console.log(
    "Вывод: время отличается из-за нагрузки CPU, планировщика ОС и параллельного выполнения."
  );
}

main().catch((e) => {
  console.error("bcryptTest упал:", e);
  process.exit(1);
});
