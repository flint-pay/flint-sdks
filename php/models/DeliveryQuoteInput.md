[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DeliveryQuoteInput

An estimate of available delivery options and their prices.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `basis_delivery_quote_id` | Optional | string | The earlier delivery quote this quote was priced from. Omitted when it was not priced from one. Example: `"dqt_01KEZF7C009EB1AVCDJBN4BBVV"`. |
| `basis_delivery_selection_id` | Optional | string | The delivery selection this quote was priced from. Omitted when it was not priced from one. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. |
| `buyer_location` | Optional | [DeliveryBuyerLocationResourceInput](../models/DeliveryBuyerLocationResourceInput.md#deliverybuyerlocationresourceinput) | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. The normalized buyer address or coordinate used for this quote. |
| `buyer_reasons` | Required | Array of string | Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. Items values: [9 declared values](#deliveryquoteinput-buyer_reasons--values). |
| `checkout_session_id` | Optional | string | Always present with an API key or dashboard credential. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `choice_groups` | Required | Array of [DeliveryQuoteChoiceGroupResourceInput](../models/DeliveryQuoteChoiceGroupResourceInput.md#deliveryquotechoicegroupresourceinput) | Groups of order items that each choose their own delivery option. |
| `created_at` | Required | string | When Flint created this quote. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `delivery_quote_id` | Required | string | Unique identifier for this delivery quote, prefixed `dqt_`. Example: `"dqt_01KEZF7C009EB1AVCDJBN4BBVV"`. |
| `delivery_revocation_id` | Required | string or null | The delivery revocation that revoked this quote. `null` when no revocation applies. Example: `"drev_01KEZF7C007Q141XJ28YAAC87B"`. |
| `destination_address` | Optional | [AddressInput](../models/AddressInput.md#addressinput) | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country. |
| `evaluated_at` | Required | string | Time Flint priced this quote. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `evaluation_status` | Required | string | How completely Flint evaluated the candidate delivery methods. Values: `"complete"`, `"incomplete"`, `"degraded"`. |
| `expires_at` | Required | string | Authoritative expiry for this quote: 24 hours when every method uses fixed, tiered, or rate_table pricing, and at most 15 minutes otherwise. For a cart with tracked inventory and no calculated pricing method, the quote lasts up to 5 minutes. Read this value from every response. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `input_requirements` | Required | Array of [DeliveryInputRequirementInput](../models/DeliveryInputRequirementInput.md#deliveryinputrequirementinput) | Inputs the delivery methods need. A quote requirement, such as the destination address, is input a method needs before Flint can price it. A selection requirement is input a delivery selection needs before payment, such as a recipient field or delivery window an option requires. A method that waits on the buyer's address or store, or on an address the buyer must correct, already lists the recipient fields it requires. Those requirements name the method's choice group and have no delivery_option_ids. |
| `inventory_reservation_ids` | Optional | Array of string | The cart reservation IDs the merchant supplied for routing credit. Omitted from checkout-credential responses; reservation quantities and details are never included. Items: Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. |
| `inventory_unavailable` | Optional | boolean | True when a required delivery group has no option and a candidate lacks the requested stock. |
| `merchant_diagnostics` | Optional | Array of [DeliveryMerchantDiagnosticInput](../models/DeliveryMerchantDiagnosticInput.md#deliverymerchantdiagnosticinput) | Always present with an API key or dashboard credential. |
| `methods` | Optional | Array of [DeliveryQuoteMethodResourceInput](../models/DeliveryQuoteMethodResourceInput.md#deliveryquotemethodresourceinput) | Delivery methods evaluated for this quote. |
| `order_id` | Optional | string | Always present with an API key or dashboard credential. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `pending_caller_rate_requests` | Optional | Array of [DeliveryPendingCallerRateRequestInput](../models/DeliveryPendingCallerRateRequestInput.md#deliverypendingcallerraterequestinput) | Delivery methods that wait for your integration to supply a rate. Supply them with `method_results` in a new quote. |
| `revocation_reason` | Optional | string | Why the quote was revoked: the reason on the delivery revocation that fenced a dependency this quote used. Present when status is revoked. Values: `"unsafe_configuration"`, `"location_unavailable"`, `"credential_compromise"`, `"legal_requirement"`, `"other"`. |
| `revoked_at` | Optional | string | Time the quote was revoked. Omitted until a delivery revocation revokes it. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `selection_required` | Required | boolean | Whether the buyer must choose a delivery option before paying. |
| `stale_reason` | Optional | string | Why this quote can no longer be used. Request a new quote. Omitted unless `status` is `stale`. Values: `"checkout_changed"`, `"selection_changed"`, `"eligibility_changed"`, `"inventory_changed"`, `"authority_changed"`, `"superseded_by_priced_quote"`. |
| `status` | Required | string | Whether the quote can be selected now, derived from the current checkout or renewal order on every read. Values: `"active"`, `"consumed"`, `"stale"`, `"expired"`, `"revoked"`. |
| `superseded_by_delivery_quote_id` | Optional | string | The priced delivery quote that replaced this quote. Its basis_delivery_quote_id names this quote. Example: `"dqt_01KEZF7C009EB1AVCDJBN4BBVV"`. |

#### DeliveryQuoteInput buyer_reasons [] values

- `"address_required"`
- `"address_incomplete"`
- `"address_needs_review"`
- `"country_not_served"`
- `"outside_delivery_area"`
- `"no_pickup_location_nearby"`
- `"unavailable_for_these_items"`
- `"temporarily_unavailable"`
- `"out_of_stock"`

