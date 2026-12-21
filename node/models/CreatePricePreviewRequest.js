import { d404 as c0 } from '../descriptors/data/23.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10561 as c1 } from '../descriptors/data/495.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d404 as d404 } from '../descriptors/data/23.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d404;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePricePreviewRequest"]:c0(),["PricePreviewLineRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePricePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
