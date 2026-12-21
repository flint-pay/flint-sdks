import type {
    GiftCardFundingSourceAdjustmentPreviousAttributes,
    GiftCardFundingSourceAdjustmentRequestInput,
    GiftCard,
    GiftCardFundingDispute,
    GiftCardFundingSource,
    GiftCardFundingDisputePreviousAttributes
} from './types-30.js';
import type { MoneyValue, MoneyValuePreviousAttributes } from './types-49.js';
import type { MerchantWebhookEnvelope } from './types-48.js';
import type { ResponseMeta } from './types-68.js';
import type { InputValue } from '../runtime.js';
import type {
    ImportEntryRejection,
    ImportGiftCardRequest,
    ImportEntryRejectionInput,
    ImportGiftCardRequestInput
} from './types-33.js';
import type {
    GiftCardPurchaseRefundAllocation,
    GiftCardPurchaseRefundValueHold,
    GiftCardPurchaseRestoration,
    GiftCardRefundProvenance,
    GiftCardPurchaseRefundAllocationPreviousAttributes,
    GiftCardPurchaseRefundValueHoldPreviousAttributes,
    GiftCardPurchaseRestorationPreviousAttributes,
    GiftCardRefundProvenancePreviousAttributes
} from './types-32.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { CreateGiftCardLoadRequestInput } from './types-11.js';
import type { DisputesAcceptParams } from './types-28.js';
import type { CancelGiftCardNotificationRequestInput } from './types-5.js';
/** The `external_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceExternalPayment = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "external_payment". */
    "funding_source_type": "external_payment" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "external_payment". */
    "funding_source_type"?: unknown;
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
}));
export type GiftCardFundingSourceExternalPaymentPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "external_payment". anyOf[1] (Value): string. Where
     * the value came from. Value enum: "external_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("external_payment" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "external_payment". anyOf[1] (Value): any. Where the
     * value came from. Value enum: "external_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `external_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceExternalPaymentRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "external_payment". */
    "funding_source_type": "external_payment";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "external_payment". */
    "funding_source_type"?: ("external_payment") & ("external_payment");
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
})
    & (({
    "payment_intent_id"?: never;
}) & ({
    "order_id"?: never;
})));
/** The `flint_manual_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceFlintManualPayment = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "flint_manual_payment". */
    "funding_source_type": "flint_manual_payment" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id": string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "flint_manual_payment". */
    "funding_source_type"?: unknown;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id": string;
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
}));
export type GiftCardFundingSourceFlintManualPaymentPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "flint_manual_payment". anyOf[1] (Value): string.
     * Where the value came from. Value enum: "flint_manual_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("flint_manual_payment" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "flint_manual_payment". anyOf[1] (Value): any. Where
     * the value came from. Value enum: "flint_manual_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `flint_manual_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceFlintManualPaymentRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "flint_manual_payment". */
    "funding_source_type": "flint_manual_payment";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "flint_manual_payment". */
    "funding_source_type"?: ("flint_manual_payment") & ("flint_manual_payment");
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
})
    & ({
    "payment_intent_id"?: never;
}));
/** The `flint_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceFlintPayment = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "flint_payment". */
    "funding_source_type": "flint_payment" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "flint_payment". */
    "funding_source_type"?: unknown;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
}));
export type GiftCardFundingSourceFlintPaymentPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "flint_payment". anyOf[1] (Value): string. Where the
     * value came from. Value enum: "flint_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("flint_payment" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "flint_payment". anyOf[1] (Value): any. Where the
     * value came from. Value enum: "flint_payment". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `flint_payment` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceFlintPaymentRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "flint_payment". */
    "funding_source_type": "flint_payment";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "flint_payment". */
    "funding_source_type"?: ("flint_payment") & ("flint_payment");
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
})
    & ({
    "order_manual_payment_id"?: never;
}));
/** The `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceGiftCardPurchaseRefundRecovery = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "gift_card_purchase_refund_recovery". */
    "funding_source_type": "gift_card_purchase_refund_recovery" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "gift_card_purchase_refund_recovery". */
    "funding_source_type"?: unknown;
}));
export type GiftCardFundingSourceGiftCardPurchaseRefundRecoveryPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "gift_card_purchase_refund_recovery". anyOf[1]
     * (Value): string. Where the value came from. Value enum:
     * "gift_card_purchase_refund_recovery". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("gift_card_purchase_refund_recovery" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "gift_card_purchase_refund_recovery". anyOf[1]
     * (Value): any. Where the value came from. Value enum: "gift_card_purchase_refund_recovery".
     * anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "gift_card_purchase_refund_recovery". */
    "funding_source_type": "gift_card_purchase_refund_recovery";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "gift_card_purchase_refund_recovery". */
    "funding_source_type"?: ("gift_card_purchase_refund_recovery") & ("gift_card_purchase_refund_recovery");
})
    & (({
    "payment_intent_id"?: never;
}) & ({
    "order_manual_payment_id"?: never;
})));
/** The `gift_card_refund` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceGiftCardRefund = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "gift_card_refund". */
    "funding_source_type": "gift_card_refund" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "gift_card_refund". */
    "funding_source_type"?: unknown;
}));
export type GiftCardFundingSourceGiftCardRefundPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "gift_card_refund". anyOf[1] (Value): string. Where
     * the value came from. Value enum: "gift_card_refund". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("gift_card_refund" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "gift_card_refund". anyOf[1] (Value): any. Where the
     * value came from. Value enum: "gift_card_refund". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `gift_card_refund` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceGiftCardRefundRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "gift_card_refund". */
    "funding_source_type": "gift_card_refund";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "gift_card_refund". */
    "funding_source_type"?: ("gift_card_refund") & ("gift_card_refund");
})
    & ({
    "payment_intent_id"?: never;
}));
/** The `import` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceImport = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "import". */
    "funding_source_type": "import" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
})
    & (({
    /** Where the value came from. Value enum: "import". */
    "funding_source_type"?: unknown;
}));
export type GiftCardFundingSourceImportPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "import". anyOf[1] (Value): string. Where the value
     * came from. Value enum: "import". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("import" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "import". anyOf[1] (Value): any. Where the value came
     * from. Value enum: "import". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `import` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceImportRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "import". */
    "funding_source_type": "import";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "import". */
    "funding_source_type"?: ("import") & ("import");
})
    & (({
    "payment_intent_id"?: never;
}) & ({
    "order_id"?: never;
})));
export type GiftCardFundingSourcePreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "external_payment", "flint_payment",
     * "flint_manual_payment", "import", "adjustment", "gift_card_refund",
     * "gift_card_purchase_refund_recovery", "store_credit". anyOf[1] (Value): string. Where the
     * value came from. Value enum: "external_payment", "flint_payment", "flint_manual_payment",
     * "import", "adjustment", "gift_card_refund", "gift_card_purchase_refund_recovery",
     * "store_credit". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("external_payment"
        | "flint_payment"
        | "flint_manual_payment"
        | "import"
        | "adjustment"
        | "gift_card_refund"
        | "gift_card_purchase_refund_recovery"
        | "store_credit"
        | (string & {}))
        | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & (((Exclude<GiftCardFundingSourceExternalPaymentPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceFlintPaymentPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceFlintManualPaymentPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceImportPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceAdjustmentPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceGiftCardRefundPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceGiftCardPurchaseRefundRecoveryPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceStoreCreditPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/**
 * Where the value of a gift card load came from, such as an external payment, a Flint payment, an
 * import, or an adjustment, with your reference for it.
 */
export type GiftCardFundingSourceRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /**
     * Where the value came from. Value enum: "external_payment", "flint_payment",
     * "flint_manual_payment", "import", "adjustment", "gift_card_refund",
     * "gift_card_purchase_refund_recovery", "store_credit".
     */
    "funding_source_type": "external_payment"
        | "flint_payment"
        | "flint_manual_payment"
        | "import"
        | "adjustment"
        | "gift_card_refund"
        | "gift_card_purchase_refund_recovery"
        | "store_credit";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & ((Exclude<GiftCardFundingSourceExternalPaymentRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceFlintPaymentRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceFlintManualPaymentRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceImportRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceAdjustmentRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceGiftCardRefundRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequestInput & object, readonly unknown[]>)
    | (Exclude<GiftCardFundingSourceStoreCreditRequestInput & object, readonly unknown[]>));
/** The `store_credit` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceStoreCredit = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "store_credit". */
    "funding_source_type": "store_credit" | (string & {});
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: string;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id": string;
})
    & (({
    /** Where the value came from. Value enum: "store_credit". */
    "funding_source_type"?: unknown;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id": string;
}));
export type GiftCardFundingSourceStoreCreditPreviousAttributes = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. anyOf[1] (Value): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. anyOf[1] (Value): string. Your reference for the payment
     * or import record that funded this value, such as a POS sale ID. Required; 1 to 255
     * characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Where the value came from. Value enum: "store_credit". anyOf[1] (Value): string. Where the
     * value came from. Value enum: "store_credit". anyOf[2] (Value): null.
     */
    "funding_source_type"?: (("store_credit" | (string & {})) | (null));
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. anyOf[1] (Value): string.
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. anyOf[1] (Value): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". anyOf[2] (Value): null.
     */
    "order_manual_payment_id"?: ((string) | (null));
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. anyOf[1] (Value): string. The original payment
     * for flint_payment or store_credit value. For standalone paid funding, use a captured payment
     * intent without an order_id. Order-linked payments fund purchased cards or store credit
     * through their order. minLength: 1. maxLength: 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * anyOf[1] (Value): string. Refund that issued this value. Present only when
     * funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
     */
    "refund_id"?: ((string) | (null));
})
    & ({
    /**
     * Where the value came from. Value enum: "store_credit". anyOf[1] (Value): any. Where the
     * value came from. Value enum: "store_credit". anyOf[2] (Value): null.
     */
    "funding_source_type"?: ((unknown) | (null) | (unknown));
});
/** The `store_credit` variant of `GiftCardFundingSource`. */
export type GiftCardFundingSourceStoreCreditRequestInput = ({
    /**
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Your reference for the payment or import record that funded this value, such as a POS sale
     * ID. Required; 1 to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string;
    /** Where the value came from. Value enum: "store_credit". */
    "funding_source_type": "store_credit";
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the manual payment on the order that funded the value. Required for
     * `flint_manual_payment`. minLength: 1. maxLength: 255. Example:
     * "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "order_manual_payment_id"?: never;
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * Refund that issued this value. Present only when funding_source_type is store_credit.
     * minLength: 1. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: never;
})
    & (({
    /** Where the value came from. Value enum: "store_credit". */
    "funding_source_type"?: ("store_credit") & ("store_credit");
    /**
     * The original payment for flint_payment or store_credit value. For standalone paid funding,
     * use a captured payment intent without an order_id. Order-linked payments fund purchased
     * cards or store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id": string;
    /**
     * ID of the order that funded the value. Required for `flint_manual_payment` and
     * `store_credit`; not accepted for `external_payment` or `import`. minLength: 1. maxLength:
     * 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
})
    & ({
    "order_manual_payment_id"?: never;
}));
/** Additional gift card import value approved for a fixed window in one environment. */
export type GiftCardImportAllowance = {
    /**
     * The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** The Dashboard user who approved the allowance. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". */
    "approved_by_user_id": string;
    /**
     * When the allowance was canceled or replaced. Present when status is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "canceled_at"?: string;
    /**
     * The Dashboard user who canceled the allowance or approved its replacement. Present when
     * status is canceled. Example: "usr_01KEZF7C00YC8757ZYP9727JM0".
     */
    "canceled_by_user_id"?: string;
    /**
     * When the allowance was approved and became available. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at": string;
    /**
     * The exclusive end of the approved window. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /** The unique ID of this approval. Example: "gcia_01KEZF7C00BNW626J5KDAZ1886". */
    "gift_card_import_allowance_id": string;
    /**
     * The waiting import this allowance was approved for, when present. Example:
     * "imp_01KEZF7C001SNC628JC5FXZ3KT".
     */
    "import_id"?: string;
    /**
     * The unused amount in USD while active. Zero after the allowance ends. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "remaining_money": MoneyValue;
    /**
     * The current status. The allowance reads as expired once its window ends. Value enum:
     * "active", "used_up", "expired", "canceled".
     */
    "status": "active" | "used_up" | "expired" | "canceled" | (string & {});
    /**
     * The value already drawn from this allowance, in USD. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "used_money": MoneyValue;
    /**
     * When the allowance was fully drawn. Present when status is used_up. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "used_up_at"?: string;
};
export type GiftCardImportAllowanceCanceledEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "approved_by_user_id": string;
            "canceled_at"?: string;
            "canceled_by_user_id"?: string;
            "created_at": string;
            "expires_at": string;
            "gift_card_import_allowance_id": string;
            "import_id"?: string;
            "remaining_money": MoneyValue;
            "status": "active" | "used_up" | "expired" | "canceled" | (string & {});
            "used_money": MoneyValue;
            "used_up_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "approved_by_user_id"?: ((string) | (null));
            "canceled_at"?: ((string) | (null));
            "canceled_by_user_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "gift_card_import_allowance_id"?: ((string) | (null));
            "import_id"?: ((string) | (null));
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            "status"?: (("active" | "used_up" | "expired" | "canceled" | (string & {})) | (null));
            "used_money"?: ((MoneyValuePreviousAttributes) | (null));
            "used_up_at"?: ((string) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "gift_card_import_allowance.canceled";
})
    & {
    "event_type": "gift_card_import_allowance.canceled";
});
export type GiftCardImportAllowanceCreatedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "approved_by_user_id": string;
            "canceled_at"?: string;
            "canceled_by_user_id"?: string;
            "created_at": string;
            "expires_at": string;
            "gift_card_import_allowance_id": string;
            "import_id"?: string;
            "remaining_money": MoneyValue;
            "status": "active" | "used_up" | "expired" | "canceled" | (string & {});
            "used_money": MoneyValue;
            "used_up_at"?: string;
        };
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "gift_card_import_allowance.created";
})
    & {
    "event_type": "gift_card_import_allowance.created";
});
export type GiftCardImportAllowanceExpiredEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "approved_by_user_id": string;
            "canceled_at"?: string;
            "canceled_by_user_id"?: string;
            "created_at": string;
            "expires_at": string;
            "gift_card_import_allowance_id": string;
            "import_id"?: string;
            "remaining_money": MoneyValue;
            "status": "active" | "used_up" | "expired" | "canceled" | (string & {});
            "used_money": MoneyValue;
            "used_up_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "approved_by_user_id"?: ((string) | (null));
            "canceled_at"?: ((string) | (null));
            "canceled_by_user_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "gift_card_import_allowance_id"?: ((string) | (null));
            "import_id"?: ((string) | (null));
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            "status"?: (("active" | "used_up" | "expired" | "canceled" | (string & {})) | (null));
            "used_money"?: ((MoneyValuePreviousAttributes) | (null));
            "used_up_at"?: ((string) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "gift_card_import_allowance.expired";
})
    & {
    "event_type": "gift_card_import_allowance.expired";
});
/** A page of `GiftCardImportAllowance` objects. */
export type GiftCardImportAllowanceListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * GiftCardImportAllowance}. Additional gift card import value approved for a fixed window in
     * one environment.
     */
    "data": Array<GiftCardImportAllowance>;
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
export type GiftCardImportAllowanceUsedUpEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "amount_money": MoneyValue;
            "approved_by_user_id": string;
            "canceled_at"?: string;
            "canceled_by_user_id"?: string;
            "created_at": string;
            "expires_at": string;
            "gift_card_import_allowance_id": string;
            "import_id"?: string;
            "remaining_money": MoneyValue;
            "status": "active" | "used_up" | "expired" | "canceled" | (string & {});
            "used_money": MoneyValue;
            "used_up_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "approved_by_user_id"?: ((string) | (null));
            "canceled_at"?: ((string) | (null));
            "canceled_by_user_id"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "expires_at"?: ((string) | (null));
            "gift_card_import_allowance_id"?: ((string) | (null));
            "import_id"?: ((string) | (null));
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            "status"?: (("active" | "used_up" | "expired" | "canceled" | (string & {})) | (null));
            "used_money"?: ((MoneyValuePreviousAttributes) | (null));
            "used_up_at"?: ((string) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "gift_card_import_allowance.used_up";
})
    & {
    "event_type": "gift_card_import_allowance.used_up";
});
export type GiftCardImportAllowancesListParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Return allowances with any of these current statuses. An allowance reads as expired as soon
     * as its window ends. Values are trimmed and deduplicated in first-seen order; empty or
     * unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "active", "used_up", "expired", "canceled". Value enum: "active", "used_up",
     * "expired", "canceled". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "active",
     * "used_up", "expired", "canceled". anyOf[1][] (Value): string. Value enum: "active",
     * "used_up", "expired", "canceled". anyOf[2] (Value): string. Value enum: "active", "used_up",
     * "expired", "canceled".
     */
    "status"?: InputValue<("active" | "used_up" | "expired" | "canceled")
        | readonly ("active" | "used_up" | "expired" | "canceled")[]>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/** A gift card to import or a row the caller rejected. */
export type GiftCardImportEntryRequest = ({
    /**
     * The gift card and value to import. A gift card with imported value. Send its existing code,
     * a notification to email a new code, or both.
     */
    "gift_card"?: ImportGiftCardRequest;
    /**
     * The ID of the card in your old system. Matching is byte for byte. Keep the gift card code
     * out of this field. minLength: 1. maxLength: 255.
     */
    "key": string;
    /**
     * Why the caller rejected the row. Keep the gift card code out of this field. Why the caller
     * rejected a row before importing it.
     */
    "rejection"?: ImportEntryRejection;
    /**
     * Where the entry came from, such as a file line. Keep the gift card code out of this field.
     * minLength: 1. maxLength: 255.
     */
    "source_reference"?: string;
})
    & ((({
    /**
     * The gift card and value to import. A gift card with imported value. Send its existing code,
     * a notification to email a new code, or both.
     */
    "gift_card": ImportGiftCardRequest;
}))
    | (({
    /**
     * Why the caller rejected the row. Keep the gift card code out of this field. Why the caller
     * rejected a row before importing it.
     */
    "rejection": ImportEntryRejection;
}))
    | (Record<string, unknown>));
/** A gift card to import or a row the caller rejected. */
export type GiftCardImportEntryRequestInput = ({
    /**
     * The gift card and value to import. A gift card with imported value. Send its existing code,
     * a notification to email a new code, or both.
     */
    "gift_card"?: ImportGiftCardRequestInput;
    /**
     * The ID of the card in your old system. Matching is byte for byte. Keep the gift card code
     * out of this field. minLength: 1. maxLength: 255.
     */
    "key": string;
    /**
     * Why the caller rejected the row. Keep the gift card code out of this field. Why the caller
     * rejected a row before importing it.
     */
    "rejection"?: ImportEntryRejectionInput;
    /**
     * Where the entry came from, such as a file line. Keep the gift card code out of this field.
     * minLength: 1. maxLength: 255.
     */
    "source_reference"?: string;
})
    & ((({
    /**
     * The gift card and value to import. A gift card with imported value. Send its existing code,
     * a notification to email a new code, or both.
     */
    "gift_card": ImportGiftCardRequestInput;
})
    & ({
    "rejection"?: never;
}))
    | (({
    /**
     * Why the caller rejected the row. Keep the gift card code out of this field. Why the caller
     * rejected a row before importing it.
     */
    "rejection": ImportEntryRejectionInput;
})
    & ({
    "gift_card"?: never;
})));
/** A page of `GiftCard` objects. */
export type GiftCardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * GiftCard}. Merchant-issued purchased gift card. Posted balance includes reserved value;
     * available value is balance minus reservations. Frozen value remains part of outstanding
     * liability. Gift cards are independent resources and cannot be transferred across merchants
     * or currencies.
     */
    "data": Array<GiftCard>;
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
 * Top-level child of a gift card. Value and consideration are separate. External funding and
 * import provenance are merchant-attested; no payment is collected by recording them. Replacement
 * refund lots retain original funding provenance and do not represent new paid funding.
 */
export type GiftCardLoad = {
    /**
     * What the buyer paid for the value, separate from `value_money`. `null` when no payment
     * amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     */
    "consideration_money": ((MoneyValue) | (null));
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Restrictions tied to original funding, including value restored to replacement cards. A win
     * clears only its own restriction. A loss keeps spending restricted until you create a gift
     * card funding disposition. [] (Value): {@link GiftCardFundingDispute}. A dispute on the
     * payment that funded a gift card load, with its status and any loss resolution.
     */
    "funding_disputes": Array<GiftCardFundingDispute>;
    /** ID of the gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". */
    "gift_card_id": string;
    /**
     * Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC".
     */
    "gift_card_load_id": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown.
     */
    "idempotency_key": string | null;
    /**
     * Pending original cash refunds holding unspent value on this descendant funding lot. Unknown
     * provider outcomes retain these holds. [] (Value): {@link GiftCardPurchaseRefundValueHold}.
     * Gift card value held back by a purchase refund, with the refund, the root gift card and
     * load, and the amount held.
     */
    "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
    /**
     * Cash refunds and manual payment reversals against this original funding load. Pending
     * refunds reserve their value; confirmed success removes it, and confirmed failure releases
     * the hold. [] (Value): {@link GiftCardPurchaseRefundAllocation}. An entry in a gift card
     * load's purchase refunds.
     */
    "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
    /**
     * Set when the buyer paid again for value that reversing a gift card purchase had removed, and
     * this load restored it. Names the original card and load, the purchase refund entry that
     * removed the value, and the purchased unit. Omitted for other loads. Links a gift card load
     * to the original card and load it restores value to after a purchase refund, for one unit of
     * an order line item.
     */
    "purchase_restoration"?: GiftCardPurchaseRestoration;
    /**
     * Traces a load made by a refund back to its original funding. `null` when the load wasn't
     * made by a refund. Traces a gift card load made by a refund back to its original funding
     * source, root gift card and load, and source refund.
     */
    "refund_provenance"?: GiftCardRefundProvenance;
    /**
     * The part of this load's value that refunds of redemptions moved onto replacement gift cards.
     * Omitted until a refund moves value. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "refund_transferred_money"?: MoneyValue;
    /**
     * The value from this load still on the card: not yet spent, reversed, or moved to a
     * replacement card. It includes value held by a reserved redemption. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "remaining_money": MoneyValue;
    /**
     * The value removed from this load by refunding or reversing the purchase that funded it. It
     * goes down again when a purchase refund fails and the value is restored. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "reversed_money": MoneyValue;
    /**
     * Where the value came from, with your reference for it. Where the value of a gift card load
     * came from, such as an external payment, a Flint payment, an import, or an adjustment, with
     * your reference for it.
     */
    "source": GiftCardFundingSource;
    /**
     * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "source_created_at": string | null;
    /**
     * The face value the load adds to the card. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "value_money": MoneyValue;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "version": number;
};
export type GiftCardLoadCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "consideration_money": ((MoneyValue) | (null));
            "created_at": string;
            "funding_disputes": Array<GiftCardFundingDispute>;
            "gift_card_id": string;
            "gift_card_load_id": string;
            "idempotency_key": string | null;
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            "refund_provenance"?: GiftCardRefundProvenance;
            "refund_transferred_money"?: MoneyValue;
            "remaining_money": MoneyValue;
            "reversed_money": MoneyValue;
            "source": GiftCardFundingSource;
            "source_created_at": string | null;
            "value_money": MoneyValue;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "gift_card_load.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "consideration_money": ((MoneyValue) | (null));
            "created_at": string;
            "funding_disputes": Array<GiftCardFundingDispute>;
            "gift_card_id": string;
            "gift_card_load_id": string;
            "idempotency_key": string | null;
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            "refund_provenance"?: GiftCardRefundProvenance;
            "refund_transferred_money"?: MoneyValue;
            "remaining_money": MoneyValue;
            "reversed_money": MoneyValue;
            "source": GiftCardFundingSource;
            "source_created_at": string | null;
            "value_money": MoneyValue;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "gift_card_load.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "gift_card_load.created";
});
/**
 * The `gift_card_load.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type GiftCardLoadCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.consideration_money (Required): {@link MoneyValue} or null. What
     * the buyer paid for the value, separate from `value_money`. `null` when no payment amount is
     * recorded. object.consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.consideration_money.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.funding_disputes (Required): Array of {@link GiftCardFundingDispute}. Restrictions
     * tied to original funding, including value restored to replacement cards. A win clears only
     * its own restriction. A loss keeps spending restricted until you create a gift card funding
     * disposition. object.funding_disputes[] (Value): {@link GiftCardFundingDispute}. A dispute on
     * the payment that funded a gift card load, with its status and any loss resolution.
     * object.gift_card_id (Required): string. ID of the gift card the load added value to.
     * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". object.gift_card_load_id (Required): string.
     * Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". object.idempotency_key (Required): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. object.purchase_refund_value_holds
     * (Optional): Array of {@link GiftCardPurchaseRefundValueHold}. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. object.purchase_refund_value_holds[] (Value): {@link
     * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund, with the
     * refund, the root gift card and load, and the amount held. object.purchase_refunds
     * (Required): Array of {@link GiftCardPurchaseRefundAllocation}. Cash refunds and manual
     * payment reversals against this original funding load. Pending refunds reserve their value;
     * confirmed success removes it, and confirmed failure releases the hold.
     * object.purchase_refunds[] (Value): {@link GiftCardPurchaseRefundAllocation}. An entry in a
     * gift card load's purchase refunds. object.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestoration}. Set when the buyer paid again for value that reversing a gift
     * card purchase had removed, and this load restored it. Names the original card and load, the
     * purchase refund entry that removed the value, and the purchased unit. Omitted for other
     * loads. Links a gift card load to the original card and load it restores value to after a
     * purchase refund, for one unit of an order line item. object.refund_provenance (Optional):
     * {@link GiftCardRefundProvenance}. Traces a load made by a refund back to its original
     * funding. `null` when the load wasn't made by a refund. Traces a gift card load made by a
     * refund back to its original funding source, root gift card and load, and source refund.
     * object.refund_transferred_money (Optional): {@link MoneyValue}. The part of this load's
     * value that refunds of redemptions moved onto replacement gift cards. Omitted until a refund
     * moves value. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.remaining_money (Required): {@link MoneyValue}. The value from this load still
     * on the card: not yet spent, reversed, or moved to a replacement card. It includes value held
     * by a reserved redemption. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reversed_money (Required): {@link MoneyValue}. The value removed
     * from this load by refunding or reversing the purchase that funded it. It goes down again
     * when a purchase refund fails and the value is restored. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.source (Required): {@link
     * GiftCardFundingSource}. Where the value came from, with your reference for it. Where the
     * value of a gift card load came from, such as an external payment, a Flint payment, an
     * import, or an adjustment, with your reference for it. object.source_created_at (Required):
     * string or null. RFC3339 timestamp. `null` when no source time was recorded. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.value_money (Required): {@link
     * MoneyValue}. The face value the load adds to the card. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * consideration_money (Required): {@link MoneyValue} or null. What the buyer paid for the
         * value, separate from `value_money`. `null` when no payment amount is recorded.
         * consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. consideration_money.anyOf[2]
         * (Value): null. created_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". funding_disputes (Required): Array of {@link
         * GiftCardFundingDispute}. Restrictions tied to original funding, including value restored
         * to replacement cards. A win clears only its own restriction. A loss keeps spending
         * restricted until you create a gift card funding disposition. funding_disputes[] (Value):
         * {@link GiftCardFundingDispute}. A dispute on the payment that funded a gift card load,
         * with its status and any loss resolution. gift_card_id (Required): string. ID of the gift
         * card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_load_id (Required): string. Unique identifier for this gift card load,
         * prefixed `gcl_`. Example: "gcl_01KEZF7C00YJED2857SE0J6KWC". idempotency_key (Required):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Older records can return their key when the creating caller is unknown.
         * purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHold}. Pending original cash refunds holding unspent value on
         * this descendant funding lot. Unknown provider outcomes retain these holds.
         * purchase_refund_value_holds[] (Value): {@link GiftCardPurchaseRefundValueHold}. Gift
         * card value held back by a purchase refund, with the refund, the root gift card and load,
         * and the amount held. purchase_refunds (Required): Array of {@link
         * GiftCardPurchaseRefundAllocation}. Cash refunds and manual payment reversals against
         * this original funding load. Pending refunds reserve their value; confirmed success
         * removes it, and confirmed failure releases the hold. purchase_refunds[] (Value): {@link
         * GiftCardPurchaseRefundAllocation}. An entry in a gift card load's purchase refunds.
         * purchase_restoration (Optional): {@link GiftCardPurchaseRestoration}. Set when the buyer
         * paid again for value that reversing a gift card purchase had removed, and this load
         * restored it. Names the original card and load, the purchase refund entry that removed
         * the value, and the purchased unit. Omitted for other loads. Links a gift card load to
         * the original card and load it restores value to after a purchase refund, for one unit of
         * an order line item. refund_provenance (Optional): {@link GiftCardRefundProvenance}.
         * Traces a load made by a refund back to its original funding. `null` when the load wasn't
         * made by a refund. Traces a gift card load made by a refund back to its original funding
         * source, root gift card and load, and source refund. refund_transferred_money (Optional):
         * {@link MoneyValue}. The part of this load's value that refunds of redemptions moved onto
         * replacement gift cards. Omitted until a refund moves value. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. remaining_money (Required):
         * {@link MoneyValue}. The value from this load still on the card: not yet spent, reversed,
         * or moved to a replacement card. It includes value held by a reserved redemption.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reversed_money (Required): {@link MoneyValue}. The value removed from this load by
         * refunding or reversing the purchase that funded it. It goes down again when a purchase
         * refund fails and the value is restored. Monetary amount represented as integer minor
         * units plus an ISO 4217 currency code. source (Required): {@link GiftCardFundingSource}.
         * Where the value came from, with your reference for it. Where the value of a gift card
         * load came from, such as an external payment, a Flint payment, an import, or an
         * adjustment, with your reference for it. source_created_at (Required): string or null.
         * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". value_money (Required): {@link MoneyValue}. The face value the
         * load adds to the card. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value):
             * null.
             */
            "consideration_money": ((MoneyValue) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. [] (Value): {@link
             * GiftCardFundingDispute}. A dispute on the payment that funded a gift card load, with
             * its status and any loss resolution.
             */
            "funding_disputes": Array<GiftCardFundingDispute>;
            /**
             * ID of the gift card the load added value to. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC".
             */
            "gift_card_load_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown.
             */
            "idempotency_key": string | null;
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. [] (Value): {@link
             * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund,
             * with the refund, the root gift card and load, and the amount held.
             */
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. [] (Value): {@link GiftCardPurchaseRefundAllocation}. An
             * entry in a gift card load's purchase refunds.
             */
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. Links a gift card load to the original card and load it restores value to
             * after a purchase refund, for one unit of an order line item.
             */
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. Traces a gift card load made by a refund back to its
             * original funding source, root gift card and load, and source refund.
             */
            "refund_provenance"?: GiftCardRefundProvenance;
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refund_transferred_money"?: MoneyValue;
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "remaining_money": MoneyValue;
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reversed_money": MoneyValue;
            /**
             * Where the value came from, with your reference for it. Where the value of a gift
             * card load came from, such as an external payment, a Flint payment, an import, or an
             * adjustment, with your reference for it.
             */
            "source": GiftCardFundingSource;
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "source_created_at": string | null;
            /**
             * The face value the load adds to the card. Monetary amount represented as integer
             * minor units plus an ISO 4217 currency code.
             */
            "value_money": MoneyValue;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "gift_card_load.created". */
    "event_type"?: "gift_card_load.created";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `gift_card_load.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type GiftCardLoadCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.consideration_money (Required): {@link MoneyValue} or null. What
     * the buyer paid for the value, separate from `value_money`. `null` when no payment amount is
     * recorded. object.consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.consideration_money.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.funding_disputes (Required): Array of {@link GiftCardFundingDispute}. Restrictions
     * tied to original funding, including value restored to replacement cards. A win clears only
     * its own restriction. A loss keeps spending restricted until you create a gift card funding
     * disposition. object.funding_disputes[] (Value): {@link GiftCardFundingDispute}. A dispute on
     * the payment that funded a gift card load, with its status and any loss resolution.
     * object.gift_card_id (Required): string. ID of the gift card the load added value to.
     * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". object.gift_card_load_id (Required): string.
     * Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". object.idempotency_key (Required): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. object.purchase_refund_value_holds
     * (Optional): Array of {@link GiftCardPurchaseRefundValueHold}. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. object.purchase_refund_value_holds[] (Value): {@link
     * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund, with the
     * refund, the root gift card and load, and the amount held. object.purchase_refunds
     * (Required): Array of {@link GiftCardPurchaseRefundAllocation}. Cash refunds and manual
     * payment reversals against this original funding load. Pending refunds reserve their value;
     * confirmed success removes it, and confirmed failure releases the hold.
     * object.purchase_refunds[] (Value): {@link GiftCardPurchaseRefundAllocation}. An entry in a
     * gift card load's purchase refunds. object.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestoration}. Set when the buyer paid again for value that reversing a gift
     * card purchase had removed, and this load restored it. Names the original card and load, the
     * purchase refund entry that removed the value, and the purchased unit. Omitted for other
     * loads. Links a gift card load to the original card and load it restores value to after a
     * purchase refund, for one unit of an order line item. object.refund_provenance (Optional):
     * {@link GiftCardRefundProvenance}. Traces a load made by a refund back to its original
     * funding. `null` when the load wasn't made by a refund. Traces a gift card load made by a
     * refund back to its original funding source, root gift card and load, and source refund.
     * object.refund_transferred_money (Optional): {@link MoneyValue}. The part of this load's
     * value that refunds of redemptions moved onto replacement gift cards. Omitted until a refund
     * moves value. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.remaining_money (Required): {@link MoneyValue}. The value from this load still
     * on the card: not yet spent, reversed, or moved to a replacement card. It includes value held
     * by a reserved redemption. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reversed_money (Required): {@link MoneyValue}. The value removed
     * from this load by refunding or reversing the purchase that funded it. It goes down again
     * when a purchase refund fails and the value is restored. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.source (Required): {@link
     * GiftCardFundingSource}. Where the value came from, with your reference for it. Where the
     * value of a gift card load came from, such as an external payment, a Flint payment, an
     * import, or an adjustment, with your reference for it. object.source_created_at (Required):
     * string or null. RFC3339 timestamp. `null` when no source time was recorded. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.value_money (Required): {@link
     * MoneyValue}. The face value the load adds to the card. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * consideration_money (Required): {@link MoneyValue} or null. What the buyer paid for the
         * value, separate from `value_money`. `null` when no payment amount is recorded.
         * consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. consideration_money.anyOf[2]
         * (Value): null. created_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". funding_disputes (Required): Array of {@link
         * GiftCardFundingDispute}. Restrictions tied to original funding, including value restored
         * to replacement cards. A win clears only its own restriction. A loss keeps spending
         * restricted until you create a gift card funding disposition. funding_disputes[] (Value):
         * {@link GiftCardFundingDispute}. A dispute on the payment that funded a gift card load,
         * with its status and any loss resolution. gift_card_id (Required): string. ID of the gift
         * card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_load_id (Required): string. Unique identifier for this gift card load,
         * prefixed `gcl_`. Example: "gcl_01KEZF7C00YJED2857SE0J6KWC". idempotency_key (Required):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Older records can return their key when the creating caller is unknown.
         * purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHold}. Pending original cash refunds holding unspent value on
         * this descendant funding lot. Unknown provider outcomes retain these holds.
         * purchase_refund_value_holds[] (Value): {@link GiftCardPurchaseRefundValueHold}. Gift
         * card value held back by a purchase refund, with the refund, the root gift card and load,
         * and the amount held. purchase_refunds (Required): Array of {@link
         * GiftCardPurchaseRefundAllocation}. Cash refunds and manual payment reversals against
         * this original funding load. Pending refunds reserve their value; confirmed success
         * removes it, and confirmed failure releases the hold. purchase_refunds[] (Value): {@link
         * GiftCardPurchaseRefundAllocation}. An entry in a gift card load's purchase refunds.
         * purchase_restoration (Optional): {@link GiftCardPurchaseRestoration}. Set when the buyer
         * paid again for value that reversing a gift card purchase had removed, and this load
         * restored it. Names the original card and load, the purchase refund entry that removed
         * the value, and the purchased unit. Omitted for other loads. Links a gift card load to
         * the original card and load it restores value to after a purchase refund, for one unit of
         * an order line item. refund_provenance (Optional): {@link GiftCardRefundProvenance}.
         * Traces a load made by a refund back to its original funding. `null` when the load wasn't
         * made by a refund. Traces a gift card load made by a refund back to its original funding
         * source, root gift card and load, and source refund. refund_transferred_money (Optional):
         * {@link MoneyValue}. The part of this load's value that refunds of redemptions moved onto
         * replacement gift cards. Omitted until a refund moves value. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. remaining_money (Required):
         * {@link MoneyValue}. The value from this load still on the card: not yet spent, reversed,
         * or moved to a replacement card. It includes value held by a reserved redemption.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reversed_money (Required): {@link MoneyValue}. The value removed from this load by
         * refunding or reversing the purchase that funded it. It goes down again when a purchase
         * refund fails and the value is restored. Monetary amount represented as integer minor
         * units plus an ISO 4217 currency code. source (Required): {@link GiftCardFundingSource}.
         * Where the value came from, with your reference for it. Where the value of a gift card
         * load came from, such as an external payment, a Flint payment, an import, or an
         * adjustment, with your reference for it. source_created_at (Required): string or null.
         * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". value_money (Required): {@link MoneyValue}. The face value the
         * load adds to the card. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value):
             * null.
             */
            "consideration_money": ((MoneyValue) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. [] (Value): {@link
             * GiftCardFundingDispute}. A dispute on the payment that funded a gift card load, with
             * its status and any loss resolution.
             */
            "funding_disputes": Array<GiftCardFundingDispute>;
            /**
             * ID of the gift card the load added value to. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC".
             */
            "gift_card_load_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown.
             */
            "idempotency_key": string | null;
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. [] (Value): {@link
             * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund,
             * with the refund, the root gift card and load, and the amount held.
             */
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. [] (Value): {@link GiftCardPurchaseRefundAllocation}. An
             * entry in a gift card load's purchase refunds.
             */
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. Links a gift card load to the original card and load it restores value to
             * after a purchase refund, for one unit of an order line item.
             */
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. Traces a gift card load made by a refund back to its
             * original funding source, root gift card and load, and source refund.
             */
            "refund_provenance"?: GiftCardRefundProvenance;
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refund_transferred_money"?: MoneyValue;
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "remaining_money": MoneyValue;
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reversed_money": MoneyValue;
            /**
             * Where the value came from, with your reference for it. Where the value of a gift
             * card load came from, such as an external payment, a Flint payment, an import, or an
             * adjustment, with your reference for it.
             */
            "source": GiftCardFundingSource;
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "source_created_at": string | null;
            /**
             * The face value the load adds to the card. Monetary amount represented as integer
             * minor units plus an ISO 4217 currency code.
             */
            "value_money": MoneyValue;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "gift_card_load.created". */
    "event_type"?: "gift_card_load.created";
});
/** A page of `GiftCardLoad` objects. */
export type GiftCardLoadListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * GiftCardLoad}. Top-level child of a gift card. Value and consideration are separate.
     * External funding and import provenance are merchant-attested; no payment is collected by
     * recording them. Replacement refund lots retain original funding provenance and do not
     * represent new paid funding.
     */
    "data": Array<GiftCardLoad>;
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
/** A response containing `GiftCardLoad` data. */
export type GiftCardLoadResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Top-level child of a
     * gift card. Value and consideration are separate. External funding and import provenance are
     * merchant-attested; no payment is collected by recording them. Replacement refund lots retain
     * original funding provenance and do not represent new paid funding.
     */
    "data": GiftCardLoad;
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
export type GiftCardLoadUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "consideration_money": ((MoneyValue) | (null));
            "created_at": string;
            "funding_disputes": Array<GiftCardFundingDispute>;
            "gift_card_id": string;
            "gift_card_load_id": string;
            "idempotency_key": string | null;
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            "refund_provenance"?: GiftCardRefundProvenance;
            "refund_transferred_money"?: MoneyValue;
            "remaining_money": MoneyValue;
            "reversed_money": MoneyValue;
            "source": GiftCardFundingSource;
            "source_created_at": string | null;
            "value_money": MoneyValue;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "consideration_money"?: ((MoneyValuePreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "funding_disputes"?: ((Array<GiftCardFundingDisputePreviousAttributes>) | (null));
            "gift_card_id"?: ((string) | (null));
            "gift_card_load_id"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "purchase_refund_value_holds"?: ((Array<GiftCardPurchaseRefundValueHoldPreviousAttributes>) | (null));
            "purchase_refunds"?: ((Array<GiftCardPurchaseRefundAllocationPreviousAttributes>) | (null));
            "purchase_restoration"?: ((GiftCardPurchaseRestorationPreviousAttributes) | (null));
            "refund_provenance"?: ((GiftCardRefundProvenancePreviousAttributes) | (null));
            "refund_transferred_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reversed_money"?: ((MoneyValuePreviousAttributes) | (null));
            "source"?: ((GiftCardFundingSourcePreviousAttributes) | (null));
            "source_created_at"?: ((string) | (null));
            "value_money"?: ((MoneyValuePreviousAttributes) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "gift_card_load.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "consideration_money": ((MoneyValue) | (null));
            "created_at": string;
            "funding_disputes": Array<GiftCardFundingDispute>;
            "gift_card_id": string;
            "gift_card_load_id": string;
            "idempotency_key": string | null;
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            "refund_provenance"?: GiftCardRefundProvenance;
            "refund_transferred_money"?: MoneyValue;
            "remaining_money": MoneyValue;
            "reversed_money": MoneyValue;
            "source": GiftCardFundingSource;
            "source_created_at": string | null;
            "value_money": MoneyValue;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "consideration_money"?: ((MoneyValuePreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "funding_disputes"?: ((Array<GiftCardFundingDisputePreviousAttributes>) | (null));
            "gift_card_id"?: ((string) | (null));
            "gift_card_load_id"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "purchase_refund_value_holds"?: ((Array<GiftCardPurchaseRefundValueHoldPreviousAttributes>) | (null));
            "purchase_refunds"?: ((Array<GiftCardPurchaseRefundAllocationPreviousAttributes>) | (null));
            "purchase_restoration"?: ((GiftCardPurchaseRestorationPreviousAttributes) | (null));
            "refund_provenance"?: ((GiftCardRefundProvenancePreviousAttributes) | (null));
            "refund_transferred_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reversed_money"?: ((MoneyValuePreviousAttributes) | (null));
            "source"?: ((GiftCardFundingSourcePreviousAttributes) | (null));
            "source_created_at"?: ((string) | (null));
            "value_money"?: ((MoneyValuePreviousAttributes) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "gift_card_load.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "gift_card_load.updated";
});
/**
 * The `gift_card_load.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type GiftCardLoadUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.consideration_money (Required): {@link MoneyValue} or null. What
     * the buyer paid for the value, separate from `value_money`. `null` when no payment amount is
     * recorded. object.consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.consideration_money.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.funding_disputes (Required): Array of {@link GiftCardFundingDispute}. Restrictions
     * tied to original funding, including value restored to replacement cards. A win clears only
     * its own restriction. A loss keeps spending restricted until you create a gift card funding
     * disposition. object.funding_disputes[] (Value): {@link GiftCardFundingDispute}. A dispute on
     * the payment that funded a gift card load, with its status and any loss resolution.
     * object.gift_card_id (Required): string. ID of the gift card the load added value to.
     * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". object.gift_card_load_id (Required): string.
     * Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". object.idempotency_key (Required): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. object.purchase_refund_value_holds
     * (Optional): Array of {@link GiftCardPurchaseRefundValueHold}. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. object.purchase_refund_value_holds[] (Value): {@link
     * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund, with the
     * refund, the root gift card and load, and the amount held. object.purchase_refunds
     * (Required): Array of {@link GiftCardPurchaseRefundAllocation}. Cash refunds and manual
     * payment reversals against this original funding load. Pending refunds reserve their value;
     * confirmed success removes it, and confirmed failure releases the hold.
     * object.purchase_refunds[] (Value): {@link GiftCardPurchaseRefundAllocation}. An entry in a
     * gift card load's purchase refunds. object.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestoration}. Set when the buyer paid again for value that reversing a gift
     * card purchase had removed, and this load restored it. Names the original card and load, the
     * purchase refund entry that removed the value, and the purchased unit. Omitted for other
     * loads. Links a gift card load to the original card and load it restores value to after a
     * purchase refund, for one unit of an order line item. object.refund_provenance (Optional):
     * {@link GiftCardRefundProvenance}. Traces a load made by a refund back to its original
     * funding. `null` when the load wasn't made by a refund. Traces a gift card load made by a
     * refund back to its original funding source, root gift card and load, and source refund.
     * object.refund_transferred_money (Optional): {@link MoneyValue}. The part of this load's
     * value that refunds of redemptions moved onto replacement gift cards. Omitted until a refund
     * moves value. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.remaining_money (Required): {@link MoneyValue}. The value from this load still
     * on the card: not yet spent, reversed, or moved to a replacement card. It includes value held
     * by a reserved redemption. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reversed_money (Required): {@link MoneyValue}. The value removed
     * from this load by refunding or reversing the purchase that funded it. It goes down again
     * when a purchase refund fails and the value is restored. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.source (Required): {@link
     * GiftCardFundingSource}. Where the value came from, with your reference for it. Where the
     * value of a gift card load came from, such as an external payment, a Flint payment, an
     * import, or an adjustment, with your reference for it. object.source_created_at (Required):
     * string or null. RFC3339 timestamp. `null` when no source time was recorded. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.value_money (Required): {@link
     * MoneyValue}. The face value the load adds to the card. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.consideration_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What the buyer paid for the value, separate from
     * `value_money`. `null` when no payment amount is recorded.
     * previous_attributes.consideration_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.consideration_money.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.funding_disputes (Optional): Array of {@link
     * GiftCardFundingDisputePreviousAttributes} or null. Restrictions tied to original funding,
     * including value restored to replacement cards. A win clears only its own restriction. A loss
     * keeps spending restricted until you create a gift card funding disposition.
     * previous_attributes.funding_disputes.anyOf[1] (Value): Array of {@link
     * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding, including
     * value restored to replacement cards. A win clears only its own restriction. A loss keeps
     * spending restricted until you create a gift card funding disposition.
     * previous_attributes.funding_disputes.anyOf[1][] (Value): {@link
     * GiftCardFundingDisputePreviousAttributes}. previous_attributes.funding_disputes.anyOf[2]
     * (Value): null. previous_attributes.gift_card_id (Optional): string or null. ID of the gift
     * card the load added value to. previous_attributes.gift_card_id.anyOf[1] (Value): string. ID
     * of the gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * previous_attributes.gift_card_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_load_id (Optional): string or null. Unique identifier for this
     * gift card load, prefixed `gcl_`. previous_attributes.gift_card_load_id.anyOf[1] (Value):
     * string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". previous_attributes.gift_card_load_id.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Older records can return their key when the creating
     * caller is unknown. previous_attributes.idempotency_key.anyOf[1] (Value): string. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. previous_attributes.idempotency_key.anyOf[2]
     * (Value): null. previous_attributes.purchase_refund_value_holds (Optional): Array of {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes} or null. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. previous_attributes.purchase_refund_value_holds.anyOf[1] (Value): Array of {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds holding
     * unspent value on this descendant funding lot. Unknown provider outcomes retain these holds.
     * previous_attributes.purchase_refund_value_holds.anyOf[1][] (Value): {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes}.
     * previous_attributes.purchase_refund_value_holds.anyOf[2] (Value): null.
     * previous_attributes.purchase_refunds (Optional): Array of {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes} or null. Cash refunds and manual payment
     * reversals against this original funding load. Pending refunds reserve their value; confirmed
     * success removes it, and confirmed failure releases the hold.
     * previous_attributes.purchase_refunds.anyOf[1] (Value): Array of {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
     * reversals against this original funding load. Pending refunds reserve their value; confirmed
     * success removes it, and confirmed failure releases the hold.
     * previous_attributes.purchase_refunds.anyOf[1][] (Value): {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes}.
     * previous_attributes.purchase_refunds.anyOf[2] (Value): null.
     * previous_attributes.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestorationPreviousAttributes} or null. Set when the buyer paid again for
     * value that reversing a gift card purchase had removed, and this load restored it. Names the
     * original card and load, the purchase refund entry that removed the value, and the purchased
     * unit. Omitted for other loads. previous_attributes.purchase_restoration.anyOf[1] (Value):
     * {@link GiftCardPurchaseRestorationPreviousAttributes}.
     * previous_attributes.purchase_restoration.anyOf[2] (Value): null.
     * previous_attributes.refund_provenance (Optional): {@link
     * GiftCardRefundProvenancePreviousAttributes} or null. Traces a load made by a refund back to
     * its original funding. `null` when the load wasn't made by a refund.
     * previous_attributes.refund_provenance.anyOf[1] (Value): {@link
     * GiftCardRefundProvenancePreviousAttributes}. previous_attributes.refund_provenance.anyOf[2]
     * (Value): null. previous_attributes.refund_transferred_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The part of this load's value that refunds of
     * redemptions moved onto replacement gift cards. Omitted until a refund moves value.
     * previous_attributes.refund_transferred_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refund_transferred_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The value from this load still on the card: not yet
     * spent, reversed, or moved to a replacement card. It includes value held by a reserved
     * redemption. previous_attributes.remaining_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.remaining_money.anyOf[2] (Value): null.
     * previous_attributes.reversed_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The value removed from this load by refunding or reversing the purchase that funded it. It
     * goes down again when a purchase refund fails and the value is restored.
     * previous_attributes.reversed_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.reversed_money.anyOf[2] (Value): null. previous_attributes.source
     * (Optional): {@link GiftCardFundingSourcePreviousAttributes} or null. Where the value came
     * from, with your reference for it. previous_attributes.source.anyOf[1] (Value): {@link
     * GiftCardFundingSourcePreviousAttributes}. previous_attributes.source.anyOf[2] (Value): null.
     * previous_attributes.source_created_at (Optional): string or null. RFC3339 timestamp. `null`
     * when no source time was recorded. previous_attributes.source_created_at.anyOf[1] (Value):
     * string. RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.source_created_at.anyOf[2] (Value):
     * null. previous_attributes.value_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. The face value the load adds to the card. previous_attributes.value_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. previous_attributes.value_money.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current version of
     * this resource's owned state. Send it as `expected_version` when changing the resource to
     * reject a stale write. previous_attributes.version.anyOf[1] (Value): integer. Current version
     * of this resource's owned state. Send it as `expected_version` when changing the resource to
     * reject a stale write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * consideration_money (Required): {@link MoneyValue} or null. What the buyer paid for the
         * value, separate from `value_money`. `null` when no payment amount is recorded.
         * consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. consideration_money.anyOf[2]
         * (Value): null. created_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". funding_disputes (Required): Array of {@link
         * GiftCardFundingDispute}. Restrictions tied to original funding, including value restored
         * to replacement cards. A win clears only its own restriction. A loss keeps spending
         * restricted until you create a gift card funding disposition. funding_disputes[] (Value):
         * {@link GiftCardFundingDispute}. A dispute on the payment that funded a gift card load,
         * with its status and any loss resolution. gift_card_id (Required): string. ID of the gift
         * card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_load_id (Required): string. Unique identifier for this gift card load,
         * prefixed `gcl_`. Example: "gcl_01KEZF7C00YJED2857SE0J6KWC". idempotency_key (Required):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Older records can return their key when the creating caller is unknown.
         * purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHold}. Pending original cash refunds holding unspent value on
         * this descendant funding lot. Unknown provider outcomes retain these holds.
         * purchase_refund_value_holds[] (Value): {@link GiftCardPurchaseRefundValueHold}. Gift
         * card value held back by a purchase refund, with the refund, the root gift card and load,
         * and the amount held. purchase_refunds (Required): Array of {@link
         * GiftCardPurchaseRefundAllocation}. Cash refunds and manual payment reversals against
         * this original funding load. Pending refunds reserve their value; confirmed success
         * removes it, and confirmed failure releases the hold. purchase_refunds[] (Value): {@link
         * GiftCardPurchaseRefundAllocation}. An entry in a gift card load's purchase refunds.
         * purchase_restoration (Optional): {@link GiftCardPurchaseRestoration}. Set when the buyer
         * paid again for value that reversing a gift card purchase had removed, and this load
         * restored it. Names the original card and load, the purchase refund entry that removed
         * the value, and the purchased unit. Omitted for other loads. Links a gift card load to
         * the original card and load it restores value to after a purchase refund, for one unit of
         * an order line item. refund_provenance (Optional): {@link GiftCardRefundProvenance}.
         * Traces a load made by a refund back to its original funding. `null` when the load wasn't
         * made by a refund. Traces a gift card load made by a refund back to its original funding
         * source, root gift card and load, and source refund. refund_transferred_money (Optional):
         * {@link MoneyValue}. The part of this load's value that refunds of redemptions moved onto
         * replacement gift cards. Omitted until a refund moves value. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. remaining_money (Required):
         * {@link MoneyValue}. The value from this load still on the card: not yet spent, reversed,
         * or moved to a replacement card. It includes value held by a reserved redemption.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reversed_money (Required): {@link MoneyValue}. The value removed from this load by
         * refunding or reversing the purchase that funded it. It goes down again when a purchase
         * refund fails and the value is restored. Monetary amount represented as integer minor
         * units plus an ISO 4217 currency code. source (Required): {@link GiftCardFundingSource}.
         * Where the value came from, with your reference for it. Where the value of a gift card
         * load came from, such as an external payment, a Flint payment, an import, or an
         * adjustment, with your reference for it. source_created_at (Required): string or null.
         * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". value_money (Required): {@link MoneyValue}. The face value the
         * load adds to the card. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value):
             * null.
             */
            "consideration_money": ((MoneyValue) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. [] (Value): {@link
             * GiftCardFundingDispute}. A dispute on the payment that funded a gift card load, with
             * its status and any loss resolution.
             */
            "funding_disputes": Array<GiftCardFundingDispute>;
            /**
             * ID of the gift card the load added value to. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC".
             */
            "gift_card_load_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown.
             */
            "idempotency_key": string | null;
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. [] (Value): {@link
             * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund,
             * with the refund, the root gift card and load, and the amount held.
             */
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. [] (Value): {@link GiftCardPurchaseRefundAllocation}. An
             * entry in a gift card load's purchase refunds.
             */
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. Links a gift card load to the original card and load it restores value to
             * after a purchase refund, for one unit of an order line item.
             */
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. Traces a gift card load made by a refund back to its
             * original funding source, root gift card and load, and source refund.
             */
            "refund_provenance"?: GiftCardRefundProvenance;
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refund_transferred_money"?: MoneyValue;
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "remaining_money": MoneyValue;
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reversed_money": MoneyValue;
            /**
             * Where the value came from, with your reference for it. Where the value of a gift
             * card load came from, such as an external payment, a Flint payment, an import, or an
             * adjustment, with your reference for it.
             */
            "source": GiftCardFundingSource;
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "source_created_at": string | null;
            /**
             * The face value the load adds to the card. Monetary amount represented as integer
             * minor units plus an ISO 4217 currency code.
             */
            "value_money": MoneyValue;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. consideration_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. What the buyer paid for the value, separate from
         * `value_money`. `null` when no payment amount is recorded. consideration_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. consideration_money.anyOf[2] (Value):
         * null. created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. funding_disputes (Optional): Array of {@link
         * GiftCardFundingDisputePreviousAttributes} or null. Restrictions tied to original
         * funding, including value restored to replacement cards. A win clears only its own
         * restriction. A loss keeps spending restricted until you create a gift card funding
         * disposition. funding_disputes.anyOf[1] (Value): Array of {@link
         * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding,
         * including value restored to replacement cards. A win clears only its own restriction. A
         * loss keeps spending restricted until you create a gift card funding disposition.
         * funding_disputes.anyOf[1][] (Value): {@link GiftCardFundingDisputePreviousAttributes}.
         * funding_disputes.anyOf[2] (Value): null. gift_card_id (Optional): string or null. ID of
         * the gift card the load added value to. gift_card_id.anyOf[1] (Value): string. ID of the
         * gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_id.anyOf[2] (Value): null. gift_card_load_id (Optional): string or null.
         * Unique identifier for this gift card load, prefixed `gcl_`. gift_card_load_id.anyOf[1]
         * (Value): string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
         * "gcl_01KEZF7C00YJED2857SE0J6KWC". gift_card_load_id.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Older records can return their key when the
         * creating caller is unknown. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Older records
         * can return their key when the creating caller is unknown. idempotency_key.anyOf[2]
         * (Value): null. purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes} or null. Pending original cash
         * refunds holding unspent value on this descendant funding lot. Unknown provider outcomes
         * retain these holds. purchase_refund_value_holds.anyOf[1] (Value): Array of {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds
         * holding unspent value on this descendant funding lot. Unknown provider outcomes retain
         * these holds. purchase_refund_value_holds.anyOf[1][] (Value): {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes}. purchase_refund_value_holds.anyOf[2]
         * (Value): null. purchase_refunds (Optional): Array of {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes} or null. Cash refunds and manual
         * payment reversals against this original funding load. Pending refunds reserve their
         * value; confirmed success removes it, and confirmed failure releases the hold.
         * purchase_refunds.anyOf[1] (Value): Array of {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
         * reversals against this original funding load. Pending refunds reserve their value;
         * confirmed success removes it, and confirmed failure releases the hold.
         * purchase_refunds.anyOf[1][] (Value): {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes}. purchase_refunds.anyOf[2] (Value):
         * null. purchase_restoration (Optional): {@link
         * GiftCardPurchaseRestorationPreviousAttributes} or null. Set when the buyer paid again
         * for value that reversing a gift card purchase had removed, and this load restored it.
         * Names the original card and load, the purchase refund entry that removed the value, and
         * the purchased unit. Omitted for other loads. purchase_restoration.anyOf[1] (Value):
         * {@link GiftCardPurchaseRestorationPreviousAttributes}. purchase_restoration.anyOf[2]
         * (Value): null. refund_provenance (Optional): {@link
         * GiftCardRefundProvenancePreviousAttributes} or null. Traces a load made by a refund back
         * to its original funding. `null` when the load wasn't made by a refund.
         * refund_provenance.anyOf[1] (Value): {@link GiftCardRefundProvenancePreviousAttributes}.
         * refund_provenance.anyOf[2] (Value): null. refund_transferred_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The part of this load's value that refunds of
         * redemptions moved onto replacement gift cards. Omitted until a refund moves value.
         * refund_transferred_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * refund_transferred_money.anyOf[2] (Value): null. remaining_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The value from this load still on the card: not
         * yet spent, reversed, or moved to a replacement card. It includes value held by a
         * reserved redemption. remaining_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. remaining_money.anyOf[2] (Value): null. reversed_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. The value removed from this
         * load by refunding or reversing the purchase that funded it. It goes down again when a
         * purchase refund fails and the value is restored. reversed_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. reversed_money.anyOf[2] (Value): null. source (Optional):
         * {@link GiftCardFundingSourcePreviousAttributes} or null. Where the value came from, with
         * your reference for it. source.anyOf[1] (Value): {@link
         * GiftCardFundingSourcePreviousAttributes}. source.anyOf[2] (Value): null.
         * source_created_at (Optional): string or null. RFC3339 timestamp. `null` when no source
         * time was recorded. source_created_at.anyOf[1] (Value): string. RFC3339 timestamp. `null`
         * when no source time was recorded. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * source_created_at.anyOf[2] (Value): null. value_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value the load adds to the card.
         * value_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. value_money.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. version.anyOf[1] (Value): integer. Current version of this resource's owned
         * state. Send it as `expected_version` when changing the resource to reject a stale write.
         * Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "consideration_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. anyOf[1] (Value): Array of {@link
             * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding,
             * including value restored to replacement cards. A win clears only its own
             * restriction. A loss keeps spending restricted until you create a gift card funding
             * disposition. anyOf[1][] (Value): {@link GiftCardFundingDisputePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "funding_disputes"?: ((Array<GiftCardFundingDisputePreviousAttributes>) | (null));
            /**
             * ID of the gift card the load added value to. anyOf[1] (Value): string. ID of the
             * gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
             * anyOf[2] (Value): null.
             */
            "gift_card_id"?: ((string) | (null));
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. anyOf[1] (Value):
             * string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC". anyOf[2] (Value): null.
             */
            "gift_card_load_id"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown. anyOf[1] (Value): string. The Idempotency-Key of the request that
             * created this resource. `null` when that request sent no key, Flint created the
             * resource, the reader isn't the caller that created it (another app install, a buyer,
             * or the merchant reading an app's or buyer's record), or the caller that created an
             * older record is unknown. Filter its list with `idempotency_key` to find it. Recorded
             * payloads, including replayed responses and webhook events, can return `null`. To
             * find a key that a replay returns as `null`, read the resource. Older records can
             * return their key when the creating caller is unknown. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. anyOf[1] (Value): Array of {@link
             * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds
             * holding unspent value on this descendant funding lot. Unknown provider outcomes
             * retain these holds. anyOf[1][] (Value): {@link
             * GiftCardPurchaseRefundValueHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "purchase_refund_value_holds"?: ((Array<GiftCardPurchaseRefundValueHoldPreviousAttributes>) | (null));
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. anyOf[1] (Value): Array of {@link
             * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
             * reversals against this original funding load. Pending refunds reserve their value;
             * confirmed success removes it, and confirmed failure releases the hold. anyOf[1][]
             * (Value): {@link GiftCardPurchaseRefundAllocationPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "purchase_refunds"?: ((Array<GiftCardPurchaseRefundAllocationPreviousAttributes>) | (null));
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. anyOf[1] (Value): {@link GiftCardPurchaseRestorationPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "purchase_restoration"?: ((GiftCardPurchaseRestorationPreviousAttributes) | (null));
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. anyOf[1] (Value): {@link
             * GiftCardRefundProvenancePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refund_provenance"?: ((GiftCardRefundProvenancePreviousAttributes) | (null));
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refund_transferred_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "reversed_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Where the value came from, with your reference for it. anyOf[1] (Value): {@link
             * GiftCardFundingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "source"?: ((GiftCardFundingSourcePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. anyOf[1] (Value):
             * string. RFC3339 timestamp. `null` when no source time was recorded. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "source_created_at"?: ((string) | (null));
            /**
             * The face value the load adds to the card. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "value_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "gift_card_load.updated". */
    "event_type"?: "gift_card_load.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `gift_card_load.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type GiftCardLoadUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.consideration_money (Required): {@link MoneyValue} or null. What
     * the buyer paid for the value, separate from `value_money`. `null` when no payment amount is
     * recorded. object.consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.consideration_money.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.funding_disputes (Required): Array of {@link GiftCardFundingDispute}. Restrictions
     * tied to original funding, including value restored to replacement cards. A win clears only
     * its own restriction. A loss keeps spending restricted until you create a gift card funding
     * disposition. object.funding_disputes[] (Value): {@link GiftCardFundingDispute}. A dispute on
     * the payment that funded a gift card load, with its status and any loss resolution.
     * object.gift_card_id (Required): string. ID of the gift card the load added value to.
     * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". object.gift_card_load_id (Required): string.
     * Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". object.idempotency_key (Required): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. object.purchase_refund_value_holds
     * (Optional): Array of {@link GiftCardPurchaseRefundValueHold}. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. object.purchase_refund_value_holds[] (Value): {@link
     * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund, with the
     * refund, the root gift card and load, and the amount held. object.purchase_refunds
     * (Required): Array of {@link GiftCardPurchaseRefundAllocation}. Cash refunds and manual
     * payment reversals against this original funding load. Pending refunds reserve their value;
     * confirmed success removes it, and confirmed failure releases the hold.
     * object.purchase_refunds[] (Value): {@link GiftCardPurchaseRefundAllocation}. An entry in a
     * gift card load's purchase refunds. object.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestoration}. Set when the buyer paid again for value that reversing a gift
     * card purchase had removed, and this load restored it. Names the original card and load, the
     * purchase refund entry that removed the value, and the purchased unit. Omitted for other
     * loads. Links a gift card load to the original card and load it restores value to after a
     * purchase refund, for one unit of an order line item. object.refund_provenance (Optional):
     * {@link GiftCardRefundProvenance}. Traces a load made by a refund back to its original
     * funding. `null` when the load wasn't made by a refund. Traces a gift card load made by a
     * refund back to its original funding source, root gift card and load, and source refund.
     * object.refund_transferred_money (Optional): {@link MoneyValue}. The part of this load's
     * value that refunds of redemptions moved onto replacement gift cards. Omitted until a refund
     * moves value. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.remaining_money (Required): {@link MoneyValue}. The value from this load still
     * on the card: not yet spent, reversed, or moved to a replacement card. It includes value held
     * by a reserved redemption. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reversed_money (Required): {@link MoneyValue}. The value removed
     * from this load by refunding or reversing the purchase that funded it. It goes down again
     * when a purchase refund fails and the value is restored. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.source (Required): {@link
     * GiftCardFundingSource}. Where the value came from, with your reference for it. Where the
     * value of a gift card load came from, such as an external payment, a Flint payment, an
     * import, or an adjustment, with your reference for it. object.source_created_at (Required):
     * string or null. RFC3339 timestamp. `null` when no source time was recorded. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.value_money (Required): {@link
     * MoneyValue}. The face value the load adds to the card. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.consideration_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What the buyer paid for the value, separate from
     * `value_money`. `null` when no payment amount is recorded.
     * previous_attributes.consideration_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.consideration_money.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.funding_disputes (Optional): Array of {@link
     * GiftCardFundingDisputePreviousAttributes} or null. Restrictions tied to original funding,
     * including value restored to replacement cards. A win clears only its own restriction. A loss
     * keeps spending restricted until you create a gift card funding disposition.
     * previous_attributes.funding_disputes.anyOf[1] (Value): Array of {@link
     * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding, including
     * value restored to replacement cards. A win clears only its own restriction. A loss keeps
     * spending restricted until you create a gift card funding disposition.
     * previous_attributes.funding_disputes.anyOf[1][] (Value): {@link
     * GiftCardFundingDisputePreviousAttributes}. previous_attributes.funding_disputes.anyOf[2]
     * (Value): null. previous_attributes.gift_card_id (Optional): string or null. ID of the gift
     * card the load added value to. previous_attributes.gift_card_id.anyOf[1] (Value): string. ID
     * of the gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * previous_attributes.gift_card_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_load_id (Optional): string or null. Unique identifier for this
     * gift card load, prefixed `gcl_`. previous_attributes.gift_card_load_id.anyOf[1] (Value):
     * string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
     * "gcl_01KEZF7C00YJED2857SE0J6KWC". previous_attributes.gift_card_load_id.anyOf[2] (Value):
     * null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of
     * the request that created this resource. `null` when that request sent no key, Flint created
     * the resource, the reader isn't the caller that created it (another app install, a buyer, or
     * the merchant reading an app's or buyer's record), or the caller that created an older record
     * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Older records can return their key when the creating
     * caller is unknown. previous_attributes.idempotency_key.anyOf[1] (Value): string. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Older records can return
     * their key when the creating caller is unknown. previous_attributes.idempotency_key.anyOf[2]
     * (Value): null. previous_attributes.purchase_refund_value_holds (Optional): Array of {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes} or null. Pending original cash refunds
     * holding unspent value on this descendant funding lot. Unknown provider outcomes retain these
     * holds. previous_attributes.purchase_refund_value_holds.anyOf[1] (Value): Array of {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds holding
     * unspent value on this descendant funding lot. Unknown provider outcomes retain these holds.
     * previous_attributes.purchase_refund_value_holds.anyOf[1][] (Value): {@link
     * GiftCardPurchaseRefundValueHoldPreviousAttributes}.
     * previous_attributes.purchase_refund_value_holds.anyOf[2] (Value): null.
     * previous_attributes.purchase_refunds (Optional): Array of {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes} or null. Cash refunds and manual payment
     * reversals against this original funding load. Pending refunds reserve their value; confirmed
     * success removes it, and confirmed failure releases the hold.
     * previous_attributes.purchase_refunds.anyOf[1] (Value): Array of {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
     * reversals against this original funding load. Pending refunds reserve their value; confirmed
     * success removes it, and confirmed failure releases the hold.
     * previous_attributes.purchase_refunds.anyOf[1][] (Value): {@link
     * GiftCardPurchaseRefundAllocationPreviousAttributes}.
     * previous_attributes.purchase_refunds.anyOf[2] (Value): null.
     * previous_attributes.purchase_restoration (Optional): {@link
     * GiftCardPurchaseRestorationPreviousAttributes} or null. Set when the buyer paid again for
     * value that reversing a gift card purchase had removed, and this load restored it. Names the
     * original card and load, the purchase refund entry that removed the value, and the purchased
     * unit. Omitted for other loads. previous_attributes.purchase_restoration.anyOf[1] (Value):
     * {@link GiftCardPurchaseRestorationPreviousAttributes}.
     * previous_attributes.purchase_restoration.anyOf[2] (Value): null.
     * previous_attributes.refund_provenance (Optional): {@link
     * GiftCardRefundProvenancePreviousAttributes} or null. Traces a load made by a refund back to
     * its original funding. `null` when the load wasn't made by a refund.
     * previous_attributes.refund_provenance.anyOf[1] (Value): {@link
     * GiftCardRefundProvenancePreviousAttributes}. previous_attributes.refund_provenance.anyOf[2]
     * (Value): null. previous_attributes.refund_transferred_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The part of this load's value that refunds of
     * redemptions moved onto replacement gift cards. Omitted until a refund moves value.
     * previous_attributes.refund_transferred_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refund_transferred_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The value from this load still on the card: not yet
     * spent, reversed, or moved to a replacement card. It includes value held by a reserved
     * redemption. previous_attributes.remaining_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.remaining_money.anyOf[2] (Value): null.
     * previous_attributes.reversed_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The value removed from this load by refunding or reversing the purchase that funded it. It
     * goes down again when a purchase refund fails and the value is restored.
     * previous_attributes.reversed_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.reversed_money.anyOf[2] (Value): null. previous_attributes.source
     * (Optional): {@link GiftCardFundingSourcePreviousAttributes} or null. Where the value came
     * from, with your reference for it. previous_attributes.source.anyOf[1] (Value): {@link
     * GiftCardFundingSourcePreviousAttributes}. previous_attributes.source.anyOf[2] (Value): null.
     * previous_attributes.source_created_at (Optional): string or null. RFC3339 timestamp. `null`
     * when no source time was recorded. previous_attributes.source_created_at.anyOf[1] (Value):
     * string. RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.source_created_at.anyOf[2] (Value):
     * null. previous_attributes.value_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. The face value the load adds to the card. previous_attributes.value_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. previous_attributes.value_money.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current version of
     * this resource's owned state. Send it as `expected_version` when changing the resource to
     * reject a stale write. previous_attributes.version.anyOf[1] (Value): integer. Current version
     * of this resource's owned state. Send it as `expected_version` when changing the resource to
     * reject a stale write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * consideration_money (Required): {@link MoneyValue} or null. What the buyer paid for the
         * value, separate from `value_money`. `null` when no payment amount is recorded.
         * consideration_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. consideration_money.anyOf[2]
         * (Value): null. created_at (Required): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". funding_disputes (Required): Array of {@link
         * GiftCardFundingDispute}. Restrictions tied to original funding, including value restored
         * to replacement cards. A win clears only its own restriction. A loss keeps spending
         * restricted until you create a gift card funding disposition. funding_disputes[] (Value):
         * {@link GiftCardFundingDispute}. A dispute on the payment that funded a gift card load,
         * with its status and any loss resolution. gift_card_id (Required): string. ID of the gift
         * card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_load_id (Required): string. Unique identifier for this gift card load,
         * prefixed `gcl_`. Example: "gcl_01KEZF7C00YJED2857SE0J6KWC". idempotency_key (Required):
         * string or null. The Idempotency-Key of the request that created this resource. `null`
         * when that request sent no key, Flint created the resource, the reader isn't the caller
         * that created it (another app install, a buyer, or the merchant reading an app's or
         * buyer's record), or the caller that created an older record is unknown. Filter its list
         * with `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Older records can return their key when the creating caller is unknown.
         * purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHold}. Pending original cash refunds holding unspent value on
         * this descendant funding lot. Unknown provider outcomes retain these holds.
         * purchase_refund_value_holds[] (Value): {@link GiftCardPurchaseRefundValueHold}. Gift
         * card value held back by a purchase refund, with the refund, the root gift card and load,
         * and the amount held. purchase_refunds (Required): Array of {@link
         * GiftCardPurchaseRefundAllocation}. Cash refunds and manual payment reversals against
         * this original funding load. Pending refunds reserve their value; confirmed success
         * removes it, and confirmed failure releases the hold. purchase_refunds[] (Value): {@link
         * GiftCardPurchaseRefundAllocation}. An entry in a gift card load's purchase refunds.
         * purchase_restoration (Optional): {@link GiftCardPurchaseRestoration}. Set when the buyer
         * paid again for value that reversing a gift card purchase had removed, and this load
         * restored it. Names the original card and load, the purchase refund entry that removed
         * the value, and the purchased unit. Omitted for other loads. Links a gift card load to
         * the original card and load it restores value to after a purchase refund, for one unit of
         * an order line item. refund_provenance (Optional): {@link GiftCardRefundProvenance}.
         * Traces a load made by a refund back to its original funding. `null` when the load wasn't
         * made by a refund. Traces a gift card load made by a refund back to its original funding
         * source, root gift card and load, and source refund. refund_transferred_money (Optional):
         * {@link MoneyValue}. The part of this load's value that refunds of redemptions moved onto
         * replacement gift cards. Omitted until a refund moves value. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. remaining_money (Required):
         * {@link MoneyValue}. The value from this load still on the card: not yet spent, reversed,
         * or moved to a replacement card. It includes value held by a reserved redemption.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * reversed_money (Required): {@link MoneyValue}. The value removed from this load by
         * refunding or reversing the purchase that funded it. It goes down again when a purchase
         * refund fails and the value is restored. Monetary amount represented as integer minor
         * units plus an ISO 4217 currency code. source (Required): {@link GiftCardFundingSource}.
         * Where the value came from, with your reference for it. Where the value of a gift card
         * load came from, such as an external payment, a Flint payment, an import, or an
         * adjustment, with your reference for it. source_created_at (Required): string or null.
         * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". value_money (Required): {@link MoneyValue}. The face value the
         * load adds to the card. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value):
             * null.
             */
            "consideration_money": ((MoneyValue) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. [] (Value): {@link
             * GiftCardFundingDispute}. A dispute on the payment that funded a gift card load, with
             * its status and any loss resolution.
             */
            "funding_disputes": Array<GiftCardFundingDispute>;
            /**
             * ID of the gift card the load added value to. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC".
             */
            "gift_card_load_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown.
             */
            "idempotency_key": string | null;
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. [] (Value): {@link
             * GiftCardPurchaseRefundValueHold}. Gift card value held back by a purchase refund,
             * with the refund, the root gift card and load, and the amount held.
             */
            "purchase_refund_value_holds"?: Array<GiftCardPurchaseRefundValueHold>;
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. [] (Value): {@link GiftCardPurchaseRefundAllocation}. An
             * entry in a gift card load's purchase refunds.
             */
            "purchase_refunds": Array<GiftCardPurchaseRefundAllocation>;
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. Links a gift card load to the original card and load it restores value to
             * after a purchase refund, for one unit of an order line item.
             */
            "purchase_restoration"?: GiftCardPurchaseRestoration;
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. Traces a gift card load made by a refund back to its
             * original funding source, root gift card and load, and source refund.
             */
            "refund_provenance"?: GiftCardRefundProvenance;
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refund_transferred_money"?: MoneyValue;
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "remaining_money": MoneyValue;
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "reversed_money": MoneyValue;
            /**
             * Where the value came from, with your reference for it. Where the value of a gift
             * card load came from, such as an external payment, a Flint payment, an import, or an
             * adjustment, with your reference for it.
             */
            "source": GiftCardFundingSource;
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. Format: date-time.
             * Example: "2026-08-02T16:00:00Z".
             */
            "source_created_at": string | null;
            /**
             * The face value the load adds to the card. Monetary amount represented as integer
             * minor units plus an ISO 4217 currency code.
             */
            "value_money": MoneyValue;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. consideration_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. What the buyer paid for the value, separate from
         * `value_money`. `null` when no payment amount is recorded. consideration_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. consideration_money.anyOf[2] (Value):
         * null. created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. funding_disputes (Optional): Array of {@link
         * GiftCardFundingDisputePreviousAttributes} or null. Restrictions tied to original
         * funding, including value restored to replacement cards. A win clears only its own
         * restriction. A loss keeps spending restricted until you create a gift card funding
         * disposition. funding_disputes.anyOf[1] (Value): Array of {@link
         * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding,
         * including value restored to replacement cards. A win clears only its own restriction. A
         * loss keeps spending restricted until you create a gift card funding disposition.
         * funding_disputes.anyOf[1][] (Value): {@link GiftCardFundingDisputePreviousAttributes}.
         * funding_disputes.anyOf[2] (Value): null. gift_card_id (Optional): string or null. ID of
         * the gift card the load added value to. gift_card_id.anyOf[1] (Value): string. ID of the
         * gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_id.anyOf[2] (Value): null. gift_card_load_id (Optional): string or null.
         * Unique identifier for this gift card load, prefixed `gcl_`. gift_card_load_id.anyOf[1]
         * (Value): string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
         * "gcl_01KEZF7C00YJED2857SE0J6KWC". gift_card_load_id.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Older records can return their key when the
         * creating caller is unknown. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Older records
         * can return their key when the creating caller is unknown. idempotency_key.anyOf[2]
         * (Value): null. purchase_refund_value_holds (Optional): Array of {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes} or null. Pending original cash
         * refunds holding unspent value on this descendant funding lot. Unknown provider outcomes
         * retain these holds. purchase_refund_value_holds.anyOf[1] (Value): Array of {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds
         * holding unspent value on this descendant funding lot. Unknown provider outcomes retain
         * these holds. purchase_refund_value_holds.anyOf[1][] (Value): {@link
         * GiftCardPurchaseRefundValueHoldPreviousAttributes}. purchase_refund_value_holds.anyOf[2]
         * (Value): null. purchase_refunds (Optional): Array of {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes} or null. Cash refunds and manual
         * payment reversals against this original funding load. Pending refunds reserve their
         * value; confirmed success removes it, and confirmed failure releases the hold.
         * purchase_refunds.anyOf[1] (Value): Array of {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
         * reversals against this original funding load. Pending refunds reserve their value;
         * confirmed success removes it, and confirmed failure releases the hold.
         * purchase_refunds.anyOf[1][] (Value): {@link
         * GiftCardPurchaseRefundAllocationPreviousAttributes}. purchase_refunds.anyOf[2] (Value):
         * null. purchase_restoration (Optional): {@link
         * GiftCardPurchaseRestorationPreviousAttributes} or null. Set when the buyer paid again
         * for value that reversing a gift card purchase had removed, and this load restored it.
         * Names the original card and load, the purchase refund entry that removed the value, and
         * the purchased unit. Omitted for other loads. purchase_restoration.anyOf[1] (Value):
         * {@link GiftCardPurchaseRestorationPreviousAttributes}. purchase_restoration.anyOf[2]
         * (Value): null. refund_provenance (Optional): {@link
         * GiftCardRefundProvenancePreviousAttributes} or null. Traces a load made by a refund back
         * to its original funding. `null` when the load wasn't made by a refund.
         * refund_provenance.anyOf[1] (Value): {@link GiftCardRefundProvenancePreviousAttributes}.
         * refund_provenance.anyOf[2] (Value): null. refund_transferred_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The part of this load's value that refunds of
         * redemptions moved onto replacement gift cards. Omitted until a refund moves value.
         * refund_transferred_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * refund_transferred_money.anyOf[2] (Value): null. remaining_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The value from this load still on the card: not
         * yet spent, reversed, or moved to a replacement card. It includes value held by a
         * reserved redemption. remaining_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. remaining_money.anyOf[2] (Value): null. reversed_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. The value removed from this
         * load by refunding or reversing the purchase that funded it. It goes down again when a
         * purchase refund fails and the value is restored. reversed_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. reversed_money.anyOf[2] (Value): null. source (Optional):
         * {@link GiftCardFundingSourcePreviousAttributes} or null. Where the value came from, with
         * your reference for it. source.anyOf[1] (Value): {@link
         * GiftCardFundingSourcePreviousAttributes}. source.anyOf[2] (Value): null.
         * source_created_at (Optional): string or null. RFC3339 timestamp. `null` when no source
         * time was recorded. source_created_at.anyOf[1] (Value): string. RFC3339 timestamp. `null`
         * when no source time was recorded. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * source_created_at.anyOf[2] (Value): null. value_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value the load adds to the card.
         * value_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. value_money.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. version.anyOf[1] (Value): integer. Current version of this resource's owned
         * state. Send it as `expected_version` when changing the resource to reject a stale write.
         * Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * What the buyer paid for the value, separate from `value_money`. `null` when no
             * payment amount is recorded. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "consideration_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Restrictions tied to original funding, including value restored to replacement
             * cards. A win clears only its own restriction. A loss keeps spending restricted until
             * you create a gift card funding disposition. anyOf[1] (Value): Array of {@link
             * GiftCardFundingDisputePreviousAttributes}. Restrictions tied to original funding,
             * including value restored to replacement cards. A win clears only its own
             * restriction. A loss keeps spending restricted until you create a gift card funding
             * disposition. anyOf[1][] (Value): {@link GiftCardFundingDisputePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "funding_disputes"?: ((Array<GiftCardFundingDisputePreviousAttributes>) | (null));
            /**
             * ID of the gift card the load added value to. anyOf[1] (Value): string. ID of the
             * gift card the load added value to. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
             * anyOf[2] (Value): null.
             */
            "gift_card_id"?: ((string) | (null));
            /**
             * Unique identifier for this gift card load, prefixed `gcl_`. anyOf[1] (Value):
             * string. Unique identifier for this gift card load, prefixed `gcl_`. Example:
             * "gcl_01KEZF7C00YJED2857SE0J6KWC". anyOf[2] (Value): null.
             */
            "gift_card_load_id"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Older records can return their key when the creating
             * caller is unknown. anyOf[1] (Value): string. The Idempotency-Key of the request that
             * created this resource. `null` when that request sent no key, Flint created the
             * resource, the reader isn't the caller that created it (another app install, a buyer,
             * or the merchant reading an app's or buyer's record), or the caller that created an
             * older record is unknown. Filter its list with `idempotency_key` to find it. Recorded
             * payloads, including replayed responses and webhook events, can return `null`. To
             * find a key that a replay returns as `null`, read the resource. Older records can
             * return their key when the creating caller is unknown. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Pending original cash refunds holding unspent value on this descendant funding lot.
             * Unknown provider outcomes retain these holds. anyOf[1] (Value): Array of {@link
             * GiftCardPurchaseRefundValueHoldPreviousAttributes}. Pending original cash refunds
             * holding unspent value on this descendant funding lot. Unknown provider outcomes
             * retain these holds. anyOf[1][] (Value): {@link
             * GiftCardPurchaseRefundValueHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "purchase_refund_value_holds"?: ((Array<GiftCardPurchaseRefundValueHoldPreviousAttributes>) | (null));
            /**
             * Cash refunds and manual payment reversals against this original funding load.
             * Pending refunds reserve their value; confirmed success removes it, and confirmed
             * failure releases the hold. anyOf[1] (Value): Array of {@link
             * GiftCardPurchaseRefundAllocationPreviousAttributes}. Cash refunds and manual payment
             * reversals against this original funding load. Pending refunds reserve their value;
             * confirmed success removes it, and confirmed failure releases the hold. anyOf[1][]
             * (Value): {@link GiftCardPurchaseRefundAllocationPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "purchase_refunds"?: ((Array<GiftCardPurchaseRefundAllocationPreviousAttributes>) | (null));
            /**
             * Set when the buyer paid again for value that reversing a gift card purchase had
             * removed, and this load restored it. Names the original card and load, the purchase
             * refund entry that removed the value, and the purchased unit. Omitted for other
             * loads. anyOf[1] (Value): {@link GiftCardPurchaseRestorationPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "purchase_restoration"?: ((GiftCardPurchaseRestorationPreviousAttributes) | (null));
            /**
             * Traces a load made by a refund back to its original funding. `null` when the load
             * wasn't made by a refund. anyOf[1] (Value): {@link
             * GiftCardRefundProvenancePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refund_provenance"?: ((GiftCardRefundProvenancePreviousAttributes) | (null));
            /**
             * The part of this load's value that refunds of redemptions moved onto replacement
             * gift cards. Omitted until a refund moves value. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refund_transferred_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * The value from this load still on the card: not yet spent, reversed, or moved to a
             * replacement card. It includes value held by a reserved redemption. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "remaining_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * The value removed from this load by refunding or reversing the purchase that funded
             * it. It goes down again when a purchase refund fails and the value is restored.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "reversed_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Where the value came from, with your reference for it. anyOf[1] (Value): {@link
             * GiftCardFundingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "source"?: ((GiftCardFundingSourcePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when no source time was recorded. anyOf[1] (Value):
             * string. RFC3339 timestamp. `null` when no source time was recorded. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "source_created_at"?: ((string) | (null));
            /**
             * The face value the load adds to the card. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "value_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "gift_card_load.updated". */
    "event_type"?: "gift_card_load.updated";
});
export type GiftCardLoadsCreateParams = (InputValue<CreateGiftCardLoadRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type GiftCardLoadsGetParams = DisputesAcceptParams;
export type GiftCardLoadsListParams = {
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Exact, case-sensitive filter. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "adjustment", "external_payment", "flint_manual_payment", "flint_payment",
     * "gift_card_purchase_refund_recovery", "gift_card_refund", "import", "store_credit". Value
     * enum: "adjustment", "external_payment", "flint_manual_payment", "flint_payment",
     * "gift_card_purchase_refund_recovery", "gift_card_refund", "import", "store_credit". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "adjustment", "external_payment",
     * "flint_manual_payment", "flint_payment", "gift_card_purchase_refund_recovery",
     * "gift_card_refund", "import", "store_credit". anyOf[1][] (Value): string. maxLength: 255.
     * Value enum: "adjustment", "external_payment", "flint_manual_payment", "flint_payment",
     * "gift_card_purchase_refund_recovery", "gift_card_refund", "import", "store_credit". anyOf[2]
     * (Value): string. maxLength: 255. Value enum: "adjustment", "external_payment",
     * "flint_manual_payment", "flint_payment", "gift_card_purchase_refund_recovery",
     * "gift_card_refund", "import", "store_credit".
     */
    "funding_source_type"?: InputValue<("adjustment"
        | "external_payment"
        | "flint_manual_payment"
        | "flint_payment"
        | "gift_card_purchase_refund_recovery"
        | "gift_card_refund"
        | "import"
        | "store_credit")
        | readonly ("adjustment"
        | "external_payment"
        | "flint_manual_payment"
        | "flint_payment"
        | "gift_card_purchase_refund_recovery"
        | "gift_card_refund"
        | "import"
        | "store_credit")[]>;
    /**
     * Exact, case-sensitive filter. maxLength: 255. pattern: ^gc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "gc_01KEZF7C00RT1618WYBM1Y94CG".
     */
    "gift_card_id"?: InputValue<string>;
    /**
     * Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is
     * exact and case-sensitive. Returns only resources created in your caller namespace, plus
     * resources created before caller scoping under the original key. Returns current authorized
     * resources, not the recorded response. A pending resource does not prove that the operation
     * succeeded, and an empty list does not prove that it had no effect. A match can show
     * `idempotency_key: null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
    /**
     * Exact, case-sensitive filter. maxLength: 255. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Exact, case-sensitive reference for the payment or import record that funded this value.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "source_external_reference_id"?: InputValue<string>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/** A message sent to a gift card recipient. */
export type GiftCardNotification = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Included on notification retrieval. Contains the most recent sending attempts and delivery
     * events, newest first. A failed attempt describes the send call; use notification.status to
     * determine whether acceptance remains unconfirmed. Delivery history of a gift card
     * notification email: its send attempts and delivery events, and whether more of each exist.
     */
    "delivery"?: GiftCardNotificationDelivery;
    /** ID of the gift card the notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". */
    "gift_card_id": string;
    /**
     * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
     * "gcn_01KEZF7C0023FN0HF9GH34RZA1".
     */
    "gift_card_notification_id": string;
    /**
     * Who the notification is sent to. Who receives a gift card notification: their `email`,
     * optional `name` and `message`, and an optional `send_at` time.
     */
    "recipient": GiftCardNotificationRecipient;
    /**
     * ID of the earlier notification this one sends again. Example:
     * "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     */
    "resend_of_notification_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "sent_at"?: string;
    /**
     * Where sending the notification stands. Read `delivery` for the attempts and email events
     * behind it. Value enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled".
     */
    "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
    /**
     * Why the notification has its current status. credential_rotated means code rotation canceled
     * an unsent notification for the previous code. merchant_not_ready means Flint canceled the
     * email because the merchant's account couldn't send live email to buyers when it was due.
     * sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of buyer
     * email recipients outside your team. Null when no reason applies. Value enum:
     * "credential_rotated", "merchant_not_ready", "sandbox_daily_limit_reached", null.
     */
    "status_reason": "credential_rotated"
        | "merchant_not_ready"
        | "sandbox_daily_limit_reached"
        | null
        | (string & {})
        | null;
    /**
     * Lifecycle actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel". [] (Value): string. Value
     * enum: "cancel".
     */
    "supported_actions": Array<"cancel" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "version": number;
};
export type GiftCardNotificationCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "delivery"?: GiftCardNotificationDelivery;
            "gift_card_id": string;
            "gift_card_notification_id": string;
            "recipient": GiftCardNotificationRecipient;
            "resend_of_notification_id"?: string;
            "sent_at"?: string;
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            "supported_actions": Array<"cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "gift_card_notification.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "delivery"?: GiftCardNotificationDelivery;
            "gift_card_id": string;
            "gift_card_notification_id": string;
            "recipient": GiftCardNotificationRecipient;
            "resend_of_notification_id"?: string;
            "sent_at"?: string;
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            "supported_actions": Array<"cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "gift_card_notification.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "gift_card_notification.created";
});
/**
 * The `gift_card_notification.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type GiftCardNotificationCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.delivery (Optional): {@link
     * GiftCardNotificationDelivery}. Included on notification retrieval. Contains the most recent
     * sending attempts and delivery events, newest first. A failed attempt describes the send
     * call; use notification.status to determine whether acceptance remains unconfirmed. Delivery
     * history of a gift card notification email: its send attempts and delivery events, and
     * whether more of each exist. object.gift_card_id (Required): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * object.gift_card_notification_id (Required): string. Unique identifier for this gift card
     * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". object.recipient
     * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
     * receives a gift card notification: their `email`, optional `name` and `message`, and an
     * optional `send_at` time. object.resend_of_notification_id (Optional): string. ID of the
     * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * object.sent_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". object.status_reason
     * (Required): string or null. Why the notification has its current status. credential_rotated
     * means code rotation canceled an unsent notification for the previous code.
     * merchant_not_ready means Flint canceled the email because the merchant's account couldn't
     * send live email to buyers when it was due. sandbox_daily_limit_reached means your sandboxes
     * reached their shared daily limit of buyer email recipients outside your team. Null when no
     * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. object.supported_actions (Required): Array of string.
     * Lifecycle actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel". object.supported_actions[]
     * (Value): string. Value enum: "cancel". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: int64.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". delivery (Optional): {@link GiftCardNotificationDelivery}.
         * Included on notification retrieval. Contains the most recent sending attempts and
         * delivery events, newest first. A failed attempt describes the send call; use
         * notification.status to determine whether acceptance remains unconfirmed. Delivery
         * history of a gift card notification email: its send attempts and delivery events, and
         * whether more of each exist. gift_card_id (Required): string. ID of the gift card the
         * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_notification_id (Required): string. Unique identifier for this gift card
         * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". recipient
         * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
         * receives a gift card notification: their `email`, optional `name` and `message`, and an
         * optional `send_at` time. resend_of_notification_id (Optional): string. ID of the earlier
         * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". sent_at
         * (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". status (Required): string. Where sending the notification
         * stands. Read `delivery` for the attempts and email events behind it. Value enum:
         * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". status_reason
         * (Required): string or null. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. supported_actions (Required):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions[] (Value): string. Value enum: "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. Delivery
             * history of a gift card notification email: its send attempts and delivery events,
             * and whether more of each exist.
             */
            "delivery"?: GiftCardNotificationDelivery;
            /**
             * ID of the gift card the notification is about. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
             * "gcn_01KEZF7C0023FN0HF9GH34RZA1".
             */
            "gift_card_notification_id": string;
            /**
             * Who the notification is sent to. Who receives a gift card notification: their
             * `email`, optional `name` and `message`, and an optional `send_at` time.
             */
            "recipient": GiftCardNotificationRecipient;
            /**
             * ID of the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
             */
            "resend_of_notification_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "sent_at"?: string;
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled".
             */
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null.
             */
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". [] (Value):
             * string. Value enum: "cancel".
             */
            "supported_actions": Array<"cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "gift_card_notification.created". */
    "event_type"?: "gift_card_notification.created";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `gift_card_notification.created` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type GiftCardNotificationCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.delivery (Optional): {@link
     * GiftCardNotificationDelivery}. Included on notification retrieval. Contains the most recent
     * sending attempts and delivery events, newest first. A failed attempt describes the send
     * call; use notification.status to determine whether acceptance remains unconfirmed. Delivery
     * history of a gift card notification email: its send attempts and delivery events, and
     * whether more of each exist. object.gift_card_id (Required): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * object.gift_card_notification_id (Required): string. Unique identifier for this gift card
     * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". object.recipient
     * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
     * receives a gift card notification: their `email`, optional `name` and `message`, and an
     * optional `send_at` time. object.resend_of_notification_id (Optional): string. ID of the
     * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * object.sent_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". object.status_reason
     * (Required): string or null. Why the notification has its current status. credential_rotated
     * means code rotation canceled an unsent notification for the previous code.
     * merchant_not_ready means Flint canceled the email because the merchant's account couldn't
     * send live email to buyers when it was due. sandbox_daily_limit_reached means your sandboxes
     * reached their shared daily limit of buyer email recipients outside your team. Null when no
     * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. object.supported_actions (Required): Array of string.
     * Lifecycle actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel". object.supported_actions[]
     * (Value): string. Value enum: "cancel". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: int64.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". delivery (Optional): {@link GiftCardNotificationDelivery}.
         * Included on notification retrieval. Contains the most recent sending attempts and
         * delivery events, newest first. A failed attempt describes the send call; use
         * notification.status to determine whether acceptance remains unconfirmed. Delivery
         * history of a gift card notification email: its send attempts and delivery events, and
         * whether more of each exist. gift_card_id (Required): string. ID of the gift card the
         * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_notification_id (Required): string. Unique identifier for this gift card
         * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". recipient
         * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
         * receives a gift card notification: their `email`, optional `name` and `message`, and an
         * optional `send_at` time. resend_of_notification_id (Optional): string. ID of the earlier
         * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". sent_at
         * (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". status (Required): string. Where sending the notification
         * stands. Read `delivery` for the attempts and email events behind it. Value enum:
         * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". status_reason
         * (Required): string or null. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. supported_actions (Required):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions[] (Value): string. Value enum: "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. Delivery
             * history of a gift card notification email: its send attempts and delivery events,
             * and whether more of each exist.
             */
            "delivery"?: GiftCardNotificationDelivery;
            /**
             * ID of the gift card the notification is about. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
             * "gcn_01KEZF7C0023FN0HF9GH34RZA1".
             */
            "gift_card_notification_id": string;
            /**
             * Who the notification is sent to. Who receives a gift card notification: their
             * `email`, optional `name` and `message`, and an optional `send_at` time.
             */
            "recipient": GiftCardNotificationRecipient;
            /**
             * ID of the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
             */
            "resend_of_notification_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "sent_at"?: string;
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled".
             */
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null.
             */
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". [] (Value):
             * string. Value enum: "cancel".
             */
            "supported_actions": Array<"cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "gift_card_notification.created". */
    "event_type"?: "gift_card_notification.created";
});
/**
 * Delivery history of a gift card notification email: its send attempts and delivery events, and
 * whether more of each exist.
 */
export type GiftCardNotificationDelivery = {
    /**
     * Recent delivery attempts for the notification. maxItems: 20. [] (Value): {@link
     * GiftCardNotificationDeliveryAttempt}. One attempt to send a gift card notification email,
     * with its attempt number, status, and start and completion times.
     */
    "attempts": Array<GiftCardNotificationDeliveryAttempt>;
    /**
     * Recent delivery events for the notification. maxItems: 50. [] (Value): {@link
     * GiftCardNotificationDeliveryEvent}. A delivery event for a gift card notification email,
     * such as accepted, delivered, bounced, or dropped, with when it occurred and was received.
     */
    "events": Array<GiftCardNotificationDeliveryEvent>;
    /** Whether the notification has more attempts than `attempts` lists. */
    "has_more_attempts": boolean;
    /** Whether the notification has more events than `events` lists. */
    "has_more_events": boolean;
};
/**
 * One attempt to send a gift card notification email, with its attempt number, status, and start
 * and completion times.
 */
export type GiftCardNotificationDeliveryAttempt = {
    /** Which attempt this is for the notification, starting at 1. Format: int64. */
    "attempt_number": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "completed_at"?: string;
    /** ID of this delivery attempt. Example: "edat_01KEZF7C00AX45366QP3FMY6VH". */
    "delivery_attempt_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "started_at": string;
    /**
     * Where this delivery attempt stands. Value enum: "pending", "sent", "failed", "unconfirmed".
     */
    "status": "pending" | "sent" | "failed" | "unconfirmed" | (string & {});
};
export type GiftCardNotificationDeliveryAttemptPreviousAttributes = {
    /**
     * Which attempt this is for the notification, starting at 1. anyOf[1] (Value): integer. Which
     * attempt this is for the notification, starting at 1. Format: int64. anyOf[2] (Value): null.
     */
    "attempt_number"?: ((number) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "completed_at"?: ((string) | (null));
    /**
     * ID of this delivery attempt. anyOf[1] (Value): string. ID of this delivery attempt. Example:
     * "edat_01KEZF7C00AX45366QP3FMY6VH". anyOf[2] (Value): null.
     */
    "delivery_attempt_id"?: ((string) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "started_at"?: ((string) | (null));
    /**
     * Where this delivery attempt stands. Value enum: "pending", "sent", "failed", "unconfirmed".
     * anyOf[1] (Value): string. Where this delivery attempt stands. Value enum: "pending", "sent",
     * "failed", "unconfirmed". anyOf[2] (Value): null.
     */
    "status"?: (("pending" | "sent" | "failed" | "unconfirmed" | (string & {})) | (null));
};
/**
 * A delivery event for a gift card notification email, such as accepted, delivered, bounced, or
 * dropped, with when it occurred and was received.
 */
export type GiftCardNotificationDeliveryEvent = {
    /**
     * ID of the delivery attempt the event belongs to. Example: "edat_01KEZF7C00AX45366QP3FMY6VH".
     */
    "delivery_attempt_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "received_at": string;
    /**
     * accepted means Flint's email service accepted the message for delivery; delivered means it
     * reached the recipient's mail server; bounced means delivery failed; dropped means the
     * message was not sent. Value enum: "accepted", "delivered", "bounced", "dropped".
     */
    "type": "accepted" | "delivered" | "bounced" | "dropped" | (string & {});
};
export type GiftCardNotificationDeliveryEventPreviousAttributes = {
    /**
     * ID of the delivery attempt the event belongs to. anyOf[1] (Value): string. ID of the
     * delivery attempt the event belongs to. Example: "edat_01KEZF7C00AX45366QP3FMY6VH". anyOf[2]
     * (Value): null.
     */
    "delivery_attempt_id"?: ((string) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "occurred_at"?: ((string) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "received_at"?: ((string) | (null));
    /**
     * accepted means Flint's email service accepted the message for delivery; delivered means it
     * reached the recipient's mail server; bounced means delivery failed; dropped means the
     * message was not sent. Value enum: "accepted", "delivered", "bounced", "dropped". anyOf[1]
     * (Value): string. accepted means Flint's email service accepted the message for delivery;
     * delivered means it reached the recipient's mail server; bounced means delivery failed;
     * dropped means the message was not sent. Value enum: "accepted", "delivered", "bounced",
     * "dropped". anyOf[2] (Value): null.
     */
    "type"?: (("accepted" | "delivered" | "bounced" | "dropped" | (string & {})) | (null));
};
export type GiftCardNotificationDeliveryPreviousAttributes = {
    /**
     * Recent delivery attempts for the notification. anyOf[1] (Value): Array of {@link
     * GiftCardNotificationDeliveryAttemptPreviousAttributes}. Recent delivery attempts for the
     * notification. maxItems: 20. anyOf[1][] (Value): {@link
     * GiftCardNotificationDeliveryAttemptPreviousAttributes}. anyOf[2] (Value): null.
     */
    "attempts"?: ((Array<GiftCardNotificationDeliveryAttemptPreviousAttributes>) | (null));
    /**
     * Recent delivery events for the notification. anyOf[1] (Value): Array of {@link
     * GiftCardNotificationDeliveryEventPreviousAttributes}. Recent delivery events for the
     * notification. maxItems: 50. anyOf[1][] (Value): {@link
     * GiftCardNotificationDeliveryEventPreviousAttributes}. anyOf[2] (Value): null.
     */
    "events"?: ((Array<GiftCardNotificationDeliveryEventPreviousAttributes>) | (null));
    /**
     * Whether the notification has more attempts than `attempts` lists. anyOf[1] (Value): boolean.
     * Whether the notification has more attempts than `attempts` lists. anyOf[2] (Value): null.
     */
    "has_more_attempts"?: ((boolean) | (null));
    /**
     * Whether the notification has more events than `events` lists. anyOf[1] (Value): boolean.
     * Whether the notification has more events than `events` lists. anyOf[2] (Value): null.
     */
    "has_more_events"?: ((boolean) | (null));
};
/** A page of `GiftCardNotification` objects. */
export type GiftCardNotificationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * GiftCardNotification}. A message sent to a gift card recipient.
     */
    "data": Array<GiftCardNotification>;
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
 * Who receives a gift card notification: their `email`, optional `name` and `message`, and an
 * optional `send_at` time.
 */
export type GiftCardNotificationRecipient = {
    /**
     * Email address the notification is sent to. The local part before @ must be at most 64 octets
     * (UTF-8 bytes). Format: email. minLength: 1. maxLength: 254. Example: "buyer@example.com".
     */
    "email": string;
    /** Message included in the notification. minLength: 1. maxLength: 200. */
    "message"?: string;
    /**
     * Name of the person the notification is addressed to. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string;
    /**
     * Optional whole-second send time between now and 90 days from now. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "send_at"?: string;
};
/**
 * Who receives a gift card notification: their `email`, optional `name` and `message`, and an
 * optional `send_at` time.
 */
export type GiftCardNotificationRecipientInput = {
    /**
     * Email address the notification is sent to. The local part before @ must be at most 64 octets
     * (UTF-8 bytes). Format: email. minLength: 1. maxLength: 254. Example: "buyer@example.com".
     */
    "email": string;
    /** Message included in the notification. minLength: 1. maxLength: 200. */
    "message"?: string;
    /**
     * Name of the person the notification is addressed to. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name"?: string;
    /**
     * Optional whole-second send time between now and 90 days from now. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "send_at"?: string | globalThis.Date;
};
export type GiftCardNotificationRecipientPreviousAttributes = {
    /**
     * Email address the notification is sent to. The local part before @ must be at most 64 octets
     * (UTF-8 bytes). anyOf[1] (Value): string. Email address the notification is sent to. The
     * local part before @ must be at most 64 octets (UTF-8 bytes). Format: email. minLength: 1.
     * maxLength: 254. Example: "buyer@example.com". anyOf[2] (Value): null.
     */
    "email"?: ((string) | (null));
    /**
     * Message included in the notification. anyOf[1] (Value): string. Message included in the
     * notification. minLength: 1. maxLength: 200. anyOf[2] (Value): null.
     */
    "message"?: ((string) | (null));
    /**
     * Name of the person the notification is addressed to. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. anyOf[1] (Value): string. Name of the person the notification is addressed to.
     * Surrounding whitespace is trimmed before length validation. A supplied value cannot be
     * blank; use null where clearing is supported. minLength: 1. maxLength: 255. anyOf[2] (Value):
     * null.
     */
    "name"?: ((string) | (null));
    /**
     * Optional whole-second send time between now and 90 days from now. anyOf[1] (Value): string.
     * Optional whole-second send time between now and 90 days from now. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "send_at"?: ((string) | (null));
};
/** A response containing `GiftCardNotification` data. */
export type GiftCardNotificationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A message sent to a gift
     * card recipient.
     */
    "data": GiftCardNotification;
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
export type GiftCardNotificationUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "delivery"?: GiftCardNotificationDelivery;
            "gift_card_id": string;
            "gift_card_notification_id": string;
            "recipient": GiftCardNotificationRecipient;
            "resend_of_notification_id"?: string;
            "sent_at"?: string;
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            "supported_actions": Array<"cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "delivery"?: ((GiftCardNotificationDeliveryPreviousAttributes) | (null));
            "gift_card_id"?: ((string) | (null));
            "gift_card_notification_id"?: ((string) | (null));
            "recipient"?: ((GiftCardNotificationRecipientPreviousAttributes) | (null));
            "resend_of_notification_id"?: ((string) | (null));
            "sent_at"?: ((string) | (null));
            "status"?: (("scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {})) | (null));
            "status_reason"?: (("credential_rotated" | "merchant_not_ready" | "sandbox_daily_limit_reached" | null | (string & {}))
                | (null));
            "supported_actions"?: ((Array<"cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "gift_card_notification.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "created_at": string;
            "delivery"?: GiftCardNotificationDelivery;
            "gift_card_id": string;
            "gift_card_notification_id": string;
            "recipient": GiftCardNotificationRecipient;
            "resend_of_notification_id"?: string;
            "sent_at"?: string;
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            "supported_actions": Array<"cancel" | (string & {})>;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "created_at"?: ((string) | (null));
            "delivery"?: ((GiftCardNotificationDeliveryPreviousAttributes) | (null));
            "gift_card_id"?: ((string) | (null));
            "gift_card_notification_id"?: ((string) | (null));
            "recipient"?: ((GiftCardNotificationRecipientPreviousAttributes) | (null));
            "resend_of_notification_id"?: ((string) | (null));
            "sent_at"?: ((string) | (null));
            "status"?: (("scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {})) | (null));
            "status_reason"?: (("credential_rotated" | "merchant_not_ready" | "sandbox_daily_limit_reached" | null | (string & {}))
                | (null));
            "supported_actions"?: ((Array<"cancel" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "gift_card_notification.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "gift_card_notification.updated";
});
/**
 * The `gift_card_notification.updated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type GiftCardNotificationUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.delivery (Optional): {@link
     * GiftCardNotificationDelivery}. Included on notification retrieval. Contains the most recent
     * sending attempts and delivery events, newest first. A failed attempt describes the send
     * call; use notification.status to determine whether acceptance remains unconfirmed. Delivery
     * history of a gift card notification email: its send attempts and delivery events, and
     * whether more of each exist. object.gift_card_id (Required): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * object.gift_card_notification_id (Required): string. Unique identifier for this gift card
     * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". object.recipient
     * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
     * receives a gift card notification: their `email`, optional `name` and `message`, and an
     * optional `send_at` time. object.resend_of_notification_id (Optional): string. ID of the
     * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * object.sent_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". object.status_reason
     * (Required): string or null. Why the notification has its current status. credential_rotated
     * means code rotation canceled an unsent notification for the previous code.
     * merchant_not_ready means Flint canceled the email because the merchant's account couldn't
     * send live email to buyers when it was due. sandbox_daily_limit_reached means your sandboxes
     * reached their shared daily limit of buyer email recipients outside your team. Null when no
     * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. object.supported_actions (Required): Array of string.
     * Lifecycle actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel". object.supported_actions[]
     * (Value): string. Value enum: "cancel". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: int64. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.created_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link GiftCardNotificationDeliveryPreviousAttributes} or null. Included on
     * notification retrieval. Contains the most recent sending attempts and delivery events,
     * newest first. A failed attempt describes the send call; use notification.status to determine
     * whether acceptance remains unconfirmed. previous_attributes.delivery.anyOf[1] (Value):
     * {@link GiftCardNotificationDeliveryPreviousAttributes}.
     * previous_attributes.delivery.anyOf[2] (Value): null. previous_attributes.gift_card_id
     * (Optional): string or null. ID of the gift card the notification is about.
     * previous_attributes.gift_card_id.anyOf[1] (Value): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * previous_attributes.gift_card_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_notification_id (Optional): string or null. Unique identifier
     * for this gift card notification, prefixed `gcn_`.
     * previous_attributes.gift_card_notification_id.anyOf[1] (Value): string. Unique identifier
     * for this gift card notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1".
     * previous_attributes.gift_card_notification_id.anyOf[2] (Value): null.
     * previous_attributes.recipient (Optional): {@link
     * GiftCardNotificationRecipientPreviousAttributes} or null. Who the notification is sent to.
     * previous_attributes.recipient.anyOf[1] (Value): {@link
     * GiftCardNotificationRecipientPreviousAttributes}. previous_attributes.recipient.anyOf[2]
     * (Value): null. previous_attributes.resend_of_notification_id (Optional): string or null. ID
     * of the earlier notification this one sends again.
     * previous_attributes.resend_of_notification_id.anyOf[1] (Value): string. ID of the earlier
     * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * previous_attributes.resend_of_notification_id.anyOf[2] (Value): null.
     * previous_attributes.sent_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.sent_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.sent_at.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Where sending the notification stands.
     * Read `delivery` for the attempts and email events behind it. Value enum: "scheduled",
     * "pending", "sent", "failed", "unconfirmed", "canceled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.status_reason (Optional): string or null. Why the
     * notification has its current status. credential_rotated means code rotation canceled an
     * unsent notification for the previous code. merchant_not_ready means Flint canceled the email
     * because the merchant's account couldn't send live email to buyers when it was due.
     * sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of buyer
     * email recipients outside your team. Null when no reason applies. Value enum:
     * "credential_rotated", "merchant_not_ready", "sandbox_daily_limit_reached", null.
     * previous_attributes.status_reason.anyOf[1] (Value): string. Why the notification has its
     * current status. credential_rotated means code rotation canceled an unsent notification for
     * the previous code. merchant_not_ready means Flint canceled the email because the merchant's
     * account couldn't send live email to buyers when it was due. sandbox_daily_limit_reached
     * means your sandboxes reached their shared daily limit of buyer email recipients outside your
     * team. Null when no reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. previous_attributes.status_reason.anyOf[2] (Value):
     * null. previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle
     * actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * accepted for this notification's stored state, independent of the caller's credentials.
     * Empty when none are available. [] enum: "cancel".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". delivery (Optional): {@link GiftCardNotificationDelivery}.
         * Included on notification retrieval. Contains the most recent sending attempts and
         * delivery events, newest first. A failed attempt describes the send call; use
         * notification.status to determine whether acceptance remains unconfirmed. Delivery
         * history of a gift card notification email: its send attempts and delivery events, and
         * whether more of each exist. gift_card_id (Required): string. ID of the gift card the
         * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_notification_id (Required): string. Unique identifier for this gift card
         * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". recipient
         * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
         * receives a gift card notification: their `email`, optional `name` and `message`, and an
         * optional `send_at` time. resend_of_notification_id (Optional): string. ID of the earlier
         * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". sent_at
         * (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". status (Required): string. Where sending the notification
         * stands. Read `delivery` for the attempts and email events behind it. Value enum:
         * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". status_reason
         * (Required): string or null. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. supported_actions (Required):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions[] (Value): string. Value enum: "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. Delivery
             * history of a gift card notification email: its send attempts and delivery events,
             * and whether more of each exist.
             */
            "delivery"?: GiftCardNotificationDelivery;
            /**
             * ID of the gift card the notification is about. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
             * "gcn_01KEZF7C0023FN0HF9GH34RZA1".
             */
            "gift_card_notification_id": string;
            /**
             * Who the notification is sent to. Who receives a gift card notification: their
             * `email`, optional `name` and `message`, and an optional `send_at` time.
             */
            "recipient": GiftCardNotificationRecipient;
            /**
             * ID of the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
             */
            "resend_of_notification_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "sent_at"?: string;
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled".
             */
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null.
             */
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". [] (Value):
             * string. Value enum: "cancel".
             */
            "supported_actions": Array<"cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery (Optional):
         * {@link GiftCardNotificationDeliveryPreviousAttributes} or null. Included on notification
         * retrieval. Contains the most recent sending attempts and delivery events, newest first.
         * A failed attempt describes the send call; use notification.status to determine whether
         * acceptance remains unconfirmed. delivery.anyOf[1] (Value): {@link
         * GiftCardNotificationDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null.
         * gift_card_id (Optional): string or null. ID of the gift card the notification is about.
         * gift_card_id.anyOf[1] (Value): string. ID of the gift card the notification is about.
         * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". gift_card_id.anyOf[2] (Value): null.
         * gift_card_notification_id (Optional): string or null. Unique identifier for this gift
         * card notification, prefixed `gcn_`. gift_card_notification_id.anyOf[1] (Value): string.
         * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
         * "gcn_01KEZF7C0023FN0HF9GH34RZA1". gift_card_notification_id.anyOf[2] (Value): null.
         * recipient (Optional): {@link GiftCardNotificationRecipientPreviousAttributes} or null.
         * Who the notification is sent to. recipient.anyOf[1] (Value): {@link
         * GiftCardNotificationRecipientPreviousAttributes}. recipient.anyOf[2] (Value): null.
         * resend_of_notification_id (Optional): string or null. ID of the earlier notification
         * this one sends again. resend_of_notification_id.anyOf[1] (Value): string. ID of the
         * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
         * resend_of_notification_id.anyOf[2] (Value): null. sent_at (Optional): string or null.
         * RFC3339 timestamp. sent_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". sent_at.anyOf[2] (Value): null. status
         * (Optional): string or null. Where sending the notification stands. Read `delivery` for
         * the attempts and email events behind it. Value enum: "scheduled", "pending", "sent",
         * "failed", "unconfirmed", "canceled". status.anyOf[1] (Value): string. Where sending the
         * notification stands. Read `delivery` for the attempts and email events behind it. Value
         * enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled".
         * status.anyOf[2] (Value): null. status_reason (Optional): string or null. Why the
         * notification has its current status. credential_rotated means code rotation canceled an
         * unsent notification for the previous code. merchant_not_ready means Flint canceled the
         * email because the merchant's account couldn't send live email to buyers when it was due.
         * sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of
         * buyer email recipients outside your team. Null when no reason applies. Value enum:
         * "credential_rotated", "merchant_not_ready", "sandbox_daily_limit_reached", null.
         * status_reason.anyOf[1] (Value): string. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. status_reason.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Lifecycle actions
         * accepted for this notification's stored state, independent of the caller's credentials.
         * Empty when none are available. [] enum: "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions.anyOf[1][] (Value): string. Value enum: "cancel".
         * supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. version.anyOf[1]
         * (Value): integer. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. Format: int64.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. anyOf[1]
             * (Value): {@link GiftCardNotificationDeliveryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "delivery"?: ((GiftCardNotificationDeliveryPreviousAttributes) | (null));
            /**
             * ID of the gift card the notification is about. anyOf[1] (Value): string. ID of the
             * gift card the notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
             * anyOf[2] (Value): null.
             */
            "gift_card_id"?: ((string) | (null));
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. anyOf[1]
             * (Value): string. Unique identifier for this gift card notification, prefixed `gcn_`.
             * Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". anyOf[2] (Value): null.
             */
            "gift_card_notification_id"?: ((string) | (null));
            /**
             * Who the notification is sent to. anyOf[1] (Value): {@link
             * GiftCardNotificationRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "recipient"?: ((GiftCardNotificationRecipientPreviousAttributes) | (null));
            /**
             * ID of the earlier notification this one sends again. anyOf[1] (Value): string. ID of
             * the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1". anyOf[2] (Value): null.
             */
            "resend_of_notification_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sent_at"?: ((string) | (null));
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled". anyOf[1] (Value): string. Where sending the notification
             * stands. Read `delivery` for the attempts and email events behind it. Value enum:
             * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". anyOf[2]
             * (Value): null.
             */
            "status"?: (("scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {})) | (null));
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null. anyOf[1] (Value): string. Why the notification
             * has its current status. credential_rotated means code rotation canceled an unsent
             * notification for the previous code. merchant_not_ready means Flint canceled the
             * email because the merchant's account couldn't send live email to buyers when it was
             * due. sandbox_daily_limit_reached means your sandboxes reached their shared daily
             * limit of buyer email recipients outside your team. Null when no reason applies.
             * Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null. anyOf[2] (Value): null.
             */
            "status_reason"?: (("credential_rotated" | "merchant_not_ready" | "sandbox_daily_limit_reached" | null | (string & {}))
                | (null));
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". anyOf[1]
             * (Value): Array of string. Lifecycle actions accepted for this notification's stored
             * state, independent of the caller's credentials. Empty when none are available. []
             * enum: "cancel". anyOf[1][] (Value): string. Value enum: "cancel". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "gift_card_notification.updated". */
    "event_type"?: "gift_card_notification.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `gift_card_notification.updated` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type GiftCardNotificationUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.created_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.delivery (Optional): {@link
     * GiftCardNotificationDelivery}. Included on notification retrieval. Contains the most recent
     * sending attempts and delivery events, newest first. A failed attempt describes the send
     * call; use notification.status to determine whether acceptance remains unconfirmed. Delivery
     * history of a gift card notification email: its send attempts and delivery events, and
     * whether more of each exist. object.gift_card_id (Required): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * object.gift_card_notification_id (Required): string. Unique identifier for this gift card
     * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". object.recipient
     * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
     * receives a gift card notification: their `email`, optional `name` and `message`, and an
     * optional `send_at` time. object.resend_of_notification_id (Optional): string. ID of the
     * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * object.sent_at (Optional): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.status (Required): string. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". object.status_reason
     * (Required): string or null. Why the notification has its current status. credential_rotated
     * means code rotation canceled an unsent notification for the previous code.
     * merchant_not_ready means Flint canceled the email because the merchant's account couldn't
     * send live email to buyers when it was due. sandbox_daily_limit_reached means your sandboxes
     * reached their shared daily limit of buyer email recipients outside your team. Null when no
     * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. object.supported_actions (Required): Array of string.
     * Lifecycle actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel". object.supported_actions[]
     * (Value): string. Value enum: "cancel". object.updated_at (Required): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current version of this resource's owned state. Send it as `expected_version` when
     * changing the resource to reject a stale write. Format: int64. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.created_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link GiftCardNotificationDeliveryPreviousAttributes} or null. Included on
     * notification retrieval. Contains the most recent sending attempts and delivery events,
     * newest first. A failed attempt describes the send call; use notification.status to determine
     * whether acceptance remains unconfirmed. previous_attributes.delivery.anyOf[1] (Value):
     * {@link GiftCardNotificationDeliveryPreviousAttributes}.
     * previous_attributes.delivery.anyOf[2] (Value): null. previous_attributes.gift_card_id
     * (Optional): string or null. ID of the gift card the notification is about.
     * previous_attributes.gift_card_id.anyOf[1] (Value): string. ID of the gift card the
     * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * previous_attributes.gift_card_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_notification_id (Optional): string or null. Unique identifier
     * for this gift card notification, prefixed `gcn_`.
     * previous_attributes.gift_card_notification_id.anyOf[1] (Value): string. Unique identifier
     * for this gift card notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1".
     * previous_attributes.gift_card_notification_id.anyOf[2] (Value): null.
     * previous_attributes.recipient (Optional): {@link
     * GiftCardNotificationRecipientPreviousAttributes} or null. Who the notification is sent to.
     * previous_attributes.recipient.anyOf[1] (Value): {@link
     * GiftCardNotificationRecipientPreviousAttributes}. previous_attributes.recipient.anyOf[2]
     * (Value): null. previous_attributes.resend_of_notification_id (Optional): string or null. ID
     * of the earlier notification this one sends again.
     * previous_attributes.resend_of_notification_id.anyOf[1] (Value): string. ID of the earlier
     * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
     * previous_attributes.resend_of_notification_id.anyOf[2] (Value): null.
     * previous_attributes.sent_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.sent_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.sent_at.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where sending the notification
     * stands. Read `delivery` for the attempts and email events behind it. Value enum:
     * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled".
     * previous_attributes.status.anyOf[1] (Value): string. Where sending the notification stands.
     * Read `delivery` for the attempts and email events behind it. Value enum: "scheduled",
     * "pending", "sent", "failed", "unconfirmed", "canceled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.status_reason (Optional): string or null. Why the
     * notification has its current status. credential_rotated means code rotation canceled an
     * unsent notification for the previous code. merchant_not_ready means Flint canceled the email
     * because the merchant's account couldn't send live email to buyers when it was due.
     * sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of buyer
     * email recipients outside your team. Null when no reason applies. Value enum:
     * "credential_rotated", "merchant_not_ready", "sandbox_daily_limit_reached", null.
     * previous_attributes.status_reason.anyOf[1] (Value): string. Why the notification has its
     * current status. credential_rotated means code rotation canceled an unsent notification for
     * the previous code. merchant_not_ready means Flint canceled the email because the merchant's
     * account couldn't send live email to buyers when it was due. sandbox_daily_limit_reached
     * means your sandboxes reached their shared daily limit of buyer email recipients outside your
     * team. Null when no reason applies. Value enum: "credential_rotated", "merchant_not_ready",
     * "sandbox_daily_limit_reached", null. previous_attributes.status_reason.anyOf[2] (Value):
     * null. previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle
     * actions accepted for this notification's stored state, independent of the caller's
     * credentials. Empty when none are available. [] enum: "cancel".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * accepted for this notification's stored state, independent of the caller's credentials.
     * Empty when none are available. [] enum: "cancel".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * created_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". delivery (Optional): {@link GiftCardNotificationDelivery}.
         * Included on notification retrieval. Contains the most recent sending attempts and
         * delivery events, newest first. A failed attempt describes the send call; use
         * notification.status to determine whether acceptance remains unconfirmed. Delivery
         * history of a gift card notification email: its send attempts and delivery events, and
         * whether more of each exist. gift_card_id (Required): string. ID of the gift card the
         * notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
         * gift_card_notification_id (Required): string. Unique identifier for this gift card
         * notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". recipient
         * (Required): {@link GiftCardNotificationRecipient}. Who the notification is sent to. Who
         * receives a gift card notification: their `email`, optional `name` and `message`, and an
         * optional `send_at` time. resend_of_notification_id (Optional): string. ID of the earlier
         * notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". sent_at
         * (Optional): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". status (Required): string. Where sending the notification
         * stands. Read `delivery` for the attempts and email events behind it. Value enum:
         * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". status_reason
         * (Required): string or null. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. supported_actions (Required):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions[] (Value): string. Value enum: "cancel". updated_at
         * (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. Delivery
             * history of a gift card notification email: its send attempts and delivery events,
             * and whether more of each exist.
             */
            "delivery"?: GiftCardNotificationDelivery;
            /**
             * ID of the gift card the notification is about. Example:
             * "gc_01KEZF7C00RT1618WYBM1Y94CG".
             */
            "gift_card_id": string;
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
             * "gcn_01KEZF7C0023FN0HF9GH34RZA1".
             */
            "gift_card_notification_id": string;
            /**
             * Who the notification is sent to. Who receives a gift card notification: their
             * `email`, optional `name` and `message`, and an optional `send_at` time.
             */
            "recipient": GiftCardNotificationRecipient;
            /**
             * ID of the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
             */
            "resend_of_notification_id"?: string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "sent_at"?: string;
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled".
             */
            "status": "scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {});
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null.
             */
            "status_reason": "credential_rotated"
                | "merchant_not_ready"
                | "sandbox_daily_limit_reached"
                | null
                | (string & {})
                | null;
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". [] (Value):
             * string. Value enum: "cancel".
             */
            "supported_actions": Array<"cancel" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. created_at (Optional): string or null. RFC3339
         * timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. delivery (Optional):
         * {@link GiftCardNotificationDeliveryPreviousAttributes} or null. Included on notification
         * retrieval. Contains the most recent sending attempts and delivery events, newest first.
         * A failed attempt describes the send call; use notification.status to determine whether
         * acceptance remains unconfirmed. delivery.anyOf[1] (Value): {@link
         * GiftCardNotificationDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null.
         * gift_card_id (Optional): string or null. ID of the gift card the notification is about.
         * gift_card_id.anyOf[1] (Value): string. ID of the gift card the notification is about.
         * Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". gift_card_id.anyOf[2] (Value): null.
         * gift_card_notification_id (Optional): string or null. Unique identifier for this gift
         * card notification, prefixed `gcn_`. gift_card_notification_id.anyOf[1] (Value): string.
         * Unique identifier for this gift card notification, prefixed `gcn_`. Example:
         * "gcn_01KEZF7C0023FN0HF9GH34RZA1". gift_card_notification_id.anyOf[2] (Value): null.
         * recipient (Optional): {@link GiftCardNotificationRecipientPreviousAttributes} or null.
         * Who the notification is sent to. recipient.anyOf[1] (Value): {@link
         * GiftCardNotificationRecipientPreviousAttributes}. recipient.anyOf[2] (Value): null.
         * resend_of_notification_id (Optional): string or null. ID of the earlier notification
         * this one sends again. resend_of_notification_id.anyOf[1] (Value): string. ID of the
         * earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1".
         * resend_of_notification_id.anyOf[2] (Value): null. sent_at (Optional): string or null.
         * RFC3339 timestamp. sent_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". sent_at.anyOf[2] (Value): null. status
         * (Optional): string or null. Where sending the notification stands. Read `delivery` for
         * the attempts and email events behind it. Value enum: "scheduled", "pending", "sent",
         * "failed", "unconfirmed", "canceled". status.anyOf[1] (Value): string. Where sending the
         * notification stands. Read `delivery` for the attempts and email events behind it. Value
         * enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled".
         * status.anyOf[2] (Value): null. status_reason (Optional): string or null. Why the
         * notification has its current status. credential_rotated means code rotation canceled an
         * unsent notification for the previous code. merchant_not_ready means Flint canceled the
         * email because the merchant's account couldn't send live email to buyers when it was due.
         * sandbox_daily_limit_reached means your sandboxes reached their shared daily limit of
         * buyer email recipients outside your team. Null when no reason applies. Value enum:
         * "credential_rotated", "merchant_not_ready", "sandbox_daily_limit_reached", null.
         * status_reason.anyOf[1] (Value): string. Why the notification has its current status.
         * credential_rotated means code rotation canceled an unsent notification for the previous
         * code. merchant_not_ready means Flint canceled the email because the merchant's account
         * couldn't send live email to buyers when it was due. sandbox_daily_limit_reached means
         * your sandboxes reached their shared daily limit of buyer email recipients outside your
         * team. Null when no reason applies. Value enum: "credential_rotated",
         * "merchant_not_ready", "sandbox_daily_limit_reached", null. status_reason.anyOf[2]
         * (Value): null. supported_actions (Optional): Array of string or null. Lifecycle actions
         * accepted for this notification's stored state, independent of the caller's credentials.
         * Empty when none are available. [] enum: "cancel". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted for this notification's stored state,
         * independent of the caller's credentials. Empty when none are available. [] enum:
         * "cancel". supported_actions.anyOf[1][] (Value): string. Value enum: "cancel".
         * supported_actions.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional):
         * integer or null. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. version.anyOf[1]
         * (Value): integer. Current version of this resource's owned state. Send it as
         * `expected_version` when changing the resource to reject a stale write. Format: int64.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Included on notification retrieval. Contains the most recent sending attempts and
             * delivery events, newest first. A failed attempt describes the send call; use
             * notification.status to determine whether acceptance remains unconfirmed. anyOf[1]
             * (Value): {@link GiftCardNotificationDeliveryPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "delivery"?: ((GiftCardNotificationDeliveryPreviousAttributes) | (null));
            /**
             * ID of the gift card the notification is about. anyOf[1] (Value): string. ID of the
             * gift card the notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
             * anyOf[2] (Value): null.
             */
            "gift_card_id"?: ((string) | (null));
            /**
             * Unique identifier for this gift card notification, prefixed `gcn_`. anyOf[1]
             * (Value): string. Unique identifier for this gift card notification, prefixed `gcn_`.
             * Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". anyOf[2] (Value): null.
             */
            "gift_card_notification_id"?: ((string) | (null));
            /**
             * Who the notification is sent to. anyOf[1] (Value): {@link
             * GiftCardNotificationRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "recipient"?: ((GiftCardNotificationRecipientPreviousAttributes) | (null));
            /**
             * ID of the earlier notification this one sends again. anyOf[1] (Value): string. ID of
             * the earlier notification this one sends again. Example:
             * "ntf_01KEZF7C00X0DP9KT950FYXHQ1". anyOf[2] (Value): null.
             */
            "resend_of_notification_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sent_at"?: ((string) | (null));
            /**
             * Where sending the notification stands. Read `delivery` for the attempts and email
             * events behind it. Value enum: "scheduled", "pending", "sent", "failed",
             * "unconfirmed", "canceled". anyOf[1] (Value): string. Where sending the notification
             * stands. Read `delivery` for the attempts and email events behind it. Value enum:
             * "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". anyOf[2]
             * (Value): null.
             */
            "status"?: (("scheduled" | "pending" | "sent" | "failed" | "unconfirmed" | "canceled" | (string & {})) | (null));
            /**
             * Why the notification has its current status. credential_rotated means code rotation
             * canceled an unsent notification for the previous code. merchant_not_ready means
             * Flint canceled the email because the merchant's account couldn't send live email to
             * buyers when it was due. sandbox_daily_limit_reached means your sandboxes reached
             * their shared daily limit of buyer email recipients outside your team. Null when no
             * reason applies. Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null. anyOf[1] (Value): string. Why the notification
             * has its current status. credential_rotated means code rotation canceled an unsent
             * notification for the previous code. merchant_not_ready means Flint canceled the
             * email because the merchant's account couldn't send live email to buyers when it was
             * due. sandbox_daily_limit_reached means your sandboxes reached their shared daily
             * limit of buyer email recipients outside your team. Null when no reason applies.
             * Value enum: "credential_rotated", "merchant_not_ready",
             * "sandbox_daily_limit_reached", null. anyOf[2] (Value): null.
             */
            "status_reason"?: (("credential_rotated" | "merchant_not_ready" | "sandbox_daily_limit_reached" | null | (string & {}))
                | (null));
            /**
             * Lifecycle actions accepted for this notification's stored state, independent of the
             * caller's credentials. Empty when none are available. [] enum: "cancel". anyOf[1]
             * (Value): Array of string. Lifecycle actions accepted for this notification's stored
             * state, independent of the caller's credentials. Empty when none are available. []
             * enum: "cancel". anyOf[1][] (Value): string. Value enum: "cancel". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "gift_card_notification.updated". */
    "event_type"?: "gift_card_notification.updated";
});
export type GiftCardNotificationsCancelParams = (InputValue<CancelGiftCardNotificationRequestInput> | {})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
