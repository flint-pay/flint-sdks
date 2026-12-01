import { d8426 as c0, d8424 as c7, d8425 as c10 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9169 as c1 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c2 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8533 as c3, d8534 as c4, d8535 as c5 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10098 as c6, d10100 as c33 } from '../descriptors/data/471.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8543 as c8, d8544 as c9, d8555 as c21, d8556 as c22, d8557 as c35 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11407 as c11, d11408 as c12, d11409 as c15, d11410 as c16, d11411 as c17, d11412 as c18, d11413 as c19, d11414 as c20, d11415 as c23, d11416 as c24, d11417 as c25, d11418 as c26, d11419 as c27, d11420 as c28, d11404 as c31 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10001 as c13, d10002 as c14, d10003 as c32 } from '../descriptors/data/465.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11421 as c29, d11422 as c30, d11423 as c34, d11424 as c36, d11425 as c37, d11426 as c38, d11427 as c39 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11404 as d11404 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11404;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec164"]:c6(),["SharedCodec2"]:c7(),["SharedCodec227"]:c8(),["SharedCodec228"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3008"]:c11(),["SharedCodec3009"]:c12(),["SharedCodec3025"]:c13(),["SharedCodec3026"]:c14(),["SharedCodec3109"]:c15(),["SharedCodec3110"]:c16(),["SharedCodec3112"]:c17(),["SharedCodec3113"]:c18(),["SharedCodec3114"]:c19(),["SharedCodec3115"]:c20(),["SharedCodec317"]:c21(),["SharedCodec318"]:c22(),["SharedCodec637"]:c23(),["SharedCodec638"]:c24(),["SharedCodec639"]:c25(),["SharedCodec640"]:c26(),["SharedCodec641"]:c27(),["SharedCodec642"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
