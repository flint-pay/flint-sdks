import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c1 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11329 as c2 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11332 as c3, d11337 as c13, d11338 as c14, d11339 as c15, d11345 as c27, d11346 as c28, d11347 as c29, d11348 as c30, d11349 as c31, d11350 as c32 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c4, d10261 as c5, d10262 as c6, d10263 as c7, d10264 as c8, d10265 as c9 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c10, d10267 as c11, d10268 as c12, d10269 as c21, d10270 as c22, d10271 as c23, d10272 as c24 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c16, d10565 as c17, d10566 as c18, d10567 as c19, d10568 as c20 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8697 as c25 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c26 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8408 as c33 } from '../descriptors/data/358.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8408 as d8408 } from '../descriptors/data/358.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8408;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1964"]:c12(),["SharedCodec2699"]:c13(),["SharedCodec2700"]:c14(),["SharedCodec2701"]:c15(),["SharedCodec2702"]:c16(),["SharedCodec2703"]:c17(),["SharedCodec2704"]:c18(),["SharedCodec2705"]:c19(),["SharedCodec2706"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24(),["SharedCodec3359"]:c25(),["SharedCodec3362"]:c26(),["SharedCodec3462"]:c27(),["SharedCodec3463"]:c28(),["SharedCodec3464"]:c29(),["SharedCodec3465"]:c30(),["SharedCodec3466"]:c31(),["SharedCodec3467"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
