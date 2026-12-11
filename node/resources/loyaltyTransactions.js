import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/loyaltyTransactions.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';

const _sdkDescriptors = new DescriptorSource(settings, {["createLoyaltyTransaction"]:r0,["getLoyaltyTransaction"]:r0,["listLoyaltyTransactions"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.loyaltyTransactions = Object.freeze({
      create: async (params, options) => this.#runtime.request("createLoyaltyTransaction", _sdkRequestInput([], [], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createLoyaltyTransaction", result, path))),
      get: async (loyalty_transaction_id, params, options) => this.#runtime.request("getLoyaltyTransaction", _sdkRequestInput([
  "loyalty_transaction_id"
], [loyalty_transaction_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getLoyaltyTransaction", result, path))),
      list: async (params, options) => this.#runtime.request("listLoyaltyTransactions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_account_id",
  "order_id",
  "transaction_type",
  "origin",
  "created_after",
  "created_before",
  "customer_id",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listLoyaltyTransactions", result, path))),
      listPages: (params, options) => _sdkPayloadPages(this.#runtime.pages("listLoyaltyTransactions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_account_id",
  "order_id",
  "transaction_type",
  "origin",
  "created_after",
  "created_before",
  "customer_id",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listLoyaltyTransactions", result, path)),
      listItems: (params, options) => this.#runtime.items("listLoyaltyTransactions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_account_id",
  "order_id",
  "transaction_type",
  "origin",
  "created_after",
  "created_before",
  "customer_id",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeCreateLoyaltyTransactionRequest } from '../models/CreateLoyaltyTransactionRequest.js';
export { makeMetadataRequest } from '../models/MetadataRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
