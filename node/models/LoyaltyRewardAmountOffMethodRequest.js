import { d1331 as c0 } from '../descriptors/data/66.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10258 as c5, d10259 as c6 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c7, d10261 as c8, d10262 as c9, d10280 as c10, d10281 as c11, d10263 as c12, d10264 as c13, d10265 as c14, d10266 as c15 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1331 as d1331 } from '../descriptors/data/66.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1331;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardAmountOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1964"]:c5(),["SharedCodec1965"]:c6(),["SharedCodec1966"]:c7(),["SharedCodec1967"]:c8(),["SharedCodec1968"]:c9(),["SharedCodec2003"]:c10(),["SharedCodec2004"]:c11(),["SharedCodec2765"]:c12(),["SharedCodec2766"]:c13(),["SharedCodec2767"]:c14(),["SharedCodec2768"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
