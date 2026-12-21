import { d424 as c0 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11480 as c3 } from '../descriptors/data/551.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11482 as c4, d11484 as c5, d11486 as c6, d11488 as c7, d11491 as c8, d11492 as c9, d11493 as c10, d11494 as c11, d11495 as c12, d11496 as c13, d11497 as c14, d11498 as c15, d11499 as c16, d11500 as c17 } from '../descriptors/data/552.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11501 as c18, d11502 as c19, d11503 as c20, d11504 as c21, d11505 as c22 } from '../descriptors/data/553.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3020"]:c10(),["SharedCodec3021"]:c11(),["SharedCodec3022"]:c12(),["SharedCodec3023"]:c13(),["SharedCodec3024"]:c14(),["SharedCodec3025"]:c15(),["SharedCodec3026"]:c16(),["SharedCodec3027"]:c17(),["SharedCodec3028"]:c18(),["SharedCodec3029"]:c19(),["SharedCodec3030"]:c20(),["SharedCodec3031"]:c21(),["SharedCodec3032"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
