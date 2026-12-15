import { d1311 as c0 } from '../descriptors/data/66.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c2, d10224 as c3, d10225 as c4, d10226 as c5, d10227 as c6, d10228 as c7 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c8, d10230 as c9, d10231 as c10, d10232 as c13, d10233 as c14, d10234 as c15, d10235 as c16 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10196 as c11, d10197 as c12 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1311 as d1311 } from '../descriptors/data/66.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1311;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1940"]:c5(),["SharedCodec1941"]:c6(),["SharedCodec1942"]:c7(),["SharedCodec1943"]:c8(),["SharedCodec1944"]:c9(),["SharedCodec1945"]:c10(),["SharedCodec1946"]:c11(),["SharedCodec1947"]:c12(),["SharedCodec2731"]:c13(),["SharedCodec2732"]:c14(),["SharedCodec2733"]:c15(),["SharedCodec2734"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
