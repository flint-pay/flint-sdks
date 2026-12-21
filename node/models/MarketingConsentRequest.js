import { d9105 as c0 } from '../descriptors/data/410.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9106 as c1 } from '../descriptors/data/411.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9105 as d9105 } from '../descriptors/data/410.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9105;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentRequest"]:c0(),["SharedCodec2038"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
