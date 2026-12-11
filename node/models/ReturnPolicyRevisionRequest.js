import { d8505 as c0 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11392 as c1 } from '../descriptors/data/546.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11394 as c2, d11396 as c3, d11398 as c4, d11400 as c5, d11403 as c6, d11404 as c7, d11405 as c8, d11406 as c9, d11407 as c10, d11408 as c11, d11409 as c12, d11410 as c13, d11411 as c14, d11412 as c15 } from '../descriptors/data/547.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11413 as c16, d11414 as c17, d11415 as c18, d11416 as c19, d11417 as c20 } from '../descriptors/data/548.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11392 as d11392 } from '../descriptors/data/546.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11392;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2963"]:c6(),["SharedCodec2964"]:c7(),["SharedCodec2965"]:c8(),["SharedCodec2966"]:c9(),["SharedCodec2967"]:c10(),["SharedCodec2968"]:c11(),["SharedCodec2969"]:c12(),["SharedCodec2970"]:c13(),["SharedCodec2971"]:c14(),["SharedCodec2972"]:c15(),["SharedCodec2973"]:c16(),["SharedCodec2974"]:c17(),["SharedCodec2975"]:c18(),["SharedCodec2976"]:c19(),["SharedCodec2977"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
