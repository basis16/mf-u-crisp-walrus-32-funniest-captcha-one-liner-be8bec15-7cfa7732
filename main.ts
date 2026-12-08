// Funniest CAPTCHA One-Liner — entry for make.fun
// Writes one funny CAPTCHA one-liner (the CAPTCHA machine speaking to the
// human, polite, suspicious, faintly smug) to /output/entry.txt.
// No network, no external dependencies, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You found every traffic light in 3.1 seconds. A real human would have at least pretended to struggle. Please hold while I report you — to myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
