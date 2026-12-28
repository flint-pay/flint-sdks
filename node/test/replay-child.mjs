import { readFile } from "node:fs/promises";
import Flint from "../dist/index.js";

const { call, ids, params, key } = JSON.parse(await readFile(process.argv[2]));
const [resource, method] = call.split(".");
const flint = new Flint({ baseUrl: process.argv[3], apiKey: "local-fixture" });
const { data, response } = await flint[resource][method](...ids, params, { idempotencyKey: key }).withResponse();
console.log(JSON.stringify({ data, replayed: response.replayed, key: response.idempotencyKey }));
