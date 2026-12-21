import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1988 as c1 } from '../descriptors/data/100.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11482 as c2, d11484 as c3, d11486 as c4, d11488 as c5, d11493 as c6, d11494 as c7, d11495 as c8, d11496 as c9, d11497 as c10, d11498 as c11, d11499 as c12 } from '../descriptors/data/552.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11502 as c13, d11503 as c14, d11504 as c15, d11505 as c16 } from '../descriptors/data/553.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1988 as d1988 } from '../descriptors/data/100.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1988;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3016"]:c6(),["SharedCodec3017"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3020"]:c10(),["SharedCodec3021"]:c11(),["SharedCodec3022"]:c12(),["SharedCodec3025"]:c13(),["SharedCodec3026"]:c14(),["SharedCodec3027"]:c15(),["SharedCodec3028"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
