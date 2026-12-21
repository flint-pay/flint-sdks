import { d8813 as c0, d8811 as c7, d8812 as c11 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d463 as c1 } from '../descriptors/data/28.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9561 as c2 } from '../descriptors/data/435.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c3 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8921 as c4, d8922 as c5, d8923 as c6 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10606 as c8, d10608 as c34 } from '../descriptors/data/497.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8930 as c9, d8931 as c10, d8942 as c22, d8943 as c23, d8944 as c36 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11930 as c12, d11931 as c13, d11932 as c16, d11933 as c17, d11934 as c18, d11935 as c19, d11936 as c20, d11937 as c21, d11938 as c24, d11927 as c32 } from '../descriptors/data/578.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10508 as c14, d10509 as c15, d10510 as c33 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11939 as c25, d11940 as c26, d11941 as c27, d11942 as c28, d11943 as c29, d11944 as c30, d11945 as c31, d11946 as c35, d11947 as c37, d11948 as c38, d11949 as c39, d11950 as c40 } from '../descriptors/data/579.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d463 as d463 } from '../descriptors/data/28.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d463;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec2"]:c7(),["SharedCodec202"]:c8(),["SharedCodec264"]:c9(),["SharedCodec265"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3172"]:c12(),["SharedCodec3173"]:c13(),["SharedCodec3189"]:c14(),["SharedCodec3190"]:c15(),["SharedCodec3272"]:c16(),["SharedCodec3273"]:c17(),["SharedCodec3275"]:c18(),["SharedCodec3276"]:c19(),["SharedCodec3277"]:c20(),["SharedCodec3278"]:c21(),["SharedCodec361"]:c22(),["SharedCodec362"]:c23(),["SharedCodec690"]:c24(),["SharedCodec691"]:c25(),["SharedCodec692"]:c26(),["SharedCodec693"]:c27(),["SharedCodec694"]:c28(),["SharedCodec695"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
