import { d8505 as c0 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1970 as c1 } from '../descriptors/data/98.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11394 as c2, d11396 as c3, d11398 as c4, d11400 as c5, d11405 as c6, d11406 as c7, d11407 as c8, d11408 as c9, d11409 as c10, d11410 as c11, d11411 as c12 } from '../descriptors/data/547.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11414 as c13, d11415 as c14, d11416 as c15, d11417 as c16 } from '../descriptors/data/548.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1970 as d1970 } from '../descriptors/data/98.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1970;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2965"]:c6(),["SharedCodec2966"]:c7(),["SharedCodec2967"]:c8(),["SharedCodec2968"]:c9(),["SharedCodec2969"]:c10(),["SharedCodec2970"]:c11(),["SharedCodec2971"]:c12(),["SharedCodec2974"]:c13(),["SharedCodec2975"]:c14(),["SharedCodec2976"]:c15(),["SharedCodec2977"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
