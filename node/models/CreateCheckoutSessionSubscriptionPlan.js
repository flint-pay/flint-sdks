import { d8412 as c0, d8410 as c24, d8411 as c28 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8531 as c1, d8532 as c7, d8533 as c9, d8538 as c10, d8534 as c11, d8535 as c12, d8530 as c19, d8528 as c25, d8529 as c26, d8540 as c29, d8541 as c30, d8536 as c41, d8537 as c42, d8542 as c43 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8332 as c2, d8333 as c3, d8334 as c5, d8335 as c6 } from '../descriptors/data/370.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8476 as c4 } from '../descriptors/data/380.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8526 as c8, d8521 as c18, d8522 as c20, d8518 as c21, d8519 as c22, d8520 as c23, d8523 as c31, d8524 as c32, d8525 as c33 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8341 as c13, d8344 as c15 } from '../descriptors/data/371.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d260 as c14 } from '../descriptors/data/12.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c16 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c17 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8399 as c27, d8389 as c44 } from '../descriptors/data/375.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8361 as c34, d8362 as c35, d8363 as c36, d8366 as c37, d8367 as c38 } from '../descriptors/data/373.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8375 as c39, d8376 as c40 } from '../descriptors/data/374.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d260 as d260 } from '../descriptors/data/12.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d260;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutSubscriptionTermsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionSubscriptionPlan"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["PlatformFeeMoney"]:c18(),["PlatformFeeRequest"]:c19(),["PlatformFeeRuleRequest"]:c20(),["PromotionRefInputPromotionCode"]:c21(),["PromotionRefInputPromotionID"]:c22(),["PromotionRefRequest"]:c23(),["SharedCodec2"]:c24(),["SharedCodec227"]:c25(),["SharedCodec228"]:c26(),["SharedCodec2469"]:c27(),["SharedCodec3"]:c28(),["SharedCodec316"]:c29(),["SharedCodec317"]:c30(),["SharedCodec353"]:c31(),["SharedCodec354"]:c32(),["SharedCodec355"]:c33(),["SharedCodec356"]:c34(),["SharedCodec357"]:c35(),["SharedCodec358"]:c36(),["SharedCodec361"]:c37(),["SharedCodec362"]:c38(),["SharedCodec370"]:c39(),["SharedCodec371"]:c40(),["SharedCodec799"]:c41(),["SharedCodec800"]:c42(),["SubscriptionPlanChangeLineItemRequest"]:c43(),["ThemeConfigRequest"]:c44()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionSubscriptionPlan(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
