import { d8811 as c0, d8809 as c6, d8810 as c10 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9559 as c1 } from '../descriptors/data/435.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c2 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8919 as c3, d8920 as c4, d8921 as c5 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10605 as c7, d10607 as c33 } from '../descriptors/data/497.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8928 as c8, d8929 as c9, d8940 as c21, d8941 as c22, d8942 as c35 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11928 as c11, d11929 as c12, d11930 as c15, d11931 as c16, d11932 as c17, d11933 as c18, d11934 as c19, d11935 as c20, d11936 as c23, d11925 as c31 } from '../descriptors/data/578.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10507 as c13, d10508 as c14, d10509 as c32 } from '../descriptors/data/491.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11937 as c24, d11938 as c25, d11939 as c26, d11940 as c27, d11941 as c28, d11942 as c29, d11943 as c30, d11944 as c34, d11945 as c36, d11946 as c37, d11947 as c38, d11948 as c39 } from '../descriptors/data/579.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11925 as d11925 } from '../descriptors/data/578.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11925;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec2"]:c6(),["SharedCodec202"]:c7(),["SharedCodec264"]:c8(),["SharedCodec265"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3174"]:c11(),["SharedCodec3175"]:c12(),["SharedCodec3191"]:c13(),["SharedCodec3192"]:c14(),["SharedCodec3274"]:c15(),["SharedCodec3275"]:c16(),["SharedCodec3277"]:c17(),["SharedCodec3278"]:c18(),["SharedCodec3279"]:c19(),["SharedCodec3280"]:c20(),["SharedCodec361"]:c21(),["SharedCodec362"]:c22(),["SharedCodec690"]:c23(),["SharedCodec691"]:c24(),["SharedCodec692"]:c25(),["SharedCodec693"]:c26(),["SharedCodec694"]:c27(),["SharedCodec695"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
