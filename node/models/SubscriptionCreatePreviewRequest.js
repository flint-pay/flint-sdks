import { d8819 as c0, d8817 as c6, d8818 as c10 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9567 as c1 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c2 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8927 as c3, d8928 as c4, d8929 as c5 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10612 as c7, d10614 as c33 } from '../descriptors/data/498.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8936 as c8, d8937 as c9, d8948 as c21, d8949 as c22, d8950 as c35 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11936 as c11, d11937 as c12, d11938 as c15, d11939 as c16, d11940 as c17, d11941 as c18, d11942 as c19, d11943 as c20, d11944 as c23, d11933 as c31 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10514 as c13, d10515 as c14, d10516 as c32 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11945 as c24, d11946 as c25, d11947 as c26, d11948 as c27, d11949 as c28, d11950 as c29, d11951 as c30, d11952 as c34, d11953 as c36, d11954 as c37, d11955 as c38, d11956 as c39 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11933 as d11933 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11933;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec2"]:c6(),["SharedCodec202"]:c7(),["SharedCodec264"]:c8(),["SharedCodec265"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3172"]:c11(),["SharedCodec3173"]:c12(),["SharedCodec3189"]:c13(),["SharedCodec3190"]:c14(),["SharedCodec3272"]:c15(),["SharedCodec3273"]:c16(),["SharedCodec3275"]:c17(),["SharedCodec3276"]:c18(),["SharedCodec3277"]:c19(),["SharedCodec3278"]:c20(),["SharedCodec361"]:c21(),["SharedCodec362"]:c22(),["SharedCodec690"]:c23(),["SharedCodec691"]:c24(),["SharedCodec692"]:c25(),["SharedCodec693"]:c26(),["SharedCodec694"]:c27(),["SharedCodec695"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
