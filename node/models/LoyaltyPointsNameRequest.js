import { d10155 as c0 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10155 as d10155 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10155;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyPointsNameRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyPointsNameRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
