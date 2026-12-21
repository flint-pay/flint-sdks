import { d11838 as c0, d11839 as c1 } from '../descriptors/data/573.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11874 as c2 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11874 as d11874 } from '../descriptors/data/574.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11874;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3121"]:c0(),["SharedCodec3122"]:c1(),["ShopListingPatchRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
