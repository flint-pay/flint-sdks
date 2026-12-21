import { d10219 as c0, d10226 as c6, d10227 as c13, d10228 as c14, d10229 as c15, d10230 as c16, d10231 as c17 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10257 as c7, d10258 as c8, d10259 as c9 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10269 as c5, d10260 as c10, d10261 as c11, d10262 as c12, d10263 as c18, d10264 as c19, d10265 as c20, d10266 as c21 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10219 as d10219 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10219;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1962"]:c6(),["SharedCodec1963"]:c7(),["SharedCodec1964"]:c8(),["SharedCodec1965"]:c9(),["SharedCodec1966"]:c10(),["SharedCodec1967"]:c11(),["SharedCodec1968"]:c12(),["SharedCodec1969"]:c13(),["SharedCodec1970"]:c14(),["SharedCodec1971"]:c15(),["SharedCodec1972"]:c16(),["SharedCodec1973"]:c17(),["SharedCodec2765"]:c18(),["SharedCodec2766"]:c19(),["SharedCodec2767"]:c20(),["SharedCodec2768"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
