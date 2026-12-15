import { d10188 as c0, d10195 as c6, d10196 as c13, d10197 as c14, d10198 as c15, d10199 as c16, d10200 as c17 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c2, d10224 as c3, d10225 as c4, d10226 as c7, d10227 as c8, d10228 as c9 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10238 as c5, d10229 as c10, d10230 as c11, d10231 as c12, d10232 as c18, d10233 as c19, d10234 as c20, d10235 as c21 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10188 as d10188 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10188;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec142"]:c5(),["SharedCodec1939"]:c6(),["SharedCodec1940"]:c7(),["SharedCodec1941"]:c8(),["SharedCodec1942"]:c9(),["SharedCodec1943"]:c10(),["SharedCodec1944"]:c11(),["SharedCodec1945"]:c12(),["SharedCodec1946"]:c13(),["SharedCodec1947"]:c14(),["SharedCodec1948"]:c15(),["SharedCodec1949"]:c16(),["SharedCodec1950"]:c17(),["SharedCodec2731"]:c18(),["SharedCodec2732"]:c19(),["SharedCodec2733"]:c20(),["SharedCodec2734"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
