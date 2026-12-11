import { d11249 as c0 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10487 as c1, d10488 as c2, d10489 as c3, d10490 as c4, d10491 as c5 } from '../descriptors/data/491.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11249 as d11249 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11249;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PromotionRecurrenceRequest"]:c0(),["SharedCodec2656"]:c1(),["SharedCodec2657"]:c2(),["SharedCodec2658"]:c3(),["SharedCodec2659"]:c4(),["SharedCodec2660"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRecurrenceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
