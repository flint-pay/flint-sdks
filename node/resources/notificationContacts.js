import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/notificationContacts.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';

const _sdkDescriptors = new DescriptorSource(settings, {["createNotificationContact"]:r0,["deleteNotificationContact"]:r0,["getNotificationContact"]:r0,["listNotificationContacts"]:r0,["sendNotificationContactConfirmation"]:r0,["updateNotificationContact"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.notificationContacts = Object.freeze({
      create: async (params, options) => this.#runtime.request("createNotificationContact", _sdkRequestInput([], [], [], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createNotificationContact", result, path))),
      delete: async (notification_contact_id, params, options) => this.#runtime.request("deleteNotificationContact", _sdkRequestInput([
  "notification_contact_id"
], [notification_contact_id], [], false, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("deleteNotificationContact", result, path))),
      get: async (notification_contact_id, params, options) => this.#runtime.request("getNotificationContact", _sdkRequestInput([
  "notification_contact_id"
], [notification_contact_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getNotificationContact", result, path))),
      list: async (params, options) => this.#runtime.request("listNotificationContacts", _sdkRequestInput([], [], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listNotificationContacts", result, path))),
      sendConfirmation: async (notification_contact_id, params, options) => this.#runtime.request("sendNotificationContactConfirmation", _sdkRequestInput([
  "notification_contact_id"
], [notification_contact_id], [], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("sendNotificationContactConfirmation", result, path))),
      update: async (notification_contact_id, params, options) => this.#runtime.request("updateNotificationContact", _sdkRequestInput([
  "notification_contact_id"
], [notification_contact_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("updateNotificationContact", result, path))),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeCreateNotificationContactRequest } from '../models/CreateNotificationContactRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
export { makeSendNotificationContactConfirmationRequest } from '../models/SendNotificationContactConfirmationRequest.js';
export { makeUpdateNotificationContactRequest } from '../models/UpdateNotificationContactRequest.js';
