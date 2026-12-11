import { d11839 as c0, d11840 as c1, d11854 as c2 } from '../descriptors/data/573.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11854 as d11854 } from '../descriptors/data/573.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11854;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3120"]:c0(),["SharedCodec3121"]:c1(),["SubscriptionBillingStartRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionBillingStartRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
