import { existsSync, readFileSync } from "node:fs";

// The public repository carries its own snapshot of the API document.
export const defaultSpec = new URL("../spec/openapi.json", import.meta.url);
export const sdkVersion = JSON.parse(readFileSync(new URL("../node/package.json", import.meta.url))).version;
