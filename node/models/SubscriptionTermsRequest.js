import { d8543 as c0, d8544 as c1, d8557 as c5 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11413 as c2, d11414 as c3 } from '../descriptors/data/550.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11423 as c4, d11427 as c6 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11427 as d11427 } from '../descriptors/data/551.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec227"]:c0(),["SharedCodec228"]:c1(),["SharedCodec3114"]:c2(),["SharedCodec3115"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
