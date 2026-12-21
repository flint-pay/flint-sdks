import { d358 as c0 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10225 as c1, d10227 as c2, d10232 as c9, d10233 as c16, d10234 as c17, d10235 as c18, d10236 as c19, d10237 as c20 } from '../descriptors/data/473.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c4 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c5, d10261 as c6, d10262 as c7, d10263 as c10, d10264 as c11, d10265 as c12 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10275 as c8, d10266 as c13, d10267 as c14, d10268 as c15, d10269 as c21, d10270 as c22, d10271 as c23, d10272 as c24 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d358 as d358 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d358;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec162"]:c8(),["SharedCodec1958"]:c9(),["SharedCodec1959"]:c10(),["SharedCodec1960"]:c11(),["SharedCodec1961"]:c12(),["SharedCodec1962"]:c13(),["SharedCodec1963"]:c14(),["SharedCodec1964"]:c15(),["SharedCodec1965"]:c16(),["SharedCodec1966"]:c17(),["SharedCodec1967"]:c18(),["SharedCodec1968"]:c19(),["SharedCodec1969"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
