import { d1344 as c0 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10258 as c5, d10259 as c6 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10260 as c7, d10261 as c8, d10262 as c9, d10263 as c10, d10264 as c11, d10265 as c12, d10266 as c13 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1344 as d1344 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1344;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardPercentOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1959"]:c5(),["SharedCodec1960"]:c6(),["SharedCodec1961"]:c7(),["SharedCodec1962"]:c8(),["SharedCodec1963"]:c9(),["SharedCodec2761"]:c10(),["SharedCodec2762"]:c11(),["SharedCodec2763"]:c12(),["SharedCodec2764"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
