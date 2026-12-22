import { d10199 as c0 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10199 as d10199 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10199;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyPointsNameRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyPointsNameRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
