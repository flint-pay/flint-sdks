import { d410 as c0 } from '../descriptors/data/23.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c1 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c3 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11324 as c4, d11325 as c5 } from '../descriptors/data/541.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11327 as c6, d11328 as c7, d11329 as c8, d11330 as c12, d11334 as c24, d11335 as c25, d11336 as c26 } from '../descriptors/data/542.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c9, d10255 as c10, d10256 as c11, d10258 as c13, d10259 as c14 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10260 as c15, d10261 as c16, d10262 as c17, d10263 as c27, d10264 as c28, d10265 as c29, d10266 as c30 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11165 as c18 } from '../descriptors/data/532.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10558 as c19, d10559 as c20, d10560 as c21, d10561 as c22, d10562 as c23 } from '../descriptors/data/495.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d410 as d410 } from '../descriptors/data/23.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1959"]:c13(),["SharedCodec1960"]:c14(),["SharedCodec1961"]:c15(),["SharedCodec1962"]:c16(),["SharedCodec1963"]:c17(),["SharedCodec2695"]:c18(),["SharedCodec2702"]:c19(),["SharedCodec2703"]:c20(),["SharedCodec2704"]:c21(),["SharedCodec2705"]:c22(),["SharedCodec2706"]:c23(),["SharedCodec2708"]:c24(),["SharedCodec2709"]:c25(),["SharedCodec2710"]:c26(),["SharedCodec2761"]:c27(),["SharedCodec2762"]:c28(),["SharedCodec2763"]:c29(),["SharedCodec2764"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
