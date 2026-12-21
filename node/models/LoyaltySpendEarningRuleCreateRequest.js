import { d1351 as c0 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10257 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10269 as c5, d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c14, d10264 as c15, d10265 as c16, d10266 as c17 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10227 as c12, d10228 as c13 } from '../descriptors/data/472.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1351 as d1351 } from '../descriptors/data/67.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1351;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltySpendEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1964"]:c12(),["SharedCodec1965"]:c13(),["SharedCodec2761"]:c14(),["SharedCodec2762"]:c15(),["SharedCodec2763"]:c16(),["SharedCodec2764"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltySpendEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
