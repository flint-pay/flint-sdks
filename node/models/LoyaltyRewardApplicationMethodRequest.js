import { d10284 as c0, d10266 as c7, d10267 as c8, d10268 as c9, d10286 as c10, d10287 as c11, d10288 as c12, d10289 as c13, d10290 as c14, d10269 as c15, d10270 as c16, d10271 as c17, d10272 as c18 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c2, d10261 as c3, d10262 as c4, d10264 as c5, d10265 as c6 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10284 as d10284 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10284;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1960"]:c5(),["SharedCodec1961"]:c6(),["SharedCodec1962"]:c7(),["SharedCodec1963"]:c8(),["SharedCodec1964"]:c9(),["SharedCodec1999"]:c10(),["SharedCodec2000"]:c11(),["SharedCodec2005"]:c12(),["SharedCodec2006"]:c13(),["SharedCodec2007"]:c14(),["SharedCodec2761"]:c15(),["SharedCodec2762"]:c16(),["SharedCodec2763"]:c17(),["SharedCodec2764"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
