import { d8505 as c0 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1969 as c1 } from '../descriptors/data/98.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11394 as c2, d11396 as c3, d11398 as c4, d11400 as c5, d11403 as c6, d11404 as c7, d11405 as c8, d11406 as c9 } from '../descriptors/data/547.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11414 as c10, d11415 as c11, d11416 as c12, d11417 as c13 } from '../descriptors/data/548.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1969 as d1969 } from '../descriptors/data/98.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1969;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2963"]:c6(),["SharedCodec2964"]:c7(),["SharedCodec2965"]:c8(),["SharedCodec2966"]:c9(),["SharedCodec2974"]:c10(),["SharedCodec2975"]:c11(),["SharedCodec2976"]:c12(),["SharedCodec2977"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
