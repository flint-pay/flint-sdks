import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1988 as c1 } from '../descriptors/data/99.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11482 as c2, d11484 as c3, d11486 as c4, d11488 as c5, d11491 as c6, d11492 as c7, d11493 as c8, d11494 as c9 } from '../descriptors/data/552.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11502 as c10, d11503 as c11, d11504 as c12, d11505 as c13 } from '../descriptors/data/553.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1988 as d1988 } from '../descriptors/data/99.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1988;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3018"]:c6(),["SharedCodec3019"]:c7(),["SharedCodec3020"]:c8(),["SharedCodec3021"]:c9(),["SharedCodec3029"]:c10(),["SharedCodec3030"]:c11(),["SharedCodec3031"]:c12(),["SharedCodec3032"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
