import fs from "node:fs";

const [name] = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + name, "utf8");
let output = text.replace(/[^\n]+/g, line => [...line].reverse().join(""));
if (text && !text.endsWith("\n")) output += "\n";
fs.writeFileSync("/output/" + name.replace(".in", ".out"), output);
