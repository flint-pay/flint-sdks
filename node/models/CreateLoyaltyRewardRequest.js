import { d359 as c0 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10284 as c1, d10285 as c2, d10266 as c11, d10267 as c12, d10268 as c13, d10286 as c14, d10287 as c15, d10288 as c16, d10289 as c17, d10290 as c18, d10269 as c19, d10270 as c20, d10271 as c21, d10272 as c22 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c4 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c5, d10261 as c6, d10262 as c7, d10263 as c8, d10264 as c9, d10265 as c10 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d359 as d359 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d359;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec1962"]:c11(),["SharedCodec1963"]:c12(),["SharedCodec1964"]:c13(),["SharedCodec1999"]:c14(),["SharedCodec2000"]:c15(),["SharedCodec2005"]:c16(),["SharedCodec2006"]:c17(),["SharedCodec2007"]:c18(),["SharedCodec2761"]:c19(),["SharedCodec2762"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
