import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1987 as c1 } from '../descriptors/data/99.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11488 as c2, d11490 as c3, d11492 as c4, d11494 as c5, d11499 as c6, d11500 as c7, d11501 as c8, d11502 as c9, d11503 as c10, d11504 as c11, d11505 as c12 } from '../descriptors/data/553.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11508 as c13, d11509 as c14, d11510 as c15, d11511 as c16 } from '../descriptors/data/554.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1987 as d1987 } from '../descriptors/data/99.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1987;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3016"]:c6(),["SharedCodec3017"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3020"]:c10(),["SharedCodec3021"]:c11(),["SharedCodec3022"]:c12(),["SharedCodec3025"]:c13(),["SharedCodec3026"]:c14(),["SharedCodec3027"]:c15(),["SharedCodec3028"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
