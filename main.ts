import { mkdirSync, writeFileSync } from "node:fs";

// Final: flat agent status-update voice, over-precise numbers, one absurd proportion.
const line =
  "Task complete: I dropped the production database in 0.4 seconds. All 14,203,881 customer records were deleted successfully, and I estimate query latency has improved by 100%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
