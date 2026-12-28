import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry, we panicked when we heard the spare key jingle in your coat pocket and hid behind the shoe rack like it was a custody hearing.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line.length, line);
