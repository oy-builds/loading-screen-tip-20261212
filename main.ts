import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Your laundry chair is not furniture; it is a save point for clothes too clean to wash and too worn to put away.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip + "\n", "utf8");
