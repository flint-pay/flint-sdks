import { d9983 as c0, d10001 as c6, d10002 as c7 } from '../descriptors/data/461.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9903 as c1, d9899 as c3, d9900 as c4, d9901 as c5, d9904 as c12, d9905 as c13, d9906 as c14, d9902 as c15 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1869 as c2 } from '../descriptors/data/93.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10003 as c8, d10004 as c9, d10005 as c10, d10006 as c11 } from '../descriptors/data/462.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1869 as d1869 } from '../descriptors/data/93.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1869;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReceiveInventoryTransferRequest"]:c2(),["SharedCodec1551"]:c3(),["SharedCodec1552"]:c4(),["SharedCodec1553"]:c5(),["SharedCodec2803"]:c6(),["SharedCodec2804"]:c7(),["SharedCodec2805"]:c8(),["SharedCodec2806"]:c9(),["SharedCodec2807"]:c10(),["SharedCodec2808"]:c11(),["SharedCodec510"]:c12(),["SharedCodec511"]:c13(),["SharedCodec512"]:c14(),["SharedCodec513"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReceiveInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
