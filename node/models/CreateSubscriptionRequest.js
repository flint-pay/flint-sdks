import { d8813 as c0, d8811 as c9, d8800 as c12, d8812 as c14 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d470 as c1 } from '../descriptors/data/28.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9561 as c2 } from '../descriptors/data/435.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c3 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c4 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8925 as c5, d8921 as c6, d8922 as c7, d8923 as c8 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10606 as c10, d10608 as c36 } from '../descriptors/data/497.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8930 as c11, d8931 as c13, d8942 as c25, d8943 as c26, d8944 as c38 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11930 as c15, d11931 as c16, d11932 as c19, d11933 as c20, d11934 as c21, d11935 as c22, d11936 as c23, d11937 as c24, d11938 as c27 } from '../descriptors/data/578.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10508 as c17, d10509 as c18, d10510 as c35 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11939 as c28, d11940 as c29, d11941 as c30, d11942 as c31, d11943 as c32, d11944 as c33, d11945 as c34, d11946 as c37, d11947 as c39, d11948 as c40, d11949 as c41, d11950 as c42 } from '../descriptors/data/579.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d470 as d470 } from '../descriptors/data/28.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d470;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec2"]:c9(),["SharedCodec202"]:c10(),["SharedCodec264"]:c11(),["SharedCodec2644"]:c12(),["SharedCodec265"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3172"]:c15(),["SharedCodec3173"]:c16(),["SharedCodec3189"]:c17(),["SharedCodec3190"]:c18(),["SharedCodec3272"]:c19(),["SharedCodec3273"]:c20(),["SharedCodec3275"]:c21(),["SharedCodec3276"]:c22(),["SharedCodec3277"]:c23(),["SharedCodec3278"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SharedCodec693"]:c30(),["SharedCodec694"]:c31(),["SharedCodec695"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
