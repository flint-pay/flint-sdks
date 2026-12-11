import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/loyaltyPrograms.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';

const _sdkDescriptors = new DescriptorSource(settings, {["createLoyaltyProgram"]:r0,["deleteLoyaltyProgram"]:r0,["getLoyaltyProgram"]:r0,["listLoyaltyPrograms"]:r0,["updateLoyaltyProgram"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.loyaltyPrograms = Object.freeze({
      create: async (params, options) => this.#runtime.request("createLoyaltyProgram", _sdkRequestInput([], [], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createLoyaltyProgram", result, path))),
      delete: async (loyalty_program_id, params, options) => this.#runtime.request("deleteLoyaltyProgram", _sdkRequestInput([
  "loyalty_program_id"
], [loyalty_program_id], [
  "expected_version",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("deleteLoyaltyProgram", result, path))),
      get: async (loyalty_program_id, params, options) => this.#runtime.request("getLoyaltyProgram", _sdkRequestInput([
  "loyalty_program_id"
], [loyalty_program_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getLoyaltyProgram", result, path))),
      list: async (params, options) => this.#runtime.request("listLoyaltyPrograms", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listLoyaltyPrograms", result, path))),
      listPages: (params, options) => _sdkPayloadPages(this.#runtime.pages("listLoyaltyPrograms", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listLoyaltyPrograms", result, path)),
      listItems: (params, options) => this.#runtime.items("listLoyaltyPrograms", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      update: async (loyalty_program_id, params, options) => this.#runtime.request("updateLoyaltyProgram", _sdkRequestInput([
  "loyalty_program_id"
], [loyalty_program_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("updateLoyaltyProgram", result, path))),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeCreateLoyaltyProgramRequest } from '../models/CreateLoyaltyProgramRequest.js';
export { makeLoyaltyEarningRuleCreateRequest } from '../models/LoyaltyEarningRuleCreateRequest.js';
export { makeLoyaltyEarningRuleUpdateRequest } from '../models/LoyaltyEarningRuleUpdateRequest.js';
export { makeLoyaltyEarningScheduleRequest } from '../models/LoyaltyEarningScheduleRequest.js';
export { makeLoyaltyEnrollmentEarningRuleCreateRequest } from '../models/LoyaltyEnrollmentEarningRuleCreateRequest.js';
export { makeLoyaltyEnrollmentEarningRuleUpdateRequest } from '../models/LoyaltyEnrollmentEarningRuleUpdateRequest.js';
export { makeLoyaltyItemEarningRuleCreateRequest } from '../models/LoyaltyItemEarningRuleCreateRequest.js';
export { makeLoyaltyItemEarningRuleUpdateRequest } from '../models/LoyaltyItemEarningRuleUpdateRequest.js';
export { makeLoyaltyOrderEarningRuleCreateRequest } from '../models/LoyaltyOrderEarningRuleCreateRequest.js';
export { makeLoyaltyOrderEarningRuleUpdateRequest } from '../models/LoyaltyOrderEarningRuleUpdateRequest.js';
export { makeLoyaltyPointsNameRequest } from '../models/LoyaltyPointsNameRequest.js';
export { makeLoyaltySpendEarningRuleCreateRequest } from '../models/LoyaltySpendEarningRuleCreateRequest.js';
export { makeLoyaltySpendEarningRuleUpdateRequest } from '../models/LoyaltySpendEarningRuleUpdateRequest.js';
export { makeMetadataPatchRequest } from '../models/MetadataPatchRequest.js';
export { makeMetadataRequest } from '../models/MetadataRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
export { makePromotionRuleGroupRequest } from '../models/PromotionRuleGroupRequest.js';
export { makePromotionRuleRequest } from '../models/PromotionRuleRequest.js';
export { makePromotionRuleValueRequest } from '../models/PromotionRuleValueRequest.js';
export { makeUpdateLoyaltyProgramRequest } from '../models/UpdateLoyaltyProgramRequest.js';
