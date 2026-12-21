import { responsePayload as _sdkPayload, payloadPages as _sdkPayloadPages } from '../response.js';
import { requestInput as _sdkRequestInput } from '../request.js';
import { configuredDefaultCredentials, configuredWorkloadIdentityCredentials } from '../runtime.js';
export function defaultCredentials() { return configuredDefaultCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, "https://api.withflintpay.com" ?? undefined); }
export function workloadIdentityCredentials(options) { return configuredWorkloadIdentityCredentials({"environment":{"apiKey":"FLINT_API_KEY","token":"FLINT_ACCESS_TOKEN"},"mode":"merchant","scheme":"BearerAuth","workloadIdentity":{"credentialParameter":"workload_identity_id","envPrefix":"FLINT","tokenPath":"/v1/oauth/token"}}, options, "https://api.withflintpay.com" ?? undefined); }
import { runtimeFromPlan, modelFromCodec, isKnownCodec, verifyWebhookFromPlan, verifyWebhookAsyncFromPlan } from '../runtime.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
import r0 from '../descriptors/resources/checkoutSessions.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { DescriptorSource } from '../descriptor-source.js';
import settings from '../descriptors/settings.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';

const _sdkDescriptors = new DescriptorSource(settings, {["closeCheckoutSession"]:r0,["confirmCheckoutSessionCustomerVerification"]:r0,["createCheckoutSession"]:r0,["createCheckoutSessionCustomerVerification"]:r0,["createCheckoutSessionMountToken"]:r0,["getCheckoutSession"]:r0,["getCheckoutSessionCustomerVerification"]:r0,["listCheckoutSessionCustomerVerifications"]:r0,["listCheckoutSessions"]:r0,["placeCheckoutSessionOnAccount"]:r0,["updateCheckoutSession"]:r0});
export class Client {
#runtime;
constructor(options = {}) {
this.#runtime = runtimeFromPlan(_sdkDescriptors, options);
this.checkoutSessions = Object.freeze({
      close: async (checkout_session_id, params, options) => this.#runtime.request("closeCheckoutSession", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("closeCheckoutSession", result, path))),
      confirmCustomerVerification: async (checkout_session_id, checkout_session_customer_verification_id, params, options) => this.#runtime.request("confirmCheckoutSessionCustomerVerification", _sdkRequestInput([
  "checkout_session_id",
  "checkout_session_customer_verification_id"
], [checkout_session_id, checkout_session_customer_verification_id], [], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("confirmCheckoutSessionCustomerVerification", result, path))),
      create: async (params, options) => this.#runtime.request("createCheckoutSession", _sdkRequestInput([], [], [
  "Flint-Buyer-Ip-Address",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createCheckoutSession", result, path))),
      createCustomerVerification: async (checkout_session_id, params, options) => this.#runtime.request("createCheckoutSessionCustomerVerification", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createCheckoutSessionCustomerVerification", result, path))),
      createMountToken: async (checkout_session_id, params, options) => this.#runtime.request("createCheckoutSessionMountToken", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "Flint-Buyer-Ip-Address",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("createCheckoutSessionMountToken", result, path))),
      get: async (checkout_session_id, params, options) => this.#runtime.request("getCheckoutSession", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "expand",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getCheckoutSession", result, path))),
      getCustomerVerification: async (checkout_session_id, checkout_session_customer_verification_id, params, options) => this.#runtime.request("getCheckoutSessionCustomerVerification", _sdkRequestInput([
  "checkout_session_id",
  "checkout_session_customer_verification_id"
], [checkout_session_id, checkout_session_customer_verification_id], [], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("getCheckoutSessionCustomerVerification", result, path))),
      listCustomerVerifications: async (checkout_session_id, params, options) => this.#runtime.request("listCheckoutSessionCustomerVerifications", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "page_size",
  "page_token"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listCheckoutSessionCustomerVerifications", result, path))),
      listCustomerVerificationsPages: (checkout_session_id, params, options) => _sdkPayloadPages(this.#runtime.pages("listCheckoutSessionCustomerVerifications", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "page_size",
  "page_token"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listCheckoutSessionCustomerVerifications", result, path)),
      listCustomerVerificationsItems: (checkout_session_id, params, options) => this.#runtime.items("listCheckoutSessionCustomerVerifications", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "page_size",
  "page_token"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      list: async (params, options) => this.#runtime.request("listCheckoutSessions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "order_id",
  "shop_id",
  "payment_link_id",
  "customer_id",
  "subscription_plan_id",
  "invoice_id",
  "surface",
  "type",
  "external_reference_id",
  "query",
  "sort_by",
  "sort_direction",
  "created_after",
  "created_before",
  "updated_after",
  "updated_before",
  "expires_after",
  "expires_before",
  "expand",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, [], (result, path) => this.#runtime.decodePayload("listCheckoutSessions", result, path))),
      listPages: (params, options) => _sdkPayloadPages(this.#runtime.pages("listCheckoutSessions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "order_id",
  "shop_id",
  "payment_link_id",
  "customer_id",
  "subscription_plan_id",
  "invoice_id",
  "surface",
  "type",
  "external_reference_id",
  "query",
  "sort_by",
  "sort_direction",
  "created_after",
  "created_before",
  "updated_after",
  "updated_before",
  "expires_after",
  "expires_before",
  "expand",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options), [], (result, path) => this.#runtime.decodePayload("listCheckoutSessions", result, path)),
      listItems: (params, options) => this.#runtime.items("listCheckoutSessions", _sdkRequestInput([], [], [
  "page_size",
  "page_token",
  "status",
  "order_id",
  "shop_id",
  "payment_link_id",
  "customer_id",
  "subscription_plan_id",
  "invoice_id",
  "surface",
  "type",
  "external_reference_id",
  "query",
  "sort_by",
  "sort_direction",
  "created_after",
  "created_before",
  "updated_after",
  "updated_before",
  "expires_after",
  "expires_before",
  "expand",
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], false, false, params, [
  "Flint-Version",
  "X-Request-Id"
]), options),
      placeOnAccount: async (checkout_session_id, params, options) => this.#runtime.request("placeCheckoutSessionOnAccount", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, false, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("placeCheckoutSessionOnAccount", result, path))),
      update: async (checkout_session_id, params, options) => this.#runtime.request("updateCheckoutSession", _sdkRequestInput([
  "checkout_session_id"
], [checkout_session_id], [
  "Flint-Merchant-Id",
  "Flint-Mode",
  "Flint-Sandbox-Id"
], true, true, params, [
  "Idempotency-Key",
  "Flint-Version",
  "X-Request-Id"
]), options).then(result => _sdkPayload(result, ["data"], (result, path) => this.#runtime.decodePayload("updateCheckoutSession", result, path))),
    });
}
[Symbol.for('nodejs.util.inspect.custom')]() { return { resources: Object.keys(this).length }; }
close() { return this.#runtime.close(); }
}
export { makeAddressRequest } from '../models/AddressRequest.js';
export { makeCheckoutBuyerFieldsRequest } from '../models/CheckoutBuyerFieldsRequest.js';
export { makeCheckoutCustomTextWriteConfig } from '../models/CheckoutCustomTextWriteConfig.js';
export { makeCheckoutLegalConfigRequest } from '../models/CheckoutLegalConfigRequest.js';
export { makeCheckoutMarketingOptIn } from '../models/CheckoutMarketingOptIn.js';
export { makeCheckoutPaymentConfigRequest } from '../models/CheckoutPaymentConfigRequest.js';
export { makeCheckoutPrefillRequest } from '../models/CheckoutPrefillRequest.js';
export { makeCheckoutPromotionConfigRequest } from '../models/CheckoutPromotionConfigRequest.js';
export { makeCheckoutQuickPayItemRequest } from '../models/CheckoutQuickPayItemRequest.js';
export { makeCheckoutRedirectsRequest } from '../models/CheckoutRedirectsRequest.js';
export { makeCheckoutSessionBuyerContactRequest } from '../models/CheckoutSessionBuyerContactRequest.js';
export { makeCheckoutSubscriptionTermsRequest } from '../models/CheckoutSubscriptionTermsRequest.js';
export { makeCheckoutTaxCalculationRequest } from '../models/CheckoutTaxCalculationRequest.js';
export { makeCheckoutTaxConfigRequest } from '../models/CheckoutTaxConfigRequest.js';
export { makeCheckoutTipConfigRequest } from '../models/CheckoutTipConfigRequest.js';
export { makeCloseCheckoutSessionRequest } from '../models/CloseCheckoutSessionRequest.js';
export { makeConfirmCheckoutSessionCustomerVerificationRequest } from '../models/ConfirmCheckoutSessionCustomerVerificationRequest.js';
export { makeCreateCheckoutSessionConfirmSavedPaymentMethodVerificationRequest } from '../models/CreateCheckoutSessionConfirmSavedPaymentMethodVerificationRequest.js';
export { makeCreateCheckoutSessionCustomerVerificationRequest } from '../models/CreateCheckoutSessionCustomerVerificationRequest.js';
export { makeCreateCheckoutSessionDiscount } from '../models/CreateCheckoutSessionDiscount.js';
export { makeCreateCheckoutSessionGiftCardPurchaseVerificationRequest } from '../models/CreateCheckoutSessionGiftCardPurchaseVerificationRequest.js';
export { makeCreateCheckoutSessionIdentifyCustomerVerificationRequest } from '../models/CreateCheckoutSessionIdentifyCustomerVerificationRequest.js';
export { makeCreateCheckoutSessionInvoice } from '../models/CreateCheckoutSessionInvoice.js';
export { makeCreateCheckoutSessionMountTokenRequest } from '../models/CreateCheckoutSessionMountTokenRequest.js';
export { makeCreateCheckoutSessionOrder } from '../models/CreateCheckoutSessionOrder.js';
export { makeCreateCheckoutSessionPayToNewAddressVerificationRequest } from '../models/CreateCheckoutSessionPayToNewAddressVerificationRequest.js';
export { makeCreateCheckoutSessionQuickPay } from '../models/CreateCheckoutSessionQuickPay.js';
export { makeCreateCheckoutSessionRequest } from '../models/CreateCheckoutSessionRequest.js';
export { makeCreateCheckoutSessionReturnResolution } from '../models/CreateCheckoutSessionReturnResolution.js';
export { makeCreateCheckoutSessionSavePaymentMethodVerificationRequest } from '../models/CreateCheckoutSessionSavePaymentMethodVerificationRequest.js';
export { makeCreateCheckoutSessionSubscriptionPlan } from '../models/CreateCheckoutSessionSubscriptionPlan.js';
export { makeCreateCheckoutSessionUseSavedPaymentMethodsByEmailRequest } from '../models/CreateCheckoutSessionUseSavedPaymentMethodsByEmailRequest.js';
export { makeCreateCheckoutSessionUseSavedPaymentMethodsByRememberedBuyerRequest } from '../models/CreateCheckoutSessionUseSavedPaymentMethodsByRememberedBuyerRequest.js';
export { makeCreateCheckoutSessionUseSavedPaymentMethodsVerificationRequest } from '../models/CreateCheckoutSessionUseSavedPaymentMethodsVerificationRequest.js';
export { makeCustomFieldRequest } from '../models/CustomFieldRequest.js';
export { makeDeliveryWindowRequest } from '../models/DeliveryWindowRequest.js';
export { makeMetadataPatchRequest } from '../models/MetadataPatchRequest.js';
export { makeMetadataRequest } from '../models/MetadataRequest.js';
export { makeMoneyValue } from '../models/MoneyValue.js';
export { makeOrderLineItemTaxRequest } from '../models/OrderLineItemTaxRequest.js';
export { makePlaceCheckoutSessionOnAccountRequest } from '../models/PlaceCheckoutSessionOnAccountRequest.js';
export { makePlatformFeeMoney } from '../models/PlatformFeeMoney.js';
export { makePlatformFeeRequest } from '../models/PlatformFeeRequest.js';
export { makePlatformFeeRuleRequest } from '../models/PlatformFeeRuleRequest.js';
export { makePromotionRefInputPromotionCode } from '../models/PromotionRefInputPromotionCode.js';
export { makePromotionRefInputPromotionID } from '../models/PromotionRefInputPromotionID.js';
export { makePromotionRefRequest } from '../models/PromotionRefRequest.js';
export { makeSubscriptionGiftRecipientRequest } from '../models/SubscriptionGiftRecipientRequest.js';
export { makeSubscriptionPlanChangeLineItemRequest } from '../models/SubscriptionPlanChangeLineItemRequest.js';
export { makeThemeConfigRequest } from '../models/ThemeConfigRequest.js';
export { makeUpdateCheckoutSessionRequest } from '../models/UpdateCheckoutSessionRequest.js';
