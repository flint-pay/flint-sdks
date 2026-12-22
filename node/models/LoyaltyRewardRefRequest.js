import { d10782 as c0 } from '../descriptors/data/507.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10782 as d10782 } from '../descriptors/data/507.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10782;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardRefRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardRefRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
