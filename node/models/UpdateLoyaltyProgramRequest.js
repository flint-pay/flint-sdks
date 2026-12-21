import { d10220 as c0, d10221 as c1, d10227 as c13, d10228 as c14, d10232 as c15 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c3, d10255 as c4, d10256 as c5, d10257 as c7, d10258 as c8, d10259 as c9, d10233 as c16, d10234 as c17, d10235 as c18, d10236 as c25 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10269 as c6, d10260 as c10, d10261 as c11, d10262 as c12, d10263 as c19, d10264 as c20, d10265 as c21, d10266 as c22 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8689 as c23 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8808 as c24 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8381 as c26 } from '../descriptors/data/356.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8381 as d8381 } from '../descriptors/data/356.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8381;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec162"]:c6(),["SharedCodec1963"]:c7(),["SharedCodec1964"]:c8(),["SharedCodec1965"]:c9(),["SharedCodec1966"]:c10(),["SharedCodec1967"]:c11(),["SharedCodec1968"]:c12(),["SharedCodec1969"]:c13(),["SharedCodec1970"]:c14(),["SharedCodec1975"]:c15(),["SharedCodec1976"]:c16(),["SharedCodec1977"]:c17(),["SharedCodec1978"]:c18(),["SharedCodec2765"]:c19(),["SharedCodec2766"]:c20(),["SharedCodec2767"]:c21(),["SharedCodec2768"]:c22(),["SharedCodec3363"]:c23(),["SharedCodec3366"]:c24(),["SharedCodec3423"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
