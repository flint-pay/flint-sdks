import { d11832 as c0, d11833 as c1 } from '../descriptors/data/572.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11868 as c2 } from '../descriptors/data/573.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11868 as d11868 } from '../descriptors/data/573.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11868;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3125"]:c0(),["SharedCodec3126"]:c1(),["ShopListingPatchRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
