// Lists unfinished placeholders and missing pictures.
// Run it with: npm run check:content
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = "src/data";
let missing = 0;
let todos = 0;
for (const file of readdirSync(dir)) {
  readFileSync(join(dir, file), "utf8").split(/\r?\n/).forEach((line, i) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(line)) return;
    for (const [, text] of line.matchAll(/"TODO:\s*([^"]*)"/g)) {
      todos++;
      console.log(`To do    ${file}:${i + 1}  ${text}`);
    }
    for (const [, src] of line.matchAll(/"(\/images\/[^"]+)"/g))
      if (!existsSync(join("public", src))) {
        missing++;
        console.log(`Missing  ${file}:${i + 1}  public${src}`);
      }
  });
}
if (!existsSync("public/resume.pdf")) console.log("Resume   public/resume.pdf is not there yet, so the button says \"Request resume\"");
console.log(`\n${todos} placeholders (hidden on the live site), ${missing} missing pictures.`);
if (missing) process.exit(1);
