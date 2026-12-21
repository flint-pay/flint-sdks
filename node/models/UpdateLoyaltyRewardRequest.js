import { d10284 as c0, d10285 as c1, d10266 as c9, d10267 as c10, d10268 as c11, d10286 as c12, d10287 as c13, d10288 as c14, d10289 as c15, d10290 as c16, d10269 as c17, d10270 as c18, d10271 as c19, d10272 as c20, d10291 as c23 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c3, d10261 as c4, d10262 as c5, d10263 as c6, d10264 as c7, d10265 as c8 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8697 as c21 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c22 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8384 as c24 } from '../descriptors/data/356.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8384 as d8384 } from '../descriptors/data/356.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8384;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1959"]:c6(),["SharedCodec1960"]:c7(),["SharedCodec1961"]:c8(),["SharedCodec1962"]:c9(),["SharedCodec1963"]:c10(),["SharedCodec1964"]:c11(),["SharedCodec1999"]:c12(),["SharedCodec2000"]:c13(),["SharedCodec2005"]:c14(),["SharedCodec2006"]:c15(),["SharedCodec2007"]:c16(),["SharedCodec2761"]:c17(),["SharedCodec2762"]:c18(),["SharedCodec2763"]:c19(),["SharedCodec2764"]:c20(),["SharedCodec3359"]:c21(),["SharedCodec3362"]:c22(),["SharedCodec3420"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
