require("dotenv").config({ path: process.env.DOTENV_CONFIG_PATH || ".env.development" });

console.log("Текущий режим:", process.env.MODE);
