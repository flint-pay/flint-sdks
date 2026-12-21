import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1988 as c1 } from '../descriptors/data/99.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11480 as c2, d11482 as c3, d11484 as c4, d11486 as c5, d11489 as c6, d11490 as c7, d11491 as c8, d11492 as c9 } from '../descriptors/data/552.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11500 as c10, d11501 as c11, d11502 as c12, d11503 as c13 } from '../descriptors/data/553.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1988 as d1988 } from '../descriptors/data/99.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1988;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3016"]:c6(),["SharedCodec3017"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3027"]:c10(),["SharedCodec3028"]:c11(),["SharedCodec3029"]:c12(),["SharedCodec3030"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
