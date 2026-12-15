import { d10764 as c0 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10764 as d10764 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10764;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardRefRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardRefRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
