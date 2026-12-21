import { d11100 as c0, d11103 as c11, d11106 as c12, d11108 as c13, d11111 as c14 } from '../descriptors/data/526.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11173 as c1, d11165 as c44 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8940 as c2, d8946 as c3, d8942 as c4, d8943 as c5, d8947 as c10, d8944 as c50, d8945 as c51 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c6, d8708 as c7, d8698 as c34, d8699 as c35, d8697 as c36 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9389 as c8, d9386 as c47, d9387 as c48, d9388 as c49 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c9 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11113 as c15, d11116 as c16, d11117 as c17 } from '../descriptors/data/527.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11121 as c18 } from '../descriptors/data/528.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c19 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9145 as c20 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11131 as c21, d11136 as c22, d11137 as c23 } from '../descriptors/data/529.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11140 as c24, d11141 as c25, d11142 as c26, d11143 as c27, d11144 as c28, d11145 as c29, d11146 as c30 } from '../descriptors/data/530.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11147 as c31, d11148 as c32 } from '../descriptors/data/531.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8806 as c33 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9074 as c37 } from '../descriptors/data/409.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10164 as c38, d10165 as c39, d10166 as c40 } from '../descriptors/data/469.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11154 as c41, d11155 as c42 } from '../descriptors/data/532.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11188 as c43 } from '../descriptors/data/534.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10644 as c45, d10645 as c46 } from '../descriptors/data/500.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8398 as c52 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8398 as d8398 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8398;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsPatchRequest"]:c0(),["CheckoutMarketingOptInPatchRequest"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutTaxCalculationRequest"]:c3(),["CheckoutTaxConfigRequest"]:c4(),["CheckoutTipConfigRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["InventoryRoutingSourceRequest"]:c8(),["MoneyValue"]:c9(),["OrderLineItemTaxRequest"]:c10(),["PaymentLinkCustomFieldPatchRequest"]:c11(),["PaymentLinkCustomTextPatchRequest"]:c12(),["PaymentLinkEventConfigPatchRequest"]:c13(),["PaymentLinkLegalPatchRequest"]:c14(),["PaymentLinkLineItemPatchRequest"]:c15(),["PaymentLinkPaymentPatchRequest"]:c16(),["PaymentLinkRedirectsPatchRequest"]:c17(),["PaymentLinkThemePatchRequest"]:c18(),["PlatformFeeMoney"]:c19(),["SharedCodec178"]:c20(),["SharedCodec2420"]:c21(),["SharedCodec2425"]:c22(),["SharedCodec2426"]:c23(),["SharedCodec2445"]:c24(),["SharedCodec2446"]:c25(),["SharedCodec2447"]:c26(),["SharedCodec2448"]:c27(),["SharedCodec2449"]:c28(),["SharedCodec2450"]:c29(),["SharedCodec2451"]:c30(),["SharedCodec2452"]:c31(),["SharedCodec2453"]:c32(),["SharedCodec2645"]:c33(),["SharedCodec3357"]:c34(),["SharedCodec3358"]:c35(),["SharedCodec3359"]:c36(),["SharedCodec3363"]:c37(),["SharedCodec3397"]:c38(),["SharedCodec3398"]:c39(),["SharedCodec3400"]:c40(),["SharedCodec3449"]:c41(),["SharedCodec3450"]:c42(),["SharedCodec3451"]:c43(),["SharedCodec600"]:c44(),["SharedCodec658"]:c45(),["SharedCodec659"]:c46(),["SharedCodec662"]:c47(),["SharedCodec663"]:c48(),["SharedCodec664"]:c49(),["SharedCodec857"]:c50(),["SharedCodec858"]:c51(),["UpdatePaymentLinkRequest"]:c52()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
