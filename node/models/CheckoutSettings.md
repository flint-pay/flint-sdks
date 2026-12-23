[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSettings







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `default_delivery_methods` | Optional | [CheckoutDefaultDeliveryMethods](../models/CheckoutDefaultDeliveryMethods.md#checkoutdefaultdeliverymethods) | Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only. `default_delivery_methods`: [declared alternatives](../models/CheckoutSettings.md#checkoutsettings-variant-1default_delivery_methods), [declared alternatives](../models/CheckoutSettings.md#checkoutsettings-variant-2default_delivery_methods). |
| `default_expires_in_seconds` | Optional | integer | Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice checkout sessions instead use the fixed deadline of the active invoice public-link generation. Format: `int64`. minimum: `60`. maximum: `86400`. |
| `enabled_payment_options` | Optional | Array of string | Payment options checkout offers by default. Effective settings fill in card, apple_pay, and google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant settings requests ACH Direct Debit for your payment account; Flint refuses it before the account is set up, for a payment account outside the US, and in location or device settings. Each option shows only when it is available for the payment account and order. Items: minLength: `1`. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `home_shop_id` | Optional | string or null | Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `promotion_codes_enabled` | Optional | boolean | Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or headless; when unset, hosted checkout offers code entry only while an active code promotion exists in this environment. Read can_apply_promotion_code on the session. Object-level promotion_config.codes_enabled can override it for a session or payment link. |
| `recovery_email` | Optional | [CheckoutRecoveryEmailSettings](../models/CheckoutRecoveryEmailSettings.md#checkoutrecoveryemailsettings) | Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay. `recovery_email`: [field definitions](../models/CheckoutSettings.md#checkoutsettings-variant-1recovery_email), [field definitions](../models/CheckoutSettings.md#checkoutsettings-variant-2recovery_email). |
| `require_billing_address` | Optional | boolean | Whether hosted checkout requires the buyer's billing address before payment. Defaults to false; a payment option can still require billing details. A checkout session or payment link can override it with `buyer_fields`. |
| `require_email` | Optional | boolean | Whether hosted checkout requires the buyer's email address before payment. Defaults to true for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a session, link, or shop to override this setting. Subscription plan and event checkout always require email. |
| `require_phone` | Optional | boolean | Whether hosted checkout requires the buyer's phone number before payment. Defaults to false. A checkout session or payment link can override it with `buyer_fields`. |
| `saved_payment_details` | Optional | [CheckoutSavedPaymentDetailsSettings](../models/CheckoutSavedPaymentDetailsSettings.md#checkoutsavedpaymentdetailssettings) | Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on. `saved_payment_details`: [field definitions](../models/CheckoutSettings.md#checkoutsettings-variant-1saved_payment_details), [field definitions](../models/CheckoutSettings.md#checkoutsettings-variant-2saved_payment_details). |

### CheckoutSettings variant 1

anyOf variant 1: Declared schema CheckoutSettings. Merchant defaults for checkout: delivery methods, expiration, payment options, required contact fields, promotion codes, recovery email, and saved payment details..

- Constraints for `home_shop_id`: The live shop that opens at the root of your checkout hostname. Null when none is selected. pattern: `^shop_[0-9A-HJKMNP-TV-Z]{26}$`.

### CheckoutSettings variant 2

anyOf variant 2: Declared schema CheckoutSettingsRequest. Changes to merchant checkout defaults. Fields you omit keep their saved value..

- Constraints for `home_shop_id`: The live shop to open at the root of your checkout hostname. Send null to clear it. minLength: `1`. pattern: `^shop_[0-9A-HJKMNP-TV-Z]{26}$`.

### CheckoutSettings variant 1.default_delivery_methods

Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.

Field definitions: [shared fields](CheckoutDefaultDeliveryMethods.md#checkoutdefaultdeliverymethods).

### CheckoutSettings variant 1.default_delivery_methods variant 1: `mode` = `"all_active"`

oneOf with mode: "all_active": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Condition: not (present(`delivery_method_ids`)).
- Optional: `delivery_method_ids`.
- Constraints for `mode`: Values: `"all_active"`.

### CheckoutSettings variant 1.default_delivery_methods variant 2: `mode` = `"listed"`

oneOf with mode: "listed": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Required: `delivery_method_ids`.
- Constraints for `mode`: Values: `"listed"`.

### CheckoutSettings variant 1.recovery_email

Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay. Checkout reminder email settings. On update, an omitted field keeps its value.

Field definitions: [shared fields](CheckoutRecoveryEmailSettings.md#checkoutrecoveryemailsettings).

### CheckoutSettings variant 1.saved_payment_details

Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on. Saved payment details settings for hosted checkout. On update, an omitted field keeps its value.

Field definitions: [shared fields](CheckoutSavedPaymentDetailsSettings.md#checkoutsavedpaymentdetailssettings).

### CheckoutSettings variant 2.default_delivery_methods

Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.

Field definitions: [shared fields](CheckoutDefaultDeliveryMethods.md#checkoutdefaultdeliverymethods).

### CheckoutSettings variant 2.default_delivery_methods variant 1: `mode` = `"all_active"`

oneOf with mode: "all_active": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Condition: not (present(`delivery_method_ids`)).
- Optional: `delivery_method_ids`.
- Constraints for `mode`: Values: `"all_active"`.

### CheckoutSettings variant 2.default_delivery_methods variant 2: `mode` = `"listed"`

oneOf with mode: "listed": Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged..

- Required: `delivery_method_ids`.
- Constraints for `mode`: Values: `"listed"`.

### CheckoutSettings variant 2.recovery_email

Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay. Checkout reminder email settings. On update, an omitted field keeps its value.

Field definitions: [shared fields](CheckoutRecoveryEmailSettings.md#checkoutrecoveryemailsettings).

### CheckoutSettings variant 2.saved_payment_details

Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on. Saved payment details settings for hosted checkout. On update, an omitted field keeps its value.

Field definitions: [shared fields](CheckoutSavedPaymentDetailsSettings.md#checkoutsavedpaymentdetailssettings).

