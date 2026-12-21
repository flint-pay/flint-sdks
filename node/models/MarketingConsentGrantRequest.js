import { d1371 as c0 } from '../descriptors/data/68.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1371 as d1371 } from '../descriptors/data/68.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1371;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentGrantRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentGrantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
