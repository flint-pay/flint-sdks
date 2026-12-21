import { d337 as c0 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9873 as c1 } from '../descriptors/data/455.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9903 as c2, d9899 as c3, d9900 as c4, d9901 as c5, d9904 as c11, d9905 as c12, d9906 as c13, d9902 as c14 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9878 as c6, d9879 as c7, d9880 as c8, d9881 as c9, d9882 as c10 } from '../descriptors/data/456.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d337 as d337 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d337;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentConditionChangeRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1551"]:c3(),["SharedCodec1552"]:c4(),["SharedCodec1553"]:c5(),["SharedCodec1554"]:c6(),["SharedCodec1555"]:c7(),["SharedCodec1556"]:c8(),["SharedCodec1557"]:c9(),["SharedCodec1558"]:c10(),["SharedCodec510"]:c11(),["SharedCodec511"]:c12(),["SharedCodec512"]:c13(),["SharedCodec513"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentConditionChangeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
