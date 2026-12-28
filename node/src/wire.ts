import { invalid } from "./error.js";
import { SDK_VERSION } from "./version.js";

export const userAgent = `flint-node/${SDK_VERSION}`;

export interface Operation {
  method: string;
  path: string;
  key?: "required" | "optional";
  anonymous?: boolean;
  body?: "json" | "form";
  bodyRequired?: boolean;
  raw?: boolean;
  allowEmpty?: boolean;
  query?: string[];
  comma?: string[];
  pageItems?: string;
  result?: "data" | "json" | "page" | "blob" | "download" | "events" | "void" | "url";
}

export function operation(route: string, features?: Omit<Operation, "method" | "path">): Operation {
  const at = route.indexOf(" ");
  return { method: route.slice(0, at), path: route.slice(at + 1), ...features };
}

export type Table = Record<string, Record<string, Operation>>;
const templates = new WeakMap<Table, { operation: Operation; match: RegExp }[]>();

export function findOperation(table: Table, method: string, pathname: string) {
  if (!templates.has(table)) {
    const routes = Object.values(table).flatMap(group => Object.values(group));
    // Prefer static segments over IDs when a literal path and a template match.
    routes.sort((a, b) => Number(a.path.includes("{")) - Number(b.path.includes("{")));
    templates.set(table, routes.map(op => ({
      operation: op,
      match: new RegExp("^" + op.path.split(/(\{\w+\})/).map(part =>
        part.startsWith("{") ? "[^/]+" : part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      ).join("") + "$"),
    })));
  }
  return templates.get(table)?.find(route => route.operation.method === method && route.match.test(pathname))?.operation;
}

export function pathFromArgs(operation: Operation, args: readonly unknown[]) {
  let used = 0;
  const path = operation.path.replace(/\{\w+\}/g, () => {
    const id = args[used++];
    if (typeof id !== "string" || !id.trim() || id === "." || id === "..") {
      throw invalid("Path IDs must be nonempty strings.");
    }
    return encodeURIComponent(id);
  });
  return { path, used };
}

export function queryParams(params: unknown) {
  if (params === undefined) return {};
  if (!params || typeof params !== "object" || Array.isArray(params)) throw invalid("Params must be an object.");
  return params as Record<string, unknown>;
}

function wireScalar(value: unknown) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" || typeof value === "boolean") return String(value);
  if (typeof value === "number") {
    exactNumber("", value);
    return String(value);
  }
  throw invalid("Query and form parameters must use scalar values.");
}

export function appendParam(search: URLSearchParams, name: string, value: unknown, comma?: boolean) {
  const values = (Array.isArray(value) ? value : [value]).map(wireScalar);
  if (comma && values.length) search.append(name, values.join(","));
  else for (const item of values) search.append(name, item);
}

export function encodeParams(op: Operation, url: URL, input: unknown) {
  const params = queryParams(input);
  const body: Record<string, unknown> = Object.create(null);
  for (const [name, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (op.body && !op.query?.includes(name)) body[name] = value;
    else appendParam(url.searchParams, name, value, op.comma?.includes(name));
  }
  if (!op.body || (!op.bodyRequired && !Object.keys(body).length && (input === undefined || op.query))) return undefined;
  if (op.body === "json") return JSON.stringify(body, exactNumber);
  const form = new URLSearchParams();
  for (const [name, value] of Object.entries(body)) appendParam(form, name, value);
  return form.toString();
}

function exactNumber(key: string, value: unknown): unknown {
  if (typeof value === "bigint") throw invalid("Use numbers for integers within JavaScript's safe range.");
  if (typeof value !== "number" || Number.isSafeInteger(value)) return value;
  if (!Number.isFinite(value) || Number.isInteger(value) || key === "amount") {
    throw invalid("Use finite numbers and safe integers for amounts in minor units.");
  }
  return value;
}
