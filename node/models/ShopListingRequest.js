import { d11809 as c0, d11810 as c1 } from '../descriptors/data/569.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11844 as c2 } from '../descriptors/data/571.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11844 as d11844 } from '../descriptors/data/571.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11844;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3122"]:c0(),["SharedCodec3123"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
