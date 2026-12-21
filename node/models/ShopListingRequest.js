import { d11834 as c0, d11835 as c1 } from '../descriptors/data/572.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11869 as c2 } from '../descriptors/data/573.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11869 as d11869 } from '../descriptors/data/573.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11869;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3127"]:c0(),["SharedCodec3128"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
