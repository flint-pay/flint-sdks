import type { BuyerCheckoutProblemResource, BuyerAction } from './types-1.js';
import type {
    BuyerOrderPaymentAttempt,
    BuyerPaymentCollection,
    BuyerRefund,
    BuyerOrderLineItemModifier,
    BuyerPaymentErrorSummary,
    BuyerOrderTaxExemption
} from './types-3.js';
import type {
    BuyerSetupCollection,
    BuyerReturnReplacementLineItemRequest,
    BuyerReturnReplacementLineItemRequestInput,
    BuyerSubscriptionPlanLineItem
} from './types-4.js';
import type {
    CheckoutBuyerContact,
    CheckoutBuyerFields,
    CheckoutCustomTextConfig,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge,
    CheckoutMerchantSupport,
    CheckoutOnAccountTerms,
    CheckoutPaymentConfig,
    CheckoutPaymentMethodSave,
    CheckoutPrefill,
    CheckoutPromotionConfig,
    CheckoutRedirects
} from './types-6.js';
import type { CheckoutSessionTax, CheckoutSubscriptionTerms, CheckoutTheme, CheckoutTipConfig } from './types-7.js';
import type { CustomField, CreditNoteLineItem, CreditNoteTaxBreakdown } from './types-16.js';
import type { Image } from './types-32.js';
import type { LegalSettings, InvoiceTip } from './types-40.js';
import type { LicenseKeyInventoryAvailability } from './types-41.js';
import type { ResponseMeta } from './types-65.js';
import type { CreateReturnEligibilityPreviewRequest, CreateReturnEligibilityPreviewRequestInput } from './types-13.js';
import type { ReturnLineItemRequest, ReturnLineItemRequestInput } from './types-66.js';
import type { ReturnResolutionLineItemRequest, ReturnResolutionLineItemRequestInput } from './types-68.js';
import type { MoneyValue, MoneyValuePreviousAttributes } from './types-46.js';
import type { TaxCurrencyConversion, TaxIdentity, TaxReverseCharge } from './types-77.js';
import type { Address } from './types-0.js';
import type { MarketingConsent } from './types-42.js';
import type { ErrorResourceReference } from './types-27.js';
import type { DeferredPromotion, DeferredPromotionPreviousAttributes } from './types-18.js';
import type { OrderSettlementAmounts, OrderSettlementAmountsPreviousAttributes } from './types-49.js';
import type { PricingAmounts, PricingAmountsPreviousAttributes } from './types-59.js';
import type { PaymentSourceSummary, PaymentSourceSummaryPreviousAttributes } from './types-56.js';
import type { SubscriptionIntervalOption } from './types-74.js';
import type { CardDetails } from './types-5.js';
import type { StripeClientSetup } from './types-72.js';
import type { FulfillmentChargeLink } from './types-28.js';
import type { FulfillmentRecipient } from './types-29.js';
import type { PickupFulfillmentDetails } from './types-57.js';
import type { ServiceFulfillmentDetails, ShipmentFulfillmentDetails } from './types-70.js';
import type { InvoiceDocumentRow, InvoiceLateFeePolicy, InvoiceDiscount, InvoiceLineItem } from './types-37.js';
import type { InvoicePaymentOptionCostComparison } from './types-38.js';
import type { InvoicePaymentTermsSnapshot, InvoiceScheduleEntry, InvoiceSettlementAmounts } from './types-39.js';
import type { OrderCharge } from './types-47.js';
import type { TaxBreakdown } from './types-76.js';
/** A session in which a buyer completes an order's payment. */
export type BuyerCheckoutSession = {
    /**
     * The payment attempt now collecting this checkout's order, the same attempt as the order's
     * active_payment_attempt. Read it to recover after losing a pay response, and resume it only
     * when is_resumable is true. Omitted when no attempt is active. Pending actions that open a
     * URL are left out; the pay response carries them. An attempt to pay an order.
     */
    "active_payment_attempt"?: BuyerOrderPaymentAttempt;
    /**
     * Contact the buyer entered in checkout before paying, saved with the session's checkout
     * credential. Separate from merchant-supplied prefill and customer_prefill from the customer
     * record. Omitted until the buyer saves or clears a field. When a checkout session payment
     * omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the
     * contact 30 days after the session ends, and when a customer linked to the session is
     * deleted. Buyer contact supplied with payment or saved during checkout.
     */
    "buyer_contact"?: CheckoutBuyerContact;
    /**
     * What checkout asks the buyer for. Address and contact requirements use your checkout
     * settings when omitted. Company name collection and marketing opt-in are off unless
     * configured here.
     */
    "buyer_fields"?: CheckoutBuyerFields;
    /**
     * Whether the order is eligible for repricing and the merchant has an active price list with
     * at least one price. This flag is independent of the buyer's email. Returned only to the
     * checkout credential. Returned only to the checkout credential; never in webhook payloads.
     */
    "can_apply_customer_prices"?: boolean;
    /**
     * Whether to offer promotion-code entry now. True only while the session is open, is not in
     * recovery, and merchant promotion policy allows codes. An explicit
     * promotion_config.codes_enabled wins; null offers entry only when this merchant has an active
     * code promotion whose schedule includes now, in the session's environment. Recomputed on each
     * read. This hint does not change code admission: checkout lifecycle, promotion_config, and
     * merchant policy still apply.
     */
    "can_apply_promotion_code": boolean;
    /**
     * Whether this open checkout can request an identify_customer email code. The order and the
     * calling credential have no customer, and email verification is available. Returned only to
     * the checkout credential. Returned only to the checkout credential; never in webhook
     * payloads.
     */
    "can_identify_customer"?: boolean;
    /**
     * Whether this credential can place the order on account now. Present when
     * payments.on_account_enabled is true. Returned only to the checkout credential; never in
     * webhook payloads.
     */
    "can_place_on_account"?: boolean;
    /**
     * Whether checkout offers the buyer the option to save the card they type for faster checkout
     * at this merchant. When true, PayOrder accepts save_payment_method: true for one newly
     * collected card. False when the merchant turned checkout.saved_payment_details off, customer
     * accounts are merchant hosted, card is not an available payment option, the checkout collects
     * an invoice, a subscription, or a return, or the checkout acts for no customer and Flint
     * cannot email the buyer a verification code. Returned only to the checkout credential; never
     * in webhook payloads.
     */
    "can_save_payment_method"?: boolean;
    /**
     * Whether the buyer can save the card they type by giving a US or Canadian mobile phone number
     * with the payment, in save_payment_method_phone on POST /v1/orders/{order_id}/pay, and
     * confirming it with a texted code after paying. True while Flint can send texts and either
     * save_payment_method_requires_verification is true, so the number replaces confirming an
     * email before paying, or the checkout acts for the customer whose email the buyer confirmed
     * with this credential, so the number joins that customer's saved details once the buyer
     * confirms it. Returned only to the checkout credential; never in webhook payloads.
     */
    "can_save_payment_method_with_phone"?: boolean;
    /**
     * Unique identifier for this checkout session, prefixed `cs_`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Questions defined for this session, in display order. Returns an empty list when there are
     * no session questions. Older stored responses and webhook payloads may omit this field.
     * maxItems: 20. [] (Value): {@link CustomField}. A question for the buyer during checkout. The
     * key identifies the answer and the array determines display order.
     */
    "custom_fields"?: Array<CustomField>;
    /**
     * The custom text this session shows in checkout. Custom text shown in checkout: an order
     * summary message and a shipping address label.
     */
    "custom_text"?: CheckoutCustomTextConfig;
    /**
     * The store's customer account, where the buyer can see this purchase and manage a
     * subscription it starts. A stable link that opens the account wherever the merchant's
     * `customer_account` settings put it; the buyer signs in there if needed. Pass it as Apple
     * Pay's `managementURL` for a subscription. Omitted from webhooks, and when the account can't
     * be resolved. Format: uri. Example: "https://example.com/receipt".
     */
    "customer_account_url"?: string;
    /**
     * The customer of the session's order. Omitted when the order has none. A checkout credential
     * issued for this session acts for this customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Contact and default addresses of the customer the checkout acts for, with the recipient name
     * on its default shipping address: the customer the merchant created the session for, or the
     * customer whose email the buyer confirmed in it. Present on GET and PATCH responses while the
     * session is open and acts for a customer. Separate from merchant-supplied prefill and
     * buyer_contact saved by the buyer. Returned only to the checkout credential; never in webhook
     * payloads. Details the buyer's checkout can prefill from the customer it acts for.
     */
    "customer_prefill"?: CheckoutCustomerPrefill;
    /**
     * Current delivery choices for Flint-owned pricing. External pricing reports
     * requires_explicit_quote; reading this field does not request a delivery quote. Omitted when
     * the session is not open, has no order, or Flint cannot read its delivery. The delivery
     * options Flint derived for a checkout as a buyer sees them: choice groups, input
     * requirements, and evaluation status.
     */
    "delivery"?: CheckoutDerivedDeliveryResource;
    /**
     * Immutable delivery method assignment captured when the checkout was created. [] (Value):
     * string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_ids": Array<string>;
    /**
     * Whether the order has at least one remaining quote-resolved fulfillment choice that must be
     * selected before payment.
     */
    "delivery_selection_required": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at"?: string;
    /**
     * The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
     * which take their deadline from the invoice. Format: int64.
     */
    "expires_in_seconds"?: number;
    /**
     * Where the buyer completes a gift card challenge for this checkout. Returned on
     * single-session reads, session create and update responses, checkout launch results, and
     * customer verification confirmation results while the session is open and can show the
     * challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results.
     * A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`.
     */
    "gift_card_challenge"?: CheckoutGiftCardChallenge;
    /**
     * Stock for order lines that use imported license keys. Returned when reading an open or
     * partially paid checkout session or launching an open session, while the order remains open
     * and has not been paid in full. Keys held for the order count as available. For each pool,
     * Flint divides available keys by the most keys any one line needs per unit, then rounds down.
     * Components of a bundle that use the same pool count together. Flint checks each pool against
     * the order's total demand. It reports the pool with the fewest purchase units within the
     * highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check
     * holds no stock. Current stock of imported license keys for a purchase. Generated keys have
     * no pool stock limit.
     */
    "inventory_availability"?: LicenseKeyInventoryAvailability;
    /**
     * ID of the invoice a session of type `invoice` collects payment for. Absent for other types.
     * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: string;
    /**
     * Whether the checkout is in its payment recovery window after its deadline. The checkout
     * credential can recover only an attempt it started. Merchant reads can also report a
     * merchant-started attempt.
     */
    "is_in_recovery": boolean;
    /**
     * The terms and policy links this session shows the buyer, and whether the buyer must accept
     * the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the
     * terms, refund policy, shipping policy, and contract.
     */
    "legal"?: LegalSettings;
    /**
     * The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and
     * webhooks omit it. An image with its URL, size, and alt text.
     */
    "merchant_icon"?: Image;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * The merchant's logo. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the
     * merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt
     * text.
     */
    "merchant_logo"?: Image;
    /**
     * The merchant's business name, which hosted checkout shows when `theme.title` is unset. Reads
     * `Merchant` when the merchant has not set a business name. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "merchant_name"?: string;
    /**
     * How the buyer can reach the merchant for help: the support email, phone, and URL the
     * merchant set. Present on GET and PATCH responses when the merchant set at least one of them.
     * Show it where your checkout tells the buyer to contact the merchant, such as an expired or
     * closed checkout, or your receipt. Returned only to the checkout credential; never in webhook
     * payloads. The merchant's support contact. Each field is omitted when the merchant has not
     * set it.
     */
    "merchant_support"?: CheckoutMerchantSupport;
    /**
     * The invoice terms shown to the buyer. Present when can_place_on_account is true. Returned
     * only to the checkout credential; never in webhook payloads. Invoice terms for an eligible
     * on-account order.
     */
    "on_account_terms"?: CheckoutOnAccountTerms;
    /**
     * The first reason this credential cannot place the order on account. Null when
     * can_place_on_account is true. Present when payments.on_account_enabled is true. Returned
     * only to the checkout credential; never in webhook payloads. Value enum:
     * "verification_required", "customer_not_approved", "payment_terms_missing",
     * "order_not_eligible", "gift_card_applied", "currency_not_supported",
     * "credit_limit_exceeded", "payment_in_progress", null.
     */
    "on_account_unavailable_reason"?: "verification_required"
        | "customer_not_approved"
        | "payment_terms_missing"
        | "order_not_eligible"
        | "gift_card_applied"
        | "currency_not_supported"
        | "credit_limit_exceeded"
        | "payment_in_progress"
        | null
        | (string & {})
        | null;
    /**
     * ID of the order the session collects payment for, fixed at creation. Absent when the session
     * has no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /** Origin of the page that renders this headless checkout. Omitted when not set. */
    "page_origin"?: string;
    /**
     * Whether at least one saved card this checkout lists would be refused for the current
     * delivery destination because the paying credential last confirmed a code more than 15
     * minutes ago. Request a code with purpose pay_to_new_address, without email or channel, and
     * confirm it with this credential before paying. A Flint wallet card can still pay to an
     * address in that wallet while this is true for a store saved card. Pickup and orders that
     * ship nothing never require this verification. Returned only to the checkout credential.
     * Returned only to the checkout credential; never in webhook payloads.
     */
    "pay_to_new_address_requires_verification"?: boolean;
    /**
     * Guidance for collecting a payment source. Checkout-credential reads include it only while
     * the session is open. Returned only to the checkout credential; never in webhook payloads.
     * What a client needs to collect payment for a buyer's order. The `stripe` field holds the
     * Stripe values.
     */
    "payment_collection"?: BuyerPaymentCollection;
    /**
     * IDs of the payment intents for the session's order. Absent when the order has none. []
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids"?: Array<string>;
    /**
     * ID of the payment link the session was started from. Absent when it was not started from a
     * payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * The current image of the payment link that opened this session. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when that link has an image; other responses
     * and webhooks omit it. An image with its URL, size, and alt text.
     */
    "payment_link_image"?: Image;
    /**
     * The card the buyer saved pending with this checkout's payment, and whether they confirmed
     * it. Present on GET and PATCH responses after a payment that paid the order in full, or that
     * was approved for the merchant to capture later, and saved a card this way. Without a number,
     * confirmation requires an emailed code. A checkout whose payment is approved stays open until
     * the capture. Returned only to the checkout credential; never in webhook payloads. A card the
     * buyer saved with this checkout's payment that waits for a code. It works for nothing until
     * the buyer confirms it with a code: request one with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose
     * confirm_saved_payment_method.
     */
    "payment_method_save"?: CheckoutPaymentMethodSave;
    /**
     * Headless sessions only. Absolute HTTPS URL on your site where Flint sends the buyer after a
     * redirect payment such as Affirm, whatever the outcome; read the session there to show the
     * result. Required when the session offers affirm. It can't contain credentials, a query
     * string, or a fragment. Query strings are deliberately excluded so credentials and provider
     * state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts http loopback URLs. Up to 2,048
     * characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     */
    "payment_return_url"?: string;
    /**
     * Configured payment options for merchant credentials; currently available payment options for
     * the checkout credential. Payment settings for a checkout: the enabled payment options and a
     * note shown with payment.
     */
    "payments"?: CheckoutPaymentConfig;
    /**
     * Contact details and addresses to fill in for the buyer, who can change them. For a customer
     * with saved addresses, Flint fills in any address you leave out, and reads include it. With
     * quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's
     * tax location. Not changed by what the buyer types; for that, read buyer_contact.
     * customer_prefill is what the checkout credential reads from the customer record.
     */
    "prefill"?: CheckoutPrefill;
    /**
     * Named conditions that affect checkout completion. Follow each problem's remediation action
     * instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means
     * another payment for the order must finish before this checkout can complete. When Flint
     * cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. [] (Value): {@link
     * BuyerCheckoutProblemResource}. A checkout problem shown to the buyer, including whether it
     * blocks completion and how to resolve it.
     */
    "problems": Array<BuyerCheckoutProblemResource>;
    /**
     * Whether automatic promotions apply to this session and whether the buyer can enter promotion
     * codes. Promotion settings for a checkout: whether automatic promotions apply and whether the
     * buyer can apply promotion codes.
     */
    "promotion_config"?: CheckoutPromotionConfig;
    /**
     * When the restricted payment-attempt recovery window ends. `null` when the session has no
     * recovery window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "recovery_expires_at"?: string | null;
    /**
     * The payment attempt in the recovery window. Only merchant reads report a merchant-started
     * attempt. Example: "opat_01KEZF7C00B5PW9F2R8A4YSH5D".
     */
    "recovery_payment_attempt_id"?: string;
    /**
     * Where hosted checkout sends the buyer. Not allowed when surface is headless; use
     * payment_return_url.
     */
    "redirects"?: CheckoutRedirects;
    /**
     * All buyer-visible refunds on this session’s order, including refunds made by the store. Uses
     * the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an
     * array, with [] when there are none, and omitted from other responses and webhooks. A failed
     * refund with failure_reason refund_abandoned could not be completed: tell the buyer to
     * contact the store to get their money back. [] (Value): {@link BuyerRefund}. Money returned
     * against a collected payment.
     */
    "refunds"?: Array<BuyerRefund>;
    /**
     * Whether saving a new card or using saved cards needs the buyer to confirm their email with a
     * code. A new card can be saved pending with the payment and confirmed on the receipt; using
     * saved cards still needs the code before paying. True when can_save_payment_method is true
     * and the checkout acts for no customer for this credential: the merchant created it without
     * one, and either the buyer has not confirmed an email with this credential, or the customer
     * whose email they confirmed has since changed that email or been deleted. A credential other
     * than the one a confirmation returned, such as the hosted checkout link opened on another
     * device, reads true. Send the code with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications. False while the checkout
     * acts for a customer, and whenever can_save_payment_method is false. Returned only to the
     * checkout credential; never in webhook payloads.
     */
    "save_payment_method_requires_verification"?: boolean;
    /**
     * What save_payment_method keeps, present when can_save_payment_method is true: card, a card
     * the buyer types into checkout. Show the save option with that payment method only. A pay
     * request that sends save_payment_method: true with Apple Pay, Google Pay, a bank account, or
     * Affirm, through a confirmation token created with setup_future_usage none, still pays, and
     * its payment attempt's payment_method_save reports not_saved. The values can grow. Returned
     * only to the checkout credential; never in webhook payloads. [] enum: "card". [] (Value):
     * string. Value enum: "card".
     */
    "save_payment_method_types"?: Array<"card" | (string & {})>;
    /**
     * Guidance for collecting a payment method to save. Checkout-credential reads include it only
     * while the session is open. Returned only to the checkout credential; never in webhook
     * payloads. Client guidance for saving a payment method on the merchant's connected account.
     */
    "setup_collection"?: BuyerSetupCollection;
    /** ID of the shop that started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". */
    "shop_id"?: string;
    /**
     * Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when
     * the merchant's agreement with Flint removes it. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "show_flint_mark"?: boolean;
    /**
     * Where the session is in its lifecycle. Only an `open` session accepts payment.
     * `terminal_reason` says why a session that is not open ended. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated".
     */
    "status": "open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | (string & {});
    /**
     * ID of the subscription plan a session of type `subscription_plan` signs the buyer up for.
     * Absent for other types. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order
     * was created, so later plan changes do not alter them. Absent when the checkout starts no
     * subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the
     * session's order was created, so later plan changes do not alter them.
     */
    "subscription_terms"?: CheckoutSubscriptionTerms;
    /**
     * ID of the session that replaced this one. Present when `terminal_reason` is `superseded`.
     * Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "superseding_checkout_session_id"?: string;
    /**
     * How the session is presented to the buyer. A hosted session has a `url` on Flint's checkout
     * page; a headless one is rendered on your own page. Value enum: "hosted", "headless".
     */
    "surface": "hosted" | "headless" | (string & {});
    /**
     * The session's tax settings. Omitted when the session sets none. Tax settings of a checkout
     * session: whether it collects tax and any tax location the merchant fixed.
     */
    "tax"?: CheckoutSessionTax;
    /**
     * Why the session ended. The checkout credential can still read its own closed or expired
     * session; every other call is refused because the session is not open. order_paid_elsewhere
     * applies only to invalidated sessions when payment succeeds or partially succeeds outside the
     * session. order_mutated applies when an edit closes or completes its order, or ends an
     * invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted
     * and headless sessions open. A session already past expires_at ends with expired before the
     * edit is applied. Value enum: "payment_succeeded", "payment_partially_succeeded", "expired",
     * "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
     * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
     * "invoice_balance_changed".
     */
    "terminal_reason"?: "payment_succeeded"
        | "payment_partially_succeeded"
        | "expired"
        | "closed_by_merchant"
        | "order_mutated"
        | "superseded"
        | "order_paid_elsewhere"
        | "invoice_paid_elsewhere"
        | "invoice_voided"
        | "invoice_uncollectible"
        | "invoice_balance_changed"
        | (string & {});
    /**
     * The theme checkout renders with: your branding settings, with the session's `title`,
     * `primary_color`, and `accent_color` over them. A session sets only those three; the other
     * fields come from branding settings. Omitted when neither sets a value. Colors, corner
     * radius, font family, and title that style a checkout, taken from the session or link theme
     * or the merchant's branding settings.
     */
    "theme"?: CheckoutTheme;
    /**
     * The tip options this session offers the buyer. Tip settings for a checkout: whether tips are
     * enabled, the percent or fixed amount options, the default tip, and custom tips.
     */
    "tip"?: CheckoutTipConfig;
    /**
     * What the session collects payment for, fixed at creation. Value enum: "order", "quick_pay",
     * "subscription_plan", "invoice", "payment_link", "shop".
     */
    "type": "order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Hosted checkout URL that carries a one-time launch credential. Send the buyer here to pay.
     * Present only for hosted sessions read with a merchant credential that can manage checkout
     * sessions. Launch results include it for hosted sessions: create, payment-link resolve, and
     * invoice and return-resolution checkout. Omitted for headless sessions.
     */
    "url"?: string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * The session returned when launching checkout. Use `url` for hosted checkout or
 * `checkout_auth_token` for headless checkout. A session in which a buyer completes an order's
 * payment.
 */
export type BuyerCheckoutSessionLaunch = ({
    /**
     * The payment attempt now collecting this checkout's order, the same attempt as the order's
     * active_payment_attempt. Read it to recover after losing a pay response, and resume it only
     * when is_resumable is true. Omitted when no attempt is active. Pending actions that open a
     * URL are left out; the pay response carries them. An attempt to pay an order.
     */
    "active_payment_attempt"?: BuyerOrderPaymentAttempt;
    /**
     * Contact the buyer entered in checkout before paying, saved with the session's checkout
     * credential. Separate from merchant-supplied prefill and customer_prefill from the customer
     * record. Omitted until the buyer saves or clears a field. When a checkout session payment
     * omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the
     * contact 30 days after the session ends, and when a customer linked to the session is
     * deleted. Buyer contact supplied with payment or saved during checkout.
     */
    "buyer_contact"?: CheckoutBuyerContact;
    /**
     * What checkout asks the buyer for. Address and contact requirements use your checkout
     * settings when omitted. Company name collection and marketing opt-in are off unless
     * configured here.
     */
    "buyer_fields"?: CheckoutBuyerFields;
    /**
     * Whether to offer promotion-code entry now. True only while the session is open, is not in
     * recovery, and merchant promotion policy allows codes. An explicit
     * promotion_config.codes_enabled wins; null offers entry only when this merchant has an active
     * code promotion whose schedule includes now, in the session's environment. Recomputed on each
     * read. This hint does not change code admission: checkout lifecycle, promotion_config, and
     * merchant policy still apply.
     */
    "can_apply_promotion_code": boolean;
    /**
     * Whether this credential can place the order on account now. Present when
     * payments.on_account_enabled is true. Returned only to the checkout credential; never in
     * webhook payloads.
     */
    "can_place_on_account"?: boolean;
    /**
     * Whether checkout offers the buyer the option to save the card they type for faster checkout
     * at this merchant. When true, PayOrder accepts save_payment_method: true for one newly
     * collected card. False when the merchant turned checkout.saved_payment_details off, customer
     * accounts are merchant hosted, card is not an available payment option, the checkout collects
     * an invoice, a subscription, or a return, or the checkout acts for no customer and Flint
     * cannot email the buyer a verification code. Returned only to the checkout credential; never
     * in webhook payloads.
     */
    "can_save_payment_method"?: boolean;
    /**
     * Whether the buyer can save the card they type by giving a US or Canadian mobile phone number
     * with the payment, in save_payment_method_phone on POST /v1/orders/{order_id}/pay, and
     * confirming it with a texted code after paying. True while Flint can send texts and either
     * save_payment_method_requires_verification is true, so the number replaces confirming an
     * email before paying, or the checkout acts for the customer whose email the buyer confirmed
     * with this credential, so the number joins that customer's saved details once the buyer
     * confirms it. Returned only to the checkout credential; never in webhook payloads.
     */
    "can_save_payment_method_with_phone"?: boolean;
    /**
     * Unique identifier for this checkout session, prefixed `cs_`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Questions defined for this session, in display order. Returns an empty list when there are
     * no session questions. Older stored responses and webhook payloads may omit this field.
     * maxItems: 20. [] (Value): {@link CustomField}. A question for the buyer during checkout. The
     * key identifies the answer and the array determines display order.
     */
    "custom_fields"?: Array<CustomField>;
    /**
     * The custom text this session shows in checkout. Custom text shown in checkout: an order
     * summary message and a shipping address label.
     */
    "custom_text"?: CheckoutCustomTextConfig;
    /**
     * The store's customer account, where the buyer can see this purchase and manage a
     * subscription it starts. A stable link that opens the account wherever the merchant's
     * `customer_account` settings put it; the buyer signs in there if needed. Pass it as Apple
     * Pay's `managementURL` for a subscription. Omitted from webhooks, and when the account can't
     * be resolved. Format: uri. Example: "https://example.com/receipt".
     */
    "customer_account_url"?: string;
    /**
     * The customer of the session's order. Omitted when the order has none. A checkout credential
     * issued for this session acts for this customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Contact and default addresses of the customer the checkout acts for, with the recipient name
     * on its default shipping address: the customer the merchant created the session for, or the
     * customer whose email the buyer confirmed in it. Present on GET and PATCH responses while the
     * session is open and acts for a customer. Separate from merchant-supplied prefill and
     * buyer_contact saved by the buyer. Returned only to the checkout credential; never in webhook
     * payloads. Details the buyer's checkout can prefill from the customer it acts for.
     */
    "customer_prefill"?: CheckoutCustomerPrefill;
    /**
     * Current delivery choices for Flint-owned pricing. External pricing reports
     * requires_explicit_quote; reading this field does not request a delivery quote. Omitted when
     * the session is not open, has no order, or Flint cannot read its delivery. The delivery
     * options Flint derived for a checkout as a buyer sees them: choice groups, input
     * requirements, and evaluation status.
     */
    "delivery"?: CheckoutDerivedDeliveryResource;
    /**
     * Immutable delivery method assignment captured when the checkout was created. [] (Value):
     * string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_ids": Array<string>;
    /**
     * Whether the order has at least one remaining quote-resolved fulfillment choice that must be
     * selected before payment.
     */
    "delivery_selection_required": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at"?: string;
    /**
     * The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
     * which take their deadline from the invoice. Format: int64.
     */
    "expires_in_seconds"?: number;
    /**
     * Where the buyer completes a gift card challenge for this checkout. Returned on
     * single-session reads, session create and update responses, checkout launch results, and
     * customer verification confirmation results while the session is open and can show the
     * challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results.
     * A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`.
     */
    "gift_card_challenge"?: CheckoutGiftCardChallenge;
    /**
     * Stock for order lines that use imported license keys. Returned when reading an open or
     * partially paid checkout session or launching an open session, while the order remains open
     * and has not been paid in full. Keys held for the order count as available. For each pool,
     * Flint divides available keys by the most keys any one line needs per unit, then rounds down.
     * Components of a bundle that use the same pool count together. Flint checks each pool against
     * the order's total demand. It reports the pool with the fewest purchase units within the
     * highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check
     * holds no stock. Current stock of imported license keys for a purchase. Generated keys have
     * no pool stock limit.
     */
    "inventory_availability"?: LicenseKeyInventoryAvailability;
    /**
     * ID of the invoice a session of type `invoice` collects payment for. Absent for other types.
     * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: string;
    /**
     * Whether the checkout is in its payment recovery window after its deadline. The checkout
     * credential can recover only an attempt it started. Merchant reads can also report a
     * merchant-started attempt.
     */
    "is_in_recovery": boolean;
    /**
     * The terms and policy links this session shows the buyer, and whether the buyer must accept
     * the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the
     * terms, refund policy, shipping policy, and contract.
     */
    "legal"?: LegalSettings;
    /**
     * The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and
     * webhooks omit it. An image with its URL, size, and alt text.
     */
    "merchant_icon"?: Image;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * The merchant's logo. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the
     * merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt
     * text.
     */
    "merchant_logo"?: Image;
    /**
     * The merchant's business name, which hosted checkout shows when `theme.title` is unset. Reads
     * `Merchant` when the merchant has not set a business name. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "merchant_name"?: string;
    /**
     * How the buyer can reach the merchant for help: the support email, phone, and URL the
     * merchant set. Present on GET and PATCH responses when the merchant set at least one of them.
     * Show it where your checkout tells the buyer to contact the merchant, such as an expired or
     * closed checkout, or your receipt. Returned only to the checkout credential; never in webhook
     * payloads. The merchant's support contact. Each field is omitted when the merchant has not
     * set it.
     */
    "merchant_support"?: CheckoutMerchantSupport;
    /**
     * The invoice terms shown to the buyer. Present when can_place_on_account is true. Returned
     * only to the checkout credential; never in webhook payloads. Invoice terms for an eligible
     * on-account order.
     */
    "on_account_terms"?: CheckoutOnAccountTerms;
    /**
     * The first reason this credential cannot place the order on account. Null when
     * can_place_on_account is true. Present when payments.on_account_enabled is true. Returned
     * only to the checkout credential; never in webhook payloads. Value enum:
     * "verification_required", "customer_not_approved", "payment_terms_missing",
     * "order_not_eligible", "gift_card_applied", "currency_not_supported",
     * "credit_limit_exceeded", "payment_in_progress", null.
     */
    "on_account_unavailable_reason"?: "verification_required"
        | "customer_not_approved"
        | "payment_terms_missing"
        | "order_not_eligible"
        | "gift_card_applied"
        | "currency_not_supported"
        | "credit_limit_exceeded"
        | "payment_in_progress"
        | null
        | (string & {})
        | null;
    /**
     * ID of the order the session collects payment for, fixed at creation. Absent when the session
     * has no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /** Origin of the page that renders this headless checkout. Omitted when not set. */
    "page_origin"?: string;
    /**
     * Whether at least one saved card this checkout lists would be refused for the current
     * delivery destination because the paying credential last confirmed a code more than 15
     * minutes ago. Request a code with purpose pay_to_new_address, without email or channel, and
     * confirm it with this credential before paying. A Flint wallet card can still pay to an
     * address in that wallet while this is true for a store saved card. Pickup and orders that
     * ship nothing never require this verification. Returned only to the checkout credential.
     * Returned only to the checkout credential; never in webhook payloads.
     */
    "pay_to_new_address_requires_verification"?: boolean;
    /**
     * Guidance for collecting a payment source. Checkout-credential reads include it only while
     * the session is open. Returned only to the checkout credential; never in webhook payloads.
     * What a client needs to collect payment for a buyer's order. The `stripe` field holds the
     * Stripe values.
     */
    "payment_collection"?: BuyerPaymentCollection;
    /**
     * IDs of the payment intents for the session's order. Absent when the order has none. []
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids"?: Array<string>;
    /**
     * ID of the payment link the session was started from. Absent when it was not started from a
     * payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * The current image of the payment link that opened this session. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when that link has an image; other responses
     * and webhooks omit it. An image with its URL, size, and alt text.
     */
    "payment_link_image"?: Image;
    /**
     * The card the buyer saved pending with this checkout's payment, and whether they confirmed
     * it. Present on GET and PATCH responses after a payment that paid the order in full, or that
     * was approved for the merchant to capture later, and saved a card this way. Without a number,
     * confirmation requires an emailed code. A checkout whose payment is approved stays open until
     * the capture. Returned only to the checkout credential; never in webhook payloads. A card the
     * buyer saved with this checkout's payment that waits for a code. It works for nothing until
     * the buyer confirms it with a code: request one with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose
     * confirm_saved_payment_method.
     */
    "payment_method_save"?: CheckoutPaymentMethodSave;
    /**
     * Headless sessions only. Absolute HTTPS URL on your site where Flint sends the buyer after a
     * redirect payment such as Affirm, whatever the outcome; read the session there to show the
     * result. Required when the session offers affirm. It can't contain credentials, a query
     * string, or a fragment. Query strings are deliberately excluded so credentials and provider
     * state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts http loopback URLs. Up to 2,048
     * characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     */
    "payment_return_url"?: string;
    /**
     * Configured payment options for merchant credentials; currently available payment options for
     * the checkout credential. Payment settings for a checkout: the enabled payment options and a
     * note shown with payment.
     */
    "payments"?: CheckoutPaymentConfig;
    /**
     * Contact details and addresses to fill in for the buyer, who can change them. For a customer
     * with saved addresses, Flint fills in any address you leave out, and reads include it. With
     * quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's
     * tax location. Not changed by what the buyer types; for that, read buyer_contact.
     * customer_prefill is what the checkout credential reads from the customer record.
     */
    "prefill"?: CheckoutPrefill;
    /**
     * Named conditions that affect checkout completion. Follow each problem's remediation action
     * instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means
     * another payment for the order must finish before this checkout can complete. When Flint
     * cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. [] (Value): {@link
     * BuyerCheckoutProblemResource}. A checkout problem shown to the buyer, including whether it
     * blocks completion and how to resolve it.
     */
    "problems": Array<BuyerCheckoutProblemResource>;
    /**
     * Whether automatic promotions apply to this session and whether the buyer can enter promotion
     * codes. Promotion settings for a checkout: whether automatic promotions apply and whether the
     * buyer can apply promotion codes.
     */
    "promotion_config"?: CheckoutPromotionConfig;
    /**
     * When the restricted payment-attempt recovery window ends. `null` when the session has no
     * recovery window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "recovery_expires_at"?: string | null;
    /**
     * The payment attempt in the recovery window. Only merchant reads report a merchant-started
     * attempt. Example: "opat_01KEZF7C00B5PW9F2R8A4YSH5D".
     */
    "recovery_payment_attempt_id"?: string;
    /**
     * Where hosted checkout sends the buyer. Not allowed when surface is headless; use
     * payment_return_url.
     */
    "redirects"?: CheckoutRedirects;
    /**
     * All buyer-visible refunds on this session’s order, including refunds made by the store. Uses
     * the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an
     * array, with [] when there are none, and omitted from other responses and webhooks. A failed
     * refund with failure_reason refund_abandoned could not be completed: tell the buyer to
     * contact the store to get their money back. [] (Value): {@link BuyerRefund}. Money returned
     * against a collected payment.
     */
    "refunds"?: Array<BuyerRefund>;
    /**
     * Whether saving a new card or using saved cards needs the buyer to confirm their email with a
     * code. A new card can be saved pending with the payment and confirmed on the receipt; using
     * saved cards still needs the code before paying. True when can_save_payment_method is true
     * and the checkout acts for no customer for this credential: the merchant created it without
     * one, and either the buyer has not confirmed an email with this credential, or the customer
     * whose email they confirmed has since changed that email or been deleted. A credential other
     * than the one a confirmation returned, such as the hosted checkout link opened on another
     * device, reads true. Send the code with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications. False while the checkout
     * acts for a customer, and whenever can_save_payment_method is false. Returned only to the
     * checkout credential; never in webhook payloads.
     */
    "save_payment_method_requires_verification"?: boolean;
    /**
     * What save_payment_method keeps, present when can_save_payment_method is true: card, a card
     * the buyer types into checkout. Show the save option with that payment method only. A pay
     * request that sends save_payment_method: true with Apple Pay, Google Pay, a bank account, or
     * Affirm, through a confirmation token created with setup_future_usage none, still pays, and
     * its payment attempt's payment_method_save reports not_saved. The values can grow. Returned
     * only to the checkout credential; never in webhook payloads. [] enum: "card". [] (Value):
     * string. Value enum: "card".
     */
    "save_payment_method_types"?: Array<"card" | (string & {})>;
    /**
     * Guidance for collecting a payment method to save. Checkout-credential reads include it only
     * while the session is open. Returned only to the checkout credential; never in webhook
     * payloads. Client guidance for saving a payment method on the merchant's connected account.
     */
    "setup_collection"?: BuyerSetupCollection;
    /** ID of the shop that started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". */
    "shop_id"?: string;
    /**
     * Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when
     * the merchant's agreement with Flint removes it. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "show_flint_mark"?: boolean;
    /**
     * Where the session is in its lifecycle. Only an `open` session accepts payment.
     * `terminal_reason` says why a session that is not open ended. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated".
     */
    "status": "open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | (string & {});
    /**
     * ID of the subscription plan a session of type `subscription_plan` signs the buyer up for.
     * Absent for other types. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order
     * was created, so later plan changes do not alter them. Absent when the checkout starts no
     * subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the
     * session's order was created, so later plan changes do not alter them.
     */
    "subscription_terms"?: CheckoutSubscriptionTerms;
    /**
     * ID of the session that replaced this one. Present when `terminal_reason` is `superseded`.
     * Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "superseding_checkout_session_id"?: string;
    /**
     * How the session is presented to the buyer. A hosted session has a `url` on Flint's checkout
     * page; a headless one is rendered on your own page. Value enum: "hosted", "headless".
     */
    "surface": "hosted" | "headless" | (string & {});
    /**
     * The session's tax settings. Omitted when the session sets none. Tax settings of a checkout
     * session: whether it collects tax and any tax location the merchant fixed.
     */
    "tax"?: CheckoutSessionTax;
    /**
     * Why the session ended. The checkout credential can still read its own closed or expired
     * session; every other call is refused because the session is not open. order_paid_elsewhere
     * applies only to invalidated sessions when payment succeeds or partially succeeds outside the
     * session. order_mutated applies when an edit closes or completes its order, or ends an
     * invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted
     * and headless sessions open. A session already past expires_at ends with expired before the
     * edit is applied. Value enum: "payment_succeeded", "payment_partially_succeeded", "expired",
     * "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
     * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
     * "invoice_balance_changed".
     */
    "terminal_reason"?: "payment_succeeded"
        | "payment_partially_succeeded"
        | "expired"
        | "closed_by_merchant"
        | "order_mutated"
        | "superseded"
        | "order_paid_elsewhere"
        | "invoice_paid_elsewhere"
        | "invoice_voided"
        | "invoice_uncollectible"
        | "invoice_balance_changed"
        | (string & {});
    /**
     * The theme checkout renders with: your branding settings, with the session's `title`,
     * `primary_color`, and `accent_color` over them. A session sets only those three; the other
     * fields come from branding settings. Omitted when neither sets a value. Colors, corner
     * radius, font family, and title that style a checkout, taken from the session or link theme
     * or the merchant's branding settings.
     */
    "theme"?: CheckoutTheme;
    /**
     * The tip options this session offers the buyer. Tip settings for a checkout: whether tips are
     * enabled, the percent or fixed amount options, the default tip, and custom tips.
     */
    "tip"?: CheckoutTipConfig;
    /**
     * What this launch collects. A return balance launch reports `return_resolution`. Later reads
     * and checkout session events report `order` for that session. Value enum: "order",
     * "quick_pay", "subscription_plan", "invoice", "payment_link", "shop", "return_resolution".
     */
    "type": "order"
        | "quick_pay"
        | "subscription_plan"
        | "invoice"
        | "payment_link"
        | "shop"
        | "return_resolution"
        | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Hosted checkout URL with a one-time launch credential. Send the buyer here to pay. Omitted
     * when the session is headless or another credential replays the request.
     */
    "url"?: string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
})
    & ({
    /**
     * Headless checkout credential. Send it as Authorization: Bearer <checkout_auth_token>.
     * Omitted when the session is hosted or another credential replays the request.
     */
    "checkout_auth_token"?: string;
    /**
     * One-time identity token returned only when a successful code confirmation remembered the
     * buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards.
     * minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token"?: string;
});
/** A response containing `BuyerCheckoutSessionLaunch` data. */
export type BuyerCheckoutSessionLaunchResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The session returned
     * when launching checkout. Use `url` for hosted checkout or `checkout_auth_token` for headless
     * checkout. A session in which a buyer completes an order's payment.
     */
    "data": BuyerCheckoutSessionLaunch;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * The checkout session with any newly issued checkout credential. Hosted launches return url
 * without checkout_auth_token. Headless launches return checkout_auth_token without url. Customer
 * binding confirmation returns its newly issued credential for either surface. A session in which
 * a buyer completes an order's payment.
 */
export type BuyerCheckoutSessionWithSecret = (Exclude<BuyerCheckoutSession & object, readonly unknown[]>)
    & ({
    /**
     * Checkout credential. Send it as Authorization: Bearer <checkout_auth_token>. Present on
     * headless checkout launch and customer binding confirmation. Omitted on hosted checkout
     * launch and when a saved-card confirmation keeps the current credential.
     */
    "checkout_auth_token"?: string;
    /**
     * One-time identity token returned only when a successful code confirmation remembered the
     * buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards.
     * minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token"?: string;
});
/** The request body for: Preview Return eligibility or resolution amounts for the current buyer. */
export type BuyerCreateReturnPreviewRequest = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility"?: CreateReturnEligibilityPreviewRequest;
    /** Which preview to run. Value enum: "eligibility", "resolution". */
    "mode": "eligibility" | "resolution" | (string & {});
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution"?: BuyerCreateReturnResolutionPreviewRequest;
})
    & ((Exclude<BuyerCreateReturnPreviewRequestEligibility & object, readonly unknown[]>)
    | (Exclude<BuyerCreateReturnPreviewRequestResolution & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The `eligibility` variant of `BuyerCreateReturnPreviewRequest`. */
export type BuyerCreateReturnPreviewRequestEligibility = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility": CreateReturnEligibilityPreviewRequest;
    /** Which preview to run. Value enum: "eligibility". */
    "mode": "eligibility" | (string & {});
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution"?: BuyerCreateReturnResolutionPreviewRequest;
})
    & (({
    /** Which preview to run. Value enum: "eligibility". */
    "mode": unknown;
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility": CreateReturnEligibilityPreviewRequest;
}));
/** The `eligibility` variant of `BuyerCreateReturnPreviewRequest`. */
export type BuyerCreateReturnPreviewRequestEligibilityInput = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility": CreateReturnEligibilityPreviewRequestInput;
    /** Which preview to run. Value enum: "eligibility". */
    "mode": "eligibility";
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution"?: BuyerCreateReturnResolutionPreviewRequestInput;
})
    & (({
    /** Which preview to run. Value enum: "eligibility". */
    "mode": "eligibility";
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility": CreateReturnEligibilityPreviewRequestInput;
})
    & ({
    "resolution"?: never;
}));
/** The request body for: Preview Return eligibility or resolution amounts for the current buyer. */
export type BuyerCreateReturnPreviewRequestInput = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility"?: CreateReturnEligibilityPreviewRequestInput;
    /** Which preview to run. Value enum: "eligibility", "resolution". */
    "mode": "eligibility" | "resolution";
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution"?: BuyerCreateReturnResolutionPreviewRequestInput;
})
    & ((Exclude<BuyerCreateReturnPreviewRequestEligibilityInput & object, readonly unknown[]>)
    | (Exclude<BuyerCreateReturnPreviewRequestResolutionInput & object, readonly unknown[]>));
/** The `resolution` variant of `BuyerCreateReturnPreviewRequest`. */
export type BuyerCreateReturnPreviewRequestResolution = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility"?: CreateReturnEligibilityPreviewRequest;
    /** Which preview to run. Value enum: "resolution". */
    "mode": "resolution" | (string & {});
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution": BuyerCreateReturnResolutionPreviewRequest;
})
    & (({
    /** Which preview to run. Value enum: "resolution". */
    "mode": unknown;
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution": BuyerCreateReturnResolutionPreviewRequest;
}));
/** The `resolution` variant of `BuyerCreateReturnPreviewRequest`. */
export type BuyerCreateReturnPreviewRequestResolutionInput = ({
    /**
     * The eligibility check. Present when `mode` is `eligibility`. A request to preview which
     * items of an order can be returned, given an order and a selection.
     */
    "eligibility"?: CreateReturnEligibilityPreviewRequestInput;
    /** Which preview to run. Value enum: "resolution". */
    "mode": "resolution";
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution": BuyerCreateReturnResolutionPreviewRequestInput;
})
    & (({
    /** Which preview to run. Value enum: "resolution". */
    "mode": "resolution";
    /**
     * The priced resolution. Present when `mode` is `resolution`. The buyer's proposed resolution
     * type, returned quantities, and replacement items to preview for a Return.
     */
    "resolution": BuyerCreateReturnResolutionPreviewRequestInput;
})
    & ({
    "eligibility"?: never;
}));
/** The request body for: Create a Return for the current buyer. */
export type BuyerCreateReturnRequest = {
    /**
     * The lines to check or return, each naming an order line item. minItems: 1. maxItems: 100. []
     * (Value): {@link ReturnLineItemRequest}. An order line item to return, with the quantity,
     * return reason, and optionally a note and the resolution the buyer wants.
     */
    "line_items": Array<ReturnLineItemRequest>;
    /**
     * ID of the Order to return items from. minLength: 1. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
};
/** The request body for: Create a Return for the current buyer. */
export type BuyerCreateReturnRequestInput = {
    /**
     * The lines to check or return, each naming an order line item. minItems: 1. maxItems: 100. []
     * (Value): {@link ReturnLineItemRequestInput}. An order line item to return, with the
     * quantity, return reason, and optionally a note and the resolution the buyer wants.
     */
    "line_items": Array<ReturnLineItemRequestInput>;
    /**
     * ID of the Order to return items from. minLength: 1. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
};
/**
 * The buyer's proposed resolution type, returned quantities, and replacement items to preview for
 * a Return.
 */
export type BuyerCreateReturnResolutionPreviewRequest = ({
    /**
     * Return lines and quantities to cover, up to 100. Not allowed on a correction. minItems: 1.
     * [] (Value): {@link ReturnResolutionLineItemRequest}. A return line and quantity to include
     * in a return resolution.
     */
    "line_items": Array<ReturnResolutionLineItemRequest>;
    /**
     * Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`. []
     * (Value): {@link BuyerReturnReplacementLineItemRequest}. A catalog variant or bundle and
     * quantity the buyer requests as a replacement in a Return resolution preview.
     */
    "replacement_line_items"?: Array<BuyerReturnReplacementLineItemRequest>;
    /**
     * The proposed resolution type. For store_credit, send a nonempty line_items list and omit
     * replacement_line_items. Value enum: "refund", "exchange", "replacement",
     * "no_monetary_action", "store_credit".
     */
    "resolution_type": "refund" | "exchange" | "replacement" | "no_monetary_action" | "store_credit" | (string & {});
    /**
     * ID of the Return the resolution is for. minLength: 1. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id": string;
});
/**
 * The buyer's proposed resolution type, returned quantities, and replacement items to preview for
 * a Return.
 */
export type BuyerCreateReturnResolutionPreviewRequestInput = ({
    /**
     * Return lines and quantities to cover, up to 100. Not allowed on a correction. minItems: 1.
     * [] (Value): {@link ReturnResolutionLineItemRequestInput}. A return line and quantity to
     * include in a return resolution.
     */
    "line_items": Array<ReturnResolutionLineItemRequestInput>;
    /**
     * Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`. []
     * (Value): {@link BuyerReturnReplacementLineItemRequestInput}. A catalog variant or bundle and
     * quantity the buyer requests as a replacement in a Return resolution preview.
     */
    "replacement_line_items"?: Array<BuyerReturnReplacementLineItemRequestInput>;
    /**
     * The proposed resolution type. For store_credit, send a nonempty line_items list and omit
     * replacement_line_items. Value enum: "refund", "exchange", "replacement",
     * "no_monetary_action", "store_credit".
     */
    "resolution_type": "refund" | "exchange" | "replacement" | "no_monetary_action" | "store_credit";
    /**
     * ID of the Return the resolution is for. minLength: 1. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id": string;
});
/**
 * The buyer-visible view of a credit note. Drafts are never returned, and how much credit is left
 * to allocate is omitted.
 */
export type BuyerCreditNote = {
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes. anyOf[1]
     * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
     * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for
     * an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other
     * IDs do not change tax treatment. Tax IDs are an owned collection in display order; replacing
     * the array requires the parent's expected_version. Existing entries retain their
     * document_tax_id; omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value):
     * null.
     */
    "buyer_tax_identity": ((TaxIdentity) | (null));
    /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
    "credit_note_id": string;
    /** Assigned at issue and stable from then on. Absent while the credit note is a draft. */
    "credit_note_number": string;
    /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /** When the credit note was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "issued_at": string;
    /**
     * Status of the latest refund requested through this credit note. Absent when the note has no
     * requested refund. Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     */
    "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
    /**
     * Itemized corrections against frozen invoice lines. Amount and quantity corrections share
     * each source line's remaining value, discount, and tax across issued credit notes that have
     * not been voided. Drafts reserve no credit. [] (Value): {@link CreditNoteLineItem}. One
     * correction calculated from the frozen invoice line's remaining billed value, discount, and
     * tax. The source line's inclusive or additive tax mode is preserved. Current catalog prices
     * and tax settings do not affect the correction. Stored issued values are never recalculated
     * by a read.
     */
    "line_items": Array<CreditNoteLineItem>;
    /** Free text shown on the credit note. Null when none was set. */
    "memo": string | null;
    /**
     * Credit reserved by linked refunds that have not resolved yet. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "pending_refund_money": MoneyValue;
    /**
     * Why the invoice is being corrected. Shown on the credit note document. Value enum:
     * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
     */
    "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
    /**
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured. anyOf[1] (Value): {@link
     * TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit notes. Flint
     * does not verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
     * destination to its tax provider, which can apply a reverse charge; other IDs do not change
     * tax treatment. Tax IDs are an owned collection in display order; replacing the array
     * requires the parent's expected_version. Existing entries retain their document_tax_id; omit
     * an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "seller_tax_identity": ((TaxIdentity) | (null));
    /**
     * issued once it is numbered and frozen, voided once withdrawn. Value enum: "issued",
     * "voided".
     */
    "status": "issued" | "voided" | (string & {});
    /**
     * Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns.
     * Empty when no frozen tax rows match the corrections. [] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line.
     */
    "tax_breakdowns": Array<CreditNoteTaxBreakdown>;
    /**
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. [] (Value): {@link TaxCurrencyConversion}. VAT on
     * an issued document converted into the currency of the country whose VAT is charged.
     */
    "tax_currency_conversions": Array<TaxCurrencyConversion>;
    /**
     * The face value of the credit note, the sum of its lines. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /**
     * When the credit note was voided. Absent unless its status is voided. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "voided_at"?: string;
};
/** A page of `BuyerCreditNote` objects. */
export type BuyerCreditNoteListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerCreditNote}. The buyer-visible view of a credit note. Drafts are never returned, and
     * how much credit is left to allocate is omitted.
     */
    "data": Array<BuyerCreditNote>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `BuyerCreditNote` data. */
export type BuyerCreditNoteResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The buyer-visible view
     * of a credit note. Drafts are never returned, and how much credit is left to allocate is
     * omitted.
     */
    "data": BuyerCreditNote;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A merchant's customer profile. */
export type BuyerCustomer = {
    /**
     * The customer's default billing address: a copy of the saved address marked
     * is_default_billing. Read-only; change it with is_default_billing through /v1/me/addresses.
     * `null` when no saved address is the billing default. anyOf[1] (Value): {@link Address}. A
     * postal address. Every address has country. Addresses Flint checked as complete (customer and
     * saved addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country. anyOf[2] (Value):
     * null.
     */
    "billing_address": ((Address) | (null));
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * ID of the customer's default off-session payment method. Existing subscriptions keep their
     * own payment_method_id when the default changes. `null` when none is set. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "default_payment_method_id": string | null;
    /**
     * Customer email. `null` when the customer has none. Unique among the environment's customers.
     */
    "email": string | null;
    /**
     * Current consent to receive the merchant’s marketing email. Absent until a grant is recorded.
     * A withdrawal retains the grant evidence. The buyer's recorded consent to receive marketing
     * email at a specific address.
     */
    "marketing_consent"?: MarketingConsent;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /** Customer name. `null` when none is set. */
    "name": string | null;
    /**
     * `flint` for a customer created in Flint, or `imported` for a customer imported from your
     * payment provider account. Value enum: "flint", "provider_dashboard", "imported".
     */
    "origin": "flint" | "provider_dashboard" | "imported" | (string & {});
    /** Customer phone number. `null` when none is set. */
    "phone": string | null;
    /**
     * The customer's default shipping address: a copy of the saved address marked
     * is_default_shipping. Read-only; change it with is_default_shipping through /v1/me/addresses.
     * `null` when no saved address is the shipping default. anyOf[1] (Value): {@link Address}. A
     * postal address. Every address has country. Addresses Flint checked as complete (customer and
     * saved addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country. anyOf[2] (Value):
     * null.
     */
    "shipping_address": ((Address) | (null));
    /**
     * Where the customer is in the deletion lifecycle. Value enum: "active",
     * "deletion_processing", "deleted".
     */
    "status": "active" | "deletion_processing" | "deleted" | (string & {});
    /** `null` when the caller is a customer session, which never sees the tax identity. */
    "tax_identity": null;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A request to delete a customer's personal information. */
export type BuyerCustomerDeletionRequest = {
    /**
     * Total resources currently preventing approval, including resources beyond the
     * blocking_resources cap. Present only for pending_review, including zero when nothing blocks
     * approval. Computed at read time using the same rule as approval. Format: int64. minimum: 0.
     */
    "blocking_resource_count"?: number;
    /**
     * Resources currently preventing approval, computed when the request is read. Present only for
     * pending_review, including an empty array when nothing blocks approval. Uses the same
     * references as RESOURCE_IN_USE: non-canceled subscriptions and active or pending payment
     * methods, ordered by resource_type then resource_id, capped at 25 of each type. List the
     * customer's subscriptions and payment methods for the remaining resources when
     * blocking_resource_count exceeds this array's length. Approval rechecks the blockers;
     * cancel_subscriptions and remove_payment_methods can clear the matching resources before
     * erasure. [] (Value): {@link ErrorResourceReference}. A reference to a public resource named
     * in an error, with its type, ID, and current status when available.
     */
    "blocking_resources"?: Array<ErrorResourceReference>;
    /**
     * Subscription IDs whose immediate cancellation completed for this request, sorted by ID.
     * Empty when none have completed. Read the request again while processing to see progress. []
     * (Value): string. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "canceled_subscription_ids": Array<string>;
    /**
     * Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status.
     * Example: "cdel_01KEZF7C009P94WEXW5RMRFXAY".
     */
    "customer_deletion_request_id": string;
    /** ID of the customer the request would erase. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * Time of the most recent approve or reject decision. `null` when the request is
     * pending_review or when a pre-existing decision time cannot be determined. Approval sets this
     * before asynchronous erasure finishes; retry approval sets it again. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "decided_at": string | null;
    /**
     * Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null`
     * when no reason was provided or the customer's personal data has since been erased.
     */
    "decision_reason": string | null;
    /**
     * Payment method IDs whose archival completed for this request, sorted by ID. Empty when none
     * have completed. Read the request again while processing to see progress. [] (Value): string.
     * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "removed_payment_method_ids": Array<string>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "requested_at": string;
    /**
     * Who opened the request: buyer from the buyer account, or merchant on the buyer's behalf.
     * `null` when the source of a pre-existing request cannot be determined. Value enum: "buyer",
     * "merchant", null.
     */
    "requested_by": "buyer" | "merchant" | null | (string & {}) | null;
    /**
     * Unlike decided_at, which records the merchant's decision, this is the time of the most
     * recent resolved outcome: rejected, completed, or failed. Absent while pending_review or
     * processing. Cleared when a failed request is approved again. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "resolved_at"?: string;
    /**
     * Requested time plus one calendar month in UTC, clamped to the last day of that month. This
     * is the deadline for responding to the buyer's request. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "response_due_at": string;
    /**
     * What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes,
     * payments, and refunds stay for accounting, tax, and disputes, without the customer's email
     * address or phone number. Issued invoices and credit notes keep the buyer name, billing
     * address, and tax ID they were issued with, because tax law requires them. Orders keep the
     * delivery recipient's name and address. Contact copies created while deletion is finishing
     * are erased within minutes, with another check about 24 hours later. Value enum:
     * "retain_required_commerce_records".
     */
    "retention_policy": "retain_required_commerce_records" | (string & {});
    /**
     * Where the request is in review and erasure. Value enum: "pending_review", "processing",
     * "completed", "rejected", "failed".
     */
    "status": "pending_review" | "processing" | "completed" | "rejected" | "failed" | (string & {});
};
/** A page of tracked customer deletion requests. */
export type BuyerCustomerDeletionRequestListResponse = {
    /**
     * Deletion requests matching the supplied filters, in the published list order. [] (Value):
     * {@link BuyerCustomerDeletionRequest}. A request to delete a customer's personal information.
     */
    "data": Array<BuyerCustomerDeletionRequest>;
    /**
     * Metadata about this response, including warnings when present. Metadata returned with a
     * response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any
     * warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque cursor to pass as page_token to fetch the next page. Omitted when no more results
     * remain.
     */
    "next_page_token"?: string;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A tracked deletion request and metadata about the API response. */
export type BuyerCustomerDeletionRequestResponse = {
    /**
     * The tracked request to review and erase this customer's personal data. A request to delete a
     * customer's personal information.
     */
    "data": BuyerCustomerDeletionRequest;
    /**
     * Metadata about this response, including idempotency replay and warnings when present.
     * Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent
     * request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `BuyerCustomer` data. */
export type BuyerCustomerResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A merchant's customer
     * profile.
     */
    "data": BuyerCustomer;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * A credential for the /v1/me routes that acts as one customer. By default it can read and change
 * the customer's account and commerce data, including saved payment methods and account deletion
 * requests. Explicit capabilities or access-link resource grants narrow that authority.
 */
export type BuyerCustomerSession = {
    /**
     * Granted operation capabilities. Default sessions report the full capability catalog. Refresh
     * never widens an explicit grant. [] (Value): string.
     */
    "capabilities": Array<string>;
    /** When the session was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** ID of the customer the session acts as. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * ID of this session. Use it to tell sessions apart; it is not a credential. Example:
     * "cses_01KEZF7C00FBVRP25FZTW7KWZV".
     */
    "customer_session_id": string;
    /**
     * When the current secret stops authenticating account calls. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /** When the refresh token expires. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "refresh_token_expires_at": string;
    /**
     * When the session was first revoked. Present exactly when status is revoked. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "revoked_at"?: string;
    /**
     * active means the session can be refreshed and its secret works until expires_at; revoked
     * means none of its credentials work. Value enum: "active", "revoked".
     */
    "status": "active" | "revoked" | (string & {});
};
/** A customer session's state without its authentication credentials. */
export type BuyerCustomerSessionResponse = {
    /**
     * The customer session, including its status and credential expiry times. A credential for the
     * /v1/me routes that acts as one customer. By default it can read and change the customer's
     * account and commerce data, including saved payment methods and account deletion requests.
     * Explicit capabilities or access-link resource grants narrow that authority.
     */
    "data": BuyerCustomerSession;
    /**
     * Metadata about this response, including idempotency replay and warnings when present.
     * Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent
     * request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * ID of this API request. Include it when asking Flint to investigate the response. maxLength:
     * 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * Buyer-facing details of a local delivery fulfillment: courier, timing, and tracking. Some fields
 * are omitted for credentials that don't act for the verified customer.
 */
export type BuyerDeliveryFulfillmentDetails = {
    /** Carrier responsible for the local delivery. */
    "carrier"?: string;
    /**
     * Time at which the courier collected the order. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "courier_pickup_at"?: string;
    /**
     * Width of the promised courier pickup window, from 0 to 86400 seconds. Format: int64.
     * minimum: 0. maximum: 86400.
     */
    "courier_pickup_window_duration_seconds"?: number;
    /** Delivery network or merchant fleet provider handling the job. maxLength: 255. */
    "courier_provider_name"?: string;
    /** Buyer-safe support number for the courier or merchant fleet. maxLength: 30. */
    "courier_support_phone"?: string;
    /**
     * When the items were delivered, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "delivered_at"?: string;
    /**
     * Time by which the order should be delivered. Passing it does not change status or emit an
     * event automatically; the merchant decides how to follow up. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "delivery_due_at"?: string;
    /**
     * When the delivery was dispatched, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "dispatched_at"?: string;
    /**
     * Driver-facing notes for the final handoff. Omitted for a checkout session credential that
     * doesn't act for the customer the buyer verified. maxLength: 2048.
     */
    "dropoff_notes"?: string;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified.
     */
    "instructions"?: string;
    /**
     * Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential
     * that doesn't act for the customer the buyer verified.
     */
    "no_contact"?: boolean;
    /**
     * Expected preparation time before courier pickup, from 0 to 86400 seconds. Format: int64.
     * minimum: 0. maximum: 86400.
     */
    "prep_time_duration_seconds"?: number;
    /**
     * Time at which the order became ready for courier pickup. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ready_at"?: string;
    /** Timezone used to display the local delivery window. Uses an IANA time zone name. */
    "timezone"?: string;
    /**
     * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     */
    "tracking_url"?: string;
    /**
     * End of the promised delivery window, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "window_end_at"?: string;
    /**
     * Start of the promised delivery window, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "window_start_at"?: string;
};
/**
 * Buyer-facing details of a digital fulfillment: when it was delivered and the download link,
 * which is `null` once the buyer no longer has download access.
 */
export type BuyerDigitalFulfillmentDetails = {
    /**
     * When the digital goods were delivered, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "delivered_at"?: string;
    /**
     * URL where the buyer can access the delivered digital goods. Omitted when the merchant hasn't
     * set one. `null` when the buyer no longer has download access, for example after the covered
     * lines are refunded.
     */
    "delivery_url"?: string | null;
};
/**
 * Nested child of Customer. A request to change this customer's sign-in email. Only one request
 * can be pending per customer.
 */
export type BuyerEmailChangeRequest = {
    /**
     * When a person canceled this request or a newer request replaced it. Null when it has not
     * been canceled or replaced. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "canceled_at": string | null;
    /**
     * When the customer email changed. Null when the request has not been confirmed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "confirmed_at": string | null;
    /** When Flint recorded the request. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Whether the customer must also confirm a code sent to their current address. False for
     * requests started by store staff or integrations.
     */
    "current_email_confirmation_required": boolean;
    /**
     * Flint ID of the customer whose email would change. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Flint ID of this customer's email change request. Example:
     * "cecr_01KEZF7C00B8VJX4M828K0430H".
     */
    "email_change_request_id": string;
    /**
     * When the request expires if it has not been confirmed or canceled. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /**
     * Returned only by confirm, to customer sessions that can access cards saved with Flint after
     * a live email-code sign-in at a Flint-hosted account. Omitted when the previous email had no
     * saved cards. Never returned to merchant credentials. Value enum: "moved", "kept",
     * "new_email_has_wallet".
     */
    "flint_wallet_outcome"?: "moved" | "kept" | "new_email_has_wallet" | (string & {});
    /**
     * The proposed email address. Null when the request is confirmed, canceled, or expired.
     * Format: email. Example: "buyer@example.com".
     */
    "new_email": string | null;
    /** Who started this email change request. Value enum: "buyer", "merchant", "integration". */
    "requested_by": "buyer" | "merchant" | "integration" | (string & {});
    /**
     * The request's current confirmation state. Value enum: "pending", "confirmed", "canceled",
     * "expired".
     */
    "status": "pending" | "confirmed" | "canceled" | "expired" | (string & {});
};
/** A page of `BuyerEmailChangeRequest` objects. */
export type BuyerEmailChangeRequestListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerEmailChangeRequest}. Nested child of Customer. A request to change this customer's
     * sign-in email. Only one request can be pending per customer.
     */
    "data": Array<BuyerEmailChangeRequest>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `BuyerEmailChangeRequest` data. */
export type BuyerEmailChangeRequestResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Nested child of
     * Customer. A request to change this customer's sign-in email. Only one request can be pending
     * per customer.
     */
    "data": BuyerEmailChangeRequest;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * Guidance for recovering from a payment error: whether and how to retry (`retry`), and optional
 * next steps.
 */
export type BuyerErrorRemediation = {
    /** What to change or check before attempting the operation again. */
    "next_steps"?: string;
    /**
     * Whether sending this request again can succeed, and how. It depends only on code and
     * details[0].reason; the errors reference lists the value for each. Value enum:
     * "same_request", "after_refresh", "none".
     */
    "retry": "same_request" | "after_refresh" | "none" | (string & {});
};
/**
 * An order summary in a buyer response, with order status and totals. Recorded buyer contact is
 * omitted.
 */
export type BuyerExpandedOrderSummary = {
    /**
     * When the order last closed. Present exactly when status is closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "closed_at"?: string;
    /**
     * Why the order closed. Present exactly when status is closed. Flint returns other for an
     * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
     * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
     * "return_resolution_canceled", "other".
     */
    "closed_reason"?: "invoice_voided"
        | "paid"
        | "closed_by_merchant"
        | "checkout_expired"
        | "written_off"
        | "superseded"
        | "return_resolution_canceled"
        | "other"
        | (string & {});
    /**
     * When the order was created, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at"?: string;
    /**
     * Customer associated with the order, when one is set. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Promotions accepted at subscription signup. They attach when the subscription is provisioned
     * and first discount its first charged cycle. They do not discount this order and are separate
     * from discounts and order totals. Always present; empty when no promotions are deferred. []
     * (Value): {@link DeferredPromotion}. A promotion accepted at subscription signup for the
     * subscription's first charged cycle. It does not discount the signup order.
     */
    "deferred_promotions": Array<DeferredPromotion>;
    /**
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed".
     */
    "fulfillment_status"?: "not_fulfilled"
        | "partially_fulfilled"
        | "fulfilled"
        | "canceled"
        | "not_applicable"
        | "closed"
        | (string & {});
    /**
     * ID of the delivery selection that governs this order. Null when no selection governs the
     * order. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     */
    "governing_delivery_selection_id": string | null;
    /**
     * Whether the order is on payment terms: its invoice is issued, has a balance, and was due
     * after the day it was issued. It follows the invoice, so it changes without advancing the
     * order's `version`. `false` for an order with no invoice, a draft or voided invoice, an
     * invoice due on receipt, and an invoice that is paid, credited or written off.
     */
    "is_on_payment_terms"?: boolean;
    /** Stable identifier of the expanded order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** Human-readable order number for receipts and merchant reference. */
    "order_number"?: string;
    /**
     * When the current paid state began, including a final capture that releases the remaining
     * balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "paid_at": string | null;
    /**
     * Payment intents associated with the order. [] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids"?: Array<string>;
    /**
     * Collection progress. Reversing a recorded invoice payment can move this back to unpaid or
     * partially_paid. An invoice write-off also completes collection without receiving the
     * written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     */
    "payment_status": "unpaid" | "partially_paid" | "paid" | (string & {});
    /**
     * Order totals before accounting for collected payments and refunds. The money totals for an
     * order or invoice: subtotal, discounts, charges, tax, requested tip, and total.
     */
    "pricing_amounts": PricingAmounts;
    /**
     * Refund progress for collected money. Refunds with `reason` `payment_returned` return money
     * the order never received and don't count. Value enum: "none", "partially_refunded",
     * "refunded".
     */
    "refund_status": "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Payments, refunds, credits, and amounts still owed for the order. The bill settlement
     * amounts plus order overpayments, settled tips, debt discharged by final capture, and value
     * order edits removed. Money collected, returned, waived, and still owed on a bill.
     */
    "settlement_amounts": OrderSettlementAmounts;
    /**
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed".
     */
    "status": "open" | "closed" | (string & {});
    /**
     * When the order was last updated, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
};
export type BuyerExpandedOrderSummaryPreviousAttributes = {
    /**
     * When the order last closed. Present exactly when status is closed. anyOf[1] (Value): string.
     * When the order last closed. Present exactly when status is closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "closed_at"?: ((string) | (null));
    /**
     * Why the order closed. Present exactly when status is closed. Flint returns other for an
     * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
     * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
     * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order closed.
     * Present exactly when status is closed. Flint returns other for an unrecognized reason and
     * may add new values. Value enum: "invoice_voided", "paid", "closed_by_merchant",
     * "checkout_expired", "written_off", "superseded", "return_resolution_canceled", "other".
     * anyOf[2] (Value): null.
     */
    "closed_reason"?: (("invoice_voided"
        | "paid"
        | "closed_by_merchant"
        | "checkout_expired"
        | "written_off"
        | "superseded"
        | "return_resolution_canceled"
        | "other"
        | (string & {}))
        | (null));
    /**
     * When the order was created, in RFC3339 format. anyOf[1] (Value): string. When the order was
     * created, in RFC3339 format. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
     * (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Customer associated with the order, when one is set. anyOf[1] (Value): string. Customer
     * associated with the order, when one is set. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Promotions accepted at subscription signup. They attach when the subscription is provisioned
     * and first discount its first charged cycle. They do not discount this order and are separate
     * from discounts and order totals. Always present; empty when no promotions are deferred.
     * anyOf[1] (Value): Array of {@link DeferredPromotionPreviousAttributes}. Promotions accepted
     * at subscription signup. They attach when the subscription is provisioned and first discount
     * its first charged cycle. They do not discount this order and are separate from discounts and
     * order totals. Always present; empty when no promotions are deferred. anyOf[1][] (Value):
     * {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
    /**
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". anyOf[1] (Value): string. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". anyOf[2] (Value): null.
     */
    "fulfillment_status"?: (("not_fulfilled"
        | "partially_fulfilled"
        | "fulfilled"
        | "canceled"
        | "not_applicable"
        | "closed"
        | (string & {}))
        | (null));
    /**
     * ID of the delivery selection that governs this order. Null when no selection governs the
     * order. anyOf[1] (Value): string. ID of the delivery selection that governs this order. Null
     * when no selection governs the order. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2]
     * (Value): null.
     */
    "governing_delivery_selection_id"?: ((string) | (null));
    /**
     * Whether the order is on payment terms: its invoice is issued, has a balance, and was due
     * after the day it was issued. It follows the invoice, so it changes without advancing the
     * order's `version`. `false` for an order with no invoice, a draft or voided invoice, an
     * invoice due on receipt, and an invoice that is paid, credited or written off. anyOf[1]
     * (Value): boolean. Whether the order is on payment terms: its invoice is issued, has a
     * balance, and was due after the day it was issued. It follows the invoice, so it changes
     * without advancing the order's `version`. `false` for an order with no invoice, a draft or
     * voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written
     * off. anyOf[2] (Value): null.
     */
    "is_on_payment_terms"?: ((boolean) | (null));
    /**
     * Stable identifier of the expanded order. anyOf[1] (Value): string. Stable identifier of the
     * expanded order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * Human-readable order number for receipts and merchant reference. anyOf[1] (Value): string.
     * Human-readable order number for receipts and merchant reference. anyOf[2] (Value): null.
     */
    "order_number"?: ((string) | (null));
    /**
     * When the current paid state began, including a final capture that releases the remaining
     * balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. anyOf[1] (Value): string. When the current paid state began, including a final
     * capture that releases the remaining balance. A reversal that reopens the order clears this
     * timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was
     * written off without being paid. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
     * (Value): null.
     */
    "paid_at"?: ((string) | (null));
    /**
     * Payment intents associated with the order. anyOf[1] (Value): Array of string. Payment
     * intents associated with the order. anyOf[1][] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
     */
    "payment_intent_ids"?: ((Array<string>) | (null));
    /**
     * Collection progress. Reversing a recorded invoice payment can move this back to unpaid or
     * partially_paid. An invoice write-off also completes collection without receiving the
     * written-off amount. Value enum: "unpaid", "partially_paid", "paid". anyOf[1] (Value):
     * string. Collection progress. Reversing a recorded invoice payment can move this back to
     * unpaid or partially_paid. An invoice write-off also completes collection without receiving
     * the written-off amount. Value enum: "unpaid", "partially_paid", "paid". anyOf[2] (Value):
     * null.
     */
    "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
    /**
     * Order totals before accounting for collected payments and refunds. anyOf[1] (Value): {@link
     * PricingAmountsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
    /**
     * Refund progress for collected money. Refunds with `reason` `payment_returned` return money
     * the order never received and don't count. Value enum: "none", "partially_refunded",
     * "refunded". anyOf[1] (Value): string. Refund progress for collected money. Refunds with
     * `reason` `payment_returned` return money the order never received and don't count. Value
     * enum: "none", "partially_refunded", "refunded". anyOf[2] (Value): null.
     */
    "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
    /**
     * Payments, refunds, credits, and amounts still owed for the order. anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
    /**
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". anyOf[1] (Value): string. Whether the order still accepts changes
     * and new payments. An order closed as paid reopens if reversing a recorded invoice payment
     * leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata
     * or note edits continue on a closed order. Value enum: "open", "closed". anyOf[2] (Value):
     * null.
     */
    "status"?: (("open" | "closed" | (string & {})) | (null));
    /**
     * When the order was last updated, in RFC3339 format. anyOf[1] (Value): string. When the order
     * was last updated, in RFC3339 format. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * anyOf[2] (Value): null.
     */
    "updated_at"?: ((string) | (null));
};
/**
 * A package on a buyer's fulfillment, with its carrier, status, tracking details, and timestamps.
 * Buyer credentials get no supported actions.
 */
export type BuyerExpandedPackageSummary = {
    /** Carrier transporting the package. */
    "carrier"?: string;
    /**
     * When the package was created, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at"?: string;
    /**
     * When the package was delivered, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "delivered_at"?: string;
    /**
     * When the carrier or merchant expects this package to arrive. Null when no estimate is set.
     * Retained after delivery as history. This estimate is separate from the fulfillment's
     * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /** Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /** Stable identifier of the expanded package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
    "package_id": string;
    /** Carrier service used for the package. */
    "service_code"?: string;
    /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
    "shipment_id": string;
    /**
     * When the package was shipped, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Current package lifecycle state. - `created`: The package record exists but has not been
     * packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. -
     * `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the
     * package through its network. - `out_for_delivery`: The package is on its final delivery
     * route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The
     * carrier attempted delivery but did not complete it. Follow the carrier instructions before
     * retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve
     * the carrier-reported issue. - `returned`: The package was returned toward or to its origin.
     * - `voided`: The package was voided and will not continue through delivery. Value enum:
     * "created", "packed", "shipped", "in_transit", "out_for_delivery", "delivered",
     * "delivery_attempted", "exception", "returned", "voided".
     */
    "status": "created"
        | "packed"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified.
     */
    "tracking_number"?: string;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified.
     */
    "tracking_url"?: string;
    /**
     * When the package was last updated, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
    /** Monotonic package version for expected_version checks. Format: uint64. minimum: 1. */
    "version": number;
};
/**
 * A payment intent summary in a buyer response, with its amount, status, payment source, and
 * capture method.
 */
export type BuyerExpandedPaymentIntentSummary = {
    /**
     * The amount requested from the buyer, including any tip_money. Capturing doesn't change it:
     * after a partial capture it still shows the requested amount, and captured_money shows what
     * was collected. On a standalone payment intent, PATCH can change it only before the first
     * confirmation attempt. An amount_money or tip_money change that leaves too little for stored
     * splits returns LIMIT_EXCEEDED at the changed field with minimum_money. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** When money is collected. Defaults to automatic. Value enum: "automatic", "manual". */
    "capture_method"?: "automatic" | "manual" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at"?: string;
    /** Customer linked to this payment intent. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id"?: string;
    /**
     * Dispute state of this payment. none means no dispute or inquiry is open or recorded. The
     * inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the
     * dispute with GET /v1/disputes for its deadline and evidence. Value enum: "none",
     * "inquiry_needs_response", "inquiry_under_review", "inquiry_closed", "needs_response",
     * "under_review", "won", "lost", "prevented", "other".
     */
    "dispute_status": "none"
        | "inquiry_needs_response"
        | "inquiry_under_review"
        | "inquiry_closed"
        | "needs_response"
        | "under_review"
        | "won"
        | "lost"
        | "prevented"
        | "other"
        | (string & {});
    /**
     * Order this payment intent belongs to. Create it through the order and confirm it with POST
     * /v1/orders/{order_id}/pay. Capture and cancel use POST
     * /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent.
     * Order-owned intents accept PATCH for metadata and external_reference_id. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /** Flint payment intent ID. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Summary of the card or bank account used for the payment. Absent until a payment source is
     * attached. A summary of the payment source used for a payment, by funding-method family, with
     * card or bank account display details.
     */
    "payment_source"?: PaymentSourceSummary;
    /**
     * How much of captured_money has been refunded to the original payment method, based on
     * refunded_money. Value enum: "none", "partially_refunded", "refunded".
     */
    "refund_status"?: "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Lifecycle status. requires_payment_method covers both a new payment intent and one whose
     * last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired
     * are final. Refunds and disputes never change status. Value enum: "requires_payment_method",
     * "requires_confirmation", "requires_action", "processing", "requires_capture", "canceled",
     * "succeeded", "expired".
     */
    "status": "requires_payment_method"
        | "requires_confirmation"
        | "requires_action"
        | "processing"
        | "requires_capture"
        | "canceled"
        | "succeeded"
        | "expired"
        | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at"?: string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
export type BuyerExpandedPaymentIntentSummaryPreviousAttributes = {
    /**
     * The amount requested from the buyer, including any tip_money. Capturing doesn't change it:
     * after a partial capture it still shows the requested amount, and captured_money shows what
     * was collected. On a standalone payment intent, PATCH can change it only before the first
     * confirmation attempt. An amount_money or tip_money change that leaves too little for stored
     * splits returns LIMIT_EXCEEDED at the changed field with minimum_money. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * When money is collected. Defaults to automatic. Value enum: "automatic", "manual". anyOf[1]
     * (Value): string. When money is collected. Defaults to automatic. Value enum: "automatic",
     * "manual". anyOf[2] (Value): null.
     */
    "capture_method"?: (("automatic" | "manual" | (string & {})) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Customer linked to this payment intent. anyOf[1] (Value): string. Customer linked to this
     * payment intent. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Dispute state of this payment. none means no dispute or inquiry is open or recorded. The
     * inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the
     * dispute with GET /v1/disputes for its deadline and evidence. Value enum: "none",
     * "inquiry_needs_response", "inquiry_under_review", "inquiry_closed", "needs_response",
     * "under_review", "won", "lost", "prevented", "other". anyOf[1] (Value): string. Dispute state
     * of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values
     * track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET
     * /v1/disputes for its deadline and evidence. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". anyOf[2] (Value): null.
     */
    "dispute_status"?: (("none"
        | "inquiry_needs_response"
        | "inquiry_under_review"
        | "inquiry_closed"
        | "needs_response"
        | "under_review"
        | "won"
        | "lost"
        | "prevented"
        | "other"
        | (string & {}))
        | (null));
    /**
     * Order this payment intent belongs to. Create it through the order and confirm it with POST
     * /v1/orders/{order_id}/pay. Capture and cancel use POST
     * /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent.
     * Order-owned intents accept PATCH for metadata and external_reference_id. anyOf[1] (Value):
     * string. Order this payment intent belongs to. Create it through the order and confirm it
     * with POST /v1/orders/{order_id}/pay. Capture and cancel use POST
     * /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent.
     * Order-owned intents accept PATCH for metadata and external_reference_id. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * Flint payment intent ID. anyOf[1] (Value): string. Flint payment intent ID. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Summary of the card or bank account used for the payment. Absent until a payment source is
     * attached. anyOf[1] (Value): {@link PaymentSourceSummaryPreviousAttributes}. anyOf[2]
     * (Value): null.
     */
    "payment_source"?: ((PaymentSourceSummaryPreviousAttributes) | (null));
    /**
     * How much of captured_money has been refunded to the original payment method, based on
     * refunded_money. Value enum: "none", "partially_refunded", "refunded". anyOf[1] (Value):
     * string. How much of captured_money has been refunded to the original payment method, based
     * on refunded_money. Value enum: "none", "partially_refunded", "refunded". anyOf[2] (Value):
     * null.
     */
    "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
    /**
     * Lifecycle status. requires_payment_method covers both a new payment intent and one whose
     * last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired
     * are final. Refunds and disputes never change status. Value enum: "requires_payment_method",
     * "requires_confirmation", "requires_action", "processing", "requires_capture", "canceled",
     * "succeeded", "expired". anyOf[1] (Value): string. Lifecycle status. requires_payment_method
     * covers both a new payment intent and one whose last attempt failed, so read
     * last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes
     * never change status. Value enum: "requires_payment_method", "requires_confirmation",
     * "requires_action", "processing", "requires_capture", "canceled", "succeeded", "expired".
     * anyOf[2] (Value): null.
     */
    "status"?: (("requires_payment_method"
        | "requires_confirmation"
        | "requires_action"
        | "processing"
        | "requires_capture"
        | "canceled"
        | "succeeded"
        | "expired"
        | (string & {}))
        | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "updated_at"?: ((string) | (null));
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. anyOf[1] (Value): integer. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
     */
    "version"?: ((number) | (null));
};
/** A buyer-visible shipment summary, with its direction, status, and package count. */
export type BuyerExpandedShipmentSummary = {
    /**
     * When the shipment was created, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at"?: string;
    /**
     * When the shipment was delivered, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "delivered_at"?: string;
    /**
     * Whether the shipment sends items to the buyer or returns items to the merchant. Value enum:
     * "outbound", "return".
     */
    "direction": "outbound" | "return" | (string & {});
    /** Fulfillment associated with this shipment. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * When the carrier accepted the shipment, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "handed_off_at"?: string;
    /**
     * Total number of packages attached to the shipment, including voided packages. Format: int32.
     * minimum: 0.
     */
    "package_count": number;
    /**
     * ID of the Return this shipment sends back. Present only on return shipments. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /** Stable identifier of the expanded shipment. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
    "shipment_id": string;
    /**
     * When the shipment was shipped, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Read-only shipment state. - `created`: The shipment leg exists but has not been packed or
     * handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. -
     * `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving
     * the shipment through its network. - `out_for_delivery`: The shipment is on its final
     * delivery route. - `delivered`: The carrier reported successful delivery. -
     * `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the
     * carrier instructions before retrying delivery. - `exception`: A carrier exception is
     * blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was
     * returned toward or to its origin. - `voided`: The shipment was voided and will not continue
     * through delivery. Value enum: "created", "packed", "shipped", "in_transit",
     * "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided".
     */
    "status": "created"
        | "packed"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /**
     * When the shipment was last updated, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
};
/**
 * A subscription plan expanded on a buyer's order: billing interval, setup fee, trial length,
 * status, and line items.
 */
export type BuyerExpandedSubscriptionPlanSummary = {
    /**
     * Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with
     * a count of 3 bills every three months. A new subscription starts on the pair the buyer chose
     * from `billing_interval_options`, or on this one when they chose none. Value enum: "daily",
     * "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of `billing_interval` units between charges on the plan's default pair. Format:
     * int32.
     */
    "billing_interval_count": number;
    /**
     * Offered billing interval and count pairs, including the plan's default pair. Prices of lines
     * that ship are per delivery. Each option charges for all deliveries in its period. Use
     * separate plans or promotions for different prices per interval. maxItems: 12. uniqueItems:
     * true. [] (Value): {@link SubscriptionIntervalOption}. A billing interval, such as every 2
     * months, that a plan, offer, or subscription lets buyers choose. Prices of lines that ship
     * are per delivery, and each option charges for all deliveries in its period. Without a
     * delivery cadence there is one delivery per period, so every option bills the same line
     * prices once per period. With a delivery cadence, a longer period bills more deliveries of
     * the lines that ship; other lines bill once per period. For a different price per interval
     * with no delivery cadence, create separate plans.
     */
    "billing_interval_options"?: Array<SubscriptionIntervalOption>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at"?: string;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /** Description of the plan. Omitted when none is set. */
    "description"?: string;
    /**
     * The lines a subscription on this plan bills each period, in the order you set them. Flint
     * copied each catalog line's details from the catalog when it added the line. [] (Value):
     * {@link BuyerSubscriptionPlanLineItem}. A line item on a subscription plan.
     */
    "line_items"?: Array<BuyerSubscriptionPlanLineItem>;
    /** Name of the plan. Buyers see it at checkout and on their subscription. */
    "name": string;
    /**
     * One-time fee charged with the first payment of a new subscription, except one that continues
     * an imported paid period. Omitted when the plan has no setup fee. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "setup_fee_money"?: MoneyValue;
    /**
     * Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED
     * while existing subscriptions keep renewing. Archived plans are read-only and their status is
     * set only by DELETE /v1/subscription-plans/{subscription_plan_id}. Value enum: "active",
     * "inactive", "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /**
     * Unique identifier for this subscription plan, prefixed `plan_`. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
    /**
     * Days of free trial before the first recurring charge. Omitted or 0 when the plan has no
     * trial. Format: int32.
     */
    "trial_period_days"?: number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at"?: string;
};
/**
 * An independent card saved with Flint that the current buyer can set up at this store. Store
 * copies have their own consent and lifecycle.
 */
export type BuyerFlintWalletCard = {
    /**
     * Brand, last four digits and expiry of the saved card. Card details on a payment method:
     * brand, expiration month and year, last four digits, and the wallet when one was used.
     */
    "card": CardDetails;
    /**
     * Opaque handle for this card at this store. Handles differ across stores and cannot be used
     * at another store. Example: "fwc_EKAB7CMBXELKYMJUU2LYLJP5J25FESR6YR5WENVFIUZHTTG3BZWA".
     */
    "flint_wallet_card_id": string;
    /**
     * The store's independent card copy. `null` when this store does not hold a copy. A pending
     * copy still needs confirmation before use. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "store_payment_method_id": string | null;
};
/** A list of `BuyerFlintWalletCard` objects. */
export type BuyerFlintWalletCardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerFlintWalletCard}. An independent card saved with Flint that the current buyer can set
     * up at this store. Store copies have their own consent and lifecycle.
     */
    "data": Array<BuyerFlintWalletCard>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * The state of a request to save a payment method in the signed-in buyer's Flint wallet, with the
 * client setup data needed to finish it.
 */
export type BuyerFlintWalletStoreSetup = {
    /**
     * Stripe.js setup authority for saving this card at the store. Follow its stripe_js_call to
     * finish the setup. Stripe.js setup authority returned while saving a payment method. Follow
     * its stripe_js_call now. setup_collection is guidance instead and never carries a secret.
     */
    "client_setup": StripeClientSetup;
    /**
     * ID of the store's card copy this setup creates. The copy can be used for payments once
     * `status` is `active`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id": string;
    /**
     * Whether the store's copy of the card is ready to use. Value enum: "pending", "active",
     * "failed", "expired".
     */
    "status": "pending" | "active" | "failed" | "expired" | (string & {});
    /**
     * Unique identifier for this flint wallet store setup, prefixed `fwss_`. Example:
     * "fwss_01KEZF7C003N5D2C3AVYZ5VMEQ".
     */
    "store_setup_id": string;
};
/** A response containing `BuyerFlintWalletStoreSetup` data. */
export type BuyerFlintWalletStoreSetupResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The state of a request
     * to save a payment method in the signed-in buyer's Flint wallet, with the client setup data
     * needed to finish it.
     */
    "data": BuyerFlintWalletStoreSetup;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** Work required to deliver an order's items. */
export type BuyerFulfillment = {
    /**
     * Order charges associated with this fulfillment. [] (Value): {@link FulfillmentChargeLink}.
     * Links a fulfillment to an order charge by `order_charge_id`.
     */
    "charges"?: Array<FulfillmentChargeLink>;
    /**
     * When the fulfillment was completed. Mirrors the completion time for its type: delivered_at
     * for shipment, local delivery, and digital fulfillments, picked_up_at for pickup,
     * service_details.completed_at for service fulfillments, and the order's paid_at for handovers
     * completed at payment. Omitted until a completion time is recorded. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "completed_at"?: string;
    /**
     * When the fulfillment was created, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at": string;
    /**
     * Customer receiving this fulfillment, when one is set. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Delivery URL and completion time for a digital fulfillment. Buyer-facing details of a
     * digital fulfillment: when it was delivered and the download link, which is `null` once the
     * buyer no longer has download access.
     */
    "digital_details"?: BuyerDigitalFulfillmentDetails;
    /**
     * First time this fulfillment reached dispatched. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "dispatched_at"?: string;
    /** Stable identifier of the fulfillment. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * Order lines and quantities allocated to this fulfillment. [] (Value): {@link
     * BuyerFulfillmentLineItem}. An order line item and quantity included in a buyer's
     * fulfillment, with the line's modifiers.
     */
    "line_items": Array<BuyerFulfillmentLineItem>;
    /**
     * Courier, delivery window, and handoff details for a local delivery fulfillment. Buyer-facing
     * details of a local delivery fulfillment: courier, timing, and tracking. Some fields are
     * omitted for credentials that don't act for the verified customer.
     */
    "local_delivery_details"?: BuyerDeliveryFulfillmentDetails;
    /** Order whose items this fulfillment delivers. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Human-readable number of the order this fulfillment belongs to. Omitted when the order has
     * no number.
     */
    "order_number"?: string;
    /**
     * Terminal outcome details. Present exactly when status is no_show. A terminal outcome
     * recorded on a fulfillment, such as a no-show, with its `reason` and when it occurred.
     */
    "outcome"?: BuyerFulfillmentOutcome;
    /**
     * Packages associated with this fulfillment. [] (Value): {@link BuyerExpandedPackageSummary}.
     * A package on a buyer's fulfillment, with its carrier, status, tracking details, and
     * timestamps. Buyer credentials get no supported actions.
     */
    "packages"?: Array<BuyerExpandedPackageSummary>;
    /**
     * First time this fulfillment reached packed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "packed_at"?: string;
    /**
     * First time this fulfillment reached picked. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "picked_at"?: string;
    /**
     * Pickup window, pickup mode, and handoff times for a pickup fulfillment. Pickup details. For
     * a pickup that checkout creates, location_name, address, and instructions name the store the
     * buyer chose and the delivery method's pickup instructions. The note the buyer left for the
     * store is in recipient.instructions.
     */
    "pickup_details"?: PickupFulfillmentDetails;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. The recipient of a fulfillment, with name, email, phone, address, and handling
     * instructions.
     */
    "recipient"?: FulfillmentRecipient;
    /**
     * Derived start of the service schedule or pickup, local delivery, or shipment window. Null
     * when no schedule is booked, including digital fulfillments. Details remain the authoritative
     * schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last
     * descending. Sorting by due_at compares this same value with nulls last ascending and first
     * descending. Ties use fulfillment_id in the same direction. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "scheduled_start_at": string | null;
    /**
     * Schedule and completion details for a service fulfillment. Details of a service fulfillment:
     * the scheduled start and end, timezone, completion time, and notes.
     */
    "service_details"?: ServiceFulfillmentDetails;
    /**
     * Shipping schedule and ship time for a shipment fulfillment. Present only on shipment
     * fulfillments with at least one value. Details of a shipment fulfillment: the shipping
     * window, timezone, and when the shipment was handed to the carrier.
     */
    "shipment_details"?: ShipmentFulfillmentDetails;
    /**
     * Shipments associated with this fulfillment. [] (Value): {@link
     * BuyerExpandedShipmentSummary}. A buyer-visible shipment summary, with its direction, status,
     * and package count.
     */
    "shipments"?: Array<BuyerExpandedShipmentSummary>;
    /**
     * Buyer-visible fulfillment status. Held fulfillments show their pre-hold status. Value enum:
     * "pending", "in_progress", "ready", "completed", "canceled", "failed", "scheduled",
     * "accepted", "preparing", "picked", "packed", "dispatched", "no_show".
     */
    "status": "pending"
        | "in_progress"
        | "ready"
        | "completed"
        | "canceled"
        | "failed"
        | "scheduled"
        | "accepted"
        | "preparing"
        | "picked"
        | "packed"
        | "dispatched"
        | "no_show"
        | (string & {});
    /**
     * When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This
     * records the state transition; completed_at records completion evidence supplied for the
     * fulfillment. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "terminal_at"?: string;
    /**
     * How the items are delivered: shipment, pickup, local delivery, digital delivery, or service.
     * Value enum: "shipment", "pickup", "local_delivery", "digital", "service", "handover".
     */
    "type": "shipment" | "pickup" | "local_delivery" | "digital" | "service" | "handover" | (string & {});
    /**
     * When the fulfillment was last updated, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /** Monotonic fulfillment version for expected_version checks. Format: uint64. minimum: 1. */
    "version": number;
};
/** An action recorded during an order's fulfillment. */
export type BuyerFulfillmentEvent = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Status of the same subject immediately after this event, using the vocabulary selected by
     * subject_type. This is the status recorded at occurred_at, which may differ from the
     * resource's current status. Omitted when the event does not record a status change. Value
     * enum: "pending", "in_progress", "ready", "completed", "canceled", "failed", "scheduled",
     * "accepted", "preparing", "picked", "packed", "dispatched", "no_show", "created", "shipped",
     * "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception",
     * "returned", "voided".
     */
    "current_status"?: "pending"
        | "in_progress"
        | "ready"
        | "completed"
        | "canceled"
        | "failed"
        | "scheduled"
        | "accepted"
        | "preparing"
        | "picked"
        | "packed"
        | "dispatched"
        | "no_show"
        | "created"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /**
     * The delivery or fulfillment event recorded by this entry. - `carrier_scan`: A carrier
     * reported a tracking observation. - `status_changed`: The fulfillment, shipment, or package
     * changed status; current_status and previous_status identify the transition and subject_type
     * identifies the resource. - `shipped`: The package was handed to the carrier. - `in_transit`:
     * The package is moving through the carrier's network. - `out_for_delivery`: The package is on
     * its final delivery route. - `delivered`: The package reached its destination. -
     * `delivery_attempted`: The carrier attempted delivery without completing it. -
     * `tracking_updated`: The package's tracking information changed. - `exception`: A delivery
     * problem interrupted the package's progress. - `returned`: The package was returned to its
     * sender. - `custom`: The merchant or its integration recorded a custom observation. Value
     * enum: "carrier_scan", "status_changed", "shipped", "in_transit", "out_for_delivery",
     * "delivered", "delivery_attempted", "tracking_updated", "exception", "returned", "custom".
     */
    "event_type": "carrier_scan"
        | "status_changed"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "tracking_updated"
        | "exception"
        | "returned"
        | "custom"
        | (string & {});
    /**
     * Unique identifier for this fulfillment event, prefixed `fev_`. Example:
     * "fev_01KEZF7C002XK9D7X3239ERT51".
     */
    "fulfillment_event_id": string;
    /** ID of the fulfillment the event belongs to. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /** Where the event happened, such as `Louisville, KY`. */
    "location_description"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /** ID of the order the fulfillment belongs to. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * ID of the package the event is attached to. Absent when it isn't attached to a package.
     * Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R".
     */
    "package_id"?: string;
    /**
     * Status of the subject immediately before this event. subject_type selects the fulfillment,
     * shipment, or package status vocabulary; fulfillment_id, shipment_id, or package_id
     * identifies that resource. Omitted when the event does not record a status change. Value
     * enum: "pending", "in_progress", "ready", "completed", "canceled", "failed", "scheduled",
     * "accepted", "preparing", "picked", "packed", "dispatched", "no_show", "created", "shipped",
     * "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception",
     * "returned", "voided".
     */
    "previous_status"?: "pending"
        | "in_progress"
        | "ready"
        | "completed"
        | "canceled"
        | "failed"
        | "scheduled"
        | "accepted"
        | "preparing"
        | "picked"
        | "packed"
        | "dispatched"
        | "no_show"
        | "created"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /**
     * ID of the shipment the event is attached to. Absent when it isn't attached to a shipment.
     * Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     */
    "shipment_id"?: string;
};
/** A page of `BuyerFulfillmentEvent` objects. */
export type BuyerFulfillmentEventListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerFulfillmentEvent}. An action recorded during an order's fulfillment.
     */
    "data": Array<BuyerFulfillmentEvent>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** An order line item and quantity included in a buyer's fulfillment, with the line's modifiers. */
export type BuyerFulfillmentLineItem = {
    /**
     * Bundle component this row counts, in component units. `null` when the line isn't a bundle
     * component. Look it up in the order line's bundle_components. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /**
     * Modifier selections snapshotted from the order line for fulfillment. [] (Value): {@link
     * BuyerOrderLineItemModifier}. A modifier selected on an order line item.
     */
    "modifiers"?: Array<BuyerOrderLineItemModifier>;
    /** Order that owns the referenced line item. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Order line whose quantity is allocated to the fulfillment. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string;
    /**
     * Whole-number quantity in component units for a bundle component, or line units otherwise;
     * fractional quantities are not supported. Format: int64.
     */
    "quantity": number;
    /**
     * Units on this fulfillment line that the buyer no longer paid for after a refund or order
     * edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or
     * ended fulfillments, or when no units on this line were refunded. The count uses component
     * units for bundle components, and fractional quantities are not supported. Format: int64.
     * minimum: 0.
     */
    "refunded_quantity": number;
};
/** A page of `BuyerFulfillment` objects. */
export type BuyerFulfillmentListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerFulfillment}. Work required to deliver an order's items.
     */
    "data": Array<BuyerFulfillment>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * A terminal outcome recorded on a fulfillment, such as a no-show, with its `reason` and when it
 * occurred.
 */
export type BuyerFulfillmentOutcome = {
    /** Time the terminal outcome occurred. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * Recorded fulfillment outcome, such as a missed service appointment. Value enum: "no_show".
     */
    "outcome_type": "no_show" | (string & {});
    /**
     * Machine-readable reason for the recorded outcome. Value enum: "customer_no_show",
     * "provider_no_show", "location_unavailable", "scheduling_error", "other".
     */
    "reason": "customer_no_show"
        | "provider_no_show"
        | "location_unavailable"
        | "scheduling_error"
        | "other"
        | (string & {});
};
/** A response containing `BuyerFulfillment` data. */
export type BuyerFulfillmentResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Work required to deliver
     * an order's items.
     */
    "data": BuyerFulfillment;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A prepaid balance a customer can spend with the merchant. */
export type BuyerGiftCard = {
    /**
     * The balance minus reserved value: what can be spent now. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "available_money": MoneyValue;
    /**
     * The posted balance, including value reserved for redemptions in progress. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "balance_money": MoneyValue;
    /**
     * Whether the buyer can remove the card from their account. True only for current saved access
     * to a card the buyer does not own.
     */
    "can_remove": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /**
     * Unique identifier for this gift card, prefixed `gc_`. Example:
     * "gc_01KEZF7C00RT1618WYBM1Y94CG".
     */
    "gift_card_id": string;
    /**
     * RFC3339 timestamp. `null` when no value has been loaded onto the card. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "last_loaded_at": string | null;
    /**
     * RFC3339 timestamp. `null` when the card has never been redeemed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "last_redeemed_at": string | null;
    /**
     * Last four characters of the card's current code. Letters are uppercase. minLength: 4.
     * maxLength: 4.
     */
    "last4": string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Value held for redemptions in progress. It isn't available to other payments until the
     * redemption succeeds or is released. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "reserved_money": MoneyValue;
    /**
     * Where the card is in its lifecycle. Only an `active` card can be spent. Value enum:
     * "pending", "active", "frozen", "closed".
     */
    "status": "pending" | "active" | "frozen" | "closed" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "version": number;
};
/** A page of `BuyerGiftCard` objects. */
export type BuyerGiftCardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerGiftCard}. A prepaid balance a customer can spend with the merchant.
     */
    "data": Array<BuyerGiftCard>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `BuyerGiftCard` data. */
export type BuyerGiftCardResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A prepaid balance a
     * customer can spend with the merchant.
     */
    "data": BuyerGiftCard;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A record of a change to a gift card's balance. */
export type BuyerGiftCardTransaction = {
    /**
     * Signed change to the card's balance: positive amounts add value and negative amounts remove
     * it. `funding_loss_accepted` records a decision and moves 0. Signed monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * The card's balance immediately after this transaction. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "balance_after_money": MoneyValue;
    /**
     * The card's balance immediately before this transaction. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "balance_before_money": MoneyValue;
    /**
     * ID of the gift card whose balance this transaction changed. Example:
     * "gc_01KEZF7C00RT1618WYBM1Y94CG".
     */
    "gift_card_id": string;
    /**
     * Unique identifier for this gift card transaction, prefixed `gct_`. Example:
     * "gct_01KEZF7C006Q1VC3M2DXJ6T936".
     */
    "gift_card_transaction_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "posted_at": string;
    /**
     * Position of this transaction in the card's history. It increases by one with each
     * transaction posted to the card. Format: int64.
     */
    "sequence": number;
    /**
     * Kind of movement, such as load, redeem, refund, adjustment, or cash_out. Value enum: "load",
     * "import", "redeem", "refund", "refund_transfer", "adjustment", "cash_out",
     * "purchase_reversal", "funding_loss_accepted", "purchase_refund_recovery",
     * "purchase_refund_recovery_transfer".
     */
    "transaction_type": "load"
        | "import"
        | "redeem"
        | "refund"
        | "refund_transfer"
        | "adjustment"
        | "cash_out"
        | "purchase_reversal"
        | "funding_loss_accepted"
        | "purchase_refund_recovery"
        | "purchase_refund_recovery_transfer"
        | (string & {});
};
/** A page of `BuyerGiftCardTransaction` objects. */
export type BuyerGiftCardTransactionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerGiftCardTransaction}. A record of a change to a gift card's balance.
     */
    "data": Array<BuyerGiftCardTransaction>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * Controls buyer instructions for a delivery option. Omit it from a method configuration to
 * disable instruction collection.
 */
export type BuyerInstructionsConfig = {
    /** Whether checkout collects buyer instructions. */
    "enabled": boolean;
    /**
     * Checkout field label, without leading or trailing whitespace. Clients use a delivery-type
     * default when omitted. minLength: 1. maxLength: 255.
     */
    "label"?: string;
    /**
     * Checkout field placeholder, without leading or trailing whitespace. Clients use a
     * delivery-type default when omitted. minLength: 1. maxLength: 500.
     */
    "placeholder"?: string;
    /**
     * Whether the buyer must enter instructions before selecting the option. Requires
     * enabled=true.
     */
    "required": boolean;
};
export type BuyerInstructionsConfigPreviousAttributes = {
    /**
     * Whether checkout collects buyer instructions. anyOf[1] (Value): boolean. Whether checkout
     * collects buyer instructions. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * Checkout field label, without leading or trailing whitespace. Clients use a delivery-type
     * default when omitted. anyOf[1] (Value): string. Checkout field label, without leading or
     * trailing whitespace. Clients use a delivery-type default when omitted. minLength: 1.
     * maxLength: 255. anyOf[2] (Value): null.
     */
    "label"?: ((string) | (null));
    /**
     * Checkout field placeholder, without leading or trailing whitespace. Clients use a
     * delivery-type default when omitted. anyOf[1] (Value): string. Checkout field placeholder,
     * without leading or trailing whitespace. Clients use a delivery-type default when omitted.
     * minLength: 1. maxLength: 500. anyOf[2] (Value): null.
     */
    "placeholder"?: ((string) | (null));
    /**
     * Whether the buyer must enter instructions before selecting the option. Requires
     * enabled=true. anyOf[1] (Value): boolean. Whether the buyer must enter instructions before
     * selecting the option. Requires enabled=true. anyOf[2] (Value): null.
     */
    "required"?: ((boolean) | (null));
};
/**
 * Controls buyer instructions for a delivery option. Omit it from a method configuration to
 * disable instruction collection.
 */
export type BuyerInstructionsConfigRequestInput = BuyerInstructionsConfig;
/** A bill issued to a customer. */
export type BuyerInvoice = {
    /**
     * The payment attempt in progress for this invoice, such as a bank debit still processing.
     * Omitted when none is open. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. An attempt to collect payment for
     * an invoice.
     */
    "active_payment_attempt"?: BuyerInvoicePaymentAttempt;
    /**
     * What changed after the invoice was issued, in display order, such as late fees, payments,
     * credit notes, and write-offs. When present, rows where `is_informational` is `false` sum to
     * `settlement_amounts.outstanding_money`. The opening `total` row contributes to the sum; the
     * closing `amount_due` row is informational and states it. `[]` when nothing changed or the
     * invoice is voided. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. [] (Value): {@link
     * InvoiceDocumentRow}. One row of an invoice document, such as a subtotal, discount, tax, late
     * fee, payment, or amount due, with its amount.
     */
    "balance_rows"?: Array<InvoiceDocumentRow>;
    /**
     * What the buyer can do with the invoice: pay. pay is available when a checkout session can
     * take a payment now, and then required. Its due_at deadline is the end of the invoice or
     * installment due_date in the invoice timezone (UTC when absent). [] (Value): {@link
     * BuyerAction}. One thing a buyer can do with an order, subscription, invoice or return they
     * read through /v1/me. Show the actions with is_required as what needs the buyer's attention,
     * and the first available action as the primary action on the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** Additional recipients copied on the invoice email and every reminder. [] (Value): string. */
    "cc_emails": Array<string>;
    /**
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "closed_at"?: string;
    /**
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved".
     */
    "collection_block_status": "none" | "inventory_blocked" | "resolved" | (string & {});
    /**
     * How the invoice is collected: buyer_initiated, automatic, or external. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. Value enum: "buyer_initiated", "automatic", "external".
     */
    "collection_mode"?: "buyer_initiated" | "automatic" | "external" | (string & {});
    /** When the invoice was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Customer billed by this invoice. Absent when the invoice has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
     * outstanding balance becomes overdue only after this date ends. Automatic collection runs at
     * the later of issue and the start of this date. With payment terms, issue computes this date
     * from issued_at. Absent when there is no due date. Format: date. Example: "2026-08-02".
     */
    "due_date"?: string;
    /**
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset.
     */
    "footer": string | null;
    /** Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * Sequential document number assigned when the invoice is issued. Numbering is per merchant,
     * with test and live mode numbered independently.
     */
    "invoice_number"?: string;
    /**
     * Whether the invoice is open or partially_paid and past due with a balance remaining. Without
     * schedule_entries, the due_date has ended in timezone (UTC when absent) and outstanding_money
     * is above zero; with them, at least one entry is overdue. Computed when the invoice is read.
     */
    "is_overdue": boolean;
    /**
     * The rows of the invoice's totals as issued, in display order. Rows where `is_informational`
     * is `false` sum to `pricing_amounts.total_money`. A closing `total` row is informational and
     * states that sum. Show the rows in order without merging or summing them. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. [] (Value): {@link InvoiceDocumentRow}. One row of an invoice
     * document, such as a subtotal, discount, tax, late fee, payment, or amount due, with its
     * amount.
     */
    "issue_rows"?: Array<InvoiceDocumentRow>;
    /**
     * When the invoice was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "issued_at"?: string;
    /**
     * Late fees assessed on this invoice, each with its paid, waived, written-off, and outstanding
     * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers. []
     * (Value): {@link BuyerInvoiceLateFee}. A charge assessed because an invoice payment is
     * overdue.
     */
    "late_fees": Array<BuyerInvoiceLateFee>;
    /**
     * Message to the customer, printed on the invoice and PDF. It cannot change after issue.
     * `null` when unset.
     */
    "memo": string | null;
    /**
     * The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. An image with its URL, size, and alt text.
     */
    "merchant_icon"?: Image;
    /** Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * The merchant's logo. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. An image with its URL, size, and
     * alt text.
     */
    "merchant_logo"?: Image;
    /**
     * How the buyer can reach the merchant: the support email, phone, and URL the merchant set.
     * Omitted when the merchant set none. Returned by `GET /v1/me/invoices/{invoice_id}` and in
     * the invoice checkout session result; `GET /v1/me/invoices` omits it. The merchant's support
     * contact. Each field is omitted when the merchant has not set it.
     */
    "merchant_support"?: CheckoutMerchantSupport;
    /**
     * The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * When the invoice most recently became paid. Cleared when status leaves paid and set again on
     * a later paid transition. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "paid_at"?: string;
    /**
     * A payment option that costs the merchant less to accept for this invoice, with the estimated
     * savings. Present when the invoice's payment policy turns on `show_cost_comparison` and Flint
     * can compare the options. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. Compares two payment options on an
     * invoice and shows the estimated savings from the lower-cost option.
     */
    "payment_option_cost_comparison"?: InvoicePaymentOptionCostComparison;
    /**
     * Ways the buyer can pay this invoice online, including when the next scheduled payment
     * becomes due. Ineligible methods are omitted. Check buyer_actions to see whether the buyer
     * can pay now. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout
     * session result; `GET /v1/me/invoices` omits it. [] enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit". [] (Value): string. Value enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit".
     */
    "payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * The payment term captured on the draft, with its due date rule and late fee policy. Later
     * changes to the payment term don't affect this invoice. The payment terms saved on an
     * invoice: the term's name, version, due date calculation, and late fee policy.
     */
    "payment_terms_snapshot"?: InvoicePaymentTermsSnapshot;
    /**
     * The buyer's purchase order number, printed on the invoice and PDF. It cannot change after
     * issue. `null` when unset.
     */
    "po_number": string | null;
    /**
     * The invoice pricing totals, frozen at issue. A draft previews the backing order. total_money
     * excludes late fees, which are in settlement_amounts.late_fee_money. The money totals for an
     * order or invoice: subtotal, discounts, charges, tax, requested tip, and total.
     */
    "pricing_amounts": PricingAmounts;
    /**
     * Where Flint emails the invoice and its reminders. Email delivery requires it at issue.
     * `null` when unset.
     */
    "recipient_email": string | null;
    /**
     * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
     * number goes in po_number. It cannot change after issue. `null` when unset.
     */
    "reference": string | null;
    /**
     * How much of the collected money has been refunded. It doesn't change status. Value enum:
     * "none", "partially_refunded", "refunded".
     */
    "refund_status": "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "remit_to_address"?: Address;
    /**
     * The payment schedule, in schedule order. Always [] when the invoice has no schedule and is
     * collected in one balance. [] (Value): {@link InvoiceScheduleEntry}. One payment on an
     * invoice's payment schedule, such as a deposit, installment, or balance, with its due time,
     * amounts, and status.
     */
    "schedule_entries": Array<InvoiceScheduleEntry>;
    /**
     * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
     * when the draft is issued or voided, or when you send null. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "scheduled_issue_at": string | null;
    /**
     * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it
     * as written, without timezone conversion. `null` when unset. Format: date. Example:
     * "2026-08-02".
     */
    "service_date": string | null;
    /**
     * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining invoice
     * balance. What is still owed: pricing_amounts.total_money + late_fee_money - paid_money -
     * credited_money - written_off_money, never below zero. 0 on paid, credited, uncollectible,
     * and voided invoices; equal to pricing_amounts.total_money on a draft. Refunds and card
     * chargebacks don't change it. Lost bank returns reopen the balance. The bill settlement
     * amounts plus credit notes, the amount due now, and late fees. Invoice paid_money includes
     * late-fee payments and excludes reversed payments. Refunds and card chargeback losses do not
     * reopen outstanding_money or reduce paid_money. net_collected_money is paid_money minus
     * refunded_money, never below zero. Money collected, returned, waived, and still owed on a
     * bill.
     */
    "settlement_amounts": InvoiceSettlementAmounts;
    /**
     * Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when
     * the merchant's agreement with Flint removes it. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it.
     */
    "show_flint_mark"?: boolean;
    /**
     * The billing content of the invoice: line items, discounts, charges, tip, and tax, frozen at
     * issue. Invoice details captured at issue. Buyer views omit merchant exemption evidence
     * references.
     */
    "snapshot"?: BuyerInvoiceSnapshot;
    /**
     * Current invoice status. paid and credited close the current balance and can reopen to open
     * or partially_paid after a payment or credit allocation reversal; invoice.reopened reports
     * that change. An uncollectible invoice accepts manual recovery payments and becomes paid when
     * fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited".
     */
    "status": "open" | "partially_paid" | "paid" | "voided" | "uncollectible" | "credited" | (string & {});
    /**
     * The subscription the backing order belongs to, copied when the draft is created and never
     * changed. `null` when the order isn't part of a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The theme Flint's hosted invoice page renders with, from your branding settings. Returned by
     * `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. Colors, corner radius, font family, and title that style a
     * checkout, taken from the session or link theme or the merchant's branding settings.
     */
    "theme"?: CheckoutTheme;
    /**
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar.
     */
    "timezone"?: string;
    /** When the invoice last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current invoice version. Send this as expected_version when updating the draft. Format:
     * int64. minimum: 1.
     */
    "version": number;
    /**
     * When the buyer first opened the invoice through its hosted invoice link. Recorded on a
     * best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "viewed_at"?: string;
    /** When the invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "voided_at"?: string;
};
/** A charge assessed because an invoice payment is overdue. */
export type BuyerInvoiceLateFee = {
    /**
     * The assessed fee: the policy's fixed amount, or its percent of base_outstanding_money.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** When the fee was assessed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "assessed_at": string;
    /**
     * The unpaid balance the fee was calculated from, excluding late fees, captured at assessment.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "base_outstanding_money": MoneyValue;
    /** Invoice that owns this late fee. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /** Flint invoice late fee ID. Example: "inlf_01KEZF7C00NVR97MBH5AHR4W1X". */
    "invoice_late_fee_id": string;
    /**
     * The schedule entry this fee applies to. Absent on an invoice without a schedule, where the
     * fee applies to the whole invoice. Each invoice, or each entry, takes at most one fee, even
     * after a waiver. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * The late fee policy from payment_terms_snapshot, copied when the fee was assessed. `null`
     * when no policy was captured. anyOf[1] (Value): {@link InvoiceLateFeePolicy}. A late fee for
     * overdue invoices: a fixed amount or a percentage, a grace period in days, and whether Flint
     * applies it automatically. anyOf[2] (Value): null.
     */
    "late_fee_policy": ((InvoiceLateFeePolicy) | (null) | (unknown));
    /**
     * What is still owed on this fee: amount_money - paid_money - waived_money -
     * written_off_money, never below zero. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "outstanding_money": MoneyValue;
    /**
     * Payments applied to this fee, minus reversed payments. Dispute losses don't reduce it.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "paid_money": MoneyValue;
    /**
     * When the fee was waived. Absent unless it was waived. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "waived_at"?: string;
    /**
     * The amount waived. A waiver removes the fee's whole outstanding amount at that time, so it
     * is less than amount_money when part of the fee was already paid. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "waived_money": MoneyValue;
    /**
     * The part of this fee written off when the invoice was marked uncollectible. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "written_off_money": MoneyValue;
};
/** A page of `BuyerInvoice` objects. */
export type BuyerInvoiceListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerInvoice}. A bill issued to a customer.
     */
    "data": Array<BuyerInvoice>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** An attempt to collect payment for an invoice. */
export type BuyerInvoicePaymentAttempt = {
    /**
     * When the attempt was canceled. An attempt canceled with its checkout session before payment
     * started may not have it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "canceled_at"?: string;
    /**
     * When cancellation of this attempt was last requested. It stays set when the payment
     * processor refuses the cancellation or the payment settles first, so read status and
     * canceled_at for the outcome. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "cancellation_requested_at"?: string;
    /**
     * The hosted or headless checkout session the buyer pays through. Absent for automatic
     * charges. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id"?: string;
    /**
     * The amount this attempt collects: the outstanding balance, or the targeted schedule entry's
     * outstanding amount. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "expected_amount_money": MoneyValue;
    /**
     * When a checkout attempt expires, matching its checkout session. Absent for automatic
     * charges. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string;
    /** The invoice this attempt collects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /** Flint invoice payment attempt ID. Example: "invpa_01KEZF7C00PMWEDPAYYEKDTPBX". */
    "invoice_payment_attempt_id": string;
    /**
     * The schedule entry this attempt collects. Absent when the attempt collects the invoice
     * balance. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * Why the payment failed. Present only when status is failed. Why a payment attempt failed: a
     * normalized `code`, a message, when it failed, and recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
    /**
     * The payment intent behind this attempt. Absent until payment starts, such as a hosted
     * attempt the buyer hasn't paid yet. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * How the attempt collects: card, including Apple Pay, Google Pay, and Affirm, or ACH debit.
     * Value enum: "card", "ach_debit", "gift_card".
     */
    "rail": "card" | "ach_debit" | "gift_card" | (string & {});
    /**
     * When this attempt first settled successfully. Duplicate payment notifications preserve this
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "settled_at"?: string;
    /** When the attempt was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "started_at"?: string;
    /**
     * Current payment attempt status. succeeded means this attempt completed successfully, even if
     * the invoice still has an outstanding balance. invoice_payment_attempt.succeeded reports that
     * completion. Value enum: "open", "succeeded", "failed", "canceled", "expired", "processing".
     */
    "status": "open" | "succeeded" | "failed" | "canceled" | "expired" | "processing" | (string & {});
    /**
     * When this attempt last changed. Duplicate payment notifications preserve this timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
};
/** A response containing `BuyerInvoice` data. */
export type BuyerInvoiceResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A bill issued to a
     * customer.
     */
    "data": BuyerInvoice;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** Invoice details captured at issue. Buyer views omit merchant exemption evidence references. */
export type BuyerInvoiceSnapshot = {
    /**
     * Billing address captured on the invoice. Kept after the customer is deleted, because an
     * issued invoice must keep it. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "billing_address"?: Address;
    /** The backing order's buyer note, captured on the invoice. */
    "buyer_note"?: string;
    /**
     * Buyer tax identity captured on the invoice. Null when none was recorded. anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "buyer_tax_identity": ((TaxIdentity) | (null));
    /**
     * The backing order's service charges, frozen at issue. [] (Value): {@link OrderCharge}. An
     * additional charge applied to an order.
     */
    "charges"?: Array<OrderCharge>;
    /**
     * Buyer name captured on the invoice. Kept after the customer is deleted, because an issued
     * invoice must keep it.
     */
    "customer_display_name"?: string;
    /** Buyer email captured on the invoice. */
    "customer_email"?: string;
    /**
     * The discounts applied to the backing order, frozen at issue. [] (Value): {@link
     * InvoiceDiscount}. A discount applied to an invoice, with its source, the discount amount,
     * the amount actually applied, and any promotion.
     */
    "discounts"?: Array<InvoiceDiscount>;
    /**
     * The backing order's internal note, captured on the invoice. Merchant reads only; buyer reads
     * leave it out.
     */
    "internal_note"?: string;
    /**
     * The billed line items, frozen at issue. A draft previews the backing order's lines. []
     * (Value): {@link InvoiceLineItem}. A line item on an invoice.
     */
    "line_items"?: Array<InvoiceLineItem>;
    /**
     * Your business name as shown on the invoice. A draft shows your current name; issue freezes
     * it.
     */
    "merchant_display_name"?: string;
    /**
     * The tip requested on the backing order, frozen at issue. Absent when none was requested. A
     * tip requested on an invoice, set as a fixed amount or a percentage, with an optional name
     * and description.
     */
    "requested_tip"?: InvoiceTip;
    /**
     * Seller tax identity captured on the invoice. Null when none was recorded. anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "seller_tax_identity": ((TaxIdentity) | (null));
    /**
     * Tax jurisdiction rows for this invoice. A draft previews the backing order's current rows;
     * issue freezes them, and the API, hosted invoice, and PDF share the frozen rows. External tax
     * produces these rows, and so does automatic tax outside the US, one per national or
     * provincial tax. US automatic tax doesn't, so a US automatic-tax invoice reports its tax in
     * pricing_amounts and each line's tax_money. On a newly issued external-tax invoice, rows sum
     * to Invoice.pricing_amounts.tax_money, and rows with price_mode inclusive sum to
     * Invoice.pricing_amounts.inclusive_tax_money. A row's order_line_item_id matches the same
     * field on InvoiceLineItem; order_charge_id names a charge in charges. Always [] when no tax
     * rows apply. Some older external-tax invoices have no frozen rows. [] (Value): {@link
     * TaxBreakdown}. The tax calculated for one jurisdiction on an order, line item, or charge,
     * with the taxable amount, rate or flat amount, and tax.
     */
    "tax_breakdowns": Array<TaxBreakdown>;
    /**
     * VAT stated in the currency of the country that charges it, one entry per currency, frozen at
     * issue. EU member states require their national currency and the UK requires sterling. Each
     * entry gives the converted VAT, the converted taxable amount, and the rate with its source
     * and date. Present for VAT above zero charged by an EU member state or the UK; always []
     * otherwise, including reverse charge, invoices in that currency already, and invoices issued
     * before conversions were recorded. The invoice PDF prints the same figures. [] (Value):
     * {@link TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
     * country whose VAT is charged.
     */
    "tax_currency_conversions": Array<TaxCurrencyConversion>;
    /**
     * Exemption assessment captured on this invoice, without the merchant's evidence reference.
     * Omitted when no assessment was recorded, including on older invoices. An exemption and a
     * reverse charge never apply to the same invoice: when an exemption applies, Flint calculates
     * no tax, so tax_reverse_charge is null. The recorded exemption assessment, without merchant
     * evidence references.
     */
    "tax_exemption"?: BuyerOrderTaxExemption;
    /**
     * The order's reverse charge, frozen when the invoice is issued: the buyer accounts for the
     * tax, and documents print "Reverse charge" with the buyer's tax ID. `null` when no reverse
     * charge applies, including when an exemption applies: Flint calculates no tax for an exempt
     * sale, so the two never appear on the same invoice. Drafts preview the order's current value.
     * anyOf[1] (Value): {@link TaxReverseCharge}. The buyer accounts for the tax under the reverse
     * charge. Rows that carry it have `taxability_reason` `reverse_charge` and no tax. anyOf[2]
     * (Value): null.
     */
    "tax_reverse_charge"?: ((TaxReverseCharge) | (null));
};
/** A license key issued to the current buyer. */
export type BuyerLicenseKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /**
     * ID of the component in the order line's bundle_components that this key was issued for. Null
     * when the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /**
     * Whether the buyer can resend the license key email. The resend request checks cooldown and
     * deliverability. [] (Value): {@link BuyerAction}. One thing a buyer can do with an order,
     * subscription, invoice or return they read through /v1/me. Show the actions with is_required
     * as what needs the buyer's attention, and the first available action as the primary action on
     * the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /**
     * The full assigned key. Present only on list responses where Flint verified access to the
     * key.
     */
    "key"?: string;
    /** Last four characters of the assigned key. Null when the key is awaiting assignment. */
    "key_last4": string | null;
    /** Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /**
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /**
     * The owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string | null;
    /**
     * The product ID. For a bundle key, this identifies the component's product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /** How the key was supplied. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
     * "active", "disabled", "expired".
     */
    "status": "pending" | "active" | "disabled" | "expired" | (string & {});
    /**
     * The owning subscription. Null when the key belongs to an order line. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The owning subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA".
     */
    "subscription_line_item_id": string | null;
    /**
     * The key's position on the owning line, starting at 1. For a bundle line, keys are numbered
     * in bundle_components order. Use bundle_component_id to identify the component. Format:
     * int32.
     */
    "unit_ordinal": number;
    /**
     * When the license key version last changed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /**
     * The product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A top-level child of a license key representing one of the buyer's installations. */
export type BuyerLicenseKeyActivation = {
    /**
     * Whether the buyer can release this activation. [] (Value): {@link BuyerAction}. One thing a
     * buyer can do with an order, subscription, invoice or return they read through /v1/me. Show
     * the actions with is_required as what needs the buyer's attention, and the first available
     * action as the primary action on the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * When the activation was last checked, updated at most once an hour. Null when the activation
     * has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "last_validated_at": string | null;
    /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
    "license_key_activation_id": string;
    /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /** The name supplied by the app. Null when erased. */
    "name": string | null;
    /** The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". */
    "product_id": string;
    /**
     * When the activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "released_at": string | null;
    /** The activation state. Value enum: "active", "released". */
    "status": "active" | "released" | (string & {});
    /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
    "variant_id": string;
};
