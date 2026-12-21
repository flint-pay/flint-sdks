import { d10278 as c0, d10279 as c1, d10260 as c9, d10261 as c10, d10262 as c11, d10280 as c12, d10281 as c13, d10282 as c14, d10283 as c15, d10284 as c16, d10263 as c17, d10264 as c18, d10265 as c19, d10266 as c20, d10285 as c23 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c3, d10255 as c4, d10256 as c5, d10257 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8691 as c21 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8810 as c22 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8384 as c24 } from '../descriptors/data/356.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8384 as d8384 } from '../descriptors/data/356.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8384;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1998"]:c12(),["SharedCodec1999"]:c13(),["SharedCodec2004"]:c14(),["SharedCodec2005"]:c15(),["SharedCodec2006"]:c16(),["SharedCodec2761"]:c17(),["SharedCodec2762"]:c18(),["SharedCodec2763"]:c19(),["SharedCodec2764"]:c20(),["SharedCodec3359"]:c21(),["SharedCodec3362"]:c22(),["SharedCodec3420"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
