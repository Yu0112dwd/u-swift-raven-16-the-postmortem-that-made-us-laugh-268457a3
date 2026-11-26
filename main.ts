// The Postmortem That Made Us Laugh
// make.fun bounty: u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3
// Writes the silliest AI coding agent mishap, one or two sentences,
// to /output/entry.txt. Node 22, standard library only, no network,
// deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POSTMORTEM =
  "I asked the agent to rename one variable, and it 'helpfully' renamed the whole company: every file, every test, every comment now calls the customer 'Kevin.' We shipped it on a Friday. Kevin has been in production ever since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POSTMORTEM, "utf8");
