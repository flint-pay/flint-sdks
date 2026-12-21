import { d8811 as c0, d8809 as c9, d8798 as c12, d8810 as c14 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d470 as c1 } from '../descriptors/data/28.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9559 as c2 } from '../descriptors/data/435.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8923 as c5, d8919 as c6, d8920 as c7, d8921 as c8 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10606 as c10, d10608 as c36 } from '../descriptors/data/497.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8928 as c11, d8929 as c13, d8940 as c25, d8941 as c26, d8942 as c38 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11930 as c15, d11931 as c16, d11932 as c19, d11933 as c20, d11934 as c21, d11935 as c22, d11936 as c23, d11937 as c24, d11938 as c27 } from '../descriptors/data/578.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10508 as c17, d10509 as c18, d10510 as c35 } from '../descriptors/data/491.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11939 as c28, d11940 as c29, d11941 as c30, d11942 as c31, d11943 as c32, d11944 as c33, d11945 as c34, d11946 as c37, d11947 as c39, d11948 as c40, d11949 as c41, d11950 as c42 } from '../descriptors/data/579.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d470 as d470 } from '../descriptors/data/28.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d470;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec2"]:c9(),["SharedCodec202"]:c10(),["SharedCodec264"]:c11(),["SharedCodec2648"]:c12(),["SharedCodec265"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3176"]:c15(),["SharedCodec3177"]:c16(),["SharedCodec3193"]:c17(),["SharedCodec3194"]:c18(),["SharedCodec3276"]:c19(),["SharedCodec3277"]:c20(),["SharedCodec3279"]:c21(),["SharedCodec3280"]:c22(),["SharedCodec3281"]:c23(),["SharedCodec3282"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SharedCodec693"]:c30(),["SharedCodec694"]:c31(),["SharedCodec695"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
