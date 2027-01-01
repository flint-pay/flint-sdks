export type Schema = boolean | {
  $ref?: string;
  type?: string | string[];
  format?: string;
  discriminator?: { propertyName: string; mapping?: Record<string, string> };
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  additionalProperties?: Schema;
  nullable?: boolean;
  items?: Schema;
  enum?: (string | number | boolean | null)[];
  const?: unknown;
  allOf?: Schema[];
  anyOf?: Schema[];
  oneOf?: Schema[];
  not?: Schema;
  dependentRequired?: Record<string, string[]>;
  "x-nullable"?: boolean;
  "x-flint-enum-kind"?: "closed" | "extensible";
  "x-flint-partial-of"?: string;
};
type Reference = { $ref: string };
export interface Media {
  schema?: Schema;
  example?: unknown;
  examples?: Record<string, { value?: unknown } | Reference>;
  encoding?: Record<string, unknown>;
}
type Content = Record<string, Media>;
type RequestBody = { required?: boolean; content: Content };
type Response = { content?: Content };
type Parameter = {
  in: string;
  name: string;
  required?: boolean;
  description?: string;
  schema?: Schema;
  style?: string;
  explode?: boolean;
  allowReserved?: boolean;
  allowEmptyValue?: boolean;
  content?: unknown;
};
interface Method {
  operationId: string;
  summary?: string;
  security?: Record<string, string[]>[];
  parameters?: (Parameter | Reference)[];
  requestBody?: RequestBody | Reference;
  responses: Record<string, Response | Reference>;
}
interface Release {
  version: string;
  affected_events?: { event_type: string }[];
}
export interface OpenAPI {
  paths: Record<string, Record<string, Method>>;
  webhooks: Record<string, { post: Method }>;
  components: {
    schemas: Record<string, Schema>;
    securitySchemes: Record<string, { type: string; scheme?: string }>;
  };
  "x-flint-api-version": string;
  "x-flint-api-releases": { releases: Release[] };
  "x-flint-webhooks": {
    event_payload_schemas: Record<string, Schema>;
    partner_event_payload_schemas: Record<string, Schema>;
  };
}

export interface Operation {
  id: string;
  resource: string;
  name: string;
  summary?: string;
  method: string;
  path: string;
  ids: string[];
  query: (Parameter & { encoding: "scalar" | "repeat" | "comma" })[];
  key: "none" | "optional" | "required";
  bearer: boolean;
  body?: { media: "json" | "form"; required: boolean; content: Media };
  result: "json" | "data" | "page" | "blob" | "download" | "events" | "void" | "url";
  pageItems?: string;
  pageItem?: Schema;
  responses: Media[];
  resultSchemas: Schema[];
  inheritedData?: Schema;
}

const exceptions: Record<string, string> = {
  getSubscriptionAnalytics: "analytics.getSubscriptions",
  refreshMerchantAccountSession: "merchantAccountSessions.refresh",
  getOpenAPISpec: "openapi.getSpec",
  revokeOAuthToken: "oauth.revokeToken",
  exchangeOAuthToken: "oauth.exchangeToken",
  authorizePartnerInstall: "oauth.authorizeUrl",
  listMerchantPartnerAppInstalls: "partnerAppInstalls.list",
  revokeMerchantPartnerAppInstall: "partnerAppInstalls.revoke",
  createWebhookTestEvent: "webhookEndpoints.createTestEvent",
};

export function pascal(value: string) {
  return value.split(/[-_.]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join("");
}

export function lower(value: string) {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function names(id: string, path: string) {
  if (Object.hasOwn(exceptions, id)) return exceptions[id].split(".");
  const resource = pascal(path.split("/")[2]);
  const singular = resource.replace(/ies$/, "y").replace(/(ss|x|ch)es$/, "$1").replace(/([^s])s$/, "$1");
  const noun = new RegExp(`(${resource}|${singular})(?=$|[A-Z])`);
  return [lower(resource), lower(id.replaceAll("API", "Api").replaceAll("OAuth", "Oauth").replace(noun, "")) || "get"];
}

export function resolve<T>(spec: OpenAPI, value: T | Reference): T {
  const seen = new Set<string>();
  while (value && typeof value === "object" && "$ref" in value) {
    const ref = (value as Reference).$ref;
    if (!ref.startsWith("#/") || seen.has(ref)) throw new Error(`Invalid OpenAPI reference ${ref}`);
    seen.add(ref);
    const keys = ref.slice(2).split("/").map(key => key.replaceAll("~1", "/").replaceAll("~0", "~"));
    value = keys.reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], spec) as T;
    if (!value) throw new Error(`Missing OpenAPI reference ${ref}`);
  }
  return value as T;
}

const methods = new Set(["get", "post", "patch", "put", "delete", "head", "options", "trace"]);
const bearerSchemes = new Set([
  "BearerAuth", "CheckoutSessionBearer", "CustomerSessionBearer", "InvoiceAccessTokenBearer", "QuoteAccessTokenBearer", "OnboardingSessionBearer",
]);
const headers = new Set([
  "Flint-Version", "Flint-Merchant-Id", "Flint-Mode", "Flint-Sandbox-Id", "X-Request-Id", "Idempotency-Key",
  "Last-Event-ID", "Flint-Buyer-Ip-Address", "Flint-Challenge-Token", "Flint-Gift-Card-Challenge", "Flint-Buyer-Device",
]);

const scalars = new Set(["string", "integer", "number", "boolean"]);

function isFormScalar(schema: Schema) {
  if (typeof schema !== "object" || schema.nullable || schema["x-nullable"]) return false;
  if (schema.type !== undefined) return typeof schema.type === "string" && scalars.has(schema.type);
  const values = "const" in schema ? [schema.const] : schema.enum;
  if (values) return values.every(value => scalars.has(typeof value));
  // A variant can require a field whose scalar type is declared on its base.
  return !schema.properties && !schema.items && !schema.additionalProperties && !schema.allOf && !schema.oneOf && !schema.anyOf;
}

function checkForm(spec: OpenAPI, schema: Schema, at: string, fail: (at: string, message: string) => never) {
  const visited = new Set<Schema>();
  function visit(input: Schema, location: string) {
    const resolved = resolve<Schema>(spec, input);
    if (visited.has(resolved)) return;
    visited.add(resolved);
    if (typeof resolved !== "object") return;
    if ((resolved.type !== undefined && resolved.type !== "object") || resolved.nullable || resolved["x-nullable"]) {
      fail(location, "form bodies must be flat objects");
    }
    for (const [name, field] of Object.entries(resolved.properties ?? {})) {
      const value = resolve<Schema>(spec, field);
      // False schemas forbid a property in a variant.
      if (value === false) continue;
      if (!isFormScalar(value)) {
        fail(`${location}.properties.${name}`, "form fields must be non-null scalars");
      }
    }
    if (typeof resolved.additionalProperties === "object") fail(`${location}.additionalProperties`, "unsupported form dictionary");
    for (const group of ["allOf", "oneOf", "anyOf"] as const) {
      resolved[group]?.forEach((part, index) => visit(part, `${location}.${group}.${index}`));
    }
  }
  visit(schema, at);
}

function checkBody(spec: OpenAPI, schema: Schema, at: string, fail: (at: string, message: string) => never, seen = new Set<Schema>()) {
  if (seen.has(schema) || typeof schema !== "object") return;
  seen.add(schema);
  const types = Array.isArray(schema.type) ? schema.type : schema.type ? [schema.type] : [];
  const literals = "const" in schema ? [schema.const] : schema.enum ?? [];
  if (types.some(type => type !== "object") || schema.items || schema.nullable || schema["x-nullable"] ||
      literals.some(value => !value || typeof value !== "object" || Array.isArray(value))) {
    fail(at, "request bodies must be objects");
  }
  if (schema.$ref) checkBody(spec, resolve<Schema>(spec, schema), at, fail, seen);
  for (const group of ["allOf", "oneOf", "anyOf"] as const) {
    schema[group]?.forEach((part, i) => checkBody(spec, part, `${at}.${group}.${i}`, fail, seen));
  }
}

// Keep refs symbolic. Visit the outer fields as well as any choices that
// narrow them, so a oneOf never replaces the parent object's shape.
function references(schema: Schema | undefined, visit: (name: string) => void) {
  if (typeof schema !== "object") return;
  const target = schema.$ref?.split("/").at(-1) ?? schema["x-flint-partial-of"];
  if (target) visit(target);
  for (const field of Object.values(schema.properties ?? {})) references(field, visit);
  references(schema.items, visit);
  references(schema.additionalProperties, visit);
  for (const part of [...schema.allOf ?? [], ...schema.anyOf ?? [], ...schema.oneOf ?? []]) references(part, visit);
}

// Strongly connected components in the reachable schema graph. Writers can
// stop expanding a recursive rule at any reference back into the same group.
function schemaGroups(schemas: Record<string, Schema>, roots: (Schema | undefined)[]) {
  const parents = new Map<string, string[]>();
  const order: string[] = [];
  function visit(name: string) {
    if (parents.has(name)) return;
    parents.set(name, []);
    references(schemas[name], child => {
      visit(child);
      parents.get(child)!.push(name);
    });
    order.push(name);
  }
  for (const root of roots) references(root, visit);

  const groups: string[][] = [];
  function collect(name: string, group: string[]) {
    const incoming = parents.get(name);
    if (!incoming) return;
    parents.delete(name);
    group.push(name);
    for (const parent of incoming) collect(parent, group);
  }
  for (const name of order.reverse()) {
    if (!parents.has(name)) continue;
    const group: string[] = [];
    collect(name, group);
    groups.push(group);
  }
  return groups;
}

export function read(spec: OpenAPI) {
  const version = spec["x-flint-api-version"];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(version)) throw new Error("Invalid x-flint-api-version");
  const operations: Operation[] = [];
  const seen = new Set<string>();
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [verb, method] of Object.entries(item)) {
      const id = method.operationId;
      const fail = (location: string, detail: string): never => {
        throw new Error(`${id ?? verb.toUpperCase()} ${path} at ${location}: ${detail}`);
      };
      if (!methods.has(verb) || !id) fail(verb, "unsupported path item");
      const [resource, name] = names(id, path);
      const dotted = `${resource}.${name}`;
      if (seen.has(dotted)) fail("operationId", `duplicate SDK name ${dotted}`);
      seen.add(dotted);
      const ids = [...path.matchAll(/\{(\w+)\}/g)].map(([, id]) => id);
      if (/[{}]/.test(path.replace(/\{\w+\}/g, ""))) fail("path", "unsupported path template");
      const query: Operation["query"] = [];
      const pathNames = new Set<string>();
      let key: Operation["key"] = "none";
      for (const parameter of method.parameters ?? []) {
        const p = resolve<Parameter>(spec, parameter);
        const at = `parameters.${p.in}.${p.name}`;
        const schema = resolve<Schema>(spec, p.schema ?? true);
        const type = typeof schema === "object" ? schema.type : undefined;
        if (p.content || p.allowReserved || p.allowEmptyValue) fail(at, "unsupported parameter encoding");
        if (p.in === "query") {
          if (p.style && p.style !== "form") fail(at, `unsupported style ${p.style}`);
          if (type !== "array" && type !== "string" && type !== "integer" && type !== "number" && type !== "boolean") {
            fail(at, `unsupported query type ${type}`);
          }
          if (type === "array") {
            const items = typeof schema === "object" ? resolve<Schema>(spec, schema.items ?? true) : true;
            if (typeof items !== "object" || !["string", "integer", "number", "boolean"].includes(String(items.type))) {
              fail(at, "unsupported query array item type");
            }
          }
          query.push({ ...p, encoding: type !== "array" ? "scalar" : p.explode === false ? "comma" : "repeat" });
        } else if (p.in === "path") {
          if ((p.style && p.style !== "simple") || p.explode || !p.required || type !== "string") fail(at, "unsupported path parameter");
          pathNames.add(p.name);
        } else if (p.in === "header") {
          if (!headers.has(p.name) || (p.style && p.style !== "simple") || p.explode) fail(at, "unsupported header");
          if (p.name === "Idempotency-Key") {
            if (key !== "none" || verb === "get" || type !== "string") fail(at, "unsupported idempotency class");
            key = p.required ? "required" : "optional";
          }
        } else fail(at, "unsupported parameter location");
      }
      if (ids.length !== pathNames.size || ids.some(id => !pathNames.has(id))) fail("parameters", "path template and parameters differ");
      if (method.security === undefined) fail("security", "explicit operation security is required");
      let bearer = false;
      for (const requirement of method.security ?? []) {
        const schemes = Object.entries(requirement);
        if (schemes.length > 1) fail("security", "combined credentials are unsupported");
        for (const [name, scopes] of schemes) {
          const scheme = spec.components.securitySchemes[name];
          if (!bearerSchemes.has(name) || scheme?.type !== "http" || scheme.scheme !== "bearer" || scopes.length) {
            fail(`security.${name}`, "unsupported credential");
          }
          bearer = true;
        }
      }
      let body: Operation["body"];
      if (method.requestBody) {
        const request = resolve<RequestBody>(spec, method.requestBody);
        const media = Object.keys(request.content);
        if (media.length !== 1 || !["application/json", "application/x-www-form-urlencoded"].includes(media[0])) {
          fail("requestBody.content", `unsupported media ${media.join(", ")}`);
        }
        if (verb === "get" || verb === "head") fail("requestBody", "unsupported body on a read");
        const content = request.content[media[0]];
        const location = `requestBody.content.${media[0]}`;
        if (content.encoding && Object.keys(content.encoding).length) fail(`${location}.encoding`, "unsupported body encoding");
        checkBody(spec, content.schema ?? true, `${location}.schema`, fail);
        if (media[0] === "application/x-www-form-urlencoded") checkForm(spec, content.schema ?? true, `${location}.schema`, fail);
        const schema = resolve<Schema>(spec, content.schema ?? true);
        if (typeof schema === "object" && query.some(p => Object.hasOwn(schema.properties ?? {}, p.name))) {
          fail(location, "query and body fields must have distinct names");
        }
        body = { media: media[0] === "application/json" ? "json" : "form", required: request.required === true, content };
      }
      const responses: Media[] = [];
      const resultSchemas: Schema[] = [];
      let inheritedData: Schema | undefined;
      let pageItems: string | undefined;
      let pageItem: Schema | undefined;
      const results = new Set<Operation["result"]>();
      for (const [status, raw] of Object.entries(method.responses)) {
        const { content } = resolve<Response>(spec, raw);
        if (content?.["application/json"]) responses.push(content["application/json"]);
        if (!/^[23]/.test(status)) continue;
        const media = Object.keys(content ?? {});
        if (status === "302" && id === "authorizePartnerInstall" && !media.length) results.add("url");
        else if (status === "307" && id === "getReportDownload" && !media.length) results.add("download");
        else if (!status.startsWith("2")) fail(`responses.${status}`, "unsupported redirect");
        else if (!media.length) results.add("void");
        else if (media.length !== 1) fail(`responses.${status}.content`, "multiple success media types");
        else if (media[0] === "application/pdf") results.add("blob");
        else if (media[0] === "text/event-stream") results.add("events");
        else if (media[0] === "application/json" && content) {
          const response = content["application/json"];
          const schema = resolve<Schema>(spec, response.schema ?? true);
          const props = typeof schema === "object" ? schema.properties : undefined;
          // A response can narrow data with an inline condition while its
          // allOf base supplies the named resource.
          if (typeof schema === "object" && props?.data) {
            for (const part of schema.allOf ?? []) {
              const base = resolve<Schema>(spec, part);
              if (typeof base === "object" && base.properties?.data) inheritedData = base.properties.data;
            }
          }
          if (props?.next_page_token && query.some(p => p.name === "page_token")) {
            const data = resolve<Schema>(spec, props.data);
            const entries = id === "getResourceTimeline" && typeof data === "object" ? data.properties?.entries : undefined;
            const items = entries ? resolve<Schema>(spec, entries) : data;
            if (typeof items !== "object" || items.type !== "array") fail(`responses.${status}`, "paged data must declare its item array");
            if (entries) pageItems = "entries";
            pageItem = typeof items === "object" ? items.items : undefined;
            results.add("page");
            resultSchemas.push(props.data);
          } else {
            results.add(props?.data ? "data" : "json");
            resultSchemas.push(props?.data ?? response.schema ?? true);
          }
        } else fail(`responses.${status}.content`, `unsupported media ${media[0]}`);
      }
      if (results.size !== 1) fail("responses", `incompatible success shapes ${[...results].join(", ")}`);
      operations.push({
        id, resource, name, summary: method.summary, method: verb.toUpperCase(), path, ids, query, key, bearer, body,
        result: [...results][0], pageItems, pageItem, responses, resultSchemas, inheritedData,
      });
    }
  }
  const webhook = spec["x-flint-webhooks"];
  const events = { ...webhook.event_payload_schemas, ...webhook.partner_event_payload_schemas };
  const schemas = spec.components.schemas;
  const requests = operations.flatMap(op => [op.body?.content.schema, ...op.query.map(p => p.schema)]);
  const responses = operations.flatMap(op => [...op.resultSchemas, ...op.responses.map(media => media.schema)]);
  return {
    version, operations, schemas, events,
    releases: spec["x-flint-api-releases"].releases,
    requestGroups: schemaGroups(schemas, requests),
    responseGroups: schemaGroups(schemas, [
      ...responses, ...Object.values(events),
      ...["WebhookEvent", "ResponseWarning", "ErrorEnvelope"].map(name => ({ $ref: `#/components/schemas/${name}` })),
    ]),
  };
}

export type Contract = ReturnType<typeof read>;
