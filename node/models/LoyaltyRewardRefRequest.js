import { d10781 as c0 } from '../descriptors/data/506.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10781 as d10781 } from '../descriptors/data/506.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10781;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardRefRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardRefRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
