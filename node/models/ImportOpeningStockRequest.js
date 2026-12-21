import { d9828 as c0 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9828 as d9828 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9828;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportOpeningStockRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportOpeningStockRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
