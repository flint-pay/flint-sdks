import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1848 as c1 } from '../descriptors/data/92.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11486 as c2 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11488 as c3, d11490 as c4, d11492 as c5, d11494 as c6, d11497 as c7, d11498 as c8, d11499 as c9, d11500 as c10, d11501 as c11, d11502 as c12, d11503 as c13, d11504 as c14, d11505 as c15, d11506 as c16 } from '../descriptors/data/553.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11507 as c17, d11508 as c18, d11509 as c19, d11510 as c20, d11511 as c21 } from '../descriptors/data/554.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1848 as d1848 } from '../descriptors/data/92.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1848;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec3014"]:c7(),["SharedCodec3015"]:c8(),["SharedCodec3016"]:c9(),["SharedCodec3017"]:c10(),["SharedCodec3018"]:c11(),["SharedCodec3019"]:c12(),["SharedCodec3020"]:c13(),["SharedCodec3021"]:c14(),["SharedCodec3022"]:c15(),["SharedCodec3023"]:c16(),["SharedCodec3024"]:c17(),["SharedCodec3025"]:c18(),["SharedCodec3026"]:c19(),["SharedCodec3027"]:c20(),["SharedCodec3028"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
