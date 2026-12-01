import { d8426 as c0, d8424 as c10, d8425 as c14 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d441 as c1 } from '../descriptors/data/27.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9169 as c2 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c3 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c4 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8537 as c5, d8533 as c6, d8534 as c7, d8535 as c8 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10098 as c9, d10100 as c36 } from '../descriptors/data/471.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8543 as c11, d8544 as c12, d8555 as c25, d8556 as c26, d8557 as c38 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8413 as c13 } from '../descriptors/data/375.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11407 as c15, d11408 as c16, d11409 as c19, d11410 as c20, d11411 as c21, d11412 as c22, d11413 as c23, d11414 as c24, d11415 as c27, d11416 as c28, d11417 as c29, d11418 as c30, d11419 as c31, d11420 as c32 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10001 as c17, d10002 as c18, d10003 as c35 } from '../descriptors/data/465.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11421 as c33, d11422 as c34, d11423 as c37, d11424 as c39, d11425 as c40, d11426 as c41, d11427 as c42 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d441 as d441 } from '../descriptors/data/27.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d441;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec164"]:c9(),["SharedCodec2"]:c10(),["SharedCodec227"]:c11(),["SharedCodec228"]:c12(),["SharedCodec2471"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3008"]:c15(),["SharedCodec3009"]:c16(),["SharedCodec3025"]:c17(),["SharedCodec3026"]:c18(),["SharedCodec3109"]:c19(),["SharedCodec3110"]:c20(),["SharedCodec3112"]:c21(),["SharedCodec3113"]:c22(),["SharedCodec3114"]:c23(),["SharedCodec3115"]:c24(),["SharedCodec317"]:c25(),["SharedCodec318"]:c26(),["SharedCodec637"]:c27(),["SharedCodec638"]:c28(),["SharedCodec639"]:c29(),["SharedCodec640"]:c30(),["SharedCodec641"]:c31(),["SharedCodec642"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
