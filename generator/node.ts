import { lower, pascal, type Contract, type Operation, type Schema } from "./openapi.ts";

const literal = JSON.stringify;
const property = (value: string) => /^[A-Za-z_$][\w$]*$/.test(value) ? value : literal(value);
const union = (parts: string[]) => [...new Set(parts)].join(" | ") || "never";
const parens = (type: string) => `(${type})`;
const schemaName = (name: string) => name === "WebhookEvent" ? "WebhookEventRecord" : name.replace(/\W/g, "_");
const refName = (ref: string) => schemaName(ref.split("/").at(-1) ?? "");
const primitive: Record<string, string> = { integer: "number", number: "number", string: "string", boolean: "boolean", "null": "null" };

function doc(text: string | undefined, indent = "") {
  if (!text) return "";
  const lines = text.trim().replaceAll("*/", "*\\/").split("\n");
  if (lines.length === 1) return `${indent}/** ${lines[0]} */\n`;
  return `${indent}/**\n${lines.map(line => `${indent} * ${line}`).join("\n")}\n${indent} */\n`;
}

type RequestRef = (name: string) => string;

function fields(props: Record<string, Schema>, required: readonly string[], indent: string, request?: RequestRef): string {
  return Object.entries(props).map(([key, schema]) => {
    const description = typeof schema === "object" ? schema.description : undefined;
    return `${doc(description, indent)}${indent}${property(key)}${required.includes(key) ? "" : "?"}: ${typeOf(schema, indent, request)};\n`;
  }).join("");
}

export function typeOf(schema: Schema | undefined, indent = "", request?: RequestRef): string {
  if (schema === false) return "never";
  if (!schema || schema === true) return "unknown";
  const alternatives = typeof schema.type === "string" ? [schema.type] : schema.type ?? [];
  const nullable = alternatives.includes("null") || schema["x-nullable"] || schema.nullable;
  const types = alternatives.filter(type => type !== "null");
  if (schema["x-flint-partial-of"]) {
    const name = schemaName(schema["x-flint-partial-of"]);
    return `Previous<${request?.(name) ?? name}>`;
  }
  if ("const" in schema) return literal(schema.const);
  const parts: string[] = [];
  if (schema.$ref) {
    const name = refName(schema.$ref);
    parts.push(request?.(name) ?? name);
  }
  const required = schema.required ?? [];
  const props: Record<string, Schema> = { ...schema.properties };
  for (const name of required) if (!Object.hasOwn(props, name)) props[name] = true;
  if (request && typeof schema.not === "object") {
    const denied = Object.keys(schema.not).length === 1 && schema.not.anyOf ? schema.not.anyOf : [schema.not];
    for (const branch of denied) {
      if (typeof branch === "object" && Object.keys(branch).length === 1 && branch.required?.length === 1) {
        props[branch.required[0]] = false;
      }
    }
  }
  if (schema.enum) {
    const known = union(schema.enum.map(value => literal(value)));
    const extensible = !request || schema["x-flint-enum-kind"] === "extensible";
    const openType = request ? primitive[types[0]] ?? typeof schema.enum.find(value => value !== null) : "string";
    parts.push(extensible && openType && ["string", "number"].includes(openType) ? `Open<${known}, ${openType}>` : known);
  } else if (schema.properties || Object.keys(props).length) {
    parts.push(`{\n${fields(props, required, indent + "  ", request)}${indent}}`);
  } else if (types.length && !schema.$ref) {
    parts.push(union(types.map(type => {
      if (type === "array") return `${parens(typeOf(schema.items, indent, request))}[]`;
      if (type === "object") return `Record<string, ${typeOf(schema.additionalProperties || undefined, indent, request)}>`;
      return primitive[type] ?? "unknown";
    })));
  }
  if (schema.properties && typeof schema.additionalProperties === "object") {
    parts.push(`Record<string, ${typeOf(schema.additionalProperties, indent, request)}>`);
  }
  for (const sub of schema.allOf ?? []) {
    if (!request && typeof sub === "object" && sub.properties) {
      // A variant can repeat its response enum as a const. Intersecting that
      // literal with the open enum would silently close it again.
      const properties = { ...sub.properties };
      for (const [key, field] of Object.entries(properties)) {
        const outer = props[key];
        if (typeof outer === "object" && outer.enum && typeof field === "object" && typeof field.const === "string") {
          properties[key] = { enum: [field.const] };
        }
      }
      parts.push(typeOf({ ...sub, properties }, indent));
    } else parts.push(typeOf(sub, indent, request));
  }
  for (const choice of [schema.anyOf, schema.oneOf]) {
    if (!choice) continue;
    parts.push(union(choice.map(sub => typeOf(sub, indent, request))));
  }
  if (request) {
    for (const [field, dependencies] of Object.entries(schema.dependentRequired ?? {})) {
      const names = [field, ...dependencies].map(name => `${property(name)}: unknown`);
      parts.push(`{ ${property(field)}?: never } | { ${names.join("; ")} }`);
    }
  }
  if (!parts.length) return nullable && alternatives.length === 1 ? "null" : "unknown";
  const type = parts.length === 1 ? parts[0] : parts.map(parens).join(" & ");
  return nullable ? `${type} | null` : type;
}

function operationType(op: Operation, request: RequestRef) {
  const query = op.query.length ? `${pascal(op.resource)}${pascal(op.name)}${op.body ? "Query" : "Params"}` : undefined;
  const declarations = query ? `export interface ${query} {\n${fields(
    Object.fromEntries(op.query.map(p => [p.name, typeof p.schema === "object" ? { ...p.schema, description: p.description } : p.schema ?? true])),
    op.query.filter(p => p.required).map(p => p.name),
    "  ", request,
  )}}\n` : "";
  const body = op.body ? typeOf(op.body.content.schema, "  ", request) : undefined;
  const params = body && query ? `${parens(body)} & ${query}` : body ?? query ?? "NoParams";
  const required = op.body?.required || op.query.some(p => p.required);
  if (op.result === "url") return { declarations, signature: `${op.name}(params: ${params}): string;` };
  const args = [
    ...op.ids.map(id => `${lower(pascal(id))}: string`),
    required ? `params: ${params}` : op.key === "required" ? `params: ${params} | undefined` : `params?: ${params}`,
    op.key === "required" ? "options: KeyedOptions" : op.key === "optional" ? "options?: RequestOptions" : "options?: UnkeyedOptions",
  ];
  const result = union((op.inheritedData ? [op.inheritedData] : op.resultSchemas).map(schema => typeOf(schema, "  ")));
  const returns = {
    page: `List<${typeOf(op.pageItem)}, ${result}>`, data: `Result<${result}>`, json: `Result<${result}>`,
    blob: "Result<Blob>", download: "Result<Blob>", events: "Events", void: "Result<void>",
  };
  return { declarations, signature: `${op.name}(${args.join(", ")}): ${returns[op.result]};` };
}

function operationMetadata(op: Operation) {
  const metadata = {
    key: op.key === "none" ? undefined : op.key,
    anonymous: !op.bearer || undefined,
    body: op.body?.media,
    bodyRequired: op.body?.required || undefined,
    query: op.body && op.query.length ? op.query.map(p => p.name) : undefined,
    comma: op.query.some(p => p.encoding === "comma") ? op.query.filter(p => p.encoding === "comma").map(p => p.name) : undefined,
    pageItems: op.pageItems,
    result: op.result === "data" ? undefined : op.result,
  };
  return Object.values(metadata).some(value => value !== undefined) ? `, ${literal(metadata)}` : "";
}

export function writeNode(contract: Contract) {
  // TypeScript supports named references even within a recursive group.
  const responses = new Set(contract.responseGroups.flat().map(schemaName));
  const requests = new Set(contract.requestGroups.flat().map(schemaName));
  const requestRef = (name: string) => responses.has(name) ? `${name}ForRequest` : name;
  const groups = new Map<string, Operation[]>();
  for (const op of contract.operations) {
    const group = groups.get(op.resource) ?? [];
    group.push(op);
    groups.set(op.resource, group);
  }
  const bindings: string[] = [];
  const interfaces: string[] = [];
  for (const [name, operations] of groups) {
    const iface = `${pascal(name)}Resource`;
    const signatures: string[] = [];
    const members: string[] = [];
    for (const op of operations) {
      const { declarations, signature } = operationType(op, requestRef);
      interfaces.push(declarations);
      const description = [op.summary, `${op.method} ${op.path}`].filter(Boolean).join("\n");
      signatures.push(`${doc(description, "  ")}  ${signature}`);
      members.push(`    ${property(op.name)}: operation(${literal(`${op.method} ${op.path}`)}${operationMetadata(op)}),`);
    }
    interfaces.push(`export interface ${iface} {\n${signatures.join("\n")}\n}\n`);
    bindings.push(`  ${property(name)}: {\n${members.join("\n")}\n  },`);
  }
  const events = Object.entries(contract.events).map(([name, schema]) => `  ${property(name)}: ${typeOf(schema, "  ")};`);
  const eventNames = new Map<string, string[]>();
  for (const name of Object.keys(contract.events)) {
    const [resource, ...action] = name.split(".");
    const actions = eventNames.get(resource) ?? [];
    actions.push(action.join("."));
    eventNames.set(resource, actions);
  }
  const schemas = new Map(Object.entries(contract.schemas).map(([name, schema]) => [schemaName(name), schema]));
  const types = [...schemas].flatMap(([name, schema]) => {
    const description = typeof schema === "object" ? schema.description : undefined;
    const request = requests.has(name) ? typeOf(schema, "", requestRef) : undefined;
    if (request !== undefined && !responses.has(name)) return [`${doc(description)}export type ${name} = ${request};`];
    const output = `${doc(description)}export type ${name} = ${typeOf(schema)};`;
    return request === undefined ? [output] : [output, `type ${requestRef(name)} = ${request};`];
  });
  return [
    "// Generated from Flint's public OpenAPI export.",
    'import { Client, operation, bind } from "./client.js";',
    'import type { Events, KeyedOptions, List, NoParams, Open, Previous, RequestOptions, Result, UnkeyedOptions } from "./types.js";',
    'export { FlintError } from "./error.js";',
    'export type { FlintErrorFields } from "./error.js";',
    'export type { FlintOptions, RequestOptions, RawRequestOptions, ResponseInfo, Result, List, Page, Events, ServerEvent } from "./types.js";',
    'export type { HeadersLike, WebhookVerifyOptions } from "./webhooks.js";',
    ...types,
    ...interfaces,
    `export interface WebhookEventMap {\n${events.join("\n")}\n}`,
    "export type WebhookEvent<T extends keyof WebhookEventMap = keyof WebhookEventMap> = {",
    '  [K in T]: Omit<WebhookEventRecord, "event_type" | "data"> & { event_type: K; data: WebhookEventMap[K] };',
    "}[T];",
    `export const API_VERSION = ${literal(contract.version)};`,
    "export const operations = {",
    ...bindings,
    "};",
    "export class Flint extends Client<WebhookEvent> {",
    "  constructor(...args: [] | [options: FlintOptions | string]) {",
    "    super(args.length ? args[0] : {}, API_VERSION, operations, eventChanges);",
    "  }",
    ...[...groups.keys()].map(name => `  declare readonly ${property(name)}: ${pascal(name)}Resource;`),
    "}",
    "export default Flint;",
    "bind(Flint.prototype, operations);",
    // Release metadata is part of every date's export. Only boundaries with a
    // declared payload change require a read back when crossed.
    `const eventNames = ${literal(Object.fromEntries(eventNames))};`,
    "const eventChanges = {",
    '  known: new Set(Object.entries(eventNames).flatMap(([resource, actions]) => actions.map(action => resource + "." + action))),',
    `  releases: ${literal(Object.fromEntries(contract.releases.map(release => [
      release.version, (release.affected_events ?? []).map(event => event.event_type),
    ])))},`,
    "};",
    'import type { FlintOptions } from "./types.js";',
    "",
  ].join("\n");
}
