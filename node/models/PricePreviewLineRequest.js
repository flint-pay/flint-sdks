import { d10561 as c0 } from '../descriptors/data/495.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10561 as d10561 } from '../descriptors/data/495.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10561;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PricePreviewLineRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePricePreviewLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
