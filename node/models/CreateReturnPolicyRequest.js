import { d414 as c0 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c1 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11392 as c3 } from '../descriptors/data/546.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11394 as c4, d11396 as c5, d11398 as c6, d11400 as c7, d11403 as c8, d11404 as c9, d11405 as c10, d11406 as c11, d11407 as c12, d11408 as c13, d11409 as c14, d11410 as c15, d11411 as c16, d11412 as c17 } from '../descriptors/data/547.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11413 as c18, d11414 as c19, d11415 as c20, d11416 as c21, d11417 as c22 } from '../descriptors/data/548.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d414 as d414 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d414;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec2963"]:c8(),["SharedCodec2964"]:c9(),["SharedCodec2965"]:c10(),["SharedCodec2966"]:c11(),["SharedCodec2967"]:c12(),["SharedCodec2968"]:c13(),["SharedCodec2969"]:c14(),["SharedCodec2970"]:c15(),["SharedCodec2971"]:c16(),["SharedCodec2972"]:c17(),["SharedCodec2973"]:c18(),["SharedCodec2974"]:c19(),["SharedCodec2975"]:c20(),["SharedCodec2976"]:c21(),["SharedCodec2977"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
