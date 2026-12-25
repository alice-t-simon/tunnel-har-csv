import { readFileSync } from "node:fs";
const raw = readFileSync(0, "utf8").trim();
if (!raw) process.exit(0);
const rows = raw.split("\n").map((line) => JSON.parse(line) as { url: string; time: number });
rows.sort((a, b) => a.time - b.time);
process.stdout.write("url,time_ms\n");
for (const row of rows) {
  process.stdout.write(`${row.url},${row.time.toFixed(2)}\n`);
}