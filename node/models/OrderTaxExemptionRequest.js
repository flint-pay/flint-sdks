import { d9146 as c0 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10126 as c1, d10134 as c2, d10135 as c3, d10136 as c4, d10137 as c5 } from '../descriptors/data/467.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10138 as c6, d10139 as c7, d10140 as c8 } from '../descriptors/data/468.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8970 as c9, d8971 as c10, d8972 as c11 } from '../descriptors/data/402.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8973 as c12 } from '../descriptors/data/403.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10126 as d10126 } from '../descriptors/data/467.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10126;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2247"]:c2(),["SharedCodec2248"]:c3(),["SharedCodec2249"]:c4(),["SharedCodec2250"]:c5(),["SharedCodec2254"]:c6(),["SharedCodec2255"]:c7(),["SharedCodec2256"]:c8(),["SharedCodec804"]:c9(),["SharedCodec805"]:c10(),["SharedCodec806"]:c11(),["SharedCodec807"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
