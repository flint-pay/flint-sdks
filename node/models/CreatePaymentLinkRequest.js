import { d8915 as c0, d8916 as c2, d8922 as c4, d8918 as c5, d8919 as c6, d8923 as c13, d8920 as c42, d8921 as c43 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8861 as c1 } from '../descriptors/data/397.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8910 as c3, d8907 as c21, d8906 as c34 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d396 as c7 } from '../descriptors/data/22.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c8, d8683 as c9 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c10 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9366 as c11, d9363 as c39, d9364 as c40, d9365 as c41 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c12 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11076 as c14, d11077 as c15, d11081 as c16, d11082 as c17 } from '../descriptors/data/522.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11086 as c18, d11087 as c19, d11092 as c20 } from '../descriptors/data/523.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11103 as c22, d11108 as c23, d11109 as c24 } from '../descriptors/data/525.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11112 as c25, d11113 as c26, d11114 as c27, d11115 as c28, d11116 as c29 } from '../descriptors/data/526.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11121 as c30, d11122 as c31, d11123 as c32, d11124 as c33 } from '../descriptors/data/527.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8783 as c35 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11137 as c36, d11138 as c37, d11139 as c38 } from '../descriptors/data/528.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d396 as d396 } from '../descriptors/data/22.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d396;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeRuleRequest"]:c21(),["SharedCodec2418"]:c22(),["SharedCodec2423"]:c23(),["SharedCodec2424"]:c24(),["SharedCodec2443"]:c25(),["SharedCodec2444"]:c26(),["SharedCodec2445"]:c27(),["SharedCodec2446"]:c28(),["SharedCodec2447"]:c29(),["SharedCodec2454"]:c30(),["SharedCodec2455"]:c31(),["SharedCodec2456"]:c32(),["SharedCodec2457"]:c33(),["SharedCodec247"]:c34(),["SharedCodec2643"]:c35(),["SharedCodec600"]:c36(),["SharedCodec601"]:c37(),["SharedCodec602"]:c38(),["SharedCodec662"]:c39(),["SharedCodec663"]:c40(),["SharedCodec664"]:c41(),["SharedCodec857"]:c42(),["SharedCodec858"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
