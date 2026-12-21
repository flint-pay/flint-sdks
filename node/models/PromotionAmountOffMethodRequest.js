import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c1 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1799 as c2 } from '../descriptors/data/90.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11329 as c3 } from '../descriptors/data/542.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c4, d10255 as c5, d10256 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c18, d10264 as c19, d10265 as c20, d10266 as c21 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11165 as c12 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10558 as c13, d10559 as c14, d10560 as c15, d10561 as c16, d10562 as c17 } from '../descriptors/data/495.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1799 as d1799 } from '../descriptors/data/90.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1799;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionAmountOffMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec2695"]:c12(),["SharedCodec2702"]:c13(),["SharedCodec2703"]:c14(),["SharedCodec2704"]:c15(),["SharedCodec2705"]:c16(),["SharedCodec2706"]:c17(),["SharedCodec2761"]:c18(),["SharedCodec2762"]:c19(),["SharedCodec2763"]:c20(),["SharedCodec2764"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
