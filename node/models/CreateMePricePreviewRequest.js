import { d365 as c0 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10561 as c1 } from '../descriptors/data/495.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d365 as d365 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d365;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateMePricePreviewRequest"]:c0(),["PricePreviewLineRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMePricePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
