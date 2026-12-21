import { d10226 as c0, d10227 as c1, d10233 as c13, d10234 as c14, d10238 as c15 } from '../descriptors/data/473.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10260 as c3, d10261 as c4, d10262 as c5, d10263 as c7, d10264 as c8, d10265 as c9, d10239 as c16, d10240 as c17, d10241 as c18, d10242 as c25 } from '../descriptors/data/474.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10275 as c6, d10266 as c10, d10267 as c11, d10268 as c12, d10269 as c19, d10270 as c20, d10271 as c21, d10272 as c22 } from '../descriptors/data/475.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8697 as c23 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c24 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8383 as c26 } from '../descriptors/data/356.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8383 as d8383 } from '../descriptors/data/356.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8383;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec162"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1964"]:c12(),["SharedCodec1965"]:c13(),["SharedCodec1966"]:c14(),["SharedCodec1971"]:c15(),["SharedCodec1972"]:c16(),["SharedCodec1973"]:c17(),["SharedCodec1974"]:c18(),["SharedCodec2761"]:c19(),["SharedCodec2762"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22(),["SharedCodec3359"]:c23(),["SharedCodec3362"]:c24(),["SharedCodec3419"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
