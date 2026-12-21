import { d8128 as c0 } from '../descriptors/data/344.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8128 as d8128 } from '../descriptors/data/344.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8128;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingPatchInputBundle"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchInputBundle(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
