import { d11840 as c0, d11841 as c1 } from '../descriptors/data/573.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11875 as c2 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11875 as d11875 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11875;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3123"]:c0(),["SharedCodec3124"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
