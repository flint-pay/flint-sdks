import { d10189 as c0, d10196 as c12, d10197 as c13, d10201 as c14 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c2, d10224 as c3, d10225 as c4, d10226 as c6, d10227 as c7, d10228 as c8, d10202 as c15, d10203 as c16, d10204 as c17 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10238 as c5, d10229 as c9, d10230 as c10, d10231 as c11, d10232 as c18, d10233 as c19, d10234 as c20, d10235 as c21 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10189 as d10189 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10189;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec142"]:c5(),["SharedCodec1940"]:c6(),["SharedCodec1941"]:c7(),["SharedCodec1942"]:c8(),["SharedCodec1943"]:c9(),["SharedCodec1944"]:c10(),["SharedCodec1945"]:c11(),["SharedCodec1946"]:c12(),["SharedCodec1947"]:c13(),["SharedCodec1952"]:c14(),["SharedCodec1953"]:c15(),["SharedCodec1954"]:c16(),["SharedCodec1955"]:c17(),["SharedCodec2731"]:c18(),["SharedCodec2732"]:c19(),["SharedCodec2733"]:c20(),["SharedCodec2734"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
