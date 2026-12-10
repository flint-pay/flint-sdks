import { d8747 as c0, d8745 as c8, d8746 as c11 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d453 as c1 } from '../descriptors/data/28.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9495 as c2 } from '../descriptors/data/432.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8854 as c4, d8855 as c5, d8856 as c6 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10535 as c7, d10537 as c34 } from '../descriptors/data/493.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8864 as c9, d8865 as c10, d8876 as c22, d8877 as c23, d8878 as c36 } from '../descriptors/data/398.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11839 as c12, d11840 as c13, d11841 as c16, d11842 as c17, d11843 as c18, d11844 as c19, d11845 as c20, d11846 as c21, d11847 as c24, d11848 as c25, d11849 as c26, d11850 as c27, d11851 as c28, d11852 as c29, d11853 as c30, d11854 as c31, d11855 as c35, d11856 as c37, d11857 as c38 } from '../descriptors/data/573.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10438 as c14, d10439 as c15, d10440 as c33 } from '../descriptors/data/487.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11836 as c32 } from '../descriptors/data/572.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11858 as c39, d11859 as c40 } from '../descriptors/data/574.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d453 as d453 } from '../descriptors/data/28.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d453;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec182"]:c7(),["SharedCodec2"]:c8(),["SharedCodec245"]:c9(),["SharedCodec246"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3120"]:c12(),["SharedCodec3121"]:c13(),["SharedCodec3137"]:c14(),["SharedCodec3138"]:c15(),["SharedCodec3221"]:c16(),["SharedCodec3222"]:c17(),["SharedCodec3224"]:c18(),["SharedCodec3225"]:c19(),["SharedCodec3226"]:c20(),["SharedCodec3227"]:c21(),["SharedCodec340"]:c22(),["SharedCodec341"]:c23(),["SharedCodec660"]:c24(),["SharedCodec661"]:c25(),["SharedCodec662"]:c26(),["SharedCodec663"]:c27(),["SharedCodec664"]:c28(),["SharedCodec665"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
