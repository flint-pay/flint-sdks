import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1984 as c1 } from '../descriptors/data/99.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11457 as c2, d11459 as c3, d11461 as c4, d11463 as c5 } from '../descriptors/data/548.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11466 as c6, d11467 as c7, d11468 as c8, d11469 as c9, d11477 as c10, d11478 as c11, d11479 as c12, d11480 as c13 } from '../descriptors/data/549.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1984 as d1984 } from '../descriptors/data/99.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1984;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3013"]:c6(),["SharedCodec3014"]:c7(),["SharedCodec3015"]:c8(),["SharedCodec3016"]:c9(),["SharedCodec3024"]:c10(),["SharedCodec3025"]:c11(),["SharedCodec3026"]:c12(),["SharedCodec3027"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
