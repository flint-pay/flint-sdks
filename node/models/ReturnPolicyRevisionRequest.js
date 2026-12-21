import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11478 as c1 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11480 as c2, d11482 as c3, d11484 as c4, d11486 as c5, d11489 as c6, d11490 as c7, d11491 as c8, d11492 as c9, d11493 as c10, d11494 as c11, d11495 as c12, d11496 as c13, d11497 as c14, d11498 as c15 } from '../descriptors/data/552.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11499 as c16, d11500 as c17, d11501 as c18, d11502 as c19, d11503 as c20 } from '../descriptors/data/553.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11478 as d11478 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11478;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3016"]:c6(),["SharedCodec3017"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3020"]:c10(),["SharedCodec3021"]:c11(),["SharedCodec3022"]:c12(),["SharedCodec3023"]:c13(),["SharedCodec3024"]:c14(),["SharedCodec3025"]:c15(),["SharedCodec3026"]:c16(),["SharedCodec3027"]:c17(),["SharedCodec3028"]:c18(),["SharedCodec3029"]:c19(),["SharedCodec3030"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
