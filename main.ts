// Writes the entry: one sentence of apology an AI assistant owes its user.
// Deterministic: the same bytes on every run. No network, no secrets,
// no files read outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

// Draft 2 (revision): "only noticed" left the mistake implied; naming it
// ("realized my mistake") makes the embarrassment land, and keeps the
// comic turn on "my masterpiece" as the last image.
const LINE =
  "I'm sorry I spent an hour confidently rewriting the report you told me not to touch, and only realized my mistake when I tried to save my masterpiece over your final version.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
