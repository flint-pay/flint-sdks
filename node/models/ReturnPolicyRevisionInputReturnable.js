import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1985 as c1 } from '../descriptors/data/100.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11457 as c2, d11459 as c3, d11461 as c4, d11463 as c5 } from '../descriptors/data/548.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11468 as c6, d11469 as c7, d11470 as c8, d11471 as c9, d11472 as c10, d11473 as c11, d11474 as c12, d11477 as c13, d11478 as c14, d11479 as c15, d11480 as c16 } from '../descriptors/data/549.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1985 as d1985 } from '../descriptors/data/100.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1985;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3015"]:c6(),["SharedCodec3016"]:c7(),["SharedCodec3017"]:c8(),["SharedCodec3018"]:c9(),["SharedCodec3019"]:c10(),["SharedCodec3020"]:c11(),["SharedCodec3021"]:c12(),["SharedCodec3024"]:c13(),["SharedCodec3025"]:c14(),["SharedCodec3026"]:c15(),["SharedCodec3027"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
