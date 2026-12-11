import { d8864 as c0, d8865 as c1, d8878 as c5 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11845 as c2, d11846 as c3, d11855 as c4 } from '../descriptors/data/573.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11859 as c6 } from '../descriptors/data/574.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11859 as d11859 } from '../descriptors/data/574.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11859;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec245"]:c0(),["SharedCodec246"]:c1(),["SharedCodec3226"]:c2(),["SharedCodec3227"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
