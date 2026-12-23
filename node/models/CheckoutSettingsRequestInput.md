[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSettingsRequestInput

Request input. Response: [CheckoutSettings](../models/CheckoutSettings.md#checkoutsettings).

Changes to merchant checkout defaults. Fields you omit keep their saved value.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `default_delivery_methods` | Optional | [CheckoutDefaultDeliveryMethodsRequestInput](../models/CheckoutDefaultDeliveryMethodsRequestInput.md#checkoutdefaultdeliverymethodsrequestinput) | Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged. |
| `default_expires_in_seconds` | Optional | integer | Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice checkout sessions instead use the fixed deadline of the active invoice public-link generation. Format: `int64`. minimum: `60`. maximum: `86400`. |
| `enabled_payment_options` | Optional | Array of string | Payment options checkout offers by default. Effective settings fill in card, apple_pay, and google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant settings requests ACH Direct Debit for your payment account; Flint refuses it before the account is set up, for a payment account outside the US, and in location or device settings. Each option shows only when it is available for the payment account and order. Items: minLength: `1`. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`. |
| `home_shop_id` | Optional | string or null | The live shop to open at the root of your checkout hostname. Send null to clear it. minLength: `1`. pattern: `^shop_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `promotion_codes_enabled` | Optional | boolean | Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or headless; when unset, hosted checkout offers code entry only while an active code promotion exists in this environment. Read can_apply_promotion_code on the session. Object-level promotion_config.codes_enabled can override it for a session or payment link. |
| `recovery_email` | Optional | [CheckoutRecoveryEmailSettingsRequestInput](../models/CheckoutRecoveryEmailSettingsRequestInput.md#checkoutrecoveryemailsettingsrequestinput) | Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay. Checkout reminder email settings. On update, an omitted field keeps its value. |
| `require_billing_address` | Optional | boolean | Whether hosted checkout requires the buyer's billing address before payment. Defaults to false; a payment option can still require billing details. A checkout session or payment link can override it with `buyer_fields`. |
| `require_email` | Optional | boolean | Whether hosted checkout requires the buyer's email address before payment. Defaults to true for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a session, link, or shop to override this setting. Subscription plan and event checkout always require email. |
| `require_phone` | Optional | boolean | Whether hosted checkout requires the buyer's phone number before payment. Defaults to false. A checkout session or payment link can override it with `buyer_fields`. |
| `saved_payment_details` | Optional | [CheckoutSavedPaymentDetailsSettingsRequestInput](../models/CheckoutSavedPaymentDetailsSettingsRequestInput.md#checkoutsavedpaymentdetailssettingsrequestinput) | Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on. Saved payment details settings for hosted checkout. On update, an omitted field keeps its value. |

