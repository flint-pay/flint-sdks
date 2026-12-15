import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1975 as c1 } from '../descriptors/data/99.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11443 as c2, d11445 as c3, d11447 as c4, d11449 as c5, d11454 as c6, d11455 as c7, d11456 as c8, d11457 as c9, d11458 as c10, d11459 as c11, d11460 as c12 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11463 as c13, d11464 as c14, d11465 as c15, d11466 as c16 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1975 as d1975 } from '../descriptors/data/99.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1975;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2982"]:c6(),["SharedCodec2983"]:c7(),["SharedCodec2984"]:c8(),["SharedCodec2985"]:c9(),["SharedCodec2986"]:c10(),["SharedCodec2987"]:c11(),["SharedCodec2988"]:c12(),["SharedCodec2991"]:c13(),["SharedCodec2992"]:c14(),["SharedCodec2993"]:c15(),["SharedCodec2994"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
