import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/imports.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';

const _sdkDescriptors = new DescriptorSource(settings, {["cancelImport"]:r0,["createImport"]:r0,["createImportEntries"]:r0,["getImport"]:r0,["listImportEntries"]:r0,["listImports"]:r0,["removeImportRecords"]:r0,["startImport"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.imports = Object.freeze({
      cancel: async (import_id, params, options) => this.#runtime.request("cancelImport", _sdkRequestInput([
  "import_id"
], [import_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("cancelImport", result, path))),
      create: async (params, options) => this.#runtime.request("createImport", _sdkRequestInput([], [], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createImport", result, path))),
      createEntries: async (import_id, params, options) => this.#runtime.request("createImportEntries", _sdkRequestInput([
  "import_id"
], [import_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createImportEntries", result, path))),
      get: async (import_id, params, options) => this.#runtime.request("getImport", _sdkRequestInput([
  "import_id"
], [import_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getImport", result, path))),
      listEntries: async (import_id, params, options) => this.#runtime.request("listImportEntries", _sdkRequestInput([
  "import_id"
], [import_id], [
  "page_size",
  "page_token",
  "status",
  "outcome",
  "removal_status",
  "key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listImportEntries", result, path))),
      listEntriesPages: (import_id, params, options) => _sdkPayloadPages(this.#runtime.pages("listImportEntries", _sdkRequestInput([
  "import_id"
], [import_id], [
  "page_size",
  "page_token",
  "status",
  "outcome",
  "removal_status",
  "key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listImportEntries", result, path)),
      listEntriesItems: (import_id, params, options) => this.#runtime.items("listImportEntries", _sdkRequestInput([
  "import_id"
], [import_id], [
  "page_size",
  "page_token",
  "status",
  "outcome",
  "removal_status",
  "key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      list: async (params, options) => this.#runtime.request("listImports", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "import_type",
  "status",
  "created_after",
  "created_before",
  "idempotency_key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listImports", result, path))),
      listPages: (params, options) => _sdkPayloadPages(this.#runtime.pages("listImports", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "import_type",
  "status",
  "created_after",
  "created_before",
  "idempotency_key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listImports", result, path)),
      listItems: (params, options) => this.#runtime.items("listImports", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "import_type",
  "status",
  "created_after",
  "created_before",
  "idempotency_key",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      removeRecords: async (import_id, params, options) => this.#runtime.request("removeImportRecords", _sdkRequestInput([
  "import_id"
], [import_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("removeImportRecords", result, path))),
      start: async (import_id, params, options) => this.#runtime.request("startImport", _sdkRequestInput([
  "import_id"
], [import_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("startImport", result, path))),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeAddressRequest } from '../models/AddressRequest.js';
export { makeCreateCustomerAddressRequest } from '../models/CreateCustomerAddressRequest.js';
export { makeCreateCustomerImportEntriesRequest } from '../models/CreateCustomerImportEntriesRequest.js';
export { makeCreateCustomerRequest } from '../models/CreateCustomerRequest.js';
export { makeCreateGiftCardImportEntriesRequest } from '../models/CreateGiftCardImportEntriesRequest.js';
export { makeCreateImportEntriesRequest } from '../models/CreateImportEntriesRequest.js';
export { makeCreateImportRequest } from '../models/CreateImportRequest.js';
export { makeCreateProductImportEntriesRequest } from '../models/CreateProductImportEntriesRequest.js';
export { makeCreateProductOptionRequest } from '../models/CreateProductOptionRequest.js';
export { makeCreateProductOptionValueRequest } from '../models/CreateProductOptionValueRequest.js';
export { makeCustomerImportEntryRequest } from '../models/CustomerImportEntryRequest.js';
export { makeCustomerOnAccountRequest } from '../models/CustomerOnAccountRequest.js';
export { makeDimensionsRequest } from '../models/DimensionsRequest.js';
export { makeDocumentTaxIDRequest } from '../models/DocumentTaxIDRequest.js';
export { makeGeneratedLicenseKeyConfigurationRequest } from '../models/GeneratedLicenseKeyConfigurationRequest.js';
export { makeGiftCardCustomAmountBoundsRequest } from '../models/GiftCardCustomAmountBoundsRequest.js';
export { makeGiftCardFundingSourceAdjustmentRequest } from '../models/GiftCardFundingSourceAdjustmentRequest.js';
export { makeGiftCardFundingSourceExternalPaymentRequest } from '../models/GiftCardFundingSourceExternalPaymentRequest.js';
export { makeGiftCardFundingSourceFlintManualPaymentRequest } from '../models/GiftCardFundingSourceFlintManualPaymentRequest.js';
export { makeGiftCardFundingSourceFlintPaymentRequest } from '../models/GiftCardFundingSourceFlintPaymentRequest.js';
export { makeGiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequest } from '../models/GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequest.js';
export { makeGiftCardFundingSourceGiftCardRefundRequest } from '../models/GiftCardFundingSourceGiftCardRefundRequest.js';
export { makeGiftCardFundingSourceImportRequest } from '../models/GiftCardFundingSourceImportRequest.js';
export { makeGiftCardFundingSourceRequest } from '../models/GiftCardFundingSourceRequest.js';
export { makeGiftCardFundingSourceStoreCreditRequest } from '../models/GiftCardFundingSourceStoreCreditRequest.js';
export { makeGiftCardImportEntryRequest } from '../models/GiftCardImportEntryRequest.js';
export { makeGiftCardNotificationRecipient } from '../models/GiftCardNotificationRecipient.js';
export { makeGiftCardProductConfigurationRequest } from '../models/GiftCardProductConfigurationRequest.js';
export { makeImageInputFile } from '../models/ImageInputFile.js';
export { makeImageInputSourceURL } from '../models/ImageInputSourceURL.js';
export { makeImageRequest } from '../models/ImageRequest.js';
export { makeImportEntryRejection } from '../models/ImportEntryRejection.js';
export { makeImportGiftCardFunding } from '../models/ImportGiftCardFunding.js';
export { makeImportGiftCardRequest } from '../models/ImportGiftCardRequest.js';
export { makeImportOpeningStockRequest } from '../models/ImportOpeningStockRequest.js';
export { makeImportProductInputOptioned } from '../models/ImportProductInputOptioned.js';
export { makeImportProductInputSimple } from '../models/ImportProductInputSimple.js';
export { makeImportProductRequest } from '../models/ImportProductRequest.js';
export { makeImportProductVariantRequest } from '../models/ImportProductVariantRequest.js';
export { makeInventoryItemCreateRequest } from '../models/InventoryItemCreateRequest.js';
export { makeLicenseKeyConfigurationRequest } from '../models/LicenseKeyConfigurationRequest.js';
export { makeMetadataRequest } from '../models/MetadataRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
export { makePoolLicenseKeyConfigurationRequest } from '../models/PoolLicenseKeyConfigurationRequest.js';
export { makeProductImportEntryRequest } from '../models/ProductImportEntryRequest.js';
export { makeProductVariantSelectedOptionRequest } from '../models/ProductVariantSelectedOptionRequest.js';
export { makeQuantityPriceBreakRequest } from '../models/QuantityPriceBreakRequest.js';
export { makeTaxIdentityPatch } from '../models/TaxIdentityPatch.js';
export { makeTaxIdentityRequest } from '../models/TaxIdentityRequest.js';
export { makeTextModifierRequest } from '../models/TextModifierRequest.js';
export { makeWeightRequest } from '../models/WeightRequest.js';
