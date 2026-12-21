import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c1 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11329 as c2 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c3, d10261 as c4, d10262 as c5, d10263 as c6, d10264 as c7, d10265 as c8 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c9, d10267 as c10, d10268 as c11, d10269 as c20, d10270 as c21, d10271 as c22, d10272 as c23 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11337 as c12, d11338 as c13, d11339 as c14 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c15, d10565 as c16, d10566 as c17, d10567 as c18, d10568 as c19 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11329 as d11329 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11329;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1959"]:c6(),["SharedCodec1960"]:c7(),["SharedCodec1961"]:c8(),["SharedCodec1962"]:c9(),["SharedCodec1963"]:c10(),["SharedCodec1964"]:c11(),["SharedCodec2699"]:c12(),["SharedCodec2700"]:c13(),["SharedCodec2701"]:c14(),["SharedCodec2702"]:c15(),["SharedCodec2703"]:c16(),["SharedCodec2704"]:c17(),["SharedCodec2705"]:c18(),["SharedCodec2706"]:c19(),["SharedCodec2761"]:c20(),["SharedCodec2762"]:c21(),["SharedCodec2763"]:c22(),["SharedCodec2764"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
