import { d8412 as c0, d8410 as c8, d8411 as c11 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d434 as c1 } from '../descriptors/data/26.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9150 as c2 } from '../descriptors/data/416.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c3 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8518 as c4, d8519 as c5, d8520 as c6 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10080 as c7, d10082 as c34 } from '../descriptors/data/470.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8528 as c9, d8529 as c10, d8540 as c22, d8541 as c23, d8542 as c36 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11385 as c12, d11386 as c13, d11387 as c16, d11388 as c17, d11389 as c18, d11390 as c19, d11391 as c20, d11392 as c21, d11393 as c24, d11394 as c25, d11395 as c26, d11396 as c27, d11397 as c28, d11398 as c29, d11399 as c30, d11400 as c31, d11401 as c35, d11402 as c37, d11403 as c38, d11404 as c39 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9983 as c14, d9984 as c15, d9985 as c33 } from '../descriptors/data/464.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11382 as c32 } from '../descriptors/data/548.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11405 as c40 } from '../descriptors/data/550.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d434 as d434 } from '../descriptors/data/26.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec164"]:c7(),["SharedCodec2"]:c8(),["SharedCodec227"]:c9(),["SharedCodec228"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3006"]:c12(),["SharedCodec3007"]:c13(),["SharedCodec3023"]:c14(),["SharedCodec3024"]:c15(),["SharedCodec3107"]:c16(),["SharedCodec3108"]:c17(),["SharedCodec3110"]:c18(),["SharedCodec3111"]:c19(),["SharedCodec3112"]:c20(),["SharedCodec3113"]:c21(),["SharedCodec316"]:c22(),["SharedCodec317"]:c23(),["SharedCodec636"]:c24(),["SharedCodec637"]:c25(),["SharedCodec638"]:c26(),["SharedCodec639"]:c27(),["SharedCodec640"]:c28(),["SharedCodec641"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
