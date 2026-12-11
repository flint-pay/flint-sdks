import { d11250 as c0 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11250 as d11250 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11250;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PromotionScheduleRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionScheduleRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
