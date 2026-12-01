import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8554 as c1 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10579 as c2 } from '../descriptors/data/498.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c3 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10596 as c4 } from '../descriptors/data/499.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10601 as c5, d10602 as c6, d10605 as c7, d10606 as c8, d10607 as c9, d10608 as c10, d10609 as c11 } from '../descriptors/data/500.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10610 as c12, d10611 as c13, d10612 as c14, d10613 as c15 } from '../descriptors/data/501.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10579 as d10579 } from '../descriptors/data/498.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10579;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemPatchRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2247"]:c4(),["SharedCodec2252"]:c5(),["SharedCodec2253"]:c6(),["SharedCodec2272"]:c7(),["SharedCodec2273"]:c8(),["SharedCodec2274"]:c9(),["SharedCodec2275"]:c10(),["SharedCodec2276"]:c11(),["SharedCodec2277"]:c12(),["SharedCodec2278"]:c13(),["SharedCodec2279"]:c14(),["SharedCodec2280"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
