import { d1319 as c0 } from '../descriptors/data/66.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10257 as c5, d10258 as c6, d10259 as c7 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c8, d10261 as c9, d10262 as c10, d10263 as c13, d10264 as c14, d10265 as c15, d10266 as c16 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10227 as c11, d10228 as c12 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1319 as d1319 } from '../descriptors/data/66.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1319;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1963"]:c5(),["SharedCodec1964"]:c6(),["SharedCodec1965"]:c7(),["SharedCodec1966"]:c8(),["SharedCodec1967"]:c9(),["SharedCodec1968"]:c10(),["SharedCodec1969"]:c11(),["SharedCodec1970"]:c12(),["SharedCodec2765"]:c13(),["SharedCodec2766"]:c14(),["SharedCodec2767"]:c15(),["SharedCodec2768"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
