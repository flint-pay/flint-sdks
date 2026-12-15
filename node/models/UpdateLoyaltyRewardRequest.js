import { d10247 as c0, d10248 as c1, d10229 as c9, d10230 as c10, d10231 as c11, d10249 as c12, d10250 as c13, d10251 as c14, d10252 as c15, d10253 as c16, d10232 as c17, d10233 as c18, d10234 as c19, d10235 as c20, d10254 as c23 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c3, d10224 as c4, d10225 as c5, d10226 as c6, d10227 as c7, d10228 as c8 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c21 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c22 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8352 as c24 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8352 as d8352 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8352;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1940"]:c6(),["SharedCodec1941"]:c7(),["SharedCodec1942"]:c8(),["SharedCodec1943"]:c9(),["SharedCodec1944"]:c10(),["SharedCodec1945"]:c11(),["SharedCodec1980"]:c12(),["SharedCodec1981"]:c13(),["SharedCodec1986"]:c14(),["SharedCodec1987"]:c15(),["SharedCodec1988"]:c16(),["SharedCodec2731"]:c17(),["SharedCodec2732"]:c18(),["SharedCodec2733"]:c19(),["SharedCodec2734"]:c20(),["SharedCodec3326"]:c21(),["SharedCodec3329"]:c22(),["SharedCodec3387"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
