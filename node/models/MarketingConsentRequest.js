import { d9039 as c0 } from '../descriptors/data/407.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9040 as c1 } from '../descriptors/data/408.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9039 as d9039 } from '../descriptors/data/407.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9039;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentRequest"]:c0(),["SharedCodec2009"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
