import { d9801 as c0 } from '../descriptors/data/451.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9806 as c1, d9807 as c2, d9808 as c3, d9809 as c4, d9810 as c5 } from '../descriptors/data/452.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9801 as d9801 } from '../descriptors/data/451.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9801;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryAdjustmentConditionChangeLineRequest"]:c0(),["SharedCodec1523"]:c1(),["SharedCodec1524"]:c2(),["SharedCodec1525"]:c3(),["SharedCodec1526"]:c4(),["SharedCodec1527"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryAdjustmentConditionChangeLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
