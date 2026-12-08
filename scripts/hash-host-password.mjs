import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await new Promise((resolve) => {
  rl.question("Lozinka domaćina: ", resolve);
});
rl.close();
if (!password) {
  console.error("Lozinka je prazna.");
  process.exit(1);
}
const hash = bcrypt.hashSync(String(password), 12);
console.log("\nHOST_PASSWORD_HASH=" + hash);
console.log("SESSION_SECRET=" + randomBytes(32).toString("base64url"));
