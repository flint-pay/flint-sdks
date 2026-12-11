import { d9831 as c0, d9827 as c1, d9828 as c2, d9829 as c3, d9830 as c4 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9831 as d9831 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9831;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventorySourceSystemRequest"]:c0(),["SharedCodec1520"]:c1(),["SharedCodec1521"]:c2(),["SharedCodec1522"]:c3(),["SharedCodec487"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventorySourceSystemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
