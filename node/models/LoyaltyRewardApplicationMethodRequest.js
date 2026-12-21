import { d10278 as c0, d10260 as c7, d10261 as c8, d10262 as c9, d10280 as c10, d10281 as c11, d10282 as c12, d10283 as c13, d10284 as c14, d10263 as c15, d10264 as c16, d10265 as c17, d10266 as c18 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10258 as c5, d10259 as c6 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10278 as d10278 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10278;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1964"]:c5(),["SharedCodec1965"]:c6(),["SharedCodec1966"]:c7(),["SharedCodec1967"]:c8(),["SharedCodec1968"]:c9(),["SharedCodec2003"]:c10(),["SharedCodec2004"]:c11(),["SharedCodec2009"]:c12(),["SharedCodec2010"]:c13(),["SharedCodec2011"]:c14(),["SharedCodec2765"]:c15(),["SharedCodec2766"]:c16(),["SharedCodec2767"]:c17(),["SharedCodec2768"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
