import { d359 as c0 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10278 as c1, d10279 as c2, d10260 as c11, d10261 as c12, d10262 as c13, d10280 as c14, d10281 as c15, d10282 as c16, d10283 as c17, d10284 as c18, d10263 as c19, d10264 as c20, d10265 as c21, d10266 as c22 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c5, d10255 as c6, d10256 as c7, d10257 as c8, d10258 as c9, d10259 as c10 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d359 as d359 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d359;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1963"]:c8(),["SharedCodec1964"]:c9(),["SharedCodec1965"]:c10(),["SharedCodec1966"]:c11(),["SharedCodec1967"]:c12(),["SharedCodec1968"]:c13(),["SharedCodec2003"]:c14(),["SharedCodec2004"]:c15(),["SharedCodec2009"]:c16(),["SharedCodec2010"]:c17(),["SharedCodec2011"]:c18(),["SharedCodec2765"]:c19(),["SharedCodec2766"]:c20(),["SharedCodec2767"]:c21(),["SharedCodec2768"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
