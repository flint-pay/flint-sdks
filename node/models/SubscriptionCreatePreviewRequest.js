import { d8421 as c0, d8419 as c7, d8420 as c10 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9159 as c1 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c2 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8527 as c3, d8528 as c4, d8529 as c5 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10089 as c6, d10091 as c33 } from '../descriptors/data/470.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8537 as c8, d8538 as c9, d8549 as c21, d8550 as c22, d8551 as c35 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11396 as c11, d11397 as c12, d11398 as c15, d11399 as c16, d11400 as c17, d11401 as c18, d11402 as c19, d11403 as c20, d11404 as c23, d11405 as c24, d11406 as c25, d11407 as c26, d11408 as c27, d11409 as c28, d11410 as c29, d11411 as c30, d11412 as c34, d11413 as c36, d11414 as c37, d11415 as c38 } from '../descriptors/data/549.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9992 as c13, d9993 as c14, d9994 as c32 } from '../descriptors/data/464.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11393 as c31 } from '../descriptors/data/548.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11416 as c39 } from '../descriptors/data/550.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11393 as d11393 } from '../descriptors/data/548.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11393;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec164"]:c6(),["SharedCodec2"]:c7(),["SharedCodec227"]:c8(),["SharedCodec228"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3006"]:c11(),["SharedCodec3007"]:c12(),["SharedCodec3023"]:c13(),["SharedCodec3024"]:c14(),["SharedCodec3107"]:c15(),["SharedCodec3108"]:c16(),["SharedCodec3110"]:c17(),["SharedCodec3111"]:c18(),["SharedCodec3112"]:c19(),["SharedCodec3113"]:c20(),["SharedCodec316"]:c21(),["SharedCodec317"]:c22(),["SharedCodec636"]:c23(),["SharedCodec637"]:c24(),["SharedCodec638"]:c25(),["SharedCodec639"]:c26(),["SharedCodec640"]:c27(),["SharedCodec641"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
