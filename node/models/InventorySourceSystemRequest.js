import { d9903 as c0, d9899 as c1, d9900 as c2, d9901 as c3, d9902 as c4 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9903 as d9903 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9903;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventorySourceSystemRequest"]:c0(),["SharedCodec1551"]:c1(),["SharedCodec1552"]:c2(),["SharedCodec1553"]:c3(),["SharedCodec513"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventorySourceSystemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
