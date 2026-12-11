import { d328 as c0 } from '../descriptors/data/17.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9805 as c1 } from '../descriptors/data/451.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9831 as c2, d9827 as c3, d9828 as c4, d9829 as c5, d9832 as c6, d9833 as c7, d9834 as c8, d9830 as c9 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9815 as c10, d9816 as c11, d9817 as c12 } from '../descriptors/data/452.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d328 as d328 } from '../descriptors/data/17.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d328;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentCorrectionRequest"]:c0(),["InventoryAdjustmentSetLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1520"]:c3(),["SharedCodec1521"]:c4(),["SharedCodec1522"]:c5(),["SharedCodec484"]:c6(),["SharedCodec485"]:c7(),["SharedCodec486"]:c8(),["SharedCodec487"]:c9(),["SharedCodec488"]:c10(),["SharedCodec489"]:c11(),["SharedCodec490"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentCorrectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
