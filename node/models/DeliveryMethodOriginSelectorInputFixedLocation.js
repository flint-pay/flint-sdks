import { d648 as c0 } from '../descriptors/data/37.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9328 as c1, d9329 as c2 } from '../descriptors/data/423.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d648 as d648 } from '../descriptors/data/37.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d648;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryMethodOriginSelectorInputFixedLocation"]:c0(),["SharedCodec458"]:c1(),["SharedCodec459"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryMethodOriginSelectorInputFixedLocation(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
