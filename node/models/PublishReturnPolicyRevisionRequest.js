import { d8505 as c0 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1834 as c1 } from '../descriptors/data/91.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11392 as c2 } from '../descriptors/data/546.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11394 as c3, d11396 as c4, d11398 as c5, d11400 as c6, d11403 as c7, d11404 as c8, d11405 as c9, d11406 as c10, d11407 as c11, d11408 as c12, d11409 as c13, d11410 as c14, d11411 as c15, d11412 as c16 } from '../descriptors/data/547.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11413 as c17, d11414 as c18, d11415 as c19, d11416 as c20, d11417 as c21 } from '../descriptors/data/548.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1834 as d1834 } from '../descriptors/data/91.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1834;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec2963"]:c7(),["SharedCodec2964"]:c8(),["SharedCodec2965"]:c9(),["SharedCodec2966"]:c10(),["SharedCodec2967"]:c11(),["SharedCodec2968"]:c12(),["SharedCodec2969"]:c13(),["SharedCodec2970"]:c14(),["SharedCodec2971"]:c15(),["SharedCodec2972"]:c16(),["SharedCodec2973"]:c17(),["SharedCodec2974"]:c18(),["SharedCodec2975"]:c19(),["SharedCodec2976"]:c20(),["SharedCodec2977"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
