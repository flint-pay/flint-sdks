import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1850 as c1 } from '../descriptors/data/92.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11478 as c2 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11480 as c3, d11482 as c4, d11484 as c5, d11486 as c6, d11489 as c7, d11490 as c8, d11491 as c9, d11492 as c10, d11493 as c11, d11494 as c12, d11495 as c13, d11496 as c14, d11497 as c15, d11498 as c16 } from '../descriptors/data/552.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11499 as c17, d11500 as c18, d11501 as c19, d11502 as c20, d11503 as c21 } from '../descriptors/data/553.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1850 as d1850 } from '../descriptors/data/92.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1850;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec3016"]:c7(),["SharedCodec3017"]:c8(),["SharedCodec3018"]:c9(),["SharedCodec3019"]:c10(),["SharedCodec3020"]:c11(),["SharedCodec3021"]:c12(),["SharedCodec3022"]:c13(),["SharedCodec3023"]:c14(),["SharedCodec3024"]:c15(),["SharedCodec3025"]:c16(),["SharedCodec3026"]:c17(),["SharedCodec3027"]:c18(),["SharedCodec3028"]:c19(),["SharedCodec3029"]:c20(),["SharedCodec3030"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
