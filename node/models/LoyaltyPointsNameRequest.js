import { d10155 as c0 } from '../descriptors/data/469.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10155 as d10155 } from '../descriptors/data/469.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10155;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyPointsNameRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyPointsNameRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
