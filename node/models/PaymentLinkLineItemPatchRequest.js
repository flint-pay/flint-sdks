import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8939 as c1 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11107 as c2 } from '../descriptors/data/526.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c3 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11125 as c4, d11130 as c5, d11131 as c6 } from '../descriptors/data/528.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11134 as c7, d11135 as c8, d11136 as c9, d11137 as c10, d11138 as c11, d11139 as c12, d11140 as c13 } from '../descriptors/data/529.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11141 as c14, d11142 as c15 } from '../descriptors/data/530.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11107 as d11107 } from '../descriptors/data/526.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11107;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemPatchRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2423"]:c4(),["SharedCodec2428"]:c5(),["SharedCodec2429"]:c6(),["SharedCodec2448"]:c7(),["SharedCodec2449"]:c8(),["SharedCodec2450"]:c9(),["SharedCodec2451"]:c10(),["SharedCodec2452"]:c11(),["SharedCodec2453"]:c12(),["SharedCodec2454"]:c13(),["SharedCodec2455"]:c14(),["SharedCodec2456"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
