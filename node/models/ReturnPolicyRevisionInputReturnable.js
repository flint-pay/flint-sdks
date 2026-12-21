import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1989 as c1 } from '../descriptors/data/100.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11480 as c2, d11482 as c3, d11484 as c4, d11486 as c5, d11491 as c6, d11492 as c7, d11493 as c8, d11494 as c9, d11495 as c10, d11496 as c11, d11497 as c12 } from '../descriptors/data/552.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11500 as c13, d11501 as c14, d11502 as c15, d11503 as c16 } from '../descriptors/data/553.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1989 as d1989 } from '../descriptors/data/100.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1989;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3018"]:c6(),["SharedCodec3019"]:c7(),["SharedCodec3020"]:c8(),["SharedCodec3021"]:c9(),["SharedCodec3022"]:c10(),["SharedCodec3023"]:c11(),["SharedCodec3024"]:c12(),["SharedCodec3027"]:c13(),["SharedCodec3028"]:c14(),["SharedCodec3029"]:c15(),["SharedCodec3030"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
