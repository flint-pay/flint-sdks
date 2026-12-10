import { d8747 as c0, d8745 as c7, d8746 as c10 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9495 as c1 } from '../descriptors/data/432.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c2 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8854 as c3, d8855 as c4, d8856 as c5 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10535 as c6, d10537 as c33 } from '../descriptors/data/493.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8864 as c8, d8865 as c9, d8876 as c21, d8877 as c22, d8878 as c35 } from '../descriptors/data/398.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11839 as c11, d11840 as c12, d11841 as c15, d11842 as c16, d11843 as c17, d11844 as c18, d11845 as c19, d11846 as c20, d11847 as c23, d11848 as c24, d11849 as c25, d11850 as c26, d11851 as c27, d11852 as c28, d11853 as c29, d11854 as c30, d11855 as c34, d11856 as c36, d11857 as c37 } from '../descriptors/data/573.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10438 as c13, d10439 as c14, d10440 as c32 } from '../descriptors/data/487.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11836 as c31 } from '../descriptors/data/572.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11858 as c38, d11859 as c39 } from '../descriptors/data/574.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11836 as d11836 } from '../descriptors/data/572.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11836;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec182"]:c6(),["SharedCodec2"]:c7(),["SharedCodec245"]:c8(),["SharedCodec246"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3120"]:c11(),["SharedCodec3121"]:c12(),["SharedCodec3137"]:c13(),["SharedCodec3138"]:c14(),["SharedCodec3221"]:c15(),["SharedCodec3222"]:c16(),["SharedCodec3224"]:c17(),["SharedCodec3225"]:c18(),["SharedCodec3226"]:c19(),["SharedCodec3227"]:c20(),["SharedCodec340"]:c21(),["SharedCodec341"]:c22(),["SharedCodec660"]:c23(),["SharedCodec661"]:c24(),["SharedCodec662"]:c25(),["SharedCodec663"]:c26(),["SharedCodec664"]:c27(),["SharedCodec665"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
