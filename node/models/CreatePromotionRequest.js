import { d410 as c0 } from '../descriptors/data/23.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c1 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c3 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11330 as c4, d11331 as c5 } from '../descriptors/data/542.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11333 as c6, d11334 as c7, d11335 as c8, d11336 as c12, d11340 as c24, d11341 as c25, d11342 as c26 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c9, d10261 as c10, d10262 as c11, d10264 as c13, d10265 as c14 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c15, d10267 as c16, d10268 as c17, d10269 as c27, d10270 as c28, d10271 as c29, d10272 as c30 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11171 as c18 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c19, d10565 as c20, d10566 as c21, d10567 as c22, d10568 as c23 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d410 as d410 } from '../descriptors/data/23.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1960"]:c13(),["SharedCodec1961"]:c14(),["SharedCodec1962"]:c15(),["SharedCodec1963"]:c16(),["SharedCodec1964"]:c17(),["SharedCodec2695"]:c18(),["SharedCodec2702"]:c19(),["SharedCodec2703"]:c20(),["SharedCodec2704"]:c21(),["SharedCodec2705"]:c22(),["SharedCodec2706"]:c23(),["SharedCodec2708"]:c24(),["SharedCodec2709"]:c25(),["SharedCodec2710"]:c26(),["SharedCodec2761"]:c27(),["SharedCodec2762"]:c28(),["SharedCodec2763"]:c29(),["SharedCodec2764"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
