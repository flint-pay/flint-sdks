import { d8819 as c0, d8817 as c7, d8818 as c11 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d463 as c1 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9567 as c2 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8927 as c4, d8928 as c5, d8929 as c6 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10612 as c8, d10614 as c34 } from '../descriptors/data/498.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8936 as c9, d8937 as c10, d8948 as c22, d8949 as c23, d8950 as c36 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11936 as c12, d11937 as c13, d11938 as c16, d11939 as c17, d11940 as c18, d11941 as c19, d11942 as c20, d11943 as c21, d11944 as c24, d11933 as c32 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10514 as c14, d10515 as c15, d10516 as c33 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11945 as c25, d11946 as c26, d11947 as c27, d11948 as c28, d11949 as c29, d11950 as c30, d11951 as c31, d11952 as c35, d11953 as c37, d11954 as c38, d11955 as c39, d11956 as c40 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d463 as d463 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d463;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec2"]:c7(),["SharedCodec202"]:c8(),["SharedCodec264"]:c9(),["SharedCodec265"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3172"]:c12(),["SharedCodec3173"]:c13(),["SharedCodec3189"]:c14(),["SharedCodec3190"]:c15(),["SharedCodec3272"]:c16(),["SharedCodec3273"]:c17(),["SharedCodec3275"]:c18(),["SharedCodec3276"]:c19(),["SharedCodec3277"]:c20(),["SharedCodec3278"]:c21(),["SharedCodec361"]:c22(),["SharedCodec362"]:c23(),["SharedCodec690"]:c24(),["SharedCodec691"]:c25(),["SharedCodec692"]:c26(),["SharedCodec693"]:c27(),["SharedCodec694"]:c28(),["SharedCodec695"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
