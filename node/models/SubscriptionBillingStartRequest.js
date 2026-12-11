import { d11839 as c0, d11840 as c1, d11854 as c2 } from '../descriptors/data/573.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11854 as d11854 } from '../descriptors/data/573.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11854;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3120"]:c0(),["SharedCodec3121"]:c1(),["SubscriptionBillingStartRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionBillingStartRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
