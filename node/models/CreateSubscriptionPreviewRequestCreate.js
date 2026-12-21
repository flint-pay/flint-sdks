import { d8811 as c0, d8809 as c7, d8810 as c11 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d463 as c1 } from '../descriptors/data/28.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9559 as c2 } from '../descriptors/data/435.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8919 as c4, d8920 as c5, d8921 as c6 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10605 as c8, d10607 as c34 } from '../descriptors/data/497.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8928 as c9, d8929 as c10, d8940 as c22, d8941 as c23, d8942 as c36 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11928 as c12, d11929 as c13, d11930 as c16, d11931 as c17, d11932 as c18, d11933 as c19, d11934 as c20, d11935 as c21, d11936 as c24, d11925 as c32 } from '../descriptors/data/578.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10507 as c14, d10508 as c15, d10509 as c33 } from '../descriptors/data/491.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11937 as c25, d11938 as c26, d11939 as c27, d11940 as c28, d11941 as c29, d11942 as c30, d11943 as c31, d11944 as c35, d11945 as c37, d11946 as c38, d11947 as c39, d11948 as c40 } from '../descriptors/data/579.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d463 as d463 } from '../descriptors/data/28.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d463;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec2"]:c7(),["SharedCodec202"]:c8(),["SharedCodec264"]:c9(),["SharedCodec265"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3174"]:c12(),["SharedCodec3175"]:c13(),["SharedCodec3191"]:c14(),["SharedCodec3192"]:c15(),["SharedCodec3274"]:c16(),["SharedCodec3275"]:c17(),["SharedCodec3277"]:c18(),["SharedCodec3278"]:c19(),["SharedCodec3279"]:c20(),["SharedCodec3280"]:c21(),["SharedCodec361"]:c22(),["SharedCodec362"]:c23(),["SharedCodec690"]:c24(),["SharedCodec691"]:c25(),["SharedCodec692"]:c26(),["SharedCodec693"]:c27(),["SharedCodec694"]:c28(),["SharedCodec695"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
