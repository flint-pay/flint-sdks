import { d9144 as c0 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10126 as c1, d10134 as c2, d10135 as c3, d10136 as c4, d10137 as c5 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10138 as c6, d10139 as c7, d10140 as c8 } from '../descriptors/data/468.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8968 as c9, d8969 as c10, d8970 as c11 } from '../descriptors/data/402.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8971 as c12 } from '../descriptors/data/403.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10126 as d10126 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10126;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2251"]:c2(),["SharedCodec2252"]:c3(),["SharedCodec2253"]:c4(),["SharedCodec2254"]:c5(),["SharedCodec2258"]:c6(),["SharedCodec2259"]:c7(),["SharedCodec2260"]:c8(),["SharedCodec804"]:c9(),["SharedCodec805"]:c10(),["SharedCodec806"]:c11(),["SharedCodec807"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
