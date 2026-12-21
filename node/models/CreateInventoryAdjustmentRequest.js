import { d341 as c0 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9873 as c1, d9875 as c2, d9877 as c3 } from '../descriptors/data/455.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9903 as c4, d9899 as c5, d9900 as c6, d9901 as c7, d9904 as c13, d9905 as c14, d9906 as c15, d9902 as c16 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9878 as c8, d9879 as c9, d9880 as c10, d9881 as c11, d9882 as c12, d9887 as c17, d9888 as c18, d9889 as c19, d9890 as c20, d9891 as c21, d9892 as c22, d9893 as c23 } from '../descriptors/data/456.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d341 as d341 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d341;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1551"]:c5(),["SharedCodec1552"]:c6(),["SharedCodec1553"]:c7(),["SharedCodec1554"]:c8(),["SharedCodec1555"]:c9(),["SharedCodec1556"]:c10(),["SharedCodec1557"]:c11(),["SharedCodec1558"]:c12(),["SharedCodec510"]:c13(),["SharedCodec511"]:c14(),["SharedCodec512"]:c15(),["SharedCodec513"]:c16(),["SharedCodec514"]:c17(),["SharedCodec515"]:c18(),["SharedCodec516"]:c19(),["SharedCodec517"]:c20(),["SharedCodec518"]:c21(),["SharedCodec519"]:c22(),["SharedCodec520"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
