import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11486 as c1 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11488 as c2, d11490 as c3, d11492 as c4, d11494 as c5, d11497 as c6, d11498 as c7, d11499 as c8, d11500 as c9, d11501 as c10, d11502 as c11, d11503 as c12, d11504 as c13, d11505 as c14, d11506 as c15 } from '../descriptors/data/553.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11507 as c16, d11508 as c17, d11509 as c18, d11510 as c19, d11511 as c20 } from '../descriptors/data/554.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11486 as d11486 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11486;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3014"]:c6(),["SharedCodec3015"]:c7(),["SharedCodec3016"]:c8(),["SharedCodec3017"]:c9(),["SharedCodec3018"]:c10(),["SharedCodec3019"]:c11(),["SharedCodec3020"]:c12(),["SharedCodec3021"]:c13(),["SharedCodec3022"]:c14(),["SharedCodec3023"]:c15(),["SharedCodec3024"]:c16(),["SharedCodec3025"]:c17(),["SharedCodec3026"]:c18(),["SharedCodec3027"]:c19(),["SharedCodec3028"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
