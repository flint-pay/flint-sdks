import { d8813 as c0, d8811 as c6, d8812 as c10 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9561 as c1 } from '../descriptors/data/435.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c2 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8921 as c3, d8922 as c4, d8923 as c5 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10606 as c7, d10608 as c33 } from '../descriptors/data/497.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8930 as c8, d8931 as c9, d8942 as c21, d8943 as c22, d8944 as c35 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11930 as c11, d11931 as c12, d11932 as c15, d11933 as c16, d11934 as c17, d11935 as c18, d11936 as c19, d11937 as c20, d11938 as c23, d11927 as c31 } from '../descriptors/data/578.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10508 as c13, d10509 as c14, d10510 as c32 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11939 as c24, d11940 as c25, d11941 as c26, d11942 as c27, d11943 as c28, d11944 as c29, d11945 as c30, d11946 as c34, d11947 as c36, d11948 as c37, d11949 as c38, d11950 as c39 } from '../descriptors/data/579.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11927 as d11927 } from '../descriptors/data/578.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11927;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec2"]:c6(),["SharedCodec202"]:c7(),["SharedCodec264"]:c8(),["SharedCodec265"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3172"]:c11(),["SharedCodec3173"]:c12(),["SharedCodec3189"]:c13(),["SharedCodec3190"]:c14(),["SharedCodec3272"]:c15(),["SharedCodec3273"]:c16(),["SharedCodec3275"]:c17(),["SharedCodec3276"]:c18(),["SharedCodec3277"]:c19(),["SharedCodec3278"]:c20(),["SharedCodec361"]:c21(),["SharedCodec362"]:c22(),["SharedCodec690"]:c23(),["SharedCodec691"]:c24(),["SharedCodec692"]:c25(),["SharedCodec693"]:c26(),["SharedCodec694"]:c27(),["SharedCodec695"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
