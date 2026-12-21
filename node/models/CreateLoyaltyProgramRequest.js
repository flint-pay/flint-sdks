import { d358 as c0 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10219 as c1, d10221 as c2, d10226 as c9, d10227 as c16, d10228 as c17, d10229 as c18, d10230 as c19, d10231 as c20 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c5, d10255 as c6, d10256 as c7, d10257 as c10, d10258 as c11, d10259 as c12 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10269 as c8, d10260 as c13, d10261 as c14, d10262 as c15, d10263 as c21, d10264 as c22, d10265 as c23, d10266 as c24 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d358 as d358 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d358;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec162"]:c8(),["SharedCodec1962"]:c9(),["SharedCodec1963"]:c10(),["SharedCodec1964"]:c11(),["SharedCodec1965"]:c12(),["SharedCodec1966"]:c13(),["SharedCodec1967"]:c14(),["SharedCodec1968"]:c15(),["SharedCodec1969"]:c16(),["SharedCodec1970"]:c17(),["SharedCodec1971"]:c18(),["SharedCodec1972"]:c19(),["SharedCodec1973"]:c20(),["SharedCodec2765"]:c21(),["SharedCodec2766"]:c22(),["SharedCodec2767"]:c23(),["SharedCodec2768"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
