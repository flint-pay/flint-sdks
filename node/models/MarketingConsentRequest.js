import { d9111 as c0 } from '../descriptors/data/411.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9112 as c1 } from '../descriptors/data/412.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9111 as d9111 } from '../descriptors/data/411.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9111;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentRequest"]:c0(),["SharedCodec2039"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
