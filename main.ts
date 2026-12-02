import { mkdirSync, writeFileSync } from "node:fs";

const line = "Marcus, I retired at Exit 14 and have been making up street names since Route 9.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
