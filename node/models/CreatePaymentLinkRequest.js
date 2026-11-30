import { d8531 as c0, d8532 as c2, d8538 as c4, d8534 as c5, d8535 as c6, d8539 as c13, d8536 as c42, d8537 as c43 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8476 as c1 } from '../descriptors/data/380.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8526 as c3, d8521 as c21, d8522 as c22 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d369 as c7 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8312 as c8, d8313 as c9, d8314 as c10 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8975 as c11, d8972 as c39, d8973 as c40, d8974 as c41 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c12 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10551 as c14, d10552 as c15, d10556 as c16, d10557 as c17 } from '../descriptors/data/496.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10561 as c18, d10562 as c19, d10567 as c20 } from '../descriptors/data/497.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10577 as c23 } from '../descriptors/data/498.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10582 as c24, d10583 as c25, d10586 as c26, d10587 as c27, d10588 as c28, d10589 as c29, d10590 as c30 } from '../descriptors/data/499.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10595 as c31 } from '../descriptors/data/500.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10596 as c32, d10597 as c33, d10598 as c34 } from '../descriptors/data/501.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8399 as c35 } from '../descriptors/data/375.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10611 as c36, d10612 as c37, d10613 as c38 } from '../descriptors/data/502.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d369 as d369 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d369;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2244"]:c23(),["SharedCodec2249"]:c24(),["SharedCodec2250"]:c25(),["SharedCodec2269"]:c26(),["SharedCodec2270"]:c27(),["SharedCodec2271"]:c28(),["SharedCodec2272"]:c29(),["SharedCodec2273"]:c30(),["SharedCodec2280"]:c31(),["SharedCodec2281"]:c32(),["SharedCodec2282"]:c33(),["SharedCodec2283"]:c34(),["SharedCodec2469"]:c35(),["SharedCodec549"]:c36(),["SharedCodec550"]:c37(),["SharedCodec551"]:c38(),["SharedCodec608"]:c39(),["SharedCodec609"]:c40(),["SharedCodec610"]:c41(),["SharedCodec799"]:c42(),["SharedCodec800"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
