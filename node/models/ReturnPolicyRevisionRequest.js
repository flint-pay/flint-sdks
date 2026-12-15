import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11441 as c1 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11443 as c2, d11445 as c3, d11447 as c4, d11449 as c5, d11452 as c6, d11453 as c7, d11454 as c8, d11455 as c9, d11456 as c10, d11457 as c11, d11458 as c12, d11459 as c13, d11460 as c14, d11461 as c15 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11462 as c16, d11463 as c17, d11464 as c18, d11465 as c19, d11466 as c20 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11441 as d11441 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11441;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2980"]:c6(),["SharedCodec2981"]:c7(),["SharedCodec2982"]:c8(),["SharedCodec2983"]:c9(),["SharedCodec2984"]:c10(),["SharedCodec2985"]:c11(),["SharedCodec2986"]:c12(),["SharedCodec2987"]:c13(),["SharedCodec2988"]:c14(),["SharedCodec2989"]:c15(),["SharedCodec2990"]:c16(),["SharedCodec2991"]:c17(),["SharedCodec2992"]:c18(),["SharedCodec2993"]:c19(),["SharedCodec2994"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
