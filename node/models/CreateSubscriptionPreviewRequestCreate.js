import { d8421 as c0, d8419 as c8, d8420 as c11 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d434 as c1 } from '../descriptors/data/26.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9159 as c2 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8527 as c4, d8528 as c5, d8529 as c6 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10089 as c7, d10091 as c34 } from '../descriptors/data/470.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8537 as c9, d8538 as c10, d8549 as c22, d8550 as c23, d8551 as c36 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11396 as c12, d11397 as c13, d11398 as c16, d11399 as c17, d11400 as c18, d11401 as c19, d11402 as c20, d11403 as c21, d11404 as c24, d11405 as c25, d11406 as c26, d11407 as c27, d11408 as c28, d11409 as c29, d11410 as c30, d11411 as c31, d11412 as c35, d11413 as c37, d11414 as c38, d11415 as c39 } from '../descriptors/data/549.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9992 as c14, d9993 as c15, d9994 as c33 } from '../descriptors/data/464.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11393 as c32 } from '../descriptors/data/548.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11416 as c40 } from '../descriptors/data/550.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d434 as d434 } from '../descriptors/data/26.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec164"]:c7(),["SharedCodec2"]:c8(),["SharedCodec227"]:c9(),["SharedCodec228"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3006"]:c12(),["SharedCodec3007"]:c13(),["SharedCodec3023"]:c14(),["SharedCodec3024"]:c15(),["SharedCodec3107"]:c16(),["SharedCodec3108"]:c17(),["SharedCodec3110"]:c18(),["SharedCodec3111"]:c19(),["SharedCodec3112"]:c20(),["SharedCodec3113"]:c21(),["SharedCodec316"]:c22(),["SharedCodec317"]:c23(),["SharedCodec636"]:c24(),["SharedCodec637"]:c25(),["SharedCodec638"]:c26(),["SharedCodec639"]:c27(),["SharedCodec640"]:c28(),["SharedCodec641"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
