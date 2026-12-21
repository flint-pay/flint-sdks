import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c1 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11323 as c2 } from '../descriptors/data/541.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11326 as c3, d11331 as c13, d11332 as c14, d11333 as c15, d11339 as c27, d11340 as c28, d11341 as c29, d11342 as c30, d11343 as c31, d11344 as c32 } from '../descriptors/data/542.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10254 as c4, d10255 as c5, d10256 as c6, d10257 as c7, d10258 as c8, d10259 as c9 } from '../descriptors/data/473.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10260 as c10, d10261 as c11, d10262 as c12, d10263 as c21, d10264 as c22, d10265 as c23, d10266 as c24 } from '../descriptors/data/474.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10558 as c16, d10559 as c17, d10560 as c18, d10561 as c19, d10562 as c20 } from '../descriptors/data/495.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8691 as c25 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8810 as c26 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8408 as c33 } from '../descriptors/data/358.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8408 as d8408 } from '../descriptors/data/358.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8408;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec1962"]:c11(),["SharedCodec1963"]:c12(),["SharedCodec2699"]:c13(),["SharedCodec2700"]:c14(),["SharedCodec2701"]:c15(),["SharedCodec2702"]:c16(),["SharedCodec2703"]:c17(),["SharedCodec2704"]:c18(),["SharedCodec2705"]:c19(),["SharedCodec2706"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24(),["SharedCodec3359"]:c25(),["SharedCodec3362"]:c26(),["SharedCodec3462"]:c27(),["SharedCodec3463"]:c28(),["SharedCodec3464"]:c29(),["SharedCodec3465"]:c30(),["SharedCodec3466"]:c31(),["SharedCodec3467"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
