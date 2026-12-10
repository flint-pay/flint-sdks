import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/loyaltyRewards.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';

const _sdkDescriptors = new DescriptorSource(settings, {["createLoyaltyReward"]:r0,["deleteLoyaltyReward"]:r0,["getLoyaltyReward"]:r0,["listLoyaltyRewards"]:r0,["updateLoyaltyReward"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.loyaltyRewards = Object.freeze({
      create: async (params, options) => this.#runtime.request("createLoyaltyReward", _sdkRequestInput([], [], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createLoyaltyReward", result, path))),
      delete: async (loyalty_reward_id, params, options) => this.#runtime.request("deleteLoyaltyReward", _sdkRequestInput([
  "loyalty_reward_id"
], [loyalty_reward_id], [
  "expected_version",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("deleteLoyaltyReward", result, path))),
      get: async (loyalty_reward_id, params, options) => this.#runtime.request("getLoyaltyReward", _sdkRequestInput([
  "loyalty_reward_id"
], [loyalty_reward_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getLoyaltyReward", result, path))),
      list: async (params, options) => this.#runtime.request("listLoyaltyRewards", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_program_id",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listLoyaltyRewards", result, path))),
      listPages: (params, options) => _sdkPayloadPages(this.#runtime.pages("listLoyaltyRewards", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_program_id",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listLoyaltyRewards", result, path)),
      listItems: (params, options) => this.#runtime.items("listLoyaltyRewards", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "loyalty_program_id",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      update: async (loyalty_reward_id, params, options) => this.#runtime.request("updateLoyaltyReward", _sdkRequestInput([
  "loyalty_reward_id"
], [loyalty_reward_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("updateLoyaltyReward", result, path))),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeCreateLoyaltyRewardRequest } from '../models/CreateLoyaltyRewardRequest.js';
export { makeLoyaltyRewardAmountOffMethodRequest } from '../models/LoyaltyRewardAmountOffMethodRequest.js';
export { makeLoyaltyRewardApplicationMethodRequest } from '../models/LoyaltyRewardApplicationMethodRequest.js';
export { makeLoyaltyRewardBuyXGetYMethodRequest } from '../models/LoyaltyRewardBuyXGetYMethodRequest.js';
export { makeLoyaltyRewardDiscountRequest } from '../models/LoyaltyRewardDiscountRequest.js';
export { makeLoyaltyRewardPercentOffMethodRequest } from '../models/LoyaltyRewardPercentOffMethodRequest.js';
export { makeMetadataPatchRequest } from '../models/MetadataPatchRequest.js';
export { makeMetadataRequest } from '../models/MetadataRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
export { makePromotionRuleGroupRequest } from '../models/PromotionRuleGroupRequest.js';
export { makePromotionRuleRequest } from '../models/PromotionRuleRequest.js';
export { makePromotionRuleValueRequest } from '../models/PromotionRuleValueRequest.js';
export { makeUpdateLoyaltyRewardRequest } from '../models/UpdateLoyaltyRewardRequest.js';
