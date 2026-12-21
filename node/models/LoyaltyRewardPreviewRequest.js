import { d1345 as c0 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1345 as d1345 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1345;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardPreviewRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
