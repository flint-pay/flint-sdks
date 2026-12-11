import { d330 as c0 } from '../descriptors/data/17.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9803 as c1 } from '../descriptors/data/451.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9831 as c2, d9827 as c3, d9828 as c4, d9829 as c5, d9832 as c6, d9833 as c7, d9834 as c8, d9830 as c9 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d330 as d330 } from '../descriptors/data/17.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d330;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentQuantityRequest"]:c0(),["InventoryAdjustmentQuantityLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1520"]:c3(),["SharedCodec1521"]:c4(),["SharedCodec1522"]:c5(),["SharedCodec484"]:c6(),["SharedCodec485"]:c7(),["SharedCodec486"]:c8(),["SharedCodec487"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentQuantityRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
