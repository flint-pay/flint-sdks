import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1838 as c1 } from '../descriptors/data/91.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11441 as c2 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11443 as c3, d11445 as c4, d11447 as c5, d11449 as c6, d11452 as c7, d11453 as c8, d11454 as c9, d11455 as c10, d11456 as c11, d11457 as c12, d11458 as c13, d11459 as c14, d11460 as c15, d11461 as c16 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11462 as c17, d11463 as c18, d11464 as c19, d11465 as c20, d11466 as c21 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1838 as d1838 } from '../descriptors/data/91.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1838;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec2980"]:c7(),["SharedCodec2981"]:c8(),["SharedCodec2982"]:c9(),["SharedCodec2983"]:c10(),["SharedCodec2984"]:c11(),["SharedCodec2985"]:c12(),["SharedCodec2986"]:c13(),["SharedCodec2987"]:c14(),["SharedCodec2988"]:c15(),["SharedCodec2989"]:c16(),["SharedCodec2990"]:c17(),["SharedCodec2991"]:c18(),["SharedCodec2992"]:c19(),["SharedCodec2993"]:c20(),["SharedCodec2994"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
