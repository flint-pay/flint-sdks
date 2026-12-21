import { d1353 as c0 } from '../descriptors/data/67.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10257 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10269 as c5, d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c14, d10264 as c15, d10265 as c16, d10266 as c17 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10227 as c12, d10228 as c13 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1353 as d1353 } from '../descriptors/data/67.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1353;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltySpendEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1963"]:c6(),["SharedCodec1964"]:c7(),["SharedCodec1965"]:c8(),["SharedCodec1966"]:c9(),["SharedCodec1967"]:c10(),["SharedCodec1968"]:c11(),["SharedCodec1969"]:c12(),["SharedCodec1970"]:c13(),["SharedCodec2765"]:c14(),["SharedCodec2766"]:c15(),["SharedCodec2767"]:c16(),["SharedCodec2768"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltySpendEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
