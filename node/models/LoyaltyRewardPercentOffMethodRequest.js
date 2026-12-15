import { d1336 as c0 } from '../descriptors/data/67.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c2, d10224 as c3, d10225 as c4, d10227 as c5, d10228 as c6 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c7, d10230 as c8, d10231 as c9, d10232 as c10, d10233 as c11, d10234 as c12, d10235 as c13 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1336 as d1336 } from '../descriptors/data/67.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1336;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardPercentOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1941"]:c5(),["SharedCodec1942"]:c6(),["SharedCodec1943"]:c7(),["SharedCodec1944"]:c8(),["SharedCodec1945"]:c9(),["SharedCodec2731"]:c10(),["SharedCodec2732"]:c11(),["SharedCodec2733"]:c12(),["SharedCodec2734"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
