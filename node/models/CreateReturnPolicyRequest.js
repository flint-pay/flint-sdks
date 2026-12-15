import { d416 as c0 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c1 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11441 as c3 } from '../descriptors/data/549.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11443 as c4, d11445 as c5, d11447 as c6, d11449 as c7, d11452 as c8, d11453 as c9, d11454 as c10, d11455 as c11, d11456 as c12, d11457 as c13, d11458 as c14, d11459 as c15, d11460 as c16, d11461 as c17 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11462 as c18, d11463 as c19, d11464 as c20, d11465 as c21, d11466 as c22 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d416 as d416 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec2980"]:c8(),["SharedCodec2981"]:c9(),["SharedCodec2982"]:c10(),["SharedCodec2983"]:c11(),["SharedCodec2984"]:c12(),["SharedCodec2985"]:c13(),["SharedCodec2986"]:c14(),["SharedCodec2987"]:c15(),["SharedCodec2988"]:c16(),["SharedCodec2989"]:c17(),["SharedCodec2990"]:c18(),["SharedCodec2991"]:c19(),["SharedCodec2992"]:c20(),["SharedCodec2993"]:c21(),["SharedCodec2994"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
