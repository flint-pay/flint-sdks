import { d358 as c0 } from '../descriptors/data/19.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10219 as c1, d10221 as c2, d10226 as c9, d10227 as c16, d10228 as c17, d10229 as c18, d10230 as c19, d10231 as c20 } from '../descriptors/data/472.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c3 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c4 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c5, d10255 as c6, d10256 as c7, d10257 as c10, d10258 as c11, d10259 as c12 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10269 as c8, d10260 as c13, d10261 as c14, d10262 as c15, d10263 as c21, d10264 as c22, d10265 as c23, d10266 as c24 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d358 as d358 } from '../descriptors/data/19.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d358;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec162"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec1960"]:c12(),["SharedCodec1961"]:c13(),["SharedCodec1962"]:c14(),["SharedCodec1963"]:c15(),["SharedCodec1964"]:c16(),["SharedCodec1965"]:c17(),["SharedCodec1966"]:c18(),["SharedCodec1967"]:c19(),["SharedCodec1968"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
