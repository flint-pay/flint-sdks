import { d8072 as c0 } from '../descriptors/data/339.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8072 as d8072 } from '../descriptors/data/339.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8072;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingPatchInputBundle"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchInputBundle(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
