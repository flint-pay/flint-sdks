[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MerchantResponse

A response containing `Merchant` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [Merchant](../models/Merchant.md#merchant) | Resource, collection, or operation result returned by this request. The business accepting payments. `data`: [field definitions](../models/MerchantResponse.md#merchantresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### MerchantResponse.data

Resource, collection, or operation result returned by this request. The business accepting payments.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [Address](../models/Address.md#address) | The merchant's business address. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country. `address`: [field definitions](../models/MerchantResponse.md#merchantresponsedataaddress). |
| `api_version` | Optional | string | Default API version for requests without a Flint-Version header. Shared across live and test environments. |
| `api_version_changed_at` | Optional | string | When the merchant's default API version last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `api_version_pinned_at` | Optional | string | When the merchant's default API version was first set. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `api_version_previous` | Optional | string | The previous API version after an upgrade. Present for up to 30 days while that version is supported. |
| `api_version_rollback_expires_at` | Optional | string | When the 30-day rollback offer expires. Explicit changes to any supported version remain available afterward. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `business_name` | Optional | string | Business name buyers see on checkout, payment links, and receipts. Once the merchant starts verification, it stays in sync with the business name on the live Stripe account: a change on either side applies, and the latest change wins. |
| `business_type` | Optional | string | Merchant's business type. - `other`: A business type Flint does not map yet. Values: `"individual"`, `"company"`, `"non_profit"`, `"government_entity"`, `"other"`. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `email` | Required | string or null | The account's contact email address. A new account starts with the sign-up email. `null` when none is set. |
| `icon` | Optional | [ImageAttachment](../models/ImageAttachment.md#imageattachment) | A square image, at least 128 by 128 pixels, shown where the store needs a small mark: browser tabs and compact headers. An image attached to a resource, with its display properties and attachment metadata. `icon`: [field definitions](../models/MerchantResponse.md#merchantresponsedataicon). |
| `logo` | Optional | [ImageAttachment](../models/ImageAttachment.md#imageattachment) | The merchant's public brand mark. An image attached to a resource, with its display properties and attachment metadata. `logo`: [field definitions](../models/MerchantResponse.md#merchantresponsedatalogo). |
| `merchant_id` | Required | string | Stable identifier of the merchant. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `metadata` | Optional | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `payments_account` | Required | [PaymentsAccount](../models/PaymentsAccount.md#paymentsaccount) | The account payments run on in the environment selected by the credential. The account used to process payments in the environment selected by the credential. |
| `phone` | Optional | string | The account's contact phone number, in international format such as +12125551234. |
| `readiness` | Required | [MerchantReadiness](../models/MerchantReadiness.md#merchantreadiness) | Whether the merchant can accept payments and receive payouts, and what is still needed. A merchant's readiness to accept payments and receive payouts, with per-capability status, outstanding requirements, and optional recommendations. `readiness`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadiness). |
| `status` | Required | string | Whether Flint lets the account operate. `readiness` says whether payments and payouts are available. Values: `"active"`, `"suspended"`, `"restricted"`, `"closed"`. |
| `support_email` | Optional | string | Support email address shown to buyers, for example on receipts and checkout. |
| `support_phone` | Optional | string | Support phone number shown to buyers, in international format such as +12125551234. |
| `support_url` | Optional | string | Support page shown to buyers. |
| `timezone` | Optional | string | Business IANA time zone, such as America/New_York. If no zone is saved, GET /v1/merchant returns a zone inferred from live business geography when one is available, and omits the field otherwise. Existing resources keep their saved time zone. |
| `timezone_inferred` | Optional | boolean | True when GET /v1/merchant inferred timezone because the merchant has no saved business time zone. Omitted otherwise. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Merchant version. Profile, status, and API version changes advance this version, including business name and business type changes synced from the payment provider. Payments account ownership changes also advance the version. Readiness updates alone do not. Format: `int64`. minimum: `1`. |
| `website_url` | Optional | string | The business's website. |

### MerchantResponse.data.address

The merchant's business address. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country.

Field definitions: [shared fields](AddressInput.md#addressinput).

### MerchantResponse.data.icon

A square image, at least 128 by 128 pixels, shown where the store needs a small mark: browser tabs and compact headers. An image attached to a resource, with its display properties and attachment metadata.

Field definitions: [shared fields](ImageAttachmentInput.md#imageattachmentinput).

### MerchantResponse.data.logo

The merchant's public brand mark. An image attached to a resource, with its display properties and attachment metadata.

Field definitions: [shared fields](ImageAttachmentInput.md#imageattachmentinput).

### MerchantResponse.data.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### MerchantResponse.data.readiness

Whether the merchant can accept payments and receive payouts, and what is still needed. A merchant's readiness to accept payments and receive payouts, with per-capability status, outstanding requirements, and optional recommendations.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `capabilities` | Required | Array of [CapabilityReadiness](../models/CapabilityReadiness.md#capabilityreadiness) | Readiness of each payment and money movement capability, with its own status, requirements, and next actions. `capabilities[]`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadinesscapabilities). |
| `observed_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `payments` | Required | [ReadinessAxis](../models/ReadinessAxis.md#readinessaxis) | Readiness to accept payments. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it. `payments`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadinesspayments). |
| `payouts` | Required | [ReadinessAxis](../models/ReadinessAxis.md#readinessaxis) | Readiness to receive payouts. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it. `payouts`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadinesspayouts). |
| `recommendations` | Optional | Array of [ReadinessRecommendation](../models/ReadinessRecommendation.md#readinessrecommendation) | Requirements the payment processor recommends but doesn't need to keep payments and payouts running. They never change readiness status. Empty when there are none. Each code appears once, with `identity_verification` first and the rest ordered by code. |
| `requirements` | Required | [ReadinessRequirements](../models/ReadinessRequirements.md#readinessrequirements) | Account information still needed, grouped by when it is due. Each capability also lists the requirements that affect it. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification. `requirements`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadinessrequirements). |
| `review_blocks_captures` | Optional | boolean | Whether Flint's review prevents capturing authorized payments. Omitted when capture review status is unavailable. |

### MerchantResponse.data.readiness.capabilities[]

Merchant capability readiness for a payment or money movement capability.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocked_since` | Optional | string or null | Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `capability` | Required | string | Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. Values: [9 declared values](CapabilityReadinessInput.md#capabilityreadinessinput-capability-values). |
| `domain` | Required | string | Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. Values: `"money_movement"`, `"payments"`. |
| `next_actions` | Required | Array of [ReadinessAction](../models/ReadinessAction.md#readinessaction) | Actions that can remediate or refresh this capability when Flint can suggest one. |
| `requirements` | Required | [ReadinessRequirements](../models/ReadinessRequirements.md#readinessrequirements) | Merchant requirements that affect this capability. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification. `requirements`: [field definitions](../models/MerchantResponse.md#merchantresponsedatareadinesscapabilitiesrequirements). |
| `status` | Required | string | Current readiness status for this capability. Values: `"ready"`, `"pending"`, `"blocked"`, `"not_requested"`, `"not_available"`. |
| `status_reason` | Optional | string | Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Values: [23 declared values](CapabilityReadinessInput.md#capabilityreadinessinput-status_reason-values). |

### MerchantResponse.data.readiness.capabilities[].requirements

Merchant requirements that affect this capability. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currently_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `disabled_reason` | Optional | string | Why the account is disabled. Omitted when it isn't. Values: [7 declared values](#merchantresponsedatareadinesscapabilitiesrequirements-disabled_reason-values). |
| `due_at` | Optional | string | Time by which the merchant must submit currently due requirements to keep payments and payouts running, as an RFC 3339 UTC timestamp. Omitted when no submission deadline is set. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `errors` | Required | Array of [ReadinessRequirementError](../models/ReadinessRequirementError.md#readinessrequirementerror) | Verification failures and how to resolve them. Empty when no failures are reported. Ordered by past-due requirements, then currently due, then other requirements; unique by requirement and code. A failure can name a requirement outside the due lists. |
| `eventually_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `past_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `pending_verification` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `rejected_by` | Optional | string | Who rejected the account. Present only when `disabled_reason` is `account_rejected`. Values: `"flint"`, `"payment_processor"`. |
| `upcoming_due` | Required | Array of string | Flint requirement codes the payment processor will start requiring on `upcoming_due_at`. Submit them before then; after that they move to `currently_due` or `past_due`. Empty when nothing is scheduled. New codes can appear; treat an unknown code as additional_account_information. |
| `upcoming_due_at` | Optional | string | Time at which the `upcoming_due` requirements start to apply, as an RFC 3339 UTC timestamp. Omitted when none are scheduled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

#### MerchantResponse.data.readiness.capabilities[].requirements disabled_reason values

- `"account_attention_required"`
- `"account_paused"`
- `"account_rejected"`
- `"account_requirements_due"`
- `"account_under_review"`
- `"requirements_past_due"`
- `"requirements_pending_verification"`

### MerchantResponse.data.readiness.payments

Readiness to accept payments. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocked_since` | Optional | string or null | Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `next_actions` | Required | Array of [ReadinessAction](../models/ReadinessAction.md#readinessaction) | Steps that move this area toward `ready`. Empty when there is nothing to do. |
| `status` | Required | string | Whether this area works now. `status_reason` says why when the status is neither `ready` nor `not_requested`. Values: `"ready"`, `"pending"`, `"blocked"`, `"not_requested"`, `"not_available"`. |
| `status_reason` | Optional | string | Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Values: [23 declared values](CapabilityReadinessInput.md#capabilityreadinessinput-status_reason-values). |
| `upcoming_block_at` | Optional | string or null | When the next scheduled block takes effect, as an RFC 3339 UTC timestamp. Omitted when this area is already blocked or no block is expected. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `upcoming_block_reason` | Optional | string or null | The readiness reason expected when a scheduled block takes effect. Omitted when this area is already blocked or no block is expected. Values: [24 declared values](ReadinessAxisInput.md#readinessaxisinput-upcoming_block_reason-values). |

### MerchantResponse.data.readiness.payouts

Readiness to receive payouts. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it.

Field definitions: [shared fields](#merchantresponsedatareadinesspayments).

### MerchantResponse.data.readiness.requirements

Account information still needed, grouped by when it is due. Each capability also lists the requirements that affect it. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currently_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `disabled_reason` | Optional | string | Why the account is disabled. Omitted when it isn't. Values: [7 declared values](#merchantresponsedatareadinessrequirements-disabled_reason-values). |
| `due_at` | Optional | string | Time by which the merchant must submit currently due requirements to keep payments and payouts running, as an RFC 3339 UTC timestamp. Omitted when no submission deadline is set. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `errors` | Required | Array of [ReadinessRequirementError](../models/ReadinessRequirementError.md#readinessrequirementerror) | Verification failures and how to resolve them. Empty when no failures are reported. Ordered by past-due requirements, then currently due, then other requirements; unique by requirement and code. A failure can name a requirement outside the due lists. |
| `eventually_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `past_due` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `pending_verification` | Required | Array of string | Flint requirement codes the payment processor needs to keep payments and payouts running. Requirements it only recommends are in `readiness.recommendations`. New codes can appear. Treat an unknown code as additional_account_information. Items values: [37 declared values](MerchantAccountSessionCreateRequestInput.md#merchantaccountsessioncreaterequestinput-targeted_requirements--values). |
| `rejected_by` | Optional | string | Who rejected the account. Present only when `disabled_reason` is `account_rejected`. Values: `"flint"`, `"payment_processor"`. |
| `upcoming_due` | Required | Array of string | Flint requirement codes the payment processor will start requiring on `upcoming_due_at`. Submit them before then; after that they move to `currently_due` or `past_due`. Empty when nothing is scheduled. New codes can appear; treat an unknown code as additional_account_information. |
| `upcoming_due_at` | Optional | string | Time at which the `upcoming_due` requirements start to apply, as an RFC 3339 UTC timestamp. Omitted when none are scheduled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

#### MerchantResponse.data.readiness.requirements disabled_reason values

- `"account_attention_required"`
- `"account_paused"`
- `"account_rejected"`
- `"account_requirements_due"`
- `"account_under_review"`
- `"requirements_past_due"`
- `"requirements_pending_verification"`

### MerchantResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

