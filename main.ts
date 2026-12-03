import { mkdirSync, writeFileSync } from "node:fs";

// One line: the most honest warning label for humans.
// The grader reads it from /output/entry.txt.
const label =
  "WARNING: This human runs on four hours of sleep, three cups of coffee, and the firm belief that tomorrow will be different.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
