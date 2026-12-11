import { d8082 as c0 } from '../descriptors/data/340.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8082 as d8082 } from '../descriptors/data/340.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8082;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulateMerchantRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulateMerchantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
