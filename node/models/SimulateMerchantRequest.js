import { d8082 as c0 } from '../descriptors/data/340.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8082 as d8082 } from '../descriptors/data/340.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8082;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulateMerchantRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulateMerchantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
