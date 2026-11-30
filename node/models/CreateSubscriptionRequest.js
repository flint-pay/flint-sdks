import { d8412 as c0, d8410 as c10, d8411 as c14 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d441 as c1 } from '../descriptors/data/27.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9150 as c2 } from '../descriptors/data/416.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c3 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c4 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8522 as c5, d8518 as c6, d8519 as c7, d8520 as c8 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10080 as c9, d10082 as c36 } from '../descriptors/data/470.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8528 as c11, d8529 as c12, d8540 as c25, d8541 as c26, d8542 as c38 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8399 as c13 } from '../descriptors/data/375.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11385 as c15, d11386 as c16, d11387 as c19, d11388 as c20, d11389 as c21, d11390 as c22, d11391 as c23, d11392 as c24, d11393 as c27, d11394 as c28, d11395 as c29, d11396 as c30, d11397 as c31, d11398 as c32, d11399 as c33, d11400 as c34, d11401 as c37, d11402 as c39, d11403 as c40, d11404 as c41 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9983 as c17, d9984 as c18, d9985 as c35 } from '../descriptors/data/464.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11405 as c42 } from '../descriptors/data/550.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d441 as d441 } from '../descriptors/data/27.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d441;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec164"]:c9(),["SharedCodec2"]:c10(),["SharedCodec227"]:c11(),["SharedCodec228"]:c12(),["SharedCodec2469"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3006"]:c15(),["SharedCodec3007"]:c16(),["SharedCodec3023"]:c17(),["SharedCodec3024"]:c18(),["SharedCodec3107"]:c19(),["SharedCodec3108"]:c20(),["SharedCodec3110"]:c21(),["SharedCodec3111"]:c22(),["SharedCodec3112"]:c23(),["SharedCodec3113"]:c24(),["SharedCodec316"]:c25(),["SharedCodec317"]:c26(),["SharedCodec636"]:c27(),["SharedCodec637"]:c28(),["SharedCodec638"]:c29(),["SharedCodec639"]:c30(),["SharedCodec640"]:c31(),["SharedCodec641"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
