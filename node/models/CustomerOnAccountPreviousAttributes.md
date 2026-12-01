[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccountPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. `credit_limit_money`: [declared alternatives](../models/CustomerOnAccountPreviousAttributes.md#customeronaccountpreviousattributescredit_limit_money). |
| `enabled` | Optional | boolean or null | Whether this customer can place orders on account at checkouts that offer it. `enabled`: [declared alternatives](../models/CustomerOnAccountPreviousAttributes.md#customeronaccountpreviousattributesenabled). |

### CustomerOnAccountPreviousAttributes.credit_limit_money

The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CustomerOnAccountPreviousAttributes.credit_limit_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CustomerOnAccountPreviousAttributes.credit_limit_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. 

### CustomerOnAccountPreviousAttributes.credit_limit_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CustomerOnAccountPreviousAttributes.credit_limit_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CustomerOnAccountPreviousAttributes.enabled

### CustomerOnAccountPreviousAttributes.enabled variant 1

anyOf variant 1: Whether this customer can place orders on account at checkouts that offer it..

- Value shape: boolean. Whether this customer can place orders on account at checkouts that offer it. 

### CustomerOnAccountPreviousAttributes.enabled variant 2

anyOf variant 2.

- Value shape: null. Whether this customer can place orders on account at checkouts that offer it. 

