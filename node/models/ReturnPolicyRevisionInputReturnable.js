import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1989 as c1 } from '../descriptors/data/100.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11482 as c2, d11484 as c3, d11486 as c4, d11488 as c5, d11493 as c6, d11494 as c7, d11495 as c8, d11496 as c9, d11497 as c10, d11498 as c11, d11499 as c12 } from '../descriptors/data/552.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11502 as c13, d11503 as c14, d11504 as c15, d11505 as c16 } from '../descriptors/data/553.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1989 as d1989 } from '../descriptors/data/100.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1989;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3020"]:c6(),["SharedCodec3021"]:c7(),["SharedCodec3022"]:c8(),["SharedCodec3023"]:c9(),["SharedCodec3024"]:c10(),["SharedCodec3025"]:c11(),["SharedCodec3026"]:c12(),["SharedCodec3029"]:c13(),["SharedCodec3030"]:c14(),["SharedCodec3031"]:c15(),["SharedCodec3032"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
