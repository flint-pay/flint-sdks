import { d17 as c0 } from '../descriptors/data/0.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d17 as d17 } from '../descriptors/data/0.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d17;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AdvanceTestClockRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAdvanceTestClockRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
