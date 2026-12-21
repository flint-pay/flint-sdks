import { d11335 as c0 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c1, d10565 as c2, d10566 as c3, d10567 as c4, d10568 as c5 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11335 as d11335 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PromotionRecurrenceRequest"]:c0(),["SharedCodec2702"]:c1(),["SharedCodec2703"]:c2(),["SharedCodec2704"]:c3(),["SharedCodec2705"]:c4(),["SharedCodec2706"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRecurrenceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
