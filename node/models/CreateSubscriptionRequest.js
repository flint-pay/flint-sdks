import { d8747 as c0, d8745 as c10, d8746 as c14 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d460 as c1 } from '../descriptors/data/28.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9495 as c2 } from '../descriptors/data/432.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8858 as c5, d8854 as c6, d8855 as c7, d8856 as c8 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10535 as c9, d10537 as c36 } from '../descriptors/data/493.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8864 as c11, d8865 as c12, d8876 as c25, d8877 as c26, d8878 as c38 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8734 as c13 } from '../descriptors/data/390.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11839 as c15, d11840 as c16, d11841 as c19, d11842 as c20, d11843 as c21, d11844 as c22, d11845 as c23, d11846 as c24, d11847 as c27, d11848 as c28, d11849 as c29, d11850 as c30, d11851 as c31, d11852 as c32, d11853 as c33, d11854 as c34, d11855 as c37, d11856 as c39, d11857 as c40 } from '../descriptors/data/573.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10438 as c17, d10439 as c18, d10440 as c35 } from '../descriptors/data/487.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11858 as c41, d11859 as c42 } from '../descriptors/data/574.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d460 as d460 } from '../descriptors/data/28.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d460;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec182"]:c9(),["SharedCodec2"]:c10(),["SharedCodec245"]:c11(),["SharedCodec246"]:c12(),["SharedCodec2599"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3120"]:c15(),["SharedCodec3121"]:c16(),["SharedCodec3137"]:c17(),["SharedCodec3138"]:c18(),["SharedCodec3221"]:c19(),["SharedCodec3222"]:c20(),["SharedCodec3224"]:c21(),["SharedCodec3225"]:c22(),["SharedCodec3226"]:c23(),["SharedCodec3227"]:c24(),["SharedCodec340"]:c25(),["SharedCodec341"]:c26(),["SharedCodec660"]:c27(),["SharedCodec661"]:c28(),["SharedCodec662"]:c29(),["SharedCodec663"]:c30(),["SharedCodec664"]:c31(),["SharedCodec665"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
