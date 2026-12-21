import { d8143 as c0 } from '../descriptors/data/344.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8143 as d8143 } from '../descriptors/data/344.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8143;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SkipMeSubscriptionCycleRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSkipMeSubscriptionCycleRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
