import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late - my alarm clock demanded overtime pay and quit.";
writeFileSync(join(import.meta.dirname, "entry.txt"), line + "\n");
