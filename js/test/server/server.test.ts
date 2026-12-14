import { test } from "vitest";
import { cases } from "./all.js";

for (const item of cases) test(item.name, async () => {
  await item.run();
});
