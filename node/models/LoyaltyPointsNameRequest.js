import { d10190 as c0 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10190 as d10190 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10190;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyPointsNameRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyPointsNameRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
