import { d10220 as c0, d10227 as c12, d10228 as c13, d10232 as c14 } from '../descriptors/data/472.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c2, d10255 as c3, d10256 as c4, d10257 as c6, d10258 as c7, d10259 as c8, d10233 as c15, d10234 as c16, d10235 as c17 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10269 as c5, d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c18, d10264 as c19, d10265 as c20, d10266 as c21 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10220 as d10220 } from '../descriptors/data/472.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10220;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1964"]:c12(),["SharedCodec1965"]:c13(),["SharedCodec1970"]:c14(),["SharedCodec1971"]:c15(),["SharedCodec1972"]:c16(),["SharedCodec1973"]:c17(),["SharedCodec2761"]:c18(),["SharedCodec2762"]:c19(),["SharedCodec2763"]:c20(),["SharedCodec2764"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
