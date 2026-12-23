import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11455 as c1, d11457 as c2, d11459 as c3, d11461 as c4, d11463 as c5 } from '../descriptors/data/548.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11466 as c6, d11467 as c7, d11468 as c8, d11469 as c9, d11470 as c10, d11471 as c11, d11472 as c12, d11473 as c13, d11474 as c14, d11475 as c15, d11476 as c16, d11477 as c17, d11478 as c18, d11479 as c19, d11480 as c20 } from '../descriptors/data/549.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11455 as d11455 } from '../descriptors/data/548.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11455;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3013"]:c6(),["SharedCodec3014"]:c7(),["SharedCodec3015"]:c8(),["SharedCodec3016"]:c9(),["SharedCodec3017"]:c10(),["SharedCodec3018"]:c11(),["SharedCodec3019"]:c12(),["SharedCodec3020"]:c13(),["SharedCodec3021"]:c14(),["SharedCodec3022"]:c15(),["SharedCodec3023"]:c16(),["SharedCodec3024"]:c17(),["SharedCodec3025"]:c18(),["SharedCodec3026"]:c19(),["SharedCodec3027"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
