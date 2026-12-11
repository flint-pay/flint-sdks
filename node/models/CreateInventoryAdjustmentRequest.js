import { d331 as c0 } from '../descriptors/data/17.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9801 as c1, d9803 as c2, d9805 as c3 } from '../descriptors/data/451.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9831 as c4, d9827 as c5, d9828 as c6, d9829 as c7, d9832 as c13, d9833 as c14, d9834 as c15, d9830 as c16 } from '../descriptors/data/453.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9806 as c8, d9807 as c9, d9808 as c10, d9809 as c11, d9810 as c12, d9815 as c17, d9816 as c18, d9817 as c19, d9818 as c20, d9819 as c21, d9820 as c22, d9821 as c23 } from '../descriptors/data/452.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d331 as d331 } from '../descriptors/data/17.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d331;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1520"]:c5(),["SharedCodec1521"]:c6(),["SharedCodec1522"]:c7(),["SharedCodec1523"]:c8(),["SharedCodec1524"]:c9(),["SharedCodec1525"]:c10(),["SharedCodec1526"]:c11(),["SharedCodec1527"]:c12(),["SharedCodec484"]:c13(),["SharedCodec485"]:c14(),["SharedCodec486"]:c15(),["SharedCodec487"]:c16(),["SharedCodec488"]:c17(),["SharedCodec489"]:c18(),["SharedCodec490"]:c19(),["SharedCodec491"]:c20(),["SharedCodec492"]:c21(),["SharedCodec493"]:c22(),["SharedCodec494"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
