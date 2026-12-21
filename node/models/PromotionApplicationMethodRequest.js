import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c1 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11330 as c2 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11335 as c3, d11340 as c18, d11341 as c19, d11342 as c20 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c4, d10261 as c5, d10262 as c6, d10264 as c7, d10265 as c8 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c9, d10267 as c10, d10268 as c11, d10269 as c21, d10270 as c22, d10271 as c23, d10272 as c24 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11171 as c12 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c13, d10565 as c14, d10566 as c15, d10567 as c16, d10568 as c17 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11330 as d11330 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11330;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1960"]:c7(),["SharedCodec1961"]:c8(),["SharedCodec1962"]:c9(),["SharedCodec1963"]:c10(),["SharedCodec1964"]:c11(),["SharedCodec2695"]:c12(),["SharedCodec2702"]:c13(),["SharedCodec2703"]:c14(),["SharedCodec2704"]:c15(),["SharedCodec2705"]:c16(),["SharedCodec2706"]:c17(),["SharedCodec2708"]:c18(),["SharedCodec2709"]:c19(),["SharedCodec2710"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
