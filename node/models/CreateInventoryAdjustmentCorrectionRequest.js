import { d338 as c0 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9877 as c1 } from '../descriptors/data/455.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9903 as c2, d9899 as c3, d9900 as c4, d9901 as c5, d9904 as c6, d9905 as c7, d9906 as c8, d9902 as c9 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9887 as c10, d9888 as c11, d9889 as c12 } from '../descriptors/data/456.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d338 as d338 } from '../descriptors/data/17.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d338;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentCorrectionRequest"]:c0(),["InventoryAdjustmentSetLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1551"]:c3(),["SharedCodec1552"]:c4(),["SharedCodec1553"]:c5(),["SharedCodec510"]:c6(),["SharedCodec511"]:c7(),["SharedCodec512"]:c8(),["SharedCodec513"]:c9(),["SharedCodec514"]:c10(),["SharedCodec515"]:c11(),["SharedCodec516"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentCorrectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
