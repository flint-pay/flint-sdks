import { d1303 as c0 } from '../descriptors/data/65.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1303 as d1303 } from '../descriptors/data/65.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1303;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningScheduleRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningScheduleRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
