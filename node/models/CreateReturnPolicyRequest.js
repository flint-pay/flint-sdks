import { d422 as c0 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11455 as c3, d11457 as c4, d11459 as c5, d11461 as c6, d11463 as c7 } from '../descriptors/data/548.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11466 as c8, d11467 as c9, d11468 as c10, d11469 as c11, d11470 as c12, d11471 as c13, d11472 as c14, d11473 as c15, d11474 as c16, d11475 as c17, d11476 as c18, d11477 as c19, d11478 as c20, d11479 as c21, d11480 as c22 } from '../descriptors/data/549.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d422 as d422 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec3013"]:c8(),["SharedCodec3014"]:c9(),["SharedCodec3015"]:c10(),["SharedCodec3016"]:c11(),["SharedCodec3017"]:c12(),["SharedCodec3018"]:c13(),["SharedCodec3019"]:c14(),["SharedCodec3020"]:c15(),["SharedCodec3021"]:c16(),["SharedCodec3022"]:c17(),["SharedCodec3023"]:c18(),["SharedCodec3024"]:c19(),["SharedCodec3025"]:c20(),["SharedCodec3026"]:c21(),["SharedCodec3027"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
