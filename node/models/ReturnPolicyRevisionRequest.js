import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11480 as c1 } from '../descriptors/data/551.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11482 as c2, d11484 as c3, d11486 as c4, d11488 as c5, d11491 as c6, d11492 as c7, d11493 as c8, d11494 as c9, d11495 as c10, d11496 as c11, d11497 as c12, d11498 as c13, d11499 as c14, d11500 as c15 } from '../descriptors/data/552.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11501 as c16, d11502 as c17, d11503 as c18, d11504 as c19, d11505 as c20 } from '../descriptors/data/553.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11480 as d11480 } from '../descriptors/data/551.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11480;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3014"]:c6(),["SharedCodec3015"]:c7(),["SharedCodec3016"]:c8(),["SharedCodec3017"]:c9(),["SharedCodec3018"]:c10(),["SharedCodec3019"]:c11(),["SharedCodec3020"]:c12(),["SharedCodec3021"]:c13(),["SharedCodec3022"]:c14(),["SharedCodec3023"]:c15(),["SharedCodec3024"]:c16(),["SharedCodec3025"]:c17(),["SharedCodec3026"]:c18(),["SharedCodec3027"]:c19(),["SharedCodec3028"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
