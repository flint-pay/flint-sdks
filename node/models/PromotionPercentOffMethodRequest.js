import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1822 as c1 } from '../descriptors/data/91.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11335 as c2 } from '../descriptors/data/543.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c3, d10261 as c4, d10262 as c5, d10264 as c6, d10265 as c7 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c8, d10267 as c9, d10268 as c10, d10269 as c16, d10270 as c17, d10271 as c18, d10272 as c19 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10564 as c11, d10565 as c12, d10566 as c13, d10567 as c14, d10568 as c15 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1822 as d1822 } from '../descriptors/data/91.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1822;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1960"]:c6(),["SharedCodec1961"]:c7(),["SharedCodec1962"]:c8(),["SharedCodec1963"]:c9(),["SharedCodec1964"]:c10(),["SharedCodec2702"]:c11(),["SharedCodec2703"]:c12(),["SharedCodec2704"]:c13(),["SharedCodec2705"]:c14(),["SharedCodec2706"]:c15(),["SharedCodec2761"]:c16(),["SharedCodec2762"]:c17(),["SharedCodec2763"]:c18(),["SharedCodec2764"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
