import { d424 as c0 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11478 as c3 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11480 as c4, d11482 as c5, d11484 as c6, d11486 as c7, d11489 as c8, d11490 as c9, d11491 as c10, d11492 as c11, d11493 as c12, d11494 as c13, d11495 as c14, d11496 as c15, d11497 as c16, d11498 as c17 } from '../descriptors/data/552.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11499 as c18, d11500 as c19, d11501 as c20, d11502 as c21, d11503 as c22 } from '../descriptors/data/553.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec3016"]:c8(),["SharedCodec3017"]:c9(),["SharedCodec3018"]:c10(),["SharedCodec3019"]:c11(),["SharedCodec3020"]:c12(),["SharedCodec3021"]:c13(),["SharedCodec3022"]:c14(),["SharedCodec3023"]:c15(),["SharedCodec3024"]:c16(),["SharedCodec3025"]:c17(),["SharedCodec3026"]:c18(),["SharedCodec3027"]:c19(),["SharedCodec3028"]:c20(),["SharedCodec3029"]:c21(),["SharedCodec3030"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
