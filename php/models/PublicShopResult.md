[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PublicShopResult

Public shop and resolution context.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `categories` | Required | Array of [PublicShopCategory](../models/PublicShopCategory.md#publicshopcategory) | Active categories of the returned listings, sorted by name. `categories[]`: [field definitions](../models/PublicShopResponse.md#publicshopresponsedatacategories). |
| `checkout_start_due_at` | Required | string | Deadline for starting checkout. Format: `date-time`. |
| `checkout_theme` | Optional | [CheckoutTheme](../models/CheckoutTheme.md#checkouttheme) | The shop's theme from current merchant branding settings, including when the shop is closed. A logo choice can be the only field in the theme. The default header style alone leaves the theme omitted. Presentation settings for a hosted buyer page, drawn from the merchant's branding and any overrides for that page. |
| `legal` | Optional | [CheckoutLegalConfig](../models/CheckoutLegalConfig.md#checkoutlegalconfig) | Checkout policy links and terms acceptance settings. Legal settings for a checkout: whether buyers must accept terms, and links to the terms, refund policy, shipping policy, and contract. |
| `listings` | Required | Array of [PublicShopListingSummary](../models/PublicShopListingSummary.md#publicshoplistingsummary) | Sellable listings in display order. `listings[]`: [field definitions](../models/PublicShopResponse.md#publicshopresponsedatalistings). |
| `merchant_icon` | Optional | [Image](../models/Image.md#image) | Merchant icon. An image with its URL, size, and alt text. |
| `merchant_logo` | Optional | [Image](../models/Image.md#image) | Merchant logo. An image with its URL, size, and alt text. |
| `merchant_name` | Optional | string | Merchant display name. |
| `merchant_support` | Optional | [CheckoutMerchantSupport](../models/CheckoutMerchantSupport.md#checkoutmerchantsupport) | Merchant support contact information. The merchant's support contact. Each field is omitted when the merchant has not set it. `merchant_support`: [field definitions](../models/PublicShopResponse.md#publicshopresponsedatamerchant_support). |
| `resolution_context` | Required | string | Private context for starting checkout from this shop. |
| `resolution_context_expires_at` | Required | string | Resolution context expiry. Format: `date-time`. |
| `sale_prices_expires_at` | Optional | string | When the sale prices in this response expire, at the next scheduled automatic line promotion start or end. Read the page again at that time. Omitted when no change is scheduled. Format: `date-time`. |
| `shop` | Required | [PublicShop](../models/PublicShop.md#publicshop) | Shop details. Buyer-facing shop. `shop`: [field definitions](../models/PublicShopResponse.md#publicshopresponsedatashop). |
| `show_flint_mark` | Required | boolean | Whether the hosted shop shows the Flint mark. |

### PublicShopResult.categories[]

Field definitions: [PublicShopResponse.data.categories[]](../models/PublicShopResponse.md#publicshopresponsedatacategories).

### PublicShopResult.listings[]

Field definitions: [PublicShopResponse.data.listings[]](../models/PublicShopResponse.md#publicshopresponsedatalistings).

### PublicShopResult.merchant_support

Field definitions: [PublicShopResponse.data.merchant_support](../models/PublicShopResponse.md#publicshopresponsedatamerchant_support).

### PublicShopResult.shop

Field definitions: [PublicShopResponse.data.shop](../models/PublicShopResponse.md#publicshopresponsedatashop).

