import { d8933 as c0, d8934 as c2, d8940 as c4, d8936 as c5, d8937 as c6, d8941 as c13, d8938 as c42, d8939 as c43 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8878 as c1 } from '../descriptors/data/398.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8928 as c3, d8924 as c21, d8925 as c22 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d398 as c7 } from '../descriptors/data/22.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8701 as c8, d8702 as c9 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8703 as c10 } from '../descriptors/data/387.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9383 as c11, d9380 as c39, d9381 as c40, d9382 as c41 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c12 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11098 as c14, d11099 as c15, d11103 as c16, d11104 as c17 } from '../descriptors/data/525.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11108 as c18, d11109 as c19 } from '../descriptors/data/526.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11114 as c20 } from '../descriptors/data/527.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11125 as c23, d11130 as c24, d11131 as c25 } from '../descriptors/data/528.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11134 as c26, d11135 as c27, d11136 as c28, d11137 as c29, d11138 as c30 } from '../descriptors/data/529.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11143 as c31, d11144 as c32, d11145 as c33 } from '../descriptors/data/530.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11146 as c34 } from '../descriptors/data/531.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8800 as c35 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11159 as c36, d11160 as c37, d11161 as c38 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d398 as d398 } from '../descriptors/data/22.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d398;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2419"]:c23(),["SharedCodec2424"]:c24(),["SharedCodec2425"]:c25(),["SharedCodec2444"]:c26(),["SharedCodec2445"]:c27(),["SharedCodec2446"]:c28(),["SharedCodec2447"]:c29(),["SharedCodec2448"]:c30(),["SharedCodec2455"]:c31(),["SharedCodec2456"]:c32(),["SharedCodec2457"]:c33(),["SharedCodec2458"]:c34(),["SharedCodec2644"]:c35(),["SharedCodec600"]:c36(),["SharedCodec601"]:c37(),["SharedCodec602"]:c38(),["SharedCodec662"]:c39(),["SharedCodec663"]:c40(),["SharedCodec664"]:c41(),["SharedCodec857"]:c42(),["SharedCodec858"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
