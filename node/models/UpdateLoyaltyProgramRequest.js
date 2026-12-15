import { d10189 as c0, d10190 as c1, d10196 as c13, d10197 as c14, d10201 as c15 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c3, d10224 as c4, d10225 as c5, d10226 as c7, d10227 as c8, d10228 as c9, d10202 as c16, d10203 as c17, d10204 as c18, d10205 as c25 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10238 as c6, d10229 as c10, d10230 as c11, d10231 as c12, d10232 as c19, d10233 as c20, d10234 as c21, d10235 as c22 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c23 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c24 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8351 as c26 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8351 as d8351 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8351;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec142"]:c6(),["SharedCodec1940"]:c7(),["SharedCodec1941"]:c8(),["SharedCodec1942"]:c9(),["SharedCodec1943"]:c10(),["SharedCodec1944"]:c11(),["SharedCodec1945"]:c12(),["SharedCodec1946"]:c13(),["SharedCodec1947"]:c14(),["SharedCodec1952"]:c15(),["SharedCodec1953"]:c16(),["SharedCodec1954"]:c17(),["SharedCodec1955"]:c18(),["SharedCodec2731"]:c19(),["SharedCodec2732"]:c20(),["SharedCodec2733"]:c21(),["SharedCodec2734"]:c22(),["SharedCodec3326"]:c23(),["SharedCodec3329"]:c24(),["SharedCodec3386"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
