import { d8421 as c0, d8419 as c10, d8420 as c14 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d441 as c1 } from '../descriptors/data/27.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9159 as c2 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c4 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8531 as c5, d8527 as c6, d8528 as c7, d8529 as c8 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10089 as c9, d10091 as c36 } from '../descriptors/data/470.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8537 as c11, d8538 as c12, d8549 as c25, d8550 as c26, d8551 as c38 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8408 as c13 } from '../descriptors/data/375.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11396 as c15, d11397 as c16, d11398 as c19, d11399 as c20, d11400 as c21, d11401 as c22, d11402 as c23, d11403 as c24, d11404 as c27, d11405 as c28, d11406 as c29, d11407 as c30, d11408 as c31, d11409 as c32, d11410 as c33, d11411 as c34, d11412 as c37, d11413 as c39, d11414 as c40, d11415 as c41 } from '../descriptors/data/549.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9992 as c17, d9993 as c18, d9994 as c35 } from '../descriptors/data/464.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11416 as c42 } from '../descriptors/data/550.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d441 as d441 } from '../descriptors/data/27.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d441;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec164"]:c9(),["SharedCodec2"]:c10(),["SharedCodec227"]:c11(),["SharedCodec228"]:c12(),["SharedCodec2469"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3006"]:c15(),["SharedCodec3007"]:c16(),["SharedCodec3023"]:c17(),["SharedCodec3024"]:c18(),["SharedCodec3107"]:c19(),["SharedCodec3108"]:c20(),["SharedCodec3110"]:c21(),["SharedCodec3111"]:c22(),["SharedCodec3112"]:c23(),["SharedCodec3113"]:c24(),["SharedCodec316"]:c25(),["SharedCodec317"]:c26(),["SharedCodec636"]:c27(),["SharedCodec637"]:c28(),["SharedCodec638"]:c29(),["SharedCodec639"]:c30(),["SharedCodec640"]:c31(),["SharedCodec641"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
