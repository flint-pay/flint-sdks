import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1987 as c1 } from '../descriptors/data/99.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11482 as c2, d11484 as c3, d11486 as c4, d11488 as c5, d11491 as c6, d11492 as c7, d11493 as c8, d11494 as c9 } from '../descriptors/data/552.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11502 as c10, d11503 as c11, d11504 as c12, d11505 as c13 } from '../descriptors/data/553.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1987 as d1987 } from '../descriptors/data/99.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1987;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3014"]:c6(),["SharedCodec3015"]:c7(),["SharedCodec3016"]:c8(),["SharedCodec3017"]:c9(),["SharedCodec3025"]:c10(),["SharedCodec3026"]:c11(),["SharedCodec3027"]:c12(),["SharedCodec3028"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
