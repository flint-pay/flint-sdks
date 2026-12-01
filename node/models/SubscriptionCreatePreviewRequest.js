import { d8412 as c0, d8410 as c7, d8411 as c10 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9150 as c1 } from '../descriptors/data/416.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c2 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8518 as c3, d8519 as c4, d8520 as c5 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10080 as c6, d10082 as c33 } from '../descriptors/data/470.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8528 as c8, d8529 as c9, d8540 as c21, d8541 as c22, d8542 as c35 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11385 as c11, d11386 as c12, d11387 as c15, d11388 as c16, d11389 as c17, d11390 as c18, d11391 as c19, d11392 as c20, d11393 as c23, d11394 as c24, d11395 as c25, d11396 as c26, d11397 as c27, d11398 as c28, d11399 as c29, d11400 as c30, d11401 as c34, d11402 as c36, d11403 as c37, d11404 as c38 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9983 as c13, d9984 as c14, d9985 as c32 } from '../descriptors/data/464.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11382 as c31 } from '../descriptors/data/548.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11405 as c39 } from '../descriptors/data/550.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11382 as d11382 } from '../descriptors/data/548.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11382;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec164"]:c6(),["SharedCodec2"]:c7(),["SharedCodec227"]:c8(),["SharedCodec228"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3006"]:c11(),["SharedCodec3007"]:c12(),["SharedCodec3023"]:c13(),["SharedCodec3024"]:c14(),["SharedCodec3107"]:c15(),["SharedCodec3108"]:c16(),["SharedCodec3110"]:c17(),["SharedCodec3111"]:c18(),["SharedCodec3112"]:c19(),["SharedCodec3113"]:c20(),["SharedCodec316"]:c21(),["SharedCodec317"]:c22(),["SharedCodec636"]:c23(),["SharedCodec637"]:c24(),["SharedCodec638"]:c25(),["SharedCodec639"]:c26(),["SharedCodec640"]:c27(),["SharedCodec641"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
