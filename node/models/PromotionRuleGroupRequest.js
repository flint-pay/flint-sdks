import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c1, d10255 as c2, d10256 as c3, d10258 as c4, d10259 as c5 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c6, d10261 as c7, d10262 as c8, d10263 as c9, d10264 as c10, d10265 as c11, d10266 as c12 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as d10254 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec1964"]:c4(),["SharedCodec1965"]:c5(),["SharedCodec1966"]:c6(),["SharedCodec1967"]:c7(),["SharedCodec1968"]:c8(),["SharedCodec2765"]:c9(),["SharedCodec2766"]:c10(),["SharedCodec2767"]:c11(),["SharedCodec2768"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
