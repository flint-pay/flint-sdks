import { d351 as c0 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10247 as c1, d10248 as c2, d10229 as c11, d10230 as c12, d10231 as c13, d10249 as c14, d10250 as c15, d10251 as c16, d10252 as c17, d10253 as c18, d10232 as c19, d10233 as c20, d10234 as c21, d10235 as c22 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c4 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c5, d10224 as c6, d10225 as c7, d10226 as c8, d10227 as c9, d10228 as c10 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d351 as d351 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d351;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1940"]:c8(),["SharedCodec1941"]:c9(),["SharedCodec1942"]:c10(),["SharedCodec1943"]:c11(),["SharedCodec1944"]:c12(),["SharedCodec1945"]:c13(),["SharedCodec1980"]:c14(),["SharedCodec1981"]:c15(),["SharedCodec1986"]:c16(),["SharedCodec1987"]:c17(),["SharedCodec1988"]:c18(),["SharedCodec2731"]:c19(),["SharedCodec2732"]:c20(),["SharedCodec2733"]:c21(),["SharedCodec2734"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
