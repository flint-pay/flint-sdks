import { d8939 as c0, d8940 as c2, d8946 as c4, d8942 as c5, d8943 as c6, d8947 as c13, d8944 as c42, d8945 as c43 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8884 as c1 } from '../descriptors/data/399.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8934 as c3, d8930 as c21, d8931 as c22 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d398 as c7 } from '../descriptors/data/22.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c8, d8708 as c9 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8709 as c10 } from '../descriptors/data/388.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9389 as c11, d9386 as c39, d9387 as c40, d9388 as c41 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c12 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11104 as c14, d11105 as c15, d11109 as c16, d11110 as c17 } from '../descriptors/data/526.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11114 as c18, d11115 as c19 } from '../descriptors/data/527.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11120 as c20 } from '../descriptors/data/528.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11131 as c23, d11136 as c24, d11137 as c25 } from '../descriptors/data/529.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11140 as c26, d11141 as c27, d11142 as c28, d11143 as c29, d11144 as c30 } from '../descriptors/data/530.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11149 as c31, d11150 as c32, d11151 as c33 } from '../descriptors/data/531.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11152 as c34 } from '../descriptors/data/532.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8806 as c35 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11165 as c36, d11166 as c37, d11167 as c38 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d398 as d398 } from '../descriptors/data/22.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d398;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2420"]:c23(),["SharedCodec2425"]:c24(),["SharedCodec2426"]:c25(),["SharedCodec2445"]:c26(),["SharedCodec2446"]:c27(),["SharedCodec2447"]:c28(),["SharedCodec2448"]:c29(),["SharedCodec2449"]:c30(),["SharedCodec2456"]:c31(),["SharedCodec2457"]:c32(),["SharedCodec2458"]:c33(),["SharedCodec2459"]:c34(),["SharedCodec2645"]:c35(),["SharedCodec600"]:c36(),["SharedCodec601"]:c37(),["SharedCodec602"]:c38(),["SharedCodec662"]:c39(),["SharedCodec663"]:c40(),["SharedCodec664"]:c41(),["SharedCodec857"]:c42(),["SharedCodec858"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
