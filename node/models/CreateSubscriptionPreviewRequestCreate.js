import { d8426 as c0, d8424 as c8, d8425 as c11 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d434 as c1 } from '../descriptors/data/26.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9169 as c2 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c3 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8533 as c4, d8534 as c5, d8535 as c6 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10098 as c7, d10100 as c34 } from '../descriptors/data/471.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8543 as c9, d8544 as c10, d8555 as c22, d8556 as c23, d8557 as c36 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11407 as c12, d11408 as c13, d11409 as c16, d11410 as c17, d11411 as c18, d11412 as c19, d11413 as c20, d11414 as c21, d11415 as c24, d11416 as c25, d11417 as c26, d11418 as c27, d11419 as c28, d11420 as c29, d11404 as c32 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10001 as c14, d10002 as c15, d10003 as c33 } from '../descriptors/data/465.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11421 as c30, d11422 as c31, d11423 as c35, d11424 as c37, d11425 as c38, d11426 as c39, d11427 as c40 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d434 as d434 } from '../descriptors/data/26.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec164"]:c7(),["SharedCodec2"]:c8(),["SharedCodec227"]:c9(),["SharedCodec228"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3008"]:c12(),["SharedCodec3009"]:c13(),["SharedCodec3025"]:c14(),["SharedCodec3026"]:c15(),["SharedCodec3109"]:c16(),["SharedCodec3110"]:c17(),["SharedCodec3112"]:c18(),["SharedCodec3113"]:c19(),["SharedCodec3114"]:c20(),["SharedCodec3115"]:c21(),["SharedCodec317"]:c22(),["SharedCodec318"]:c23(),["SharedCodec637"]:c24(),["SharedCodec638"]:c25(),["SharedCodec639"]:c26(),["SharedCodec640"]:c27(),["SharedCodec641"]:c28(),["SharedCodec642"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
