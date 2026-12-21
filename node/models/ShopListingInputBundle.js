import { d8125 as c0 } from '../descriptors/data/343.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8125 as d8125 } from '../descriptors/data/343.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8125;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingInputBundle"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingInputBundle(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
