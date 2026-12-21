import { d424 as c0 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c1 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11486 as c3 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11488 as c4, d11490 as c5, d11492 as c6, d11494 as c7, d11497 as c8, d11498 as c9, d11499 as c10, d11500 as c11, d11501 as c12, d11502 as c13, d11503 as c14, d11504 as c15, d11505 as c16, d11506 as c17 } from '../descriptors/data/553.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11507 as c18, d11508 as c19, d11509 as c20, d11510 as c21, d11511 as c22 } from '../descriptors/data/554.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec3014"]:c8(),["SharedCodec3015"]:c9(),["SharedCodec3016"]:c10(),["SharedCodec3017"]:c11(),["SharedCodec3018"]:c12(),["SharedCodec3019"]:c13(),["SharedCodec3020"]:c14(),["SharedCodec3021"]:c15(),["SharedCodec3022"]:c16(),["SharedCodec3023"]:c17(),["SharedCodec3024"]:c18(),["SharedCodec3025"]:c19(),["SharedCodec3026"]:c20(),["SharedCodec3027"]:c21(),["SharedCodec3028"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
