import { d8126 as c0 } from '../descriptors/data/343.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8126 as d8126 } from '../descriptors/data/343.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8126;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingInputProduct"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingInputProduct(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
