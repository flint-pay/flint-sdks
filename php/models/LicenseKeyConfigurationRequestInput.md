[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LicenseKeyConfigurationRequestInput

Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `activation_limit` | Optional | integer or null | Maximum active devices per key. Omit or send null for no limit. Format: `int32`. minimum: `1`. maximum: `10000`. |
| `email_delivery_enabled` | Optional | boolean | Whether Flint emails keys to the buyer. Defaults to true. Default: `true`. |
| `key_prefix` | Optional | string | Prefix shown before each generated key. Omit for no prefix. minLength: `2`. maxLength: `8`. pattern: `^[A-Z0-9]{2,8}$`. |
| `license_key_pool_id` | Conditional | string | Active pool in this merchant and environment. Required when source is pool. minLength: `1`. pattern: `^lkp_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"lkp_01KEZF7C00AQV1X2DPWG2NXS7H"`. |
| `source` | Required | string | Source of the license keys. Values: `"generated"`, `"pool"`. |
| `validity_period_days` | Optional | integer or null | Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Omit or send null for no expiry. Format: `int32`. minimum: `1`. maximum: `36500`. |

### LicenseKeyConfigurationRequestInput variant 1: `source` = `"generated"`

oneOf with source: "generated": Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update..

- Optional: `license_key_pool_id`.
- Constraints for `source`: Values: `"generated"`.

### LicenseKeyConfigurationRequestInput variant 2: `source` = `"pool"`

oneOf with source: "pool": Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update..

- Required: `license_key_pool_id`.
- Constraints for `source`: Values: `"pool"`.

