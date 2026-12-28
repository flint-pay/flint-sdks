import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { sdkVersion } from "./inputs.mjs";
import { lower, pascal, type Contract, type Operation, type Schema } from "./openapi.ts";

type Shape = Exclude<Schema, boolean>;
const shape = (s?: Schema): Shape => typeof s === "object" ? s : {};
const ref = (s: Shape) => s.$ref?.split("/").at(-1);
const quote = (s: string) => `'${s.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
const doc = (s?: string) => s?.replaceAll("*/", "* /").replace(/\s+/g, " ").trim() ?? "";
const nameOf = (s: string) => s === "Return" ? "ReturnModel" : s;
const union = (types: string[]) => [...new Set(types)].join("|") || "mixed";
const strings = (values: string[]) => `[${values.map(quote).join(", ")}]`;
const literal = (value: unknown) => typeof value === "string" ? quote(value) : String(value);
const primitive: Record<string, string> = { integer: "int", boolean: "bool", number: "int|float", string: "string", null: "null" };

function scalar(s: Shape, request: boolean) {
  if ("const" in s) return literal(s.const);
  const type = Array.isArray(s.type) ? s.type.find(t => t !== "null") : s.type;
  if (s.enum) {
    const values = s.enum.map(literal);
    if (!request || s["x-flint-enum-kind"] === "extensible") values.push(primitive[type ?? "string"] ?? "string");
    return union(values);
  }
  if (request && s.format === "date-time") return "string|\\DateTimeInterface";
  return primitive[type ?? ""] ?? "mixed";
}

function nullable(s: Shape, type: string) {
  const allowsNull = s.nullable || s["x-nullable"] || (Array.isArray(s.type) && s.type.includes("null"));
  return allowsNull && type !== "mixed" ? union([type, "null"]) : type;
}

// An inline choice may narrow outer properties, require others or forbid them.
// Merge it with the parent before writing the individual array shapes.
function variants(s: Shape): Shape[] {
  const { oneOf, ...base } = s;
  if (!oneOf || oneOf.some(branch => shape(branch).$ref)) return [s];
  return oneOf.flatMap(value => {
    const branch = shape(value);
    const properties = { ...base.properties, ...branch.properties };
    const denied = shape(branch.not);
    for (const item of denied.anyOf ?? [denied]) {
      const names = shape(item).required;
      if (names?.length === 1) delete properties[names[0]];
    }
    return variants({ ...base, ...branch, properties, required: [...base.required ?? [], ...branch.required ?? []] });
  });
}

function requestTypes(api: Contract, groups: Map<string, string[]>) {
  const aliases = new Map<string, string>();

  function type(input: Schema | undefined, parent?: string): string {
    const s = shape(input);
    const name = ref(s);
    function inner(): string {
      if (input === false) return "never";
      if (name) {
        // Cut a recursive rule at the first edge back into its group. PHPStan
        // expands aliases, so expanding even one whole cycle can be enormous.
        if (parent && groups.get(parent)?.includes(name)) return "array<string, mixed>";
        if (!aliases.has(name)) aliases.set(name, type(api.schemas[name], name));
        return name;
      }
      const child = (item: Schema) => type(item, parent);
      // A constraint on a referenced field (for example Money.amount >= 1)
      // does not replace its type or remove the other fields of the object.
      const base = s.allOf?.find(part => shape(part).$ref);
      if (base) {
        const inherited = shape(api.schemas[ref(shape(base))!]);
        const tag = inherited.discriminator;
        if (tag?.mapping) {
          const field = shape(s.properties?.[tag.propertyName]);
          const allowed = "const" in field ? [field.const] : field.enum;
          if (allowed) {
            const choices = Object.entries(tag.mapping).filter(([key]) => allowed.includes(key));
            return union(choices.map(([, path]) => child({ $ref: path })));
          }
        }
        return child(base);
      }
      if (s.oneOf?.every(item => shape(item).$ref)) return union(s.oneOf.map(child));
      if (s.anyOf) return union(s.anyOf.map(child));
      if (s.items) return `list<${child(s.items)}>`;
      if (s.properties) return union(variants(s).map(variant => {
        const fields = Object.entries(variant.properties!).filter(([, value]) => value !== false).map(([key, value]) => {
          const comment = doc(shape(value).description);
          return ` *   ${key}${variant.required?.includes(key) ? "" : "?"}: ${child(value)},${comment ? " // " + comment : ""}\n`;
        });
        return `array{\n${fields.join("")} * }`;
      }));
      if (s.type === "object" || s.additionalProperties) return `array<string, ${type(s.additionalProperties || true, parent)}>`;
      if (s.allOf?.length === 1) return child(s.allOf[0]);
      return scalar(s, true);
    }
    return nullable(s, inner());
  }

  function params(op: Operation) {
    const body = shape(op.body?.content.schema);
    if (body.$ref && !op.query.length) return type(body);
    const name = pascal(op.name) + "Params";
    const schema = body.$ref ? shape(api.schemas[ref(body)!]) : body;
    const properties = { ...schema.properties };
    const required = [...schema.required ?? []];
    for (const p of op.query) {
      properties[p.name] = { ...shape(p.schema), description: p.description };
      if (p.required) required.push(p.name);
    }
    aliases.set(name, type({ ...schema, properties, required }));
    return name;
  }
  return { params, aliases };
}

// PHP uses [] for both an empty object and an empty list. Keep only the
// container edges from the request graph, including map values and recursion.
function containers(api: Contract) {
  const nodes = new Map<string, string>();
  const inline = new Map<Shape, string>();
  function fields(s: Shape, seen = new Set<Shape>()) {
    if (seen.has(s)) return {};
    seen.add(s);
    const properties: Record<string, Schema> = {};
    for (const sub of [...s.oneOf ?? [], ...s.allOf ?? []]) {
      const name = ref(shape(sub));
      Object.assign(properties, fields(shape(name ? api.schemas[name] : sub), seen));
    }
    return { ...properties, ...s.properties };
  }
  function describe(input?: Schema): string | undefined {
    const s = shape(input);
    const name = ref(s);
    if (name) {
      if (!nodes.has(name)) {
        nodes.set(name, "[]");
        nodes.set(name, describe(api.schemas[name]) ?? "null");
      }
      return quote(name);
    }
    if (s.items) {
      const item = describe(s.items);
      return item && `[${item}]`;
    }
    if (s.anyOf) return s.anyOf.map(describe).find(Boolean);
    if (s.discriminator?.mapping) {
      const cases = Object.entries(s.discriminator.mapping).map(([tag, path]) =>
        `${quote(tag)} => ${describe({ $ref: path })}`);
      return `['@' => ${quote(s.discriminator.propertyName)}, 'cases' => [${cases.join(", ")}]]`;
    }
    if (!s.properties && s.allOf?.length === 1 && shape(s.allOf[0]).$ref) return describe(s.allOf[0]);
    if (s.properties || s.oneOf || s.allOf) {
      const existing = inline.get(s);
      if (existing) return quote(existing);
      const id = "#" + inline.size;
      if (s.oneOf) inline.set(s, id);
      const entries = Object.entries(fields(s)).flatMap(([key, value]) => {
        const child = describe(value);
        return child ? [`${quote(key)} => ${child}`] : [];
      });
      const table = `[${entries.join(", ")}]`;
      if (!s.oneOf) return table;
      nodes.set(id, table);
      return quote(id);
    }
    if (s.type === "object" || (Array.isArray(s.type) && s.type.includes("object")) || s.additionalProperties) {
      return `['*' => ${describe(s.additionalProperties) ?? "null"}]`;
    }
  }
  return { describe, nodes };
}

type Result = { type: string; build?: string };
export function writePhp(api: Contract, root = "Flint") {
  const files = new Map<string, string>();
  const containersByName = containers(api);
  const header = "<?php\n\n// Generated from Flint's OpenAPI export. Do not edit.\n\ndeclare(strict_types=1);\n\n";
  function add(path: string, source: string) {
    if (files.has(path + ".php")) throw new Error(`Duplicate PHP class ${path}`);
    files.set(path + ".php", header + `namespace ${root}${path.includes("/") ? "\\" + dirname(path) : ""};\n\n` + source);
  }

  const model = (name: string) => `\\${root}\\Model\\${nameOf(name)}`;
  const generic = `\\${root}\\FlintObject`;
  const written = new Set<string>();
  function result(input?: Schema, inlineName?: string): Result {
    const s = shape(input);
    const name = ref(s);
    const target = name ? shape(api.schemas[name]) : s;
    function read(): Result {
      if (target.items) {
        const item = result(target.items, inlineName && inlineName + "Item");
        return { type: `list<${item.type}>`, build: item.build && `[${item.build}]` };
      }
      const tag = target.discriminator;
      if (tag?.mapping) {
        const cases = Object.entries(tag.mapping).map(([key, path]) => [key, result({ $ref: path })] as const);
        return {
          type: union(cases.map(([, item]) => item.type)),
          build: `[${quote(tag.propertyName)} => [${cases.map(([key, item]) => `${quote(key)} => ${item.build ?? "null"}`).join(", ")}]]`,
        };
      }
      if (target.anyOf) {
        const values = target.anyOf.map(sub => result(sub, inlineName));
        const objects = values.filter(v => v.build);
        if (objects.length > 1) return { type: generic };
        return { type: union(values.map(value => value.type)), build: objects[0]?.build };
      }
      if (!name && target.allOf?.length === 1 && !target.properties) return result(target.allOf[0], inlineName);
      if (target.properties || target.allOf?.some(t => shape(t).$ref || shape(t).properties)) {
        const id = name ?? inlineName;
        if (!id) return { type: generic };
        if (!written.has(id)) {
          written.add(id);
          writeModel(id, target);
        }
        return { type: model(id), build: model(id) + "::class" };
      }
      if (target.oneOf) return { type: generic };
      if (target.type === "object" || target.additionalProperties) {
        const value = result(target.additionalProperties || true);
        return { type: `array<string, ${value.type}>`, build: `['*' => ${value.build ?? "null"}]` };
      }
      return { type: scalar(target, false) };
    }
    const value = read();
    return { ...value, type: nullable(s, value.type) };
  }

  function writeModel(name: string, s: Shape) {
    const properties = { ...s.properties };
    const required = new Set(s.required);
    let parent = generic;
    for (const part of s.allOf ?? []) {
      const base = shape(part);
      if (base.$ref) {
        const inherited = result(base);
        if (inherited.build?.endsWith("::class")) parent = inherited.type;
      }
      Object.assign(properties, base.properties);
      base.required?.forEach(key => required.add(key));
    }
    const docs = [], types = [], flat = [];
    for (const [key, field] of Object.entries(properties)) {
      if (field === false) continue;
      const value = result(field, name + pascal(key));
      const optional = !required.has(key) && value.type !== "mixed" && !value.type.split("|").includes("null") ? "|null" : "";
      docs.push(` * @property-read ${value.type}${optional} $${key} ${doc(shape(field).description)}`.trimEnd());
      if (value.build) types.push(`        ${quote(key)} => ${value.build},`);
      if (!optional && ["string", "int", "bool"].includes(value.type)) flat.push(`${key}: ${value.type}`);
    }
    const body = [`/**\n${docs.join("\n")}\n */`, `class ${nameOf(name)} extends ${parent}`, "{"];
    body.push(`    protected const FIELDS = ${strings(Object.keys(properties))};`);
    if (types.length) body.push("    protected const TYPES = [", ...types, "    ] + parent::TYPES;");
    if (flat.length && flat.length === docs.length && parent === generic) {
      body.push("", `    /** @return array{${flat.join(", ")}} */`, "    public function toArray(): array",
        "    {", "        return parent::toArray();", "    }");
    }
    add("Model/" + nameOf(name), [...body, "}", ""].join("\n"));
  }

  const services: string[] = [], routes: string[] = [], properties: string[] = [];
  const groups = new Map(api.requestGroups.flatMap(group => group.map(n => [n, group] as const)));
  const grouped = Map.groupBy(api.operations, op => op.resource);
  for (const [resource, ops] of grouped) {
    const service = pascal(resource);
    services.push(`        ${quote(resource)} => Service\\${service}::class,`);
    properties.push(` * @property-read Service\\${service} $${resource}`);
    const { params, aliases } = requestTypes(api, groups);
    const methods = ops.map(op => {
      const ids = op.ids.map(id => "$" + lower(pascal(id)));
      const args = ids.map(id => "string " + id);
      const docs = [doc(op.summary), ""];
      const hasParams = op.body || op.query.length > 0;
      if (hasParams) {
        docs.push(`@param ${params(op)} $params`);
        const required = op.body?.required || op.query.some(p => p.required) || op.key === "required";
        args.push(`#[\\SensitiveParameter] array $params${required ? "" : " = []"}`);
      }
      if (op.key === "required") args.push("string $idempotencyKey");
      if (op.key === "optional") args.push("?string $idempotencyKey = null");
      const schema = op.inheritedData ?? op.resultSchemas[0];
      const list = op.result === "page" || (op.result === "data" && Boolean(shape(schema).items));
      const item = result(op.pageItem ?? (list ? shape(schema).items : schema), pascal(op.id) + "Result");
      const kind = list ? "page" : op.result;
      const type = {
        url: "string", page: `\\${root}\\Page`, events: `\\${root}\\EventStream`, void: `\\${root}\\Response`,
        blob: `\\${root}\\Download`, download: `\\${root}\\Download`,
        data: generic, json: generic,
      }[kind];
      const typed = item.build?.endsWith("::class") && type === generic ? item.type : type;
      const pageData = op.pageItems ? result(schema) : undefined;
      if (list) docs.push(`@return ${type}<${item.type}${pageData ? ", " + pageData.type : ""}>`);
      else if (typed === generic && item.build && !item.build.startsWith("['*'")) docs.push(`@return ${item.type}`);
      if (kind !== "url") docs.push(`@throws \\${root}\\FlintException`);
      const route = quote(`${op.method} ${op.path}`);
      const facts = [`'kind' => ${quote(kind)}`, `'key' => ${quote(op.key)}`];
      if (!op.bearer) facts.push("'anonymous' => true");
      if (op.body) {
        facts.push(`'body' => ${quote(op.body.media)}`);
        if (op.body.required) facts.push("'required' => true");
        if (op.query.length) facts.push(`'query' => ${strings(op.query.map(p => p.name))}`);
        const objects = containersByName.describe(op.body.content.schema);
        if (objects) facts.push(`'objects' => ${objects}`);
      }
      const comma = op.query.filter(p => p.encoding === "comma").map(p => p.name);
      if (comma.length) facts.push(`'comma' => ${strings(comma)}`);
      if (pageData?.build) facts.push(`'pageData' => ${pageData.build}`);
      if (op.pageItems) facts.push(`'items' => ${quote(op.pageItems)}`);
      if (item.build && !item.build.startsWith("['*'")) facts.push(`'type' => ${item.build}`);
      if (list && op.result !== "page") facts.push("'single' => true");
      routes.push(`        ${route} => [${facts.join(", ")}],`);
      const input = !hasParams ? "null" : op.body && !op.body.required && !op.query.length
        ? `func_num_args() > ${ids.length} ? $params : null` : "$params";
      const call = [route, `[${ids.join(", ")}]`, input, op.key === "none" ? "null" : "$idempotencyKey"];
      return ["    /**", ...docs.map(line => `     * ${line}`.trimEnd()), "     */",
        `    public function ${op.name}(${args.join(", ")}): ${typed}`, "    {",
        `        return $this->api->call(${call.join(", ")});`, "    }", ""].join("\n");
    });
    const docs = [...aliases].map(([name, type]) => ` * @phpstan-type ${name} ${type}`);
    add("Service/" + service, [
      ...(docs.length ? ["/**", ...docs, " */"] : []), `final class ${service} extends \\${root}\\Core\\Service`,
      "{", methods.join("\n") + "}", "",
    ].join("\n"));
  }

  result({ $ref: "#/components/schemas/ResponseWarning" });
  const events = Object.entries(api.events).map(([event, raw]) => {
    const object = shape(shape(raw).properties?.object);
    const target = ref(object) ?? ref(shape(object.allOf?.[0]));
    const ordinary = target?.replace(/^Webhook/, "");
    const type = ordinary && api.schemas[ordinary] ? result({ $ref: "#/components/schemas/" + ordinary }) : result(object);
    return `        ${quote(event)} => ${type.build ?? "null"},`;
  });
  const releases = api.releases.map(r => `        ${quote(r.version)} => ${strings(r.affected_events?.map(e => e.event_type) ?? [])},`);
  add("Client", ["/**", ...properties, " * @property-read Webhooks $webhooks", " */",
    "final class Client extends Core\\BaseClient", "{", `    public const API_VERSION = ${quote(api.version)};`,
    `    public const SDK_VERSION = ${quote(sdkVersion)};`,
    "    protected const SERVICES = [", ...services, "    ];", "}", ""].join("\n"));
  add("Core/Routes", ["final class Routes", "{", "    public const ALL = [", ...routes, "    ];", "}", ""].join("\n"));
  add("Core/Containers", ["final class Containers", "{", "    public const TYPES = [",
    ...[...containersByName.nodes].map(([name, edges]) => `        ${quote(name)} => ${edges},`), "    ];", "}", ""].join("\n"));
  add("Core/Events", ["final class Events", "{", "    public const TYPES = [", ...events, "    ];",
    "    public const RELEASES = [", ...releases, "    ];", "}", ""].join("\n"));
  return files;
}

export function buildPhp(api: Contract, output?: string, dated = false) {
  const pkg = resolve(import.meta.dirname, "../php");
  const out = resolve(output ?? (dated ? join(pkg, ".dates", api.version) : join(pkg, "generated")));
  const root = dated ? "Flint\\V" + api.version.replaceAll("-", "") : "Flint";
  const files = writePhp(api, root);
  mkdirSync(dirname(out), { recursive: true });
  const temp = mkdtempSync(join(dirname(out), ".sdk-build-"));
  try {
    const emit = (name: string, text: string) => {
      const path = join(temp, name);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text);
    };
    for (const [name, text] of files) emit((dated ? "generated/" : "") + name, text);
    if (dated) {
      const sources = readdirSync(join(pkg, "src"), { recursive: true, encoding: "utf8" }).filter(n => n.endsWith(".php"));
      for (const file of ["autoload.php", "phpstan.neon", "composer.json", ...sources.map(n => "src/" + n)]) {
        const source = readFileSync(join(pkg, file), "utf8");
        emit(file, source.replaceAll("Flint\\", (file === "composer.json" || file === "autoload.php" ? root.replaceAll("\\", "\\\\") : root) + "\\")
          .replace("namespace Flint;", `namespace ${root};`)
          .replace('"flintpay/flint"', `"flintpay/flint-${api.version}"`));
      }
    }
    // Test and typecheck may generate concurrently. Install complete files
    // atomically so the other reader always sees a full class.
    for (const entry of readdirSync(temp, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const src = join(entry.parentPath, entry.name);
      const target = join(out, src.slice(temp.length + 1));
      mkdirSync(dirname(target), { recursive: true });
      if (!existsSync(target) || !readFileSync(target).equals(readFileSync(src))) renameSync(src, target);
    }
    // A removed or renamed schema must disappear on a subsequent build.
    const generated = dated ? join(out, "generated") : out;
    for (const dir of ["Service", "Model"]) {
      const folder = join(generated, dir);
      if (!existsSync(folder)) continue;
      for (const name of readdirSync(folder)) {
        if (/^\w+\.php$/.test(name) && !files.has(dir + "/" + name)) {
          const path = join(folder, name);
          if (readFileSync(path, "utf8").startsWith("<?php\n\n// Generated from Flint's OpenAPI export.")) rmSync(path, { force: true });
        }
      }
    }
    console.log(`Flint PHP SDK ${api.version}: ${api.operations.length} operations, ${files.size} files.`);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
