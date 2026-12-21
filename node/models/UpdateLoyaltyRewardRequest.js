import { d10278 as c0, d10279 as c1, d10260 as c9, d10261 as c10, d10262 as c11, d10280 as c12, d10281 as c13, d10282 as c14, d10283 as c15, d10284 as c16, d10263 as c17, d10264 as c18, d10265 as c19, d10266 as c20, d10285 as c23 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c3, d10255 as c4, d10256 as c5, d10257 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8689 as c21 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8808 as c22 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8382 as c24 } from '../descriptors/data/356.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8382 as d8382 } from '../descriptors/data/356.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8382;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1963"]:c6(),["SharedCodec1964"]:c7(),["SharedCodec1965"]:c8(),["SharedCodec1966"]:c9(),["SharedCodec1967"]:c10(),["SharedCodec1968"]:c11(),["SharedCodec2003"]:c12(),["SharedCodec2004"]:c13(),["SharedCodec2009"]:c14(),["SharedCodec2010"]:c15(),["SharedCodec2011"]:c16(),["SharedCodec2765"]:c17(),["SharedCodec2766"]:c18(),["SharedCodec2767"]:c19(),["SharedCodec2768"]:c20(),["SharedCodec3363"]:c21(),["SharedCodec3366"]:c22(),["SharedCodec3424"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
