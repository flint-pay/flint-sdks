import { d11741 as c0, d11742 as c1 } from '../descriptors/data/566.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11777 as c2 } from '../descriptors/data/568.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11777 as d11777 } from '../descriptors/data/568.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11777;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3069"]:c0(),["SharedCodec3070"]:c1(),["ShopListingPatchRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
