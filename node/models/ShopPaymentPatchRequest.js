import { d8074 as c0 } from '../descriptors/data/340.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8074 as d8074 } from '../descriptors/data/340.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8074;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopPaymentPatchRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopPaymentPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
