import { d8819 as c0, d8817 as c9, d8806 as c12, d8818 as c14 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d470 as c1 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9567 as c2 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c4 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8931 as c5, d8927 as c6, d8928 as c7, d8929 as c8 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10612 as c10, d10614 as c36 } from '../descriptors/data/498.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8936 as c11, d8937 as c13, d8948 as c25, d8949 as c26, d8950 as c38 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11936 as c15, d11937 as c16, d11938 as c19, d11939 as c20, d11940 as c21, d11941 as c22, d11942 as c23, d11943 as c24, d11944 as c27 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10514 as c17, d10515 as c18, d10516 as c35 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11945 as c28, d11946 as c29, d11947 as c30, d11948 as c31, d11949 as c32, d11950 as c33, d11951 as c34, d11952 as c37, d11953 as c39, d11954 as c40, d11955 as c41, d11956 as c42 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d470 as d470 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d470;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec2"]:c9(),["SharedCodec202"]:c10(),["SharedCodec264"]:c11(),["SharedCodec2645"]:c12(),["SharedCodec265"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3172"]:c15(),["SharedCodec3173"]:c16(),["SharedCodec3189"]:c17(),["SharedCodec3190"]:c18(),["SharedCodec3272"]:c19(),["SharedCodec3273"]:c20(),["SharedCodec3275"]:c21(),["SharedCodec3276"]:c22(),["SharedCodec3277"]:c23(),["SharedCodec3278"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SharedCodec693"]:c30(),["SharedCodec694"]:c31(),["SharedCodec695"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
