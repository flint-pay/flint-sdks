import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11324 as c2 } from '../descriptors/data/541.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11329 as c3, d11334 as c18, d11335 as c19, d11336 as c20 } from '../descriptors/data/542.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c4, d10255 as c5, d10256 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c21, d10264 as c22, d10265 as c23, d10266 as c24 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11165 as c12 } from '../descriptors/data/532.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10558 as c13, d10559 as c14, d10560 as c15, d10561 as c16, d10562 as c17 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11324 as d11324 } from '../descriptors/data/541.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11324;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1964"]:c7(),["SharedCodec1965"]:c8(),["SharedCodec1966"]:c9(),["SharedCodec1967"]:c10(),["SharedCodec1968"]:c11(),["SharedCodec2699"]:c12(),["SharedCodec2706"]:c13(),["SharedCodec2707"]:c14(),["SharedCodec2708"]:c15(),["SharedCodec2709"]:c16(),["SharedCodec2710"]:c17(),["SharedCodec2712"]:c18(),["SharedCodec2713"]:c19(),["SharedCodec2714"]:c20(),["SharedCodec2765"]:c21(),["SharedCodec2766"]:c22(),["SharedCodec2767"]:c23(),["SharedCodec2768"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
