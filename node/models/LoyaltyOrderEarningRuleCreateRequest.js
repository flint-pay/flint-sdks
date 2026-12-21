import { d1317 as c0 } from '../descriptors/data/65.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c2, d10261 as c3, d10262 as c4, d10263 as c5, d10264 as c6, d10265 as c7 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10266 as c8, d10267 as c9, d10268 as c10, d10269 as c13, d10270 as c14, d10271 as c15, d10272 as c16 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10233 as c11, d10234 as c12 } from '../descriptors/data/473.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1317 as d1317 } from '../descriptors/data/65.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1317;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1959"]:c5(),["SharedCodec1960"]:c6(),["SharedCodec1961"]:c7(),["SharedCodec1962"]:c8(),["SharedCodec1963"]:c9(),["SharedCodec1964"]:c10(),["SharedCodec1965"]:c11(),["SharedCodec1966"]:c12(),["SharedCodec2761"]:c13(),["SharedCodec2762"]:c14(),["SharedCodec2763"]:c15(),["SharedCodec2764"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
